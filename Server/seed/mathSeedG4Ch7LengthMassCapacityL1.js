// Length, Mass and Capacity — Grade 4, Level 1 (Core Fluency).
// Warm-up, diagnostic and spaced recheck items, converted from
// g4ch07-level-1.json (v4 text bank) by seed/tools/convertG4Json.js.
// Run with: node seed/mathSeedG4Ch7LengthMassCapacityL1.js
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const MathChapter = require('../model/MathChapter');
const MathQuestion = require('../model/MathQuestion');

const GRADE = "grade-4";
const GRADE_LABEL = "Grade 4";
const CHAPTER_SLUG = "ch-7-length-mass-capacity";
const CHAPTER_NAME = "Length, Mass and Capacity";
const LEVEL = 1;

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
    "question": "A tailor keeps a long roll of cloth for making shirts. The roll is about as long as a classroom wall. Which unit is best for the length of the whole roll?",
    "options": [
      {
        "text": "millimetres",
        "correct": false,
        "feedback": "Chose millimetres. Picked the smallest unit, but a roll as long as a classroom wall would then need a count running into thousands of tiny steps. A classroom wall is a few metres, so metres is the sensible unit.",
        "misconceptionId": "G4-UNITCHOICE:w1-A"
      },
      {
        "text": "centimetres",
        "correct": false,
        "feedback": "Chose centimetres. Picked the unit for a short ribbon, but a roll this long would be a count in the hundreds, too big to be handy. Metres give a small whole number.",
        "misconceptionId": "G4-UNITCHOICE:w1-B"
      },
      {
        "text": "metres",
        "correct": true,
        "feedback": "Correct. A classroom wall is a few metres long, so metres give a small whole number for the roll."
      },
      {
        "text": "kilometres",
        "correct": false,
        "feedback": "Chose kilometres. Picked the unit for long journeys, but a roll as long as a wall is far less than one kilometre, so the number would be a tiny part. Metres fit.",
        "misconceptionId": "G4-UNITCHOICE:w1-D"
      }
    ],
    "retryHint": "Picture the length next to a ruler and next to a road, then pick the unit whose one step is close to the size being measured.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-UNITCHOICE:w1-A",
        "description": "Chose millimetres",
        "rootCause": "Unsuitable Unit Chosen for the Size Measured — Picked the smallest unit, but a roll as long as a classroom wall would then need a count running into thousands of tiny steps.",
        "remediation": "A classroom wall is a few metres, so metres is the sensible unit."
      },
      {
        "misconceptionId": "G4-UNITCHOICE:w1-B",
        "description": "Chose centimetres",
        "rootCause": "Unsuitable Unit Chosen for the Size Measured — Picked the unit for a short ribbon, but a roll this long would be a count in the hundreds, too big to be handy.",
        "remediation": "Metres give a small whole number."
      },
      {
        "misconceptionId": "G4-UNITCHOICE:w1-D",
        "description": "Chose kilometres",
        "rootCause": "Unsuitable Unit Chosen for the Size Measured — Picked the unit for long journeys, but a roll as long as a wall is far less than one kilometre, so the number would be a tiny part.",
        "remediation": "Metres fit."
      }
    ]
  },
  {
    "itemId": "w2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Converting between units",
    "question": "A milkman's delivery route is \\(3\\) kilometres long. How many metres is that?",
    "options": [
      {
        "text": "\\(300\\) metres",
        "correct": false,
        "feedback": "Chose \\(300\\) metres. Multiplied \\(3\\) by \\(100\\) instead of by \\(1000\\), as if a kilometre had only \\(100\\) metres. One kilometre is \\(1000\\) metres, so \\(3 × 1000 = 3000\\).",
        "misconceptionId": "G4-UNITCONV:w2-A"
      },
      {
        "text": "\\(3000\\) metres",
        "correct": true,
        "feedback": "Correct. \\(1\\) kilometre is \\(1000\\) metres, so \\(3 × 10 = 30\\) and \\(30 × 100 = 3000\\)."
      },
      {
        "text": "\\(30\\) metres",
        "correct": false,
        "feedback": "Chose \\(30\\) metres. Multiplied \\(3\\) by \\(10\\) and stopped, which is only the first part of the job. \\(3 × 10 = 30\\) and \\(30 × 100 = 3000\\).",
        "misconceptionId": "G4-UNITCONV:w2-C"
      },
      {
        "text": "\\(30\\,000\\) metres",
        "correct": false,
        "feedback": "Chose \\(30\\,000\\) metres. Multiplied \\(3\\) by \\(10\\,000\\), putting four zeros after the \\(3\\) instead of three. \\(3 × 1000 = 3000\\).",
        "misconceptionId": "G4-UNITCONV:w2-D"
      }
    ],
    "retryHint": "Find how many metres are in \\(1\\) kilometre, then multiply that number by the number of kilometres.",
    "backward": "Multiplying and dividing by \\(10\\) and \\(100\\), from Chapter 1.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-UNITCONV:w2-A",
        "description": "Chose \\(300\\) metres",
        "rootCause": "Unit Conversion Error (Multiplied by 10, 100 or 1000 Wrongly) — Multiplied \\(3\\) by \\(100\\) instead of by \\(1000\\), as if a kilometre had only \\(100\\) metres.",
        "remediation": "One kilometre is \\(1000\\) metres, so \\(3 × 1000 = 3000\\)."
      },
      {
        "misconceptionId": "G4-UNITCONV:w2-C",
        "description": "Chose \\(30\\) metres",
        "rootCause": "Unit Conversion Error (Multiplied by 10, 100 or 1000 Wrongly) — Multiplied \\(3\\) by \\(10\\) and stopped, which is only the first part of the job.",
        "remediation": "\\(3 × 10 = 30\\) and \\(30 × 100 = 3000\\)."
      },
      {
        "misconceptionId": "G4-UNITCONV:w2-D",
        "description": "Chose \\(30\\,000\\) metres",
        "rootCause": "Unit Conversion Error (Multiplied by 10, 100 or 1000 Wrongly) — Multiplied \\(3\\) by \\(10\\,000\\), putting four zeros after the \\(3\\) instead of three.",
        "remediation": "\\(3 × 1000 = 3000\\)."
      }
    ]
  },
  {
    "itemId": "w3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Mass",
    "question": "At a kirana shop and a post office, four things are weighed. Which one is best measured in grams?",
    "options": [
      {
        "text": "a letter at the post office",
        "correct": true,
        "feedback": "Correct. A letter is very light, so the small unit grams measures it best."
      },
      {
        "text": "a full school bag",
        "correct": false,
        "feedback": "Chose a full school bag. Picked the object a child lifts easily and measured it in the small unit. A full bag has a mass of a few kilograms, so kilograms suit it.",
        "misconceptionId": "G4-UNITCONV:w3-B"
      },
      {
        "text": "a sack of rice for the shop",
        "correct": false,
        "feedback": "Chose a sack of rice for the shop. Judged by the food rather than the size of the sack, and rice is sold in small packets. A whole sack holds many kilograms, so kilograms suit it.",
        "misconceptionId": "G4-WRONGQ:w3-C"
      },
      {
        "text": "a large sack of potatoes at a stall",
        "correct": false,
        "feedback": "Chose a large sack of potatoes at a stall. Matched grams to vegetables because small amounts of vegetables are weighed in grams. A large sack holds many kilograms, so kilograms suit it.",
        "misconceptionId": "G4-OTHER:w3-D"
      }
    ],
    "retryHint": "Grams measure very light things, so choose the object you could hold in one hand with almost no weight.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-UNITCONV:w3-B",
        "description": "Chose a full school bag",
        "rootCause": "Unit Conversion Error (Multiplied by 10, 100 or 1000 Wrongly) — Picked the object a child lifts easily and measured it in the small unit.",
        "remediation": "A full bag has a mass of a few kilograms, so kilograms suit it."
      },
      {
        "misconceptionId": "G4-WRONGQ:w3-C",
        "description": "Chose a sack of rice for the shop",
        "rootCause": "Wrong Value Reported — Judged by the food rather than the size of the sack, and rice is sold in small packets.",
        "remediation": "A whole sack holds many kilograms, so kilograms suit it."
      },
      {
        "misconceptionId": "G4-OTHER:w3-D",
        "description": "Chose a large sack of potatoes at a stall",
        "rootCause": "Not Yet Grouped (Grade 4) — Matched grams to vegetables because small amounts of vegetables are weighed in grams.",
        "remediation": "A large sack holds many kilograms, so kilograms suit it."
      }
    ]
  },
  {
    "itemId": "w4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Reading, ordering and rounding measurements",
    "question": "The jug shown holds water. Each step is \\(20\\) millilitres. How much water is in the jug?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 190 282\" width=\"190\" height=\"282\" role=\"img\" aria-label=\"A measuring jug; its scale runs from 0 to 200 millilitres in 10 equal steps, each step being 20 millilitres, with a number printed at every 5 steps, and the liquid in it is to be read from the jug\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A measuring jug; its scale runs from 0 to 200 millilitres in 10 equal steps, each step being 20 millilitres, with a number printed at every 5 steps, and the liquid in it is to be read from the jug</title>\n<defs>\n<pattern id=\"h1\" patternUnits=\"userSpaceOnUse\" width=\"8\" height=\"8\"><line x1=\"0\" y1=\"8\" x2=\"8\" y2=\"0\" stroke=\"#111314\" stroke-width=\"1.4\"/></pattern>\n</defs>\n<rect width=\"190\" height=\"282\" rx=\"10\" fill=\"#ffffff\"/>\n<g class=\"fig fig-jug\" data-fig=\"-\">\n<rect class=\"vessel\" x=\"30.00\" y=\"14.00\" width=\"80.00\" height=\"234.00\" fill=\"#ffffff\"/>\n<rect class=\"liquid\" x=\"30.00\" y=\"160.00\" width=\"80.00\" height=\"88.00\" fill=\"#c55347\"/>\n<line class=\"surface\" x1=\"30.00\" y1=\"160.00\" x2=\"110.00\" y2=\"160.00\" stroke=\"#111314\" stroke-width=\"2.5\"/>\n<path class=\"handle\" d=\"M 30.00 36.00 C 6.00 36.00 6.00 84.00 30.00 84.00\" fill=\"none\" stroke=\"#111314\" stroke-width=\"3\"/>\n<rect class=\"frame\" x=\"30.00\" y=\"14.00\" width=\"80.00\" height=\"234.00\" fill=\"none\" stroke=\"#111314\" stroke-width=\"3\"/>\n<line class=\"tick t-num\" x1=\"88.00\" y1=\"248.00\" x2=\"110.00\" y2=\"248.00\" stroke=\"#111314\" stroke-width=\"2.2\"/>\n<line class=\"tick t-min\" x1=\"101.00\" y1=\"226.00\" x2=\"110.00\" y2=\"226.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-min\" x1=\"101.00\" y1=\"204.00\" x2=\"110.00\" y2=\"204.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-min\" x1=\"101.00\" y1=\"182.00\" x2=\"110.00\" y2=\"182.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-min\" x1=\"101.00\" y1=\"160.00\" x2=\"110.00\" y2=\"160.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-num\" x1=\"88.00\" y1=\"138.00\" x2=\"110.00\" y2=\"138.00\" stroke=\"#111314\" stroke-width=\"2.2\"/>\n<line class=\"tick t-min\" x1=\"101.00\" y1=\"116.00\" x2=\"110.00\" y2=\"116.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-min\" x1=\"101.00\" y1=\"94.00\" x2=\"110.00\" y2=\"94.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-min\" x1=\"101.00\" y1=\"72.00\" x2=\"110.00\" y2=\"72.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-min\" x1=\"101.00\" y1=\"50.00\" x2=\"110.00\" y2=\"50.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-num\" x1=\"88.00\" y1=\"28.00\" x2=\"110.00\" y2=\"28.00\" stroke=\"#111314\" stroke-width=\"2.2\"/>\n<text class=\"numeral\" x=\"119.00\" y=\"252.90\" text-anchor=\"start\" font-size=\"14\" font-weight=\"700\" fill=\"#111314\">0</text>\n<text class=\"numeral\" x=\"119.00\" y=\"142.90\" text-anchor=\"start\" font-size=\"14\" font-weight=\"700\" fill=\"#111314\">100</text>\n<text class=\"numeral\" x=\"119.00\" y=\"32.90\" text-anchor=\"start\" font-size=\"14\" font-weight=\"700\" fill=\"#111314\">200</text>\n<text class=\"unit\" x=\"70.00\" y=\"274.00\" text-anchor=\"middle\" font-size=\"14\" fill=\"#111314\">millilitres</text>\n</g>\n</svg></div>",
    "options": [
      {
        "text": "\\(100\\) millilitres",
        "correct": false,
        "feedback": "Chose \\(100\\) millilitres. Counted the marks from \\(0\\) up to the surface as \\(5\\) marks and multiplied \\(5 × 20 = 100\\), but the surface is \\(4\\) steps above \\(0\\), not \\(5\\) marks. \\(4 × 20 = 80\\).",
        "misconceptionId": "G4-INSTRUMENT:w4-A"
      },
      {
        "text": "\\(40\\) millilitres",
        "correct": false,
        "feedback": "Chose \\(40\\) millilitres. Multiplied the \\(4\\) steps by \\(10\\), the number of steps on the scale, instead of by the step size \\(20\\). \\(4 × 10 = 40\\), but the right working is \\(4 × 20 = 80\\).",
        "misconceptionId": "G4-INSTRUMENT:w4-B"
      },
      {
        "text": "\\(60\\) millilitres",
        "correct": false,
        "feedback": "Chose \\(60\\) millilitres. Read the mark \\(3\\) steps above \\(0\\) and multiplied \\(3 × 20 = 60\\), which is one step short of the surface. The surface is \\(4\\) steps up, so \\(4 × 20 = 80\\).",
        "misconceptionId": "G4-INSTRUMENT:w4-C"
      },
      {
        "text": "\\(80\\) millilitres",
        "correct": true,
        "feedback": "Correct. The surface is \\(4\\) steps above \\(0\\) and each step is \\(20\\) ml, so \\(4 × 20 = 80\\) ml."
      }
    ],
    "retryHint": "Count the steps up from the lowest mark to the surface and multiply by the size of one step.",
    "backward": "Reading a simple scale, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-INSTRUMENT:w4-A",
        "description": "Chose \\(100\\) millilitres",
        "rootCause": "Ruler, Jug or Dial Misread (Step Value in Units) — Counted the marks from \\(0\\) up to the surface as \\(5\\) marks and multiplied \\(5 × 20 = 100\\), but the surface is \\(4\\) steps above \\(0\\), not \\(5\\) marks.",
        "remediation": "\\(4 × 20 = 80\\)."
      },
      {
        "misconceptionId": "G4-INSTRUMENT:w4-B",
        "description": "Chose \\(40\\) millilitres",
        "rootCause": "Ruler, Jug or Dial Misread (Step Value in Units) — Multiplied the \\(4\\) steps by \\(10\\), the number of steps on the scale, instead of by the step size \\(20\\).",
        "remediation": "\\(4 × 10 = 40\\), but the right working is \\(4 × 20 = 80\\)."
      },
      {
        "misconceptionId": "G4-INSTRUMENT:w4-C",
        "description": "Chose \\(60\\) millilitres",
        "rootCause": "Ruler, Jug or Dial Misread (Step Value in Units) — Read the mark \\(3\\) steps above \\(0\\) and multiplied \\(3 × 20 = 60\\), which is one step short of the surface.",
        "remediation": "The surface is \\(4\\) steps up, so \\(4 × 20 = 80\\)."
      }
    ]
  },
  {
    "itemId": "w5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Capacity",
    "question": "Which amount is a sensible size for one spoon of cough medicine?",
    "options": [
      {
        "text": "\\(5\\) litres",
        "correct": false,
        "feedback": "Chose \\(5\\) litres. Picked litres, the unit for buckets, because the number \\(5\\) looked right; \\(5\\) litres is half a bucket, far more than a spoon holds.",
        "misconceptionId": "G4-UNITCHOICE:w5-A"
      },
      {
        "text": "\\(5\\) millilitres",
        "correct": true,
        "feedback": "Correct. A spoon holds a very small amount, so the unit is millilitres, and a medicine spoon is \\(5\\) ml."
      },
      {
        "text": "\\(500\\) millilitres",
        "correct": false,
        "feedback": "Chose \\(500\\) millilitres. Picked the size of a milk packet, which is \\(100\\) spoons of \\(5\\) ml, so it is far too big for one spoon.",
        "misconceptionId": "G4-OTHER:w5-C"
      },
      {
        "text": "\\(50\\) millilitres",
        "correct": false,
        "feedback": "Chose \\(50\\) millilitres. Picked the right unit but a size ten times too big; \\(50\\) ml fills ten spoons of \\(5\\) ml.",
        "misconceptionId": "G4-WRONGOP:w5-D"
      }
    ],
    "retryHint": "Think of what a bucket, a milk packet and a spoon hold, then pick the unit and size that fit a spoon.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-UNITCHOICE:w5-A",
        "description": "Chose \\(5\\) litres",
        "rootCause": "Unsuitable Unit Chosen for the Size Measured — Picked litres, the unit for buckets, because the number \\(5\\) looked right; \\(5\\) litres is half a bucket, far more than a spoon holds.",
        "remediation": "Picture the thing next to one of each unit (a millimetre, a centimetre, a metre, a kilometre) and pick the unit that gives a sensible small number."
      },
      {
        "misconceptionId": "G4-OTHER:w5-C",
        "description": "Chose \\(500\\) millilitres",
        "rootCause": "Not Yet Grouped (Grade 4) — Picked the size of a milk packet, which is \\(100\\) spoons of \\(5\\) ml, so it is far too big for one spoon.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G4-WRONGOP:w5-D",
        "description": "Chose \\(50\\) millilitres",
        "rootCause": "Wrong Operation Substituted — Picked the right unit but a size ten times too big; \\(50\\) ml fills ten spoons of \\(5\\) ml.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "w6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Measure problems",
    "question": "At a post office counter, each stamp for a letter costs ₹ \\(6\\). How much do \\(7\\) stamps cost?",
    "options": [
      {
        "text": "₹ \\(13\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(13\\). Added \\(6\\) and \\(7\\) instead of multiplying, but each of the \\(7\\) stamps costs ₹ \\(6\\), so \\(7 × 6\\) is needed.",
        "misconceptionId": "G4-OPSWAP:w6-A"
      },
      {
        "text": "₹ \\(36\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(36\\). Multiplied \\(6\\) by \\(6\\), the price by itself, but the number of stamps is \\(7\\), so \\(7 × 6 = 42\\).",
        "misconceptionId": "G4-EQUALGROUPS:w6-B"
      },
      {
        "text": "₹ \\(42\\)",
        "correct": true,
        "feedback": "Correct. Seven stamps at ₹ \\(6\\) each: \\(7 × 6 = 42\\)."
      },
      {
        "text": "₹ \\(49\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(49\\). Multiplied \\(7\\) by \\(7\\), the number of stamps by itself, but each stamp costs ₹ \\(6\\), so \\(7 × 6 = 42\\).",
        "misconceptionId": "G4-OTHER:w6-D"
      }
    ],
    "retryHint": "Every stamp costs the same, so multiply the price of one stamp by the number of stamps.",
    "backward": "Multiplying by a single digit, from Chapter 3.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-OPSWAP:w6-A",
        "description": "Chose ₹ \\(13\\)",
        "rootCause": "Wrong Operation Substituted — Added \\(6\\) and \\(7\\) instead of multiplying, but each of the \\(7\\) stamps costs ₹ \\(6\\), so \\(7 × 6\\) is needed.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G4-EQUALGROUPS:w6-B",
        "description": "Chose ₹ \\(36\\)",
        "rootCause": "Addition Instead of Multiplication for Equal Groups — Multiplied \\(6\\) by \\(6\\), the price by itself, but the number of stamps is \\(7\\), so \\(7 × 6 = 42\\).",
        "remediation": "Equal groups (trays, tickets, rows of the same size) are multiplied: number of groups × size of one group."
      },
      {
        "misconceptionId": "G4-OTHER:w6-D",
        "description": "Chose ₹ \\(49\\)",
        "rootCause": "Not Yet Grouped (Grade 4) — Multiplied \\(7\\) by \\(7\\), the number of stamps by itself, but each stamp costs ₹ \\(6\\), so \\(7 × 6 = 42\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "w7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Length",
    "question": "Which of these is best measured in kilometres?",
    "options": [
      {
        "text": "the thickness of a carpenter's plank",
        "correct": false,
        "feedback": "Chose the thickness of a carpenter's plank. Matched the largest unit to a very small length, but a plank is only a few centimetres thick. Millimetres or centimetres fit it.",
        "misconceptionId": "G4-UNITCHOICE:w7-A"
      },
      {
        "text": "the height of a bean plant",
        "correct": false,
        "feedback": "Chose the height of a bean plant. Matched kilometres to a plant that looks tall to a child, but a bean plant is measured in centimetres. A road distance needs kilometres.",
        "misconceptionId": "G4-OTHER:w7-B"
      },
      {
        "text": "the length of a roll of cloth in a shop",
        "correct": false,
        "feedback": "Chose the length of a roll of cloth in a shop. Matched kilometres to the longest object in the shop, but a roll is only about as long as a room. Metres fit it.",
        "misconceptionId": "G4-INCOMPLETE:w7-C"
      },
      {
        "text": "the distance from a village to a town",
        "correct": true,
        "feedback": "Correct. A village is some kilometres from a town, so kilometres is the unit for that distance."
      }
    ],
    "retryHint": "Ask which choice is a distance you would travel by road, not something you hold in your hand.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-UNITCHOICE:w7-A",
        "description": "Chose the thickness of a carpenter's plank",
        "rootCause": "Unsuitable Unit Chosen for the Size Measured — Matched the largest unit to a very small length, but a plank is only a few centimetres thick.",
        "remediation": "Millimetres or centimetres fit it."
      },
      {
        "misconceptionId": "G4-OTHER:w7-B",
        "description": "Chose the height of a bean plant",
        "rootCause": "Not Yet Grouped (Grade 4) — Matched kilometres to a plant that looks tall to a child, but a bean plant is measured in centimetres.",
        "remediation": "A road distance needs kilometres."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:w7-C",
        "description": "Chose the length of a roll of cloth in a shop",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Matched kilometres to the longest object in the shop, but a roll is only about as long as a room.",
        "remediation": "Metres fit it."
      }
    ]
  },
  {
    "itemId": "w8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Converting between units",
    "question": "A shopkeeper measures a roll of cloth with a tape. How many centimetres make \\(1\\) metre?",
    "options": [
      {
        "text": "\\(100\\) centimetres",
        "correct": true,
        "feedback": "Correct. \\(1\\) metre is \\(100\\) centimetres, because \\(1 × 100 = 100\\)."
      },
      {
        "text": "\\(10\\) centimetres",
        "correct": false,
        "feedback": "Chose \\(10\\) centimetres. Gave \\(10\\), the number of millimetres in one centimetre, as the number of centimetres in a metre. A metre has \\(100\\) centimetres, since \\(1 × 100 = 100\\).",
        "misconceptionId": "G4-UNITCONV:w8-B"
      },
      {
        "text": "\\(1000\\) centimetres",
        "correct": false,
        "feedback": "Chose \\(1000\\) centimetres. Used \\(1000\\), the number of metres in a kilometre, for centimetres in a metre. A metre has \\(100\\) centimetres, since \\(1 × 100 = 100\\).",
        "misconceptionId": "G4-UNITCONV:w8-C"
      },
      {
        "text": "\\(10\\,000\\) centimetres",
        "correct": false,
        "feedback": "Chose \\(10\\,000\\) centimetres. Multiplied \\(100\\) by \\(100\\) as if the change from metres to centimetres had to be done twice. One change gives \\(1 × 100 = 100\\).",
        "misconceptionId": "G4-UNITCONV:w8-D"
      }
    ],
    "retryHint": "Picture a metre ruler marked in centimetres and think how many small marks it has.",
    "backward": "Multiplying and dividing by \\(10\\) and \\(100\\), from Chapter 1.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-UNITCONV:w8-B",
        "description": "Chose \\(10\\) centimetres",
        "rootCause": "Unit Conversion Error (Multiplied by 10, 100 or 1000 Wrongly) — Gave \\(10\\), the number of millimetres in one centimetre, as the number of centimetres in a metre.",
        "remediation": "A metre has \\(100\\) centimetres, since \\(1 × 100 = 100\\)."
      },
      {
        "misconceptionId": "G4-UNITCONV:w8-C",
        "description": "Chose \\(1000\\) centimetres",
        "rootCause": "Unit Conversion Error (Multiplied by 10, 100 or 1000 Wrongly) — Used \\(1000\\), the number of metres in a kilometre, for centimetres in a metre.",
        "remediation": "A metre has \\(100\\) centimetres, since \\(1 × 100 = 100\\)."
      },
      {
        "misconceptionId": "G4-UNITCONV:w8-D",
        "description": "Chose \\(10\\,000\\) centimetres",
        "rootCause": "Unit Conversion Error (Multiplied by 10, 100 or 1000 Wrongly) — Multiplied \\(100\\) by \\(100\\) as if the change from metres to centimetres had to be done twice.",
        "remediation": "One change gives \\(1 × 100 = 100\\)."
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
    "question": "A carpenter lays a wooden strip along the ruler shown, with its left end at the \\(0\\) mark. Each step is \\(5\\) millimetres. How long is the strip?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 600 134\" width=\"600\" height=\"134\" role=\"img\" aria-label=\"A horizontal ruler; its scale runs from 0 to 100 millimetres in 20 equal steps, each step being 5 millimetres, with a number printed at every 2 steps, and a strip lies along it, with its left end at the 0 mark and its right end to be read from the ruler\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A horizontal ruler; its scale runs from 0 to 100 millimetres in 20 equal steps, each step being 5 millimetres, with a number printed at every 2 steps, and a strip lies along it, with its left end at the 0 mark and its right end to be read from the ruler</title>\n<defs>\n<pattern id=\"h1\" patternUnits=\"userSpaceOnUse\" width=\"8\" height=\"8\"><line x1=\"0\" y1=\"8\" x2=\"8\" y2=\"0\" stroke=\"#111314\" stroke-width=\"1.4\"/></pattern>\n</defs>\n<rect width=\"600\" height=\"134\" rx=\"10\" fill=\"#ffffff\"/>\n<g class=\"fig fig-ruler\" data-fig=\"-\">\n<rect class=\"body\" x=\"16.00\" y=\"62.00\" width=\"568.00\" height=\"62.00\" fill=\"#ffffff\" stroke=\"#111314\" stroke-width=\"2\"/>\n<rect class=\"obj\" x=\"30.00\" y=\"28.00\" width=\"351.00\" height=\"34.00\" fill=\"#fbe6a0\" stroke=\"#111314\" stroke-width=\"2\"/>\n<rect class=\"hatch\" x=\"30.00\" y=\"28.00\" width=\"351.00\" height=\"34.00\" fill=\"url(#h1)\"/>\n<line class=\"tick t-num\" x1=\"30.00\" y1=\"62.00\" x2=\"30.00\" y2=\"88.00\" stroke=\"#111314\" stroke-width=\"2.2\"/>\n<line class=\"tick t-min\" x1=\"57.00\" y1=\"62.00\" x2=\"57.00\" y2=\"74.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-num\" x1=\"84.00\" y1=\"62.00\" x2=\"84.00\" y2=\"88.00\" stroke=\"#111314\" stroke-width=\"2.2\"/>\n<line class=\"tick t-min\" x1=\"111.00\" y1=\"62.00\" x2=\"111.00\" y2=\"74.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-num\" x1=\"138.00\" y1=\"62.00\" x2=\"138.00\" y2=\"88.00\" stroke=\"#111314\" stroke-width=\"2.2\"/>\n<line class=\"tick t-min\" x1=\"165.00\" y1=\"62.00\" x2=\"165.00\" y2=\"74.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-num\" x1=\"192.00\" y1=\"62.00\" x2=\"192.00\" y2=\"88.00\" stroke=\"#111314\" stroke-width=\"2.2\"/>\n<line class=\"tick t-min\" x1=\"219.00\" y1=\"62.00\" x2=\"219.00\" y2=\"74.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-num\" x1=\"246.00\" y1=\"62.00\" x2=\"246.00\" y2=\"88.00\" stroke=\"#111314\" stroke-width=\"2.2\"/>\n<line class=\"tick t-min\" x1=\"273.00\" y1=\"62.00\" x2=\"273.00\" y2=\"74.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-num\" x1=\"300.00\" y1=\"62.00\" x2=\"300.00\" y2=\"88.00\" stroke=\"#111314\" stroke-width=\"2.2\"/>\n<line class=\"tick t-min\" x1=\"327.00\" y1=\"62.00\" x2=\"327.00\" y2=\"74.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-num\" x1=\"354.00\" y1=\"62.00\" x2=\"354.00\" y2=\"88.00\" stroke=\"#111314\" stroke-width=\"2.2\"/>\n<line class=\"tick t-min\" x1=\"381.00\" y1=\"62.00\" x2=\"381.00\" y2=\"74.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-num\" x1=\"408.00\" y1=\"62.00\" x2=\"408.00\" y2=\"88.00\" stroke=\"#111314\" stroke-width=\"2.2\"/>\n<line class=\"tick t-min\" x1=\"435.00\" y1=\"62.00\" x2=\"435.00\" y2=\"74.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-num\" x1=\"462.00\" y1=\"62.00\" x2=\"462.00\" y2=\"88.00\" stroke=\"#111314\" stroke-width=\"2.2\"/>\n<line class=\"tick t-min\" x1=\"489.00\" y1=\"62.00\" x2=\"489.00\" y2=\"74.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-num\" x1=\"516.00\" y1=\"62.00\" x2=\"516.00\" y2=\"88.00\" stroke=\"#111314\" stroke-width=\"2.2\"/>\n<line class=\"tick t-min\" x1=\"543.00\" y1=\"62.00\" x2=\"543.00\" y2=\"74.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-num\" x1=\"570.00\" y1=\"62.00\" x2=\"570.00\" y2=\"88.00\" stroke=\"#111314\" stroke-width=\"2.2\"/>\n<text class=\"numeral\" x=\"30.00\" y=\"104.00\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" fill=\"#111314\">0</text>\n<text class=\"numeral\" x=\"84.00\" y=\"104.00\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" fill=\"#111314\">10</text>\n<text class=\"numeral\" x=\"138.00\" y=\"104.00\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" fill=\"#111314\">20</text>\n<text class=\"numeral\" x=\"192.00\" y=\"104.00\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" fill=\"#111314\">30</text>\n<text class=\"numeral\" x=\"246.00\" y=\"104.00\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" fill=\"#111314\">40</text>\n<text class=\"numeral\" x=\"300.00\" y=\"104.00\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" fill=\"#111314\">50</text>\n<text class=\"numeral\" x=\"354.00\" y=\"104.00\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" fill=\"#111314\">60</text>\n<text class=\"numeral\" x=\"408.00\" y=\"104.00\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" fill=\"#111314\">70</text>\n<text class=\"numeral\" x=\"462.00\" y=\"104.00\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" fill=\"#111314\">80</text>\n<text class=\"numeral\" x=\"516.00\" y=\"104.00\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" fill=\"#111314\">90</text>\n<text class=\"numeral\" x=\"570.00\" y=\"104.00\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" fill=\"#111314\">100</text>\n<text class=\"unit\" x=\"580.00\" y=\"120.00\" text-anchor=\"end\" font-size=\"13\" fill=\"#111314\">millimetres</text>\n</g>\n</svg></div>",
    "options": [
      {
        "text": "\\(13\\) millimetres",
        "correct": false,
        "feedback": "Chose \\(13\\) millimetres. Counted the \\(13\\) steps and took each step as \\(1\\) millimetre, but each step is \\(5\\) millimetres. \\(13 × 5 = 65\\) mm.",
        "misconceptionId": "G4-COUNT:d1-A"
      },
      {
        "text": "\\(65\\) millimetres",
        "correct": true,
        "feedback": "Correct. The right end of the strip is \\(13\\) steps above \\(0\\) and each step is \\(5\\) millimetres, so \\(13 × 5 = 65\\) mm."
      },
      {
        "text": "\\(70\\) millimetres",
        "correct": false,
        "feedback": "Chose \\(70\\) millimetres. Counted \\(14\\) marks from \\(0\\) up to the right end and multiplied by \\(5\\), but the end is \\(13\\) steps up. \\(14 × 5 = 70\\), while \\(13 × 5 = 65\\) mm.",
        "misconceptionId": "G4-INSTRUMENT:d1-C"
      },
      {
        "text": "\\(8\\) millimetres",
        "correct": false,
        "feedback": "Chose \\(8\\) millimetres. Took the step size away from the number of steps instead of multiplying. \\(13 − 5 = 8\\), but \\(13\\) steps of \\(5\\) give \\(13 × 5 = 65\\) mm.",
        "misconceptionId": "G4-INSTRUMENT:d1-D"
      }
    ],
    "backward": "Reading a simple scale, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-COUNT:d1-A",
        "description": "Chose \\(13\\) millimetres",
        "rootCause": "Counting Off-By-One — Counted the \\(13\\) steps and took each step as \\(1\\) millimetre, but each step is \\(5\\) millimetres.",
        "remediation": "\\(13 × 5 = 65\\) mm."
      },
      {
        "misconceptionId": "G4-INSTRUMENT:d1-C",
        "description": "Chose \\(70\\) millimetres",
        "rootCause": "Ruler, Jug or Dial Misread (Step Value in Units) — Counted \\(14\\) marks from \\(0\\) up to the right end and multiplied by \\(5\\), but the end is \\(13\\) steps up.",
        "remediation": "\\(14 × 5 = 70\\), while \\(13 × 5 = 65\\) mm."
      },
      {
        "misconceptionId": "G4-INSTRUMENT:d1-D",
        "description": "Chose \\(8\\) millimetres",
        "rootCause": "Ruler, Jug or Dial Misread (Step Value in Units) — Took the step size away from the number of steps instead of multiplying.",
        "remediation": "\\(13 − 5 = 8\\), but \\(13\\) steps of \\(5\\) give \\(13 × 5 = 65\\) mm."
      }
    ]
  },
  {
    "itemId": "d2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Converting between units",
    "question": "A grocer has a sack of rice that weighs \\(5\\) kilograms. How many grams is that?",
    "options": [
      {
        "text": "\\(500\\) grams",
        "correct": false,
        "feedback": "Chose \\(500\\) grams. Wrote \\(5\\) followed by only two zeros, as if each kilogram of rice were \\(100\\) grams. A kilogram is \\(1000\\) grams, so \\(5 × 1000 = 5000\\).",
        "misconceptionId": "G4-UNITCONV:d2-A"
      },
      {
        "text": "\\(50\\) grams",
        "correct": false,
        "feedback": "Chose \\(50\\) grams. Multiplied \\(5\\) by \\(10\\) only, which does not reach a thousand grams in each kilogram. \\(5 × 10 = 50\\) and \\(50 × 100 = 5000\\).",
        "misconceptionId": "G4-UNITCONV:d2-B"
      },
      {
        "text": "\\(50\\,000\\) grams",
        "correct": false,
        "feedback": "Chose \\(50\\,000\\) grams. Multiplied \\(5\\) by \\(10\\,000\\), writing one zero too many after the \\(5\\). \\(5 × 1000 = 5000\\).",
        "misconceptionId": "G4-UNITCONV:d2-C"
      },
      {
        "text": "\\(5000\\) grams",
        "correct": true,
        "feedback": "Correct. \\(1\\) kilogram is \\(1000\\) grams, so \\(5 × 10 = 50\\) and \\(50 × 100 = 5000\\)."
      }
    ],
    "backward": "Multiplying and dividing by \\(10\\) and \\(100\\), from Chapter 1.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-UNITCONV:d2-A",
        "description": "Chose \\(500\\) grams",
        "rootCause": "Unit Conversion Error (Multiplied by 10, 100 or 1000 Wrongly) — Wrote \\(5\\) followed by only two zeros, as if each kilogram of rice were \\(100\\) grams.",
        "remediation": "A kilogram is \\(1000\\) grams, so \\(5 × 1000 = 5000\\)."
      },
      {
        "misconceptionId": "G4-UNITCONV:d2-B",
        "description": "Chose \\(50\\) grams",
        "rootCause": "Unit Conversion Error (Multiplied by 10, 100 or 1000 Wrongly) — Multiplied \\(5\\) by \\(10\\) only, which does not reach a thousand grams in each kilogram.",
        "remediation": "\\(5 × 10 = 50\\) and \\(50 × 100 = 5000\\)."
      },
      {
        "misconceptionId": "G4-UNITCONV:d2-C",
        "description": "Chose \\(50\\,000\\) grams",
        "rootCause": "Unit Conversion Error (Multiplied by 10, 100 or 1000 Wrongly) — Multiplied \\(5\\) by \\(10\\,000\\), writing one zero too many after the \\(5\\).",
        "remediation": "\\(5 × 1000 = 5000\\)."
      }
    ]
  },
  {
    "itemId": "d3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Mass",
    "question": "A post office weighs four parcels. Which of these masses is the greatest?",
    "options": [
      {
        "text": "\\(98\\) grams",
        "correct": false,
        "feedback": "Chose \\(98\\) grams. Looked at the first digit, \\(9\\), and chose it because it matched the biggest first digit, without counting the digits. It has only two digits, so it is the smallest number of the four.",
        "misconceptionId": "G4-INCOMPLETE:d3-A"
      },
      {
        "text": "\\(890\\) grams",
        "correct": false,
        "feedback": "Chose \\(890\\) grams. Compared the tens digits only, and \\(9\\) tens is the biggest tens digit. The hundreds digits decide first, \\(9\\) hundreds is more than \\(8\\) hundreds.",
        "misconceptionId": "G4-INCOMPLETE:d3-B"
      },
      {
        "text": "\\(908\\) grams",
        "correct": true,
        "feedback": "Correct. Three-digit numbers are compared from the hundreds, and \\(9\\) hundreds is the most, so \\(908\\) is greater than \\(890\\), \\(809\\) and \\(98\\)."
      },
      {
        "text": "\\(809\\) grams",
        "correct": false,
        "feedback": "Chose \\(809\\) grams. Compared the ones digits only, and \\(9\\) ones is the biggest ones digit. The hundreds digits decide first, \\(9\\) hundreds is more than \\(8\\) hundreds.",
        "misconceptionId": "G4-INCOMPLETE:d3-D"
      }
    ],
    "backward": "Comparing whole numbers, from Chapter 1.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-INCOMPLETE:d3-A",
        "description": "Chose \\(98\\) grams",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Looked at the first digit, \\(9\\), and chose it because it matched the biggest first digit, without counting the digits.",
        "remediation": "It has only two digits, so it is the smallest number of the four."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:d3-B",
        "description": "Chose \\(890\\) grams",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Compared the tens digits only, and \\(9\\) tens is the biggest tens digit.",
        "remediation": "The hundreds digits decide first, \\(9\\) hundreds is more than \\(8\\) hundreds."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:d3-D",
        "description": "Chose \\(809\\) grams",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Compared the ones digits only, and \\(9\\) ones is the biggest ones digit.",
        "remediation": "The hundreds digits decide first, \\(9\\) hundreds is more than \\(8\\) hundreds."
      }
    ]
  },
  {
    "itemId": "d4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Reading, ordering and rounding measurements",
    "question": "The sports-day record sheet shows a shot put throw of \\(6.4\\) metres. What is the throw to the nearest whole metre?",
    "options": [
      {
        "text": "\\(6\\) metres",
        "correct": true,
        "feedback": "Correct. The tenths digit is \\(4\\), which is less than \\(5\\), so \\(6.4\\) rounds down to \\(6\\)."
      },
      {
        "text": "\\(7\\) metres",
        "correct": false,
        "feedback": "Chose \\(7\\) metres. Rounded up because there is a part after the point, without checking the tenths digit. The tenths digit \\(4\\) is less than \\(5\\), so \\(6.4\\) rounds down to \\(6\\).",
        "misconceptionId": "G4-ROUND:d4-B"
      },
      {
        "text": "\\(64\\) metres",
        "correct": false,
        "feedback": "Chose \\(64\\) metres. Dropped the decimal point and wrote \\(6.4\\) as \\(64\\), which is ten times too big. Rounding keeps the size close to \\(6.4\\), so the answer is \\(6\\).",
        "misconceptionId": "G4-WRONGOP:d4-C"
      },
      {
        "text": "\\(10\\) metres",
        "correct": false,
        "feedback": "Chose \\(10\\) metres. Rounded to the nearest ten instead of the nearest whole metre, because \\(6\\) is closer to \\(10\\) than to \\(0\\). The question asks for the whole metre, and \\(6.4\\) rounds to \\(6\\).",
        "misconceptionId": "G4-ROUND:d4-D"
      }
    ],
    "backward": "Rounding a decimal to the nearest whole number, from Chapter 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-ROUND:d4-B",
        "description": "Chose \\(7\\) metres",
        "rootCause": "Rounding or Significant Figures Error — Rounded up because there is a part after the point, without checking the tenths digit.",
        "remediation": "The tenths digit \\(4\\) is less than \\(5\\), so \\(6.4\\) rounds down to \\(6\\)."
      },
      {
        "misconceptionId": "G4-WRONGOP:d4-C",
        "description": "Chose \\(64\\) metres",
        "rootCause": "Wrong Operation Substituted — Dropped the decimal point and wrote \\(6.4\\) as \\(64\\), which is ten times too big.",
        "remediation": "Rounding keeps the size close to \\(6.4\\), so the answer is \\(6\\)."
      },
      {
        "misconceptionId": "G4-ROUND:d4-D",
        "description": "Chose \\(10\\) metres",
        "rootCause": "Rounding or Significant Figures Error — Rounded to the nearest ten instead of the nearest whole metre, because \\(6\\) is closer to \\(10\\) than to \\(0\\).",
        "remediation": "The question asks for the whole metre, and \\(6.4\\) rounds to \\(6\\)."
      }
    ]
  },
  {
    "itemId": "d5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Capacity",
    "question": "A milk booth measures milk in the jug shown. Each step is \\(100\\) millilitres. How much milk is in the jug?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 190 282\" width=\"190\" height=\"282\" role=\"img\" aria-label=\"A measuring jug; its scale runs from 0 to 1000 millilitres in 10 equal steps, each step being 100 millilitres, with a number printed at every 5 steps, and the liquid in it is to be read from the jug\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A measuring jug; its scale runs from 0 to 1000 millilitres in 10 equal steps, each step being 100 millilitres, with a number printed at every 5 steps, and the liquid in it is to be read from the jug</title>\n<defs>\n<pattern id=\"h1\" patternUnits=\"userSpaceOnUse\" width=\"8\" height=\"8\"><line x1=\"0\" y1=\"8\" x2=\"8\" y2=\"0\" stroke=\"#111314\" stroke-width=\"1.4\"/></pattern>\n</defs>\n<rect width=\"190\" height=\"282\" rx=\"10\" fill=\"#ffffff\"/>\n<g class=\"fig fig-jug\" data-fig=\"-\">\n<rect class=\"vessel\" x=\"30.00\" y=\"14.00\" width=\"80.00\" height=\"234.00\" fill=\"#ffffff\"/>\n<rect class=\"liquid\" x=\"30.00\" y=\"116.00\" width=\"80.00\" height=\"132.00\" fill=\"#c55347\"/>\n<line class=\"surface\" x1=\"30.00\" y1=\"116.00\" x2=\"110.00\" y2=\"116.00\" stroke=\"#111314\" stroke-width=\"2.5\"/>\n<path class=\"handle\" d=\"M 30.00 36.00 C 6.00 36.00 6.00 84.00 30.00 84.00\" fill=\"none\" stroke=\"#111314\" stroke-width=\"3\"/>\n<rect class=\"frame\" x=\"30.00\" y=\"14.00\" width=\"80.00\" height=\"234.00\" fill=\"none\" stroke=\"#111314\" stroke-width=\"3\"/>\n<line class=\"tick t-num\" x1=\"88.00\" y1=\"248.00\" x2=\"110.00\" y2=\"248.00\" stroke=\"#111314\" stroke-width=\"2.2\"/>\n<line class=\"tick t-min\" x1=\"101.00\" y1=\"226.00\" x2=\"110.00\" y2=\"226.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-min\" x1=\"101.00\" y1=\"204.00\" x2=\"110.00\" y2=\"204.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-min\" x1=\"101.00\" y1=\"182.00\" x2=\"110.00\" y2=\"182.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-min\" x1=\"101.00\" y1=\"160.00\" x2=\"110.00\" y2=\"160.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-num\" x1=\"88.00\" y1=\"138.00\" x2=\"110.00\" y2=\"138.00\" stroke=\"#111314\" stroke-width=\"2.2\"/>\n<line class=\"tick t-min\" x1=\"101.00\" y1=\"116.00\" x2=\"110.00\" y2=\"116.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-min\" x1=\"101.00\" y1=\"94.00\" x2=\"110.00\" y2=\"94.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-min\" x1=\"101.00\" y1=\"72.00\" x2=\"110.00\" y2=\"72.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-min\" x1=\"101.00\" y1=\"50.00\" x2=\"110.00\" y2=\"50.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-num\" x1=\"88.00\" y1=\"28.00\" x2=\"110.00\" y2=\"28.00\" stroke=\"#111314\" stroke-width=\"2.2\"/>\n<text class=\"numeral\" x=\"119.00\" y=\"252.90\" text-anchor=\"start\" font-size=\"14\" font-weight=\"700\" fill=\"#111314\">0</text>\n<text class=\"numeral\" x=\"119.00\" y=\"142.90\" text-anchor=\"start\" font-size=\"14\" font-weight=\"700\" fill=\"#111314\">500</text>\n<text class=\"numeral\" x=\"119.00\" y=\"32.90\" text-anchor=\"start\" font-size=\"14\" font-weight=\"700\" fill=\"#111314\">1000</text>\n<text class=\"unit\" x=\"70.00\" y=\"274.00\" text-anchor=\"middle\" font-size=\"14\" fill=\"#111314\">millilitres</text>\n</g>\n</svg></div>",
    "options": [
      {
        "text": "\\(700\\) millilitres",
        "correct": false,
        "feedback": "Chose \\(700\\) millilitres. Counted the marks from \\(0\\) up to the milk level, which is \\(7\\) marks counting the \\(0\\), instead of the \\(6\\) steps; \\(7 × 100 = 700\\), but the level is \\(6\\) steps up.",
        "misconceptionId": "G4-INSTRUMENT:d5-A"
      },
      {
        "text": "\\(400\\) millilitres",
        "correct": false,
        "feedback": "Chose \\(400\\) millilitres. Counted the steps down from the top mark and gave that count as the amount: the level is \\(4\\) steps below the top, \\(4 × 100 = 400\\), but milk is counted up from \\(0\\), so \\(6 × 100 = 600\\).",
        "misconceptionId": "G4-INSTRUMENT:d5-B"
      },
      {
        "text": "\\(500\\) millilitres",
        "correct": false,
        "feedback": "Chose \\(500\\) millilitres. Read the last printed number below the milk level, \\(500\\), and did not count the step above it. The level is \\(6\\) steps up, so \\(6 × 100 = 600\\).",
        "misconceptionId": "G4-INSTRUMENT:d5-C"
      },
      {
        "text": "\\(600\\) millilitres",
        "correct": true,
        "feedback": "Correct. The milk is \\(6\\) steps above \\(0\\) and each step is \\(100\\) ml, so \\(6 × 100 = 600\\) ml."
      }
    ],
    "backward": "Reading a simple scale, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-INSTRUMENT:d5-A",
        "description": "Chose \\(700\\) millilitres",
        "rootCause": "Ruler, Jug or Dial Misread (Step Value in Units) — Counted the marks from \\(0\\) up to the milk level, which is \\(7\\) marks counting the \\(0\\), instead of the \\(6\\) steps; \\(7 × 100 = 700\\), but the level is \\(6\\) steps up.",
        "remediation": "Find what one step between marks is worth, then count the steps from a printed number up to the end, the needle or the surface."
      },
      {
        "misconceptionId": "G4-INSTRUMENT:d5-B",
        "description": "Chose \\(400\\) millilitres",
        "rootCause": "Ruler, Jug or Dial Misread (Step Value in Units) — Counted the steps down from the top mark and gave that count as the amount: the level is \\(4\\) steps below the top, \\(4 × 100 = 400\\), but milk is counted up from \\(0\\), so \\(6 × 100 = 600\\).",
        "remediation": "Find what one step between marks is worth, then count the steps from a printed number up to the end, the needle or the surface."
      },
      {
        "misconceptionId": "G4-INSTRUMENT:d5-C",
        "description": "Chose \\(500\\) millilitres",
        "rootCause": "Ruler, Jug or Dial Misread (Step Value in Units) — Read the last printed number below the milk level, \\(500\\), and did not count the step above it.",
        "remediation": "The level is \\(6\\) steps up, so \\(6 × 100 = 600\\)."
      }
    ]
  },
  {
    "itemId": "d6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Measure problems",
    "question": "At an airport luggage check, the airline charges ₹ \\(5\\) for each kilogram of extra luggage. Ravi has \\(9\\) kilograms of extra luggage. How much does he pay?",
    "options": [
      {
        "text": "₹ \\(14\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(14\\). Added \\(5\\) and \\(9\\) instead of multiplying, but every kilogram costs ₹ \\(5\\), so \\(9 × 5 = 45\\).",
        "misconceptionId": "G4-OPSWAP:d6-A"
      },
      {
        "text": "₹ \\(45\\)",
        "correct": true,
        "feedback": "Correct. Nine kilograms at ₹ \\(5\\) each: \\(9 × 5 = 45\\)."
      },
      {
        "text": "₹ \\(81\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(81\\). Multiplied \\(9\\) by \\(9\\), the kilograms by themselves, but each kilogram costs ₹ \\(5\\), so \\(9 × 5 = 45\\).",
        "misconceptionId": "G4-OTHER:d6-C"
      },
      {
        "text": "₹ \\(40\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(40\\). Counted on in fives only \\(8\\) times, one kilogram short, but there are \\(9\\) kilograms, so \\(9 × 5 = 45\\).",
        "misconceptionId": "G4-INCOMPLETE:d6-D"
      }
    ],
    "backward": "Multiplying by a single digit, from Chapter 3.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-OPSWAP:d6-A",
        "description": "Chose ₹ \\(14\\)",
        "rootCause": "Wrong Operation Substituted — Added \\(5\\) and \\(9\\) instead of multiplying, but every kilogram costs ₹ \\(5\\), so \\(9 × 5 = 45\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G4-OTHER:d6-C",
        "description": "Chose ₹ \\(81\\)",
        "rootCause": "Not Yet Grouped (Grade 4) — Multiplied \\(9\\) by \\(9\\), the kilograms by themselves, but each kilogram costs ₹ \\(5\\), so \\(9 × 5 = 45\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:d6-D",
        "description": "Chose ₹ \\(40\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Counted on in fives only \\(8\\) times, one kilogram short, but there are \\(9\\) kilograms, so \\(9 × 5 = 45\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "d7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Length",
    "question": "Meera wants to write down how tall her small potted bean plant is. The plant is about as tall as a school ruler. Which unit is the sensible one to use?",
    "options": [
      {
        "text": "centimetres",
        "correct": true,
        "feedback": "Correct. A ruler is measured in centimetres, so a plant as tall as a ruler is a few tens of centimetres."
      },
      {
        "text": "millimetres",
        "correct": false,
        "feedback": "Chose millimetres. Picked the smallest unit, which turns a plant as tall as a ruler into a long count of tiny steps. Centimetres give a short, handy number.",
        "misconceptionId": "G4-UNITCHOICE:d7-B"
      },
      {
        "text": "metres",
        "correct": false,
        "feedback": "Chose metres. Picked the unit for a room, but a plant as tall as a ruler is much shorter than one metre, so the number would be a fraction. Centimetres fit.",
        "misconceptionId": "G4-UNITCHOICE:d7-C"
      },
      {
        "text": "kilometres",
        "correct": false,
        "feedback": "Chose kilometres. Picked the unit for roads, which is thousands of times too big for a potted plant. Centimetres fit.",
        "misconceptionId": "G4-UNITCHOICE:d7-D"
      }
    ],
    "backward": "Measuring in centimetres, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-UNITCHOICE:d7-B",
        "description": "Chose millimetres",
        "rootCause": "Unsuitable Unit Chosen for the Size Measured — Picked the smallest unit, which turns a plant as tall as a ruler into a long count of tiny steps.",
        "remediation": "Centimetres give a short, handy number."
      },
      {
        "misconceptionId": "G4-UNITCHOICE:d7-C",
        "description": "Chose metres",
        "rootCause": "Unsuitable Unit Chosen for the Size Measured — Picked the unit for a room, but a plant as tall as a ruler is much shorter than one metre, so the number would be a fraction.",
        "remediation": "Centimetres fit."
      },
      {
        "misconceptionId": "G4-UNITCHOICE:d7-D",
        "description": "Chose kilometres",
        "rootCause": "Unsuitable Unit Chosen for the Size Measured — Picked the unit for roads, which is thousands of times too big for a potted plant.",
        "remediation": "Centimetres fit."
      }
    ]
  },
  {
    "itemId": "d8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Converting between units",
    "question": "A florist cuts a ribbon that is \\(27\\) centimetres long. How many millimetres long is the ribbon?",
    "options": [
      {
        "text": "\\(2.7\\) millimetres",
        "correct": false,
        "feedback": "Chose \\(2.7\\) millimetres. Divided \\(27\\) by \\(10\\) instead of multiplying, so the number got smaller. A millimetre is a smaller unit, so more are needed: \\(27 × 10 = 270\\).",
        "misconceptionId": "G4-UNITCONV:d8-A"
      },
      {
        "text": "\\(2700\\) millimetres",
        "correct": false,
        "feedback": "Chose \\(2700\\) millimetres. Multiplied \\(27\\) by \\(100\\) instead of by \\(10\\), which gives one zero too many. \\(27 × 10 = 270\\).",
        "misconceptionId": "G4-UNITCONV:d8-B"
      },
      {
        "text": "\\(270\\) millimetres",
        "correct": true,
        "feedback": "Correct. \\(1\\) centimetre is \\(10\\) millimetres, so \\(27 × 10 = 270\\)."
      },
      {
        "text": "\\(207\\) millimetres",
        "correct": false,
        "feedback": "Chose \\(207\\) millimetres. Put the \\(0\\) between the \\(2\\) and the \\(7\\) instead of after them. Multiplying by \\(10\\) puts the \\(0\\) at the end: \\(27 × 10 = 270\\).",
        "misconceptionId": "G4-WRONGOP:d8-D"
      }
    ],
    "backward": "Multiplying and dividing by \\(10\\) and \\(100\\), from Chapter 1.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-UNITCONV:d8-A",
        "description": "Chose \\(2.7\\) millimetres",
        "rootCause": "Unit Conversion Error (Multiplied by 10, 100 or 1000 Wrongly) — Divided \\(27\\) by \\(10\\) instead of multiplying, so the number got smaller.",
        "remediation": "A millimetre is a smaller unit, so more are needed: \\(27 × 10 = 270\\)."
      },
      {
        "misconceptionId": "G4-UNITCONV:d8-B",
        "description": "Chose \\(2700\\) millimetres",
        "rootCause": "Unit Conversion Error (Multiplied by 10, 100 or 1000 Wrongly) — Multiplied \\(27\\) by \\(100\\) instead of by \\(10\\), which gives one zero too many.",
        "remediation": "\\(27 × 10 = 270\\)."
      },
      {
        "misconceptionId": "G4-WRONGOP:d8-D",
        "description": "Chose \\(207\\) millimetres",
        "rootCause": "Wrong Operation Substituted — Put the \\(0\\) between the \\(2\\) and the \\(7\\) instead of after them.",
        "remediation": "Multiplying by \\(10\\) puts the \\(0\\) at the end: \\(27 × 10 = 270\\)."
      }
    ]
  },
  {
    "itemId": "d9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Mass",
    "question": "A kirana shop's spring balance is the dial shown, with a sack of rice hung on it. Each step is \\(0.5\\) kilograms. What mass does the balance show?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 256 280\" width=\"256\" height=\"280\" role=\"img\" aria-label=\"A round weighing dial with one needle; its scale is one full turn of 5 kilograms in 10 equal steps, counted clockwise from the 0 at the top, each step being 0.5 kilograms, with a number printed at every 2 steps, and the needle is to be read from the dial\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A round weighing dial with one needle; its scale is one full turn of 5 kilograms in 10 equal steps, counted clockwise from the 0 at the top, each step being 0.5 kilograms, with a number printed at every 2 steps, and the needle is to be read from the dial</title>\n<defs>\n<pattern id=\"h1\" patternUnits=\"userSpaceOnUse\" width=\"8\" height=\"8\"><line x1=\"0\" y1=\"8\" x2=\"8\" y2=\"0\" stroke=\"#111314\" stroke-width=\"1.4\"/></pattern>\n</defs>\n<rect width=\"256\" height=\"280\" rx=\"10\" fill=\"#ffffff\"/>\n<g class=\"fig fig-dial\" data-fig=\"-\">\n<circle class=\"face\" cx=\"128.00\" cy=\"128.00\" r=\"122\" fill=\"#ffffff\" stroke=\"#111314\" stroke-width=\"3\"/>\n<line class=\"tick t-num\" x1=\"128.00\" y1=\"62.00\" x2=\"128.00\" y2=\"40.00\" stroke=\"#111314\" stroke-width=\"2.2\"/>\n<line class=\"tick t-min\" x1=\"173.85\" y1=\"64.90\" x2=\"179.73\" y2=\"56.81\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-num\" x1=\"190.77\" y1=\"107.60\" x2=\"211.69\" y2=\"100.81\" stroke=\"#111314\" stroke-width=\"2.2\"/>\n<line class=\"tick t-min\" x1=\"202.18\" y1=\"152.10\" x2=\"211.69\" y2=\"155.19\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-num\" x1=\"166.79\" y1=\"181.40\" x2=\"179.73\" y2=\"199.19\" stroke=\"#111314\" stroke-width=\"2.2\"/>\n<line class=\"tick t-min\" x1=\"128.00\" y1=\"206.00\" x2=\"128.00\" y2=\"216.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-num\" x1=\"89.21\" y1=\"181.40\" x2=\"76.27\" y2=\"199.19\" stroke=\"#111314\" stroke-width=\"2.2\"/>\n<line class=\"tick t-min\" x1=\"53.82\" y1=\"152.10\" x2=\"44.31\" y2=\"155.19\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-num\" x1=\"65.23\" y1=\"107.60\" x2=\"44.31\" y2=\"100.81\" stroke=\"#111314\" stroke-width=\"2.2\"/>\n<line class=\"tick t-min\" x1=\"82.15\" y1=\"64.90\" x2=\"76.27\" y2=\"56.81\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<text class=\"numeral\" x=\"128.00\" y=\"28.90\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"#111314\">0</text>\n<text class=\"numeral\" x=\"226.91\" y=\"100.76\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"#111314\">1</text>\n<text class=\"numeral\" x=\"189.13\" y=\"217.04\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"#111314\">2</text>\n<text class=\"numeral\" x=\"66.87\" y=\"217.04\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"#111314\">3</text>\n<text class=\"numeral\" x=\"29.09\" y=\"100.76\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"#111314\">4</text>\n<line class=\"needle-edge\" x1=\"128.00\" y1=\"110.00\" x2=\"128.00\" y2=\"212.00\" stroke=\"#111314\" stroke-width=\"8\" stroke-linecap=\"round\"/>\n<line class=\"needle\" x1=\"128.00\" y1=\"110.00\" x2=\"128.00\" y2=\"212.00\" stroke=\"#66629c\" stroke-width=\"4\" stroke-linecap=\"round\"/>\n<circle class=\"hub\" cx=\"128.00\" cy=\"128.00\" r=\"7\" fill=\"#111314\"/>\n<text class=\"unit\" x=\"128.00\" y=\"274.00\" text-anchor=\"middle\" font-size=\"15\" fill=\"#111314\">kilograms</text>\n</g>\n</svg></div>",
    "options": [
      {
        "text": "\\(2\\) kilograms",
        "correct": false,
        "feedback": "Chose \\(2\\) kilograms. Read the printed number just before the needle, but the needle has gone past it. The needle is \\(5\\) steps up, and \\(5 × 0.5 = 2.5\\) kg.",
        "misconceptionId": "G4-INSTRUMENT:d9-A"
      },
      {
        "text": "\\(3\\) kilograms",
        "correct": false,
        "feedback": "Chose \\(3\\) kilograms. Read the printed number just after the needle, but the needle has not reached it. The needle is \\(5\\) steps up, and \\(5 × 0.5 = 2.5\\) kg.",
        "misconceptionId": "G4-INSTRUMENT:d9-B"
      },
      {
        "text": "\\(2.5\\) kilograms",
        "correct": true,
        "feedback": "Correct. Each step is \\(0.5\\) kg and the needle is \\(5\\) steps clockwise from the \\(0\\), so \\(5 × 0.5 = 2.5\\) kilograms."
      },
      {
        "text": "\\(4.5\\) kilograms",
        "correct": false,
        "feedback": "Chose \\(4.5\\) kilograms. Took the step size away from the number of steps, \\(5 − 0.5 = 4.5\\), instead of multiplying them. \\(5 × 0.5 = 2.5\\) kg.",
        "misconceptionId": "G4-INSTRUMENT:d9-D"
      }
    ],
    "backward": "Reading a simple scale, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-INSTRUMENT:d9-A",
        "description": "Chose \\(2\\) kilograms",
        "rootCause": "Ruler, Jug or Dial Misread (Step Value in Units) — Read the printed number just before the needle, but the needle has gone past it.",
        "remediation": "The needle is \\(5\\) steps up, and \\(5 × 0.5 = 2.5\\) kg."
      },
      {
        "misconceptionId": "G4-INSTRUMENT:d9-B",
        "description": "Chose \\(3\\) kilograms",
        "rootCause": "Ruler, Jug or Dial Misread (Step Value in Units) — Read the printed number just after the needle, but the needle has not reached it.",
        "remediation": "The needle is \\(5\\) steps up, and \\(5 × 0.5 = 2.5\\) kg."
      },
      {
        "misconceptionId": "G4-INSTRUMENT:d9-D",
        "description": "Chose \\(4.5\\) kilograms",
        "rootCause": "Ruler, Jug or Dial Misread (Step Value in Units) — Took the step size away from the number of steps, \\(5 − 0.5 = 4.5\\), instead of multiplying them.",
        "remediation": "\\(5 × 0.5 = 2.5\\) kg."
      }
    ]
  },
  {
    "itemId": "d10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Reading, ordering and rounding measurements",
    "question": "A kitchen weighing machine shows a bag of atta at \\(4.6\\) kilograms. What is its mass to the nearest whole kilogram?",
    "options": [
      {
        "text": "\\(4\\) kilograms",
        "correct": false,
        "feedback": "Chose \\(4\\) kilograms. Cut off the part after the point without looking at the tenths digit, so the \\(0.6\\) was thrown away. The digit \\(6\\) is \\(5\\) or more, so \\(4.6\\) rounds up to \\(5\\).",
        "misconceptionId": "G4-INCOMPLETE:d10-A"
      },
      {
        "text": "\\(6\\) kilograms",
        "correct": false,
        "feedback": "Chose \\(6\\) kilograms. Took the digit after the point, \\(6\\), as the whole number of kilograms. The whole number is the digit before the point, \\(4\\), and the \\(6\\) only decides to round up to \\(5\\).",
        "misconceptionId": "G4-ROUND:d10-B"
      },
      {
        "text": "\\(46\\) kilograms",
        "correct": false,
        "feedback": "Chose \\(46\\) kilograms. Dropped the decimal point and wrote \\(4.6\\) as \\(46\\), which is ten times too big. Rounding keeps the size near \\(4.6\\), so the answer is \\(5\\).",
        "misconceptionId": "G4-WRONGOP:d10-C"
      },
      {
        "text": "\\(5\\) kilograms",
        "correct": true,
        "feedback": "Correct. The tenths digit is \\(6\\), which is \\(5\\) or more, so \\(4.6\\) rounds up to \\(5\\)."
      }
    ],
    "backward": "Rounding a decimal to the nearest whole number, from Chapter 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-INCOMPLETE:d10-A",
        "description": "Chose \\(4\\) kilograms",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Cut off the part after the point without looking at the tenths digit, so the \\(0.6\\) was thrown away.",
        "remediation": "The digit \\(6\\) is \\(5\\) or more, so \\(4.6\\) rounds up to \\(5\\)."
      },
      {
        "misconceptionId": "G4-ROUND:d10-B",
        "description": "Chose \\(6\\) kilograms",
        "rootCause": "Rounding or Significant Figures Error — Took the digit after the point, \\(6\\), as the whole number of kilograms.",
        "remediation": "The whole number is the digit before the point, \\(4\\), and the \\(6\\) only decides to round up to \\(5\\)."
      },
      {
        "misconceptionId": "G4-WRONGOP:d10-C",
        "description": "Chose \\(46\\) kilograms",
        "rootCause": "Wrong Operation Substituted — Dropped the decimal point and wrote \\(4.6\\) as \\(46\\), which is ten times too big.",
        "remediation": "Rounding keeps the size near \\(4.6\\), so the answer is \\(5\\)."
      }
    ]
  },
  {
    "itemId": "d11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Capacity",
    "question": "Four steel pots at a milk booth hold: red \\(280\\) millilitres; blue \\(350\\) millilitres; green \\(305\\) millilitres; yellow \\(290\\) millilitres. Which pot holds the most?",
    "options": [
      {
        "text": "The green pot",
        "correct": false,
        "feedback": "Chose the green pot. Compared the hundreds, found a tie at \\(3\\) for \\(350\\) and \\(305\\), then compared the ones digits, \\(0\\) against \\(5\\), and skipped the tens; \\(350\\) has \\(5\\) tens against \\(0\\) tens in \\(305\\).",
        "misconceptionId": "G4-COMPARE:d11-A"
      },
      {
        "text": "The blue pot",
        "correct": true,
        "feedback": "Correct. Hundreds first: \\(350\\) and \\(305\\) have \\(3\\) hundreds, the others \\(2\\). Then tens: \\(5\\) against \\(0\\), so \\(350\\) is the greatest."
      },
      {
        "text": "The red pot",
        "correct": false,
        "feedback": "Chose the red pot. Picked the pot with the least milk, \\(280\\), because the question was read as which holds the least.",
        "misconceptionId": "G4-COMPARE:d11-C"
      },
      {
        "text": "The yellow pot",
        "correct": false,
        "feedback": "Chose the yellow pot. Compared only the tens digits, where \\(9\\) is the largest, and ignored the hundreds; \\(290\\) has \\(2\\) hundreds but \\(350\\) has \\(3\\).",
        "misconceptionId": "G4-INCOMPLETE:d11-D"
      }
    ],
    "backward": "Comparing whole numbers, from Chapter 1.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-COMPARE:d11-A",
        "description": "Chose The green pot",
        "rootCause": "Values Not Actually Compared — Compared the hundreds, found a tie at \\(3\\) for \\(350\\) and \\(305\\), then compared the ones digits, \\(0\\) against \\(5\\), and skipped the tens; \\(350\\) has \\(5\\) tens against \\(0\\) tens in \\(305\\).",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
      },
      {
        "misconceptionId": "G4-COMPARE:d11-C",
        "description": "Chose The red pot",
        "rootCause": "Values Not Actually Compared — Picked the pot with the least milk, \\(280\\), because the question was read as which holds the least.",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:d11-D",
        "description": "Chose The yellow pot",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Compared only the tens digits, where \\(9\\) is the largest, and ignored the hundreds; \\(290\\) has \\(2\\) hundreds but \\(350\\) has \\(3\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "d12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Measure problems",
    "question": "At an airport luggage check, the airline charges ₹ \\(35\\) for each kilogram over the limit. Kabir's suitcase is \\(6\\) kilograms over the limit. How much extra must he pay?",
    "options": [
      {
        "text": "₹ \\(210\\)",
        "correct": true,
        "feedback": "Correct. Six kilograms at ₹ \\(35\\) each: \\(6 × 35 = 6 × 30 + 6 × 5 = 180 + 30 = 210\\)."
      },
      {
        "text": "₹ \\(29\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(29\\). Took away \\(6\\) from \\(35\\) instead of multiplying, but each of the \\(6\\) kilograms costs ₹ \\(35\\), so \\(6 × 35 = 210\\).",
        "misconceptionId": "G4-OPSWAP:d12-B"
      },
      {
        "text": "₹ \\(41\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(41\\). Added \\(35\\) and \\(6\\) instead of multiplying, but each of the \\(6\\) kilograms costs ₹ \\(35\\), so \\(6 × 35 = 210\\).",
        "misconceptionId": "G4-OPSWAP:d12-C"
      },
      {
        "text": "₹ \\(180\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(180\\). Multiplied \\(6\\) by only the \\(30\\) in \\(35\\) and left out the \\(5\\) ones, so \\(6 × 30 = 180\\); the \\(6 × 5 = 30\\) must be added to give \\(210\\).",
        "misconceptionId": "G4-INCOMPLETE:d12-D"
      }
    ],
    "backward": "Multiplying by a single digit, from Chapter 3.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-OPSWAP:d12-B",
        "description": "Chose ₹ \\(29\\)",
        "rootCause": "Wrong Operation Substituted — Took away \\(6\\) from \\(35\\) instead of multiplying, but each of the \\(6\\) kilograms costs ₹ \\(35\\), so \\(6 × 35 = 210\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G4-OPSWAP:d12-C",
        "description": "Chose ₹ \\(41\\)",
        "rootCause": "Wrong Operation Substituted — Added \\(35\\) and \\(6\\) instead of multiplying, but each of the \\(6\\) kilograms costs ₹ \\(35\\), so \\(6 × 35 = 210\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:d12-D",
        "description": "Chose ₹ \\(180\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Multiplied \\(6\\) by only the \\(30\\) in \\(35\\) and left out the \\(5\\) ones, so \\(6 × 30 = 180\\); the \\(6 × 5 = 30\\) must be added to give \\(210\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "d13",
    "order": 13,
    "cluster": "C1",
    "clusterName": "Length",
    "question": "A florist lays a ribbon along the tape shown, with its left end at the \\(0\\) mark. Each step is \\(5\\) centimetres. How long is the ribbon?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 600 134\" width=\"600\" height=\"134\" role=\"img\" aria-label=\"A horizontal ruler; its scale runs from 0 to 150 centimetres in 30 equal steps, each step being 5 centimetres, with a number printed at every 2 steps, and a strip lies along it, with its left end at the 0 mark and its right end to be read from the ruler\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A horizontal ruler; its scale runs from 0 to 150 centimetres in 30 equal steps, each step being 5 centimetres, with a number printed at every 2 steps, and a strip lies along it, with its left end at the 0 mark and its right end to be read from the ruler</title>\n<defs>\n<pattern id=\"h1\" patternUnits=\"userSpaceOnUse\" width=\"8\" height=\"8\"><line x1=\"0\" y1=\"8\" x2=\"8\" y2=\"0\" stroke=\"#111314\" stroke-width=\"1.4\"/></pattern>\n</defs>\n<rect width=\"600\" height=\"134\" rx=\"10\" fill=\"#ffffff\"/>\n<g class=\"fig fig-ruler\" data-fig=\"-\">\n<rect class=\"body\" x=\"16.00\" y=\"62.00\" width=\"568.00\" height=\"62.00\" fill=\"#ffffff\" stroke=\"#111314\" stroke-width=\"2\"/>\n<rect class=\"obj\" x=\"30.00\" y=\"28.00\" width=\"306.00\" height=\"34.00\" fill=\"#fdc57e\" stroke=\"#111314\" stroke-width=\"2\"/>\n<rect class=\"hatch\" x=\"30.00\" y=\"28.00\" width=\"306.00\" height=\"34.00\" fill=\"url(#h1)\"/>\n<line class=\"tick t-num\" x1=\"30.00\" y1=\"62.00\" x2=\"30.00\" y2=\"88.00\" stroke=\"#111314\" stroke-width=\"2.2\"/>\n<line class=\"tick t-min\" x1=\"48.00\" y1=\"62.00\" x2=\"48.00\" y2=\"74.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-num\" x1=\"66.00\" y1=\"62.00\" x2=\"66.00\" y2=\"88.00\" stroke=\"#111314\" stroke-width=\"2.2\"/>\n<line class=\"tick t-min\" x1=\"84.00\" y1=\"62.00\" x2=\"84.00\" y2=\"74.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-num\" x1=\"102.00\" y1=\"62.00\" x2=\"102.00\" y2=\"88.00\" stroke=\"#111314\" stroke-width=\"2.2\"/>\n<line class=\"tick t-min\" x1=\"120.00\" y1=\"62.00\" x2=\"120.00\" y2=\"74.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-num\" x1=\"138.00\" y1=\"62.00\" x2=\"138.00\" y2=\"88.00\" stroke=\"#111314\" stroke-width=\"2.2\"/>\n<line class=\"tick t-min\" x1=\"156.00\" y1=\"62.00\" x2=\"156.00\" y2=\"74.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-num\" x1=\"174.00\" y1=\"62.00\" x2=\"174.00\" y2=\"88.00\" stroke=\"#111314\" stroke-width=\"2.2\"/>\n<line class=\"tick t-min\" x1=\"192.00\" y1=\"62.00\" x2=\"192.00\" y2=\"74.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-num\" x1=\"210.00\" y1=\"62.00\" x2=\"210.00\" y2=\"88.00\" stroke=\"#111314\" stroke-width=\"2.2\"/>\n<line class=\"tick t-min\" x1=\"228.00\" y1=\"62.00\" x2=\"228.00\" y2=\"74.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-num\" x1=\"246.00\" y1=\"62.00\" x2=\"246.00\" y2=\"88.00\" stroke=\"#111314\" stroke-width=\"2.2\"/>\n<line class=\"tick t-min\" x1=\"264.00\" y1=\"62.00\" x2=\"264.00\" y2=\"74.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-num\" x1=\"282.00\" y1=\"62.00\" x2=\"282.00\" y2=\"88.00\" stroke=\"#111314\" stroke-width=\"2.2\"/>\n<line class=\"tick t-min\" x1=\"300.00\" y1=\"62.00\" x2=\"300.00\" y2=\"74.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-num\" x1=\"318.00\" y1=\"62.00\" x2=\"318.00\" y2=\"88.00\" stroke=\"#111314\" stroke-width=\"2.2\"/>\n<line class=\"tick t-min\" x1=\"336.00\" y1=\"62.00\" x2=\"336.00\" y2=\"74.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-num\" x1=\"354.00\" y1=\"62.00\" x2=\"354.00\" y2=\"88.00\" stroke=\"#111314\" stroke-width=\"2.2\"/>\n<line class=\"tick t-min\" x1=\"372.00\" y1=\"62.00\" x2=\"372.00\" y2=\"74.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-num\" x1=\"390.00\" y1=\"62.00\" x2=\"390.00\" y2=\"88.00\" stroke=\"#111314\" stroke-width=\"2.2\"/>\n<line class=\"tick t-min\" x1=\"408.00\" y1=\"62.00\" x2=\"408.00\" y2=\"74.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-num\" x1=\"426.00\" y1=\"62.00\" x2=\"426.00\" y2=\"88.00\" stroke=\"#111314\" stroke-width=\"2.2\"/>\n<line class=\"tick t-min\" x1=\"444.00\" y1=\"62.00\" x2=\"444.00\" y2=\"74.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-num\" x1=\"462.00\" y1=\"62.00\" x2=\"462.00\" y2=\"88.00\" stroke=\"#111314\" stroke-width=\"2.2\"/>\n<line class=\"tick t-min\" x1=\"480.00\" y1=\"62.00\" x2=\"480.00\" y2=\"74.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-num\" x1=\"498.00\" y1=\"62.00\" x2=\"498.00\" y2=\"88.00\" stroke=\"#111314\" stroke-width=\"2.2\"/>\n<line class=\"tick t-min\" x1=\"516.00\" y1=\"62.00\" x2=\"516.00\" y2=\"74.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-num\" x1=\"534.00\" y1=\"62.00\" x2=\"534.00\" y2=\"88.00\" stroke=\"#111314\" stroke-width=\"2.2\"/>\n<line class=\"tick t-min\" x1=\"552.00\" y1=\"62.00\" x2=\"552.00\" y2=\"74.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-num\" x1=\"570.00\" y1=\"62.00\" x2=\"570.00\" y2=\"88.00\" stroke=\"#111314\" stroke-width=\"2.2\"/>\n<text class=\"numeral\" x=\"30.00\" y=\"104.00\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" fill=\"#111314\">0</text>\n<text class=\"numeral\" x=\"66.00\" y=\"104.00\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" fill=\"#111314\">10</text>\n<text class=\"numeral\" x=\"102.00\" y=\"104.00\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" fill=\"#111314\">20</text>\n<text class=\"numeral\" x=\"138.00\" y=\"104.00\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" fill=\"#111314\">30</text>\n<text class=\"numeral\" x=\"174.00\" y=\"104.00\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" fill=\"#111314\">40</text>\n<text class=\"numeral\" x=\"210.00\" y=\"104.00\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" fill=\"#111314\">50</text>\n<text class=\"numeral\" x=\"246.00\" y=\"104.00\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" fill=\"#111314\">60</text>\n<text class=\"numeral\" x=\"282.00\" y=\"104.00\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" fill=\"#111314\">70</text>\n<text class=\"numeral\" x=\"318.00\" y=\"104.00\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" fill=\"#111314\">80</text>\n<text class=\"numeral\" x=\"354.00\" y=\"104.00\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" fill=\"#111314\">90</text>\n<text class=\"numeral\" x=\"390.00\" y=\"104.00\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" fill=\"#111314\">100</text>\n<text class=\"numeral\" x=\"426.00\" y=\"104.00\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" fill=\"#111314\">110</text>\n<text class=\"numeral\" x=\"462.00\" y=\"104.00\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" fill=\"#111314\">120</text>\n<text class=\"numeral\" x=\"498.00\" y=\"104.00\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" fill=\"#111314\">130</text>\n<text class=\"numeral\" x=\"534.00\" y=\"104.00\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" fill=\"#111314\">140</text>\n<text class=\"numeral\" x=\"570.00\" y=\"104.00\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" fill=\"#111314\">150</text>\n<text class=\"unit\" x=\"580.00\" y=\"120.00\" text-anchor=\"end\" font-size=\"13\" fill=\"#111314\">centimetres</text>\n</g>\n</svg></div>",
    "options": [
      {
        "text": "\\(17\\) centimetres",
        "correct": false,
        "feedback": "Chose \\(17\\) centimetres. Counted the \\(17\\) steps and took each step as \\(1\\) centimetre, but each step is \\(5\\) centimetres. \\(17 × 5 = 85\\) cm.",
        "misconceptionId": "G4-COUNT:d13-A"
      },
      {
        "text": "\\(22\\) centimetres",
        "correct": false,
        "feedback": "Chose \\(22\\) centimetres. Added the step size to the number of steps instead of multiplying. \\(17 + 5 = 22\\), but \\(17\\) steps of \\(5\\) give \\(17 × 5 = 85\\) cm.",
        "misconceptionId": "G4-INSTRUMENT:d13-B"
      },
      {
        "text": "\\(90\\) centimetres",
        "correct": false,
        "feedback": "Chose \\(90\\) centimetres. Counted \\(18\\) marks from \\(0\\) up to the right end and multiplied by \\(5\\), but the end is \\(17\\) steps up. \\(18 × 5 = 90\\), while \\(17 × 5 = 85\\) cm.",
        "misconceptionId": "G4-INSTRUMENT:d13-C"
      },
      {
        "text": "\\(85\\) centimetres",
        "correct": true,
        "feedback": "Correct. The right end of the ribbon is \\(17\\) steps above \\(0\\) and each step is \\(5\\) centimetres, so \\(17 × 5 = 85\\) cm."
      }
    ],
    "backward": "Reading a simple scale, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-COUNT:d13-A",
        "description": "Chose \\(17\\) centimetres",
        "rootCause": "Counting Off-By-One — Counted the \\(17\\) steps and took each step as \\(1\\) centimetre, but each step is \\(5\\) centimetres.",
        "remediation": "\\(17 × 5 = 85\\) cm."
      },
      {
        "misconceptionId": "G4-INSTRUMENT:d13-B",
        "description": "Chose \\(22\\) centimetres",
        "rootCause": "Ruler, Jug or Dial Misread (Step Value in Units) — Added the step size to the number of steps instead of multiplying.",
        "remediation": "\\(17 + 5 = 22\\), but \\(17\\) steps of \\(5\\) give \\(17 × 5 = 85\\) cm."
      },
      {
        "misconceptionId": "G4-INSTRUMENT:d13-C",
        "description": "Chose \\(90\\) centimetres",
        "rootCause": "Ruler, Jug or Dial Misread (Step Value in Units) — Counted \\(18\\) marks from \\(0\\) up to the right end and multiplied by \\(5\\), but the end is \\(17\\) steps up.",
        "remediation": "\\(18 × 5 = 90\\), while \\(17 × 5 = 85\\) cm."
      }
    ]
  },
  {
    "itemId": "d14",
    "order": 14,
    "cluster": "C4",
    "clusterName": "Converting between units",
    "question": "A milkman's can holds \\(4\\) litres of milk. How many millilitres is that?",
    "options": [
      {
        "text": "\\(400\\) millilitres",
        "correct": false,
        "feedback": "Chose \\(400\\) millilitres. Multiplied \\(4\\) by \\(100\\) instead of by \\(1000\\), so a zero was left out. \\(1\\) litre is \\(1000\\) millilitres, so \\(4 × 1000 = 4000\\).",
        "misconceptionId": "G4-UNITCONV:d14-A"
      },
      {
        "text": "\\(4000\\) millilitres",
        "correct": true,
        "feedback": "Correct. \\(1\\) litre is \\(1000\\) millilitres, so \\(4 × 10 = 40\\) and \\(40 × 100 = 4000\\)."
      },
      {
        "text": "\\(40\\,000\\) millilitres",
        "correct": false,
        "feedback": "Chose \\(40\\,000\\) millilitres. Multiplied \\(4\\) by \\(10\\,000\\) and so added a zero too many. \\(4 × 1000 = 4000\\).",
        "misconceptionId": "G4-UNITCONV:d14-C"
      },
      {
        "text": "\\(40\\) millilitres",
        "correct": false,
        "feedback": "Chose \\(40\\) millilitres. Multiplied \\(4\\) by \\(10\\) and stopped after the first of the two steps. \\(4 × 10 = 40\\) and \\(40 × 100 = 4000\\).",
        "misconceptionId": "G4-UNITCONV:d14-D"
      }
    ],
    "backward": "Multiplying and dividing by \\(10\\) and \\(100\\), from Chapter 1.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-UNITCONV:d14-A",
        "description": "Chose \\(400\\) millilitres",
        "rootCause": "Unit Conversion Error (Multiplied by 10, 100 or 1000 Wrongly) — Multiplied \\(4\\) by \\(100\\) instead of by \\(1000\\), so a zero was left out.",
        "remediation": "\\(1\\) litre is \\(1000\\) millilitres, so \\(4 × 1000 = 4000\\)."
      },
      {
        "misconceptionId": "G4-UNITCONV:d14-C",
        "description": "Chose \\(40\\,000\\) millilitres",
        "rootCause": "Unit Conversion Error (Multiplied by 10, 100 or 1000 Wrongly) — Multiplied \\(4\\) by \\(10\\,000\\) and so added a zero too many.",
        "remediation": "\\(4 × 1000 = 4000\\)."
      },
      {
        "misconceptionId": "G4-UNITCONV:d14-D",
        "description": "Chose \\(40\\) millilitres",
        "rootCause": "Unit Conversion Error (Multiplied by 10, 100 or 1000 Wrongly) — Multiplied \\(4\\) by \\(10\\) and stopped after the first of the two steps.",
        "remediation": "\\(4 × 10 = 40\\) and \\(40 × 100 = 4000\\)."
      }
    ]
  },
  {
    "itemId": "d15",
    "order": 15,
    "cluster": "C2",
    "clusterName": "Mass",
    "question": "A Grade \\(4\\) child packs books and a lunch box in a school bag. Which is the best estimate of the mass of the full bag?",
    "options": [
      {
        "text": "\\(4\\) kilograms",
        "correct": true,
        "feedback": "Correct. A full school bag is a few kilograms, so \\(4\\) kilograms is a sensible estimate."
      },
      {
        "text": "\\(4\\) grams",
        "correct": false,
        "feedback": "Chose \\(4\\) grams. Used the right number with the small unit grams. A bag of \\(4\\) grams would weigh as much as a few grains of rice, but a full bag is \\(4\\) kilograms.",
        "misconceptionId": "G4-UNITCONV:d15-B"
      },
      {
        "text": "\\(400\\) grams",
        "correct": false,
        "feedback": "Chose \\(400\\) grams. Used grams and also made the number a hundred times too big, \\(4 × 100 = 400\\). A full bag holds many books and weighs more than \\(400\\) grams, so it is \\(4\\) kilograms.",
        "misconceptionId": "G4-UNITCONV:d15-C"
      },
      {
        "text": "\\(40\\) kilograms",
        "correct": false,
        "feedback": "Chose \\(40\\) kilograms. Kept the unit kilograms but made the number ten times too big, \\(4 × 10 = 40\\). A child could not carry \\(40\\) kilograms, so the bag is \\(4\\) kilograms.",
        "misconceptionId": "G4-WRONGOP:d15-D"
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-UNITCONV:d15-B",
        "description": "Chose \\(4\\) grams",
        "rootCause": "Unit Conversion Error (Multiplied by 10, 100 or 1000 Wrongly) — Used the right number with the small unit grams.",
        "remediation": "A bag of \\(4\\) grams would weigh as much as a few grains of rice, but a full bag is \\(4\\) kilograms."
      },
      {
        "misconceptionId": "G4-UNITCONV:d15-C",
        "description": "Chose \\(400\\) grams",
        "rootCause": "Unit Conversion Error (Multiplied by 10, 100 or 1000 Wrongly) — Used grams and also made the number a hundred times too big, \\(4 × 100 = 400\\).",
        "remediation": "A full bag holds many books and weighs more than \\(400\\) grams, so it is \\(4\\) kilograms."
      },
      {
        "misconceptionId": "G4-WRONGOP:d15-D",
        "description": "Chose \\(40\\) kilograms",
        "rootCause": "Wrong Operation Substituted — Kept the unit kilograms but made the number ten times too big, \\(4 × 10 = 40\\).",
        "remediation": "A child could not carry \\(40\\) kilograms, so the bag is \\(4\\) kilograms."
      }
    ]
  },
  {
    "itemId": "d16",
    "order": 16,
    "cluster": "C5",
    "clusterName": "Reading, ordering and rounding measurements",
    "question": "A kitchen weighing machine is the dial shown. Each step is \\(25\\) grams. What mass does the needle show?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 256 280\" width=\"256\" height=\"280\" role=\"img\" aria-label=\"A round weighing dial with one needle; its scale is one full turn of 250 grams in 10 equal steps, counted clockwise from the 0 at the top, each step being 25 grams, with a number printed at every 2 steps, and the needle is to be read from the dial\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A round weighing dial with one needle; its scale is one full turn of 250 grams in 10 equal steps, counted clockwise from the 0 at the top, each step being 25 grams, with a number printed at every 2 steps, and the needle is to be read from the dial</title>\n<defs>\n<pattern id=\"h1\" patternUnits=\"userSpaceOnUse\" width=\"8\" height=\"8\"><line x1=\"0\" y1=\"8\" x2=\"8\" y2=\"0\" stroke=\"#111314\" stroke-width=\"1.4\"/></pattern>\n</defs>\n<rect width=\"256\" height=\"280\" rx=\"10\" fill=\"#ffffff\"/>\n<g class=\"fig fig-dial\" data-fig=\"-\">\n<circle class=\"face\" cx=\"128.00\" cy=\"128.00\" r=\"122\" fill=\"#ffffff\" stroke=\"#111314\" stroke-width=\"3\"/>\n<line class=\"tick t-num\" x1=\"128.00\" y1=\"62.00\" x2=\"128.00\" y2=\"40.00\" stroke=\"#111314\" stroke-width=\"2.2\"/>\n<line class=\"tick t-min\" x1=\"173.85\" y1=\"64.90\" x2=\"179.73\" y2=\"56.81\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-num\" x1=\"190.77\" y1=\"107.60\" x2=\"211.69\" y2=\"100.81\" stroke=\"#111314\" stroke-width=\"2.2\"/>\n<line class=\"tick t-min\" x1=\"202.18\" y1=\"152.10\" x2=\"211.69\" y2=\"155.19\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-num\" x1=\"166.79\" y1=\"181.40\" x2=\"179.73\" y2=\"199.19\" stroke=\"#111314\" stroke-width=\"2.2\"/>\n<line class=\"tick t-min\" x1=\"128.00\" y1=\"206.00\" x2=\"128.00\" y2=\"216.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-num\" x1=\"89.21\" y1=\"181.40\" x2=\"76.27\" y2=\"199.19\" stroke=\"#111314\" stroke-width=\"2.2\"/>\n<line class=\"tick t-min\" x1=\"53.82\" y1=\"152.10\" x2=\"44.31\" y2=\"155.19\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-num\" x1=\"65.23\" y1=\"107.60\" x2=\"44.31\" y2=\"100.81\" stroke=\"#111314\" stroke-width=\"2.2\"/>\n<line class=\"tick t-min\" x1=\"82.15\" y1=\"64.90\" x2=\"76.27\" y2=\"56.81\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<text class=\"numeral\" x=\"128.00\" y=\"28.90\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"#111314\">0</text>\n<text class=\"numeral\" x=\"226.91\" y=\"100.76\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"#111314\">50</text>\n<text class=\"numeral\" x=\"189.13\" y=\"217.04\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"#111314\">100</text>\n<text class=\"numeral\" x=\"66.87\" y=\"217.04\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"#111314\">150</text>\n<text class=\"numeral\" x=\"29.09\" y=\"100.76\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"#111314\">200</text>\n<line class=\"needle-edge\" x1=\"110.88\" y1=\"122.44\" x2=\"207.89\" y2=\"153.96\" stroke=\"#111314\" stroke-width=\"8\" stroke-linecap=\"round\"/>\n<line class=\"needle\" x1=\"110.88\" y1=\"122.44\" x2=\"207.89\" y2=\"153.96\" stroke=\"#00908a\" stroke-width=\"4\" stroke-linecap=\"round\"/>\n<circle class=\"hub\" cx=\"128.00\" cy=\"128.00\" r=\"7\" fill=\"#111314\"/>\n<text class=\"unit\" x=\"128.00\" y=\"274.00\" text-anchor=\"middle\" font-size=\"15\" fill=\"#111314\">grams</text>\n</g>\n</svg></div>",
    "options": [
      {
        "text": "\\(50\\) grams",
        "correct": false,
        "feedback": "Chose \\(50\\) grams. Read the printed number just before the needle and did not count the step past it. The needle is \\(3\\) steps up, so \\(3 × 25 = 75\\).",
        "misconceptionId": "G4-INSTRUMENT:d16-A"
      },
      {
        "text": "\\(100\\) grams",
        "correct": false,
        "feedback": "Chose \\(100\\) grams. Read the printed number just after the needle, but the needle has not reached it. The needle is \\(3\\) steps up, so \\(3 × 25 = 75\\).",
        "misconceptionId": "G4-INSTRUMENT:d16-B"
      },
      {
        "text": "\\(75\\) grams",
        "correct": true,
        "feedback": "Correct. Each step is \\(25\\) g and the needle is \\(3\\) steps clockwise from the \\(0\\), so \\(3 × 25 = 75\\) g."
      },
      {
        "text": "\\(175\\) grams",
        "correct": false,
        "feedback": "Chose \\(175\\) grams. Counted the steps anticlockwise from the \\(0\\) at the top, \\(7\\) steps, instead of clockwise. \\(7 × 25 = 175\\), but the needle is \\(3\\) steps clockwise from the \\(0\\), so \\(3 × 25 = 75\\).",
        "misconceptionId": "G4-WRONGOP:d16-D"
      }
    ],
    "backward": "Reading a simple scale, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-INSTRUMENT:d16-A",
        "description": "Chose \\(50\\) grams",
        "rootCause": "Ruler, Jug or Dial Misread (Step Value in Units) — Read the printed number just before the needle and did not count the step past it.",
        "remediation": "The needle is \\(3\\) steps up, so \\(3 × 25 = 75\\)."
      },
      {
        "misconceptionId": "G4-INSTRUMENT:d16-B",
        "description": "Chose \\(100\\) grams",
        "rootCause": "Ruler, Jug or Dial Misread (Step Value in Units) — Read the printed number just after the needle, but the needle has not reached it.",
        "remediation": "The needle is \\(3\\) steps up, so \\(3 × 25 = 75\\)."
      },
      {
        "misconceptionId": "G4-WRONGOP:d16-D",
        "description": "Chose \\(175\\) grams",
        "rootCause": "Wrong Operation Substituted — Counted the steps anticlockwise from the \\(0\\) at the top, \\(7\\) steps, instead of clockwise.",
        "remediation": "\\(7 × 25 = 175\\), but the needle is \\(3\\) steps clockwise from the \\(0\\), so \\(3 × 25 = 75\\)."
      }
    ]
  },
  {
    "itemId": "d17",
    "order": 17,
    "cluster": "C3",
    "clusterName": "Capacity",
    "question": "The bar shown is the water in a fish tank, standing beside the litre scale stuck on the side of the tank. How much water is in the tank?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 190 268\" width=\"190\" height=\"268\" role=\"img\" aria-label=\"A vertical bar with a scale beside it; its scale runs from 0 to 20 litres in 10 equal steps, with a number printed at every 5 steps, and the bar is filled to a level to be read from the scale\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A vertical bar with a scale beside it; its scale runs from 0 to 20 litres in 10 equal steps, with a number printed at every 5 steps, and the bar is filled to a level to be read from the scale</title>\n<defs>\n<pattern id=\"h1\" patternUnits=\"userSpaceOnUse\" width=\"8\" height=\"8\"><line x1=\"0\" y1=\"8\" x2=\"8\" y2=\"0\" stroke=\"#111314\" stroke-width=\"1.4\"/></pattern>\n</defs>\n<rect width=\"190\" height=\"268\" rx=\"10\" fill=\"#ffffff\"/>\n<g class=\"fig fig-vbar\" data-fig=\"-\">\n<rect class=\"vessel\" x=\"30.00\" y=\"14.00\" width=\"44.00\" height=\"220.00\" fill=\"#ffffff\"/>\n<rect class=\"bar\" x=\"30.00\" y=\"58.00\" width=\"44.00\" height=\"176.00\" fill=\"#fbe6a0\"/>\n<rect class=\"hatch\" x=\"30.00\" y=\"58.00\" width=\"44.00\" height=\"176.00\" fill=\"url(#h1)\"/>\n<rect class=\"frame\" x=\"30.00\" y=\"14.00\" width=\"44.00\" height=\"220.00\" fill=\"none\" stroke=\"#111314\" stroke-width=\"3\"/>\n<line class=\"tick t-num\" x1=\"74.00\" y1=\"234.00\" x2=\"94.00\" y2=\"234.00\" stroke=\"#111314\" stroke-width=\"2.2\"/>\n<line class=\"tick t-min\" x1=\"74.00\" y1=\"212.00\" x2=\"82.00\" y2=\"212.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-min\" x1=\"74.00\" y1=\"190.00\" x2=\"82.00\" y2=\"190.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-min\" x1=\"74.00\" y1=\"168.00\" x2=\"82.00\" y2=\"168.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-min\" x1=\"74.00\" y1=\"146.00\" x2=\"82.00\" y2=\"146.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-num\" x1=\"74.00\" y1=\"124.00\" x2=\"94.00\" y2=\"124.00\" stroke=\"#111314\" stroke-width=\"2.2\"/>\n<line class=\"tick t-min\" x1=\"74.00\" y1=\"102.00\" x2=\"82.00\" y2=\"102.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-min\" x1=\"74.00\" y1=\"80.00\" x2=\"82.00\" y2=\"80.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-min\" x1=\"74.00\" y1=\"58.00\" x2=\"82.00\" y2=\"58.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-min\" x1=\"74.00\" y1=\"36.00\" x2=\"82.00\" y2=\"36.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-num\" x1=\"74.00\" y1=\"14.00\" x2=\"94.00\" y2=\"14.00\" stroke=\"#111314\" stroke-width=\"2.2\"/>\n<text class=\"numeral\" x=\"99.00\" y=\"238.90\" text-anchor=\"start\" font-size=\"14\" font-weight=\"700\" fill=\"#111314\">0</text>\n<text class=\"numeral\" x=\"99.00\" y=\"128.90\" text-anchor=\"start\" font-size=\"14\" font-weight=\"700\" fill=\"#111314\">10</text>\n<text class=\"numeral\" x=\"99.00\" y=\"18.90\" text-anchor=\"start\" font-size=\"14\" font-weight=\"700\" fill=\"#111314\">20</text>\n<text class=\"unit\" x=\"52.00\" y=\"260.00\" text-anchor=\"middle\" font-size=\"14\" fill=\"#111314\">litres</text>\n</g>\n</svg></div>",
    "options": [
      {
        "text": "\\(18\\) litres",
        "correct": false,
        "feedback": "Chose \\(18\\) litres. Included the zero mark in the count and so used \\(9\\) as the number of steps; \\(9 × 2 = 18\\), but the water is \\(8\\) steps above \\(0\\).",
        "misconceptionId": "G4-INSTRUMENT:d17-A"
      },
      {
        "text": "\\(13\\) litres",
        "correct": false,
        "feedback": "Chose \\(13\\) litres. Started at the printed \\(10\\) and added the \\(3\\) steps above it as \\(3\\) litres, \\(10 + 3 = 13\\), but each step is \\(2\\) litres. \\(3 × 2 = 6\\) and \\(10 + 6 = 16\\).",
        "misconceptionId": "G4-INSTRUMENT:d17-B"
      },
      {
        "text": "\\(14\\) litres",
        "correct": false,
        "feedback": "Chose \\(14\\) litres. Counted only \\(7\\) steps up from \\(0\\), one fewer than the level, so \\(7 × 2 = 14\\) litres; the water is \\(8\\) steps up.",
        "misconceptionId": "G4-INSTRUMENT:d17-C"
      },
      {
        "text": "\\(16\\) litres",
        "correct": true,
        "feedback": "Correct. The \\(5\\) steps from \\(0\\) to \\(10\\) make each step \\(10 ÷ 5 = 2\\) litres, and the water is \\(8\\) steps up, so \\(8 × 2 = 16\\) litres."
      }
    ],
    "backward": "Reading a simple scale, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-INSTRUMENT:d17-A",
        "description": "Chose \\(18\\) litres",
        "rootCause": "Ruler, Jug or Dial Misread (Step Value in Units) — Included the zero mark in the count and so used \\(9\\) as the number of steps; \\(9 × 2 = 18\\), but the water is \\(8\\) steps above \\(0\\).",
        "remediation": "Find what one step between marks is worth, then count the steps from a printed number up to the end, the needle or the surface."
      },
      {
        "misconceptionId": "G4-INSTRUMENT:d17-B",
        "description": "Chose \\(13\\) litres",
        "rootCause": "Ruler, Jug or Dial Misread (Step Value in Units) — Started at the printed \\(10\\) and added the \\(3\\) steps above it as \\(3\\) litres, \\(10 + 3 = 13\\), but each step is \\(2\\) litres.",
        "remediation": "\\(3 × 2 = 6\\) and \\(10 + 6 = 16\\)."
      },
      {
        "misconceptionId": "G4-INSTRUMENT:d17-C",
        "description": "Chose \\(14\\) litres",
        "rootCause": "Ruler, Jug or Dial Misread (Step Value in Units) — Counted only \\(7\\) steps up from \\(0\\), one fewer than the level, so \\(7 × 2 = 14\\) litres; the water is \\(8\\) steps up.",
        "remediation": "Find what one step between marks is worth, then count the steps from a printed number up to the end, the needle or the surface."
      }
    ]
  },
  {
    "itemId": "d18",
    "order": 18,
    "cluster": "C6",
    "clusterName": "Measure problems",
    "question": "On a school trip, each of \\(8\\) children carries a bag of \\(7\\) kilograms. What is the total mass of the \\(8\\) bags?",
    "options": [
      {
        "text": "\\(49\\) kilograms",
        "correct": false,
        "feedback": "Chose \\(49\\) kilograms. Multiplied \\(7\\) by \\(7\\), using the mass of one bag twice, but there are \\(8\\) bags, so \\(8 × 7 = 56\\).",
        "misconceptionId": "G4-DOUBLE:d18-A"
      },
      {
        "text": "\\(15\\) kilograms",
        "correct": false,
        "feedback": "Chose \\(15\\) kilograms. Added \\(8\\) and \\(7\\) instead of multiplying, but \\(8\\) bags of \\(7\\) kilograms need \\(8 × 7 = 56\\).",
        "misconceptionId": "G4-OPSWAP:d18-B"
      },
      {
        "text": "\\(56\\) kilograms",
        "correct": true,
        "feedback": "Correct. Eight bags of \\(7\\) kilograms: \\(8 × 7 = 56\\)."
      },
      {
        "text": "\\(64\\) kilograms",
        "correct": false,
        "feedback": "Chose \\(64\\) kilograms. Multiplied \\(8\\) by \\(8\\), using the number of children twice, but each bag is \\(7\\) kilograms, so \\(8 × 7 = 56\\).",
        "misconceptionId": "G4-DOUBLE:d18-D"
      }
    ],
    "backward": "Multiplying by a single digit, from Chapter 3.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-DOUBLE:d18-A",
        "description": "Chose \\(49\\) kilograms",
        "rootCause": "Number Counted Twice or Left Out — Multiplied \\(7\\) by \\(7\\), using the mass of one bag twice, but there are \\(8\\) bags, so \\(8 × 7 = 56\\).",
        "remediation": "Tick each number as you use it, so every number is used exactly once."
      },
      {
        "misconceptionId": "G4-OPSWAP:d18-B",
        "description": "Chose \\(15\\) kilograms",
        "rootCause": "Wrong Operation Substituted — Added \\(8\\) and \\(7\\) instead of multiplying, but \\(8\\) bags of \\(7\\) kilograms need \\(8 × 7 = 56\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G4-DOUBLE:d18-D",
        "description": "Chose \\(64\\) kilograms",
        "rootCause": "Number Counted Twice or Left Out — Multiplied \\(8\\) by \\(8\\), using the number of children twice, but each bag is \\(7\\) kilograms, so \\(8 × 7 = 56\\).",
        "remediation": "Tick each number as you use it, so every number is used exactly once."
      }
    ]
  },
  {
    "itemId": "d19",
    "order": 19,
    "cluster": "C1",
    "clusterName": "Length",
    "question": "Rohan tells a visitor how far his village is from the nearest town. It is a bus ride away. Which unit does he use?",
    "options": [
      {
        "text": "metres",
        "correct": false,
        "feedback": "Chose metres. Picked the unit for a room or a short walk, but a bus ride to a town covers thousands of metres, a count too big to be handy. Kilometres fit.",
        "misconceptionId": "G4-UNITCHOICE:d19-A"
      },
      {
        "text": "kilometres",
        "correct": true,
        "feedback": "Correct. A village is some kilometres from a town, so kilometres is the unit for a bus ride."
      },
      {
        "text": "centimetres",
        "correct": false,
        "feedback": "Chose centimetres. Picked the unit for a pencil or a ribbon, but the distance to a town would be a count in the hundred thousands. Kilometres give a handy number.",
        "misconceptionId": "G4-UNITCHOICE:d19-C"
      },
      {
        "text": "millimetres",
        "correct": false,
        "feedback": "Chose millimetres. Picked the unit for tiny lengths, so the distance to a town would be a count in the millions. Kilometres fit.",
        "misconceptionId": "G4-UNITCHOICE:d19-D"
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-UNITCHOICE:d19-A",
        "description": "Chose metres",
        "rootCause": "Unsuitable Unit Chosen for the Size Measured — Picked the unit for a room or a short walk, but a bus ride to a town covers thousands of metres, a count too big to be handy.",
        "remediation": "Kilometres fit."
      },
      {
        "misconceptionId": "G4-UNITCHOICE:d19-C",
        "description": "Chose centimetres",
        "rootCause": "Unsuitable Unit Chosen for the Size Measured — Picked the unit for a pencil or a ribbon, but the distance to a town would be a count in the hundred thousands.",
        "remediation": "Kilometres give a handy number."
      },
      {
        "misconceptionId": "G4-UNITCHOICE:d19-D",
        "description": "Chose millimetres",
        "rootCause": "Unsuitable Unit Chosen for the Size Measured — Picked the unit for tiny lengths, so the distance to a town would be a count in the millions.",
        "remediation": "Kilometres fit."
      }
    ]
  },
  {
    "itemId": "d20",
    "order": 20,
    "cluster": "C4",
    "clusterName": "Converting between units",
    "question": "A rope seller cuts a rope that is \\(4\\) metres long. How many centimetres long is the rope?",
    "options": [
      {
        "text": "\\(400\\) centimetres",
        "correct": true,
        "feedback": "Correct. \\(1\\) metre is \\(100\\) centimetres, so \\(4 × 100 = 400\\)."
      },
      {
        "text": "\\(4000\\) centimetres",
        "correct": false,
        "feedback": "Chose \\(4000\\) centimetres. Multiplied \\(4\\) by \\(1000\\) instead of by \\(100\\), giving a zero too many. \\(4 × 100 = 400\\).",
        "misconceptionId": "G4-UNITCONV:d20-B"
      },
      {
        "text": "\\(40\\) centimetres",
        "correct": false,
        "feedback": "Chose \\(40\\) centimetres. Multiplied \\(4\\) by \\(10\\) instead of by \\(100\\), which leaves a zero out. \\(1\\) metre is \\(100\\) centimetres, so \\(4 × 100 = 400\\).",
        "misconceptionId": "G4-UNITCONV:d20-C"
      },
      {
        "text": "\\(104\\) centimetres",
        "correct": false,
        "feedback": "Chose \\(104\\) centimetres. Added \\(100\\) to \\(4\\) instead of multiplying by \\(100\\). Changing a unit is a multiplication: \\(4 × 100 = 400\\).",
        "misconceptionId": "G4-UNITCONV:d20-D"
      }
    ],
    "backward": "Multiplying and dividing by \\(10\\) and \\(100\\), from Chapter 1.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-UNITCONV:d20-B",
        "description": "Chose \\(4000\\) centimetres",
        "rootCause": "Unit Conversion Error (Multiplied by 10, 100 or 1000 Wrongly) — Multiplied \\(4\\) by \\(1000\\) instead of by \\(100\\), giving a zero too many.",
        "remediation": "\\(4 × 100 = 400\\)."
      },
      {
        "misconceptionId": "G4-UNITCONV:d20-C",
        "description": "Chose \\(40\\) centimetres",
        "rootCause": "Unit Conversion Error (Multiplied by 10, 100 or 1000 Wrongly) — Multiplied \\(4\\) by \\(10\\) instead of by \\(100\\), which leaves a zero out.",
        "remediation": "\\(1\\) metre is \\(100\\) centimetres, so \\(4 × 100 = 400\\)."
      },
      {
        "misconceptionId": "G4-UNITCONV:d20-D",
        "description": "Chose \\(104\\) centimetres",
        "rootCause": "Unit Conversion Error (Multiplied by 10, 100 or 1000 Wrongly) — Added \\(100\\) to \\(4\\) instead of multiplying by \\(100\\).",
        "remediation": "Changing a unit is a multiplication: \\(4 × 100 = 400\\)."
      }
    ]
  },
  {
    "itemId": "d21",
    "order": 21,
    "cluster": "C2",
    "clusterName": "Mass",
    "question": "At a vegetable stall, Asha weighs one onion. Which unit is best for the mass of one onion?",
    "options": [
      {
        "text": "kilograms",
        "correct": false,
        "feedback": "Chose kilograms. Picked the big unit for a mass without checking the size of one onion. One onion is far lighter than a kilogram, so the small unit grams suits it.",
        "misconceptionId": "G4-UNITCHOICE:d21-A"
      },
      {
        "text": "metres",
        "correct": false,
        "feedback": "Chose metres. Picked a unit of length, and metres measure how long a thing is. Mass is how heavy it is, so grams suit one onion.",
        "misconceptionId": "G4-OTHER:d21-B"
      },
      {
        "text": "grams",
        "correct": true,
        "feedback": "Correct. One onion is light, so the small mass unit grams suits it."
      },
      {
        "text": "litres",
        "correct": false,
        "feedback": "Chose litres. Picked a unit of capacity, and litres measure how much a container holds. Mass is how heavy it is, so grams suit one onion.",
        "misconceptionId": "G4-OTHER:d21-D"
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-UNITCHOICE:d21-A",
        "description": "Chose kilograms",
        "rootCause": "Unsuitable Unit Chosen for the Size Measured — Picked the big unit for a mass without checking the size of one onion.",
        "remediation": "One onion is far lighter than a kilogram, so the small unit grams suits it."
      },
      {
        "misconceptionId": "G4-OTHER:d21-B",
        "description": "Chose metres",
        "rootCause": "Not Yet Grouped (Grade 4) — Picked a unit of length, and metres measure how long a thing is.",
        "remediation": "Mass is how heavy it is, so grams suit one onion."
      },
      {
        "misconceptionId": "G4-OTHER:d21-D",
        "description": "Chose litres",
        "rootCause": "Not Yet Grouped (Grade 4) — Picked a unit of capacity, and litres measure how much a container holds.",
        "remediation": "Mass is how heavy it is, so grams suit one onion."
      }
    ]
  },
  {
    "itemId": "d22",
    "order": 22,
    "cluster": "C5",
    "clusterName": "Reading, ordering and rounding measurements",
    "question": "The bar shown lies along a measuring tape. Each step is \\(1\\) centimetre. What does the tape read at the end of the bar?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 600 142\" width=\"600\" height=\"142\" role=\"img\" aria-label=\"A horizontal bar with a scale along it; its scale runs from 120 to 130 centimetres in 10 equal steps, each step being 1 centimetre, with a number printed at every 10 steps, and the bar is filled to a level to be read from the scale\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A horizontal bar with a scale along it; its scale runs from 120 to 130 centimetres in 10 equal steps, each step being 1 centimetre, with a number printed at every 10 steps, and the bar is filled to a level to be read from the scale</title>\n<defs>\n<pattern id=\"h1\" patternUnits=\"userSpaceOnUse\" width=\"8\" height=\"8\"><line x1=\"0\" y1=\"8\" x2=\"8\" y2=\"0\" stroke=\"#111314\" stroke-width=\"1.4\"/></pattern>\n</defs>\n<rect width=\"600\" height=\"142\" rx=\"10\" fill=\"#ffffff\"/>\n<g class=\"fig fig-hbar\" data-fig=\"-\">\n<rect class=\"track\" x=\"40.00\" y=\"30.00\" width=\"540.00\" height=\"44.00\" fill=\"#ffffff\"/>\n<rect class=\"bar\" x=\"40.00\" y=\"30.00\" width=\"270.00\" height=\"44.00\" fill=\"#fdc57e\"/>\n<rect class=\"hatch\" x=\"40.00\" y=\"30.00\" width=\"270.00\" height=\"44.00\" fill=\"url(#h1)\"/>\n<rect class=\"frame\" x=\"40.00\" y=\"30.00\" width=\"540.00\" height=\"44.00\" fill=\"none\" stroke=\"#111314\" stroke-width=\"3\"/>\n<line class=\"tick t-num\" x1=\"40.00\" y1=\"74.00\" x2=\"40.00\" y2=\"94.00\" stroke=\"#111314\" stroke-width=\"2.2\"/>\n<line class=\"tick t-min\" x1=\"94.00\" y1=\"74.00\" x2=\"94.00\" y2=\"82.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-min\" x1=\"148.00\" y1=\"74.00\" x2=\"148.00\" y2=\"82.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-min\" x1=\"202.00\" y1=\"74.00\" x2=\"202.00\" y2=\"82.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-min\" x1=\"256.00\" y1=\"74.00\" x2=\"256.00\" y2=\"82.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-mid\" x1=\"310.00\" y1=\"74.00\" x2=\"310.00\" y2=\"88.00\" stroke=\"#111314\" stroke-width=\"1.8\"/>\n<line class=\"tick t-min\" x1=\"364.00\" y1=\"74.00\" x2=\"364.00\" y2=\"82.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-min\" x1=\"418.00\" y1=\"74.00\" x2=\"418.00\" y2=\"82.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-min\" x1=\"472.00\" y1=\"74.00\" x2=\"472.00\" y2=\"82.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-min\" x1=\"526.00\" y1=\"74.00\" x2=\"526.00\" y2=\"82.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-num\" x1=\"580.00\" y1=\"74.00\" x2=\"580.00\" y2=\"94.00\" stroke=\"#111314\" stroke-width=\"2.2\"/>\n<text class=\"numeral\" x=\"40.00\" y=\"110.00\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"#111314\">120</text>\n<text class=\"numeral\" x=\"580.00\" y=\"110.00\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"#111314\">130</text>\n<text class=\"unit\" x=\"580.00\" y=\"130.00\" text-anchor=\"end\" font-size=\"14\" fill=\"#111314\">centimetres</text>\n</g>\n</svg></div>",
    "options": [
      {
        "text": "\\(126\\) centimetres",
        "correct": false,
        "feedback": "Chose \\(126\\) centimetres. Counted the marks \\(120\\), \\(121\\), \\(122\\) and so on as \\(6\\) marks and added \\(6\\) to \\(120\\), but the end of the bar is \\(5\\) steps above \\(120\\), not \\(6\\) marks. \\(120 + 5 = 125\\).",
        "misconceptionId": "G4-INSTRUMENT:d22-A"
      },
      {
        "text": "\\(120\\) centimetres",
        "correct": false,
        "feedback": "Chose \\(120\\) centimetres. Read the lowest mark as the answer and did not count up any steps. The end of the bar is \\(5\\) steps above \\(120\\), so \\(120 + 5 = 125\\).",
        "misconceptionId": "G4-INSTRUMENT:d22-B"
      },
      {
        "text": "\\(135\\) centimetres",
        "correct": false,
        "feedback": "Chose \\(135\\) centimetres. Added the \\(5\\) steps to the top mark \\(130\\) instead of the start \\(120\\), which counts from the wrong end. The steps are counted up from \\(120\\): \\(120 + 5 = 125\\).",
        "misconceptionId": "G4-INSTRUMENT:d22-C"
      },
      {
        "text": "\\(125\\) centimetres",
        "correct": true,
        "feedback": "Correct. The end of the bar is \\(5\\) steps above \\(120\\) and each step is \\(1\\) cm, so \\(120 + 5 = 125\\) cm."
      }
    ],
    "backward": "Reading a simple scale, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-INSTRUMENT:d22-A",
        "description": "Chose \\(126\\) centimetres",
        "rootCause": "Ruler, Jug or Dial Misread (Step Value in Units) — Counted the marks \\(120\\), \\(121\\), \\(122\\) and so on as \\(6\\) marks and added \\(6\\) to \\(120\\), but the end of the bar is \\(5\\) steps above \\(120\\), not \\(6\\) marks.",
        "remediation": "\\(120 + 5 = 125\\)."
      },
      {
        "misconceptionId": "G4-INSTRUMENT:d22-B",
        "description": "Chose \\(120\\) centimetres",
        "rootCause": "Ruler, Jug or Dial Misread (Step Value in Units) — Read the lowest mark as the answer and did not count up any steps.",
        "remediation": "The end of the bar is \\(5\\) steps above \\(120\\), so \\(120 + 5 = 125\\)."
      },
      {
        "misconceptionId": "G4-INSTRUMENT:d22-C",
        "description": "Chose \\(135\\) centimetres",
        "rootCause": "Ruler, Jug or Dial Misread (Step Value in Units) — Added the \\(5\\) steps to the top mark \\(130\\) instead of the start \\(120\\), which counts from the wrong end.",
        "remediation": "The steps are counted up from \\(120\\): \\(120 + 5 = 125\\)."
      }
    ]
  },
  {
    "itemId": "d23",
    "order": 23,
    "cluster": "C3",
    "clusterName": "Capacity",
    "question": "A family has a fish tank at home. Which amount is a sensible size for the water in the full tank?",
    "options": [
      {
        "text": "\\(30\\) litres",
        "correct": true,
        "feedback": "Correct. A home fish tank holds a few buckets of water, and \\(30\\) litres is \\(3\\) buckets of \\(10\\) litres, so the unit is litres."
      },
      {
        "text": "\\(3\\) litres",
        "correct": false,
        "feedback": "Chose \\(3\\) litres. Picked a size ten times too small, about the size of a small jug; a family tank holds many jugs of water.",
        "misconceptionId": "G4-WRONGOP:d23-B"
      },
      {
        "text": "\\(300\\) litres",
        "correct": false,
        "feedback": "Chose \\(300\\) litres. Picked a size ten times too big; \\(300\\) litres is three water drums of \\(100\\) litres, too much for a home fish tank.",
        "misconceptionId": "G4-WRONGOP:d23-C"
      },
      {
        "text": "\\(30\\) millilitres",
        "correct": false,
        "feedback": "Chose \\(30\\) millilitres. Picked millilitres, the unit for a spoon, with the right number; \\(30\\) ml is only \\(6\\) medicine spoons of \\(5\\) ml.",
        "misconceptionId": "G4-UNITCHOICE:d23-D"
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-WRONGOP:d23-B",
        "description": "Chose \\(3\\) litres",
        "rootCause": "Wrong Operation Substituted — Picked a size ten times too small, about the size of a small jug; a family tank holds many jugs of water.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G4-WRONGOP:d23-C",
        "description": "Chose \\(300\\) litres",
        "rootCause": "Wrong Operation Substituted — Picked a size ten times too big; \\(300\\) litres is three water drums of \\(100\\) litres, too much for a home fish tank.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G4-UNITCHOICE:d23-D",
        "description": "Chose \\(30\\) millilitres",
        "rootCause": "Unsuitable Unit Chosen for the Size Measured — Picked millilitres, the unit for a spoon, with the right number; \\(30\\) ml is only \\(6\\) medicine spoons of \\(5\\) ml.",
        "remediation": "Picture the thing next to one of each unit (a millimetre, a centimetre, a metre, a kilometre) and pick the unit that gives a sensible small number."
      }
    ]
  },
  {
    "itemId": "d24",
    "order": 24,
    "cluster": "C6",
    "clusterName": "Measure problems",
    "question": "A tailor orders cotton cloth in rolls of \\(12\\) metres. How many metres of cloth are in \\(7\\) rolls?",
    "options": [
      {
        "text": "\\(19\\) metres",
        "correct": false,
        "feedback": "Chose \\(19\\) metres. Added \\(12\\) and \\(7\\) instead of multiplying, but \\(7\\) rolls of \\(12\\) metres need \\(7 × 12 = 84\\).",
        "misconceptionId": "G4-OPSWAP:d24-A"
      },
      {
        "text": "\\(84\\) metres",
        "correct": true,
        "feedback": "Correct. Seven rolls of \\(12\\) metres: \\(7 × 12 = 7 × 10 + 7 × 2 = 70 + 14 = 84\\)."
      },
      {
        "text": "\\(70\\) metres",
        "correct": false,
        "feedback": "Chose \\(70\\) metres. Multiplied only the ten part of \\(12\\) by \\(7\\), giving \\(70\\), and ignored the \\(2\\) ones; the \\(7 × 2 = 14\\) still has to be added to reach \\(84\\).",
        "misconceptionId": "G4-INCOMPLETE:d24-C"
      },
      {
        "text": "\\(14\\) metres",
        "correct": false,
        "feedback": "Chose \\(14\\) metres. Multiplied only the \\(2\\) ones of \\(12\\) by \\(7\\), giving \\(14\\), and ignored the ten part; the \\(7 × 10 = 70\\) still has to be added to reach \\(84\\).",
        "misconceptionId": "G4-INCOMPLETE:d24-D"
      }
    ],
    "backward": "Multiplying by a single digit, from Chapter 3.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-OPSWAP:d24-A",
        "description": "Chose \\(19\\) metres",
        "rootCause": "Wrong Operation Substituted — Added \\(12\\) and \\(7\\) instead of multiplying, but \\(7\\) rolls of \\(12\\) metres need \\(7 × 12 = 84\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:d24-C",
        "description": "Chose \\(70\\) metres",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Multiplied only the ten part of \\(12\\) by \\(7\\), giving \\(70\\), and ignored the \\(2\\) ones; the \\(7 × 2 = 14\\) still has to be added to reach \\(84\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:d24-D",
        "description": "Chose \\(14\\) metres",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Multiplied only the \\(2\\) ones of \\(12\\) by \\(7\\), giving \\(14\\), and ignored the ten part; the \\(7 × 10 = 70\\) still has to be added to reach \\(84\\).",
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
    "question": "The bar shown is Anu's bean shoot, standing beside an upright ruler. Each step is \\(5\\) millimetres. How tall is the shoot?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 190 264\" width=\"190\" height=\"264\" role=\"img\" aria-label=\"A vertical bar with a scale beside it; its scale runs from 0 to 120 millimetres in 24 equal steps, each step being 5 millimetres, with a number printed at every 4 steps, and the bar is filled to a level to be read from the scale\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A vertical bar with a scale beside it; its scale runs from 0 to 120 millimetres in 24 equal steps, each step being 5 millimetres, with a number printed at every 4 steps, and the bar is filled to a level to be read from the scale</title>\n<defs>\n<pattern id=\"h1\" patternUnits=\"userSpaceOnUse\" width=\"8\" height=\"8\"><line x1=\"0\" y1=\"8\" x2=\"8\" y2=\"0\" stroke=\"#111314\" stroke-width=\"1.4\"/></pattern>\n</defs>\n<rect width=\"190\" height=\"264\" rx=\"10\" fill=\"#ffffff\"/>\n<g class=\"fig fig-vbar\" data-fig=\"-\">\n<rect class=\"vessel\" x=\"30.00\" y=\"14.00\" width=\"44.00\" height=\"216.00\" fill=\"#ffffff\"/>\n<rect class=\"bar\" x=\"30.00\" y=\"95.00\" width=\"44.00\" height=\"135.00\" fill=\"#fdc57e\"/>\n<rect class=\"hatch\" x=\"30.00\" y=\"95.00\" width=\"44.00\" height=\"135.00\" fill=\"url(#h1)\"/>\n<rect class=\"frame\" x=\"30.00\" y=\"14.00\" width=\"44.00\" height=\"216.00\" fill=\"none\" stroke=\"#111314\" stroke-width=\"3\"/>\n<line class=\"tick t-num\" x1=\"74.00\" y1=\"230.00\" x2=\"94.00\" y2=\"230.00\" stroke=\"#111314\" stroke-width=\"2.2\"/>\n<line class=\"tick t-min\" x1=\"74.00\" y1=\"221.00\" x2=\"82.00\" y2=\"221.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-mid\" x1=\"74.00\" y1=\"212.00\" x2=\"88.00\" y2=\"212.00\" stroke=\"#111314\" stroke-width=\"1.8\"/>\n<line class=\"tick t-min\" x1=\"74.00\" y1=\"203.00\" x2=\"82.00\" y2=\"203.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-num\" x1=\"74.00\" y1=\"194.00\" x2=\"94.00\" y2=\"194.00\" stroke=\"#111314\" stroke-width=\"2.2\"/>\n<line class=\"tick t-min\" x1=\"74.00\" y1=\"185.00\" x2=\"82.00\" y2=\"185.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-mid\" x1=\"74.00\" y1=\"176.00\" x2=\"88.00\" y2=\"176.00\" stroke=\"#111314\" stroke-width=\"1.8\"/>\n<line class=\"tick t-min\" x1=\"74.00\" y1=\"167.00\" x2=\"82.00\" y2=\"167.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-num\" x1=\"74.00\" y1=\"158.00\" x2=\"94.00\" y2=\"158.00\" stroke=\"#111314\" stroke-width=\"2.2\"/>\n<line class=\"tick t-min\" x1=\"74.00\" y1=\"149.00\" x2=\"82.00\" y2=\"149.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-mid\" x1=\"74.00\" y1=\"140.00\" x2=\"88.00\" y2=\"140.00\" stroke=\"#111314\" stroke-width=\"1.8\"/>\n<line class=\"tick t-min\" x1=\"74.00\" y1=\"131.00\" x2=\"82.00\" y2=\"131.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-num\" x1=\"74.00\" y1=\"122.00\" x2=\"94.00\" y2=\"122.00\" stroke=\"#111314\" stroke-width=\"2.2\"/>\n<line class=\"tick t-min\" x1=\"74.00\" y1=\"113.00\" x2=\"82.00\" y2=\"113.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-mid\" x1=\"74.00\" y1=\"104.00\" x2=\"88.00\" y2=\"104.00\" stroke=\"#111314\" stroke-width=\"1.8\"/>\n<line class=\"tick t-min\" x1=\"74.00\" y1=\"95.00\" x2=\"82.00\" y2=\"95.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-num\" x1=\"74.00\" y1=\"86.00\" x2=\"94.00\" y2=\"86.00\" stroke=\"#111314\" stroke-width=\"2.2\"/>\n<line class=\"tick t-min\" x1=\"74.00\" y1=\"77.00\" x2=\"82.00\" y2=\"77.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-mid\" x1=\"74.00\" y1=\"68.00\" x2=\"88.00\" y2=\"68.00\" stroke=\"#111314\" stroke-width=\"1.8\"/>\n<line class=\"tick t-min\" x1=\"74.00\" y1=\"59.00\" x2=\"82.00\" y2=\"59.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-num\" x1=\"74.00\" y1=\"50.00\" x2=\"94.00\" y2=\"50.00\" stroke=\"#111314\" stroke-width=\"2.2\"/>\n<line class=\"tick t-min\" x1=\"74.00\" y1=\"41.00\" x2=\"82.00\" y2=\"41.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-mid\" x1=\"74.00\" y1=\"32.00\" x2=\"88.00\" y2=\"32.00\" stroke=\"#111314\" stroke-width=\"1.8\"/>\n<line class=\"tick t-min\" x1=\"74.00\" y1=\"23.00\" x2=\"82.00\" y2=\"23.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-num\" x1=\"74.00\" y1=\"14.00\" x2=\"94.00\" y2=\"14.00\" stroke=\"#111314\" stroke-width=\"2.2\"/>\n<text class=\"numeral\" x=\"99.00\" y=\"234.90\" text-anchor=\"start\" font-size=\"14\" font-weight=\"700\" fill=\"#111314\">0</text>\n<text class=\"numeral\" x=\"99.00\" y=\"198.90\" text-anchor=\"start\" font-size=\"14\" font-weight=\"700\" fill=\"#111314\">20</text>\n<text class=\"numeral\" x=\"99.00\" y=\"162.90\" text-anchor=\"start\" font-size=\"14\" font-weight=\"700\" fill=\"#111314\">40</text>\n<text class=\"numeral\" x=\"99.00\" y=\"126.90\" text-anchor=\"start\" font-size=\"14\" font-weight=\"700\" fill=\"#111314\">60</text>\n<text class=\"numeral\" x=\"99.00\" y=\"90.90\" text-anchor=\"start\" font-size=\"14\" font-weight=\"700\" fill=\"#111314\">80</text>\n<text class=\"numeral\" x=\"99.00\" y=\"54.90\" text-anchor=\"start\" font-size=\"14\" font-weight=\"700\" fill=\"#111314\">100</text>\n<text class=\"numeral\" x=\"99.00\" y=\"18.90\" text-anchor=\"start\" font-size=\"14\" font-weight=\"700\" fill=\"#111314\">120</text>\n<text class=\"unit\" x=\"52.00\" y=\"256.00\" text-anchor=\"middle\" font-size=\"14\" fill=\"#111314\">millimetres</text>\n</g>\n</svg></div>",
    "options": [
      {
        "text": "\\(55\\) millimetres",
        "correct": false,
        "feedback": "Chose \\(55\\) millimetres. Multiplied \\(15 × 5\\) in columns but forgot the carried \\(2\\) tens, so \\(5 × 5 = 25\\) gave a \\(5\\) and \\(1 × 5 = 5\\) gave the tens. With the carry the tens are \\(5 + 2 = 7\\), so \\(15 × 5 = 75\\) mm.",
        "misconceptionId": "G4-CARRY:r1-A"
      },
      {
        "text": "\\(45\\) millimetres",
        "correct": false,
        "feedback": "Chose \\(45\\) millimetres. Took the \\(75\\) millimetres away from the top mark of the scale, which is \\(120\\), so it measured from the wrong end. \\(120 − 75 = 45\\), but the shoot is read up from \\(0\\): \\(75\\) mm.",
        "misconceptionId": "G4-INSTRUMENT:r1-B"
      },
      {
        "text": "\\(80\\) millimetres",
        "correct": false,
        "feedback": "Chose \\(80\\) millimetres. Counted \\(16\\) marks from \\(0\\) up to the top of the bar and multiplied by \\(5\\), but the top is \\(15\\) steps up. \\(16 × 5 = 80\\), while \\(15 × 5 = 75\\) mm.",
        "misconceptionId": "G4-INSTRUMENT:r1-C"
      },
      {
        "text": "\\(75\\) millimetres",
        "correct": true,
        "feedback": "Correct. The top of the bar is \\(15\\) steps above \\(0\\) and each step is \\(5\\) millimetres, so \\(15 × 5 = 75\\) mm."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for turning a count of steps into a length.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-CARRY:r1-A",
        "description": "Chose \\(55\\) millimetres",
        "rootCause": "Carry Missed or Doubled When Adding — Multiplied \\(15 × 5\\) in columns but forgot the carried \\(2\\) tens, so \\(5 × 5 = 25\\) gave a \\(5\\) and \\(1 × 5 = 5\\) gave the tens.",
        "remediation": "With the carry the tens are \\(5 + 2 = 7\\), so \\(15 × 5 = 75\\) mm."
      },
      {
        "misconceptionId": "G4-INSTRUMENT:r1-B",
        "description": "Chose \\(45\\) millimetres",
        "rootCause": "Ruler, Jug or Dial Misread (Step Value in Units) — Took the \\(75\\) millimetres away from the top mark of the scale, which is \\(120\\), so it measured from the wrong end.",
        "remediation": "\\(120 − 75 = 45\\), but the shoot is read up from \\(0\\): \\(75\\) mm."
      },
      {
        "misconceptionId": "G4-INSTRUMENT:r1-C",
        "description": "Chose \\(80\\) millimetres",
        "rootCause": "Ruler, Jug or Dial Misread (Step Value in Units) — Counted \\(16\\) marks from \\(0\\) up to the top of the bar and multiplied by \\(5\\), but the top is \\(15\\) steps up.",
        "remediation": "\\(16 × 5 = 80\\), while \\(15 × 5 = 75\\) mm."
      }
    ]
  },
  {
    "itemId": "r2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Converting between units",
    "question": "A milkman's bottle is \\(19\\) centimetres tall. A drawing of it is marked in millimetres. How many millimetres tall is the bottle?",
    "options": [
      {
        "text": "\\(19\\) millimetres",
        "correct": false,
        "feedback": "Chose \\(19\\) millimetres. Kept the number \\(19\\) and changed only the unit word, so nothing was converted. A centimetre is \\(10\\) millimetres, so \\(19 × 10 = 190\\).",
        "misconceptionId": "G4-UNITCHOICE:r2-A"
      },
      {
        "text": "\\(190\\) millimetres",
        "correct": true,
        "feedback": "Correct. \\(1\\) centimetre is \\(10\\) millimetres, so \\(19 × 10 = 190\\)."
      },
      {
        "text": "\\(29\\) millimetres",
        "correct": false,
        "feedback": "Chose \\(29\\) millimetres. Worked \\(19 + 10\\) as if one centimetre had \\(10\\) more millimetres, but every centimetre is \\(10\\) millimetres: \\(19 × 10 = 190\\).",
        "misconceptionId": "G4-OTHER:r2-C"
      },
      {
        "text": "\\(1900\\) millimetres",
        "correct": false,
        "feedback": "Chose \\(1900\\) millimetres. Treated each centimetre of the bottle as \\(100\\) millimetres and worked \\(19 × 100\\). A centimetre is \\(10\\) millimetres, so \\(19 × 10 = 190\\).",
        "misconceptionId": "G4-OTHER:r2-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for changing centimetres to millimetres.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-UNITCHOICE:r2-A",
        "description": "Chose \\(19\\) millimetres",
        "rootCause": "Unsuitable Unit Chosen for the Size Measured — Kept the number \\(19\\) and changed only the unit word, so nothing was converted.",
        "remediation": "A centimetre is \\(10\\) millimetres, so \\(19 × 10 = 190\\)."
      },
      {
        "misconceptionId": "G4-OTHER:r2-C",
        "description": "Chose \\(29\\) millimetres",
        "rootCause": "Not Yet Grouped (Grade 4) — Worked \\(19 + 10\\) as if one centimetre had \\(10\\) more millimetres, but every centimetre is \\(10\\) millimetres: \\(19 × 10 = 190\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G4-OTHER:r2-D",
        "description": "Chose \\(1900\\) millimetres",
        "rootCause": "Not Yet Grouped (Grade 4) — Treated each centimetre of the bottle as \\(100\\) millimetres and worked \\(19 × 100\\).",
        "remediation": "A centimetre is \\(10\\) millimetres, so \\(19 × 10 = 190\\)."
      }
    ]
  },
  {
    "itemId": "r3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Mass",
    "question": "A dal packet at the kirana shop has a mass of \\(604\\) grams. Which of these masses is greater than that of the dal packet?",
    "options": [
      {
        "text": "\\(640\\) grams",
        "correct": true,
        "feedback": "Correct. Both numbers have \\(6\\) hundreds, and \\(4\\) tens is more than \\(0\\) tens, so \\(640\\) is greater than \\(604\\)."
      },
      {
        "text": "\\(90\\) grams",
        "correct": false,
        "feedback": "Chose \\(90\\) grams. Picked the smallest mass because the question was read as asking for less than \\(604\\), and \\(90\\) is the lightest. The question asks for greater, and \\(90\\) has only two digits, so it is less than \\(604\\).",
        "misconceptionId": "G4-UNITCHOICE:r3-B"
      },
      {
        "text": "\\(600\\) grams",
        "correct": false,
        "feedback": "Chose \\(600\\) grams. Compared the hundreds only, saw \\(6\\) hundreds in both numbers, and stopped there. The tens and ones still decide, and \\(600\\) has \\(0\\) tens and \\(0\\) ones, so it is less than \\(604\\).",
        "misconceptionId": "G4-STOPPED:r3-C"
      },
      {
        "text": "\\(460\\) grams",
        "correct": false,
        "feedback": "Chose \\(460\\) grams. Compared the tens digits only, and \\(6\\) tens is more than \\(0\\) tens. The hundreds digits decide first, and \\(4\\) hundreds is less than \\(6\\) hundreds.",
        "misconceptionId": "G4-INCOMPLETE:r3-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for comparing three-digit masses by their place values.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-UNITCHOICE:r3-B",
        "description": "Chose \\(90\\) grams",
        "rootCause": "Unsuitable Unit Chosen for the Size Measured — Picked the smallest mass because the question was read as asking for less than \\(604\\), and \\(90\\) is the lightest.",
        "remediation": "The question asks for greater, and \\(90\\) has only two digits, so it is less than \\(604\\)."
      },
      {
        "misconceptionId": "G4-STOPPED:r3-C",
        "description": "Chose \\(600\\) grams",
        "rootCause": "Last Step Missing (Stopped Too Soon) — Compared the hundreds only, saw \\(6\\) hundreds in both numbers, and stopped there.",
        "remediation": "The tens and ones still decide, and \\(600\\) has \\(0\\) tens and \\(0\\) ones, so it is less than \\(604\\)."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:r3-D",
        "description": "Chose \\(460\\) grams",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Compared the tens digits only, and \\(6\\) tens is more than \\(0\\) tens.",
        "remediation": "The hundreds digits decide first, and \\(4\\) hundreds is less than \\(6\\) hundreds."
      }
    ]
  },
  {
    "itemId": "r4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Reading, ordering and rounding measurements",
    "question": "A rope seller measures a coil of rope as \\(6.8\\) metres. The shop writes the length to the nearest whole metre. What does the shop write?",
    "options": [
      {
        "text": "\\(6\\) metres",
        "correct": false,
        "feedback": "Chose \\(6\\) metres. Rounded down by cutting off the \\(0.8\\), but a tenths digit of \\(8\\) rounds up. \\(6.8\\) rounds up to \\(7\\).",
        "misconceptionId": "G4-ROUND:r4-A"
      },
      {
        "text": "\\(10\\) metres",
        "correct": false,
        "feedback": "Chose \\(10\\) metres. Rounded to the nearest ten instead of the nearest whole metre, because \\(6.8\\) is closer to \\(10\\) than to \\(0\\). The nearest whole metre to \\(6.8\\) is \\(7\\).",
        "misconceptionId": "G4-ROUND:r4-B"
      },
      {
        "text": "\\(7\\) metres",
        "correct": true,
        "feedback": "Correct. The tenths digit is \\(8\\), which is \\(5\\) or more, so \\(6.8\\) rounds up to \\(7\\)."
      },
      {
        "text": "\\(14\\) metres",
        "correct": false,
        "feedback": "Chose \\(14\\) metres. Added the \\(6\\) and the \\(8\\) from \\(6.8\\), \\(6 + 8 = 14\\), instead of rounding. The tenths digit \\(8\\) decides that \\(6.8\\) rounds up to \\(7\\).",
        "misconceptionId": "G4-ROUND:r4-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for rounding a decimal measure to the nearest whole unit.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-ROUND:r4-A",
        "description": "Chose \\(6\\) metres",
        "rootCause": "Rounding or Significant Figures Error — Rounded down by cutting off the \\(0.8\\), but a tenths digit of \\(8\\) rounds up.",
        "remediation": "\\(6.8\\) rounds up to \\(7\\)."
      },
      {
        "misconceptionId": "G4-ROUND:r4-B",
        "description": "Chose \\(10\\) metres",
        "rootCause": "Rounding or Significant Figures Error — Rounded to the nearest ten instead of the nearest whole metre, because \\(6.8\\) is closer to \\(10\\) than to \\(0\\).",
        "remediation": "The nearest whole metre to \\(6.8\\) is \\(7\\)."
      },
      {
        "misconceptionId": "G4-ROUND:r4-D",
        "description": "Chose \\(14\\) metres",
        "rootCause": "Rounding or Significant Figures Error — Added the \\(6\\) and the \\(8\\) from \\(6.8\\), \\(6 + 8 = 14\\), instead of rounding.",
        "remediation": "The tenths digit \\(8\\) decides that \\(6.8\\) rounds up to \\(7\\)."
      }
    ]
  },
  {
    "itemId": "r5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Capacity",
    "question": "The bar shown is the level of cooking oil in a bottle, standing against the scale on the side of the bottle. Each step is \\(50\\) millilitres. How much oil is in the bottle?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 190 268\" width=\"190\" height=\"268\" role=\"img\" aria-label=\"A vertical bar with a scale beside it; its scale runs from 0 to 500 millilitres in 10 equal steps, each step being 50 millilitres, with a number printed at every 5 steps, and the bar is filled to a level to be read from the scale\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A vertical bar with a scale beside it; its scale runs from 0 to 500 millilitres in 10 equal steps, each step being 50 millilitres, with a number printed at every 5 steps, and the bar is filled to a level to be read from the scale</title>\n<defs>\n<pattern id=\"h1\" patternUnits=\"userSpaceOnUse\" width=\"8\" height=\"8\"><line x1=\"0\" y1=\"8\" x2=\"8\" y2=\"0\" stroke=\"#111314\" stroke-width=\"1.4\"/></pattern>\n</defs>\n<rect width=\"190\" height=\"268\" rx=\"10\" fill=\"#ffffff\"/>\n<g class=\"fig fig-vbar\" data-fig=\"-\">\n<rect class=\"vessel\" x=\"30.00\" y=\"14.00\" width=\"44.00\" height=\"220.00\" fill=\"#ffffff\"/>\n<rect class=\"bar\" x=\"30.00\" y=\"36.00\" width=\"44.00\" height=\"198.00\" fill=\"#fdc57e\"/>\n<rect class=\"hatch\" x=\"30.00\" y=\"36.00\" width=\"44.00\" height=\"198.00\" fill=\"url(#h1)\"/>\n<rect class=\"frame\" x=\"30.00\" y=\"14.00\" width=\"44.00\" height=\"220.00\" fill=\"none\" stroke=\"#111314\" stroke-width=\"3\"/>\n<line class=\"tick t-num\" x1=\"74.00\" y1=\"234.00\" x2=\"94.00\" y2=\"234.00\" stroke=\"#111314\" stroke-width=\"2.2\"/>\n<line class=\"tick t-min\" x1=\"74.00\" y1=\"212.00\" x2=\"82.00\" y2=\"212.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-min\" x1=\"74.00\" y1=\"190.00\" x2=\"82.00\" y2=\"190.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-min\" x1=\"74.00\" y1=\"168.00\" x2=\"82.00\" y2=\"168.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-min\" x1=\"74.00\" y1=\"146.00\" x2=\"82.00\" y2=\"146.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-num\" x1=\"74.00\" y1=\"124.00\" x2=\"94.00\" y2=\"124.00\" stroke=\"#111314\" stroke-width=\"2.2\"/>\n<line class=\"tick t-min\" x1=\"74.00\" y1=\"102.00\" x2=\"82.00\" y2=\"102.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-min\" x1=\"74.00\" y1=\"80.00\" x2=\"82.00\" y2=\"80.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-min\" x1=\"74.00\" y1=\"58.00\" x2=\"82.00\" y2=\"58.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-min\" x1=\"74.00\" y1=\"36.00\" x2=\"82.00\" y2=\"36.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-num\" x1=\"74.00\" y1=\"14.00\" x2=\"94.00\" y2=\"14.00\" stroke=\"#111314\" stroke-width=\"2.2\"/>\n<text class=\"numeral\" x=\"99.00\" y=\"238.90\" text-anchor=\"start\" font-size=\"14\" font-weight=\"700\" fill=\"#111314\">0</text>\n<text class=\"numeral\" x=\"99.00\" y=\"128.90\" text-anchor=\"start\" font-size=\"14\" font-weight=\"700\" fill=\"#111314\">250</text>\n<text class=\"numeral\" x=\"99.00\" y=\"18.90\" text-anchor=\"start\" font-size=\"14\" font-weight=\"700\" fill=\"#111314\">500</text>\n<text class=\"unit\" x=\"52.00\" y=\"260.00\" text-anchor=\"middle\" font-size=\"14\" fill=\"#111314\">millilitres</text>\n</g>\n</svg></div>",
    "options": [
      {
        "text": "\\(500\\) millilitres",
        "correct": false,
        "feedback": "Chose \\(500\\) millilitres. Wrote down the largest number on the scale, as the oil is almost at the top, but the level is \\(1\\) step below the top mark: \\(500 − 50 = 450\\).",
        "misconceptionId": "G4-INSTRUMENT:r5-A"
      },
      {
        "text": "\\(450\\) millilitres",
        "correct": true,
        "feedback": "Correct. The oil is \\(9\\) steps above \\(0\\) and each step is \\(50\\) ml, so \\(9 × 50 = 450\\) ml."
      },
      {
        "text": "\\(50\\) millilitres",
        "correct": false,
        "feedback": "Chose \\(50\\) millilitres. Measured down from the top mark and gave that gap of \\(1\\) step as the amount of oil, but oil is measured up from \\(0\\): \\(9\\) steps of \\(50\\) make \\(450\\) millilitres.",
        "misconceptionId": "G4-INSTRUMENT:r5-C"
      },
      {
        "text": "\\(400\\) millilitres",
        "correct": false,
        "feedback": "Chose \\(400\\) millilitres. Took the level for \\(8\\) steps by missing the top step of the oil, so \\(8 × 50 = 400\\); there are \\(9\\) steps, so \\(9 × 50 = 450\\).",
        "misconceptionId": "G4-INSTRUMENT:r5-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for reading a jug scale by counting steps and multiplying by the step size.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-INSTRUMENT:r5-A",
        "description": "Chose \\(500\\) millilitres",
        "rootCause": "Ruler, Jug or Dial Misread (Step Value in Units) — Wrote down the largest number on the scale, as the oil is almost at the top, but the level is \\(1\\) step below the top mark: \\(500 − 50 = 450\\).",
        "remediation": "Find what one step between marks is worth, then count the steps from a printed number up to the end, the needle or the surface."
      },
      {
        "misconceptionId": "G4-INSTRUMENT:r5-C",
        "description": "Chose \\(50\\) millilitres",
        "rootCause": "Ruler, Jug or Dial Misread (Step Value in Units) — Measured down from the top mark and gave that gap of \\(1\\) step as the amount of oil, but oil is measured up from \\(0\\): \\(9\\) steps of \\(50\\) make \\(450\\) millilitres.",
        "remediation": "Find what one step between marks is worth, then count the steps from a printed number up to the end, the needle or the surface."
      },
      {
        "misconceptionId": "G4-INSTRUMENT:r5-D",
        "description": "Chose \\(400\\) millilitres",
        "rootCause": "Ruler, Jug or Dial Misread (Step Value in Units) — Took the level for \\(8\\) steps by missing the top step of the oil, so \\(8 × 50 = 400\\); there are \\(9\\) steps, so \\(9 × 50 = 450\\).",
        "remediation": "Find what one step between marks is worth, then count the steps from a printed number up to the end, the needle or the surface."
      }
    ]
  },
  {
    "itemId": "r6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Measure problems",
    "question": "A shopkeeper sells sugar at ₹ \\(26\\) for each kilogram. How much do \\(8\\) kilograms of sugar cost?",
    "options": [
      {
        "text": "₹ \\(34\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(34\\). Found \\(26 + 8\\) by adding the price and the weight, but the cost is the price taken \\(8\\) times: \\(8 × 26 = 208\\).",
        "misconceptionId": "G4-WRONGOP:r6-A"
      },
      {
        "text": "₹ \\(168\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(168\\). Forgot the carried \\(4\\) tens: \\(8 × 6 = 48\\) gives \\(8\\) and carry \\(4\\), and the tens column was \\(8 × 2 = 16\\), so \\(168\\); adding the carry gives \\(16 + 4 = 20\\) tens, which is \\(208\\).",
        "misconceptionId": "G4-CARRY:r6-B"
      },
      {
        "text": "₹ \\(182\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(182\\). Counted on in steps of ₹ \\(26\\) only \\(7\\) times, one kilogram short, giving \\(7 × 26 = 182\\), but there are \\(8\\) kilograms, so \\(8 × 26 = 208\\).",
        "misconceptionId": "G4-INCOMPLETE:r6-C"
      },
      {
        "text": "₹ \\(208\\)",
        "correct": true,
        "feedback": "Correct. Eight kilograms at ₹ \\(26\\) each: \\(8 × 26 = 8 × 20 + 8 × 6 = 160 + 48 = 208\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for multiplying a two-digit price for each kilogram by a number of kilograms.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-WRONGOP:r6-A",
        "description": "Chose ₹ \\(34\\)",
        "rootCause": "Wrong Operation Substituted — Found \\(26 + 8\\) by adding the price and the weight, but the cost is the price taken \\(8\\) times: \\(8 × 26 = 208\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G4-CARRY:r6-B",
        "description": "Chose ₹ \\(168\\)",
        "rootCause": "Carry Missed or Doubled When Adding — Forgot the carried \\(4\\) tens: \\(8 × 6 = 48\\) gives \\(8\\) and carry \\(4\\), and the tens column was \\(8 × 2 = 16\\), so \\(168\\); adding the carry gives \\(16 + 4 = 20\\) tens, which is \\(208\\).",
        "remediation": "When a column makes 10 or more, write the ones and carry one ten into the next column, exactly once."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:r6-C",
        "description": "Chose ₹ \\(182\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Counted on in steps of ₹ \\(26\\) only \\(7\\) times, one kilogram short, giving \\(7 × 26 = 182\\), but there are \\(8\\) kilograms, so \\(8 × 26 = 208\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "r7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Length",
    "question": "A carpenter saws a plank as long as the bar shown, which lies along a tape. Each step is \\(5\\) centimetres. How long is the sawn plank?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 600 142\" width=\"600\" height=\"142\" role=\"img\" aria-label=\"A horizontal bar with a scale along it; its scale runs from 0 to 300 centimetres in 60 equal steps, each step being 5 centimetres, with a number printed at every 4 steps, and the bar is filled to a level to be read from the scale\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A horizontal bar with a scale along it; its scale runs from 0 to 300 centimetres in 60 equal steps, each step being 5 centimetres, with a number printed at every 4 steps, and the bar is filled to a level to be read from the scale</title>\n<defs>\n<pattern id=\"h1\" patternUnits=\"userSpaceOnUse\" width=\"8\" height=\"8\"><line x1=\"0\" y1=\"8\" x2=\"8\" y2=\"0\" stroke=\"#111314\" stroke-width=\"1.4\"/></pattern>\n</defs>\n<rect width=\"600\" height=\"142\" rx=\"10\" fill=\"#ffffff\"/>\n<g class=\"fig fig-hbar\" data-fig=\"-\">\n<rect class=\"track\" x=\"40.00\" y=\"30.00\" width=\"540.00\" height=\"44.00\" fill=\"#ffffff\"/>\n<rect class=\"bar\" x=\"40.00\" y=\"30.00\" width=\"171.00\" height=\"44.00\" fill=\"#fdc57e\"/>\n<rect class=\"hatch\" x=\"40.00\" y=\"30.00\" width=\"171.00\" height=\"44.00\" fill=\"url(#h1)\"/>\n<rect class=\"frame\" x=\"40.00\" y=\"30.00\" width=\"540.00\" height=\"44.00\" fill=\"none\" stroke=\"#111314\" stroke-width=\"3\"/>\n<line class=\"tick t-num\" x1=\"40.00\" y1=\"74.00\" x2=\"40.00\" y2=\"94.00\" stroke=\"#111314\" stroke-width=\"2.2\"/>\n<line class=\"tick t-min\" x1=\"49.00\" y1=\"74.00\" x2=\"49.00\" y2=\"82.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-mid\" x1=\"58.00\" y1=\"74.00\" x2=\"58.00\" y2=\"88.00\" stroke=\"#111314\" stroke-width=\"1.8\"/>\n<line class=\"tick t-min\" x1=\"67.00\" y1=\"74.00\" x2=\"67.00\" y2=\"82.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-num\" x1=\"76.00\" y1=\"74.00\" x2=\"76.00\" y2=\"94.00\" stroke=\"#111314\" stroke-width=\"2.2\"/>\n<line class=\"tick t-min\" x1=\"85.00\" y1=\"74.00\" x2=\"85.00\" y2=\"82.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-mid\" x1=\"94.00\" y1=\"74.00\" x2=\"94.00\" y2=\"88.00\" stroke=\"#111314\" stroke-width=\"1.8\"/>\n<line class=\"tick t-min\" x1=\"103.00\" y1=\"74.00\" x2=\"103.00\" y2=\"82.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-num\" x1=\"112.00\" y1=\"74.00\" x2=\"112.00\" y2=\"94.00\" stroke=\"#111314\" stroke-width=\"2.2\"/>\n<line class=\"tick t-min\" x1=\"121.00\" y1=\"74.00\" x2=\"121.00\" y2=\"82.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-mid\" x1=\"130.00\" y1=\"74.00\" x2=\"130.00\" y2=\"88.00\" stroke=\"#111314\" stroke-width=\"1.8\"/>\n<line class=\"tick t-min\" x1=\"139.00\" y1=\"74.00\" x2=\"139.00\" y2=\"82.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-num\" x1=\"148.00\" y1=\"74.00\" x2=\"148.00\" y2=\"94.00\" stroke=\"#111314\" stroke-width=\"2.2\"/>\n<line class=\"tick t-min\" x1=\"157.00\" y1=\"74.00\" x2=\"157.00\" y2=\"82.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-mid\" x1=\"166.00\" y1=\"74.00\" x2=\"166.00\" y2=\"88.00\" stroke=\"#111314\" stroke-width=\"1.8\"/>\n<line class=\"tick t-min\" x1=\"175.00\" y1=\"74.00\" x2=\"175.00\" y2=\"82.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-num\" x1=\"184.00\" y1=\"74.00\" x2=\"184.00\" y2=\"94.00\" stroke=\"#111314\" stroke-width=\"2.2\"/>\n<line class=\"tick t-min\" x1=\"193.00\" y1=\"74.00\" x2=\"193.00\" y2=\"82.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-mid\" x1=\"202.00\" y1=\"74.00\" x2=\"202.00\" y2=\"88.00\" stroke=\"#111314\" stroke-width=\"1.8\"/>\n<line class=\"tick t-min\" x1=\"211.00\" y1=\"74.00\" x2=\"211.00\" y2=\"82.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-num\" x1=\"220.00\" y1=\"74.00\" x2=\"220.00\" y2=\"94.00\" stroke=\"#111314\" stroke-width=\"2.2\"/>\n<line class=\"tick t-min\" x1=\"229.00\" y1=\"74.00\" x2=\"229.00\" y2=\"82.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-mid\" x1=\"238.00\" y1=\"74.00\" x2=\"238.00\" y2=\"88.00\" stroke=\"#111314\" stroke-width=\"1.8\"/>\n<line class=\"tick t-min\" x1=\"247.00\" y1=\"74.00\" x2=\"247.00\" y2=\"82.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-num\" x1=\"256.00\" y1=\"74.00\" x2=\"256.00\" y2=\"94.00\" stroke=\"#111314\" stroke-width=\"2.2\"/>\n<line class=\"tick t-min\" x1=\"265.00\" y1=\"74.00\" x2=\"265.00\" y2=\"82.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-mid\" x1=\"274.00\" y1=\"74.00\" x2=\"274.00\" y2=\"88.00\" stroke=\"#111314\" stroke-width=\"1.8\"/>\n<line class=\"tick t-min\" x1=\"283.00\" y1=\"74.00\" x2=\"283.00\" y2=\"82.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-num\" x1=\"292.00\" y1=\"74.00\" x2=\"292.00\" y2=\"94.00\" stroke=\"#111314\" stroke-width=\"2.2\"/>\n<line class=\"tick t-min\" x1=\"301.00\" y1=\"74.00\" x2=\"301.00\" y2=\"82.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-mid\" x1=\"310.00\" y1=\"74.00\" x2=\"310.00\" y2=\"88.00\" stroke=\"#111314\" stroke-width=\"1.8\"/>\n<line class=\"tick t-min\" x1=\"319.00\" y1=\"74.00\" x2=\"319.00\" y2=\"82.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-num\" x1=\"328.00\" y1=\"74.00\" x2=\"328.00\" y2=\"94.00\" stroke=\"#111314\" stroke-width=\"2.2\"/>\n<line class=\"tick t-min\" x1=\"337.00\" y1=\"74.00\" x2=\"337.00\" y2=\"82.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-mid\" x1=\"346.00\" y1=\"74.00\" x2=\"346.00\" y2=\"88.00\" stroke=\"#111314\" stroke-width=\"1.8\"/>\n<line class=\"tick t-min\" x1=\"355.00\" y1=\"74.00\" x2=\"355.00\" y2=\"82.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-num\" x1=\"364.00\" y1=\"74.00\" x2=\"364.00\" y2=\"94.00\" stroke=\"#111314\" stroke-width=\"2.2\"/>\n<line class=\"tick t-min\" x1=\"373.00\" y1=\"74.00\" x2=\"373.00\" y2=\"82.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-mid\" x1=\"382.00\" y1=\"74.00\" x2=\"382.00\" y2=\"88.00\" stroke=\"#111314\" stroke-width=\"1.8\"/>\n<line class=\"tick t-min\" x1=\"391.00\" y1=\"74.00\" x2=\"391.00\" y2=\"82.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-num\" x1=\"400.00\" y1=\"74.00\" x2=\"400.00\" y2=\"94.00\" stroke=\"#111314\" stroke-width=\"2.2\"/>\n<line class=\"tick t-min\" x1=\"409.00\" y1=\"74.00\" x2=\"409.00\" y2=\"82.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-mid\" x1=\"418.00\" y1=\"74.00\" x2=\"418.00\" y2=\"88.00\" stroke=\"#111314\" stroke-width=\"1.8\"/>\n<line class=\"tick t-min\" x1=\"427.00\" y1=\"74.00\" x2=\"427.00\" y2=\"82.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-num\" x1=\"436.00\" y1=\"74.00\" x2=\"436.00\" y2=\"94.00\" stroke=\"#111314\" stroke-width=\"2.2\"/>\n<line class=\"tick t-min\" x1=\"445.00\" y1=\"74.00\" x2=\"445.00\" y2=\"82.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-mid\" x1=\"454.00\" y1=\"74.00\" x2=\"454.00\" y2=\"88.00\" stroke=\"#111314\" stroke-width=\"1.8\"/>\n<line class=\"tick t-min\" x1=\"463.00\" y1=\"74.00\" x2=\"463.00\" y2=\"82.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-num\" x1=\"472.00\" y1=\"74.00\" x2=\"472.00\" y2=\"94.00\" stroke=\"#111314\" stroke-width=\"2.2\"/>\n<line class=\"tick t-min\" x1=\"481.00\" y1=\"74.00\" x2=\"481.00\" y2=\"82.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-mid\" x1=\"490.00\" y1=\"74.00\" x2=\"490.00\" y2=\"88.00\" stroke=\"#111314\" stroke-width=\"1.8\"/>\n<line class=\"tick t-min\" x1=\"499.00\" y1=\"74.00\" x2=\"499.00\" y2=\"82.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-num\" x1=\"508.00\" y1=\"74.00\" x2=\"508.00\" y2=\"94.00\" stroke=\"#111314\" stroke-width=\"2.2\"/>\n<line class=\"tick t-min\" x1=\"517.00\" y1=\"74.00\" x2=\"517.00\" y2=\"82.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-mid\" x1=\"526.00\" y1=\"74.00\" x2=\"526.00\" y2=\"88.00\" stroke=\"#111314\" stroke-width=\"1.8\"/>\n<line class=\"tick t-min\" x1=\"535.00\" y1=\"74.00\" x2=\"535.00\" y2=\"82.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-num\" x1=\"544.00\" y1=\"74.00\" x2=\"544.00\" y2=\"94.00\" stroke=\"#111314\" stroke-width=\"2.2\"/>\n<line class=\"tick t-min\" x1=\"553.00\" y1=\"74.00\" x2=\"553.00\" y2=\"82.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-mid\" x1=\"562.00\" y1=\"74.00\" x2=\"562.00\" y2=\"88.00\" stroke=\"#111314\" stroke-width=\"1.8\"/>\n<line class=\"tick t-min\" x1=\"571.00\" y1=\"74.00\" x2=\"571.00\" y2=\"82.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-num\" x1=\"580.00\" y1=\"74.00\" x2=\"580.00\" y2=\"94.00\" stroke=\"#111314\" stroke-width=\"2.2\"/>\n<text class=\"numeral\" x=\"40.00\" y=\"110.00\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"#111314\">0</text>\n<text class=\"numeral\" x=\"76.00\" y=\"110.00\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"#111314\">20</text>\n<text class=\"numeral\" x=\"112.00\" y=\"110.00\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"#111314\">40</text>\n<text class=\"numeral\" x=\"148.00\" y=\"110.00\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"#111314\">60</text>\n<text class=\"numeral\" x=\"184.00\" y=\"110.00\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"#111314\">80</text>\n<text class=\"numeral\" x=\"220.00\" y=\"110.00\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"#111314\">100</text>\n<text class=\"numeral\" x=\"256.00\" y=\"110.00\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"#111314\">120</text>\n<text class=\"numeral\" x=\"292.00\" y=\"110.00\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"#111314\">140</text>\n<text class=\"numeral\" x=\"328.00\" y=\"110.00\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"#111314\">160</text>\n<text class=\"numeral\" x=\"364.00\" y=\"110.00\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"#111314\">180</text>\n<text class=\"numeral\" x=\"400.00\" y=\"110.00\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"#111314\">200</text>\n<text class=\"numeral\" x=\"436.00\" y=\"110.00\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"#111314\">220</text>\n<text class=\"numeral\" x=\"472.00\" y=\"110.00\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"#111314\">240</text>\n<text class=\"numeral\" x=\"508.00\" y=\"110.00\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"#111314\">260</text>\n<text class=\"numeral\" x=\"544.00\" y=\"110.00\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"#111314\">280</text>\n<text class=\"numeral\" x=\"580.00\" y=\"110.00\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"#111314\">300</text>\n<text class=\"unit\" x=\"580.00\" y=\"130.00\" text-anchor=\"end\" font-size=\"14\" fill=\"#111314\">centimetres</text>\n</g>\n</svg></div>",
    "options": [
      {
        "text": "\\(100\\) centimetres",
        "correct": false,
        "feedback": "Chose \\(100\\) centimetres. Counted \\(20\\) marks from \\(0\\) up to the end of the bar and multiplied by \\(5\\), but the end is \\(19\\) steps up. \\(20 × 5 = 100\\), while \\(19 × 5 = 95\\) cm.",
        "misconceptionId": "G4-INSTRUMENT:r7-A"
      },
      {
        "text": "\\(45\\) centimetres",
        "correct": false,
        "feedback": "Chose \\(45\\) centimetres. Multiplied only the \\(9\\) ones of \\(19\\) by \\(5\\) and left out the \\(1\\) ten. \\(9 × 5 = 45\\), but the ten counts too: \\(10 × 5 = 50\\), and \\(45 + 50 = 95\\) cm.",
        "misconceptionId": "G4-INCOMPLETE:r7-B"
      },
      {
        "text": "\\(95\\) centimetres",
        "correct": true,
        "feedback": "Correct. The end of the bar is \\(19\\) steps above \\(0\\) and each step is \\(5\\) centimetres, so \\(19 × 5 = 95\\) cm."
      },
      {
        "text": "\\(205\\) centimetres",
        "correct": false,
        "feedback": "Chose \\(205\\) centimetres. Took the \\(95\\) centimetres away from the top mark of the scale, which is \\(300\\), so it measured from the wrong end. \\(300 − 95 = 205\\), but the plank is read up from \\(0\\): \\(95\\) cm.",
        "misconceptionId": "G4-INSTRUMENT:r7-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for turning a count of steps into a length.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-INSTRUMENT:r7-A",
        "description": "Chose \\(100\\) centimetres",
        "rootCause": "Ruler, Jug or Dial Misread (Step Value in Units) — Counted \\(20\\) marks from \\(0\\) up to the end of the bar and multiplied by \\(5\\), but the end is \\(19\\) steps up.",
        "remediation": "\\(20 × 5 = 100\\), while \\(19 × 5 = 95\\) cm."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:r7-B",
        "description": "Chose \\(45\\) centimetres",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Multiplied only the \\(9\\) ones of \\(19\\) by \\(5\\) and left out the \\(1\\) ten.",
        "remediation": "\\(9 × 5 = 45\\), but the ten counts too: \\(10 × 5 = 50\\), and \\(45 + 50 = 95\\) cm."
      },
      {
        "misconceptionId": "G4-INSTRUMENT:r7-D",
        "description": "Chose \\(205\\) centimetres",
        "rootCause": "Ruler, Jug or Dial Misread (Step Value in Units) — Took the \\(95\\) centimetres away from the top mark of the scale, which is \\(300\\), so it measured from the wrong end.",
        "remediation": "\\(300 − 95 = 205\\), but the plank is read up from \\(0\\): \\(95\\) cm."
      }
    ]
  },
  {
    "itemId": "r8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Converting between units",
    "question": "A builder's plan shows a wall as \\(7\\) metres long. The builder's tape is marked in centimetres. Which length on the tape is the same as \\(7\\) metres?",
    "options": [
      {
        "text": "\\(700\\) centimetres",
        "correct": true,
        "feedback": "Correct. \\(1\\) metre is \\(100\\) centimetres, so \\(7 × 100 = 700\\)."
      },
      {
        "text": "\\(7\\) centimetres",
        "correct": false,
        "feedback": "Chose \\(7\\) centimetres. Read the number \\(7\\) again and changed only the unit word, so nothing was converted. \\(7 × 100 = 700\\).",
        "misconceptionId": "G4-UNITCHOICE:r8-B"
      },
      {
        "text": "\\(7100\\) centimetres",
        "correct": false,
        "feedback": "Chose \\(7100\\) centimetres. Wrote \\(7\\) and then the \\(100\\) beside it, instead of multiplying \\(7\\) by \\(100\\). \\(7 × 100 = 700\\).",
        "misconceptionId": "G4-UNITCONV:r8-C"
      },
      {
        "text": "\\(0.7\\) centimetres",
        "correct": false,
        "feedback": "Chose \\(0.7\\) centimetres. Divided \\(7\\) by \\(10\\) instead of multiplying, so the number got smaller. A centimetre is a smaller unit than a metre, so more are needed: \\(7 × 100 = 700\\).",
        "misconceptionId": "G4-UNITCONV:r8-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for changing metres to centimetres.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-UNITCHOICE:r8-B",
        "description": "Chose \\(7\\) centimetres",
        "rootCause": "Unsuitable Unit Chosen for the Size Measured — Read the number \\(7\\) again and changed only the unit word, so nothing was converted.",
        "remediation": "\\(7 × 100 = 700\\)."
      },
      {
        "misconceptionId": "G4-UNITCONV:r8-C",
        "description": "Chose \\(7100\\) centimetres",
        "rootCause": "Unit Conversion Error (Multiplied by 10, 100 or 1000 Wrongly) — Wrote \\(7\\) and then the \\(100\\) beside it, instead of multiplying \\(7\\) by \\(100\\).",
        "remediation": "\\(7 × 100 = 700\\)."
      },
      {
        "misconceptionId": "G4-UNITCONV:r8-D",
        "description": "Chose \\(0.7\\) centimetres",
        "rootCause": "Unit Conversion Error (Multiplied by 10, 100 or 1000 Wrongly) — Divided \\(7\\) by \\(10\\) instead of multiplying, so the number got smaller.",
        "remediation": "A centimetre is a smaller unit than a metre, so more are needed: \\(7 × 100 = 700\\)."
      }
    ]
  },
  {
    "itemId": "r9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Mass",
    "question": "A parcel at the post office holds three school books. Which mass could the parcel have?",
    "options": [
      {
        "text": "\\(300\\) kilograms",
        "correct": false,
        "feedback": "Chose \\(300\\) kilograms. Kept the unit kilograms but made the number a hundred times too big, \\(3 × 100 = 300\\). A post office could not lift that parcel by hand, and three books weigh \\(3\\) kilograms.",
        "misconceptionId": "G4-UNITCONV:r9-A"
      },
      {
        "text": "\\(3\\) grams",
        "correct": false,
        "feedback": "Chose \\(3\\) grams. Used the right number with the small unit grams. Three grams is the mass of a few grains of rice, and three books weigh \\(3\\) kilograms.",
        "misconceptionId": "G4-UNITCONV:r9-B"
      },
      {
        "text": "\\(3\\) kilograms",
        "correct": true,
        "feedback": "Correct. Three school books weigh a few kilograms together, so \\(3\\) kilograms is sensible."
      },
      {
        "text": "\\(30\\) grams",
        "correct": false,
        "feedback": "Chose \\(30\\) grams. Used grams and also made the number ten times too big, \\(3 × 10 = 30\\). Three books weigh much more than a letter, so grams are too small.",
        "misconceptionId": "G4-WRONGOP:r9-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for estimating the mass of a school bag.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-UNITCONV:r9-A",
        "description": "Chose \\(300\\) kilograms",
        "rootCause": "Unit Conversion Error (Multiplied by 10, 100 or 1000 Wrongly) — Kept the unit kilograms but made the number a hundred times too big, \\(3 × 100 = 300\\).",
        "remediation": "A post office could not lift that parcel by hand, and three books weigh \\(3\\) kilograms."
      },
      {
        "misconceptionId": "G4-UNITCONV:r9-B",
        "description": "Chose \\(3\\) grams",
        "rootCause": "Unit Conversion Error (Multiplied by 10, 100 or 1000 Wrongly) — Used the right number with the small unit grams.",
        "remediation": "Three grams is the mass of a few grains of rice, and three books weigh \\(3\\) kilograms."
      },
      {
        "misconceptionId": "G4-WRONGOP:r9-D",
        "description": "Chose \\(30\\) grams",
        "rootCause": "Wrong Operation Substituted — Used grams and also made the number ten times too big, \\(3 × 10 = 30\\).",
        "remediation": "Three books weigh much more than a letter, so grams are too small."
      }
    ]
  },
  {
    "itemId": "r10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Reading, ordering and rounding measurements",
    "question": "The bar shown is a close-up of one part of the scale on a measuring cylinder, and the filled part shows the liquid. One step is \\(1\\) millilitre. Which reading does the liquid show?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 190 268\" width=\"190\" height=\"268\" role=\"img\" aria-label=\"A vertical bar with a scale beside it; its scale runs from 300 to 310 millilitres in 10 equal steps, each step being 1 millilitre, with a number printed at every 5 steps, and the bar is filled to a level to be read from the scale\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A vertical bar with a scale beside it; its scale runs from 300 to 310 millilitres in 10 equal steps, each step being 1 millilitre, with a number printed at every 5 steps, and the bar is filled to a level to be read from the scale</title>\n<defs>\n<pattern id=\"h1\" patternUnits=\"userSpaceOnUse\" width=\"8\" height=\"8\"><line x1=\"0\" y1=\"8\" x2=\"8\" y2=\"0\" stroke=\"#111314\" stroke-width=\"1.4\"/></pattern>\n</defs>\n<rect width=\"190\" height=\"268\" rx=\"10\" fill=\"#ffffff\"/>\n<g class=\"fig fig-vbar\" data-fig=\"-\">\n<rect class=\"vessel\" x=\"30.00\" y=\"14.00\" width=\"44.00\" height=\"220.00\" fill=\"#ffffff\"/>\n<rect class=\"bar\" x=\"30.00\" y=\"102.00\" width=\"44.00\" height=\"132.00\" fill=\"#fbe6a0\"/>\n<rect class=\"hatch\" x=\"30.00\" y=\"102.00\" width=\"44.00\" height=\"132.00\" fill=\"url(#h1)\"/>\n<rect class=\"frame\" x=\"30.00\" y=\"14.00\" width=\"44.00\" height=\"220.00\" fill=\"none\" stroke=\"#111314\" stroke-width=\"3\"/>\n<line class=\"tick t-num\" x1=\"74.00\" y1=\"234.00\" x2=\"94.00\" y2=\"234.00\" stroke=\"#111314\" stroke-width=\"2.2\"/>\n<line class=\"tick t-min\" x1=\"74.00\" y1=\"212.00\" x2=\"82.00\" y2=\"212.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-min\" x1=\"74.00\" y1=\"190.00\" x2=\"82.00\" y2=\"190.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-min\" x1=\"74.00\" y1=\"168.00\" x2=\"82.00\" y2=\"168.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-min\" x1=\"74.00\" y1=\"146.00\" x2=\"82.00\" y2=\"146.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-num\" x1=\"74.00\" y1=\"124.00\" x2=\"94.00\" y2=\"124.00\" stroke=\"#111314\" stroke-width=\"2.2\"/>\n<line class=\"tick t-min\" x1=\"74.00\" y1=\"102.00\" x2=\"82.00\" y2=\"102.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-min\" x1=\"74.00\" y1=\"80.00\" x2=\"82.00\" y2=\"80.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-min\" x1=\"74.00\" y1=\"58.00\" x2=\"82.00\" y2=\"58.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-min\" x1=\"74.00\" y1=\"36.00\" x2=\"82.00\" y2=\"36.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-num\" x1=\"74.00\" y1=\"14.00\" x2=\"94.00\" y2=\"14.00\" stroke=\"#111314\" stroke-width=\"2.2\"/>\n<text class=\"numeral\" x=\"99.00\" y=\"238.90\" text-anchor=\"start\" font-size=\"14\" font-weight=\"700\" fill=\"#111314\">300</text>\n<text class=\"numeral\" x=\"99.00\" y=\"128.90\" text-anchor=\"start\" font-size=\"14\" font-weight=\"700\" fill=\"#111314\">305</text>\n<text class=\"numeral\" x=\"99.00\" y=\"18.90\" text-anchor=\"start\" font-size=\"14\" font-weight=\"700\" fill=\"#111314\">310</text>\n<text class=\"unit\" x=\"52.00\" y=\"260.00\" text-anchor=\"middle\" font-size=\"14\" fill=\"#111314\">millilitres</text>\n</g>\n</svg></div>",
    "options": [
      {
        "text": "\\(305\\) millilitres",
        "correct": false,
        "feedback": "Chose \\(305\\) millilitres. Read the last printed number below the liquid level, \\(305\\), and did not count the step above it. The level is \\(6\\) steps above \\(300\\), so \\(300 + 6 = 306\\).",
        "misconceptionId": "G4-INSTRUMENT:r10-A"
      },
      {
        "text": "\\(306\\) millilitres",
        "correct": true,
        "feedback": "Correct. The liquid is \\(6\\) steps above \\(300\\) and each step is \\(1\\) ml, so \\(300 + 6 = 306\\) ml."
      },
      {
        "text": "\\(307\\) millilitres",
        "correct": false,
        "feedback": "Chose \\(307\\) millilitres. Counted the marks from \\(300\\) up to the liquid level as \\(7\\) marks, counting the \\(300\\), and added \\(7\\) to \\(300\\), but the level is \\(6\\) steps above \\(300\\), not \\(7\\) marks. \\(300 + 6 = 306\\).",
        "misconceptionId": "G4-INSTRUMENT:r10-C"
      },
      {
        "text": "\\(310\\) millilitres",
        "correct": false,
        "feedback": "Chose \\(310\\) millilitres. Read the printed number just after the liquid level, \\(310\\), but the liquid has not reached it. The level is \\(6\\) steps above \\(300\\), so \\(300 + 6 = 306\\).",
        "misconceptionId": "G4-INSTRUMENT:r10-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for reading a scale that starts above zero.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-INSTRUMENT:r10-A",
        "description": "Chose \\(305\\) millilitres",
        "rootCause": "Ruler, Jug or Dial Misread (Step Value in Units) — Read the last printed number below the liquid level, \\(305\\), and did not count the step above it.",
        "remediation": "The level is \\(6\\) steps above \\(300\\), so \\(300 + 6 = 306\\)."
      },
      {
        "misconceptionId": "G4-INSTRUMENT:r10-C",
        "description": "Chose \\(307\\) millilitres",
        "rootCause": "Ruler, Jug or Dial Misread (Step Value in Units) — Counted the marks from \\(300\\) up to the liquid level as \\(7\\) marks, counting the \\(300\\), and added \\(7\\) to \\(300\\), but the level is \\(6\\) steps above \\(300\\), not \\(7\\) marks.",
        "remediation": "\\(300 + 6 = 306\\)."
      },
      {
        "misconceptionId": "G4-INSTRUMENT:r10-D",
        "description": "Chose \\(310\\) millilitres",
        "rootCause": "Ruler, Jug or Dial Misread (Step Value in Units) — Read the printed number just after the liquid level, \\(310\\), but the liquid has not reached it.",
        "remediation": "The level is \\(6\\) steps above \\(300\\), so \\(300 + 6 = 306\\)."
      }
    ]
  },
  {
    "itemId": "r11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Capacity",
    "question": "A water can has a litre scale printed down its side. The bar shown is the water inside the can. How much water is in it?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 190 248\" width=\"190\" height=\"248\" role=\"img\" aria-label=\"A vertical bar with a scale beside it; its scale runs from 0 to 25 litres in 5 equal steps, with a number printed at every 5 steps, and the bar is filled to a level to be read from the scale\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A vertical bar with a scale beside it; its scale runs from 0 to 25 litres in 5 equal steps, with a number printed at every 5 steps, and the bar is filled to a level to be read from the scale</title>\n<defs>\n<pattern id=\"h1\" patternUnits=\"userSpaceOnUse\" width=\"8\" height=\"8\"><line x1=\"0\" y1=\"8\" x2=\"8\" y2=\"0\" stroke=\"#111314\" stroke-width=\"1.4\"/></pattern>\n</defs>\n<rect width=\"190\" height=\"248\" rx=\"10\" fill=\"#ffffff\"/>\n<g class=\"fig fig-vbar\" data-fig=\"-\">\n<rect class=\"vessel\" x=\"30.00\" y=\"14.00\" width=\"44.00\" height=\"200.00\" fill=\"#ffffff\"/>\n<rect class=\"bar\" x=\"30.00\" y=\"54.00\" width=\"44.00\" height=\"160.00\" fill=\"#fdc57e\"/>\n<rect class=\"hatch\" x=\"30.00\" y=\"54.00\" width=\"44.00\" height=\"160.00\" fill=\"url(#h1)\"/>\n<rect class=\"frame\" x=\"30.00\" y=\"14.00\" width=\"44.00\" height=\"200.00\" fill=\"none\" stroke=\"#111314\" stroke-width=\"3\"/>\n<line class=\"tick t-num\" x1=\"74.00\" y1=\"214.00\" x2=\"94.00\" y2=\"214.00\" stroke=\"#111314\" stroke-width=\"2.2\"/>\n<line class=\"tick t-min\" x1=\"74.00\" y1=\"174.00\" x2=\"82.00\" y2=\"174.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-min\" x1=\"74.00\" y1=\"134.00\" x2=\"82.00\" y2=\"134.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-min\" x1=\"74.00\" y1=\"94.00\" x2=\"82.00\" y2=\"94.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-min\" x1=\"74.00\" y1=\"54.00\" x2=\"82.00\" y2=\"54.00\" stroke=\"#111314\" stroke-width=\"1.3\"/>\n<line class=\"tick t-num\" x1=\"74.00\" y1=\"14.00\" x2=\"94.00\" y2=\"14.00\" stroke=\"#111314\" stroke-width=\"2.2\"/>\n<text class=\"numeral\" x=\"99.00\" y=\"218.90\" text-anchor=\"start\" font-size=\"14\" font-weight=\"700\" fill=\"#111314\">0</text>\n<text class=\"numeral\" x=\"99.00\" y=\"18.90\" text-anchor=\"start\" font-size=\"14\" font-weight=\"700\" fill=\"#111314\">25</text>\n<text class=\"unit\" x=\"52.00\" y=\"240.00\" text-anchor=\"middle\" font-size=\"14\" fill=\"#111314\">litres</text>\n</g>\n</svg></div>",
    "options": [
      {
        "text": "\\(25\\) litres",
        "correct": false,
        "feedback": "Chose \\(25\\) litres. Wrote down the largest number on the scale, though the water reaches only the fourth step.",
        "misconceptionId": "G4-INCOMPLETE:r11-A"
      },
      {
        "text": "\\(24\\) litres",
        "correct": false,
        "feedback": "Chose \\(24\\) litres. Counted down from the top mark, where the water is \\(1\\) step below the \\(25\\), and took that step as \\(1\\) litre, \\(25 − 1 = 24\\). Each step is \\(5\\) litres, so the water is \\(25 − 5 = 20\\) litres.",
        "misconceptionId": "G4-INSTRUMENT:r11-B"
      },
      {
        "text": "\\(15\\) litres",
        "correct": false,
        "feedback": "Chose \\(15\\) litres. Left the last step below the water level uncounted, so \\(3 × 5 = 15\\) litres; the water is \\(4\\) steps up.",
        "misconceptionId": "G4-INSTRUMENT:r11-C"
      },
      {
        "text": "\\(20\\) litres",
        "correct": true,
        "feedback": "Correct. The \\(5\\) steps from \\(0\\) to \\(25\\) make each step \\(25 ÷ 5 = 5\\) litres, and the water is \\(4\\) steps up, so \\(4 × 5 = 20\\) litres."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the size of one step from the printed numbers and then reading a level.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-INCOMPLETE:r11-A",
        "description": "Chose \\(25\\) litres",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Wrote down the largest number on the scale, though the water reaches only the fourth step.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G4-INSTRUMENT:r11-B",
        "description": "Chose \\(24\\) litres",
        "rootCause": "Ruler, Jug or Dial Misread (Step Value in Units) — Counted down from the top mark, where the water is \\(1\\) step below the \\(25\\), and took that step as \\(1\\) litre, \\(25 − 1 = 24\\).",
        "remediation": "Each step is \\(5\\) litres, so the water is \\(25 − 5 = 20\\) litres."
      },
      {
        "misconceptionId": "G4-INSTRUMENT:r11-C",
        "description": "Chose \\(15\\) litres",
        "rootCause": "Ruler, Jug or Dial Misread (Step Value in Units) — Left the last step below the water level uncounted, so \\(3 × 5 = 15\\) litres; the water is \\(4\\) steps up.",
        "remediation": "Find what one step between marks is worth, then count the steps from a printed number up to the end, the needle or the surface."
      }
    ]
  },
  {
    "itemId": "r12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Measure problems",
    "question": "A school has \\(8\\) water cans. Each can holds \\(15\\) litres. How many litres do the \\(8\\) cans hold?",
    "options": [
      {
        "text": "\\(120\\) litres",
        "correct": true,
        "feedback": "Correct. Eight cans of \\(15\\) litres: \\(8 × 15 = 8 × 10 + 8 × 5 = 80 + 40 = 120\\)."
      },
      {
        "text": "\\(48\\) litres",
        "correct": false,
        "feedback": "Chose \\(48\\) litres. Multiplied \\(8\\) by the \\(1\\) and the \\(5\\) of \\(15\\) as if the \\(1\\) were one, so \\(8 + 40 = 48\\), but that \\(1\\) is a ten and gives \\(8 × 10 = 80\\), making \\(120\\).",
        "misconceptionId": "G4-OTHER:r12-B"
      },
      {
        "text": "\\(80\\) litres",
        "correct": false,
        "feedback": "Chose \\(80\\) litres. Worked out \\(8 × 10\\) for the ten in \\(15\\) and then stopped, so the \\(5\\) ones of every can were not counted; \\(8 × 5 = 40\\) more makes \\(120\\).",
        "misconceptionId": "G4-STOPPED:r12-C"
      },
      {
        "text": "\\(105\\) litres",
        "correct": false,
        "feedback": "Chose \\(105\\) litres. Counted on in steps of \\(15\\) litres only \\(7\\) times, one can short, giving \\(7 × 15 = 105\\), but there are \\(8\\) cans, so \\(8 × 15 = 120\\).",
        "misconceptionId": "G4-INCOMPLETE:r12-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for multiplying a two-digit length of one roll by a number of rolls.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-OTHER:r12-B",
        "description": "Chose \\(48\\) litres",
        "rootCause": "Not Yet Grouped (Grade 4) — Multiplied \\(8\\) by the \\(1\\) and the \\(5\\) of \\(15\\) as if the \\(1\\) were one, so \\(8 + 40 = 48\\), but that \\(1\\) is a ten and gives \\(8 × 10 = 80\\), making \\(120\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G4-STOPPED:r12-C",
        "description": "Chose \\(80\\) litres",
        "rootCause": "Last Step Missing (Stopped Too Soon) — Worked out \\(8 × 10\\) for the ten in \\(15\\) and then stopped, so the \\(5\\) ones of every can were not counted; \\(8 × 5 = 40\\) more makes \\(120\\).",
        "remediation": "Before answering, reread what the question asks for and check that your last number is that, not a halfway result."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:r12-D",
        "description": "Chose \\(105\\) litres",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Counted on in steps of \\(15\\) litres only \\(7\\) times, one can short, giving \\(7 × 15 = 105\\), but there are \\(8\\) cans, so \\(8 × 15 = 120\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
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
  title: "Length, Mass and Capacity — Core Fluency",
  subtitle: "Grade 4 · Level 1 · Core Fluency",
  description: "Length, mass and capacity, converting between units, reading scales, ordering and rounding measurements, and measure problems — warm-up, diagnostic, and spaced recheck for core fluency.",
  clusterNames: CLUSTER_NAMES,
  gateReviewHTML: "<p><strong>Warm-up done.</strong> Next comes the diagnostic. It is not a test and it is not timed, so there is no prize for speed. It checks how secure you already are with: lengths in millimetres, centimetres, metres and kilometres, masses in grams and kilograms, capacities in millilitres and litres, converting larger units to smaller ones, reading scales, ordering and rounding measurements, and measure problems. Write your working on paper before you choose. Measures are written with their unit in full, like 2600 grams or 3.5 metres. A scale is described by its two end marks, the number of equal steps between them, and where the pointer stands. Some questions show the scale as a picture instead of describing it in words: look at the picture before you choose.</p><p>You will meet all six topics, mixed together. Take your time.</p>",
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
