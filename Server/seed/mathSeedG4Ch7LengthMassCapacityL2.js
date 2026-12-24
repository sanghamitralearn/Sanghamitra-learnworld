// Length, Mass and Capacity — Grade 4, Level 2 (Advanced Core).
// Warm-up, diagnostic and spaced recheck items, converted from
// g4ch07-level-2.json (v4 text bank) by seed/tools/convertG4Json.js.
// Run with: node seed/mathSeedG4Ch7LengthMassCapacityL2.js
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const MathChapter = require('../model/MathChapter');
const MathQuestion = require('../model/MathQuestion');

const GRADE = "grade-4";
const GRADE_LABEL = "Grade 4";
const CHAPTER_SLUG = "ch-7-length-mass-capacity";
const CHAPTER_NAME = "Length, Mass and Capacity";
const LEVEL = 2;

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
    "question": "Which is the most sensible estimate for the length of a new pencil?",
    "options": [
      {
        "text": "\\(20\\) millimetres",
        "correct": false,
        "feedback": "Chose \\(20\\) millimetres. Estimated with millimetres, the unit for tiny lengths, but \\(20\\) millimetres is about a thumbnail, far shorter than a pencil. A pencil is about \\(17\\) centimetres.",
        "misconceptionId": "G4-UNITCHOICE:w1-A"
      },
      {
        "text": "\\(2\\) metres",
        "correct": false,
        "feedback": "Chose \\(2\\) metres. Estimated with metres, the unit for rooms, but \\(2\\) metres is about the height of a door, far longer than a pencil. A pencil is about \\(17\\) centimetres.",
        "misconceptionId": "G4-UNITCHOICE:w1-B"
      },
      {
        "text": "\\(17\\) centimetres",
        "correct": true,
        "feedback": "Correct. A new pencil is a little longer than a hand, about \\(17\\) cm, so centimetres with a number in the teens is the sensible estimate."
      },
      {
        "text": "\\(3\\) kilometres",
        "correct": false,
        "feedback": "Chose \\(3\\) kilometres. Estimated with kilometres, the unit for roads, but \\(3\\) kilometres is a walk of some time, nothing like a pencil. A pencil is about \\(17\\) centimetres.",
        "misconceptionId": "G4-UNITCHOICE:w1-D"
      }
    ],
    "retryHint": "Compare the object with something you can hold, such as a hand or a ruler, then pick the unit and number that match.",
    "backward": "Measuring in centimetres, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-UNITCHOICE:w1-A",
        "description": "Chose \\(20\\) millimetres",
        "rootCause": "Unsuitable Unit Chosen for the Size Measured — Estimated with millimetres, the unit for tiny lengths, but \\(20\\) millimetres is about a thumbnail, far shorter than a pencil.",
        "remediation": "A pencil is about \\(17\\) centimetres."
      },
      {
        "misconceptionId": "G4-UNITCHOICE:w1-B",
        "description": "Chose \\(2\\) metres",
        "rootCause": "Unsuitable Unit Chosen for the Size Measured — Estimated with metres, the unit for rooms, but \\(2\\) metres is about the height of a door, far longer than a pencil.",
        "remediation": "A pencil is about \\(17\\) centimetres."
      },
      {
        "misconceptionId": "G4-UNITCHOICE:w1-D",
        "description": "Chose \\(3\\) kilometres",
        "rootCause": "Unsuitable Unit Chosen for the Size Measured — Estimated with kilometres, the unit for roads, but \\(3\\) kilometres is a walk of some time, nothing like a pencil.",
        "remediation": "A pencil is about \\(17\\) centimetres."
      }
    ]
  },
  {
    "itemId": "w2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Converting between units",
    "question": "A grocer packs \\(2.6\\) kilograms of sugar in a bag. How many grams of sugar are in the bag?",
    "options": [
      {
        "text": "\\(2600\\) grams",
        "correct": true,
        "feedback": "Correct. \\(1\\) kilogram is \\(1000\\) grams, so \\(2.6 × 10 = 26\\) and \\(26 × 100 = 2600\\)."
      },
      {
        "text": "\\(26\\) grams",
        "correct": false,
        "feedback": "Chose \\(26\\) grams. Multiplied \\(2.6\\) by \\(10\\) and stopped after the first of two steps. \\(2.6 × 10 = 26\\) and \\(26 × 100 = 2600\\).",
        "misconceptionId": "G4-UNITCONV:w2-B"
      },
      {
        "text": "\\(260\\) grams",
        "correct": false,
        "feedback": "Chose \\(260\\) grams. Multiplied \\(2.6\\) by \\(10\\) and then by \\(10\\) again, so the \\(26\\) stopped at \\(260\\). The second step must be × \\(100\\): \\(26 × 100 = 2600\\).",
        "misconceptionId": "G4-UNITCONV:w2-C"
      },
      {
        "text": "\\(26\\,000\\) grams",
        "correct": false,
        "feedback": "Chose \\(26\\,000\\) grams. Multiplied \\(2.6\\) by \\(10\\), then multiplied \\(26\\) by \\(1000\\) where \\(100\\) was needed. \\(26 × 100 = 2600\\).",
        "misconceptionId": "G4-UNITCONV:w2-D"
      }
    ],
    "retryHint": "Multiply by \\(10\\) first, then multiply the result by \\(100\\), and check the decimal point has gone.",
    "backward": "Multiplying a decimal by \\(10\\) and by \\(100\\), from Chapter 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-UNITCONV:w2-B",
        "description": "Chose \\(26\\) grams",
        "rootCause": "Unit Conversion Error (Multiplied by 10, 100 or 1000 Wrongly) — Multiplied \\(2.6\\) by \\(10\\) and stopped after the first of two steps.",
        "remediation": "\\(2.6 × 10 = 26\\) and \\(26 × 100 = 2600\\)."
      },
      {
        "misconceptionId": "G4-UNITCONV:w2-C",
        "description": "Chose \\(260\\) grams",
        "rootCause": "Unit Conversion Error (Multiplied by 10, 100 or 1000 Wrongly) — Multiplied \\(2.6\\) by \\(10\\) and then by \\(10\\) again, so the \\(26\\) stopped at \\(260\\).",
        "remediation": "The second step must be × \\(100\\): \\(26 × 100 = 2600\\)."
      },
      {
        "misconceptionId": "G4-UNITCONV:w2-D",
        "description": "Chose \\(26\\,000\\) grams",
        "rootCause": "Unit Conversion Error (Multiplied by 10, 100 or 1000 Wrongly) — Multiplied \\(2.6\\) by \\(10\\), then multiplied \\(26\\) by \\(1000\\) where \\(100\\) was needed.",
        "remediation": "\\(26 × 100 = 2600\\)."
      }
    ]
  },
  {
    "itemId": "w3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Mass",
    "question": "At a market stall, Rohan puts \\(250\\) grams of tomatoes, \\(300\\) grams of onions and \\(175\\) grams of chillies in one bag. What is the total mass of the bag?",
    "options": [
      {
        "text": "\\(550\\) grams",
        "correct": false,
        "feedback": "Chose \\(550\\) grams. Added the tomatoes and the onions only, \\(250 + 300 = 550\\). The chillies are in the bag too, so \\(550 + 175 = 725\\).",
        "misconceptionId": "G4-INCOMPLETE:w3-A"
      },
      {
        "text": "\\(375\\) grams",
        "correct": false,
        "feedback": "Chose \\(375\\) grams. Took the chillies away instead of adding them, \\(250 + 300 − 175 = 375\\). All three go in the bag, so \\(250 + 300 + 175 = 725\\).",
        "misconceptionId": "G4-OPSWAP:w3-B"
      },
      {
        "text": "\\(625\\) grams",
        "correct": false,
        "feedback": "Chose \\(625\\) grams. Added the columns but forgot to carry the \\(1\\) from the tens, so the hundreds came to \\(2 + 3 + 1 = 6\\). With the carry it is \\(7\\) hundreds, \\(725\\).",
        "misconceptionId": "G4-CARRY:w3-C"
      },
      {
        "text": "\\(725\\) grams",
        "correct": true,
        "feedback": "Correct. Add the three masses one after another, \\(250 + 300 = 550\\), then \\(550 + 175 = 725\\) grams."
      }
    ],
    "retryHint": "Add the first two masses, then add the third mass to that answer.",
    "backward": "Column addition and subtraction, from Chapter 2.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-INCOMPLETE:w3-A",
        "description": "Chose \\(550\\) grams",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Added the tomatoes and the onions only, \\(250 + 300 = 550\\).",
        "remediation": "The chillies are in the bag too, so \\(550 + 175 = 725\\)."
      },
      {
        "misconceptionId": "G4-OPSWAP:w3-B",
        "description": "Chose \\(375\\) grams",
        "rootCause": "Wrong Operation Substituted — Took the chillies away instead of adding them, \\(250 + 300 − 175 = 375\\).",
        "remediation": "All three go in the bag, so \\(250 + 300 + 175 = 725\\)."
      },
      {
        "misconceptionId": "G4-CARRY:w3-C",
        "description": "Chose \\(625\\) grams",
        "rootCause": "Carry Missed or Doubled When Adding — Added the columns but forgot to carry the \\(1\\) from the tens, so the hundreds came to \\(2 + 3 + 1 = 6\\).",
        "remediation": "With the carry it is \\(7\\) hundreds, \\(725\\)."
      }
    ]
  },
  {
    "itemId": "w4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Reading, ordering and rounding measurements",
    "question": "The jug shown holds water. How much water is in the jug?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 190 278\" width=\"190\" height=\"278\" role=\"img\" aria-label=\"A measuring jug; its scale runs from 0 to 400 millilitres in 8 equal steps, with a number printed at every 2 steps, and the liquid in it is to be read from the jug\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A measuring jug; its scale runs from 0 to 400 millilitres in 8 equal steps, with a number printed at every 2 steps, and the liquid in it is to be read from the jug</title>\n<defs>\n<pattern id=\"h1\" patternUnits=\"userSpaceOnUse\" width=\"8\" height=\"8\"><line x1=\"0\" y1=\"8\" x2=\"8\" y2=\"0\" stroke=\"#111314\" stroke-width=\"1.4\"/></pattern>\n</defs>\n<rect width=\"190\" height=\"278\" rx=\"10\" fill=\"#ffffff\"/>\n<g class=\"fig fig-jug\" data-fig=\"-\">\n<rect class=\"vessel\" x=\"30.00\" y=\"14.00\" width=\"80.00\" height=\"230.00\" fill=\"#ffffff\"/>\n<rect class=\"liquid\" x=\"30.00\" y=\"109.00\" width=\"80.00\" height=\"135.00\" fill=\"#66629c\"/>\n<line class=\"surface\" x1=\"30.00\" y1=\"109.00\" x2=\"110.00\" y2=\"109.00\" stroke=\"#111314\" stroke-width=\"2.5\"/>\n<path class=\"handle\" d=\"M 30.00 36.00 C 6.00 36.00 6.00 84.00 30.00 84.00\" fill=\"none\" stroke=\"#111314\" stroke-width=\"3\"/>\n<rect class=\"frame\" x=\"30.00\" y=\"14.00\" width=\"80.00\" height=\"230.00\" fill=\"none\" stroke=\"#111314\" stroke-width=\"3\"/>\n<line class=\"tick t-num\" x1=\"88.00\" y1=\"244.00\" x2=\"110.00\" y2=\"244.00\" stroke=\"#111314\" stroke-width=\"2.2\"/>\n<line class=\"tick t-min\" x1=\"101.00\" y1=\"217.00\" x2=\"110.00\" y2=\"217.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-num\" x1=\"88.00\" y1=\"190.00\" x2=\"110.00\" y2=\"190.00\" stroke=\"#111314\" stroke-width=\"2.2\"/>\n<line class=\"tick t-min\" x1=\"101.00\" y1=\"163.00\" x2=\"110.00\" y2=\"163.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-num\" x1=\"88.00\" y1=\"136.00\" x2=\"110.00\" y2=\"136.00\" stroke=\"#111314\" stroke-width=\"2.2\"/>\n<line class=\"tick t-min\" x1=\"101.00\" y1=\"109.00\" x2=\"110.00\" y2=\"109.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-num\" x1=\"88.00\" y1=\"82.00\" x2=\"110.00\" y2=\"82.00\" stroke=\"#111314\" stroke-width=\"2.2\"/>\n<line class=\"tick t-min\" x1=\"101.00\" y1=\"55.00\" x2=\"110.00\" y2=\"55.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-num\" x1=\"88.00\" y1=\"28.00\" x2=\"110.00\" y2=\"28.00\" stroke=\"#111314\" stroke-width=\"2.2\"/>\n<text class=\"numeral\" x=\"119.00\" y=\"248.90\" text-anchor=\"start\" font-size=\"14\" font-weight=\"700\" fill=\"#111314\">0</text>\n<text class=\"numeral\" x=\"119.00\" y=\"194.90\" text-anchor=\"start\" font-size=\"14\" font-weight=\"700\" fill=\"#111314\">100</text>\n<text class=\"numeral\" x=\"119.00\" y=\"140.90\" text-anchor=\"start\" font-size=\"14\" font-weight=\"700\" fill=\"#111314\">200</text>\n<text class=\"numeral\" x=\"119.00\" y=\"86.90\" text-anchor=\"start\" font-size=\"14\" font-weight=\"700\" fill=\"#111314\">300</text>\n<text class=\"numeral\" x=\"119.00\" y=\"32.90\" text-anchor=\"start\" font-size=\"14\" font-weight=\"700\" fill=\"#111314\">400</text>\n<text class=\"unit\" x=\"70.00\" y=\"270.00\" text-anchor=\"middle\" font-size=\"14\" fill=\"#111314\">millilitres</text>\n</g>\n</svg></div>",
    "options": [
      {
        "text": "\\(300\\) millilitres",
        "correct": false,
        "feedback": "Chose \\(300\\) millilitres. Read the printed number just after the surface, \\(300\\), but the surface has not reached it. The \\(2\\) steps between the printed \\(0\\) and \\(100\\) make one step \\(50\\) ml, and the surface is \\(5\\) steps up, so \\(5 × 50 = 250\\).",
        "misconceptionId": "G4-INSTRUMENT:w4-A"
      },
      {
        "text": "\\(250\\) millilitres",
        "correct": true,
        "feedback": "Correct. The \\(2\\) steps between the printed \\(0\\) and \\(100\\) make one step \\(100 ÷ 2 = 50\\) ml, so \\(5\\) steps is \\(5 × 50 = 250\\) ml."
      },
      {
        "text": "\\(200\\) millilitres",
        "correct": false,
        "feedback": "Chose \\(200\\) millilitres. Read the printed number just before the surface, \\(200\\), and did not count the step above it. The surface is \\(5\\) steps up, so \\(5 × 50 = 250\\).",
        "misconceptionId": "G4-INSTRUMENT:w4-C"
      },
      {
        "text": "\\(150\\) millilitres",
        "correct": false,
        "feedback": "Chose \\(150\\) millilitres. Counted the \\(3\\) printed numbers \\(0\\), \\(100\\) and \\(200\\) below the surface and multiplied \\(3 × 50 = 150\\), instead of counting the steps. The surface is \\(5\\) steps up, so \\(5 × 50 = 250\\).",
        "misconceptionId": "G4-INSTRUMENT:w4-D"
      }
    ],
    "retryHint": "First find the size of one step from two printed numbers and the steps between them, then count the steps up to the surface.",
    "backward": "Reading a simple scale, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-INSTRUMENT:w4-A",
        "description": "Chose \\(300\\) millilitres",
        "rootCause": "Ruler, Jug or Dial Misread (Step Value in Units) — Read the printed number just after the surface, \\(300\\), but the surface has not reached it.",
        "remediation": "The \\(2\\) steps between the printed \\(0\\) and \\(100\\) make one step \\(50\\) ml, and the surface is \\(5\\) steps up, so \\(5 × 50 = 250\\)."
      },
      {
        "misconceptionId": "G4-INSTRUMENT:w4-C",
        "description": "Chose \\(200\\) millilitres",
        "rootCause": "Ruler, Jug or Dial Misread (Step Value in Units) — Read the printed number just before the surface, \\(200\\), and did not count the step above it.",
        "remediation": "The surface is \\(5\\) steps up, so \\(5 × 50 = 250\\)."
      },
      {
        "misconceptionId": "G4-INSTRUMENT:w4-D",
        "description": "Chose \\(150\\) millilitres",
        "rootCause": "Ruler, Jug or Dial Misread (Step Value in Units) — Counted the \\(3\\) printed numbers \\(0\\), \\(100\\) and \\(200\\) below the surface and multiplied \\(3 × 50 = 150\\), instead of counting the steps.",
        "remediation": "The surface is \\(5\\) steps up, so \\(5 × 50 = 250\\)."
      }
    ]
  },
  {
    "itemId": "w5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Capacity",
    "question": "A milk booth's can holds \\(20\\) litres of milk. The booth sells \\(6\\) litres in the morning and \\(5\\) litres in the evening. How much milk is left in the can?",
    "options": [
      {
        "text": "\\(14\\) litres",
        "correct": false,
        "feedback": "Chose \\(14\\) litres. Subtracted only the morning sale, \\(20 − 6 = 14\\), and left out the \\(5\\) litres sold in the evening.",
        "misconceptionId": "G4-INCOMPLETE:w5-A"
      },
      {
        "text": "\\(15\\) litres",
        "correct": false,
        "feedback": "Chose \\(15\\) litres. Subtracted only the evening sale, \\(20 − 5 = 15\\), and left out the \\(6\\) litres sold in the morning.",
        "misconceptionId": "G4-INCOMPLETE:w5-B"
      },
      {
        "text": "\\(11\\) litres",
        "correct": false,
        "feedback": "Chose \\(11\\) litres. Added the two sales, \\(6 + 5 = 11\\), and gave that as the answer instead of taking it away from \\(20\\).",
        "misconceptionId": "G4-OPSWAP:w5-C"
      },
      {
        "text": "\\(9\\) litres",
        "correct": true,
        "feedback": "Correct. Add the sales, \\(6 + 5 = 11\\), then take them from the can, \\(20 − 11 = 9\\) litres."
      }
    ],
    "retryHint": "Find the total sold first, then take that total away from what the can held.",
    "backward": "Column addition and subtraction, from Chapter 2.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-INCOMPLETE:w5-A",
        "description": "Chose \\(14\\) litres",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Subtracted only the morning sale, \\(20 − 6 = 14\\), and left out the \\(5\\) litres sold in the evening.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:w5-B",
        "description": "Chose \\(15\\) litres",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Subtracted only the evening sale, \\(20 − 5 = 15\\), and left out the \\(6\\) litres sold in the morning.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G4-OPSWAP:w5-C",
        "description": "Chose \\(11\\) litres",
        "rootCause": "Wrong Operation Substituted — Added the two sales, \\(6 + 5 = 11\\), and gave that as the answer instead of taking it away from \\(20\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "w6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Measure problems",
    "question": "At a post office counter, a postcard costs ₹ \\(4\\) and an envelope costs ₹ \\(7\\). Meena buys \\(6\\) postcards and \\(1\\) envelope. How much does she pay?",
    "options": [
      {
        "text": "₹ \\(17\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(17\\). Added \\(4\\), \\(6\\) and \\(7\\) together, but \\(6\\) postcards cost \\(6 × 4 = 24\\), and \\(24 + 7 = 31\\).",
        "misconceptionId": "G4-OTHER:w6-A"
      },
      {
        "text": "₹ \\(24\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(24\\). Multiplied \\(6\\) by \\(4\\) for the postcards and stopped, leaving out the envelope; adding ₹ \\(7\\) gives \\(31\\).",
        "misconceptionId": "G4-STOPPED:w6-B"
      },
      {
        "text": "₹ \\(31\\)",
        "correct": true,
        "feedback": "Correct. Postcards: \\(6 × 4 = 24\\); then add the envelope: \\(24 + 7 = 31\\)."
      },
      {
        "text": "₹ \\(66\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(66\\). Added \\(4\\) and \\(7\\) first and multiplied by \\(6\\), as if every postcard came with an envelope, but only one envelope is bought, so \\(24 + 7 = 31\\).",
        "misconceptionId": "G4-INCOMPLETE:w6-D"
      }
    ],
    "retryHint": "Find the cost of all the postcards first, then add the one envelope.",
    "backward": "Multiplying by a single digit, from Chapter 3.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-OTHER:w6-A",
        "description": "Chose ₹ \\(17\\)",
        "rootCause": "Not Yet Grouped (Grade 4) — Added \\(4\\), \\(6\\) and \\(7\\) together, but \\(6\\) postcards cost \\(6 × 4 = 24\\), and \\(24 + 7 = 31\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G4-STOPPED:w6-B",
        "description": "Chose ₹ \\(24\\)",
        "rootCause": "Last Step Missing (Stopped Too Soon) — Multiplied \\(6\\) by \\(4\\) for the postcards and stopped, leaving out the envelope; adding ₹ \\(7\\) gives \\(31\\).",
        "remediation": "Before answering, reread what the question asks for and check that your last number is that, not a halfway result."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:w6-D",
        "description": "Chose ₹ \\(66\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Added \\(4\\) and \\(7\\) first and multiplied by \\(6\\), as if every postcard came with an envelope, but only one envelope is bought, so \\(24 + 7 = 31\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "w7",
    "order": 7,
    "cluster": "C2",
    "clusterName": "Mass",
    "question": "A packet of atta holds \\(900\\) grams. Mother uses \\(250\\) grams in the morning and \\(175\\) grams in the evening. How much atta is left in the packet?",
    "options": [
      {
        "text": "\\(475\\) grams",
        "correct": true,
        "feedback": "Correct. Atta used is \\(250 + 175 = 425\\) grams, and what is left is \\(900 − 425 = 475\\) grams."
      },
      {
        "text": "\\(650\\) grams",
        "correct": false,
        "feedback": "Chose \\(650\\) grams. Took away only the morning amount, \\(900 − 250 = 650\\). The evening amount is used too, so \\(900 − 250 − 175 = 475\\).",
        "misconceptionId": "G4-INCOMPLETE:w7-B"
      },
      {
        "text": "\\(425\\) grams",
        "correct": false,
        "feedback": "Chose \\(425\\) grams. Added the two amounts used, \\(250 + 175 = 425\\), and stopped. That is the atta used, and the atta left is \\(900 − 425 = 475\\).",
        "misconceptionId": "G4-STOPPED:w7-C"
      },
      {
        "text": "\\(725\\) grams",
        "correct": false,
        "feedback": "Chose \\(725\\) grams. Took away only the evening amount, \\(900 − 175 = 725\\). The morning amount is used too, so \\(900 − 250 − 175 = 475\\).",
        "misconceptionId": "G4-INCOMPLETE:w7-D"
      }
    ],
    "retryHint": "Find how much atta was used in all, then take that away from the \\(900\\) grams.",
    "backward": "Column addition and subtraction, from Chapter 2.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-INCOMPLETE:w7-B",
        "description": "Chose \\(650\\) grams",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Took away only the morning amount, \\(900 − 250 = 650\\).",
        "remediation": "The evening amount is used too, so \\(900 − 250 − 175 = 475\\)."
      },
      {
        "misconceptionId": "G4-STOPPED:w7-C",
        "description": "Chose \\(425\\) grams",
        "rootCause": "Last Step Missing (Stopped Too Soon) — Added the two amounts used, \\(250 + 175 = 425\\), and stopped.",
        "remediation": "That is the atta used, and the atta left is \\(900 − 425 = 475\\)."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:w7-D",
        "description": "Chose \\(725\\) grams",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Took away only the evening amount, \\(900 − 175 = 725\\).",
        "remediation": "The morning amount is used too, so \\(900 − 250 − 175 = 475\\)."
      }
    ]
  },
  {
    "itemId": "w8",
    "order": 8,
    "cluster": "C5",
    "clusterName": "Reading, ordering and rounding measurements",
    "question": "A rope seller has four ropes: \\(1.7\\) metres, \\(160\\) centimetres, \\(1\\) metre \\(65\\) centimetres and \\(1.4\\) metres. Which rope is the longest?",
    "options": [
      {
        "text": "\\(160\\) centimetres",
        "correct": false,
        "feedback": "Chose \\(160\\) centimetres. Picked the rope with the biggest number printed, \\(160\\), without changing to one unit. \\(1.7\\) \\(m = 1.7 × 100 = 170\\) cm, which is longer.",
        "misconceptionId": "G4-UNITCONV:w8-A"
      },
      {
        "text": "\\(1.7\\) metres",
        "correct": true,
        "feedback": "Correct. In centimetres: \\(1.7\\) \\(m = 1.7 × 100 = 170\\), \\(160\\), \\(1\\) m \\(65\\) cm = \\(165\\) and \\(1.4\\) \\(m = 140\\). The greatest is \\(170\\), so the longest rope is \\(1.7\\) metres."
      },
      {
        "text": "\\(1\\) metre \\(65\\) centimetres",
        "correct": false,
        "feedback": "Chose \\(1\\) metre \\(65\\) centimetres. Read \\(1.7\\) metres as \\(1\\) metre \\(7\\) centimetres, \\(107\\) cm, and \\(1.4\\) metres as \\(1\\) metre \\(4\\) centimetres, \\(104\\) cm, so they looked short. \\(1.7\\) \\(m = 1.7 × 100 = 170\\) cm is the longest.",
        "misconceptionId": "G4-UNITCONV:w8-C"
      },
      {
        "text": "\\(1.4\\) metres",
        "correct": false,
        "feedback": "Chose \\(1.4\\) metres. Answered with the shortest rope instead of the longest. In centimetres the ropes are \\(170\\), \\(160\\), \\(165\\) and \\(140\\), so the longest is \\(1.7\\) metres.",
        "misconceptionId": "G4-WRONGOP:w8-D"
      }
    ],
    "retryHint": "Change all four lengths to centimetres, then find the greatest number.",
    "backward": "Comparing and ordering decimals, from Chapter 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-UNITCONV:w8-A",
        "description": "Chose \\(160\\) centimetres",
        "rootCause": "Unit Conversion Error (Multiplied by 10, 100 or 1000 Wrongly) — Picked the rope with the biggest number printed, \\(160\\), without changing to one unit.",
        "remediation": "\\(1.7\\) \\(m = 1.7 × 100 = 170\\) cm, which is longer."
      },
      {
        "misconceptionId": "G4-UNITCONV:w8-C",
        "description": "Chose \\(1\\) metre \\(65\\) centimetres",
        "rootCause": "Unit Conversion Error (Multiplied by 10, 100 or 1000 Wrongly) — Read \\(1.7\\) metres as \\(1\\) metre \\(7\\) centimetres, \\(107\\) cm, and \\(1.4\\) metres as \\(1\\) metre \\(4\\) centimetres, \\(104\\) cm, so they looked short.",
        "remediation": "\\(1.7\\) \\(m = 1.7 × 100 = 170\\) cm is the longest."
      },
      {
        "misconceptionId": "G4-WRONGOP:w8-D",
        "description": "Chose \\(1.4\\) metres",
        "rootCause": "Wrong Operation Substituted — Answered with the shortest rope instead of the longest.",
        "remediation": "In centimetres the ropes are \\(170\\), \\(160\\), \\(165\\) and \\(140\\), so the longest is \\(1.7\\) metres."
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
    "question": "A tent maker lays a strip of canvas along the tape shown. Each step is \\(10\\) centimetres. How long is the strip?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 600 134\" width=\"600\" height=\"134\" role=\"img\" aria-label=\"A horizontal ruler; its scale runs from 0 to 150 centimetres in 15 equal steps, each step being 10 centimetres, with a number printed at every 3 steps, and a strip lies along it, with its left end 2 steps above 0 and its right end to be read from the ruler\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A horizontal ruler; its scale runs from 0 to 150 centimetres in 15 equal steps, each step being 10 centimetres, with a number printed at every 3 steps, and a strip lies along it, with its left end 2 steps above 0 and its right end to be read from the ruler</title>\n<defs>\n<pattern id=\"h1\" patternUnits=\"userSpaceOnUse\" width=\"8\" height=\"8\"><line x1=\"0\" y1=\"8\" x2=\"8\" y2=\"0\" stroke=\"#111314\" stroke-width=\"1.4\"/></pattern>\n</defs>\n<rect width=\"600\" height=\"134\" rx=\"10\" fill=\"#ffffff\"/>\n<g class=\"fig fig-ruler\" data-fig=\"-\">\n<rect class=\"body\" x=\"16.00\" y=\"62.00\" width=\"568.00\" height=\"62.00\" fill=\"#ffffff\" stroke=\"#111314\" stroke-width=\"2\"/>\n<rect class=\"obj\" x=\"102.00\" y=\"28.00\" width=\"216.00\" height=\"34.00\" fill=\"#fdc57e\" stroke=\"#111314\" stroke-width=\"2\"/>\n<rect class=\"hatch\" x=\"102.00\" y=\"28.00\" width=\"216.00\" height=\"34.00\" fill=\"url(#h1)\"/>\n<line class=\"tick t-num\" x1=\"30.00\" y1=\"62.00\" x2=\"30.00\" y2=\"88.00\" stroke=\"#111314\" stroke-width=\"2.2\"/>\n<line class=\"tick t-min\" x1=\"66.00\" y1=\"62.00\" x2=\"66.00\" y2=\"74.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-min\" x1=\"102.00\" y1=\"62.00\" x2=\"102.00\" y2=\"74.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-num\" x1=\"138.00\" y1=\"62.00\" x2=\"138.00\" y2=\"88.00\" stroke=\"#111314\" stroke-width=\"2.2\"/>\n<line class=\"tick t-min\" x1=\"174.00\" y1=\"62.00\" x2=\"174.00\" y2=\"74.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-min\" x1=\"210.00\" y1=\"62.00\" x2=\"210.00\" y2=\"74.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-num\" x1=\"246.00\" y1=\"62.00\" x2=\"246.00\" y2=\"88.00\" stroke=\"#111314\" stroke-width=\"2.2\"/>\n<line class=\"tick t-min\" x1=\"282.00\" y1=\"62.00\" x2=\"282.00\" y2=\"74.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-min\" x1=\"318.00\" y1=\"62.00\" x2=\"318.00\" y2=\"74.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-num\" x1=\"354.00\" y1=\"62.00\" x2=\"354.00\" y2=\"88.00\" stroke=\"#111314\" stroke-width=\"2.2\"/>\n<line class=\"tick t-min\" x1=\"390.00\" y1=\"62.00\" x2=\"390.00\" y2=\"74.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-min\" x1=\"426.00\" y1=\"62.00\" x2=\"426.00\" y2=\"74.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-num\" x1=\"462.00\" y1=\"62.00\" x2=\"462.00\" y2=\"88.00\" stroke=\"#111314\" stroke-width=\"2.2\"/>\n<line class=\"tick t-min\" x1=\"498.00\" y1=\"62.00\" x2=\"498.00\" y2=\"74.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-min\" x1=\"534.00\" y1=\"62.00\" x2=\"534.00\" y2=\"74.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-num\" x1=\"570.00\" y1=\"62.00\" x2=\"570.00\" y2=\"88.00\" stroke=\"#111314\" stroke-width=\"2.2\"/>\n<text class=\"numeral\" x=\"30.00\" y=\"104.00\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" fill=\"#111314\">0</text>\n<text class=\"numeral\" x=\"138.00\" y=\"104.00\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" fill=\"#111314\">30</text>\n<text class=\"numeral\" x=\"246.00\" y=\"104.00\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" fill=\"#111314\">60</text>\n<text class=\"numeral\" x=\"354.00\" y=\"104.00\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" fill=\"#111314\">90</text>\n<text class=\"numeral\" x=\"462.00\" y=\"104.00\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" fill=\"#111314\">120</text>\n<text class=\"numeral\" x=\"570.00\" y=\"104.00\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" fill=\"#111314\">150</text>\n<text class=\"unit\" x=\"580.00\" y=\"120.00\" text-anchor=\"end\" font-size=\"13\" fill=\"#111314\">centimetres</text>\n</g>\n</svg></div>",
    "options": [
      {
        "text": "\\(6\\) centimetres",
        "correct": false,
        "feedback": "Chose \\(6\\) centimetres. Took the left end of \\(2\\) steps from the right end of \\(8\\) steps and counted each step as \\(1\\) centimetre, but each step is \\(10\\) centimetres. \\(8 − 2 = 6\\) steps, and \\(6 × 10 = 60\\) cm.",
        "misconceptionId": "G4-INSTRUMENT:d1-A"
      },
      {
        "text": "\\(70\\) centimetres",
        "correct": false,
        "feedback": "Chose \\(70\\) centimetres. Counted \\(7\\) marks from the left end to the right end instead of \\(6\\) steps, then multiplied by \\(10\\). \\(7 × 10 = 70\\), but \\(6\\) steps give \\(6 × 10 = 60\\) cm.",
        "misconceptionId": "G4-INSTRUMENT:d1-B"
      },
      {
        "text": "\\(60\\) centimetres",
        "correct": true,
        "feedback": "Correct. The strip covers \\(8 − 2 = 6\\) steps, and \\(6 × 10 = 60\\) cm."
      },
      {
        "text": "\\(80\\) centimetres",
        "correct": false,
        "feedback": "Chose \\(80\\) centimetres. Took the right-hand reading of \\(8\\) steps alone and multiplied by \\(10\\), without removing the \\(2\\) steps at the left end. \\(8 × 10 = 80\\), but \\(8 − 2 = 6\\) steps give \\(60\\) cm.",
        "misconceptionId": "G4-UNITCONV:d1-D"
      }
    ],
    "backward": "Reading a simple scale, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-INSTRUMENT:d1-A",
        "description": "Chose \\(6\\) centimetres",
        "rootCause": "Ruler, Jug or Dial Misread (Step Value in Units) — Took the left end of \\(2\\) steps from the right end of \\(8\\) steps and counted each step as \\(1\\) centimetre, but each step is \\(10\\) centimetres.",
        "remediation": "\\(8 − 2 = 6\\) steps, and \\(6 × 10 = 60\\) cm."
      },
      {
        "misconceptionId": "G4-INSTRUMENT:d1-B",
        "description": "Chose \\(70\\) centimetres",
        "rootCause": "Ruler, Jug or Dial Misread (Step Value in Units) — Counted \\(7\\) marks from the left end to the right end instead of \\(6\\) steps, then multiplied by \\(10\\).",
        "remediation": "\\(7 × 10 = 70\\), but \\(6\\) steps give \\(6 × 10 = 60\\) cm."
      },
      {
        "misconceptionId": "G4-UNITCONV:d1-D",
        "description": "Chose \\(80\\) centimetres",
        "rootCause": "Unit Conversion Error (Multiplied by 10, 100 or 1000 Wrongly) — Took the right-hand reading of \\(8\\) steps alone and multiplied by \\(10\\), without removing the \\(2\\) steps at the left end.",
        "remediation": "\\(8 × 10 = 80\\), but \\(8 − 2 = 6\\) steps give \\(60\\) cm."
      }
    ]
  },
  {
    "itemId": "d2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Converting between units",
    "question": "A trader packs dry fruit in a suitcase that weighs \\(9.8\\) kilograms. The shop scale reads in grams. How many grams will the scale read?",
    "options": [
      {
        "text": "\\(980\\) grams",
        "correct": false,
        "feedback": "Chose \\(980\\) grams. Counted \\(100\\) grams for each of the \\(9.8\\) kilograms, which is a tenth of what the scale shows. \\(9.8 × 10 = 98\\) and \\(98 × 100 = 9800\\).",
        "misconceptionId": "G4-UNITCONV:d2-A"
      },
      {
        "text": "\\(9800\\) grams",
        "correct": true,
        "feedback": "Correct. \\(1\\) kilogram is \\(1000\\) grams, so \\(9.8 × 10 = 98\\) and \\(98 × 100 = 9800\\)."
      },
      {
        "text": "\\(9008\\) grams",
        "correct": false,
        "feedback": "Chose \\(9008\\) grams. Wrote \\(9.8\\) as \\(9\\) thousand and \\(8\\), putting the \\(8\\) in the ones place instead of the hundreds place. \\(9.8 × 10 = 98\\) and \\(98 × 100 = 9800\\).",
        "misconceptionId": "G4-WRONGOP:d2-C"
      },
      {
        "text": "\\(98\\,000\\) grams",
        "correct": false,
        "feedback": "Chose \\(98\\,000\\) grams. Changed \\(9.8\\) to \\(98\\), then added three zeros to it in place of two. The scale reads \\(98 × 100 = 9800\\).",
        "misconceptionId": "G4-OTHER:d2-D"
      }
    ],
    "backward": "Multiplying a decimal by \\(10\\) and by \\(100\\), from Chapter 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-UNITCONV:d2-A",
        "description": "Chose \\(980\\) grams",
        "rootCause": "Unit Conversion Error (Multiplied by 10, 100 or 1000 Wrongly) — Counted \\(100\\) grams for each of the \\(9.8\\) kilograms, which is a tenth of what the scale shows.",
        "remediation": "\\(9.8 × 10 = 98\\) and \\(98 × 100 = 9800\\)."
      },
      {
        "misconceptionId": "G4-WRONGOP:d2-C",
        "description": "Chose \\(9008\\) grams",
        "rootCause": "Wrong Operation Substituted — Wrote \\(9.8\\) as \\(9\\) thousand and \\(8\\), putting the \\(8\\) in the ones place instead of the hundreds place.",
        "remediation": "\\(9.8 × 10 = 98\\) and \\(98 × 100 = 9800\\)."
      },
      {
        "misconceptionId": "G4-OTHER:d2-D",
        "description": "Chose \\(98\\,000\\) grams",
        "rootCause": "Not Yet Grouped (Grade 4) — Changed \\(9.8\\) to \\(98\\), then added three zeros to it in place of two.",
        "remediation": "The scale reads \\(98 × 100 = 9800\\)."
      }
    ]
  },
  {
    "itemId": "d3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Mass",
    "question": "A kirana shop has a sack of \\(20\\) kilograms of rice. The shopkeeper sells \\(7\\) kilograms to one customer and \\(5\\) kilograms to another. How much rice is left in the sack?",
    "options": [
      {
        "text": "\\(32\\) kilograms",
        "correct": false,
        "feedback": "Chose \\(32\\) kilograms. Added the sales to the sack, \\(20 + 7 + 5 = 32\\). Rice sold leaves the sack, so \\(20 − 7 − 5 = 8\\).",
        "misconceptionId": "G4-JOINTAKE:d3-A"
      },
      {
        "text": "\\(12\\) kilograms",
        "correct": false,
        "feedback": "Chose \\(12\\) kilograms. Added the two sales, \\(7 + 5 = 12\\), and stopped. That is the rice sold, and the rice left is \\(20 − 12 = 8\\).",
        "misconceptionId": "G4-STOPPED:d3-B"
      },
      {
        "text": "\\(13\\) kilograms",
        "correct": false,
        "feedback": "Chose \\(13\\) kilograms. Took away only the first sale, \\(20 − 7 = 13\\). The second sale of \\(5\\) kilograms leaves the sack too, so \\(13 − 5 = 8\\).",
        "misconceptionId": "G4-INCOMPLETE:d3-C"
      },
      {
        "text": "\\(8\\) kilograms",
        "correct": true,
        "feedback": "Correct. Rice sold is \\(7 + 5 = 12\\) kilograms, so what is left is \\(20 − 12 = 8\\) kilograms."
      }
    ],
    "backward": "Column addition and subtraction, from Chapter 2.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-JOINTAKE:d3-A",
        "description": "Chose \\(32\\) kilograms",
        "rootCause": "Added Where the Story Takes Away (or the Reverse) — Added the sales to the sack, \\(20 + 7 + 5 = 32\\).",
        "remediation": "Rice sold leaves the sack, so \\(20 − 7 − 5 = 8\\)."
      },
      {
        "misconceptionId": "G4-STOPPED:d3-B",
        "description": "Chose \\(12\\) kilograms",
        "rootCause": "Last Step Missing (Stopped Too Soon) — Added the two sales, \\(7 + 5 = 12\\), and stopped.",
        "remediation": "That is the rice sold, and the rice left is \\(20 − 12 = 8\\)."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:d3-C",
        "description": "Chose \\(13\\) kilograms",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Took away only the first sale, \\(20 − 7 = 13\\).",
        "remediation": "The second sale of \\(5\\) kilograms leaves the sack too, so \\(13 − 5 = 8\\)."
      }
    ]
  },
  {
    "itemId": "d4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Reading, ordering and rounding measurements",
    "question": "On the sports-day record sheet, three long jumps are \\(1.6\\) metres, \\(155\\) centimetres and \\(1\\) metre \\(40\\) centimetres. Which list shows them from longest to shortest?",
    "options": [
      {
        "text": "\\(1.6\\) metres, \\(155\\) centimetres, \\(1\\) metre \\(40\\) centimetres",
        "correct": true,
        "feedback": "Correct. In centimetres: \\(1.6\\) \\(m = 1.6 × 100 = 160\\), \\(155\\), and \\(1\\) m \\(40\\) cm = \\(140\\). Longest first: \\(160\\), \\(155\\), \\(140\\)."
      },
      {
        "text": "\\(155\\) centimetres, \\(1.6\\) metres, \\(1\\) metre \\(40\\) centimetres",
        "correct": false,
        "feedback": "Chose \\(155\\) centimetres, \\(1.6\\) metres, \\(1\\) metre \\(40\\) centimetres. Ordered the jumps by the first number of each, \\(155\\), then \\(1.6\\), then \\(1\\), without changing to one unit. In centimetres they are \\(155\\), \\(160\\) and \\(140\\).",
        "misconceptionId": "G4-UNITCONV:d4-B"
      },
      {
        "text": "\\(1\\) metre \\(40\\) centimetres, \\(155\\) centimetres, \\(1.6\\) metres",
        "correct": false,
        "feedback": "Chose \\(1\\) metre \\(40\\) centimetres, \\(155\\) centimetres, \\(1.6\\) metres. Listed the jumps from shortest to longest, which is the reverse of what was asked. Longest first is \\(160\\) cm, then \\(155\\) cm, then \\(140\\) cm.",
        "misconceptionId": "G4-JOINTAKE:d4-C"
      },
      {
        "text": "\\(155\\) centimetres, \\(1\\) metre \\(40\\) centimetres, \\(1.6\\) metres",
        "correct": false,
        "feedback": "Chose \\(155\\) centimetres, \\(1\\) metre \\(40\\) centimetres, \\(1.6\\) metres. Read \\(1.6\\) metres as \\(1\\) metre \\(6\\) centimetres, which is \\(106\\) cm, so it came last. \\(1.6\\) metres is \\(1.6 × 100 = 160\\) cm and comes first.",
        "misconceptionId": "G4-UNITCONV:d4-D"
      }
    ],
    "backward": "Comparing and ordering decimals, from Chapter 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-UNITCONV:d4-B",
        "description": "Chose \\(155\\) centimetres, \\(1.6\\) metres, \\(1\\) metre \\(40\\) centimetres",
        "rootCause": "Unit Conversion Error (Multiplied by 10, 100 or 1000 Wrongly) — Ordered the jumps by the first number of each, \\(155\\), then \\(1.6\\), then \\(1\\), without changing to one unit.",
        "remediation": "In centimetres they are \\(155\\), \\(160\\) and \\(140\\)."
      },
      {
        "misconceptionId": "G4-JOINTAKE:d4-C",
        "description": "Chose \\(1\\) metre \\(40\\) centimetres, \\(155\\) centimetres, \\(1.6\\) metres",
        "rootCause": "Added Where the Story Takes Away (or the Reverse) — Listed the jumps from shortest to longest, which is the reverse of what was asked.",
        "remediation": "Longest first is \\(160\\) cm, then \\(155\\) cm, then \\(140\\) cm."
      },
      {
        "misconceptionId": "G4-UNITCONV:d4-D",
        "description": "Chose \\(155\\) centimetres, \\(1\\) metre \\(40\\) centimetres, \\(1.6\\) metres",
        "rootCause": "Unit Conversion Error (Multiplied by 10, 100 or 1000 Wrongly) — Read \\(1.6\\) metres as \\(1\\) metre \\(6\\) centimetres, which is \\(106\\) cm, so it came last.",
        "remediation": "\\(1.6\\) metres is \\(1.6 × 100 = 160\\) cm and comes first."
      }
    ]
  },
  {
    "itemId": "d5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Capacity",
    "question": "An empty fish tank gets \\(12\\) litres of water from one can, \\(5\\) litres from a second can and then \\(4\\) litres from a jug. How much water is in the tank now?",
    "options": [
      {
        "text": "\\(17\\) litres",
        "correct": false,
        "feedback": "Chose \\(17\\) litres. Added \\(12 + 5 = 17\\) and left out the \\(4\\) litres from the jug.",
        "misconceptionId": "G4-INCOMPLETE:d5-A"
      },
      {
        "text": "\\(16\\) litres",
        "correct": false,
        "feedback": "Chose \\(16\\) litres. Added \\(12 + 4 = 16\\) and left out the \\(5\\) litres from the second can.",
        "misconceptionId": "G4-INCOMPLETE:d5-B"
      },
      {
        "text": "\\(21\\) litres",
        "correct": true,
        "feedback": "Correct. \\(12 + 5 = 17\\), then \\(17 + 4 = 21\\) litres."
      },
      {
        "text": "\\(13\\) litres",
        "correct": false,
        "feedback": "Chose \\(13\\) litres. Added \\(12 + 5 = 17\\), then took away the \\(4\\) litres, \\(17 − 4 = 13\\), though the jug's water goes into the tank.",
        "misconceptionId": "G4-OTHER:d5-D"
      }
    ],
    "backward": "Column addition and subtraction, from Chapter 2.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-INCOMPLETE:d5-A",
        "description": "Chose \\(17\\) litres",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Added \\(12 + 5 = 17\\) and left out the \\(4\\) litres from the jug.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:d5-B",
        "description": "Chose \\(16\\) litres",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Added \\(12 + 4 = 16\\) and left out the \\(5\\) litres from the second can.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G4-OTHER:d5-D",
        "description": "Chose \\(13\\) litres",
        "rootCause": "Not Yet Grouped (Grade 4) — Added \\(12 + 5 = 17\\), then took away the \\(4\\) litres, \\(17 − 4 = 13\\), though the jug's water goes into the tank.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "d6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Measure problems",
    "question": "An airline lets each passenger take \\(20\\) kilograms of luggage free. Each extra kilogram costs ₹ \\(25\\). Kabir's suitcase has a mass of \\(28\\) kilograms. How much extra does he pay?",
    "options": [
      {
        "text": "₹ \\(8\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(8\\). Took away \\(20\\) from \\(28\\) to get \\(8\\) extra kilograms and stopped, but the \\(8\\) kilograms must still be multiplied by ₹ \\(25\\) to give \\(200\\).",
        "misconceptionId": "G4-STOPPED:d6-A"
      },
      {
        "text": "₹ \\(160\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(160\\). Multiplied the \\(8\\) extra kilograms by \\(20\\), the free limit, as if it were the price, but each extra kilogram costs ₹ \\(25\\), so \\(8 × 25 = 200\\).",
        "misconceptionId": "G4-OTHER:d6-B"
      },
      {
        "text": "₹ \\(700\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(700\\). Multiplied the whole \\(28\\) kilograms by \\(25\\) and did not take away the \\(20\\) free kilograms, but only \\(8\\) kilograms are charged, so \\(8 × 25 = 200\\).",
        "misconceptionId": "G4-STOPPED:d6-C"
      },
      {
        "text": "₹ \\(200\\)",
        "correct": true,
        "feedback": "Correct. Extra kilograms: \\(28 − 20 = 8\\); then \\(8 × 25 = 200\\)."
      }
    ],
    "backward": "Multiplying by a single digit, from Chapter 3.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-STOPPED:d6-A",
        "description": "Chose ₹ \\(8\\)",
        "rootCause": "Last Step Missing (Stopped Too Soon) — Took away \\(20\\) from \\(28\\) to get \\(8\\) extra kilograms and stopped, but the \\(8\\) kilograms must still be multiplied by ₹ \\(25\\) to give \\(200\\).",
        "remediation": "Before answering, reread what the question asks for and check that your last number is that, not a halfway result."
      },
      {
        "misconceptionId": "G4-OTHER:d6-B",
        "description": "Chose ₹ \\(160\\)",
        "rootCause": "Not Yet Grouped (Grade 4) — Multiplied the \\(8\\) extra kilograms by \\(20\\), the free limit, as if it were the price, but each extra kilogram costs ₹ \\(25\\), so \\(8 × 25 = 200\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G4-STOPPED:d6-C",
        "description": "Chose ₹ \\(700\\)",
        "rootCause": "Last Step Missing (Stopped Too Soon) — Multiplied the whole \\(28\\) kilograms by \\(25\\) and did not take away the \\(20\\) free kilograms, but only \\(8\\) kilograms are charged, so \\(8 × 25 = 200\\).",
        "remediation": "Before answering, reread what the question asks for and check that your last number is that, not a halfway result."
      }
    ]
  },
  {
    "itemId": "d7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Length",
    "question": "A carpenter lays a thin wooden strip along the ruler shown. How long is the strip?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 600 134\" width=\"600\" height=\"134\" role=\"img\" aria-label=\"A horizontal ruler; its scale runs from 0 to 100 millimetres in 100 equal steps, each step being 1 millimetre, with a number printed at every 10 steps, and a strip lies along it, with both ends to be read from the ruler\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A horizontal ruler; its scale runs from 0 to 100 millimetres in 100 equal steps, each step being 1 millimetre, with a number printed at every 10 steps, and a strip lies along it, with both ends to be read from the ruler</title>\n<defs>\n<pattern id=\"h1\" patternUnits=\"userSpaceOnUse\" width=\"8\" height=\"8\"><line x1=\"0\" y1=\"8\" x2=\"8\" y2=\"0\" stroke=\"#111314\" stroke-width=\"1.4\"/></pattern>\n</defs>\n<rect width=\"600\" height=\"134\" rx=\"10\" fill=\"#ffffff\"/>\n<g class=\"fig fig-ruler\" data-fig=\"-\">\n<rect class=\"body\" x=\"16.00\" y=\"62.00\" width=\"528.00\" height=\"62.00\" fill=\"#ffffff\" stroke=\"#111314\" stroke-width=\"2\"/>\n<rect class=\"obj\" x=\"220.00\" y=\"28.00\" width=\"265.00\" height=\"34.00\" fill=\"#fbe6a0\" stroke=\"#111314\" stroke-width=\"2\"/>\n<rect class=\"hatch\" x=\"220.00\" y=\"28.00\" width=\"265.00\" height=\"34.00\" fill=\"url(#h1)\"/>\n<line class=\"tick t-num\" x1=\"30.00\" y1=\"62.00\" x2=\"30.00\" y2=\"88.00\" stroke=\"#111314\" stroke-width=\"2.2\"/>\n<line class=\"tick t-min\" x1=\"35.00\" y1=\"62.00\" x2=\"35.00\" y2=\"74.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-min\" x1=\"40.00\" y1=\"62.00\" x2=\"40.00\" y2=\"74.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-min\" x1=\"45.00\" y1=\"62.00\" x2=\"45.00\" y2=\"74.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-min\" x1=\"50.00\" y1=\"62.00\" x2=\"50.00\" y2=\"74.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-mid\" x1=\"55.00\" y1=\"62.00\" x2=\"55.00\" y2=\"81.00\" stroke=\"#111314\" stroke-width=\"1.8\"/>\n<line class=\"tick t-min\" x1=\"60.00\" y1=\"62.00\" x2=\"60.00\" y2=\"74.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-min\" x1=\"65.00\" y1=\"62.00\" x2=\"65.00\" y2=\"74.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-min\" x1=\"70.00\" y1=\"62.00\" x2=\"70.00\" y2=\"74.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-min\" x1=\"75.00\" y1=\"62.00\" x2=\"75.00\" y2=\"74.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-num\" x1=\"80.00\" y1=\"62.00\" x2=\"80.00\" y2=\"88.00\" stroke=\"#111314\" stroke-width=\"2.2\"/>\n<line class=\"tick t-min\" x1=\"85.00\" y1=\"62.00\" x2=\"85.00\" y2=\"74.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-min\" x1=\"90.00\" y1=\"62.00\" x2=\"90.00\" y2=\"74.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-min\" x1=\"95.00\" y1=\"62.00\" x2=\"95.00\" y2=\"74.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-min\" x1=\"100.00\" y1=\"62.00\" x2=\"100.00\" y2=\"74.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-mid\" x1=\"105.00\" y1=\"62.00\" x2=\"105.00\" y2=\"81.00\" stroke=\"#111314\" stroke-width=\"1.8\"/>\n<line class=\"tick t-min\" x1=\"110.00\" y1=\"62.00\" x2=\"110.00\" y2=\"74.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-min\" x1=\"115.00\" y1=\"62.00\" x2=\"115.00\" y2=\"74.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-min\" x1=\"120.00\" y1=\"62.00\" x2=\"120.00\" y2=\"74.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-min\" x1=\"125.00\" y1=\"62.00\" x2=\"125.00\" y2=\"74.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-num\" x1=\"130.00\" y1=\"62.00\" x2=\"130.00\" y2=\"88.00\" stroke=\"#111314\" stroke-width=\"2.2\"/>\n<line class=\"tick t-min\" x1=\"135.00\" y1=\"62.00\" x2=\"135.00\" y2=\"74.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-min\" x1=\"140.00\" y1=\"62.00\" x2=\"140.00\" y2=\"74.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-min\" x1=\"145.00\" y1=\"62.00\" x2=\"145.00\" y2=\"74.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-min\" x1=\"150.00\" y1=\"62.00\" x2=\"150.00\" y2=\"74.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-mid\" x1=\"155.00\" y1=\"62.00\" x2=\"155.00\" y2=\"81.00\" stroke=\"#111314\" stroke-width=\"1.8\"/>\n<line class=\"tick t-min\" x1=\"160.00\" y1=\"62.00\" x2=\"160.00\" y2=\"74.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-min\" x1=\"165.00\" y1=\"62.00\" x2=\"165.00\" y2=\"74.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-min\" x1=\"170.00\" y1=\"62.00\" x2=\"170.00\" y2=\"74.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-min\" x1=\"175.00\" y1=\"62.00\" x2=\"175.00\" y2=\"74.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-num\" x1=\"180.00\" y1=\"62.00\" x2=\"180.00\" y2=\"88.00\" stroke=\"#111314\" stroke-width=\"2.2\"/>\n<line class=\"tick t-min\" x1=\"185.00\" y1=\"62.00\" x2=\"185.00\" y2=\"74.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-min\" x1=\"190.00\" y1=\"62.00\" x2=\"190.00\" y2=\"74.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-min\" x1=\"195.00\" y1=\"62.00\" x2=\"195.00\" y2=\"74.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-min\" x1=\"200.00\" y1=\"62.00\" x2=\"200.00\" y2=\"74.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-mid\" x1=\"205.00\" y1=\"62.00\" x2=\"205.00\" y2=\"81.00\" stroke=\"#111314\" stroke-width=\"1.8\"/>\n<line class=\"tick t-min\" x1=\"210.00\" y1=\"62.00\" x2=\"210.00\" y2=\"74.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-min\" x1=\"215.00\" y1=\"62.00\" x2=\"215.00\" y2=\"74.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-min\" x1=\"220.00\" y1=\"62.00\" x2=\"220.00\" y2=\"74.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-min\" x1=\"225.00\" y1=\"62.00\" x2=\"225.00\" y2=\"74.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-num\" x1=\"230.00\" y1=\"62.00\" x2=\"230.00\" y2=\"88.00\" stroke=\"#111314\" stroke-width=\"2.2\"/>\n<line class=\"tick t-min\" x1=\"235.00\" y1=\"62.00\" x2=\"235.00\" y2=\"74.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-min\" x1=\"240.00\" y1=\"62.00\" x2=\"240.00\" y2=\"74.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-min\" x1=\"245.00\" y1=\"62.00\" x2=\"245.00\" y2=\"74.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-min\" x1=\"250.00\" y1=\"62.00\" x2=\"250.00\" y2=\"74.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-mid\" x1=\"255.00\" y1=\"62.00\" x2=\"255.00\" y2=\"81.00\" stroke=\"#111314\" stroke-width=\"1.8\"/>\n<line class=\"tick t-min\" x1=\"260.00\" y1=\"62.00\" x2=\"260.00\" y2=\"74.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-min\" x1=\"265.00\" y1=\"62.00\" x2=\"265.00\" y2=\"74.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-min\" x1=\"270.00\" y1=\"62.00\" x2=\"270.00\" y2=\"74.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-min\" x1=\"275.00\" y1=\"62.00\" x2=\"275.00\" y2=\"74.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-num\" x1=\"280.00\" y1=\"62.00\" x2=\"280.00\" y2=\"88.00\" stroke=\"#111314\" stroke-width=\"2.2\"/>\n<line class=\"tick t-min\" x1=\"285.00\" y1=\"62.00\" x2=\"285.00\" y2=\"74.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-min\" x1=\"290.00\" y1=\"62.00\" x2=\"290.00\" y2=\"74.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-min\" x1=\"295.00\" y1=\"62.00\" x2=\"295.00\" y2=\"74.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-min\" x1=\"300.00\" y1=\"62.00\" x2=\"300.00\" y2=\"74.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-mid\" x1=\"305.00\" y1=\"62.00\" x2=\"305.00\" y2=\"81.00\" stroke=\"#111314\" stroke-width=\"1.8\"/>\n<line class=\"tick t-min\" x1=\"310.00\" y1=\"62.00\" x2=\"310.00\" y2=\"74.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-min\" x1=\"315.00\" y1=\"62.00\" x2=\"315.00\" y2=\"74.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-min\" x1=\"320.00\" y1=\"62.00\" x2=\"320.00\" y2=\"74.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-min\" x1=\"325.00\" y1=\"62.00\" x2=\"325.00\" y2=\"74.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-num\" x1=\"330.00\" y1=\"62.00\" x2=\"330.00\" y2=\"88.00\" stroke=\"#111314\" stroke-width=\"2.2\"/>\n<line class=\"tick t-min\" x1=\"335.00\" y1=\"62.00\" x2=\"335.00\" y2=\"74.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-min\" x1=\"340.00\" y1=\"62.00\" x2=\"340.00\" y2=\"74.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-min\" x1=\"345.00\" y1=\"62.00\" x2=\"345.00\" y2=\"74.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-min\" x1=\"350.00\" y1=\"62.00\" x2=\"350.00\" y2=\"74.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-mid\" x1=\"355.00\" y1=\"62.00\" x2=\"355.00\" y2=\"81.00\" stroke=\"#111314\" stroke-width=\"1.8\"/>\n<line class=\"tick t-min\" x1=\"360.00\" y1=\"62.00\" x2=\"360.00\" y2=\"74.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-min\" x1=\"365.00\" y1=\"62.00\" x2=\"365.00\" y2=\"74.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-min\" x1=\"370.00\" y1=\"62.00\" x2=\"370.00\" y2=\"74.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-min\" x1=\"375.00\" y1=\"62.00\" x2=\"375.00\" y2=\"74.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-num\" x1=\"380.00\" y1=\"62.00\" x2=\"380.00\" y2=\"88.00\" stroke=\"#111314\" stroke-width=\"2.2\"/>\n<line class=\"tick t-min\" x1=\"385.00\" y1=\"62.00\" x2=\"385.00\" y2=\"74.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-min\" x1=\"390.00\" y1=\"62.00\" x2=\"390.00\" y2=\"74.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-min\" x1=\"395.00\" y1=\"62.00\" x2=\"395.00\" y2=\"74.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-min\" x1=\"400.00\" y1=\"62.00\" x2=\"400.00\" y2=\"74.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-mid\" x1=\"405.00\" y1=\"62.00\" x2=\"405.00\" y2=\"81.00\" stroke=\"#111314\" stroke-width=\"1.8\"/>\n<line class=\"tick t-min\" x1=\"410.00\" y1=\"62.00\" x2=\"410.00\" y2=\"74.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-min\" x1=\"415.00\" y1=\"62.00\" x2=\"415.00\" y2=\"74.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-min\" x1=\"420.00\" y1=\"62.00\" x2=\"420.00\" y2=\"74.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-min\" x1=\"425.00\" y1=\"62.00\" x2=\"425.00\" y2=\"74.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-num\" x1=\"430.00\" y1=\"62.00\" x2=\"430.00\" y2=\"88.00\" stroke=\"#111314\" stroke-width=\"2.2\"/>\n<line class=\"tick t-min\" x1=\"435.00\" y1=\"62.00\" x2=\"435.00\" y2=\"74.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-min\" x1=\"440.00\" y1=\"62.00\" x2=\"440.00\" y2=\"74.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-min\" x1=\"445.00\" y1=\"62.00\" x2=\"445.00\" y2=\"74.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-min\" x1=\"450.00\" y1=\"62.00\" x2=\"450.00\" y2=\"74.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-mid\" x1=\"455.00\" y1=\"62.00\" x2=\"455.00\" y2=\"81.00\" stroke=\"#111314\" stroke-width=\"1.8\"/>\n<line class=\"tick t-min\" x1=\"460.00\" y1=\"62.00\" x2=\"460.00\" y2=\"74.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-min\" x1=\"465.00\" y1=\"62.00\" x2=\"465.00\" y2=\"74.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-min\" x1=\"470.00\" y1=\"62.00\" x2=\"470.00\" y2=\"74.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-min\" x1=\"475.00\" y1=\"62.00\" x2=\"475.00\" y2=\"74.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-num\" x1=\"480.00\" y1=\"62.00\" x2=\"480.00\" y2=\"88.00\" stroke=\"#111314\" stroke-width=\"2.2\"/>\n<line class=\"tick t-min\" x1=\"485.00\" y1=\"62.00\" x2=\"485.00\" y2=\"74.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-min\" x1=\"490.00\" y1=\"62.00\" x2=\"490.00\" y2=\"74.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-min\" x1=\"495.00\" y1=\"62.00\" x2=\"495.00\" y2=\"74.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-min\" x1=\"500.00\" y1=\"62.00\" x2=\"500.00\" y2=\"74.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-mid\" x1=\"505.00\" y1=\"62.00\" x2=\"505.00\" y2=\"81.00\" stroke=\"#111314\" stroke-width=\"1.8\"/>\n<line class=\"tick t-min\" x1=\"510.00\" y1=\"62.00\" x2=\"510.00\" y2=\"74.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-min\" x1=\"515.00\" y1=\"62.00\" x2=\"515.00\" y2=\"74.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-min\" x1=\"520.00\" y1=\"62.00\" x2=\"520.00\" y2=\"74.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-min\" x1=\"525.00\" y1=\"62.00\" x2=\"525.00\" y2=\"74.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-num\" x1=\"530.00\" y1=\"62.00\" x2=\"530.00\" y2=\"88.00\" stroke=\"#111314\" stroke-width=\"2.2\"/>\n<text class=\"numeral\" x=\"30.00\" y=\"104.00\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" fill=\"#111314\">0</text>\n<text class=\"numeral\" x=\"80.00\" y=\"104.00\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" fill=\"#111314\">10</text>\n<text class=\"numeral\" x=\"130.00\" y=\"104.00\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" fill=\"#111314\">20</text>\n<text class=\"numeral\" x=\"180.00\" y=\"104.00\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" fill=\"#111314\">30</text>\n<text class=\"numeral\" x=\"230.00\" y=\"104.00\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" fill=\"#111314\">40</text>\n<text class=\"numeral\" x=\"280.00\" y=\"104.00\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" fill=\"#111314\">50</text>\n<text class=\"numeral\" x=\"330.00\" y=\"104.00\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" fill=\"#111314\">60</text>\n<text class=\"numeral\" x=\"380.00\" y=\"104.00\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" fill=\"#111314\">70</text>\n<text class=\"numeral\" x=\"430.00\" y=\"104.00\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" fill=\"#111314\">80</text>\n<text class=\"numeral\" x=\"480.00\" y=\"104.00\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" fill=\"#111314\">90</text>\n<text class=\"numeral\" x=\"530.00\" y=\"104.00\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" fill=\"#111314\">100</text>\n<text class=\"unit\" x=\"540.00\" y=\"120.00\" text-anchor=\"end\" font-size=\"13\" fill=\"#111314\">millimetres</text>\n</g>\n</svg></div>",
    "options": [
      {
        "text": "\\(53\\) millimetres",
        "correct": true,
        "feedback": "Correct. The strip runs from \\(38\\) to \\(91\\), so \\(91 − 38 = 53\\) mm."
      },
      {
        "text": "\\(67\\) millimetres",
        "correct": false,
        "feedback": "Chose \\(67\\) millimetres. Took the smaller digit from the larger in each column: \\(9 − 3 = 6\\) tens and \\(8 − 1 = 7\\) ones. In the ones column \\(1\\) is smaller than \\(8\\), so a ten must be regrouped: \\(91 − 38 = 53\\) mm.",
        "misconceptionId": "G4-COMPARE:d7-B"
      },
      {
        "text": "\\(129\\) millimetres",
        "correct": false,
        "feedback": "Chose \\(129\\) millimetres. Added the two marks, \\(38 + 91\\), instead of taking the left mark away from the right mark. \\(91 − 38 = 53\\) mm.",
        "misconceptionId": "G4-INSTRUMENT:d7-C"
      },
      {
        "text": "\\(54\\) millimetres",
        "correct": false,
        "feedback": "Chose \\(54\\) millimetres. Counted both end marks as part of the length by adding \\(1\\) to the difference. \\(91 − 38 = 53\\), and the length is the distance from one end to the other, so \\(53\\) mm.",
        "misconceptionId": "G4-INSTRUMENT:d7-D"
      }
    ],
    "backward": "Column addition and subtraction, from Chapter 2.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-COMPARE:d7-B",
        "description": "Chose \\(67\\) millimetres",
        "rootCause": "Values Not Actually Compared — Took the smaller digit from the larger in each column: \\(9 − 3 = 6\\) tens and \\(8 − 1 = 7\\) ones.",
        "remediation": "In the ones column \\(1\\) is smaller than \\(8\\), so a ten must be regrouped: \\(91 − 38 = 53\\) mm."
      },
      {
        "misconceptionId": "G4-INSTRUMENT:d7-C",
        "description": "Chose \\(129\\) millimetres",
        "rootCause": "Ruler, Jug or Dial Misread (Step Value in Units) — Added the two marks, \\(38 + 91\\), instead of taking the left mark away from the right mark.",
        "remediation": "\\(91 − 38 = 53\\) mm."
      },
      {
        "misconceptionId": "G4-INSTRUMENT:d7-D",
        "description": "Chose \\(54\\) millimetres",
        "rootCause": "Ruler, Jug or Dial Misread (Step Value in Units) — Counted both end marks as part of the length by adding \\(1\\) to the difference.",
        "remediation": "\\(91 − 38 = 53\\), and the length is the distance from one end to the other, so \\(53\\) mm."
      }
    ]
  },
  {
    "itemId": "d8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Converting between units",
    "question": "A milkman's can holds \\(1.4\\) litres of milk. His measuring cup is marked in millilitres. How many millilitres does the can hold?",
    "options": [
      {
        "text": "\\(140\\) millilitres",
        "correct": false,
        "feedback": "Chose \\(140\\) millilitres. Multiplied \\(1.4\\) by \\(100\\) instead of by \\(1000\\), so one zero was missing. \\(1.4 × 10 = 14\\) and \\(14 × 100 = 1400\\).",
        "misconceptionId": "G4-UNITCONV:d8-A"
      },
      {
        "text": "\\(1400\\) millilitres",
        "correct": true,
        "feedback": "Correct. \\(1\\) litre is \\(1000\\) millilitres, so \\(1.4 × 10 = 14\\) and \\(14 × 100 = 1400\\)."
      },
      {
        "text": "\\(1004\\) millilitres",
        "correct": false,
        "feedback": "Chose \\(1004\\) millilitres. Wrote \\(1.4\\) as \\(1\\) thousand and \\(4\\), which puts the \\(4\\) in the ones place. The \\(0.4\\) litre is \\(400\\) millilitres, so the total is \\(1400\\).",
        "misconceptionId": "G4-OTHER:d8-C"
      },
      {
        "text": "\\(14\\) millilitres",
        "correct": false,
        "feedback": "Chose \\(14\\) millilitres. Multiplied \\(1.4\\) by \\(10\\) only, which removes the point but is the first of two steps. \\(14 × 100 = 1400\\).",
        "misconceptionId": "G4-UNITCONV:d8-D"
      }
    ],
    "backward": "Multiplying a decimal by \\(10\\) and by \\(100\\), from Chapter 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-UNITCONV:d8-A",
        "description": "Chose \\(140\\) millilitres",
        "rootCause": "Unit Conversion Error (Multiplied by 10, 100 or 1000 Wrongly) — Multiplied \\(1.4\\) by \\(100\\) instead of by \\(1000\\), so one zero was missing.",
        "remediation": "\\(1.4 × 10 = 14\\) and \\(14 × 100 = 1400\\)."
      },
      {
        "misconceptionId": "G4-OTHER:d8-C",
        "description": "Chose \\(1004\\) millilitres",
        "rootCause": "Not Yet Grouped (Grade 4) — Wrote \\(1.4\\) as \\(1\\) thousand and \\(4\\), which puts the \\(4\\) in the ones place.",
        "remediation": "The \\(0.4\\) litre is \\(400\\) millilitres, so the total is \\(1400\\)."
      },
      {
        "misconceptionId": "G4-UNITCONV:d8-D",
        "description": "Chose \\(14\\) millilitres",
        "rootCause": "Unit Conversion Error (Multiplied by 10, 100 or 1000 Wrongly) — Multiplied \\(1.4\\) by \\(10\\) only, which removes the point but is the first of two steps.",
        "remediation": "\\(14 × 100 = 1400\\)."
      }
    ]
  },
  {
    "itemId": "d9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Mass",
    "question": "A farmer balances weights against a bag of tomatoes, bag T, on the balance shown. The balance is level. What is the mass of the bag T?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 600 276\" width=\"600\" height=\"276\" role=\"img\" aria-label=\"A balance with its beam level; the left pan holds a weight of 14 kilograms and a weight of 9 kilograms; the right pan holds one object labelled T and a weight of 17 kilograms; the mass of object T is not shown\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A balance with its beam level; the left pan holds a weight of 14 kilograms and a weight of 9 kilograms; the right pan holds one object labelled T and a weight of 17 kilograms; the mass of object T is not shown</title>\n<defs>\n<pattern id=\"h1\" patternUnits=\"userSpaceOnUse\" width=\"8\" height=\"8\"><line x1=\"0\" y1=\"8\" x2=\"8\" y2=\"0\" stroke=\"#111314\" stroke-width=\"1.4\"/></pattern>\n</defs>\n<rect width=\"600\" height=\"276\" rx=\"10\" fill=\"#ffffff\"/>\n<g class=\"fig fig-balance\" data-fig=\"-\">\n<path class=\"stand\" d=\"M 300 62 L 268 236 L 332 236 Z\" fill=\"#ffffff\" stroke=\"#111314\" stroke-width=\"3\" stroke-linejoin=\"round\"/>\n<rect class=\"base\" x=\"220.00\" y=\"236.00\" width=\"160.00\" height=\"12.00\" fill=\"#111314\"/>\n<line class=\"beam\" x1=\"90.00\" y1=\"62.00\" x2=\"510.00\" y2=\"62.00\" stroke=\"#111314\" stroke-width=\"6\" stroke-linecap=\"round\"/>\n<circle class=\"pivot\" cx=\"300\" cy=\"62\" r=\"8\" fill=\"#111314\"/>\n<line class=\"hanger\" x1=\"90.00\" y1=\"62.00\" x2=\"15.00\" y2=\"180.00\" stroke=\"#111314\" stroke-width=\"1.8\"/>\n<line class=\"hanger\" x1=\"90.00\" y1=\"62.00\" x2=\"165.00\" y2=\"180.00\" stroke=\"#111314\" stroke-width=\"1.8\"/>\n<rect class=\"pan\" x=\"15.00\" y=\"180.00\" width=\"150.00\" height=\"8.00\" fill=\"#111314\"/>\n<rect class=\"weight\" x=\"43.00\" y=\"146.00\" width=\"44.00\" height=\"32.00\" fill=\"#fdc57e\" stroke=\"#111314\" stroke-width=\"2\"/>\n<text class=\"wnum\" x=\"65.00\" y=\"167.00\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"#111314\">14</text>\n<rect class=\"weight\" x=\"93.00\" y=\"146.00\" width=\"44.00\" height=\"32.00\" fill=\"#fdc57e\" stroke=\"#111314\" stroke-width=\"2\"/>\n<text class=\"wnum\" x=\"115.00\" y=\"167.00\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"#111314\">9</text>\n<line class=\"hanger\" x1=\"510.00\" y1=\"62.00\" x2=\"435.00\" y2=\"180.00\" stroke=\"#111314\" stroke-width=\"1.8\"/>\n<line class=\"hanger\" x1=\"510.00\" y1=\"62.00\" x2=\"585.00\" y2=\"180.00\" stroke=\"#111314\" stroke-width=\"1.8\"/>\n<rect class=\"pan\" x=\"435.00\" y=\"180.00\" width=\"150.00\" height=\"8.00\" fill=\"#111314\"/>\n<rect class=\"obj\" x=\"463.00\" y=\"146.00\" width=\"44.00\" height=\"32.00\" fill=\"#66629c\" stroke=\"#111314\" stroke-width=\"2\"/>\n<text class=\"olabel\" x=\"485.00\" y=\"169.00\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#ffffff\" style=\"stroke:none\">T</text>\n<rect class=\"weight\" x=\"513.00\" y=\"146.00\" width=\"44.00\" height=\"32.00\" fill=\"#fdc57e\" stroke=\"#111314\" stroke-width=\"2\"/>\n<text class=\"wnum\" x=\"535.00\" y=\"167.00\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"#111314\">17</text>\n<text class=\"unit\" x=\"300.00\" y=\"268.00\" text-anchor=\"middle\" font-size=\"14\" fill=\"#111314\">masses in kilograms</text>\n</g>\n</svg></div>",
    "options": [
      {
        "text": "\\(6\\) kilograms",
        "correct": true,
        "feedback": "Correct. Both pans show the same mass. The left pan is \\(14 + 9 = 23\\) kilograms, so the tomatoes are \\(23 − 17 = 6\\) kilograms."
      },
      {
        "text": "\\(40\\) kilograms",
        "correct": false,
        "feedback": "Chose \\(40\\) kilograms. Added the \\(17\\) kilogram weight to the left total, \\(23 + 17 = 40\\). That weight is already on the right pan, so the tomatoes are \\(23 − 17 = 6\\).",
        "misconceptionId": "G4-JOINTAKE:d9-B"
      },
      {
        "text": "\\(3\\) kilograms",
        "correct": false,
        "feedback": "Chose \\(3\\) kilograms. Took the \\(14\\) kilogram weight away from the \\(17\\) kilogram weight, \\(17 − 14 = 3\\), and left the \\(9\\) kilogram weight out. Both pans hold \\(23\\) kilograms, so the tomatoes are \\(23 − 17 = 6\\).",
        "misconceptionId": "G4-OTHER:d9-C"
      },
      {
        "text": "\\(23\\) kilograms",
        "correct": false,
        "feedback": "Chose \\(23\\) kilograms. Added the two weights on the left pan, \\(14 + 9 = 23\\), and stopped. The right pan must show \\(23\\) as well, and the tomatoes are \\(23 − 17 = 6\\).",
        "misconceptionId": "G4-STOPPED:d9-D"
      }
    ],
    "backward": "Column addition and subtraction, from Chapter 2.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-JOINTAKE:d9-B",
        "description": "Chose \\(40\\) kilograms",
        "rootCause": "Added Where the Story Takes Away (or the Reverse) — Added the \\(17\\) kilogram weight to the left total, \\(23 + 17 = 40\\).",
        "remediation": "That weight is already on the right pan, so the tomatoes are \\(23 − 17 = 6\\)."
      },
      {
        "misconceptionId": "G4-OTHER:d9-C",
        "description": "Chose \\(3\\) kilograms",
        "rootCause": "Not Yet Grouped (Grade 4) — Took the \\(14\\) kilogram weight away from the \\(17\\) kilogram weight, \\(17 − 14 = 3\\), and left the \\(9\\) kilogram weight out.",
        "remediation": "Both pans hold \\(23\\) kilograms, so the tomatoes are \\(23 − 17 = 6\\)."
      },
      {
        "misconceptionId": "G4-STOPPED:d9-D",
        "description": "Chose \\(23\\) kilograms",
        "rootCause": "Last Step Missing (Stopped Too Soon) — Added the two weights on the left pan, \\(14 + 9 = 23\\), and stopped.",
        "remediation": "The right pan must show \\(23\\) as well, and the tomatoes are \\(23 − 17 = 6\\)."
      }
    ]
  },
  {
    "itemId": "d10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Reading, ordering and rounding measurements",
    "question": "Two shot put throws on the sports-day record sheet are \\(8.5\\) metres and \\(5.4\\) metres. Each throw is rounded to the nearest whole metre. What is the difference between the two rounded throws?",
    "options": [
      {
        "text": "\\(3\\) metres",
        "correct": false,
        "feedback": "Chose \\(3\\) metres. Rounded \\(8.5\\) down to \\(8\\) because the tenths digit is exactly \\(5\\), then took \\(8 − 5 = 3\\). A tenths digit of \\(5\\) rounds up, so \\(8.5\\) becomes \\(9\\) and \\(9 − 5 = 4\\).",
        "misconceptionId": "G4-ROUND:d10-A"
      },
      {
        "text": "\\(4\\) metres",
        "correct": true,
        "feedback": "Correct. \\(8.5\\) rounds up to \\(9\\) and \\(5.4\\) rounds down to \\(5\\), so \\(9 − 5 = 4\\) m."
      },
      {
        "text": "\\(3.1\\) metres",
        "correct": false,
        "feedback": "Chose \\(3.1\\) metres. Subtracted the two throws as they are, \\(8.5 − 5.4 = 3.1\\), and never rounded either one. After rounding the throws are \\(9\\) and \\(5\\), so the difference is \\(4\\).",
        "misconceptionId": "G4-ROUND:d10-C"
      },
      {
        "text": "\\(0\\) metres",
        "correct": false,
        "feedback": "Chose \\(0\\) metres. Rounded each throw to the nearest ten, so both became \\(10\\) and \\(10 − 10 = 0\\). The question asks for whole metres, which gives \\(9\\) and \\(5\\), and \\(9 − 5 = 4\\).",
        "misconceptionId": "G4-ROUND:d10-D"
      }
    ],
    "backward": "Rounding a decimal to the nearest whole number, from Chapter 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-ROUND:d10-A",
        "description": "Chose \\(3\\) metres",
        "rootCause": "Rounding or Significant Figures Error — Rounded \\(8.5\\) down to \\(8\\) because the tenths digit is exactly \\(5\\), then took \\(8 − 5 = 3\\).",
        "remediation": "A tenths digit of \\(5\\) rounds up, so \\(8.5\\) becomes \\(9\\) and \\(9 − 5 = 4\\)."
      },
      {
        "misconceptionId": "G4-ROUND:d10-C",
        "description": "Chose \\(3.1\\) metres",
        "rootCause": "Rounding or Significant Figures Error — Subtracted the two throws as they are, \\(8.5 − 5.4 = 3.1\\), and never rounded either one.",
        "remediation": "After rounding the throws are \\(9\\) and \\(5\\), so the difference is \\(4\\)."
      },
      {
        "misconceptionId": "G4-ROUND:d10-D",
        "description": "Chose \\(0\\) metres",
        "rootCause": "Rounding or Significant Figures Error — Rounded each throw to the nearest ten, so both became \\(10\\) and \\(10 − 10 = 0\\).",
        "remediation": "The question asks for whole metres, which gives \\(9\\) and \\(5\\), and \\(9 − 5 = 4\\)."
      }
    ]
  },
  {
    "itemId": "d11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Capacity",
    "question": "A milk booth has \\(950\\) millilitres of milk in a pan. It pours out \\(385\\) millilitres, then another \\(270\\) millilitres. How much milk is left in the pan?",
    "options": [
      {
        "text": "\\(305\\) millilitres",
        "correct": false,
        "feedback": "Chose \\(305\\) millilitres. Subtracted \\(950 − 385\\) but forgot to take \\(1\\) off the tens after borrowing, which gives \\(575\\), then \\(575 − 270 = 305\\).",
        "misconceptionId": "G4-STOPPED:d11-A"
      },
      {
        "text": "\\(565\\) millilitres",
        "correct": false,
        "feedback": "Chose \\(565\\) millilitres. Stopped after the first pour, \\(950 − 385 = 565\\), so the \\(270\\) millilitres of the second pour never came off.",
        "misconceptionId": "G4-STOPPED:d11-B"
      },
      {
        "text": "\\(655\\) millilitres",
        "correct": false,
        "feedback": "Chose \\(655\\) millilitres. Added the two pours, \\(385 + 270 = 655\\), and gave the amount poured out instead of the amount left.",
        "misconceptionId": "G4-WRONGOP:d11-C"
      },
      {
        "text": "\\(295\\) millilitres",
        "correct": true,
        "feedback": "Correct. \\(950 − 385 = 565\\), then \\(565 − 270 = 295\\) ml."
      }
    ],
    "backward": "Column addition and subtraction, from Chapter 2.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-STOPPED:d11-A",
        "description": "Chose \\(305\\) millilitres",
        "rootCause": "Last Step Missing (Stopped Too Soon) — Subtracted \\(950 − 385\\) but forgot to take \\(1\\) off the tens after borrowing, which gives \\(575\\), then \\(575 − 270 = 305\\).",
        "remediation": "Before answering, reread what the question asks for and check that your last number is that, not a halfway result."
      },
      {
        "misconceptionId": "G4-STOPPED:d11-B",
        "description": "Chose \\(565\\) millilitres",
        "rootCause": "Last Step Missing (Stopped Too Soon) — Stopped after the first pour, \\(950 − 385 = 565\\), so the \\(270\\) millilitres of the second pour never came off.",
        "remediation": "Before answering, reread what the question asks for and check that your last number is that, not a halfway result."
      },
      {
        "misconceptionId": "G4-WRONGOP:d11-C",
        "description": "Chose \\(655\\) millilitres",
        "rootCause": "Wrong Operation Substituted — Added the two pours, \\(385 + 270 = 655\\), and gave the amount poured out instead of the amount left.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "d12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Measure problems",
    "question": "A school trip bus can carry \\(90\\) kilograms of luggage. Two bags are loaded, one of \\(27\\) kilograms and one of \\(25\\) kilograms. How many more kilograms can the bus carry?",
    "options": [
      {
        "text": "\\(52\\) kilograms",
        "correct": false,
        "feedback": "Chose \\(52\\) kilograms. Added \\(27\\) and \\(25\\) and gave \\(52\\) as the answer, which is the load already on the bus; the room left is what remains of \\(90\\), so \\(90 − 52 = 38\\).",
        "misconceptionId": "G4-OTHER:d12-A"
      },
      {
        "text": "\\(42\\) kilograms",
        "correct": false,
        "feedback": "Chose \\(42\\) kilograms. Took the smaller digit from the larger in each column, \\(2 − 0 = 2\\) in the ones and \\(9 − 5 = 4\\) in the tens, but \\(90 − 52\\) needs a borrow and gives \\(38\\).",
        "misconceptionId": "G4-COMPARE:d12-B"
      },
      {
        "text": "\\(38\\) kilograms",
        "correct": true,
        "feedback": "Correct. Loaded: \\(27 + 25 = 52\\); room left: \\(90 − 52 = 38\\)."
      },
      {
        "text": "\\(63\\) kilograms",
        "correct": false,
        "feedback": "Chose \\(63\\) kilograms. Took away only the \\(27\\) kilograms bag from \\(90\\) and left out the \\(25\\) kilogram bag, but both are loaded, so \\(90 − 52 = 38\\).",
        "misconceptionId": "G4-INCOMPLETE:d12-D"
      }
    ],
    "backward": "Column addition and subtraction, from Chapter 2.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-OTHER:d12-A",
        "description": "Chose \\(52\\) kilograms",
        "rootCause": "Not Yet Grouped (Grade 4) — Added \\(27\\) and \\(25\\) and gave \\(52\\) as the answer, which is the load already on the bus; the room left is what remains of \\(90\\), so \\(90 − 52 = 38\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G4-COMPARE:d12-B",
        "description": "Chose \\(42\\) kilograms",
        "rootCause": "Values Not Actually Compared — Took the smaller digit from the larger in each column, \\(2 − 0 = 2\\) in the ones and \\(9 − 5 = 4\\) in the tens, but \\(90 − 52\\) needs a borrow and gives \\(38\\).",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:d12-D",
        "description": "Chose \\(63\\) kilograms",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Took away only the \\(27\\) kilograms bag from \\(90\\) and left out the \\(25\\) kilogram bag, but both are loaded, so \\(90 − 52 = 38\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "d13",
    "order": 13,
    "cluster": "C1",
    "clusterName": "Length",
    "question": "Which is the most sensible estimate for the length of the long wall of a classroom?",
    "options": [
      {
        "text": "\\(90\\) centimetres",
        "correct": false,
        "feedback": "Chose \\(90\\) centimetres. Estimated with centimetres and a number about as long as a table, but the long wall of a classroom is far longer than a table. It is about \\(9\\) metres.",
        "misconceptionId": "G4-UNITCHOICE:d13-A"
      },
      {
        "text": "\\(2\\) kilometres",
        "correct": false,
        "feedback": "Chose \\(2\\) kilometres. Estimated with kilometres, the unit for roads, but a classroom wall is far shorter than a road. It is about \\(9\\) metres.",
        "misconceptionId": "G4-UNITCHOICE:d13-B"
      },
      {
        "text": "\\(90\\) metres",
        "correct": false,
        "feedback": "Chose \\(90\\) metres. Estimated the right unit with a number ten times too large; a cricket pitch is \\(20\\) metres, and \\(90\\) metres is more than four of them end to end. The wall is about \\(9\\) metres.",
        "misconceptionId": "G4-ROUND:d13-C"
      },
      {
        "text": "\\(9\\) metres",
        "correct": true,
        "feedback": "Correct. The long wall of a classroom is about \\(9\\) metres, a few times the height of a door, so metres with a small number fit."
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-UNITCHOICE:d13-A",
        "description": "Chose \\(90\\) centimetres",
        "rootCause": "Unsuitable Unit Chosen for the Size Measured — Estimated with centimetres and a number about as long as a table, but the long wall of a classroom is far longer than a table.",
        "remediation": "It is about \\(9\\) metres."
      },
      {
        "misconceptionId": "G4-UNITCHOICE:d13-B",
        "description": "Chose \\(2\\) kilometres",
        "rootCause": "Unsuitable Unit Chosen for the Size Measured — Estimated with kilometres, the unit for roads, but a classroom wall is far shorter than a road.",
        "remediation": "It is about \\(9\\) metres."
      },
      {
        "misconceptionId": "G4-ROUND:d13-C",
        "description": "Chose \\(90\\) metres",
        "rootCause": "Rounding or Significant Figures Error — Estimated the right unit with a number ten times too large; a cricket pitch is \\(20\\) metres, and \\(90\\) metres is more than four of them end to end.",
        "remediation": "The wall is about \\(9\\) metres."
      }
    ]
  },
  {
    "itemId": "d14",
    "order": 14,
    "cluster": "C4",
    "clusterName": "Converting between units",
    "question": "A grocer's delivery route is \\(5.6\\) kilometres long. His map shows distances in metres. How many metres long is the route?",
    "options": [
      {
        "text": "\\(560\\) metres",
        "correct": false,
        "feedback": "Chose \\(560\\) metres. Used \\(100\\) metres for each kilometre of the route and worked \\(5.6 × 100\\). A kilometre is \\(1000\\) metres, so \\(5.6 × 10 = 56\\) and \\(56 × 100 = 5600\\).",
        "misconceptionId": "G4-UNITCONV:d14-A"
      },
      {
        "text": "\\(5006\\) metres",
        "correct": false,
        "feedback": "Chose \\(5006\\) metres. Wrote \\(5.6\\) as \\(5\\) thousand and \\(6\\), putting the \\(6\\) in the ones place. The \\(0.6\\) kilometre is \\(600\\) metres, so the total is \\(5600\\).",
        "misconceptionId": "G4-OTHER:d14-B"
      },
      {
        "text": "\\(5600\\) metres",
        "correct": true,
        "feedback": "Correct. \\(1\\) kilometre is \\(1000\\) metres, so \\(5.6 × 10 = 56\\) and \\(56 × 100 = 5600\\)."
      },
      {
        "text": "\\(56\\,000\\) metres",
        "correct": false,
        "feedback": "Chose \\(56\\,000\\) metres. Turned \\(5.6\\) into \\(56\\), then counted each of the \\(56\\) as \\(1000\\) metres and not \\(100\\). The route is \\(56 × 100 = 5600\\) metres.",
        "misconceptionId": "G4-UNITCONV:d14-D"
      }
    ],
    "backward": "Multiplying a decimal by \\(10\\) and by \\(100\\), from Chapter 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-UNITCONV:d14-A",
        "description": "Chose \\(560\\) metres",
        "rootCause": "Unit Conversion Error (Multiplied by 10, 100 or 1000 Wrongly) — Used \\(100\\) metres for each kilometre of the route and worked \\(5.6 × 100\\).",
        "remediation": "A kilometre is \\(1000\\) metres, so \\(5.6 × 10 = 56\\) and \\(56 × 100 = 5600\\)."
      },
      {
        "misconceptionId": "G4-OTHER:d14-B",
        "description": "Chose \\(5006\\) metres",
        "rootCause": "Not Yet Grouped (Grade 4) — Wrote \\(5.6\\) as \\(5\\) thousand and \\(6\\), putting the \\(6\\) in the ones place.",
        "remediation": "The \\(0.6\\) kilometre is \\(600\\) metres, so the total is \\(5600\\)."
      },
      {
        "misconceptionId": "G4-UNITCONV:d14-D",
        "description": "Chose \\(56\\,000\\) metres",
        "rootCause": "Unit Conversion Error (Multiplied by 10, 100 or 1000 Wrongly) — Turned \\(5.6\\) into \\(56\\), then counted each of the \\(56\\) as \\(1000\\) metres and not \\(100\\).",
        "remediation": "The route is \\(56 × 100 = 5600\\) metres."
      }
    ]
  },
  {
    "itemId": "d15",
    "order": 15,
    "cluster": "C2",
    "clusterName": "Mass",
    "question": "Two sacks of onions weigh \\(11\\) kilograms and \\(16\\) kilograms. A sack of potatoes weighs \\(25\\) kilograms. How much more do the two sacks of onions weigh together than the sack of potatoes?",
    "options": [
      {
        "text": "\\(2\\) kilograms",
        "correct": true,
        "feedback": "Correct. The onions together are \\(11 + 16 = 27\\) kilograms, and \\(27 − 25 = 2\\) kilograms more than the potatoes."
      },
      {
        "text": "\\(27\\) kilograms",
        "correct": false,
        "feedback": "Chose \\(27\\) kilograms. Added the two onion sacks, \\(11 + 16 = 27\\), and stopped. That is their total, and the difference from the potatoes is \\(27 − 25 = 2\\).",
        "misconceptionId": "G4-STOPPED:d15-B"
      },
      {
        "text": "\\(9\\) kilograms",
        "correct": false,
        "feedback": "Chose \\(9\\) kilograms. Took the heavier onion sack from the potato sack, \\(25 − 16 = 9\\). Both onion sacks count, so \\(11 + 16 = 27\\) and \\(27 − 25 = 2\\).",
        "misconceptionId": "G4-OTHER:d15-C"
      },
      {
        "text": "\\(14\\) kilograms",
        "correct": false,
        "feedback": "Chose \\(14\\) kilograms. Took the lighter onion sack from the potato sack, \\(25 − 11 = 14\\). Both onion sacks count, so \\(11 + 16 = 27\\) and \\(27 − 25 = 2\\).",
        "misconceptionId": "G4-OTHER:d15-D"
      }
    ],
    "backward": "Column addition and subtraction, from Chapter 2.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-STOPPED:d15-B",
        "description": "Chose \\(27\\) kilograms",
        "rootCause": "Last Step Missing (Stopped Too Soon) — Added the two onion sacks, \\(11 + 16 = 27\\), and stopped.",
        "remediation": "That is their total, and the difference from the potatoes is \\(27 − 25 = 2\\)."
      },
      {
        "misconceptionId": "G4-OTHER:d15-C",
        "description": "Chose \\(9\\) kilograms",
        "rootCause": "Not Yet Grouped (Grade 4) — Took the heavier onion sack from the potato sack, \\(25 − 16 = 9\\).",
        "remediation": "Both onion sacks count, so \\(11 + 16 = 27\\) and \\(27 − 25 = 2\\)."
      },
      {
        "misconceptionId": "G4-OTHER:d15-D",
        "description": "Chose \\(14\\) kilograms",
        "rootCause": "Not Yet Grouped (Grade 4) — Took the lighter onion sack from the potato sack, \\(25 − 11 = 14\\).",
        "remediation": "Both onion sacks count, so \\(11 + 16 = 27\\) and \\(27 − 25 = 2\\)."
      }
    ]
  },
  {
    "itemId": "d16",
    "order": 16,
    "cluster": "C5",
    "clusterName": "Reading, ordering and rounding measurements",
    "question": "The bar shown is Meera's height on the height chart of her classroom wall. Each step is \\(5\\) centimetres. How tall is Meera?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 190 268\" width=\"190\" height=\"268\" role=\"img\" aria-label=\"A vertical bar with a scale beside it; its scale runs from 100 to 150 centimetres in 10 equal steps, each step being 5 centimetres, with a number printed at every 2 steps, and the bar is filled to a level to be read from the scale\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A vertical bar with a scale beside it; its scale runs from 100 to 150 centimetres in 10 equal steps, each step being 5 centimetres, with a number printed at every 2 steps, and the bar is filled to a level to be read from the scale</title>\n<defs>\n<pattern id=\"h1\" patternUnits=\"userSpaceOnUse\" width=\"8\" height=\"8\"><line x1=\"0\" y1=\"8\" x2=\"8\" y2=\"0\" stroke=\"#111314\" stroke-width=\"1.4\"/></pattern>\n</defs>\n<rect width=\"190\" height=\"268\" rx=\"10\" fill=\"#ffffff\"/>\n<g class=\"fig fig-vbar\" data-fig=\"-\">\n<rect class=\"vessel\" x=\"30.00\" y=\"14.00\" width=\"44.00\" height=\"220.00\" fill=\"#ffffff\"/>\n<rect class=\"bar\" x=\"30.00\" y=\"36.00\" width=\"44.00\" height=\"198.00\" fill=\"#fdc57e\"/>\n<rect class=\"hatch\" x=\"30.00\" y=\"36.00\" width=\"44.00\" height=\"198.00\" fill=\"url(#h1)\"/>\n<rect class=\"frame\" x=\"30.00\" y=\"14.00\" width=\"44.00\" height=\"220.00\" fill=\"none\" stroke=\"#111314\" stroke-width=\"3\"/>\n<line class=\"tick t-num\" x1=\"74.00\" y1=\"234.00\" x2=\"94.00\" y2=\"234.00\" stroke=\"#111314\" stroke-width=\"2.2\"/>\n<line class=\"tick t-min\" x1=\"74.00\" y1=\"212.00\" x2=\"82.00\" y2=\"212.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-num\" x1=\"74.00\" y1=\"190.00\" x2=\"94.00\" y2=\"190.00\" stroke=\"#111314\" stroke-width=\"2.2\"/>\n<line class=\"tick t-min\" x1=\"74.00\" y1=\"168.00\" x2=\"82.00\" y2=\"168.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-num\" x1=\"74.00\" y1=\"146.00\" x2=\"94.00\" y2=\"146.00\" stroke=\"#111314\" stroke-width=\"2.2\"/>\n<line class=\"tick t-min\" x1=\"74.00\" y1=\"124.00\" x2=\"82.00\" y2=\"124.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-num\" x1=\"74.00\" y1=\"102.00\" x2=\"94.00\" y2=\"102.00\" stroke=\"#111314\" stroke-width=\"2.2\"/>\n<line class=\"tick t-min\" x1=\"74.00\" y1=\"80.00\" x2=\"82.00\" y2=\"80.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-num\" x1=\"74.00\" y1=\"58.00\" x2=\"94.00\" y2=\"58.00\" stroke=\"#111314\" stroke-width=\"2.2\"/>\n<line class=\"tick t-min\" x1=\"74.00\" y1=\"36.00\" x2=\"82.00\" y2=\"36.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-num\" x1=\"74.00\" y1=\"14.00\" x2=\"94.00\" y2=\"14.00\" stroke=\"#111314\" stroke-width=\"2.2\"/>\n<text class=\"numeral\" x=\"99.00\" y=\"238.90\" text-anchor=\"start\" font-size=\"14\" font-weight=\"700\" fill=\"#111314\">100</text>\n<text class=\"numeral\" x=\"99.00\" y=\"194.90\" text-anchor=\"start\" font-size=\"14\" font-weight=\"700\" fill=\"#111314\">110</text>\n<text class=\"numeral\" x=\"99.00\" y=\"150.90\" text-anchor=\"start\" font-size=\"14\" font-weight=\"700\" fill=\"#111314\">120</text>\n<text class=\"numeral\" x=\"99.00\" y=\"106.90\" text-anchor=\"start\" font-size=\"14\" font-weight=\"700\" fill=\"#111314\">130</text>\n<text class=\"numeral\" x=\"99.00\" y=\"62.90\" text-anchor=\"start\" font-size=\"14\" font-weight=\"700\" fill=\"#111314\">140</text>\n<text class=\"numeral\" x=\"99.00\" y=\"18.90\" text-anchor=\"start\" font-size=\"14\" font-weight=\"700\" fill=\"#111314\">150</text>\n<text class=\"unit\" x=\"52.00\" y=\"260.00\" text-anchor=\"middle\" font-size=\"14\" fill=\"#111314\">centimetres</text>\n</g>\n</svg></div>",
    "options": [
      {
        "text": "\\(45\\) centimetres",
        "correct": false,
        "feedback": "Chose \\(45\\) centimetres. Multiplied \\(9 × 5 = 45\\) and stopped, without adding the start of the scale. The top of the bar is \\(9\\) steps above \\(100\\), so \\(100 + 45 = 145\\).",
        "misconceptionId": "G4-STOPPED:d16-A"
      },
      {
        "text": "\\(145\\) centimetres",
        "correct": true,
        "feedback": "Correct. \\(9\\) steps of \\(5\\) cm is \\(9 × 5 = 45\\) cm, and \\(100 + 45 = 145\\) cm."
      },
      {
        "text": "\\(150\\) centimetres",
        "correct": false,
        "feedback": "Chose \\(150\\) centimetres. Read the top mark of the chart, \\(150\\), but the bar does not reach it. The top is \\(9\\) steps above \\(100\\), so \\(100 + 9 × 5 = 145\\).",
        "misconceptionId": "G4-INSTRUMENT:d16-C"
      },
      {
        "text": "\\(140\\) centimetres",
        "correct": false,
        "feedback": "Chose \\(140\\) centimetres. Read the last printed number below the top of the bar, \\(140\\), and did not count the step above it. The top is \\(9\\) steps above \\(100\\), so \\(100 + 9 × 5 = 145\\).",
        "misconceptionId": "G4-INSTRUMENT:d16-D"
      }
    ],
    "backward": "Reading a simple scale, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-STOPPED:d16-A",
        "description": "Chose \\(45\\) centimetres",
        "rootCause": "Last Step Missing (Stopped Too Soon) — Multiplied \\(9 × 5 = 45\\) and stopped, without adding the start of the scale.",
        "remediation": "The top of the bar is \\(9\\) steps above \\(100\\), so \\(100 + 45 = 145\\)."
      },
      {
        "misconceptionId": "G4-INSTRUMENT:d16-C",
        "description": "Chose \\(150\\) centimetres",
        "rootCause": "Ruler, Jug or Dial Misread (Step Value in Units) — Read the top mark of the chart, \\(150\\), but the bar does not reach it.",
        "remediation": "The top is \\(9\\) steps above \\(100\\), so \\(100 + 9 × 5 = 145\\)."
      },
      {
        "misconceptionId": "G4-INSTRUMENT:d16-D",
        "description": "Chose \\(140\\) centimetres",
        "rootCause": "Ruler, Jug or Dial Misread (Step Value in Units) — Read the last printed number below the top of the bar, \\(140\\), and did not count the step above it.",
        "remediation": "The top is \\(9\\) steps above \\(100\\), so \\(100 + 9 × 5 = 145\\)."
      }
    ]
  },
  {
    "itemId": "d17",
    "order": 17,
    "cluster": "C3",
    "clusterName": "Capacity",
    "question": "Ravi fills a bucket with \\(8\\) litres from a water tanker and a can with \\(6\\) litres. He uses \\(4\\) litres to wash his cart. How much of this water is left?",
    "options": [
      {
        "text": "\\(6\\) litres",
        "correct": false,
        "feedback": "Chose \\(6\\) litres. Subtracted the can from the bucket, \\(8 − 6 = 2\\), then added the \\(4\\) litres used, \\(2 + 4 = 6\\).",
        "misconceptionId": "G4-OTHER:d17-A"
      },
      {
        "text": "\\(14\\) litres",
        "correct": false,
        "feedback": "Chose \\(14\\) litres. Added \\(8 + 6 = 14\\) and left out the \\(4\\) litres used for washing.",
        "misconceptionId": "G4-INCOMPLETE:d17-B"
      },
      {
        "text": "\\(18\\) litres",
        "correct": false,
        "feedback": "Chose \\(18\\) litres. Added all three amounts, \\(8 + 6 + 4 = 18\\), though washing uses the water up.",
        "misconceptionId": "G4-OTHER:d17-C"
      },
      {
        "text": "\\(10\\) litres",
        "correct": true,
        "feedback": "Correct. \\(8 + 6 = 14\\) litres filled, then \\(14 − 4 = 10\\) litres left."
      }
    ],
    "backward": "Column addition and subtraction, from Chapter 2.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-OTHER:d17-A",
        "description": "Chose \\(6\\) litres",
        "rootCause": "Not Yet Grouped (Grade 4) — Subtracted the can from the bucket, \\(8 − 6 = 2\\), then added the \\(4\\) litres used, \\(2 + 4 = 6\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:d17-B",
        "description": "Chose \\(14\\) litres",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Added \\(8 + 6 = 14\\) and left out the \\(4\\) litres used for washing.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G4-OTHER:d17-C",
        "description": "Chose \\(18\\) litres",
        "rootCause": "Not Yet Grouped (Grade 4) — Added all three amounts, \\(8 + 6 + 4 = 18\\), though washing uses the water up.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "d18",
    "order": 18,
    "cluster": "C6",
    "clusterName": "Measure problems",
    "question": "A parcel costs ₹ \\(20\\) for the first kilogram. Each further kilogram costs ₹ \\(10\\). Rani posts a parcel of \\(4\\) kilograms. How much does she pay?",
    "options": [
      {
        "text": "₹ \\(80\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(80\\). Multiplied \\(4\\) by \\(20\\), charging every kilogram at the first-kilogram price, but only the first kilogram costs ₹ \\(20\\), so \\(20 + 3 × 10 = 50\\).",
        "misconceptionId": "G4-INCOMPLETE:d18-A"
      },
      {
        "text": "₹ \\(50\\)",
        "correct": true,
        "feedback": "Correct. Further kilograms: \\(4 − 1 = 3\\); \\(3 × 10 = 30\\); add the first kilogram: \\(20 + 30 = 50\\)."
      },
      {
        "text": "₹ \\(40\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(40\\). Multiplied \\(4\\) by \\(10\\), charging every kilogram at the further price, but the first kilogram costs ₹ \\(20\\), so \\(20 + 3 × 10 = 50\\).",
        "misconceptionId": "G4-UNITCONV:d18-C"
      },
      {
        "text": "₹ \\(60\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(60\\). Added the first ₹ \\(20\\) to \\(4 × 10 = 40\\), counting four further kilograms, but one of the \\(4\\) kilograms is the first, so \\(20 + 3 × 10 = 50\\).",
        "misconceptionId": "G4-COUNT:d18-D"
      }
    ],
    "backward": "Multiplying by a single digit, from Chapter 3.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-INCOMPLETE:d18-A",
        "description": "Chose ₹ \\(80\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Multiplied \\(4\\) by \\(20\\), charging every kilogram at the first-kilogram price, but only the first kilogram costs ₹ \\(20\\), so \\(20 + 3 × 10 = 50\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G4-UNITCONV:d18-C",
        "description": "Chose ₹ \\(40\\)",
        "rootCause": "Unit Conversion Error (Multiplied by 10, 100 or 1000 Wrongly) — Multiplied \\(4\\) by \\(10\\), charging every kilogram at the further price, but the first kilogram costs ₹ \\(20\\), so \\(20 + 3 × 10 = 50\\).",
        "remediation": "1 km = 1000 m, 1 m = 100 cm, 1 cm = 10 mm, 1 kg = 1000 g, 1 litre = 1000 ml: change every amount to the smaller unit before working."
      },
      {
        "misconceptionId": "G4-COUNT:d18-D",
        "description": "Chose ₹ \\(60\\)",
        "rootCause": "Counting Off-By-One — Added the first ₹ \\(20\\) to \\(4 × 10 = 40\\), counting four further kilograms, but one of the \\(4\\) kilograms is the first, so \\(20 + 3 × 10 = 50\\).",
        "remediation": "Count with a small case first and decide whether the end points are included."
      }
    ]
  },
  {
    "itemId": "d19",
    "order": 19,
    "cluster": "C1",
    "clusterName": "Length",
    "question": "The tape shown is a playground tape, and the strip along it marks a running track. Each step is \\(5\\) metres. How long is the track?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 600 134\" width=\"600\" height=\"134\" role=\"img\" aria-label=\"A horizontal ruler; its scale runs from 0 to 60 metres in 12 equal steps, each step being 5 metres, with a number printed at every 2 steps, and a strip lies along it, with both ends to be read from the ruler\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A horizontal ruler; its scale runs from 0 to 60 metres in 12 equal steps, each step being 5 metres, with a number printed at every 2 steps, and a strip lies along it, with both ends to be read from the ruler</title>\n<defs>\n<pattern id=\"h1\" patternUnits=\"userSpaceOnUse\" width=\"8\" height=\"8\"><line x1=\"0\" y1=\"8\" x2=\"8\" y2=\"0\" stroke=\"#111314\" stroke-width=\"1.4\"/></pattern>\n</defs>\n<rect width=\"600\" height=\"134\" rx=\"10\" fill=\"#ffffff\"/>\n<g class=\"fig fig-ruler\" data-fig=\"-\">\n<rect class=\"body\" x=\"16.00\" y=\"62.00\" width=\"568.00\" height=\"62.00\" fill=\"#ffffff\" stroke=\"#111314\" stroke-width=\"2\"/>\n<rect class=\"obj\" x=\"165.00\" y=\"28.00\" width=\"360.00\" height=\"34.00\" fill=\"#fbe6a0\" stroke=\"#111314\" stroke-width=\"2\"/>\n<rect class=\"hatch\" x=\"165.00\" y=\"28.00\" width=\"360.00\" height=\"34.00\" fill=\"url(#h1)\"/>\n<line class=\"tick t-num\" x1=\"30.00\" y1=\"62.00\" x2=\"30.00\" y2=\"88.00\" stroke=\"#111314\" stroke-width=\"2.2\"/>\n<line class=\"tick t-min\" x1=\"75.00\" y1=\"62.00\" x2=\"75.00\" y2=\"74.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-num\" x1=\"120.00\" y1=\"62.00\" x2=\"120.00\" y2=\"88.00\" stroke=\"#111314\" stroke-width=\"2.2\"/>\n<line class=\"tick t-min\" x1=\"165.00\" y1=\"62.00\" x2=\"165.00\" y2=\"74.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-num\" x1=\"210.00\" y1=\"62.00\" x2=\"210.00\" y2=\"88.00\" stroke=\"#111314\" stroke-width=\"2.2\"/>\n<line class=\"tick t-min\" x1=\"255.00\" y1=\"62.00\" x2=\"255.00\" y2=\"74.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-num\" x1=\"300.00\" y1=\"62.00\" x2=\"300.00\" y2=\"88.00\" stroke=\"#111314\" stroke-width=\"2.2\"/>\n<line class=\"tick t-min\" x1=\"345.00\" y1=\"62.00\" x2=\"345.00\" y2=\"74.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-num\" x1=\"390.00\" y1=\"62.00\" x2=\"390.00\" y2=\"88.00\" stroke=\"#111314\" stroke-width=\"2.2\"/>\n<line class=\"tick t-min\" x1=\"435.00\" y1=\"62.00\" x2=\"435.00\" y2=\"74.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-num\" x1=\"480.00\" y1=\"62.00\" x2=\"480.00\" y2=\"88.00\" stroke=\"#111314\" stroke-width=\"2.2\"/>\n<line class=\"tick t-min\" x1=\"525.00\" y1=\"62.00\" x2=\"525.00\" y2=\"74.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-num\" x1=\"570.00\" y1=\"62.00\" x2=\"570.00\" y2=\"88.00\" stroke=\"#111314\" stroke-width=\"2.2\"/>\n<text class=\"numeral\" x=\"30.00\" y=\"104.00\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" fill=\"#111314\">0</text>\n<text class=\"numeral\" x=\"120.00\" y=\"104.00\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" fill=\"#111314\">10</text>\n<text class=\"numeral\" x=\"210.00\" y=\"104.00\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" fill=\"#111314\">20</text>\n<text class=\"numeral\" x=\"300.00\" y=\"104.00\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" fill=\"#111314\">30</text>\n<text class=\"numeral\" x=\"390.00\" y=\"104.00\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" fill=\"#111314\">40</text>\n<text class=\"numeral\" x=\"480.00\" y=\"104.00\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" fill=\"#111314\">50</text>\n<text class=\"numeral\" x=\"570.00\" y=\"104.00\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" fill=\"#111314\">60</text>\n<text class=\"unit\" x=\"580.00\" y=\"120.00\" text-anchor=\"end\" font-size=\"13\" fill=\"#111314\">metres</text>\n</g>\n</svg></div>",
    "options": [
      {
        "text": "\\(40\\) metres",
        "correct": true,
        "feedback": "Correct. The track covers \\(11 − 3 = 8\\) steps, and \\(8 × 5 = 40\\) m."
      },
      {
        "text": "\\(45\\) metres",
        "correct": false,
        "feedback": "Chose \\(45\\) metres. Counted \\(9\\) marks from the start of the strip to its end instead of \\(8\\) steps, then multiplied by \\(5\\). \\(9 × 5 = 45\\), but \\(8\\) steps give \\(8 × 5 = 40\\) m.",
        "misconceptionId": "G4-INSTRUMENT:d19-B"
      },
      {
        "text": "\\(8\\) metres",
        "correct": false,
        "feedback": "Chose \\(8\\) metres. Took the start of \\(3\\) steps from the end of \\(11\\) steps and counted each step as \\(1\\) metre, but each step is \\(5\\) metres. \\(11 − 3 = 8\\) steps, and \\(8 × 5 = 40\\) m.",
        "misconceptionId": "G4-INSTRUMENT:d19-C"
      },
      {
        "text": "\\(55\\) metres",
        "correct": false,
        "feedback": "Chose \\(55\\) metres. Read only the end of the strip, \\(11\\) steps × \\(5 = 55\\), and did not take away the start at \\(3\\) steps. \\(8\\) steps × \\(5 = 40\\) m.",
        "misconceptionId": "G4-STOPPED:d19-D"
      }
    ],
    "backward": "Reading a simple scale, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-INSTRUMENT:d19-B",
        "description": "Chose \\(45\\) metres",
        "rootCause": "Ruler, Jug or Dial Misread (Step Value in Units) — Counted \\(9\\) marks from the start of the strip to its end instead of \\(8\\) steps, then multiplied by \\(5\\).",
        "remediation": "\\(9 × 5 = 45\\), but \\(8\\) steps give \\(8 × 5 = 40\\) m."
      },
      {
        "misconceptionId": "G4-INSTRUMENT:d19-C",
        "description": "Chose \\(8\\) metres",
        "rootCause": "Ruler, Jug or Dial Misread (Step Value in Units) — Took the start of \\(3\\) steps from the end of \\(11\\) steps and counted each step as \\(1\\) metre, but each step is \\(5\\) metres.",
        "remediation": "\\(11 − 3 = 8\\) steps, and \\(8 × 5 = 40\\) m."
      },
      {
        "misconceptionId": "G4-STOPPED:d19-D",
        "description": "Chose \\(55\\) metres",
        "rootCause": "Last Step Missing (Stopped Too Soon) — Read only the end of the strip, \\(11\\) steps × \\(5 = 55\\), and did not take away the start at \\(3\\) steps.",
        "remediation": "\\(8\\) steps × \\(5 = 40\\) m."
      }
    ]
  },
  {
    "itemId": "d20",
    "order": 20,
    "cluster": "C4",
    "clusterName": "Converting between units",
    "question": "A florist buys \\(3.5\\) metres of ribbon. How many centimetres of ribbon is that?",
    "options": [
      {
        "text": "\\(35\\) centimetres",
        "correct": false,
        "feedback": "Chose \\(35\\) centimetres. Multiplied \\(3.5\\) by \\(10\\) instead of by \\(100\\), which is one zero short. \\(3.5 × 100 = 350\\).",
        "misconceptionId": "G4-UNITCONV:d20-A"
      },
      {
        "text": "\\(3500\\) centimetres",
        "correct": false,
        "feedback": "Chose \\(3500\\) centimetres. Gave each metre of cloth \\(1000\\) centimetres and worked \\(3.5 × 1000\\). A metre is \\(100\\) centimetres, so \\(3.5 × 100 = 350\\).",
        "misconceptionId": "G4-UNITCONV:d20-B"
      },
      {
        "text": "\\(350\\) centimetres",
        "correct": true,
        "feedback": "Correct. \\(1\\) metre is \\(100\\) centimetres, so \\(3.5 × 100 = 350\\)."
      },
      {
        "text": "\\(305\\) centimetres",
        "correct": false,
        "feedback": "Chose \\(305\\) centimetres. Joined \\(3\\) hundred and \\(5\\) ones, so the half metre of \\(50\\) centimetres was lost. \\(3 × 100 = 300\\) and \\(0.5 × 100 = 50\\), giving \\(350\\).",
        "misconceptionId": "G4-OTHER:d20-D"
      }
    ],
    "backward": "Multiplying a decimal by \\(10\\) and by \\(100\\), from Chapter 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-UNITCONV:d20-A",
        "description": "Chose \\(35\\) centimetres",
        "rootCause": "Unit Conversion Error (Multiplied by 10, 100 or 1000 Wrongly) — Multiplied \\(3.5\\) by \\(10\\) instead of by \\(100\\), which is one zero short.",
        "remediation": "\\(3.5 × 100 = 350\\)."
      },
      {
        "misconceptionId": "G4-UNITCONV:d20-B",
        "description": "Chose \\(3500\\) centimetres",
        "rootCause": "Unit Conversion Error (Multiplied by 10, 100 or 1000 Wrongly) — Gave each metre of cloth \\(1000\\) centimetres and worked \\(3.5 × 1000\\).",
        "remediation": "A metre is \\(100\\) centimetres, so \\(3.5 × 100 = 350\\)."
      },
      {
        "misconceptionId": "G4-OTHER:d20-D",
        "description": "Chose \\(305\\) centimetres",
        "rootCause": "Not Yet Grouped (Grade 4) — Joined \\(3\\) hundred and \\(5\\) ones, so the half metre of \\(50\\) centimetres was lost.",
        "remediation": "\\(3 × 100 = 300\\) and \\(0.5 × 100 = 50\\), giving \\(350\\)."
      }
    ]
  },
  {
    "itemId": "d21",
    "order": 21,
    "cluster": "C2",
    "clusterName": "Mass",
    "question": "A parcel at the post office holds a book of \\(365\\) grams, a box of \\(280\\) grams and a pouch of \\(195\\) grams. What is the total mass of the parcel?",
    "options": [
      {
        "text": "\\(640\\) grams",
        "correct": false,
        "feedback": "Chose \\(640\\) grams. Added the columns but forgot to carry the \\(2\\) from the tens into the hundreds, so the hundreds came to \\(3 + 2 + 1 = 6\\). With the carry it is \\(8\\) hundreds, \\(840\\).",
        "misconceptionId": "G4-CARRY:d21-A"
      },
      {
        "text": "\\(830\\) grams",
        "correct": false,
        "feedback": "Chose \\(830\\) grams. Added the columns but forgot to carry the \\(1\\) from the ones into the tens, so the tens came to \\(6 + 8 + 9 = 23\\). With the carry it is \\(24\\) tens, \\(840\\).",
        "misconceptionId": "G4-CARRY:d21-B"
      },
      {
        "text": "\\(645\\) grams",
        "correct": false,
        "feedback": "Chose \\(645\\) grams. Added the book and the box only, \\(365 + 280 = 645\\), and left the pouch out. The pouch is in the parcel, so \\(645 + 195 = 840\\).",
        "misconceptionId": "G4-INCOMPLETE:d21-C"
      },
      {
        "text": "\\(840\\) grams",
        "correct": true,
        "feedback": "Correct. \\(365 + 280 = 645\\), then \\(645 + 195 = 840\\) grams."
      }
    ],
    "backward": "Column addition and subtraction, from Chapter 2.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-CARRY:d21-A",
        "description": "Chose \\(640\\) grams",
        "rootCause": "Carry Missed or Doubled When Adding — Added the columns but forgot to carry the \\(2\\) from the tens into the hundreds, so the hundreds came to \\(3 + 2 + 1 = 6\\).",
        "remediation": "With the carry it is \\(8\\) hundreds, \\(840\\)."
      },
      {
        "misconceptionId": "G4-CARRY:d21-B",
        "description": "Chose \\(830\\) grams",
        "rootCause": "Carry Missed or Doubled When Adding — Added the columns but forgot to carry the \\(1\\) from the ones into the tens, so the tens came to \\(6 + 8 + 9 = 23\\).",
        "remediation": "With the carry it is \\(24\\) tens, \\(840\\)."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:d21-C",
        "description": "Chose \\(645\\) grams",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Added the book and the box only, \\(365 + 280 = 645\\), and left the pouch out.",
        "remediation": "The pouch is in the parcel, so \\(645 + 195 = 840\\)."
      }
    ]
  },
  {
    "itemId": "d22",
    "order": 22,
    "cluster": "C5",
    "clusterName": "Reading, ordering and rounding measurements",
    "question": "The jug shown holds water, and its top mark is the full mark. Each step is \\(50\\) millilitres. How much more water is needed to fill the jug to the top mark?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 190 282\" width=\"190\" height=\"282\" role=\"img\" aria-label=\"A measuring jug; its scale runs from 0 to 500 millilitres in 10 equal steps, each step being 50 millilitres, with a number printed at every 2 steps, and the liquid in it is to be read from the jug\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A measuring jug; its scale runs from 0 to 500 millilitres in 10 equal steps, each step being 50 millilitres, with a number printed at every 2 steps, and the liquid in it is to be read from the jug</title>\n<defs>\n<pattern id=\"h1\" patternUnits=\"userSpaceOnUse\" width=\"8\" height=\"8\"><line x1=\"0\" y1=\"8\" x2=\"8\" y2=\"0\" stroke=\"#111314\" stroke-width=\"1.4\"/></pattern>\n</defs>\n<rect width=\"190\" height=\"282\" rx=\"10\" fill=\"#ffffff\"/>\n<g class=\"fig fig-jug\" data-fig=\"-\">\n<rect class=\"vessel\" x=\"30.00\" y=\"14.00\" width=\"80.00\" height=\"234.00\" fill=\"#ffffff\"/>\n<rect class=\"liquid\" x=\"30.00\" y=\"182.00\" width=\"80.00\" height=\"66.00\" fill=\"#00908a\"/>\n<line class=\"surface\" x1=\"30.00\" y1=\"182.00\" x2=\"110.00\" y2=\"182.00\" stroke=\"#111314\" stroke-width=\"2.5\"/>\n<path class=\"handle\" d=\"M 30.00 36.00 C 6.00 36.00 6.00 84.00 30.00 84.00\" fill=\"none\" stroke=\"#111314\" stroke-width=\"3\"/>\n<rect class=\"frame\" x=\"30.00\" y=\"14.00\" width=\"80.00\" height=\"234.00\" fill=\"none\" stroke=\"#111314\" stroke-width=\"3\"/>\n<line class=\"tick t-num\" x1=\"88.00\" y1=\"248.00\" x2=\"110.00\" y2=\"248.00\" stroke=\"#111314\" stroke-width=\"2.2\"/>\n<line class=\"tick t-min\" x1=\"101.00\" y1=\"226.00\" x2=\"110.00\" y2=\"226.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-num\" x1=\"88.00\" y1=\"204.00\" x2=\"110.00\" y2=\"204.00\" stroke=\"#111314\" stroke-width=\"2.2\"/>\n<line class=\"tick t-min\" x1=\"101.00\" y1=\"182.00\" x2=\"110.00\" y2=\"182.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-num\" x1=\"88.00\" y1=\"160.00\" x2=\"110.00\" y2=\"160.00\" stroke=\"#111314\" stroke-width=\"2.2\"/>\n<line class=\"tick t-min\" x1=\"101.00\" y1=\"138.00\" x2=\"110.00\" y2=\"138.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-num\" x1=\"88.00\" y1=\"116.00\" x2=\"110.00\" y2=\"116.00\" stroke=\"#111314\" stroke-width=\"2.2\"/>\n<line class=\"tick t-min\" x1=\"101.00\" y1=\"94.00\" x2=\"110.00\" y2=\"94.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-num\" x1=\"88.00\" y1=\"72.00\" x2=\"110.00\" y2=\"72.00\" stroke=\"#111314\" stroke-width=\"2.2\"/>\n<line class=\"tick t-min\" x1=\"101.00\" y1=\"50.00\" x2=\"110.00\" y2=\"50.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-num\" x1=\"88.00\" y1=\"28.00\" x2=\"110.00\" y2=\"28.00\" stroke=\"#111314\" stroke-width=\"2.2\"/>\n<text class=\"numeral\" x=\"119.00\" y=\"252.90\" text-anchor=\"start\" font-size=\"14\" font-weight=\"700\" fill=\"#111314\">0</text>\n<text class=\"numeral\" x=\"119.00\" y=\"208.90\" text-anchor=\"start\" font-size=\"14\" font-weight=\"700\" fill=\"#111314\">100</text>\n<text class=\"numeral\" x=\"119.00\" y=\"164.90\" text-anchor=\"start\" font-size=\"14\" font-weight=\"700\" fill=\"#111314\">200</text>\n<text class=\"numeral\" x=\"119.00\" y=\"120.90\" text-anchor=\"start\" font-size=\"14\" font-weight=\"700\" fill=\"#111314\">300</text>\n<text class=\"numeral\" x=\"119.00\" y=\"76.90\" text-anchor=\"start\" font-size=\"14\" font-weight=\"700\" fill=\"#111314\">400</text>\n<text class=\"numeral\" x=\"119.00\" y=\"32.90\" text-anchor=\"start\" font-size=\"14\" font-weight=\"700\" fill=\"#111314\">500</text>\n<text class=\"unit\" x=\"70.00\" y=\"274.00\" text-anchor=\"middle\" font-size=\"14\" fill=\"#111314\">millilitres</text>\n</g>\n</svg></div>",
    "options": [
      {
        "text": "\\(150\\) millilitres",
        "correct": false,
        "feedback": "Chose \\(150\\) millilitres. Found the water already in the jug, \\(3 × 50 = 150\\), and stopped there, so it answers how full the jug is and not how much more it needs. The space left is \\(500 − 150 = 350\\).",
        "misconceptionId": "G4-WRONGQ:d22-A"
      },
      {
        "text": "\\(300\\) millilitres",
        "correct": false,
        "feedback": "Chose \\(300\\) millilitres. Counted \\(6\\) steps from the water up to the top mark instead of \\(7\\), so \\(6 × 50 = 300\\). The gap is \\(10 − 3 = 7\\) steps, and \\(7 × 50 = 350\\).",
        "misconceptionId": "G4-INSTRUMENT:d22-B"
      },
      {
        "text": "\\(350\\) millilitres",
        "correct": true,
        "feedback": "Correct. The water is \\(3 × 50 = 150\\) ml, and the top mark is \\(500\\) ml, so \\(500 − 150 = 350\\) ml more."
      },
      {
        "text": "\\(400\\) millilitres",
        "correct": false,
        "feedback": "Chose \\(400\\) millilitres. Counted the marks from the water level up to the top mark, both ends included, as \\(8\\) and multiplied \\(8 × 50 = 400\\). There are \\(7\\) steps between them, so \\(7 × 50 = 350\\).",
        "misconceptionId": "G4-INSTRUMENT:d22-D"
      }
    ],
    "backward": "Reading a simple scale, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-WRONGQ:d22-A",
        "description": "Chose \\(150\\) millilitres",
        "rootCause": "Wrong Value Reported — Found the water already in the jug, \\(3 × 50 = 150\\), and stopped there, so it answers how full the jug is and not how much more it needs.",
        "remediation": "The space left is \\(500 − 150 = 350\\)."
      },
      {
        "misconceptionId": "G4-INSTRUMENT:d22-B",
        "description": "Chose \\(300\\) millilitres",
        "rootCause": "Ruler, Jug or Dial Misread (Step Value in Units) — Counted \\(6\\) steps from the water up to the top mark instead of \\(7\\), so \\(6 × 50 = 300\\).",
        "remediation": "The gap is \\(10 − 3 = 7\\) steps, and \\(7 × 50 = 350\\)."
      },
      {
        "misconceptionId": "G4-INSTRUMENT:d22-D",
        "description": "Chose \\(400\\) millilitres",
        "rootCause": "Ruler, Jug or Dial Misread (Step Value in Units) — Counted the marks from the water level up to the top mark, both ends included, as \\(8\\) and multiplied \\(8 × 50 = 400\\).",
        "remediation": "There are \\(7\\) steps between them, so \\(7 × 50 = 350\\)."
      }
    ]
  },
  {
    "itemId": "d23",
    "order": 23,
    "cluster": "C3",
    "clusterName": "Capacity",
    "question": "A water drum holds \\(30\\) litres when full. It has \\(13\\) litres in it. A can of \\(9\\) litres is poured in. How many more litres fill the drum?",
    "options": [
      {
        "text": "\\(8\\) litres",
        "correct": true,
        "feedback": "Correct. \\(13 + 9 = 22\\) litres in the drum, then \\(30 − 22 = 8\\) litres more."
      },
      {
        "text": "\\(22\\) litres",
        "correct": false,
        "feedback": "Chose \\(22\\) litres. Added \\(13 + 9 = 22\\), which is the water in the drum now, not the space still empty.",
        "misconceptionId": "G4-OTHER:d23-B"
      },
      {
        "text": "\\(17\\) litres",
        "correct": false,
        "feedback": "Chose \\(17\\) litres. Subtracted only the water already inside, \\(30 − 13 = 17\\), and left out the \\(9\\)-litre can.",
        "misconceptionId": "G4-INCOMPLETE:d23-C"
      },
      {
        "text": "\\(21\\) litres",
        "correct": false,
        "feedback": "Chose \\(21\\) litres. Subtracted only the can, \\(30 − 9 = 21\\), and left out the \\(13\\) litres already inside.",
        "misconceptionId": "G4-INCOMPLETE:d23-D"
      }
    ],
    "backward": "Column addition and subtraction, from Chapter 2.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-OTHER:d23-B",
        "description": "Chose \\(22\\) litres",
        "rootCause": "Not Yet Grouped (Grade 4) — Added \\(13 + 9 = 22\\), which is the water in the drum now, not the space still empty.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:d23-C",
        "description": "Chose \\(17\\) litres",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Subtracted only the water already inside, \\(30 − 13 = 17\\), and left out the \\(9\\)-litre can.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:d23-D",
        "description": "Chose \\(21\\) litres",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Subtracted only the can, \\(30 − 9 = 21\\), and left out the \\(13\\) litres already inside.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "d24",
    "order": 24,
    "cluster": "C6",
    "clusterName": "Measure problems",
    "question": "A tailor has a roll of \\(150\\) metres of cloth. He uses \\(35\\) metres for shirts and \\(28\\) metres for trousers. How many metres of cloth are left?",
    "options": [
      {
        "text": "\\(63\\) metres",
        "correct": false,
        "feedback": "Chose \\(63\\) metres. Added \\(35\\) and \\(28\\) to get \\(63\\) and stopped, but the question asks for what is left, so \\(150 − 63 = 87\\).",
        "misconceptionId": "G4-WRONGQ:d24-A"
      },
      {
        "text": "\\(87\\) metres",
        "correct": true,
        "feedback": "Correct. Used: \\(35 + 28 = 63\\); left: \\(150 − 63 = 87\\)."
      },
      {
        "text": "\\(97\\) metres",
        "correct": false,
        "feedback": "Chose \\(97\\) metres. Forgot the carry in \\(35 + 28\\), writing \\(53\\), then took \\(150 − 53 = 97\\), but \\(5 + 8 = 13\\) carries a ten and the used cloth is \\(63\\), so \\(150 − 63 = 87\\).",
        "misconceptionId": "G4-CARRY:d24-C"
      },
      {
        "text": "\\(122\\) metres",
        "correct": false,
        "feedback": "Chose \\(122\\) metres. Took away only the \\(28\\) metres for trousers and left out the \\(35\\) metres for shirts, but both were used, so \\(150 − 63 = 87\\).",
        "misconceptionId": "G4-INCOMPLETE:d24-D"
      }
    ],
    "backward": "Column addition and subtraction, from Chapter 2.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-WRONGQ:d24-A",
        "description": "Chose \\(63\\) metres",
        "rootCause": "Wrong Value Reported — Added \\(35\\) and \\(28\\) to get \\(63\\) and stopped, but the question asks for what is left, so \\(150 − 63 = 87\\).",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G4-CARRY:d24-C",
        "description": "Chose \\(97\\) metres",
        "rootCause": "Carry Missed or Doubled When Adding — Forgot the carry in \\(35 + 28\\), writing \\(53\\), then took \\(150 − 53 = 97\\), but \\(5 + 8 = 13\\) carries a ten and the used cloth is \\(63\\), so \\(150 − 63 = 87\\).",
        "remediation": "When a column makes 10 or more, write the ones and carry one ten into the next column, exactly once."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:d24-D",
        "description": "Chose \\(122\\) metres",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Took away only the \\(28\\) metres for trousers and left out the \\(35\\) metres for shirts, but both were used, so \\(150 − 63 = 87\\).",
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
    "question": "A ribbon lies along the tape shown, starting at the \\(17\\) centimetre mark. How long is the ribbon?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 600 134\" width=\"600\" height=\"134\" role=\"img\" aria-label=\"A horizontal ruler; its scale runs from 0 to 100 centimetres in 100 equal steps, each step being 1 centimetre, with a number printed at every 10 steps, and a strip lies along it, with its left end 17 steps above 0 and its right end to be read from the ruler\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A horizontal ruler; its scale runs from 0 to 100 centimetres in 100 equal steps, each step being 1 centimetre, with a number printed at every 10 steps, and a strip lies along it, with its left end 17 steps above 0 and its right end to be read from the ruler</title>\n<defs>\n<pattern id=\"h1\" patternUnits=\"userSpaceOnUse\" width=\"8\" height=\"8\"><line x1=\"0\" y1=\"8\" x2=\"8\" y2=\"0\" stroke=\"#111314\" stroke-width=\"1.4\"/></pattern>\n</defs>\n<rect width=\"600\" height=\"134\" rx=\"10\" fill=\"#ffffff\"/>\n<g class=\"fig fig-ruler\" data-fig=\"-\">\n<rect class=\"body\" x=\"16.00\" y=\"62.00\" width=\"528.00\" height=\"62.00\" fill=\"#ffffff\" stroke=\"#111314\" stroke-width=\"2\"/>\n<rect class=\"obj\" x=\"115.00\" y=\"28.00\" width=\"225.00\" height=\"34.00\" fill=\"#fbe6a0\" stroke=\"#111314\" stroke-width=\"2\"/>\n<rect class=\"hatch\" x=\"115.00\" y=\"28.00\" width=\"225.00\" height=\"34.00\" fill=\"url(#h1)\"/>\n<line class=\"tick t-num\" x1=\"30.00\" y1=\"62.00\" x2=\"30.00\" y2=\"88.00\" stroke=\"#111314\" stroke-width=\"2.2\"/>\n<line class=\"tick t-min\" x1=\"35.00\" y1=\"62.00\" x2=\"35.00\" y2=\"74.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-min\" x1=\"40.00\" y1=\"62.00\" x2=\"40.00\" y2=\"74.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-min\" x1=\"45.00\" y1=\"62.00\" x2=\"45.00\" y2=\"74.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-min\" x1=\"50.00\" y1=\"62.00\" x2=\"50.00\" y2=\"74.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-mid\" x1=\"55.00\" y1=\"62.00\" x2=\"55.00\" y2=\"81.00\" stroke=\"#111314\" stroke-width=\"1.8\"/>\n<line class=\"tick t-min\" x1=\"60.00\" y1=\"62.00\" x2=\"60.00\" y2=\"74.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-min\" x1=\"65.00\" y1=\"62.00\" x2=\"65.00\" y2=\"74.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-min\" x1=\"70.00\" y1=\"62.00\" x2=\"70.00\" y2=\"74.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-min\" x1=\"75.00\" y1=\"62.00\" x2=\"75.00\" y2=\"74.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-num\" x1=\"80.00\" y1=\"62.00\" x2=\"80.00\" y2=\"88.00\" stroke=\"#111314\" stroke-width=\"2.2\"/>\n<line class=\"tick t-min\" x1=\"85.00\" y1=\"62.00\" x2=\"85.00\" y2=\"74.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-min\" x1=\"90.00\" y1=\"62.00\" x2=\"90.00\" y2=\"74.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-min\" x1=\"95.00\" y1=\"62.00\" x2=\"95.00\" y2=\"74.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-min\" x1=\"100.00\" y1=\"62.00\" x2=\"100.00\" y2=\"74.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-mid\" x1=\"105.00\" y1=\"62.00\" x2=\"105.00\" y2=\"81.00\" stroke=\"#111314\" stroke-width=\"1.8\"/>\n<line class=\"tick t-min\" x1=\"110.00\" y1=\"62.00\" x2=\"110.00\" y2=\"74.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-min\" x1=\"115.00\" y1=\"62.00\" x2=\"115.00\" y2=\"74.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-min\" x1=\"120.00\" y1=\"62.00\" x2=\"120.00\" y2=\"74.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-min\" x1=\"125.00\" y1=\"62.00\" x2=\"125.00\" y2=\"74.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-num\" x1=\"130.00\" y1=\"62.00\" x2=\"130.00\" y2=\"88.00\" stroke=\"#111314\" stroke-width=\"2.2\"/>\n<line class=\"tick t-min\" x1=\"135.00\" y1=\"62.00\" x2=\"135.00\" y2=\"74.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-min\" x1=\"140.00\" y1=\"62.00\" x2=\"140.00\" y2=\"74.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-min\" x1=\"145.00\" y1=\"62.00\" x2=\"145.00\" y2=\"74.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-min\" x1=\"150.00\" y1=\"62.00\" x2=\"150.00\" y2=\"74.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-mid\" x1=\"155.00\" y1=\"62.00\" x2=\"155.00\" y2=\"81.00\" stroke=\"#111314\" stroke-width=\"1.8\"/>\n<line class=\"tick t-min\" x1=\"160.00\" y1=\"62.00\" x2=\"160.00\" y2=\"74.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-min\" x1=\"165.00\" y1=\"62.00\" x2=\"165.00\" y2=\"74.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-min\" x1=\"170.00\" y1=\"62.00\" x2=\"170.00\" y2=\"74.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-min\" x1=\"175.00\" y1=\"62.00\" x2=\"175.00\" y2=\"74.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-num\" x1=\"180.00\" y1=\"62.00\" x2=\"180.00\" y2=\"88.00\" stroke=\"#111314\" stroke-width=\"2.2\"/>\n<line class=\"tick t-min\" x1=\"185.00\" y1=\"62.00\" x2=\"185.00\" y2=\"74.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-min\" x1=\"190.00\" y1=\"62.00\" x2=\"190.00\" y2=\"74.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-min\" x1=\"195.00\" y1=\"62.00\" x2=\"195.00\" y2=\"74.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-min\" x1=\"200.00\" y1=\"62.00\" x2=\"200.00\" y2=\"74.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-mid\" x1=\"205.00\" y1=\"62.00\" x2=\"205.00\" y2=\"81.00\" stroke=\"#111314\" stroke-width=\"1.8\"/>\n<line class=\"tick t-min\" x1=\"210.00\" y1=\"62.00\" x2=\"210.00\" y2=\"74.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-min\" x1=\"215.00\" y1=\"62.00\" x2=\"215.00\" y2=\"74.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-min\" x1=\"220.00\" y1=\"62.00\" x2=\"220.00\" y2=\"74.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-min\" x1=\"225.00\" y1=\"62.00\" x2=\"225.00\" y2=\"74.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-num\" x1=\"230.00\" y1=\"62.00\" x2=\"230.00\" y2=\"88.00\" stroke=\"#111314\" stroke-width=\"2.2\"/>\n<line class=\"tick t-min\" x1=\"235.00\" y1=\"62.00\" x2=\"235.00\" y2=\"74.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-min\" x1=\"240.00\" y1=\"62.00\" x2=\"240.00\" y2=\"74.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-min\" x1=\"245.00\" y1=\"62.00\" x2=\"245.00\" y2=\"74.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-min\" x1=\"250.00\" y1=\"62.00\" x2=\"250.00\" y2=\"74.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-mid\" x1=\"255.00\" y1=\"62.00\" x2=\"255.00\" y2=\"81.00\" stroke=\"#111314\" stroke-width=\"1.8\"/>\n<line class=\"tick t-min\" x1=\"260.00\" y1=\"62.00\" x2=\"260.00\" y2=\"74.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-min\" x1=\"265.00\" y1=\"62.00\" x2=\"265.00\" y2=\"74.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-min\" x1=\"270.00\" y1=\"62.00\" x2=\"270.00\" y2=\"74.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-min\" x1=\"275.00\" y1=\"62.00\" x2=\"275.00\" y2=\"74.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-num\" x1=\"280.00\" y1=\"62.00\" x2=\"280.00\" y2=\"88.00\" stroke=\"#111314\" stroke-width=\"2.2\"/>\n<line class=\"tick t-min\" x1=\"285.00\" y1=\"62.00\" x2=\"285.00\" y2=\"74.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-min\" x1=\"290.00\" y1=\"62.00\" x2=\"290.00\" y2=\"74.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-min\" x1=\"295.00\" y1=\"62.00\" x2=\"295.00\" y2=\"74.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-min\" x1=\"300.00\" y1=\"62.00\" x2=\"300.00\" y2=\"74.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-mid\" x1=\"305.00\" y1=\"62.00\" x2=\"305.00\" y2=\"81.00\" stroke=\"#111314\" stroke-width=\"1.8\"/>\n<line class=\"tick t-min\" x1=\"310.00\" y1=\"62.00\" x2=\"310.00\" y2=\"74.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-min\" x1=\"315.00\" y1=\"62.00\" x2=\"315.00\" y2=\"74.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-min\" x1=\"320.00\" y1=\"62.00\" x2=\"320.00\" y2=\"74.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-min\" x1=\"325.00\" y1=\"62.00\" x2=\"325.00\" y2=\"74.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-num\" x1=\"330.00\" y1=\"62.00\" x2=\"330.00\" y2=\"88.00\" stroke=\"#111314\" stroke-width=\"2.2\"/>\n<line class=\"tick t-min\" x1=\"335.00\" y1=\"62.00\" x2=\"335.00\" y2=\"74.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-min\" x1=\"340.00\" y1=\"62.00\" x2=\"340.00\" y2=\"74.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-min\" x1=\"345.00\" y1=\"62.00\" x2=\"345.00\" y2=\"74.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-min\" x1=\"350.00\" y1=\"62.00\" x2=\"350.00\" y2=\"74.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-mid\" x1=\"355.00\" y1=\"62.00\" x2=\"355.00\" y2=\"81.00\" stroke=\"#111314\" stroke-width=\"1.8\"/>\n<line class=\"tick t-min\" x1=\"360.00\" y1=\"62.00\" x2=\"360.00\" y2=\"74.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-min\" x1=\"365.00\" y1=\"62.00\" x2=\"365.00\" y2=\"74.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-min\" x1=\"370.00\" y1=\"62.00\" x2=\"370.00\" y2=\"74.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-min\" x1=\"375.00\" y1=\"62.00\" x2=\"375.00\" y2=\"74.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-num\" x1=\"380.00\" y1=\"62.00\" x2=\"380.00\" y2=\"88.00\" stroke=\"#111314\" stroke-width=\"2.2\"/>\n<line class=\"tick t-min\" x1=\"385.00\" y1=\"62.00\" x2=\"385.00\" y2=\"74.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-min\" x1=\"390.00\" y1=\"62.00\" x2=\"390.00\" y2=\"74.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-min\" x1=\"395.00\" y1=\"62.00\" x2=\"395.00\" y2=\"74.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-min\" x1=\"400.00\" y1=\"62.00\" x2=\"400.00\" y2=\"74.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-mid\" x1=\"405.00\" y1=\"62.00\" x2=\"405.00\" y2=\"81.00\" stroke=\"#111314\" stroke-width=\"1.8\"/>\n<line class=\"tick t-min\" x1=\"410.00\" y1=\"62.00\" x2=\"410.00\" y2=\"74.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-min\" x1=\"415.00\" y1=\"62.00\" x2=\"415.00\" y2=\"74.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-min\" x1=\"420.00\" y1=\"62.00\" x2=\"420.00\" y2=\"74.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-min\" x1=\"425.00\" y1=\"62.00\" x2=\"425.00\" y2=\"74.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-num\" x1=\"430.00\" y1=\"62.00\" x2=\"430.00\" y2=\"88.00\" stroke=\"#111314\" stroke-width=\"2.2\"/>\n<line class=\"tick t-min\" x1=\"435.00\" y1=\"62.00\" x2=\"435.00\" y2=\"74.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-min\" x1=\"440.00\" y1=\"62.00\" x2=\"440.00\" y2=\"74.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-min\" x1=\"445.00\" y1=\"62.00\" x2=\"445.00\" y2=\"74.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-min\" x1=\"450.00\" y1=\"62.00\" x2=\"450.00\" y2=\"74.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-mid\" x1=\"455.00\" y1=\"62.00\" x2=\"455.00\" y2=\"81.00\" stroke=\"#111314\" stroke-width=\"1.8\"/>\n<line class=\"tick t-min\" x1=\"460.00\" y1=\"62.00\" x2=\"460.00\" y2=\"74.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-min\" x1=\"465.00\" y1=\"62.00\" x2=\"465.00\" y2=\"74.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-min\" x1=\"470.00\" y1=\"62.00\" x2=\"470.00\" y2=\"74.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-min\" x1=\"475.00\" y1=\"62.00\" x2=\"475.00\" y2=\"74.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-num\" x1=\"480.00\" y1=\"62.00\" x2=\"480.00\" y2=\"88.00\" stroke=\"#111314\" stroke-width=\"2.2\"/>\n<line class=\"tick t-min\" x1=\"485.00\" y1=\"62.00\" x2=\"485.00\" y2=\"74.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-min\" x1=\"490.00\" y1=\"62.00\" x2=\"490.00\" y2=\"74.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-min\" x1=\"495.00\" y1=\"62.00\" x2=\"495.00\" y2=\"74.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-min\" x1=\"500.00\" y1=\"62.00\" x2=\"500.00\" y2=\"74.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-mid\" x1=\"505.00\" y1=\"62.00\" x2=\"505.00\" y2=\"81.00\" stroke=\"#111314\" stroke-width=\"1.8\"/>\n<line class=\"tick t-min\" x1=\"510.00\" y1=\"62.00\" x2=\"510.00\" y2=\"74.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-min\" x1=\"515.00\" y1=\"62.00\" x2=\"515.00\" y2=\"74.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-min\" x1=\"520.00\" y1=\"62.00\" x2=\"520.00\" y2=\"74.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-min\" x1=\"525.00\" y1=\"62.00\" x2=\"525.00\" y2=\"74.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-num\" x1=\"530.00\" y1=\"62.00\" x2=\"530.00\" y2=\"88.00\" stroke=\"#111314\" stroke-width=\"2.2\"/>\n<text class=\"numeral\" x=\"30.00\" y=\"104.00\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" fill=\"#111314\">0</text>\n<text class=\"numeral\" x=\"80.00\" y=\"104.00\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" fill=\"#111314\">10</text>\n<text class=\"numeral\" x=\"130.00\" y=\"104.00\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" fill=\"#111314\">20</text>\n<text class=\"numeral\" x=\"180.00\" y=\"104.00\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" fill=\"#111314\">30</text>\n<text class=\"numeral\" x=\"230.00\" y=\"104.00\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" fill=\"#111314\">40</text>\n<text class=\"numeral\" x=\"280.00\" y=\"104.00\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" fill=\"#111314\">50</text>\n<text class=\"numeral\" x=\"330.00\" y=\"104.00\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" fill=\"#111314\">60</text>\n<text class=\"numeral\" x=\"380.00\" y=\"104.00\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" fill=\"#111314\">70</text>\n<text class=\"numeral\" x=\"430.00\" y=\"104.00\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" fill=\"#111314\">80</text>\n<text class=\"numeral\" x=\"480.00\" y=\"104.00\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" fill=\"#111314\">90</text>\n<text class=\"numeral\" x=\"530.00\" y=\"104.00\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" fill=\"#111314\">100</text>\n<text class=\"unit\" x=\"540.00\" y=\"120.00\" text-anchor=\"end\" font-size=\"13\" fill=\"#111314\">centimetres</text>\n</g>\n</svg></div>",
    "options": [
      {
        "text": "\\(79\\) centimetres",
        "correct": false,
        "feedback": "Chose \\(79\\) centimetres. Added the two marks, \\(17 + 62\\), instead of taking the left mark away from the right mark. \\(62 − 17 = 45\\) cm.",
        "misconceptionId": "G4-INSTRUMENT:r1-A"
      },
      {
        "text": "\\(45\\) centimetres",
        "correct": true,
        "feedback": "Correct. The ribbon runs from \\(17\\) to \\(62\\), so \\(62 − 17 = 45\\) cm."
      },
      {
        "text": "\\(55\\) centimetres",
        "correct": false,
        "feedback": "Chose \\(55\\) centimetres. Regrouped a ten for the ones column, \\(12 − 7 = 5\\), but forgot to take that ten off the \\(6\\) tens, so \\(6 − 1 = 5\\) tens gave \\(55\\). The tens must be \\(6 − 1 − 1 = 4\\), so \\(62 − 17 = 45\\) cm.",
        "misconceptionId": "G4-STOPPED:r1-C"
      },
      {
        "text": "\\(62\\) centimetres",
        "correct": false,
        "feedback": "Chose \\(62\\) centimetres. Read only the right-hand mark as the length and did not take away the left mark. \\(62 − 17 = 45\\) cm.",
        "misconceptionId": "G4-INSTRUMENT:r1-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding a length between two marks on a ruler.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-INSTRUMENT:r1-A",
        "description": "Chose \\(79\\) centimetres",
        "rootCause": "Ruler, Jug or Dial Misread (Step Value in Units) — Added the two marks, \\(17 + 62\\), instead of taking the left mark away from the right mark.",
        "remediation": "\\(62 − 17 = 45\\) cm."
      },
      {
        "misconceptionId": "G4-STOPPED:r1-C",
        "description": "Chose \\(55\\) centimetres",
        "rootCause": "Last Step Missing (Stopped Too Soon) — Regrouped a ten for the ones column, \\(12 − 7 = 5\\), but forgot to take that ten off the \\(6\\) tens, so \\(6 − 1 = 5\\) tens gave \\(55\\).",
        "remediation": "The tens must be \\(6 − 1 − 1 = 4\\), so \\(62 − 17 = 45\\) cm."
      },
      {
        "misconceptionId": "G4-INSTRUMENT:r1-D",
        "description": "Chose \\(62\\) centimetres",
        "rootCause": "Ruler, Jug or Dial Misread (Step Value in Units) — Read only the right-hand mark as the length and did not take away the left mark.",
        "remediation": "\\(62 − 17 = 45\\) cm."
      }
    ]
  },
  {
    "itemId": "r2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Converting between units",
    "question": "The label on a sack of atta says \\(6.7\\) kilograms. A shop's weighing machine reads in grams. Which reading in grams is the same mass as \\(6.7\\) kilograms?",
    "options": [
      {
        "text": "\\(6000\\) grams",
        "correct": false,
        "feedback": "Chose \\(6000\\) grams. Multiplied only the \\(6\\) by \\(1000\\) and left out the \\(0.7\\) kilogram. The \\(0.7\\) kilogram is \\(700\\) grams, so \\(6000 + 700 = 6700\\).",
        "misconceptionId": "G4-UNITCONV:r2-A"
      },
      {
        "text": "\\(6070\\) grams",
        "correct": false,
        "feedback": "Chose \\(6070\\) grams. Read \\(0.7\\) kilogram as \\(70\\) grams and added it to \\(6000\\). \\(0.7 × 1000 = 700\\), so \\(6000 + 700 = 6700\\).",
        "misconceptionId": "G4-UNITCONV:r2-B"
      },
      {
        "text": "\\(670\\) grams",
        "correct": false,
        "feedback": "Chose \\(670\\) grams. Multiplied \\(6.7\\) by \\(100\\) instead of by \\(1000\\), so a zero was missing. \\(67 × 100 = 6700\\).",
        "misconceptionId": "G4-UNITCONV:r2-C"
      },
      {
        "text": "\\(6700\\) grams",
        "correct": true,
        "feedback": "Correct. \\(1\\) kilogram is \\(1000\\) grams, so \\(6.7 × 10 = 67\\) and \\(67 × 100 = 6700\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for changing a decimal number of kilograms to grams.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-UNITCONV:r2-A",
        "description": "Chose \\(6000\\) grams",
        "rootCause": "Unit Conversion Error (Multiplied by 10, 100 or 1000 Wrongly) — Multiplied only the \\(6\\) by \\(1000\\) and left out the \\(0.7\\) kilogram.",
        "remediation": "The \\(0.7\\) kilogram is \\(700\\) grams, so \\(6000 + 700 = 6700\\)."
      },
      {
        "misconceptionId": "G4-UNITCONV:r2-B",
        "description": "Chose \\(6070\\) grams",
        "rootCause": "Unit Conversion Error (Multiplied by 10, 100 or 1000 Wrongly) — Read \\(0.7\\) kilogram as \\(70\\) grams and added it to \\(6000\\).",
        "remediation": "\\(0.7 × 1000 = 700\\), so \\(6000 + 700 = 6700\\)."
      },
      {
        "misconceptionId": "G4-UNITCONV:r2-C",
        "description": "Chose \\(670\\) grams",
        "rootCause": "Unit Conversion Error (Multiplied by 10, 100 or 1000 Wrongly) — Multiplied \\(6.7\\) by \\(100\\) instead of by \\(1000\\), so a zero was missing.",
        "remediation": "\\(67 × 100 = 6700\\)."
      }
    ]
  },
  {
    "itemId": "r3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Mass",
    "question": "A shopkeeper weighs a bag of sugar, bag S, against one heavy weight on the balance shown. The balance is level. What is the mass of the bag S?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 600 276\" width=\"600\" height=\"276\" role=\"img\" aria-label=\"A balance with its beam level; the left pan holds one object labelled S, a weight of 6 kilograms and a weight of 12 kilograms; the right pan holds a weight of 27 kilograms; the mass of object S is not shown\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A balance with its beam level; the left pan holds one object labelled S, a weight of 6 kilograms and a weight of 12 kilograms; the right pan holds a weight of 27 kilograms; the mass of object S is not shown</title>\n<defs>\n<pattern id=\"h1\" patternUnits=\"userSpaceOnUse\" width=\"8\" height=\"8\"><line x1=\"0\" y1=\"8\" x2=\"8\" y2=\"0\" stroke=\"#111314\" stroke-width=\"1.4\"/></pattern>\n</defs>\n<rect width=\"600\" height=\"276\" rx=\"10\" fill=\"#ffffff\"/>\n<g class=\"fig fig-balance\" data-fig=\"-\">\n<path class=\"stand\" d=\"M 300 62 L 268 236 L 332 236 Z\" fill=\"#ffffff\" stroke=\"#111314\" stroke-width=\"3\" stroke-linejoin=\"round\"/>\n<rect class=\"base\" x=\"220.00\" y=\"236.00\" width=\"160.00\" height=\"12.00\" fill=\"#111314\"/>\n<line class=\"beam\" x1=\"90.00\" y1=\"62.00\" x2=\"510.00\" y2=\"62.00\" stroke=\"#111314\" stroke-width=\"6\" stroke-linecap=\"round\"/>\n<circle class=\"pivot\" cx=\"300\" cy=\"62\" r=\"8\" fill=\"#111314\"/>\n<line class=\"hanger\" x1=\"90.00\" y1=\"62.00\" x2=\"15.00\" y2=\"180.00\" stroke=\"#111314\" stroke-width=\"1.8\"/>\n<line class=\"hanger\" x1=\"90.00\" y1=\"62.00\" x2=\"165.00\" y2=\"180.00\" stroke=\"#111314\" stroke-width=\"1.8\"/>\n<rect class=\"pan\" x=\"15.00\" y=\"180.00\" width=\"150.00\" height=\"8.00\" fill=\"#111314\"/>\n<rect class=\"obj\" x=\"18.00\" y=\"146.00\" width=\"44.00\" height=\"32.00\" fill=\"#66629c\" stroke=\"#111314\" stroke-width=\"2\"/>\n<text class=\"olabel\" x=\"40.00\" y=\"169.00\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#ffffff\" style=\"stroke:none\">S</text>\n<rect class=\"weight\" x=\"68.00\" y=\"146.00\" width=\"44.00\" height=\"32.00\" fill=\"#fdc57e\" stroke=\"#111314\" stroke-width=\"2\"/>\n<text class=\"wnum\" x=\"90.00\" y=\"167.00\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"#111314\">6</text>\n<rect class=\"weight\" x=\"118.00\" y=\"146.00\" width=\"44.00\" height=\"32.00\" fill=\"#fdc57e\" stroke=\"#111314\" stroke-width=\"2\"/>\n<text class=\"wnum\" x=\"140.00\" y=\"167.00\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"#111314\">12</text>\n<line class=\"hanger\" x1=\"510.00\" y1=\"62.00\" x2=\"435.00\" y2=\"180.00\" stroke=\"#111314\" stroke-width=\"1.8\"/>\n<line class=\"hanger\" x1=\"510.00\" y1=\"62.00\" x2=\"585.00\" y2=\"180.00\" stroke=\"#111314\" stroke-width=\"1.8\"/>\n<rect class=\"pan\" x=\"435.00\" y=\"180.00\" width=\"150.00\" height=\"8.00\" fill=\"#111314\"/>\n<rect class=\"weight\" x=\"488.00\" y=\"146.00\" width=\"44.00\" height=\"32.00\" fill=\"#fdc57e\" stroke=\"#111314\" stroke-width=\"2\"/>\n<text class=\"wnum\" x=\"510.00\" y=\"167.00\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"#111314\">27</text>\n<text class=\"unit\" x=\"300.00\" y=\"268.00\" text-anchor=\"middle\" font-size=\"14\" fill=\"#111314\">masses in kilograms</text>\n</g>\n</svg></div>",
    "options": [
      {
        "text": "\\(18\\) kilograms",
        "correct": false,
        "feedback": "Chose \\(18\\) kilograms. Added the two weights beside the sugar on the left pan, \\(6 + 12 = 18\\), and stopped. That is what the left pan holds besides the sugar, and the sugar is \\(27 − 18 = 9\\).",
        "misconceptionId": "G4-STOPPED:r3-A"
      },
      {
        "text": "\\(21\\) kilograms",
        "correct": false,
        "feedback": "Chose \\(21\\) kilograms. Took away only the \\(6\\) kilogram weight from the \\(27\\) kilogram weight, \\(27 − 6 = 21\\). The \\(12\\) kilogram weight is on the sugar's pan too, so \\(6 + 12 = 18\\) and \\(27 − 18 = 9\\).",
        "misconceptionId": "G4-INCOMPLETE:r3-B"
      },
      {
        "text": "\\(9\\) kilograms",
        "correct": true,
        "feedback": "Correct. The left pan holds \\(6 + 12 = 18\\) kilograms besides the sugar, and \\(27 − 18 = 9\\) kilograms is the sugar."
      },
      {
        "text": "\\(45\\) kilograms",
        "correct": false,
        "feedback": "Chose \\(45\\) kilograms. Added all three weights, \\(27 + 6 + 12 = 45\\). The \\(27\\) kilogram weight is on the other pan, so the sugar is \\(27 − 18 = 9\\).",
        "misconceptionId": "G4-OTHER:r3-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding a missing mass on a level balance.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-STOPPED:r3-A",
        "description": "Chose \\(18\\) kilograms",
        "rootCause": "Last Step Missing (Stopped Too Soon) — Added the two weights beside the sugar on the left pan, \\(6 + 12 = 18\\), and stopped.",
        "remediation": "That is what the left pan holds besides the sugar, and the sugar is \\(27 − 18 = 9\\)."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:r3-B",
        "description": "Chose \\(21\\) kilograms",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Took away only the \\(6\\) kilogram weight from the \\(27\\) kilogram weight, \\(27 − 6 = 21\\).",
        "remediation": "The \\(12\\) kilogram weight is on the sugar's pan too, so \\(6 + 12 = 18\\) and \\(27 − 18 = 9\\)."
      },
      {
        "misconceptionId": "G4-OTHER:r3-D",
        "description": "Chose \\(45\\) kilograms",
        "rootCause": "Not Yet Grouped (Grade 4) — Added all three weights, \\(27 + 6 + 12 = 45\\).",
        "remediation": "The \\(27\\) kilogram weight is on the other pan, so the sugar is \\(27 − 18 = 9\\)."
      }
    ]
  },
  {
    "itemId": "r4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Reading, ordering and rounding measurements",
    "question": "A rope seller has four ropes: \\(2\\) metres \\(40\\) centimetres, \\(2.3\\) metres, \\(215\\) centimetres and \\(2.5\\) metres. Which rope is longer than \\(2.3\\) metres but shorter than \\(2\\) metres \\(50\\) centimetres?",
    "options": [
      {
        "text": "\\(2\\) metres \\(40\\) centimetres",
        "correct": true,
        "feedback": "Correct. In centimetres: \\(2\\) m \\(40\\) cm = \\(240\\), \\(2.3\\) \\(m = 2.3 × 100 = 230\\), \\(215\\) and \\(2.5\\) \\(m = 250\\). Only \\(240\\) is more than \\(230\\) and less than \\(250\\)."
      },
      {
        "text": "\\(2.5\\) metres",
        "correct": false,
        "feedback": "Chose \\(2.5\\) metres. Picked the rope that is exactly \\(2\\) metres \\(50\\) centimetres long, since \\(2.5 × 100 = 250\\) cm, which is not shorter than \\(2\\) metres \\(50\\) centimetres. Only \\(240\\) cm is between \\(230\\) and \\(250\\).",
        "misconceptionId": "G4-INCOMPLETE:r4-B"
      },
      {
        "text": "\\(215\\) centimetres",
        "correct": false,
        "feedback": "Chose \\(215\\) centimetres. Compared the printed numbers as they stand, so \\(215\\) looked bigger than \\(2.3\\) and smaller than \\(250\\). In centimetres \\(215\\) is shorter than \\(2.3\\) metres, which is \\(230\\) cm. Only \\(240\\) cm is between \\(230\\) and \\(250\\).",
        "misconceptionId": "G4-INSTRUMENT:r4-C"
      },
      {
        "text": "\\(2.3\\) metres",
        "correct": false,
        "feedback": "Chose \\(2.3\\) metres. Picked the rope that is exactly \\(2.3\\) metres long, which is not longer than \\(2.3\\) metres. In centimetres the ropes are \\(240\\), \\(230\\), \\(215\\) and \\(250\\), and only \\(240\\) is between \\(230\\) and \\(250\\).",
        "misconceptionId": "G4-INCOMPLETE:r4-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for ordering lengths given in metres and in centimetres.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-INCOMPLETE:r4-B",
        "description": "Chose \\(2.5\\) metres",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Picked the rope that is exactly \\(2\\) metres \\(50\\) centimetres long, since \\(2.5 × 100 = 250\\) cm, which is not shorter than \\(2\\) metres \\(50\\) centimetres.",
        "remediation": "Only \\(240\\) cm is between \\(230\\) and \\(250\\)."
      },
      {
        "misconceptionId": "G4-INSTRUMENT:r4-C",
        "description": "Chose \\(215\\) centimetres",
        "rootCause": "Ruler, Jug or Dial Misread (Step Value in Units) — Compared the printed numbers as they stand, so \\(215\\) looked bigger than \\(2.3\\) and smaller than \\(250\\).",
        "remediation": "In centimetres \\(215\\) is shorter than \\(2.3\\) metres, which is \\(230\\) cm. Only \\(240\\) cm is between \\(230\\) and \\(250\\)."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:r4-D",
        "description": "Chose \\(2.3\\) metres",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Picked the rope that is exactly \\(2.3\\) metres long, which is not longer than \\(2.3\\) metres.",
        "remediation": "In centimetres the ropes are \\(240\\), \\(230\\), \\(215\\) and \\(250\\), and only \\(240\\) is between \\(230\\) and \\(250\\)."
      }
    ]
  },
  {
    "itemId": "r5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Capacity",
    "question": "A jug holds \\(760\\) millilitres of water. Karan pours \\(255\\) millilitres into one fish tank and some more into a second tank. Now \\(357\\) millilitres are left in the jug. How many millilitres did he pour into the second tank?",
    "options": [
      {
        "text": "\\(403\\) millilitres",
        "correct": false,
        "feedback": "Chose \\(403\\) millilitres. Found the water poured out of the jug in all, \\(760 − 357 = 403\\), and stopped there. That includes the first pour of \\(255\\), so the second pour is \\(403 − 255 = 148\\).",
        "misconceptionId": "G4-STOPPED:r5-A"
      },
      {
        "text": "\\(148\\) millilitres",
        "correct": true,
        "feedback": "Correct. \\(760 − 255 = 505\\) is in the jug after the first pour, and \\(505 − 357 = 148\\) ml went into the second tank."
      },
      {
        "text": "\\(612\\) millilitres",
        "correct": false,
        "feedback": "Chose \\(612\\) millilitres. Added the first pour to the water left, \\(255 + 357 = 612\\), instead of taking both away from \\(760\\). The second pour is \\(760 − 255 = 505\\) and \\(505 − 357 = 148\\).",
        "misconceptionId": "G4-JOINTAKE:r5-C"
      },
      {
        "text": "\\(102\\) millilitres",
        "correct": false,
        "feedback": "Chose \\(102\\) millilitres. Took the first pour away from the water left, \\(357 − 255 = 102\\), though the first pour left the jug and is not part of what is left. The second pour is \\(760 − 255 − 357 = 148\\).",
        "misconceptionId": "G4-OTHER:r5-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for taking two pours one after the other from a starting amount in millilitres.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-STOPPED:r5-A",
        "description": "Chose \\(403\\) millilitres",
        "rootCause": "Last Step Missing (Stopped Too Soon) — Found the water poured out of the jug in all, \\(760 − 357 = 403\\), and stopped there.",
        "remediation": "That includes the first pour of \\(255\\), so the second pour is \\(403 − 255 = 148\\)."
      },
      {
        "misconceptionId": "G4-JOINTAKE:r5-C",
        "description": "Chose \\(612\\) millilitres",
        "rootCause": "Added Where the Story Takes Away (or the Reverse) — Added the first pour to the water left, \\(255 + 357 = 612\\), instead of taking both away from \\(760\\).",
        "remediation": "The second pour is \\(760 − 255 = 505\\) and \\(505 − 357 = 148\\)."
      },
      {
        "misconceptionId": "G4-OTHER:r5-D",
        "description": "Chose \\(102\\) millilitres",
        "rootCause": "Not Yet Grouped (Grade 4) — Took the first pour away from the water left, \\(357 − 255 = 102\\), though the first pour left the jug and is not part of what is left.",
        "remediation": "The second pour is \\(760 − 255 − 357 = 148\\)."
      }
    ]
  },
  {
    "itemId": "r6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Measure problems",
    "question": "A school bus does not charge for the first \\(6\\) kilometres of a ride. Each further kilometre costs ₹ \\(8\\). How much does a student pay for a ride of \\(15\\) kilometres?",
    "options": [
      {
        "text": "₹ \\(72\\)",
        "correct": true,
        "feedback": "Correct. Kilometres charged: \\(15 − 6 = 9\\); \\(9 × 8 = 72\\)."
      },
      {
        "text": "₹ \\(48\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(48\\). Charged the \\(6\\) free kilometres at ₹ \\(8\\), \\(6 × 8 = 48\\), instead of the \\(9\\) kilometres after them, so \\(9 × 8 = 72\\).",
        "misconceptionId": "G4-WRONGOP:r6-B"
      },
      {
        "text": "₹ \\(23\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(23\\). Added \\(15\\) and \\(8\\) instead of multiplying, but \\(9\\) charged kilometres at ₹ \\(8\\) each give \\(9 × 8 = 72\\).",
        "misconceptionId": "G4-OPSWAP:r6-C"
      },
      {
        "text": "₹ \\(120\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(120\\). Multiplied all \\(15\\) kilometres by ₹ \\(8\\), but the first \\(6\\) kilometres are free, so only \\(9\\) kilometres are charged and \\(9 × 8 = 72\\).",
        "misconceptionId": "G4-INCOMPLETE:r6-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for taking away a free amount first and charging only what is left at a price for each.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-WRONGOP:r6-B",
        "description": "Chose ₹ \\(48\\)",
        "rootCause": "Wrong Operation Substituted — Charged the \\(6\\) free kilometres at ₹ \\(8\\), \\(6 × 8 = 48\\), instead of the \\(9\\) kilometres after them, so \\(9 × 8 = 72\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G4-OPSWAP:r6-C",
        "description": "Chose ₹ \\(23\\)",
        "rootCause": "Wrong Operation Substituted — Added \\(15\\) and \\(8\\) instead of multiplying, but \\(9\\) charged kilometres at ₹ \\(8\\) each give \\(9 × 8 = 72\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:r6-D",
        "description": "Chose ₹ \\(120\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Multiplied all \\(15\\) kilometres by ₹ \\(8\\), but the first \\(6\\) kilometres are free, so only \\(9\\) kilometres are charged and \\(9 × 8 = 72\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "r7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Length",
    "question": "A painter marks a border strip along the tape shown. Each step is \\(2\\) centimetres. How long is the strip?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 600 134\" width=\"600\" height=\"134\" role=\"img\" aria-label=\"A horizontal ruler; its scale runs from 0 to 60 centimetres in 30 equal steps, each step being 2 centimetres, with a number printed at every 5 steps, and a strip lies along it, with both ends to be read from the ruler\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A horizontal ruler; its scale runs from 0 to 60 centimetres in 30 equal steps, each step being 2 centimetres, with a number printed at every 5 steps, and a strip lies along it, with both ends to be read from the ruler</title>\n<defs>\n<pattern id=\"h1\" patternUnits=\"userSpaceOnUse\" width=\"8\" height=\"8\"><line x1=\"0\" y1=\"8\" x2=\"8\" y2=\"0\" stroke=\"#111314\" stroke-width=\"1.4\"/></pattern>\n</defs>\n<rect width=\"600\" height=\"134\" rx=\"10\" fill=\"#ffffff\"/>\n<g class=\"fig fig-ruler\" data-fig=\"-\">\n<rect class=\"body\" x=\"16.00\" y=\"62.00\" width=\"568.00\" height=\"62.00\" fill=\"#ffffff\" stroke=\"#111314\" stroke-width=\"2\"/>\n<rect class=\"obj\" x=\"174.00\" y=\"28.00\" width=\"216.00\" height=\"34.00\" fill=\"#fdc57e\" stroke=\"#111314\" stroke-width=\"2\"/>\n<rect class=\"hatch\" x=\"174.00\" y=\"28.00\" width=\"216.00\" height=\"34.00\" fill=\"url(#h1)\"/>\n<line class=\"tick t-num\" x1=\"30.00\" y1=\"62.00\" x2=\"30.00\" y2=\"88.00\" stroke=\"#111314\" stroke-width=\"2.2\"/>\n<line class=\"tick t-min\" x1=\"48.00\" y1=\"62.00\" x2=\"48.00\" y2=\"74.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-min\" x1=\"66.00\" y1=\"62.00\" x2=\"66.00\" y2=\"74.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-min\" x1=\"84.00\" y1=\"62.00\" x2=\"84.00\" y2=\"74.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-min\" x1=\"102.00\" y1=\"62.00\" x2=\"102.00\" y2=\"74.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-num\" x1=\"120.00\" y1=\"62.00\" x2=\"120.00\" y2=\"88.00\" stroke=\"#111314\" stroke-width=\"2.2\"/>\n<line class=\"tick t-min\" x1=\"138.00\" y1=\"62.00\" x2=\"138.00\" y2=\"74.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-min\" x1=\"156.00\" y1=\"62.00\" x2=\"156.00\" y2=\"74.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-min\" x1=\"174.00\" y1=\"62.00\" x2=\"174.00\" y2=\"74.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-min\" x1=\"192.00\" y1=\"62.00\" x2=\"192.00\" y2=\"74.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-num\" x1=\"210.00\" y1=\"62.00\" x2=\"210.00\" y2=\"88.00\" stroke=\"#111314\" stroke-width=\"2.2\"/>\n<line class=\"tick t-min\" x1=\"228.00\" y1=\"62.00\" x2=\"228.00\" y2=\"74.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-min\" x1=\"246.00\" y1=\"62.00\" x2=\"246.00\" y2=\"74.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-min\" x1=\"264.00\" y1=\"62.00\" x2=\"264.00\" y2=\"74.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-min\" x1=\"282.00\" y1=\"62.00\" x2=\"282.00\" y2=\"74.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-num\" x1=\"300.00\" y1=\"62.00\" x2=\"300.00\" y2=\"88.00\" stroke=\"#111314\" stroke-width=\"2.2\"/>\n<line class=\"tick t-min\" x1=\"318.00\" y1=\"62.00\" x2=\"318.00\" y2=\"74.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-min\" x1=\"336.00\" y1=\"62.00\" x2=\"336.00\" y2=\"74.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-min\" x1=\"354.00\" y1=\"62.00\" x2=\"354.00\" y2=\"74.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-min\" x1=\"372.00\" y1=\"62.00\" x2=\"372.00\" y2=\"74.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-num\" x1=\"390.00\" y1=\"62.00\" x2=\"390.00\" y2=\"88.00\" stroke=\"#111314\" stroke-width=\"2.2\"/>\n<line class=\"tick t-min\" x1=\"408.00\" y1=\"62.00\" x2=\"408.00\" y2=\"74.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-min\" x1=\"426.00\" y1=\"62.00\" x2=\"426.00\" y2=\"74.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-min\" x1=\"444.00\" y1=\"62.00\" x2=\"444.00\" y2=\"74.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-min\" x1=\"462.00\" y1=\"62.00\" x2=\"462.00\" y2=\"74.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-num\" x1=\"480.00\" y1=\"62.00\" x2=\"480.00\" y2=\"88.00\" stroke=\"#111314\" stroke-width=\"2.2\"/>\n<line class=\"tick t-min\" x1=\"498.00\" y1=\"62.00\" x2=\"498.00\" y2=\"74.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-min\" x1=\"516.00\" y1=\"62.00\" x2=\"516.00\" y2=\"74.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-min\" x1=\"534.00\" y1=\"62.00\" x2=\"534.00\" y2=\"74.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-min\" x1=\"552.00\" y1=\"62.00\" x2=\"552.00\" y2=\"74.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-num\" x1=\"570.00\" y1=\"62.00\" x2=\"570.00\" y2=\"88.00\" stroke=\"#111314\" stroke-width=\"2.2\"/>\n<text class=\"numeral\" x=\"30.00\" y=\"104.00\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" fill=\"#111314\">0</text>\n<text class=\"numeral\" x=\"120.00\" y=\"104.00\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" fill=\"#111314\">10</text>\n<text class=\"numeral\" x=\"210.00\" y=\"104.00\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" fill=\"#111314\">20</text>\n<text class=\"numeral\" x=\"300.00\" y=\"104.00\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" fill=\"#111314\">30</text>\n<text class=\"numeral\" x=\"390.00\" y=\"104.00\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" fill=\"#111314\">40</text>\n<text class=\"numeral\" x=\"480.00\" y=\"104.00\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" fill=\"#111314\">50</text>\n<text class=\"numeral\" x=\"570.00\" y=\"104.00\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" fill=\"#111314\">60</text>\n<text class=\"unit\" x=\"580.00\" y=\"120.00\" text-anchor=\"end\" font-size=\"13\" fill=\"#111314\">centimetres</text>\n</g>\n</svg></div>",
    "options": [
      {
        "text": "\\(12\\) centimetres",
        "correct": false,
        "feedback": "Chose \\(12\\) centimetres. Found \\(20 − 8 = 12\\) steps and gave the number of steps as the length, but each step is \\(2\\) centimetres: \\(12 × 2 = 24\\).",
        "misconceptionId": "G4-OTHER:r7-A"
      },
      {
        "text": "\\(20\\) centimetres",
        "correct": false,
        "feedback": "Chose \\(20\\) centimetres. Gave the right-hand number as the length without using the step size or the left end of the strip. The strip covers \\(12\\) steps, and \\(12 × 2 = 24\\) cm.",
        "misconceptionId": "G4-INSTRUMENT:r7-B"
      },
      {
        "text": "\\(56\\) centimetres",
        "correct": false,
        "feedback": "Chose \\(56\\) centimetres. Added the two end readings, \\(8 + 20 = 28\\) steps, and multiplied by \\(2\\), but the length is the gap between the ends: \\(20 − 8 = 12\\) steps, and \\(12 × 2 = 24\\) cm.",
        "misconceptionId": "G4-OTHER:r7-C"
      },
      {
        "text": "\\(24\\) centimetres",
        "correct": true,
        "feedback": "Correct. The strip covers \\(20 − 8 = 12\\) steps, and \\(12 × 2 = 24\\) cm."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding a length between two marks on a ruler.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-OTHER:r7-A",
        "description": "Chose \\(12\\) centimetres",
        "rootCause": "Not Yet Grouped (Grade 4) — Found \\(20 − 8 = 12\\) steps and gave the number of steps as the length, but each step is \\(2\\) centimetres: \\(12 × 2 = 24\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G4-INSTRUMENT:r7-B",
        "description": "Chose \\(20\\) centimetres",
        "rootCause": "Ruler, Jug or Dial Misread (Step Value in Units) — Gave the right-hand number as the length without using the step size or the left end of the strip.",
        "remediation": "The strip covers \\(12\\) steps, and \\(12 × 2 = 24\\) cm."
      },
      {
        "misconceptionId": "G4-OTHER:r7-C",
        "description": "Chose \\(56\\) centimetres",
        "rootCause": "Not Yet Grouped (Grade 4) — Added the two end readings, \\(8 + 20 = 28\\) steps, and multiplied by \\(2\\), but the length is the gap between the ends: \\(20 − 8 = 12\\) steps, and \\(12 × 2 = 24\\) cm.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "r8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Converting between units",
    "question": "A signboard on a village road shows the distance to the next town as \\(7.2\\) kilometres. That is \\(7\\) kilometres and how many more metres?",
    "options": [
      {
        "text": "\\(20\\) metres",
        "correct": false,
        "feedback": "Chose \\(20\\) metres. Multiplied \\(0.2\\) by \\(100\\) instead of by \\(1000\\), so one zero was left out. \\(0.2 × 10 = 2\\) and \\(2 × 100 = 200\\).",
        "misconceptionId": "G4-UNITCONV:r8-A"
      },
      {
        "text": "\\(2\\) metres",
        "correct": false,
        "feedback": "Chose \\(2\\) metres. Took the \\(2\\) after the point as \\(2\\) metres, without changing the tenths of a kilometre to metres. \\(0.2 × 10 = 2\\) and \\(2 × 100 = 200\\).",
        "misconceptionId": "G4-INCOMPLETE:r8-B"
      },
      {
        "text": "\\(200\\) metres",
        "correct": true,
        "feedback": "Correct. The \\(0.2\\) kilometre is \\(0.2 × 10 = 2\\), then \\(2 × 100 = 200\\) metres."
      },
      {
        "text": "\\(2000\\) metres",
        "correct": false,
        "feedback": "Chose \\(2000\\) metres. Dropped the point and multiplied \\(2\\) by \\(1000\\), as if the digit were \\(2\\) whole kilometres. The \\(2\\) is \\(2\\) tenths, so \\(0.2 × 1000 = 200\\).",
        "misconceptionId": "G4-UNITCONV:r8-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for changing a decimal number of kilometres to metres.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-UNITCONV:r8-A",
        "description": "Chose \\(20\\) metres",
        "rootCause": "Unit Conversion Error (Multiplied by 10, 100 or 1000 Wrongly) — Multiplied \\(0.2\\) by \\(100\\) instead of by \\(1000\\), so one zero was left out.",
        "remediation": "\\(0.2 × 10 = 2\\) and \\(2 × 100 = 200\\)."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:r8-B",
        "description": "Chose \\(2\\) metres",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Took the \\(2\\) after the point as \\(2\\) metres, without changing the tenths of a kilometre to metres.",
        "remediation": "\\(0.2 × 10 = 2\\) and \\(2 × 100 = 200\\)."
      },
      {
        "misconceptionId": "G4-UNITCONV:r8-D",
        "description": "Chose \\(2000\\) metres",
        "rootCause": "Unit Conversion Error (Multiplied by 10, 100 or 1000 Wrongly) — Dropped the point and multiplied \\(2\\) by \\(1000\\), as if the digit were \\(2\\) whole kilometres.",
        "remediation": "The \\(2\\) is \\(2\\) tenths, so \\(0.2 × 1000 = 200\\)."
      }
    ]
  },
  {
    "itemId": "r9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Mass",
    "question": "A bag of dal weighs \\(280\\) grams. A bag of rice weighs \\(150\\) grams more than the bag of dal. What do the two bags weigh together?",
    "options": [
      {
        "text": "\\(430\\) grams",
        "correct": false,
        "feedback": "Chose \\(430\\) grams. Found the mass of the rice only, \\(280 + 150 = 430\\), and stopped. The dal weighs \\(280\\) as well, so \\(280 + 430 = 710\\).",
        "misconceptionId": "G4-STOPPED:r9-A"
      },
      {
        "text": "\\(580\\) grams",
        "correct": false,
        "feedback": "Chose \\(580\\) grams. Added the \\(150\\) grams twice to the dal, \\(280 + 150 + 150 = 580\\). The rice is \\(430\\) grams, so the two bags are \\(280 + 430 = 710\\).",
        "misconceptionId": "G4-JOINTAKE:r9-B"
      },
      {
        "text": "\\(410\\) grams",
        "correct": false,
        "feedback": "Chose \\(410\\) grams. Took \\(150\\) away to get a rice mass of \\(280 − 150 = 130\\), then added the dal, \\(130 + 280 = 410\\). The rice is heavier, so it is \\(280 + 150 = 430\\) and the total is \\(710\\).",
        "misconceptionId": "G4-OTHER:r9-C"
      },
      {
        "text": "\\(710\\) grams",
        "correct": true,
        "feedback": "Correct. The rice weighs \\(280 + 150 = 430\\) grams, and the two bags weigh \\(280 + 430 = 710\\) grams."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for adding masses in grams with carries.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-STOPPED:r9-A",
        "description": "Chose \\(430\\) grams",
        "rootCause": "Last Step Missing (Stopped Too Soon) — Found the mass of the rice only, \\(280 + 150 = 430\\), and stopped.",
        "remediation": "The dal weighs \\(280\\) as well, so \\(280 + 430 = 710\\)."
      },
      {
        "misconceptionId": "G4-JOINTAKE:r9-B",
        "description": "Chose \\(580\\) grams",
        "rootCause": "Added Where the Story Takes Away (or the Reverse) — Added the \\(150\\) grams twice to the dal, \\(280 + 150 + 150 = 580\\).",
        "remediation": "The rice is \\(430\\) grams, so the two bags are \\(280 + 430 = 710\\)."
      },
      {
        "misconceptionId": "G4-OTHER:r9-C",
        "description": "Chose \\(410\\) grams",
        "rootCause": "Not Yet Grouped (Grade 4) — Took \\(150\\) away to get a rice mass of \\(280 − 150 = 130\\), then added the dal, \\(130 + 280 = 410\\).",
        "remediation": "The rice is heavier, so it is \\(280 + 150 = 430\\) and the total is \\(710\\)."
      }
    ]
  },
  {
    "itemId": "r10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Reading, ordering and rounding measurements",
    "question": "The bar shown is a close-up of the top half of the scale on a one litre measuring jug, and the filled part shows the liquid level. Each step is \\(50\\) millilitres. How much liquid is in the jug?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 190 268\" width=\"190\" height=\"268\" role=\"img\" aria-label=\"A vertical bar with a scale beside it; its scale runs from 500 to 1000 millilitres in 10 equal steps, each step being 50 millilitres, with a number printed at every 2 steps, and the bar is filled to a level to be read from the scale\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A vertical bar with a scale beside it; its scale runs from 500 to 1000 millilitres in 10 equal steps, each step being 50 millilitres, with a number printed at every 2 steps, and the bar is filled to a level to be read from the scale</title>\n<defs>\n<pattern id=\"h1\" patternUnits=\"userSpaceOnUse\" width=\"8\" height=\"8\"><line x1=\"0\" y1=\"8\" x2=\"8\" y2=\"0\" stroke=\"#111314\" stroke-width=\"1.4\"/></pattern>\n</defs>\n<rect width=\"190\" height=\"268\" rx=\"10\" fill=\"#ffffff\"/>\n<g class=\"fig fig-vbar\" data-fig=\"-\">\n<rect class=\"vessel\" x=\"30.00\" y=\"14.00\" width=\"44.00\" height=\"220.00\" fill=\"#ffffff\"/>\n<rect class=\"bar\" x=\"30.00\" y=\"168.00\" width=\"44.00\" height=\"66.00\" fill=\"#fbe6a0\"/>\n<rect class=\"hatch\" x=\"30.00\" y=\"168.00\" width=\"44.00\" height=\"66.00\" fill=\"url(#h1)\"/>\n<rect class=\"frame\" x=\"30.00\" y=\"14.00\" width=\"44.00\" height=\"220.00\" fill=\"none\" stroke=\"#111314\" stroke-width=\"3\"/>\n<line class=\"tick t-num\" x1=\"74.00\" y1=\"234.00\" x2=\"94.00\" y2=\"234.00\" stroke=\"#111314\" stroke-width=\"2.2\"/>\n<line class=\"tick t-min\" x1=\"74.00\" y1=\"212.00\" x2=\"82.00\" y2=\"212.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-num\" x1=\"74.00\" y1=\"190.00\" x2=\"94.00\" y2=\"190.00\" stroke=\"#111314\" stroke-width=\"2.2\"/>\n<line class=\"tick t-min\" x1=\"74.00\" y1=\"168.00\" x2=\"82.00\" y2=\"168.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-num\" x1=\"74.00\" y1=\"146.00\" x2=\"94.00\" y2=\"146.00\" stroke=\"#111314\" stroke-width=\"2.2\"/>\n<line class=\"tick t-min\" x1=\"74.00\" y1=\"124.00\" x2=\"82.00\" y2=\"124.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-num\" x1=\"74.00\" y1=\"102.00\" x2=\"94.00\" y2=\"102.00\" stroke=\"#111314\" stroke-width=\"2.2\"/>\n<line class=\"tick t-min\" x1=\"74.00\" y1=\"80.00\" x2=\"82.00\" y2=\"80.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-num\" x1=\"74.00\" y1=\"58.00\" x2=\"94.00\" y2=\"58.00\" stroke=\"#111314\" stroke-width=\"2.2\"/>\n<line class=\"tick t-min\" x1=\"74.00\" y1=\"36.00\" x2=\"82.00\" y2=\"36.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-num\" x1=\"74.00\" y1=\"14.00\" x2=\"94.00\" y2=\"14.00\" stroke=\"#111314\" stroke-width=\"2.2\"/>\n<text class=\"numeral\" x=\"99.00\" y=\"238.90\" text-anchor=\"start\" font-size=\"14\" font-weight=\"700\" fill=\"#111314\">500</text>\n<text class=\"numeral\" x=\"99.00\" y=\"194.90\" text-anchor=\"start\" font-size=\"14\" font-weight=\"700\" fill=\"#111314\">600</text>\n<text class=\"numeral\" x=\"99.00\" y=\"150.90\" text-anchor=\"start\" font-size=\"14\" font-weight=\"700\" fill=\"#111314\">700</text>\n<text class=\"numeral\" x=\"99.00\" y=\"106.90\" text-anchor=\"start\" font-size=\"14\" font-weight=\"700\" fill=\"#111314\">800</text>\n<text class=\"numeral\" x=\"99.00\" y=\"62.90\" text-anchor=\"start\" font-size=\"14\" font-weight=\"700\" fill=\"#111314\">900</text>\n<text class=\"numeral\" x=\"99.00\" y=\"18.90\" text-anchor=\"start\" font-size=\"14\" font-weight=\"700\" fill=\"#111314\">1000</text>\n<text class=\"unit\" x=\"52.00\" y=\"260.00\" text-anchor=\"middle\" font-size=\"14\" fill=\"#111314\">millilitres</text>\n</g>\n</svg></div>",
    "options": [
      {
        "text": "\\(850\\) millilitres",
        "correct": false,
        "feedback": "Chose \\(850\\) millilitres. Counted the \\(3\\) steps down from the top mark, \\(1000 − 3 × 50 = 850\\), but the steps are counted up from \\(500\\). \\(500 + 3 × 50 = 650\\).",
        "misconceptionId": "G4-INSTRUMENT:r10-A"
      },
      {
        "text": "\\(600\\) millilitres",
        "correct": false,
        "feedback": "Chose \\(600\\) millilitres. Read the last printed number below the liquid level, \\(600\\), and did not count the step above it. The level is \\(3\\) steps above \\(500\\), so \\(500 + 3 × 50 = 650\\).",
        "misconceptionId": "G4-INSTRUMENT:r10-B"
      },
      {
        "text": "\\(650\\) millilitres",
        "correct": true,
        "feedback": "Correct. The liquid is \\(3\\) steps above \\(500\\) and each step is \\(50\\) ml, so \\(500 + 3 × 50 = 650\\) ml."
      },
      {
        "text": "\\(700\\) millilitres",
        "correct": false,
        "feedback": "Chose \\(700\\) millilitres. Read the printed number just after the liquid level, \\(700\\), but the liquid has not reached it. The level is \\(3\\) steps above \\(500\\), so \\(500 + 3 × 50 = 650\\).",
        "misconceptionId": "G4-INSTRUMENT:r10-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for reading a scale that starts above zero and has steps larger than one unit.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-INSTRUMENT:r10-A",
        "description": "Chose \\(850\\) millilitres",
        "rootCause": "Ruler, Jug or Dial Misread (Step Value in Units) — Counted the \\(3\\) steps down from the top mark, \\(1000 − 3 × 50 = 850\\), but the steps are counted up from \\(500\\).",
        "remediation": "\\(500 + 3 × 50 = 650\\)."
      },
      {
        "misconceptionId": "G4-INSTRUMENT:r10-B",
        "description": "Chose \\(600\\) millilitres",
        "rootCause": "Ruler, Jug or Dial Misread (Step Value in Units) — Read the last printed number below the liquid level, \\(600\\), and did not count the step above it.",
        "remediation": "The level is \\(3\\) steps above \\(500\\), so \\(500 + 3 × 50 = 650\\)."
      },
      {
        "misconceptionId": "G4-INSTRUMENT:r10-D",
        "description": "Chose \\(700\\) millilitres",
        "rootCause": "Ruler, Jug or Dial Misread (Step Value in Units) — Read the printed number just after the liquid level, \\(700\\), but the liquid has not reached it.",
        "remediation": "The level is \\(3\\) steps above \\(500\\), so \\(500 + 3 × 50 = 650\\)."
      }
    ]
  },
  {
    "itemId": "r11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Capacity",
    "question": "A school water tank holds \\(60\\) litres when full. A pipe adds \\(17\\) litres, and then the tank is still \\(19\\) litres short of full. How many litres of water were in the tank before the pipe was used?",
    "options": [
      {
        "text": "\\(43\\) litres",
        "correct": false,
        "feedback": "Chose \\(43\\) litres. Took the pipe's water away from the full tank, \\(60 − 17 = 43\\), and left out the \\(19\\) litres still missing. Both come off the \\(60\\), so \\(60 − 19 − 17 = 24\\).",
        "misconceptionId": "G4-INCOMPLETE:r11-A"
      },
      {
        "text": "\\(24\\) litres",
        "correct": true,
        "feedback": "Correct. The pipe's \\(17\\) litres and the \\(19\\) litres still missing make \\(17 + 19 = 36\\) litres, and \\(60 − 36 = 24\\) litres were in the tank before the pipe."
      },
      {
        "text": "\\(36\\) litres",
        "correct": false,
        "feedback": "Chose \\(36\\) litres. Added the water from the pipe to the water still missing, \\(17 + 19 = 36\\), which is not the water that was in the tank. The tank held \\(60 − 36 = 24\\) litres before the pipe.",
        "misconceptionId": "G4-JOINTAKE:r11-C"
      },
      {
        "text": "\\(41\\) litres",
        "correct": false,
        "feedback": "Chose \\(41\\) litres. Took the missing \\(19\\) litres away from the full tank, \\(60 − 19 = 41\\), and stopped. That is the water in the tank after the pipe, and the pipe added \\(17\\), so \\(41 − 17 = 24\\).",
        "misconceptionId": "G4-STOPPED:r11-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for adding two amounts and taking the total from a container's capacity.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-INCOMPLETE:r11-A",
        "description": "Chose \\(43\\) litres",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Took the pipe's water away from the full tank, \\(60 − 17 = 43\\), and left out the \\(19\\) litres still missing.",
        "remediation": "Both come off the \\(60\\), so \\(60 − 19 − 17 = 24\\)."
      },
      {
        "misconceptionId": "G4-JOINTAKE:r11-C",
        "description": "Chose \\(36\\) litres",
        "rootCause": "Added Where the Story Takes Away (or the Reverse) — Added the water from the pipe to the water still missing, \\(17 + 19 = 36\\), which is not the water that was in the tank.",
        "remediation": "The tank held \\(60 − 36 = 24\\) litres before the pipe."
      },
      {
        "misconceptionId": "G4-STOPPED:r11-D",
        "description": "Chose \\(41\\) litres",
        "rootCause": "Last Step Missing (Stopped Too Soon) — Took the missing \\(19\\) litres away from the full tank, \\(60 − 19 = 41\\), and stopped.",
        "remediation": "That is the water in the tank after the pipe, and the pipe added \\(17\\), so \\(41 − 17 = 24\\)."
      }
    ]
  },
  {
    "itemId": "r12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Measure problems",
    "question": "An auto-rickshaw charges ₹ \\(30\\) for the first \\(2\\) kilometres and ₹ \\(12\\) for each further kilometre. How much does a ride of \\(7\\) kilometres cost?",
    "options": [
      {
        "text": "₹ \\(90\\)",
        "correct": true,
        "feedback": "Correct. Further kilometres: \\(7 − 2 = 5\\); \\(5 × 12 = 60\\); add the first block: \\(30 + 60 = 90\\)."
      },
      {
        "text": "₹ \\(60\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(60\\). Multiplied the \\(5\\) further kilometres by \\(12\\) to get \\(60\\) and stopped, leaving out the ₹ \\(30\\) for the first \\(2\\) kilometres, so \\(30 + 60 = 90\\).",
        "misconceptionId": "G4-STOPPED:r12-B"
      },
      {
        "text": "₹ \\(102\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(102\\). Counted \\(6\\) further kilometres, taking the first block as only \\(1\\) kilometre, so \\(30 + 6 × 12 = 102\\), but the ₹ \\(30\\) pays for the first \\(2\\) kilometres and \\(5\\) kilometres are extra, giving \\(90\\).",
        "misconceptionId": "G4-INCOMPLETE:r12-C"
      },
      {
        "text": "₹ \\(114\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(114\\). Added the first ₹ \\(30\\) to \\(7 × 12 = 84\\), charging all \\(7\\) kilometres at the further price, but the first \\(2\\) kilometres are paid by the ₹ \\(30\\), so \\(30 + 5 × 12 = 90\\).",
        "misconceptionId": "G4-OTHER:r12-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for a first-kilogram price plus a further-kilogram price.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-STOPPED:r12-B",
        "description": "Chose ₹ \\(60\\)",
        "rootCause": "Last Step Missing (Stopped Too Soon) — Multiplied the \\(5\\) further kilometres by \\(12\\) to get \\(60\\) and stopped, leaving out the ₹ \\(30\\) for the first \\(2\\) kilometres, so \\(30 + 60 = 90\\).",
        "remediation": "Before answering, reread what the question asks for and check that your last number is that, not a halfway result."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:r12-C",
        "description": "Chose ₹ \\(102\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Counted \\(6\\) further kilometres, taking the first block as only \\(1\\) kilometre, so \\(30 + 6 × 12 = 102\\), but the ₹ \\(30\\) pays for the first \\(2\\) kilometres and \\(5\\) kilometres are extra, giving \\(90\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G4-OTHER:r12-D",
        "description": "Chose ₹ \\(114\\)",
        "rootCause": "Not Yet Grouped (Grade 4) — Added the first ₹ \\(30\\) to \\(7 × 12 = 84\\), charging all \\(7\\) kilometres at the further price, but the first \\(2\\) kilometres are paid by the ₹ \\(30\\), so \\(30 + 5 × 12 = 90\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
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
  title: "Length, Mass and Capacity — Advanced Core",
  subtitle: "Grade 4 · Level 2 · Advanced Core",
  description: "Length, mass and capacity, converting between units, reading scales, ordering and rounding measurements, and measure problems — warm-up, diagnostic, and spaced recheck for advanced core.",
  clusterNames: CLUSTER_NAMES,
  gateReviewHTML: "<p><strong>Warm-up done.</strong> This level goes one step further than Level 1: the same six topics, with questions that take two steps or use a decimal measure. It is untimed. Write your working on paper before you choose. Measures are written with their unit in full, like 2600 grams or 3.5 metres. A scale is described by its two end marks, the number of equal steps between them, and where the pointer stands. In some questions a ruler, jug, dial, bar or balance is drawn for you, so take the numbers you need from the drawing.</p><p>You will meet all six topics, mixed together. Take your time.</p>",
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
