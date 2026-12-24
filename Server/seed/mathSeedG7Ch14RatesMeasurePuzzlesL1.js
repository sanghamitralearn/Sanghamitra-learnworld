// Rates, Measure and Puzzles — Grade 7, Level 1 (Core Fluency).
// Warm-up, diagnostic and spaced recheck items, converted from
// ch14-rates-measure-puzzles-level-1.json (v4 text bank) by seed/tools/convertG7Json.js.
// Run with: node seed/mathSeedG7Ch14RatesMeasurePuzzlesL1.js
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const MathChapter = require('../model/MathChapter');
const MathQuestion = require('../model/MathQuestion');

const GRADE = "grade-7";
const GRADE_LABEL = "Grade 7";
const CHAPTER_SLUG = "ch-14-rates-measure-puzzles";
const CHAPTER_NAME = "Rates, Measure and Puzzles";
const LEVEL = 1;

const CLUSTER_NAMES = {
  "C1": "Speed, distance and time",
  "C2": "Work and combined rates",
  "C3": "Circle area, sectors and rings",
  "C4": "Area scale factors, dissection and nets",
  "C5": "Number puzzles",
  "C6": "Synthesis: rates and measure joined"
};

const warmupItems = [
  {
    "itemId": "w1",
    "order": 1,
    "cluster": "C1",
    "clusterName": "Speed, distance and time",
    "question": "A cyclist rides \\(12\\) km in each hour. How far does she ride in \\(4\\) hours?",
    "options": [
      {
        "text": "\\(16\\) km",
        "correct": false,
        "feedback": "Chose \\(16\\) km. Added \\(12 + 4\\); each of the \\(4\\) hours adds another \\(12\\) km, so the hours multiply the distance and \\(12 × 4 = 48\\) km.",
        "misconceptionId": "G7-WRONGOP:w1-A"
      },
      {
        "text": "\\(3\\) km",
        "correct": false,
        "feedback": "Chose \\(3\\) km. Divided \\(12 ÷ 4\\); the distance grows with every hour, so it is \\(12 × 4 = 48\\) km.",
        "misconceptionId": "G7-TIME:w1-B"
      },
      {
        "text": "\\(48\\) km",
        "correct": true,
        "feedback": "Correct. Each hour adds \\(12\\) km, so \\(4\\) hours give \\(12 × 4 = 48\\) km."
      },
      {
        "text": "\\(8\\) km",
        "correct": false,
        "feedback": "Chose \\(8\\) km. Took away \\(12 − 4\\); riding for more hours adds distance, so it is \\(12 × 4 = 48\\) km.",
        "misconceptionId": "G7-WRONGOP:w1-D"
      }
    ],
    "retryHint": "Write the distance after \\(1\\) hour, after \\(2\\) hours and after \\(3\\) hours, and see how it grows.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-WRONGOP:w1-A",
        "description": "Chose \\(16\\) km",
        "rootCause": "Wrong Operation Substituted — Added \\(12 + 4\\); each of the \\(4\\) hours adds another \\(12\\) km, so the hours multiply the distance and \\(12 × 4 = 48\\) km.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G7-TIME:w1-B",
        "description": "Chose \\(3\\) km",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — Divided \\(12 ÷ 4\\); the distance grows with every hour, so it is \\(12 × 4 = 48\\) km.",
        "remediation": "An hour has 60 minutes, not 100; for time zones add or subtract the difference and say which clock the answer uses."
      },
      {
        "misconceptionId": "G7-WRONGOP:w1-D",
        "description": "Chose \\(8\\) km",
        "rootCause": "Wrong Operation Substituted — Took away \\(12 − 4\\); riding for more hours adds distance, so it is \\(12 × 4 = 48\\) km.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "w2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Area scale factors, dissection and nets",
    "question": "A cloth strip for a school fair is \\(9\\) cm long and \\(4\\) cm wide. What is its area?",
    "options": [
      {
        "text": "\\(13\\) cm²",
        "correct": false,
        "feedback": "Chose \\(13\\) cm². Added the length and the width \\((9 + 4)\\); area comes from multiplying them, so \\(9 × 4 = 36\\) cm².",
        "misconceptionId": "G7-VOLLAYER:w2-A"
      },
      {
        "text": "\\(36\\) cm²",
        "correct": true,
        "feedback": "Correct. The strip is \\(9\\) cm by \\(4\\) cm, so its area is \\(9 × 4 = 36\\) cm²."
      },
      {
        "text": "\\(26\\) cm²",
        "correct": false,
        "feedback": "Chose \\(26\\) cm². Added all four sides \\((9 + 4 + 9 + 4)\\), which is the distance round the strip; the area is \\(9 × 4 = 36\\) cm².",
        "misconceptionId": "G7-ROUND:w2-C"
      },
      {
        "text": "\\(18\\) cm²",
        "correct": false,
        "feedback": "Chose \\(18\\) cm². Halved the product as if the strip were a triangle; a rectangle keeps the whole of \\(9 × 4 = 36\\) cm².",
        "misconceptionId": "G7-PARTIAL:w2-D"
      }
    ],
    "retryHint": "Multiply the length by the width.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-VOLLAYER:w2-A",
        "description": "Chose \\(13\\) cm²",
        "rootCause": "Volume Found From Too Few Dimensions (Layers) — Added the length and the width \\((9 + 4)\\); area comes from multiplying them, so \\(9 × 4 = 36\\) cm².",
        "remediation": "Volume = the base area × the height: one layer of cubes, then as many layers as the height."
      },
      {
        "misconceptionId": "G7-ROUND:w2-C",
        "description": "Chose \\(26\\) cm²",
        "rootCause": "Rounding or Significant Figures Error — Added all four sides \\((9 + 4 + 9 + 4)\\), which is the distance round the strip; the area is \\(9 × 4 = 36\\) cm².",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      },
      {
        "misconceptionId": "G7-PARTIAL:w2-D",
        "description": "Chose \\(18\\) cm²",
        "rootCause": "Partial Operation Applied (Brackets Not Respected) — Halved the product as if the strip were a triangle; a rectangle keeps the whole of \\(9 × 4 = 36\\) cm².",
        "remediation": "Whatever you do to an expression, do to every term of it: a minus in front of a bracket changes every sign inside."
      }
    ]
  },
  {
    "itemId": "w3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Work and combined rates",
    "question": "A pump moves \\(8\\) litres of water every minute. How many litres does it move in \\(5\\) minutes?",
    "options": [
      {
        "text": "\\(40\\) litres",
        "correct": true,
        "feedback": "Correct. The pump moves \\(8\\) litres in each minute, so in \\(5\\) minutes it moves \\(8 × 5 = 40\\) litres."
      },
      {
        "text": "\\(1.6\\) litres",
        "correct": false,
        "feedback": "Chose \\(1.6\\) litres. Divided the \\(8\\) litres by the \\(5\\) minutes \\((8 ÷ 5 = 1.6)\\); the pump moves \\(8\\) litres every minute, so the minutes are multiplied: \\(8 × 5 = 40\\) litres.",
        "misconceptionId": "G7-TIME:w3-B"
      },
      {
        "text": "\\(13\\) litres",
        "correct": false,
        "feedback": "Chose \\(13\\) litres. Added the \\(8\\) litres and the \\(5\\) minutes \\((8 + 5 = 13)\\); the pump moves \\(8\\) litres in each of the \\(5\\) minutes, so it moves \\(8 × 5 = 40\\) litres.",
        "misconceptionId": "G7-TIME:w3-C"
      },
      {
        "text": "\\(3\\) litres",
        "correct": false,
        "feedback": "Chose \\(3\\) litres. Took the \\(5\\) minutes away from the \\(8\\) litres \\((8 − 5 = 3)\\); the pump moves another \\(8\\) litres in every minute, so it moves \\(8 × 5 = 40\\) litres.",
        "misconceptionId": "G7-TIME:w3-D"
      }
    ],
    "retryHint": "Write the litres moved after \\(1\\) minute, after \\(2\\) minutes and after \\(3\\) minutes, and keep going to \\(5\\) minutes.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-TIME:w3-B",
        "description": "Chose \\(1.6\\) litres",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — Divided the \\(8\\) litres by the \\(5\\) minutes \\((8 ÷ 5 = 1.6)\\); the pump moves \\(8\\) litres every minute, so the minutes are multiplied: \\(8 × 5 = 40\\) litres.",
        "remediation": "An hour has 60 minutes, not 100; for time zones add or subtract the difference and say which clock the answer uses."
      },
      {
        "misconceptionId": "G7-TIME:w3-C",
        "description": "Chose \\(13\\) litres",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — Added the \\(8\\) litres and the \\(5\\) minutes \\((8 + 5 = 13)\\); the pump moves \\(8\\) litres in each of the \\(5\\) minutes, so it moves \\(8 × 5 = 40\\) litres.",
        "remediation": "An hour has 60 minutes, not 100; for time zones add or subtract the difference and say which clock the answer uses."
      },
      {
        "misconceptionId": "G7-TIME:w3-D",
        "description": "Chose \\(3\\) litres",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — Took the \\(5\\) minutes away from the \\(8\\) litres \\((8 − 5 = 3)\\); the pump moves another \\(8\\) litres in every minute, so it moves \\(8 × 5 = 40\\) litres.",
        "remediation": "An hour has 60 minutes, not 100; for time zones add or subtract the difference and say which clock the answer uses."
      }
    ]
  },
  {
    "itemId": "w4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Number puzzles",
    "question": "Meera multiplies \\(6 × 7\\). What is the units digit of her answer?",
    "options": [
      {
        "text": "units digit \\(3\\)",
        "correct": false,
        "feedback": "Chose units digit \\(3\\). Added the factors \\((6 + 7 = 13)\\) instead of multiplying them; \\(6 × 7 = 42\\), which ends in \\(2\\).",
        "misconceptionId": "G7-OPSWAP:w4-A"
      },
      {
        "text": "units digit \\(4\\)",
        "correct": false,
        "feedback": "Chose units digit \\(4\\). Read the tens digit of \\(42\\); the units digit is the last digit, which is \\(2\\).",
        "misconceptionId": "G7-UNITSDIGIT:w4-B"
      },
      {
        "text": "units digit \\(7\\)",
        "correct": false,
        "feedback": "Chose units digit \\(7\\). Copied the last digit of one factor; the product \\(6 × 7 = 42\\) ends in \\(2\\).",
        "misconceptionId": "G7-UNITSDIGIT:w4-C"
      },
      {
        "text": "units digit \\(2\\)",
        "correct": true,
        "feedback": "Correct. \\(6 × 7 = 42\\), and the last digit of \\(42\\) is \\(2\\), so the units digit is \\(2\\)."
      }
    ],
    "retryHint": "Multiply the two numbers, then look only at the last digit.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-OPSWAP:w4-A",
        "description": "Chose units digit \\(3\\)",
        "rootCause": "Wrong Operation Substituted — Added the factors \\((6 + 7 = 13)\\) instead of multiplying them; \\(6 × 7 = 42\\), which ends in \\(2\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G7-UNITSDIGIT:w4-B",
        "description": "Chose units digit \\(4\\)",
        "rootCause": "Units Digit Found From the Wrong Digits — Read the tens digit of \\(42\\); the units digit is the last digit, which is \\(2\\).",
        "remediation": "Only units digits decide the last digit: multiply (or add) the units digits and keep the units digit of that result."
      },
      {
        "misconceptionId": "G7-UNITSDIGIT:w4-C",
        "description": "Chose units digit \\(7\\)",
        "rootCause": "Units Digit Found From the Wrong Digits — Copied the last digit of one factor; the product \\(6 × 7 = 42\\) ends in \\(2\\).",
        "remediation": "Only units digits decide the last digit: multiply (or add) the units digits and keep the units digit of that result."
      }
    ]
  },
  {
    "itemId": "w5",
    "order": 5,
    "cluster": "C4",
    "clusterName": "Area scale factors, dissection and nets",
    "question": "A square rangoli has a side of \\(11\\) cm. What is its area?",
    "options": [
      {
        "text": "\\(22\\) cm²",
        "correct": false,
        "feedback": "Chose \\(22\\) cm². Added the side to itself \\((11 + 11 = 22)\\); the area of a square is the side times the side, \\(11 × 11 = 121\\) cm².",
        "misconceptionId": "G7-FENCEPOST:w5-A"
      },
      {
        "text": "\\(121\\) cm²",
        "correct": true,
        "feedback": "Correct. The side is \\(11\\) cm, so the square covers \\(11 × 11 = 121\\) cm²."
      },
      {
        "text": "\\(44\\) cm²",
        "correct": false,
        "feedback": "Chose \\(44\\) cm². Added all four sides \\((11 + 11 + 11 + 11 = 44)\\), which measures the edge; the area is \\(11 × 11 = 121\\) cm².",
        "misconceptionId": "G7-FENCEPOST:w5-C"
      },
      {
        "text": "\\(11\\) cm²",
        "correct": false,
        "feedback": "Chose \\(11\\) cm². Gave the side as the area; the area is the side times the side, \\(11 × 11 = 121\\) cm².",
        "misconceptionId": "G7-WRONGOP:w5-D"
      }
    ],
    "retryHint": "Multiply the side by itself: a square of side \\(4\\) cm covers \\(4 × 4 = 16\\) cm².",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-FENCEPOST:w5-A",
        "description": "Chose \\(22\\) cm²",
        "rootCause": "Fence-Post Miscount (Steps and Items) — Added the side to itself \\((11 + 11 = 22)\\); the area of a square is the side times the side, \\(11 × 11 = 121\\) cm².",
        "remediation": "There is one more item than gaps: count = (last − first) ÷ step + 1. Add 1 once, not at both ends."
      },
      {
        "misconceptionId": "G7-FENCEPOST:w5-C",
        "description": "Chose \\(44\\) cm²",
        "rootCause": "Fence-Post Miscount (Steps and Items) — Added all four sides \\((11 + 11 + 11 + 11 = 44)\\), which measures the edge; the area is \\(11 × 11 = 121\\) cm².",
        "remediation": "There is one more item than gaps: count = (last − first) ÷ step + 1. Add 1 once, not at both ends."
      },
      {
        "misconceptionId": "G7-WRONGOP:w5-D",
        "description": "Chose \\(11\\) cm²",
        "rootCause": "Wrong Operation Substituted — Gave the side as the area; the area is the side times the side, \\(11 × 11 = 121\\) cm².",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "w6",
    "order": 6,
    "cluster": "C3",
    "clusterName": "Circle area, sectors and rings",
    "question": "A circular garden has radius \\(5\\) m. Use \\({\\pi} = 3.14\\). What is its area?",
    "options": [
      {
        "text": "\\(15.7\\) m²",
        "correct": false,
        "feedback": "Chose \\(15.7\\) m². Did not square the radius \\((5 × 3.14 = 15.7)\\); the area is \\(5 × 5 × 3.14 = 78.5\\) m².",
        "misconceptionId": "G7-SQUARE:w6-A"
      },
      {
        "text": "\\(314\\) m²",
        "correct": false,
        "feedback": "Chose \\(314\\) m². Used the diameter \\(10\\) m as the radius \\((10 × 10 × 3.14 = 314)\\); the radius is \\(5\\) m, so the area is \\(5 × 5 × 3.14 = 78.5\\) m².",
        "misconceptionId": "G7-RADIUSDIAM:w6-B"
      },
      {
        "text": "\\(78.5\\) m²",
        "correct": true,
        "feedback": "Correct. The radius \\(5\\) m twice and \\({\\pi}\\) give \\(5 × 5 × 3.14 = 78.5\\) m²."
      },
      {
        "text": "\\(25\\) m²",
        "correct": false,
        "feedback": "Chose \\(25\\) m². Left out \\({\\pi}\\) \\((5 × 5 = 25)\\); the area of a circle is \\(5 × 5 × 3.14 = 78.5\\) m².",
        "misconceptionId": "G7-INCOMPLETE:w6-D"
      }
    ],
    "retryHint": "Write the radius twice, multiply the two, then multiply by \\(3.14\\).",
    "backward": "No Stage 8 objective covers circle area; new here.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-SQUARE:w6-A",
        "description": "Chose \\(15.7\\) m²",
        "rootCause": "Square Number Confused — Did not square the radius \\((5 × 3.14 = 15.7)\\); the area is \\(5 × 5 × 3.14 = 78.5\\) m².",
        "remediation": "A square number is a number times itself, like 6 × 6 = 36; the two factors must be equal."
      },
      {
        "misconceptionId": "G7-RADIUSDIAM:w6-B",
        "description": "Chose \\(314\\) m²",
        "rootCause": "Diameter Used as the Radius (Circle Area) — Used the diameter \\(10\\) m as the radius \\((10 × 10 × 3.14 = 314)\\); the radius is \\(5\\) m, so the area is \\(5 × 5 × 3.14 = 78.5\\) m².",
        "remediation": "The radius is half the diameter. A circle that just fits in a square has the side as its diameter. Area = π × radius × radius."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:w6-D",
        "description": "Chose \\(25\\) m²",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Left out \\({\\pi}\\) \\((5 × 5 = 25)\\); the area of a circle is \\(5 × 5 × 3.14 = 78.5\\) m².",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "w7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Speed, distance and time",
    "question": "A train ride lasts \\(3\\) hours. How many minutes does the ride last?",
    "options": [
      {
        "text": "\\(63\\) minutes",
        "correct": false,
        "feedback": "Chose \\(63\\) minutes. Added \\(3 + 60\\); each of the \\(3\\) hours holds \\(60\\) minutes, so \\(3 × 60 = 180\\) minutes.",
        "misconceptionId": "G7-TIME:w7-A"
      },
      {
        "text": "\\(300\\) minutes",
        "correct": false,
        "feedback": "Chose \\(300\\) minutes. Used \\(100\\) minutes in an hour; an hour holds \\(60\\) minutes, so \\(3 × 60 = 180\\) minutes.",
        "misconceptionId": "G7-TIME:w7-B"
      },
      {
        "text": "\\(20\\) minutes",
        "correct": false,
        "feedback": "Chose \\(20\\) minutes. Divided \\(60 ÷ 3\\); \\(3\\) hours are more minutes than \\(1\\) hour, so \\(3 × 60 = 180\\) minutes.",
        "misconceptionId": "G7-TIME:w7-C"
      },
      {
        "text": "\\(180\\) minutes",
        "correct": true,
        "feedback": "Correct. An hour holds \\(60\\) minutes, so \\(3\\) hours hold \\(3 × 60 = 180\\) minutes."
      }
    ],
    "retryHint": "Write how many minutes are in \\(1\\) hour, then in \\(2\\) hours.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-TIME:w7-A",
        "description": "Chose \\(63\\) minutes",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — Added \\(3 + 60\\); each of the \\(3\\) hours holds \\(60\\) minutes, so \\(3 × 60 = 180\\) minutes.",
        "remediation": "An hour has 60 minutes, not 100; for time zones add or subtract the difference and say which clock the answer uses."
      },
      {
        "misconceptionId": "G7-TIME:w7-B",
        "description": "Chose \\(300\\) minutes",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — Used \\(100\\) minutes in an hour; an hour holds \\(60\\) minutes, so \\(3 × 60 = 180\\) minutes.",
        "remediation": "An hour has 60 minutes, not 100; for time zones add or subtract the difference and say which clock the answer uses."
      },
      {
        "misconceptionId": "G7-TIME:w7-C",
        "description": "Chose \\(20\\) minutes",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — Divided \\(60 ÷ 3\\); \\(3\\) hours are more minutes than \\(1\\) hour, so \\(3 × 60 = 180\\) minutes.",
        "remediation": "An hour has 60 minutes, not 100; for time zones add or subtract the difference and say which clock the answer uses."
      }
    ]
  },
  {
    "itemId": "w8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Area scale factors, dissection and nets",
    "question": "A triangle has a base of \\(10\\) cm and a height of \\(6\\) cm. What is its area?",
    "options": [
      {
        "text": "\\(30\\) cm²",
        "correct": true,
        "feedback": "Correct. A triangle is half of the rectangle on its base and height, so its area is \\(10 × 6 ÷ 2 = 30\\) cm²."
      },
      {
        "text": "\\(16\\) cm²",
        "correct": false,
        "feedback": "Chose \\(16\\) cm². Added the base and the height \\((10 + 6)\\); area comes from multiplying, so \\(10 × 6 ÷ 2 = 30\\) cm².",
        "misconceptionId": "G7-VOLLAYER:w8-B"
      },
      {
        "text": "\\(15\\) cm²",
        "correct": false,
        "feedback": "Chose \\(15\\) cm². Halved twice \\((10 × 6 ÷ 4)\\); a triangle is halved only once, so \\(10 × 6 ÷ 2 = 30\\) cm².",
        "misconceptionId": "G7-INCOMPLETE:w8-C"
      },
      {
        "text": "\\(60\\) cm²",
        "correct": false,
        "feedback": "Chose \\(60\\) cm². Multiplied the base by the height and stopped; a triangle is half of that rectangle, so \\(10 × 6 ÷ 2 = 30\\) cm².",
        "misconceptionId": "G7-TRIHALF:w8-D"
      }
    ],
    "retryHint": "A triangle is half of the rectangle with the same base and height.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-VOLLAYER:w8-B",
        "description": "Chose \\(16\\) cm²",
        "rootCause": "Volume Found From Too Few Dimensions (Layers) — Added the base and the height \\((10 + 6)\\); area comes from multiplying, so \\(10 × 6 ÷ 2 = 30\\) cm².",
        "remediation": "Volume = the base area × the height: one layer of cubes, then as many layers as the height."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:w8-C",
        "description": "Chose \\(15\\) cm²",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Halved twice \\((10 × 6 ÷ 4)\\); a triangle is halved only once, so \\(10 × 6 ÷ 2 = 30\\) cm².",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G7-TRIHALF:w8-D",
        "description": "Chose \\(60\\) cm²",
        "rootCause": "Triangle Area Not Halved, or Halved Twice — Multiplied the base by the height and stopped; a triangle is half of that rectangle, so \\(10 × 6 ÷ 2 = 30\\) cm².",
        "remediation": "A triangle is half of the rectangle with the same base and height: base × height ÷ 2, halving once."
      }
    ]
  }
];

const diagnosticItems = [
  {
    "itemId": "d1",
    "order": 1,
    "cluster": "C1",
    "clusterName": "Speed, distance and time",
    "question": "A bus travels at \\(40\\) km/h for \\(2.5\\) hours. How far does it go?",
    "options": [
      {
        "text": "\\(120\\) km",
        "correct": false,
        "feedback": "Chose \\(120\\) km. Rounded \\(2.5\\) hours up to \\(3\\) hours and found \\(40 × 3 = 120\\); the half hour adds only \\(20\\) km, so \\(40 × 2.5 = 100\\) km.",
        "misconceptionId": "G7-INCOMPLETE:d1-A"
      },
      {
        "text": "\\(100\\) km",
        "correct": true,
        "feedback": "Correct. The bus goes \\(40\\) km in each hour, so in \\(2.5\\) hours it goes \\(40 × 2.5 = 100\\) km."
      },
      {
        "text": "\\(42.5\\) km",
        "correct": false,
        "feedback": "Chose \\(42.5\\) km. Added \\(40 + 2.5\\); a speed says how far in one hour, so \\(2.5\\) hours go \\(40 × 2.5 = 100\\) km.",
        "misconceptionId": "G7-SPEEDDT:d1-C"
      },
      {
        "text": "\\(37.5\\) km",
        "correct": false,
        "feedback": "Chose \\(37.5\\) km. Took away \\(40 − 2.5\\); more hours mean more distance, so \\(40 × 2.5 = 100\\) km.",
        "misconceptionId": "G7-TIME:d1-D"
      }
    ],
    "backward": "No Stage 8 objective covers speed, distance and time; new here; fw: Level 3 D1 uses the same idea with a head start.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-INCOMPLETE:d1-A",
        "description": "Chose \\(120\\) km",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Rounded \\(2.5\\) hours up to \\(3\\) hours and found \\(40 × 3 = 120\\); the half hour adds only \\(20\\) km, so \\(40 × 2.5 = 100\\) km.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G7-SPEEDDT:d1-C",
        "description": "Chose \\(42.5\\) km",
        "rootCause": "Speed, Distance and Time Relation Misused — Added \\(40 + 2.5\\); a speed says how far in one hour, so \\(2.5\\) hours go \\(40 × 2.5 = 100\\) km.",
        "remediation": "Distance = speed × time, time = distance ÷ speed. Average speed = total distance ÷ total time, never the mean of the speeds. Towards each other, add the speeds; change minutes to hours first."
      },
      {
        "misconceptionId": "G7-TIME:d1-D",
        "description": "Chose \\(37.5\\) km",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — Took away \\(40 − 2.5\\); more hours mean more distance, so \\(40 × 2.5 = 100\\) km.",
        "remediation": "An hour has 60 minutes, not 100; for time zones add or subtract the difference and say which clock the answer uses."
      }
    ]
  },
  {
    "itemId": "d2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Area scale factors, dissection and nets",
    "question": "A rectangle is \\(5\\) cm long and \\(3\\) cm wide. Its length and its width are both doubled. What is the area of the new rectangle?",
    "options": [
      {
        "text": "\\(30\\) cm²",
        "correct": false,
        "feedback": "Chose \\(30\\) cm². Doubled the area \\(15\\) cm² once; the new rectangle is \\(10\\) cm by \\(6\\) cm, so its area is \\(10 × 6 = 60\\) cm².",
        "misconceptionId": "G7-AREASCALE:d2-A"
      },
      {
        "text": "\\(35\\) cm²",
        "correct": false,
        "feedback": "Chose \\(35\\) cm². Added \\(2\\) cm to each length \\((7 × 5)\\); doubling makes the lengths \\(10\\) cm and \\(6\\) cm, so \\(10 × 6 = 60\\) cm².",
        "misconceptionId": "G7-UNITS:d2-B"
      },
      {
        "text": "\\(50\\) cm²",
        "correct": false,
        "feedback": "Chose \\(50\\) cm². Doubled the length to \\(10\\) cm but multiplied it by the old \\(5\\) cm instead of the new width; the new rectangle is \\(10\\) cm by \\(6\\) cm, so \\(10 × 6 = 60\\) cm².",
        "misconceptionId": "G7-WRONGOP:d2-C"
      },
      {
        "text": "\\(60\\) cm²",
        "correct": true,
        "feedback": "Correct. Doubled, the lengths are \\(10\\) cm and \\(6\\) cm, so the area is \\(10 × 6 = 60\\) cm²."
      }
    ],
    "backward": "No Stage 8 objective covers area scale factors; new here; fw: Level 3 D8 scales an area by the square of the length factor.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-AREASCALE:d2-A",
        "description": "Chose \\(30\\) cm²",
        "rootCause": "Area Scaled Like a Length (Enlargement Scale) — Doubled the area \\(15\\) cm² once; the new rectangle is \\(10\\) cm by \\(6\\) cm, so its area is \\(10 × 6 = 60\\) cm².",
        "remediation": "When every length is multiplied by k, the area is multiplied by k × k. Twice the radius gives four times the area."
      },
      {
        "misconceptionId": "G7-UNITS:d2-B",
        "description": "Chose \\(35\\) cm²",
        "rootCause": "Unit Conversion Error — Added \\(2\\) cm to each length \\((7 × 5)\\); doubling makes the lengths \\(10\\) cm and \\(6\\) cm, so \\(10 × 6 = 60\\) cm².",
        "remediation": "Convert everything to one unit first (1 litre = 1000 ml, 1 m = 100 cm) and write the unit next to every number."
      },
      {
        "misconceptionId": "G7-WRONGOP:d2-C",
        "description": "Chose \\(50\\) cm²",
        "rootCause": "Wrong Operation Substituted — Doubled the length to \\(10\\) cm but multiplied it by the old \\(5\\) cm instead of the new width; the new rectangle is \\(10\\) cm by \\(6\\) cm, so \\(10 × 6 = 60\\) cm².",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "d3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Work and combined rates",
    "question": "Asha and Binu paint a wall. How many days do they take working together? Rates: Asha \\(6\\) days, Binu \\(3\\) days",
    "options": [
      {
        "text": "\\(4.5\\) days",
        "correct": false,
        "feedback": "Chose \\(4.5\\) days. Took the mean of \\(6\\) and \\(3\\) days; together they are faster than either alone, so the times are not averaged. In one day they do \\(\\frac{1}{6} + \\frac{1}{3} = \\frac{1}{2}\\) of the wall, so the wall takes \\(2\\) days.",
        "misconceptionId": "G7-WRONGOP:d3-A"
      },
      {
        "text": "\\(9\\) days",
        "correct": false,
        "feedback": "Chose \\(9\\) days. Added the \\(6\\) days and the \\(3\\) days; two workers together take less time than either alone because their rates add: \\(\\frac{1}{6} + \\frac{1}{3} = \\frac{1}{2}\\) of the wall a day, which is \\(2\\) days.",
        "misconceptionId": "G7-WORKRATE:d3-B"
      },
      {
        "text": "\\(2\\) days",
        "correct": true,
        "feedback": "Correct. In one day Asha does \\(\\frac{1}{6}\\) of the wall and Binu does \\(\\frac{1}{3}\\), so together they do \\(\\frac{1}{6} + \\frac{1}{3} = \\frac{1}{2}\\) of the wall a day, and the whole wall takes \\(2\\) days."
      },
      {
        "text": "\\(1.5\\) days",
        "correct": false,
        "feedback": "Chose \\(1.5\\) days. Halved Binu's \\(3\\) days \\((3 ÷ 2 = 1.5)\\), as if both workers were as quick as Binu; Asha is slower than he is, so together they do \\(\\frac{1}{6} + \\frac{1}{3} = \\frac{1}{2}\\) of the wall a day and finish in \\(2\\) days.",
        "misconceptionId": "G7-WORKRATE:d3-D"
      }
    ],
    "backward": "No Stage 8 objective covers work and combined rates; new here; fw: Level 3 D3 works back from the time of a pair to one worker's own rate.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-WRONGOP:d3-A",
        "description": "Chose \\(4.5\\) days",
        "rootCause": "Wrong Operation Substituted — Took the mean of \\(6\\) and \\(3\\) days; together they are faster than either alone, so the times are not averaged.",
        "remediation": "In one day they do \\(\\frac{1}{6} + \\frac{1}{3} = \\frac{1}{2}\\) of the wall, so the wall takes \\(2\\) days."
      },
      {
        "misconceptionId": "G7-WORKRATE:d3-B",
        "description": "Chose \\(9\\) days",
        "rootCause": "Combined Work Rate Misused (Work and Time) — Added the \\(6\\) days and the \\(3\\) days; two workers together take less time than either alone because their rates add: \\(\\frac{1}{6} + \\frac{1}{3} = \\frac{1}{2}\\) of the wall a day, which is \\(2\\) days.",
        "remediation": "Find the work of one worker in one day (or the part of the job each does in a day), add the rates, then divide the whole job by the total rate."
      },
      {
        "misconceptionId": "G7-WORKRATE:d3-D",
        "description": "Chose \\(1.5\\) days",
        "rootCause": "Combined Work Rate Misused (Work and Time) — Halved Binu's \\(3\\) days \\((3 ÷ 2 = 1.5)\\), as if both workers were as quick as Binu; Asha is slower than he is, so together they do \\(\\frac{1}{6} + \\frac{1}{3} = \\frac{1}{2}\\) of the wall a day and finish in \\(2\\) days.",
        "remediation": "Find the work of one worker in one day (or the part of the job each does in a day), add the rates, then divide the whole job by the total rate."
      }
    ]
  },
  {
    "itemId": "d4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Number puzzles",
    "question": "What is the units digit of \\(14 × 27 × 38\\)?",
    "options": [
      {
        "text": "units digit \\(4\\)",
        "correct": true,
        "feedback": "Correct. Only the last digits matter: \\(4 × 7 = 28\\) ends in \\(8\\), and \\(8 × 8 = 64\\) ends in \\(4\\), so the units digit is \\(4\\)."
      },
      {
        "text": "units digit \\(8\\)",
        "correct": false,
        "feedback": "Chose units digit \\(8\\). Stopped after two factors (\\(4 × 7 = 28\\), which ends in \\(8\\)) and left out the \\(38\\); its last digit \\(8\\) still has to be multiplied in.",
        "misconceptionId": "G7-UNITSDIGIT:d4-B"
      },
      {
        "text": "units digit \\(6\\)",
        "correct": false,
        "feedback": "Chose units digit \\(6\\). Read the tens digit of the whole product instead of its last digit.",
        "misconceptionId": "G7-UNITSDIGIT:d4-C"
      },
      {
        "text": "units digit \\(9\\)",
        "correct": false,
        "feedback": "Chose units digit \\(9\\). Added the last digits \\((4 + 7 + 8 = 19)\\) instead of multiplying them; the last digits are multiplied one pair at a time.",
        "misconceptionId": "G7-OPSWAP:d4-D"
      }
    ],
    "backward": "Chapter 1 digits and place value, here to find the last digit.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-UNITSDIGIT:d4-B",
        "description": "Chose units digit \\(8\\)",
        "rootCause": "Units Digit Found From the Wrong Digits — Stopped after two factors (\\(4 × 7 = 28\\), which ends in \\(8\\)) and left out the \\(38\\); its last digit \\(8\\) still has to be multiplied in.",
        "remediation": "Only units digits decide the last digit: multiply (or add) the units digits and keep the units digit of that result."
      },
      {
        "misconceptionId": "G7-UNITSDIGIT:d4-C",
        "description": "Chose units digit \\(6\\)",
        "rootCause": "Units Digit Found From the Wrong Digits — Read the tens digit of the whole product instead of its last digit.",
        "remediation": "Only units digits decide the last digit: multiply (or add) the units digits and keep the units digit of that result."
      },
      {
        "misconceptionId": "G7-OPSWAP:d4-D",
        "description": "Chose units digit \\(9\\)",
        "rootCause": "Wrong Operation Substituted — Added the last digits \\((4 + 7 + 8 = 19)\\) instead of multiplying them; the last digits are multiplied one pair at a time.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "d5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Circle area, sectors and rings",
    "question": "A circular stage has a diameter of \\(10\\) m. What is its area, in terms of \\({\\pi}\\)?",
    "options": [
      {
        "text": "\\(100{\\pi}\\) m²",
        "correct": false,
        "feedback": "Chose \\(100{\\pi}\\) m². Used the diameter \\(10\\) m as the radius \\((10 × 10 = 100)\\); the radius is half the diameter, \\(5\\) m, so \\(5 × 5 = 25\\) and the area is \\(25{\\pi}\\) m².",
        "misconceptionId": "G7-RADIUSDIAM:d5-A"
      },
      {
        "text": "\\(5{\\pi}\\) m²",
        "correct": false,
        "feedback": "Chose \\(5{\\pi}\\) m². Found the radius \\(5\\) m but did not square it; the area needs \\(5 × 5 = 25\\), so it is \\(25{\\pi}\\) m².",
        "misconceptionId": "G7-SQUARE:d5-B"
      },
      {
        "text": "\\(10{\\pi}\\) m²",
        "correct": false,
        "feedback": "Chose \\(10{\\pi}\\) m². Doubled the radius instead of multiplying it by itself \\((5 × 2 = 10)\\); the area needs \\(5 × 5 = 25\\), so it is \\(25{\\pi}\\) m².",
        "misconceptionId": "G7-OPSWAP:d5-C"
      },
      {
        "text": "\\(25{\\pi}\\) m²",
        "correct": true,
        "feedback": "Correct. The radius is half of \\(10\\) m, which is \\(5\\) m, and \\(5 × 5 = 25\\), so the area is \\(25{\\pi}\\) m²."
      }
    ],
    "backward": "No Stage 8 objective covers circle area; new here; fw: Level 2 D17 finds the radius from the side of a square that a circle touches.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-RADIUSDIAM:d5-A",
        "description": "Chose \\(100{\\pi}\\) m²",
        "rootCause": "Diameter Used as the Radius (Circle Area) — Used the diameter \\(10\\) m as the radius \\((10 × 10 = 100)\\); the radius is half the diameter, \\(5\\) m, so \\(5 × 5 = 25\\) and the area is \\(25{\\pi}\\) m².",
        "remediation": "The radius is half the diameter. A circle that just fits in a square has the side as its diameter. Area = π × radius × radius."
      },
      {
        "misconceptionId": "G7-SQUARE:d5-B",
        "description": "Chose \\(5{\\pi}\\) m²",
        "rootCause": "Square Number Confused — Found the radius \\(5\\) m but did not square it; the area needs \\(5 × 5 = 25\\), so it is \\(25{\\pi}\\) m².",
        "remediation": "A square number is a number times itself, like 6 × 6 = 36; the two factors must be equal."
      },
      {
        "misconceptionId": "G7-OPSWAP:d5-C",
        "description": "Chose \\(10{\\pi}\\) m²",
        "rootCause": "Wrong Operation Substituted — Doubled the radius instead of multiplying it by itself \\((5 × 2 = 10)\\); the area needs \\(5 × 5 = 25\\), so it is \\(25{\\pi}\\) m².",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "d6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Synthesis: rates and measure joined",
    "question": "A round pond has radius \\(7\\) m. A net to cover it costs \\(5\\) rupees for each m². Use \\({\\pi} = \\frac{22}{7}\\). How much does the net cost?",
    "options": [
      {
        "text": "\\(735\\) rupees",
        "correct": false,
        "feedback": "Chose \\(735\\) rupees. Used \\(3\\) for \\({\\pi}\\) \\((7 × 7 × 3 × 5 = 735)\\); the stem says \\({\\pi} = \\frac{22}{7}\\), so the area is \\(7 × 7 × \\frac{22}{7} = 154\\) m² and the cost is \\(154 × 5 = 770\\) rupees.",
        "misconceptionId": "G7-PIVALUE:d6-A"
      },
      {
        "text": "\\(770\\) rupees",
        "correct": true,
        "feedback": "Correct. The area is \\(7 × 7 × \\frac{22}{7} = 154\\) m², and \\(154\\) m² at \\(5\\) rupees for each m² costs \\(154 × 5 = 770\\) rupees."
      },
      {
        "text": "\\(245\\) rupees",
        "correct": false,
        "feedback": "Chose \\(245\\) rupees. Left out \\({\\pi}\\) \\((7 × 7 × 5 = 245)\\); the area is \\(7 × 7 × \\frac{22}{7} = 154\\) m², so the cost is \\(154 × 5 = 770\\) rupees.",
        "misconceptionId": "G7-INCOMPLETE:d6-C"
      },
      {
        "text": "\\(154\\) rupees",
        "correct": false,
        "feedback": "Chose \\(154\\) rupees. Stopped at the area in m²; each m² costs \\(5\\) rupees, so the cost is \\(154 × 5 = 770\\) rupees.",
        "misconceptionId": "G7-PIVALUE:d6-D"
      }
    ],
    "backward": "No Stage 8 objective covers rates and measure joined; new here.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-PIVALUE:d6-A",
        "description": "Chose \\(735\\) rupees",
        "rootCause": "Wrong Value of Pi or Last Step Missing (Circle Area) — Used \\(3\\) for \\({\\pi}\\) \\((7 × 7 × 3 × 5 = 735)\\); the stem says \\({\\pi} = \\frac{22}{7}\\), so the area is \\(7 × 7 × \\frac{22}{7} = 154\\) m² and the cost is \\(154 × 5 = 770\\) rupees.",
        "remediation": "Use the value of π the question gives, then finish the last step: cost = area × rate, litres = area ÷ cover."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:d6-C",
        "description": "Chose \\(245\\) rupees",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Left out \\({\\pi}\\) \\((7 × 7 × 5 = 245)\\); the area is \\(7 × 7 × \\frac{22}{7} = 154\\) m², so the cost is \\(154 × 5 = 770\\) rupees.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G7-PIVALUE:d6-D",
        "description": "Chose \\(154\\) rupees",
        "rootCause": "Wrong Value of Pi or Last Step Missing (Circle Area) — Stopped at the area in m²; each m² costs \\(5\\) rupees, so the cost is \\(154 × 5 = 770\\) rupees.",
        "remediation": "Use the value of π the question gives, then finish the last step: cost = area × rate, litres = area ÷ cover."
      }
    ]
  },
  {
    "itemId": "d7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Speed, distance and time",
    "question": "A cyclist rides at \\(15\\) km/h. What is her speed in m/min?",
    "options": [
      {
        "text": "\\(250\\) m/min",
        "correct": true,
        "feedback": "Correct. In one hour she rides \\(15\\) km, which is \\(15 × 1000\\) m, and an hour holds \\(60\\) minutes, so each minute she rides \\(15 × 1000 ÷ 60 = 250\\) m/min."
      },
      {
        "text": "\\(150\\) m/min",
        "correct": false,
        "feedback": "Chose \\(150\\) m/min. Used \\(100\\) minutes in an hour; an hour holds \\(60\\) minutes, so \\(15 × 1000 ÷ 60 = 250\\) m/min.",
        "misconceptionId": "G7-TIME:d7-B"
      },
      {
        "text": "\\(0.25\\) m/min",
        "correct": false,
        "feedback": "Chose \\(0.25\\) m/min. Divided \\(15 ÷ 60 = 0.25\\) and left it in km; a kilometre is \\(1000\\) m, so the distance in one minute is \\(0.25\\) km = \\(250\\) m.",
        "misconceptionId": "G7-SPEEDDT:d7-C"
      },
      {
        "text": "\\(900\\) m/min",
        "correct": false,
        "feedback": "Chose \\(900\\) m/min. Multiplied \\(15\\) by \\(60\\); in one minute she rides less than in one hour, so the distance is divided by \\(60\\) and \\(15 × 1000 ÷ 60 = 250\\) m/min.",
        "misconceptionId": "G7-TIME:d7-D"
      }
    ],
    "backward": "Chapter 9 converting units for changing km to m and hours to minutes.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-TIME:d7-B",
        "description": "Chose \\(150\\) m/min",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — Used \\(100\\) minutes in an hour; an hour holds \\(60\\) minutes, so \\(15 × 1000 ÷ 60 = 250\\) m/min.",
        "remediation": "An hour has 60 minutes, not 100; for time zones add or subtract the difference and say which clock the answer uses."
      },
      {
        "misconceptionId": "G7-SPEEDDT:d7-C",
        "description": "Chose \\(0.25\\) m/min",
        "rootCause": "Speed, Distance and Time Relation Misused — Divided \\(15 ÷ 60 = 0.25\\) and left it in km; a kilometre is \\(1000\\) m, so the distance in one minute is \\(0.25\\) km = \\(250\\) m.",
        "remediation": "Distance = speed × time, time = distance ÷ speed. Average speed = total distance ÷ total time, never the mean of the speeds. Towards each other, add the speeds; change minutes to hours first."
      },
      {
        "misconceptionId": "G7-TIME:d7-D",
        "description": "Chose \\(900\\) m/min",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — Multiplied \\(15\\) by \\(60\\); in one minute she rides less than in one hour, so the distance is divided by \\(60\\) and \\(15 × 1000 ÷ 60 = 250\\) m/min.",
        "remediation": "An hour has 60 minutes, not 100; for time zones add or subtract the difference and say which clock the answer uses."
      }
    ]
  },
  {
    "itemId": "d8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Area scale factors, dissection and nets",
    "question": "A card is \\(10\\) cm by \\(6\\) cm. A rectangular corner \\(4\\) cm by \\(3\\) cm is cut off. What area is left?",
    "options": [
      {
        "text": "\\(36\\) cm²",
        "correct": false,
        "feedback": "Chose \\(36\\) cm². Took away \\(4 × 6\\) (used the card's width \\(6\\) cm for the corner's width); the corner is \\(4\\) cm by \\(3\\) cm, area \\(12\\) cm², so \\(60 − 12 = 48\\) cm².",
        "misconceptionId": "G7-SOLIDPARTS:d8-A"
      },
      {
        "text": "\\(12\\) cm²",
        "correct": false,
        "feedback": "Chose \\(12\\) cm². Gave the area of the corner that is cut off \\((4 × 3)\\); the question asks for what is left, so \\(60 − 12 = 48\\) cm².",
        "misconceptionId": "G7-WRONGQ:d8-B"
      },
      {
        "text": "\\(48\\) cm²",
        "correct": true,
        "feedback": "Correct. The card has area \\(10 × 6 = 60\\) cm² and the corner has area \\(4 × 3 = 12\\) cm², so the area left is \\(60 − 12 = 48\\) cm²."
      },
      {
        "text": "\\(53\\) cm²",
        "correct": false,
        "feedback": "Chose \\(53\\) cm². Took away the sum of the corner's sides \\((60 − 4 − 3)\\); the corner is a rectangle whose area is \\(4 × 3 = 12\\) cm², so the area left is \\(60 − 12 = 48\\) cm².",
        "misconceptionId": "G7-SOLIDPARTS:d8-D"
      }
    ],
    "backward": "Chapter 8 shapes and nets: the area of a shape found by cutting it up or taking a piece away; fw: Level 3 D14 takes a scaled triangle away from a board.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-SOLIDPARTS:d8-A",
        "description": "Chose \\(36\\) cm²",
        "rootCause": "Faces, Edges and Vertices Confused (3D Shapes) — Took away \\(4 × 6\\) (used the card's width \\(6\\) cm for the corner's width); the corner is \\(4\\) cm by \\(3\\) cm, area \\(12\\) cm², so \\(60 − 12 = 48\\) cm².",
        "remediation": "A face is a flat surface, an edge is where two faces meet, a vertex is a corner where edges meet. A cuboid has 6 faces, 12 edges, 8 vertices."
      },
      {
        "misconceptionId": "G7-WRONGQ:d8-B",
        "description": "Chose \\(12\\) cm²",
        "rootCause": "Wrong Value Reported — Gave the area of the corner that is cut off \\((4 × 3)\\); the question asks for what is left, so \\(60 − 12 = 48\\) cm².",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G7-SOLIDPARTS:d8-D",
        "description": "Chose \\(53\\) cm²",
        "rootCause": "Faces, Edges and Vertices Confused (3D Shapes) — Took away the sum of the corner's sides \\((60 − 4 − 3)\\); the corner is a rectangle whose area is \\(4 × 3 = 12\\) cm², so the area left is \\(60 − 12 = 48\\) cm².",
        "remediation": "A face is a flat surface, an edge is where two faces meet, a vertex is a corner where edges meet. A cuboid has 6 faces, 12 edges, 8 vertices."
      }
    ]
  },
  {
    "itemId": "d9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Work and combined rates",
    "question": "Four workers finish a job in \\(6\\) days. All workers work at the same rate. How many workers finish it in \\(3\\) days?",
    "options": [
      {
        "text": "\\(2\\) workers",
        "correct": false,
        "feedback": "Chose \\(2\\) workers. Halved the workers because the days are halved; but the same job in half the time needs twice as many workers. The job is \\(4 × 6 = 24\\) days of one worker's work, and \\(24 ÷ 3 = 8\\) workers.",
        "misconceptionId": "G7-WORKRATE:d9-A"
      },
      {
        "text": "\\(7\\) workers",
        "correct": false,
        "feedback": "Chose \\(7\\) workers. Added the \\(3\\) days saved to the \\(4\\) workers \\((4 + 3 = 7)\\); the job is \\(4 × 6 = 24\\) days of one worker's work, so \\(3\\) days needs \\(24 ÷ 3 = 8\\) workers.",
        "misconceptionId": "G7-WORKRATE:d9-B"
      },
      {
        "text": "\\(8\\) workers",
        "correct": true,
        "feedback": "Correct. The job is \\(4 × 6 = 24\\) days of one worker's work, so finishing in \\(3\\) days needs \\(24 ÷ 3 = 8\\) workers."
      },
      {
        "text": "\\(3\\) workers",
        "correct": false,
        "feedback": "Chose \\(3\\) workers. Used the number of days as the number of workers; the job is \\(4 × 6 = 24\\) days of one worker's work, and \\(3\\) days needs \\(24 ÷ 3 = 8\\) workers.",
        "misconceptionId": "G7-WORKRATE:d9-D"
      }
    ],
    "backward": "Chapter 5 ratio and inverse proportion, here more workers for fewer days.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-WORKRATE:d9-A",
        "description": "Chose \\(2\\) workers",
        "rootCause": "Combined Work Rate Misused (Work and Time) — Halved the workers because the days are halved; but the same job in half the time needs twice as many workers.",
        "remediation": "The job is \\(4 × 6 = 24\\) days of one worker's work, and \\(24 ÷ 3 = 8\\) workers."
      },
      {
        "misconceptionId": "G7-WORKRATE:d9-B",
        "description": "Chose \\(7\\) workers",
        "rootCause": "Combined Work Rate Misused (Work and Time) — Added the \\(3\\) days saved to the \\(4\\) workers \\((4 + 3 = 7)\\); the job is \\(4 × 6 = 24\\) days of one worker's work, so \\(3\\) days needs \\(24 ÷ 3 = 8\\) workers.",
        "remediation": "Find the work of one worker in one day (or the part of the job each does in a day), add the rates, then divide the whole job by the total rate."
      },
      {
        "misconceptionId": "G7-WORKRATE:d9-D",
        "description": "Chose \\(3\\) workers",
        "rootCause": "Combined Work Rate Misused (Work and Time) — Used the number of days as the number of workers; the job is \\(4 × 6 = 24\\) days of one worker's work, and \\(3\\) days needs \\(24 ÷ 3 = 8\\) workers.",
        "remediation": "Find the work of one worker in one day (or the part of the job each does in a day), add the rates, then divide the whole job by the total rate."
      }
    ]
  },
  {
    "itemId": "d10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Number puzzles",
    "question": "The rows of a tent hold \\(1\\), \\(2\\), \\(3\\) and so on up to \\(10\\) people. How many people sit in the \\(10\\) rows altogether?",
    "options": [
      {
        "text": "\\(110\\) people",
        "correct": false,
        "feedback": "Chose \\(110\\) people. Each pair of rows adds to \\(11\\), but \\(10 × 11\\) counts every row twice; there are \\(5\\) pairs, so \\(5 × 11 = 55\\) people.",
        "misconceptionId": "G7-PAIRSUM:d10-A"
      },
      {
        "text": "\\(45\\) people",
        "correct": false,
        "feedback": "Chose \\(45\\) people. Added only \\(1\\) to \\(9\\) and left out the last row of \\(10\\) people; with it the total is \\(45 + 10 = 55\\) people.",
        "misconceptionId": "G7-FENCEPOST:d10-B"
      },
      {
        "text": "\\(100\\) people",
        "correct": false,
        "feedback": "Chose \\(100\\) people. Treated all \\(10\\) rows as holding \\(10\\) people; the rows hold \\(1\\), \\(2\\), \\(3\\) and so on, so the pairs give \\(5 × 11 = 55\\) people.",
        "misconceptionId": "G7-PAIRSUM:d10-C"
      },
      {
        "text": "\\(55\\) people",
        "correct": true,
        "feedback": "Correct. Pair the rows \\(1\\) and \\(10\\), \\(2\\) and \\(9\\), and so on: \\(5\\) pairs of \\(11\\) people, so \\(5 × 11 = 55\\) people."
      }
    ],
    "backward": "No Stage 8 objective covers number patterns; new here; fw: Level 4 D10 pairs the rows of a longer run.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-PAIRSUM:d10-A",
        "description": "Chose \\(110\\) people",
        "rootCause": "Pairing Sum Built Wrongly (Number of Pairs or Pair Total) — Each pair of rows adds to \\(11\\), but \\(10 × 11\\) counts every row twice; there are \\(5\\) pairs, so \\(5 × 11 = 55\\) people.",
        "remediation": "Pair the first with the last: each pair has the same total, and there are half as many pairs as numbers. Sum = pairs × pair total."
      },
      {
        "misconceptionId": "G7-FENCEPOST:d10-B",
        "description": "Chose \\(45\\) people",
        "rootCause": "Fence-Post Miscount (Steps and Items) — Added only \\(1\\) to \\(9\\) and left out the last row of \\(10\\) people; with it the total is \\(45 + 10 = 55\\) people.",
        "remediation": "There is one more item than gaps: count = (last − first) ÷ step + 1. Add 1 once, not at both ends."
      },
      {
        "misconceptionId": "G7-PAIRSUM:d10-C",
        "description": "Chose \\(100\\) people",
        "rootCause": "Pairing Sum Built Wrongly (Number of Pairs or Pair Total) — Treated all \\(10\\) rows as holding \\(10\\) people; the rows hold \\(1\\), \\(2\\), \\(3\\) and so on, so the pairs give \\(5 × 11 = 55\\) people.",
        "remediation": "Pair the first with the last: each pair has the same total, and there are half as many pairs as numbers. Sum = pairs × pair total."
      }
    ]
  },
  {
    "itemId": "d11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Circle area, sectors and rings",
    "question": "A flat steel washer has an outer radius of \\(5\\) cm and a round hole of radius \\(3\\) cm. What is the area of the steel, in terms of \\({\\pi}\\)?",
    "options": [
      {
        "text": "\\(34{\\pi}\\) cm²",
        "correct": false,
        "feedback": "Chose \\(34{\\pi}\\) cm². Added the two circles \\((25 + 9 = 34)\\); the hole holds no steel, so take it away: \\(25 − 9 = 16\\) and the area is \\(16{\\pi}\\) cm².",
        "misconceptionId": "G7-RINGAREA:d11-A"
      },
      {
        "text": "\\(16{\\pi}\\) cm²",
        "correct": true,
        "feedback": "Correct. The outer circle is \\(5 × 5 = 25{\\pi}\\) cm² and the hole is \\(3 × 3 = 9{\\pi}\\) cm², so the steel is \\(25{\\pi} − 9{\\pi} = 16{\\pi}\\) cm²."
      },
      {
        "text": "\\(2{\\pi}\\) cm²",
        "correct": false,
        "feedback": "Chose \\(2{\\pi}\\) cm². Took the radii away first \\((5 − 3 = 2)\\); each circle has its own area, \\(25{\\pi}\\) and \\(9{\\pi}\\), and \\(25 − 9 = 16\\), so the steel is \\(16{\\pi}\\) cm².",
        "misconceptionId": "G7-RINGAREA:d11-C"
      },
      {
        "text": "\\(4{\\pi}\\) cm²",
        "correct": false,
        "feedback": "Chose \\(4{\\pi}\\) cm². Took the radii away and then squared (\\(5 − 3 = 2\\), \\(2 × 2 = 4\\)); the ring is the big circle less the small circle, \\(25{\\pi} − 9{\\pi} = 16{\\pi}\\) cm².",
        "misconceptionId": "G7-RINGAREA:d11-D"
      }
    ],
    "backward": "No Stage 8 objective covers circle area; new here; fw: Level 3 D11 takes a quarter of a ring.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-RINGAREA:d11-A",
        "description": "Chose \\(34{\\pi}\\) cm²",
        "rootCause": "Ring or Cut-Out Area Found Wrongly (Circle Area) — Added the two circles \\((25 + 9 = 34)\\); the hole holds no steel, so take it away: \\(25 − 9 = 16\\) and the area is \\(16{\\pi}\\) cm².",
        "remediation": "A ring is the big circle's area minus the small circle's area: π(R × R − r × r), never π × (R − r) squared. Take away every part that is not covered."
      },
      {
        "misconceptionId": "G7-RINGAREA:d11-C",
        "description": "Chose \\(2{\\pi}\\) cm²",
        "rootCause": "Ring or Cut-Out Area Found Wrongly (Circle Area) — Took the radii away first \\((5 − 3 = 2)\\); each circle has its own area, \\(25{\\pi}\\) and \\(9{\\pi}\\), and \\(25 − 9 = 16\\), so the steel is \\(16{\\pi}\\) cm².",
        "remediation": "A ring is the big circle's area minus the small circle's area: π(R × R − r × r), never π × (R − r) squared. Take away every part that is not covered."
      },
      {
        "misconceptionId": "G7-RINGAREA:d11-D",
        "description": "Chose \\(4{\\pi}\\) cm²",
        "rootCause": "Ring or Cut-Out Area Found Wrongly (Circle Area) — Took the radii away and then squared (\\(5 − 3 = 2\\), \\(2 × 2 = 4\\)); the ring is the big circle less the small circle, \\(25{\\pi} − 9{\\pi} = 16{\\pi}\\) cm².",
        "remediation": "A ring is the big circle's area minus the small circle's area: π(R × R − r × r), never π × (R − r) squared. Take away every part that is not covered."
      }
    ]
  },
  {
    "itemId": "d12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Synthesis: rates and measure joined",
    "question": "A frog starts at \\(0\\) and hops \\(4\\) right, then \\(1\\) left, over and over. How many hops until it first lands on \\(10\\)?",
    "options": [
      {
        "text": "\\(5\\) hops",
        "correct": true,
        "feedback": "Correct. The landing spots are \\(4\\), \\(3\\), \\(7\\), \\(6\\) and then \\(10\\), so it first lands on \\(10\\) at the 5th hop."
      },
      {
        "text": "\\(4\\) hops",
        "correct": false,
        "feedback": "Chose \\(4\\) hops. Counted only the two full rounds, which end on \\(6\\); the next hop to the right lands on \\(10\\), which is the 5th hop.",
        "misconceptionId": "G7-COUNT:d12-B"
      },
      {
        "text": "\\(8\\) hops",
        "correct": false,
        "feedback": "Chose \\(8\\) hops. Divided \\(10\\) by the gain of \\(3\\) for each round and used \\(4\\) full rounds; the frog lands on \\(10\\) sooner, at the 5th hop, because a hop to the right comes before the hop back.",
        "misconceptionId": "G7-WORKBACK:d12-C"
      },
      {
        "text": "\\(3\\) hops",
        "correct": false,
        "feedback": "Chose \\(3\\) hops. Divided \\(10\\) by \\(4\\) and rounded up; the hops back cost steps too, and the landing spots \\(4\\), \\(3\\), \\(7\\), \\(6\\), \\(10\\) show that the 5th hop lands on \\(10\\).",
        "misconceptionId": "G7-FENCEPOST:d12-D"
      }
    ],
    "backward": "No Stage 8 objective covers hop and jump puzzles; new here.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-COUNT:d12-B",
        "description": "Chose \\(4\\) hops",
        "rootCause": "Counting Off-By-One — Counted only the two full rounds, which end on \\(6\\); the next hop to the right lands on \\(10\\), which is the 5th hop.",
        "remediation": "Count with a small case first and decide whether the end points are included."
      },
      {
        "misconceptionId": "G7-WORKBACK:d12-C",
        "description": "Chose \\(8\\) hops",
        "rootCause": "Inverse Operation Not Used When Working Back — Divided \\(10\\) by the gain of \\(3\\) for each round and used \\(4\\) full rounds; the frog lands on \\(10\\) sooner, at the 5th hop, because a hop to the right comes before the hop back.",
        "remediation": "To work back, start from the end and undo each change in reverse order with its inverse: an addition is undone by subtracting, a multiplication by dividing."
      },
      {
        "misconceptionId": "G7-FENCEPOST:d12-D",
        "description": "Chose \\(3\\) hops",
        "rootCause": "Fence-Post Miscount (Steps and Items) — Divided \\(10\\) by \\(4\\) and rounded up; the hops back cost steps too, and the landing spots \\(4\\), \\(3\\), \\(7\\), \\(6\\), \\(10\\) show that the 5th hop lands on \\(10\\).",
        "remediation": "There is one more item than gaps: count = (last − first) ÷ step + 1. Add 1 once, not at both ends."
      }
    ]
  },
  {
    "itemId": "d13",
    "order": 13,
    "cluster": "C1",
    "clusterName": "Speed, distance and time",
    "question": "A van at \\(20\\) km/h and a car at \\(30\\) km/h leave together for a lake \\(30\\) km away. How many minutes sooner does the car arrive?",
    "options": [
      {
        "text": "\\(90\\) minutes",
        "correct": false,
        "feedback": "Chose \\(90\\) minutes. Gave the van's own time, \\(30 ÷ 20 = 1.5\\) hours, which is \\(90\\) minutes; the question asks how much sooner the car arrives, which is the difference of the two times.",
        "misconceptionId": "G7-WRONGQ:d13-A"
      },
      {
        "text": "\\(36\\) minutes",
        "correct": false,
        "feedback": "Chose \\(36\\) minutes. Added the speeds, \\(20 + 30 = 50\\), and divided \\(30 ÷ 50 = 0.6\\) hours; each vehicle goes alone, so the time saved is the difference of the two times, \\(1.5 − 1 = 0.5\\) hours, which is \\(30\\) minutes.",
        "misconceptionId": "G7-SPEEDDT:d13-B"
      },
      {
        "text": "\\(60\\) minutes",
        "correct": false,
        "feedback": "Chose \\(60\\) minutes. Gave the car's own time, \\(30 ÷ 30 = 1\\) hour, which is \\(60\\) minutes; the time saved is \\(1.5 − 1 = 0.5\\) hours, which is \\(30\\) minutes.",
        "misconceptionId": "G7-TIME:d13-C"
      },
      {
        "text": "\\(30\\) minutes",
        "correct": true,
        "feedback": "Correct. The van takes \\(30 ÷ 20 = 1.5\\) hours and the car takes \\(30 ÷ 30 = 1\\) hour, so the car is \\(1.5 − 1 = 0.5\\) hours, which is \\(30\\) minutes sooner."
      }
    ],
    "backward": "No Stage 8 objective covers speed, distance and time; new here; fw: Level 4 D1 uses the same idea with a late start.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-WRONGQ:d13-A",
        "description": "Chose \\(90\\) minutes",
        "rootCause": "Wrong Value Reported — Gave the van's own time, \\(30 ÷ 20 = 1.5\\) hours, which is \\(90\\) minutes; the question asks how much sooner the car arrives, which is the difference of the two times.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G7-SPEEDDT:d13-B",
        "description": "Chose \\(36\\) minutes",
        "rootCause": "Speed, Distance and Time Relation Misused — Added the speeds, \\(20 + 30 = 50\\), and divided \\(30 ÷ 50 = 0.6\\) hours; each vehicle goes alone, so the time saved is the difference of the two times, \\(1.5 − 1 = 0.5\\) hours, which is \\(30\\) minutes.",
        "remediation": "Distance = speed × time, time = distance ÷ speed. Average speed = total distance ÷ total time, never the mean of the speeds. Towards each other, add the speeds; change minutes to hours first."
      },
      {
        "misconceptionId": "G7-TIME:d13-C",
        "description": "Chose \\(60\\) minutes",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — Gave the car's own time, \\(30 ÷ 30 = 1\\) hour, which is \\(60\\) minutes; the time saved is \\(1.5 − 1 = 0.5\\) hours, which is \\(30\\) minutes.",
        "remediation": "An hour has 60 minutes, not 100; for time zones add or subtract the difference and say which clock the answer uses."
      }
    ]
  },
  {
    "itemId": "d14",
    "order": 14,
    "cluster": "C4",
    "clusterName": "Area scale factors, dissection and nets",
    "question": "A square has area \\(4\\) cm². It is enlarged to a square of area \\(36\\) cm². How many times as long is each side of the new square?",
    "options": [
      {
        "text": "\\(9\\) times",
        "correct": false,
        "feedback": "Chose \\(9\\) times. Divided the areas \\((36 ÷ 4 = 9)\\), which says how many times as big the area is; the sides are \\(2\\) cm and \\(6\\) cm, so each side is \\(6 ÷ 2 = 3\\) times as long.",
        "misconceptionId": "G7-WRONGOP:d14-A"
      },
      {
        "text": "\\(3\\) times",
        "correct": true,
        "feedback": "Correct. The sides are \\(2\\) cm and \\(6\\) cm, so each side is \\(6 ÷ 2 = 3\\) times as long."
      },
      {
        "text": "\\(4\\) times",
        "correct": false,
        "feedback": "Chose \\(4\\) times. Took the difference of the sides \\((6 − 2)\\); how many times as long needs a division, so \\(6 ÷ 2 = 3\\) times.",
        "misconceptionId": "G7-WRONGOP:d14-C"
      },
      {
        "text": "\\(6\\) times",
        "correct": false,
        "feedback": "Chose \\(6\\) times. Gave the length of the new side, \\(6\\) cm, without comparing it with the old side of \\(2\\) cm; \\(6 ÷ 2 = 3\\) times.",
        "misconceptionId": "G7-INCOMPLETE:d14-D"
      }
    ],
    "backward": "Chapter 5 ratio and scale: every length is multiplied by the same number.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-WRONGOP:d14-A",
        "description": "Chose \\(9\\) times",
        "rootCause": "Wrong Operation Substituted — Divided the areas \\((36 ÷ 4 = 9)\\), which says how many times as big the area is; the sides are \\(2\\) cm and \\(6\\) cm, so each side is \\(6 ÷ 2 = 3\\) times as long.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G7-WRONGOP:d14-C",
        "description": "Chose \\(4\\) times",
        "rootCause": "Wrong Operation Substituted — Took the difference of the sides \\((6 − 2)\\); how many times as long needs a division, so \\(6 ÷ 2 = 3\\) times.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:d14-D",
        "description": "Chose \\(6\\) times",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Gave the length of the new side, \\(6\\) cm, without comparing it with the old side of \\(2\\) cm; \\(6 ÷ 2 = 3\\) times.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "d15",
    "order": 15,
    "cluster": "C2",
    "clusterName": "Work and combined rates",
    "question": "Each worker packs \\(12\\) boxes in one hour. How many boxes do \\(5\\) workers pack in \\(3\\) hours?",
    "options": [
      {
        "text": "\\(180\\) boxes",
        "correct": true,
        "feedback": "Correct. In one hour \\(5\\) workers pack \\(12 × 5 = 60\\) boxes, so in \\(3\\) hours they pack \\(60 × 3 = 180\\) boxes."
      },
      {
        "text": "\\(144\\) boxes",
        "correct": false,
        "feedback": "Chose \\(144\\) boxes. Counted only \\(4\\) workers \\((12 × 4 × 3 = 144)\\); there are \\(5\\) workers, so \\(12 × 5 × 3 = 180\\) boxes.",
        "misconceptionId": "G7-WORKRATE:d15-B"
      },
      {
        "text": "\\(36\\) boxes",
        "correct": false,
        "feedback": "Chose \\(36\\) boxes. Found what one worker packs in \\(3\\) hours \\((12 × 3 = 36)\\); there are \\(5\\) workers, so \\(36 × 5 = 180\\) boxes.",
        "misconceptionId": "G7-WORKRATE:d15-C"
      },
      {
        "text": "\\(51\\) boxes",
        "correct": false,
        "feedback": "Chose \\(51\\) boxes. Added the \\(12\\) boxes and the \\(5\\) workers and then multiplied by the \\(3\\) hours \\(((12 + 5) × 3 = 51)\\); \\(5\\) workers pack \\(12 × 5 = 60\\) boxes an hour, so the total is \\(60 × 3 = 180\\) boxes.",
        "misconceptionId": "G7-WORKRATE:d15-D"
      }
    ],
    "backward": "No Stage 8 objective covers work rates; new here.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-WORKRATE:d15-B",
        "description": "Chose \\(144\\) boxes",
        "rootCause": "Combined Work Rate Misused (Work and Time) — Counted only \\(4\\) workers \\((12 × 4 × 3 = 144)\\); there are \\(5\\) workers, so \\(12 × 5 × 3 = 180\\) boxes.",
        "remediation": "Find the work of one worker in one day (or the part of the job each does in a day), add the rates, then divide the whole job by the total rate."
      },
      {
        "misconceptionId": "G7-WORKRATE:d15-C",
        "description": "Chose \\(36\\) boxes",
        "rootCause": "Combined Work Rate Misused (Work and Time) — Found what one worker packs in \\(3\\) hours \\((12 × 3 = 36)\\); there are \\(5\\) workers, so \\(36 × 5 = 180\\) boxes.",
        "remediation": "Find the work of one worker in one day (or the part of the job each does in a day), add the rates, then divide the whole job by the total rate."
      },
      {
        "misconceptionId": "G7-WORKRATE:d15-D",
        "description": "Chose \\(51\\) boxes",
        "rootCause": "Combined Work Rate Misused (Work and Time) — Added the \\(12\\) boxes and the \\(5\\) workers and then multiplied by the \\(3\\) hours \\(((12 + 5) × 3 = 51)\\); \\(5\\) workers pack \\(12 × 5 = 60\\) boxes an hour, so the total is \\(60 × 3 = 180\\) boxes.",
        "remediation": "Find the work of one worker in one day (or the part of the job each does in a day), add the rates, then divide the whole job by the total rate."
      }
    ]
  },
  {
    "itemId": "d16",
    "order": 16,
    "cluster": "C5",
    "clusterName": "Number puzzles",
    "question": "A game triples a score each round, starting from \\(1\\). What is the units digit of the score after \\(6\\) rounds?",
    "options": [
      {
        "text": "units digit \\(8\\)",
        "correct": false,
        "feedback": "Chose units digit \\(8\\). Multiplied \\(3\\) by \\(6\\) \\((3 × 6 = 18)\\) and kept the \\(8\\); the score is multiplied by \\(3\\) six times, giving a last digit \\(9\\).",
        "misconceptionId": "G7-UNITSDIGIT:d16-A"
      },
      {
        "text": "units digit \\(6\\)",
        "correct": false,
        "feedback": "Chose units digit \\(6\\). Used the number of rounds as the units digit; the digits go \\(3\\), \\(9\\), \\(7\\), \\(1\\), \\(3\\), \\(9\\), so round \\(6\\) ends in \\(9\\).",
        "misconceptionId": "G7-UNITSDIGIT:d16-B"
      },
      {
        "text": "units digit \\(9\\)",
        "correct": true,
        "feedback": "Correct. The scores \\(3\\), \\(9\\), \\(27\\), \\(81\\), \\(243\\), \\(729\\) end in \\(3\\), \\(9\\), \\(7\\), \\(1\\), \\(3\\), \\(9\\), so after \\(6\\) rounds the units digit is \\(9\\)."
      },
      {
        "text": "units digit \\(3\\)",
        "correct": false,
        "feedback": "Chose units digit \\(3\\). Stopped one round early; after round \\(5\\) the score ends in \\(3\\), and round \\(6\\) ends in \\(9\\).",
        "misconceptionId": "G7-UNITSDIGIT:d16-D"
      }
    ],
    "backward": "Chapter 1 digits and place value, here to find the last digit.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-UNITSDIGIT:d16-A",
        "description": "Chose units digit \\(8\\)",
        "rootCause": "Units Digit Found From the Wrong Digits — Multiplied \\(3\\) by \\(6\\) \\((3 × 6 = 18)\\) and kept the \\(8\\); the score is multiplied by \\(3\\) six times, giving a last digit \\(9\\).",
        "remediation": "Only units digits decide the last digit: multiply (or add) the units digits and keep the units digit of that result."
      },
      {
        "misconceptionId": "G7-UNITSDIGIT:d16-B",
        "description": "Chose units digit \\(6\\)",
        "rootCause": "Units Digit Found From the Wrong Digits — Used the number of rounds as the units digit; the digits go \\(3\\), \\(9\\), \\(7\\), \\(1\\), \\(3\\), \\(9\\), so round \\(6\\) ends in \\(9\\).",
        "remediation": "Only units digits decide the last digit: multiply (or add) the units digits and keep the units digit of that result."
      },
      {
        "misconceptionId": "G7-UNITSDIGIT:d16-D",
        "description": "Chose units digit \\(3\\)",
        "rootCause": "Units Digit Found From the Wrong Digits — Stopped one round early; after round \\(5\\) the score ends in \\(3\\), and round \\(6\\) ends in \\(9\\).",
        "remediation": "Only units digits decide the last digit: multiply (or add) the units digits and keep the units digit of that result."
      }
    ]
  },
  {
    "itemId": "d17",
    "order": 17,
    "cluster": "C3",
    "clusterName": "Circle area, sectors and rings",
    "question": "A circular rangoli has a radius of \\(11\\) cm. What is its area, in terms of \\({\\pi}\\)?",
    "options": [
      {
        "text": "\\(22{\\pi}\\) cm²",
        "correct": false,
        "feedback": "Chose \\(22{\\pi}\\) cm². Doubled the radius \\((11 × 2 = 22)\\) instead of multiplying it by itself; the area needs \\(11 × 11 = 121\\), so it is \\(121{\\pi}\\) cm².",
        "misconceptionId": "G7-OPSWAP:d17-A"
      },
      {
        "text": "\\(242{\\pi}\\) cm²",
        "correct": false,
        "feedback": "Chose \\(242{\\pi}\\) cm². Squared the radius and then doubled the answer \\((121 × 2 = 242)\\); the area is the radius times itself, \\(11 × 11 = 121\\), so it is \\(121{\\pi}\\) cm².",
        "misconceptionId": "G7-WRONGOP:d17-B"
      },
      {
        "text": "\\(11{\\pi}\\) cm²",
        "correct": false,
        "feedback": "Chose \\(11{\\pi}\\) cm². Used the radius without squaring it; the area needs \\(11 × 11 = 121\\), so it is \\(121{\\pi}\\) cm².",
        "misconceptionId": "G7-INCOMPLETE:d17-C"
      },
      {
        "text": "\\(121{\\pi}\\) cm²",
        "correct": true,
        "feedback": "Correct. The radius is \\(11\\) cm, and \\(11 × 11 = 121\\), so the area is \\(121{\\pi}\\) cm²."
      }
    ],
    "backward": "No Stage 8 objective covers circle area; new here.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-OPSWAP:d17-A",
        "description": "Chose \\(22{\\pi}\\) cm²",
        "rootCause": "Wrong Operation Substituted — Doubled the radius \\((11 × 2 = 22)\\) instead of multiplying it by itself; the area needs \\(11 × 11 = 121\\), so it is \\(121{\\pi}\\) cm².",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G7-WRONGOP:d17-B",
        "description": "Chose \\(242{\\pi}\\) cm²",
        "rootCause": "Wrong Operation Substituted — Squared the radius and then doubled the answer \\((121 × 2 = 242)\\); the area is the radius times itself, \\(11 × 11 = 121\\), so it is \\(121{\\pi}\\) cm².",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:d17-C",
        "description": "Chose \\(11{\\pi}\\) cm²",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Used the radius without squaring it; the area needs \\(11 × 11 = 121\\), so it is \\(121{\\pi}\\) cm².",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "d18",
    "order": 18,
    "cluster": "C6",
    "clusterName": "Synthesis: rates and measure joined",
    "question": "Asha cycles \\(36\\) km in \\(3\\) hours. Binu cycles \\(45\\) km in \\(5\\) hours. Who is faster, and what shows it?",
    "options": [
      {
        "text": "Binu is faster: \\(45\\) km against \\(36\\) km",
        "correct": false,
        "feedback": "Chose Binu is faster: \\(45\\) km against \\(36\\) km. Compared the distances only; the times differ, so compare the distance in one hour: \\(12\\) km/h for Asha and \\(9\\) km/h for Binu.",
        "misconceptionId": "G7-COMPARE:d18-A"
      },
      {
        "text": "Binu is faster: \\(45 − 5 = 40\\) against \\(36 − 3 = 33\\)",
        "correct": false,
        "feedback": "Chose Binu is faster: \\(45 − 5 = 40\\) against \\(36 − 3 = 33\\). Took the hours away from the km; a speed is the distance divided by the time, \\(36 ÷ 3 = 12\\) km/h for Asha and \\(45 ÷ 5 = 9\\) km/h for Binu, so Asha is faster.",
        "misconceptionId": "G7-SPEEDDT:d18-B"
      },
      {
        "text": "Asha is faster: \\(12\\) km/h against \\(9\\) km/h",
        "correct": true,
        "feedback": "Correct. Asha goes \\(36 ÷ 3 = 12\\) km each hour and Binu goes \\(45 ÷ 5 = 9\\) km each hour, so Asha is faster."
      },
      {
        "text": "Binu is faster: \\(5\\) hours against \\(3\\) hours",
        "correct": false,
        "feedback": "Chose Binu is faster: \\(5\\) hours against \\(3\\) hours. Compared the times only; a longer ride does not mean a faster one, and the speeds are \\(12\\) km/h for Asha and \\(9\\) km/h for Binu.",
        "misconceptionId": "G7-SPEEDDT:d18-D"
      }
    ],
    "backward": "No Stage 8 objective covers rates and measure joined; new here.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-COMPARE:d18-A",
        "description": "Chose Binu is faster: \\(45\\) km against \\(36\\) km",
        "rootCause": "Values Not Actually Compared — Compared the distances only; the times differ, so compare the distance in one hour: \\(12\\) km/h for Asha and \\(9\\) km/h for Binu.",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
      },
      {
        "misconceptionId": "G7-SPEEDDT:d18-B",
        "description": "Chose Binu is faster: \\(45 − 5 = 40\\) against \\(36 − 3 = 33\\)",
        "rootCause": "Speed, Distance and Time Relation Misused — Took the hours away from the km; a speed is the distance divided by the time, \\(36 ÷ 3 = 12\\) km/h for Asha and \\(45 ÷ 5 = 9\\) km/h for Binu, so Asha is faster.",
        "remediation": "Distance = speed × time, time = distance ÷ speed. Average speed = total distance ÷ total time, never the mean of the speeds. Towards each other, add the speeds; change minutes to hours first."
      },
      {
        "misconceptionId": "G7-SPEEDDT:d18-D",
        "description": "Chose Binu is faster: \\(5\\) hours against \\(3\\) hours",
        "rootCause": "Speed, Distance and Time Relation Misused — Compared the times only; a longer ride does not mean a faster one, and the speeds are \\(12\\) km/h for Asha and \\(9\\) km/h for Binu.",
        "remediation": "Distance = speed × time, time = distance ÷ speed. Average speed = total distance ÷ total time, never the mean of the speeds. Towards each other, add the speeds; change minutes to hours first."
      }
    ]
  },
  {
    "itemId": "d19",
    "order": 19,
    "cluster": "C1",
    "clusterName": "Speed, distance and time",
    "question": "A tractor goes \\(18\\) km at \\(12\\) km/h. How many minutes does it take?",
    "options": [
      {
        "text": "\\(105\\) minutes",
        "correct": false,
        "feedback": "Chose \\(105\\) minutes. Found \\(18 ÷ 12 = 1.5\\) hours and read it as \\(1\\) hour \\(45\\) minutes; \\(0.5\\) hours is \\(30\\) minutes, so \\(1.5\\) hours is \\(60 + 30 = 90\\) minutes.",
        "misconceptionId": "G7-TIME:d19-A"
      },
      {
        "text": "\\(90\\) minutes",
        "correct": true,
        "feedback": "Correct. The time is the distance divided by the speed, \\(18 ÷ 12 = 1.5\\) hours, and \\(1.5\\) hours is \\(1.5 × 60 = 90\\) minutes."
      },
      {
        "text": "\\(216\\) minutes",
        "correct": false,
        "feedback": "Chose \\(216\\) minutes. Multiplied \\(18 × 12\\); the time is the distance divided by the speed, \\(18 ÷ 12 = 1.5\\) hours, which is \\(90\\) minutes.",
        "misconceptionId": "G7-SPEEDDT:d19-C"
      },
      {
        "text": "\\(60\\) minutes",
        "correct": false,
        "feedback": "Chose \\(60\\) minutes. Found \\(18 ÷ 12 = 1.5\\) hours and dropped the \\(0.5\\) of an hour; \\(0.5\\) hours is \\(30\\) minutes more, so \\(1.5\\) hours is \\(90\\) minutes.",
        "misconceptionId": "G7-TIME:d19-D"
      }
    ],
    "backward": "Chapter 9 converting units for changing hours to minutes.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-TIME:d19-A",
        "description": "Chose \\(105\\) minutes",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — Found \\(18 ÷ 12 = 1.5\\) hours and read it as \\(1\\) hour \\(45\\) minutes; \\(0.5\\) hours is \\(30\\) minutes, so \\(1.5\\) hours is \\(60 + 30 = 90\\) minutes.",
        "remediation": "An hour has 60 minutes, not 100; for time zones add or subtract the difference and say which clock the answer uses."
      },
      {
        "misconceptionId": "G7-SPEEDDT:d19-C",
        "description": "Chose \\(216\\) minutes",
        "rootCause": "Speed, Distance and Time Relation Misused — Multiplied \\(18 × 12\\); the time is the distance divided by the speed, \\(18 ÷ 12 = 1.5\\) hours, which is \\(90\\) minutes.",
        "remediation": "Distance = speed × time, time = distance ÷ speed. Average speed = total distance ÷ total time, never the mean of the speeds. Towards each other, add the speeds; change minutes to hours first."
      },
      {
        "misconceptionId": "G7-TIME:d19-D",
        "description": "Chose \\(60\\) minutes",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — Found \\(18 ÷ 12 = 1.5\\) hours and dropped the \\(0.5\\) of an hour; \\(0.5\\) hours is \\(30\\) minutes more, so \\(1.5\\) hours is \\(90\\) minutes.",
        "remediation": "An hour has 60 minutes, not 100; for time zones add or subtract the difference and say which clock the answer uses."
      }
    ]
  },
  {
    "itemId": "d20",
    "order": 20,
    "cluster": "C4",
    "clusterName": "Area scale factors, dissection and nets",
    "question": "A sheet is \\(12\\) cm by \\(8\\) cm. A corner triangle with sides \\(6\\) cm and \\(4\\) cm along the edges is cut off. What area is left?",
    "options": [
      {
        "text": "\\(84\\) cm²",
        "correct": true,
        "feedback": "Correct. The sheet has area \\(12 × 8 = 96\\) cm² and the triangle has area \\(6 × 4 ÷ 2 = 12\\) cm², so the area left is \\(96 − 12 = 84\\) cm²."
      },
      {
        "text": "\\(108\\) cm²",
        "correct": false,
        "feedback": "Chose \\(108\\) cm². Added the cut-off triangle to the sheet \\((96 + 12)\\); it is taken away, so \\(96 − 12 = 84\\) cm².",
        "misconceptionId": "G7-FENCEPOST:d20-B"
      },
      {
        "text": "\\(72\\) cm²",
        "correct": false,
        "feedback": "Chose \\(72\\) cm². Took away \\(6 × 4 = 24\\) cm², a whole rectangle; the corner is a triangle, half of that, \\(12\\) cm², so \\(96 − 12 = 84\\) cm².",
        "misconceptionId": "G7-TRIHALF:d20-C"
      },
      {
        "text": "\\(12\\) cm²",
        "correct": false,
        "feedback": "Chose \\(12\\) cm². Gave the area of the triangle that is cut off \\((6 × 4 ÷ 2)\\); the question asks for the sheet that is left, so \\(96 − 12 = 84\\) cm².",
        "misconceptionId": "G7-WRONGQ:d20-D"
      }
    ],
    "backward": "Chapter 8 shapes and nets: the area of a shape found by cutting it up or taking a piece away.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-FENCEPOST:d20-B",
        "description": "Chose \\(108\\) cm²",
        "rootCause": "Fence-Post Miscount (Steps and Items) — Added the cut-off triangle to the sheet \\((96 + 12)\\); it is taken away, so \\(96 − 12 = 84\\) cm².",
        "remediation": "There is one more item than gaps: count = (last − first) ÷ step + 1. Add 1 once, not at both ends."
      },
      {
        "misconceptionId": "G7-TRIHALF:d20-C",
        "description": "Chose \\(72\\) cm²",
        "rootCause": "Triangle Area Not Halved, or Halved Twice — Took away \\(6 × 4 = 24\\) cm², a whole rectangle; the corner is a triangle, half of that, \\(12\\) cm², so \\(96 − 12 = 84\\) cm².",
        "remediation": "A triangle is half of the rectangle with the same base and height: base × height ÷ 2, halving once."
      },
      {
        "misconceptionId": "G7-WRONGQ:d20-D",
        "description": "Chose \\(12\\) cm²",
        "rootCause": "Wrong Value Reported — Gave the area of the triangle that is cut off \\((6 × 4 ÷ 2)\\); the question asks for the sheet that is left, so \\(96 − 12 = 84\\) cm².",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      }
    ]
  },
  {
    "itemId": "d21",
    "order": 21,
    "cluster": "C2",
    "clusterName": "Work and combined rates",
    "question": "Asha, Binu and Chitra clean a hall. How many days do they take working together? Rates: Asha \\(18\\) days, Binu \\(9\\) days, Chitra \\(6\\) days",
    "options": [
      {
        "text": "\\(2\\) days",
        "correct": false,
        "feedback": "Chose \\(2\\) days. Shared Chitra's \\(6\\) days among the three workers \\((6 ÷ 3 = 2)\\), as if all were as quick as she is; Asha and Binu are slower, so the rates add to \\(\\frac{1}{3}\\) of the hall a day and the hall takes \\(3\\) days.",
        "misconceptionId": "G7-WORKRATE:d21-A"
      },
      {
        "text": "\\(33\\) days",
        "correct": false,
        "feedback": "Chose \\(33\\) days. Added the three times; more workers shorten the job. Their rates add: \\(\\frac{1}{18} + \\frac{1}{9} + \\frac{1}{6} = \\frac{1}{3}\\) of the hall a day, so the hall takes \\(3\\) days.",
        "misconceptionId": "G7-WORKRATE:d21-B"
      },
      {
        "text": "\\(3\\) days",
        "correct": true,
        "feedback": "Correct. In one day they do \\(\\frac{1}{18} + \\frac{1}{9} + \\frac{1}{6} = \\frac{1}{18} + \\frac{2}{18} + \\frac{3}{18} = \\frac{6}{18} = \\frac{1}{3}\\) of the hall, so the whole hall takes \\(3\\) days."
      },
      {
        "text": "\\(3.6\\) days",
        "correct": false,
        "feedback": "Chose \\(3.6\\) days. Left out Asha, the slowest worker (\\(\\frac{1}{9} + \\frac{1}{6} = \\frac{5}{18}\\) of the hall a day, which is \\(3.6\\) days); all three work, and Asha's \\(\\frac{1}{18}\\) makes the total \\(\\frac{1}{3}\\) of the hall a day, so \\(3\\) days.",
        "misconceptionId": "G7-WORKRATE:d21-D"
      }
    ],
    "backward": "No Stage 8 objective covers work and combined rates; new here; fw: Level 4 D9 has three workers who join at different times.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-WORKRATE:d21-A",
        "description": "Chose \\(2\\) days",
        "rootCause": "Combined Work Rate Misused (Work and Time) — Shared Chitra's \\(6\\) days among the three workers \\((6 ÷ 3 = 2)\\), as if all were as quick as she is; Asha and Binu are slower, so the rates add to \\(\\frac{1}{3}\\) of the hall a day and the hall takes \\(3\\) days.",
        "remediation": "Find the work of one worker in one day (or the part of the job each does in a day), add the rates, then divide the whole job by the total rate."
      },
      {
        "misconceptionId": "G7-WORKRATE:d21-B",
        "description": "Chose \\(33\\) days",
        "rootCause": "Combined Work Rate Misused (Work and Time) — Added the three times; more workers shorten the job.",
        "remediation": "Their rates add: \\(\\frac{1}{18} + \\frac{1}{9} + \\frac{1}{6} = \\frac{1}{3}\\) of the hall a day, so the hall takes \\(3\\) days."
      },
      {
        "misconceptionId": "G7-WORKRATE:d21-D",
        "description": "Chose \\(3.6\\) days",
        "rootCause": "Combined Work Rate Misused (Work and Time) — Left out Asha, the slowest worker (\\(\\frac{1}{9} + \\frac{1}{6} = \\frac{5}{18}\\) of the hall a day, which is \\(3.6\\) days); all three work, and Asha's \\(\\frac{1}{18}\\) makes the total \\(\\frac{1}{3}\\) of the hall a day, so \\(3\\) days.",
        "remediation": "Find the work of one worker in one day (or the part of the job each does in a day), add the rates, then divide the whole job by the total rate."
      }
    ]
  },
  {
    "itemId": "d22",
    "order": 22,
    "cluster": "C5",
    "clusterName": "Number puzzles",
    "question": "A list begins \\(12\\), \\(17\\), \\(22\\) and goes up by \\(5\\) each time to \\(67\\). How many numbers are in the list?",
    "options": [
      {
        "text": "\\(11\\) numbers",
        "correct": false,
        "feedback": "Chose \\(11\\) numbers. Found the number of gaps, \\((67 − 12) ÷ 5 = 11\\), and forgot that the first number needs counting too.",
        "misconceptionId": "G7-FENCEPOST:d22-A"
      },
      {
        "text": "\\(13\\) numbers",
        "correct": false,
        "feedback": "Chose \\(13\\) numbers. Divided the last number by the step (\\(67 ÷ 5 = 13\\) and a bit); the list does not start at \\(0\\), so count the gaps from \\(12\\) and add \\(1\\).",
        "misconceptionId": "G7-FENCEPOST:d22-B"
      },
      {
        "text": "\\(10\\) numbers",
        "correct": false,
        "feedback": "Chose \\(10\\) numbers. Counted only the numbers between \\(12\\) and \\(67\\) and left out both ends; both are in the list, so there are \\(10 + 2 = 12\\) numbers.",
        "misconceptionId": "G7-FENCEPOST:d22-C"
      },
      {
        "text": "\\(12\\) numbers",
        "correct": true,
        "feedback": "Correct. From \\(12\\) to \\(67\\) is \\(55\\), which is \\(11\\) steps of \\(5\\), and the \\(12\\) itself makes one more number, so \\(12\\) numbers."
      }
    ],
    "backward": "No Stage 8 objective covers number patterns; new here.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-FENCEPOST:d22-A",
        "description": "Chose \\(11\\) numbers",
        "rootCause": "Fence-Post Miscount (Steps and Items) — Found the number of gaps, \\((67 − 12) ÷ 5 = 11\\), and forgot that the first number needs counting too.",
        "remediation": "There is one more item than gaps: count = (last − first) ÷ step + 1. Add 1 once, not at both ends."
      },
      {
        "misconceptionId": "G7-FENCEPOST:d22-B",
        "description": "Chose \\(13\\) numbers",
        "rootCause": "Fence-Post Miscount (Steps and Items) — Divided the last number by the step (\\(67 ÷ 5 = 13\\) and a bit); the list does not start at \\(0\\), so count the gaps from \\(12\\) and add \\(1\\).",
        "remediation": "There is one more item than gaps: count = (last − first) ÷ step + 1. Add 1 once, not at both ends."
      },
      {
        "misconceptionId": "G7-FENCEPOST:d22-C",
        "description": "Chose \\(10\\) numbers",
        "rootCause": "Fence-Post Miscount (Steps and Items) — Counted only the numbers between \\(12\\) and \\(67\\) and left out both ends; both are in the list, so there are \\(10 + 2 = 12\\) numbers.",
        "remediation": "There is one more item than gaps: count = (last − first) ÷ step + 1. Add 1 once, not at both ends."
      }
    ]
  },
  {
    "itemId": "d23",
    "order": 23,
    "cluster": "C3",
    "clusterName": "Circle area, sectors and rings",
    "question": "A round pond has diameter \\(16\\) m. A round island of radius \\(3\\) m sits at its centre. What is the area of the water, in terms of \\({\\pi}\\)?",
    "options": [
      {
        "text": "\\(55{\\pi}\\) m²",
        "correct": true,
        "feedback": "Correct. The pond's radius is half of \\(16\\) m, which is \\(8\\) m, so its circle is \\(8 × 8 = 64{\\pi}\\) m². The island is \\(3 × 3 = 9{\\pi}\\) m², so the water is \\(64{\\pi} − 9{\\pi} = 55{\\pi}\\) m²."
      },
      {
        "text": "\\(25{\\pi}\\) m²",
        "correct": false,
        "feedback": "Chose \\(25{\\pi}\\) m². Took the radii away first (\\(8 − 3 = 5\\), \\(5 × 5 = 25\\)); the water is the pond's circle less the island's circle, \\(64{\\pi} − 9{\\pi} = 55{\\pi}\\) m².",
        "misconceptionId": "G7-RINGAREA:d23-B"
      },
      {
        "text": "\\(64{\\pi}\\) m²",
        "correct": false,
        "feedback": "Chose \\(64{\\pi}\\) m². Gave the whole pond and forgot the island; the island's \\(9{\\pi}\\) m² is not water, so \\(64{\\pi} − 9{\\pi} = 55{\\pi}\\) m².",
        "misconceptionId": "G7-RINGAREA:d23-C"
      },
      {
        "text": "\\(247{\\pi}\\) m²",
        "correct": false,
        "feedback": "Chose \\(247{\\pi}\\) m². Used the diameter \\(16\\) m as the radius \\((16 × 16 = 256)\\) and took away \\(9\\); the pond's radius is \\(8\\) m, so \\(64 − 9 = 55\\) and the water is \\(55{\\pi}\\) m².",
        "misconceptionId": "G7-RADIUSDIAM:d23-D"
      }
    ],
    "backward": "No Stage 8 objective covers circle area; new here.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-RINGAREA:d23-B",
        "description": "Chose \\(25{\\pi}\\) m²",
        "rootCause": "Ring or Cut-Out Area Found Wrongly (Circle Area) — Took the radii away first (\\(8 − 3 = 5\\), \\(5 × 5 = 25\\)); the water is the pond's circle less the island's circle, \\(64{\\pi} − 9{\\pi} = 55{\\pi}\\) m².",
        "remediation": "A ring is the big circle's area minus the small circle's area: π(R × R − r × r), never π × (R − r) squared. Take away every part that is not covered."
      },
      {
        "misconceptionId": "G7-RINGAREA:d23-C",
        "description": "Chose \\(64{\\pi}\\) m²",
        "rootCause": "Ring or Cut-Out Area Found Wrongly (Circle Area) — Gave the whole pond and forgot the island; the island's \\(9{\\pi}\\) m² is not water, so \\(64{\\pi} − 9{\\pi} = 55{\\pi}\\) m².",
        "remediation": "A ring is the big circle's area minus the small circle's area: π(R × R − r × r), never π × (R − r) squared. Take away every part that is not covered."
      },
      {
        "misconceptionId": "G7-RADIUSDIAM:d23-D",
        "description": "Chose \\(247{\\pi}\\) m²",
        "rootCause": "Diameter Used as the Radius (Circle Area) — Used the diameter \\(16\\) m as the radius \\((16 × 16 = 256)\\) and took away \\(9\\); the pond's radius is \\(8\\) m, so \\(64 − 9 = 55\\) and the water is \\(55{\\pi}\\) m².",
        "remediation": "The radius is half the diameter. A circle that just fits in a square has the side as its diameter. Area = π × radius × radius."
      }
    ]
  },
  {
    "itemId": "d24",
    "order": 24,
    "cluster": "C6",
    "clusterName": "Synthesis: rates and measure joined",
    "question": "A bus trip takes \\(3\\) hours. Use the clues to find the distance, then the speed of the bus. Clues: \\(1\\)) the distance in km is a two-digit number; \\(2\\)) its digits add up to \\(9\\); \\(3\\)) its tens digit is twice its units digit",
    "options": [
      {
        "text": "\\(63\\) km/h",
        "correct": false,
        "feedback": "Chose \\(63\\) km/h. Found the distance \\(63\\) km and stopped; the speed is the distance for each hour, \\(63 ÷ 3 = 21\\) km/h.",
        "misconceptionId": "G7-SPEEDDT:d24-A"
      },
      {
        "text": "\\(21\\) km/h",
        "correct": true,
        "feedback": "Correct. The tens digit is twice the units digit and the digits add up to \\(9\\), so the digits are \\(6\\) and \\(3\\) and the distance is \\(63\\) km. The speed is \\(63 ÷ 3 = 21\\) km/h."
      },
      {
        "text": "\\(12\\) km/h",
        "correct": false,
        "feedback": "Chose \\(12\\) km/h. Put the digits the wrong way round (\\(36\\) km); the tens digit is the larger, twice the units digit, so the distance is \\(63\\) km and the speed is \\(63 ÷ 3 = 21\\) km/h.",
        "misconceptionId": "G7-SPEEDDT:d24-C"
      },
      {
        "text": "\\(14\\) km/h",
        "correct": false,
        "feedback": "Chose \\(14\\) km/h. Used \\(42\\) km, where the tens digit is twice the units digit but the digits add up to \\(6\\); clue \\(2\\) needs a digit sum of \\(9\\), so the distance is \\(63\\) km and the speed is \\(21\\) km/h.",
        "misconceptionId": "G7-SPEEDDT:d24-D"
      }
    ],
    "backward": "No Stage 8 objective covers rates and measure joined; new here; fw: Level 4 D12 uses a digit puzzle to find a distance and then the speed.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-SPEEDDT:d24-A",
        "description": "Chose \\(63\\) km/h",
        "rootCause": "Speed, Distance and Time Relation Misused — Found the distance \\(63\\) km and stopped; the speed is the distance for each hour, \\(63 ÷ 3 = 21\\) km/h.",
        "remediation": "Distance = speed × time, time = distance ÷ speed. Average speed = total distance ÷ total time, never the mean of the speeds. Towards each other, add the speeds; change minutes to hours first."
      },
      {
        "misconceptionId": "G7-SPEEDDT:d24-C",
        "description": "Chose \\(12\\) km/h",
        "rootCause": "Speed, Distance and Time Relation Misused — Put the digits the wrong way round (\\(36\\) km); the tens digit is the larger, twice the units digit, so the distance is \\(63\\) km and the speed is \\(63 ÷ 3 = 21\\) km/h.",
        "remediation": "Distance = speed × time, time = distance ÷ speed. Average speed = total distance ÷ total time, never the mean of the speeds. Towards each other, add the speeds; change minutes to hours first."
      },
      {
        "misconceptionId": "G7-SPEEDDT:d24-D",
        "description": "Chose \\(14\\) km/h",
        "rootCause": "Speed, Distance and Time Relation Misused — Used \\(42\\) km, where the tens digit is twice the units digit but the digits add up to \\(6\\); clue \\(2\\) needs a digit sum of \\(9\\), so the distance is \\(63\\) km and the speed is \\(21\\) km/h.",
        "remediation": "Distance = speed × time, time = distance ÷ speed. Average speed = total distance ÷ total time, never the mean of the speeds. Towards each other, add the speeds; change minutes to hours first."
      }
    ]
  }
];

const recheckItems = [
  {
    "itemId": "r1",
    "order": 1,
    "cluster": "C1",
    "clusterName": "Speed, distance and time",
    "question": "A lorry goes \\(15\\) km at \\(20\\) km/h. How many minutes does it take?",
    "options": [
      {
        "text": "\\(60\\) minutes",
        "correct": false,
        "feedback": "Chose \\(60\\) minutes. Rounded \\(0.75\\) hours up to a whole hour; three quarters of an hour is \\(0.75 × 60 = 45\\) minutes.",
        "misconceptionId": "G7-ROUND:r1-A"
      },
      {
        "text": "\\(35\\) minutes",
        "correct": false,
        "feedback": "Chose \\(35\\) minutes. Added \\(15 + 20\\); the time is the distance divided by the speed, \\(15 ÷ 20 = 0.75\\) hours, which is \\(45\\) minutes.",
        "misconceptionId": "G7-SPEEDDT:r1-B"
      },
      {
        "text": "\\(0.75\\) minutes",
        "correct": false,
        "feedback": "Chose \\(0.75\\) minutes. Found \\(15 ÷ 20 = 0.75\\) and wrote it as minutes; it is \\(0.75\\) hours, and \\(0.75 × 60 = 45\\) minutes.",
        "misconceptionId": "G7-TIME:r1-C"
      },
      {
        "text": "\\(45\\) minutes",
        "correct": true,
        "feedback": "Correct. The time is \\(15 ÷ 20 = 0.75\\) hours, and \\(0.75\\) hours is \\(0.75 × 60 = 45\\) minutes."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for turning a distance and a speed into minutes.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-ROUND:r1-A",
        "description": "Chose \\(60\\) minutes",
        "rootCause": "Rounding or Significant Figures Error — Rounded \\(0.75\\) hours up to a whole hour; three quarters of an hour is \\(0.75 × 60 = 45\\) minutes.",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      },
      {
        "misconceptionId": "G7-SPEEDDT:r1-B",
        "description": "Chose \\(35\\) minutes",
        "rootCause": "Speed, Distance and Time Relation Misused — Added \\(15 + 20\\); the time is the distance divided by the speed, \\(15 ÷ 20 = 0.75\\) hours, which is \\(45\\) minutes.",
        "remediation": "Distance = speed × time, time = distance ÷ speed. Average speed = total distance ÷ total time, never the mean of the speeds. Towards each other, add the speeds; change minutes to hours first."
      },
      {
        "misconceptionId": "G7-TIME:r1-C",
        "description": "Chose \\(0.75\\) minutes",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — Found \\(15 ÷ 20 = 0.75\\) and wrote it as minutes; it is \\(0.75\\) hours, and \\(0.75 × 60 = 45\\) minutes.",
        "remediation": "An hour has 60 minutes, not 100; for time zones add or subtract the difference and say which clock the answer uses."
      }
    ]
  },
  {
    "itemId": "r2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Area scale factors, dissection and nets",
    "question": "Meena paints a red corner triangle, with sides \\(6\\) cm and \\(5\\) cm along the edges, on a \\(14\\) cm by \\(9\\) cm board. What area is not red?",
    "options": [
      {
        "text": "\\(96\\) cm²",
        "correct": false,
        "feedback": "Chose \\(96\\) cm². Took away \\(6 × 5 = 30\\) cm², a whole rectangle; the red corner is a triangle, half of that, \\(15\\) cm², so \\(126 − 15 = 111\\) cm².",
        "misconceptionId": "G7-TRIHALF:r2-A"
      },
      {
        "text": "\\(111\\) cm²",
        "correct": true,
        "feedback": "Correct. The board has area \\(14 × 9 = 126\\) cm² and the red triangle has area \\(6 × 5 ÷ 2 = 15\\) cm², so the area not red is \\(126 − 15 = 111\\) cm²."
      },
      {
        "text": "\\(32\\) cm²",
        "correct": false,
        "feedback": "Chose \\(32\\) cm². Took \\(6\\) cm off the length and \\(5\\) cm off the width and multiplied \\((8 × 4)\\); only a corner is red, so the area not red is \\(14 × 9 − 6 × 5 ÷ 2 = 111\\) cm².",
        "misconceptionId": "G7-INCOMPLETE:r2-C"
      },
      {
        "text": "\\(115\\) cm²",
        "correct": false,
        "feedback": "Chose \\(115\\) cm². Took the sum of the two sides \\((6 + 5 = 11)\\) away from the area; the red part is a triangle with area \\(6 × 5 ÷ 2 = 15\\) cm², so \\(126 − 15 = 111\\) cm².",
        "misconceptionId": "G7-OTHER:r2-D"
      }
    ],
    "backward": "Earlier in this chapter a corner triangle was cut off a rectangle and its area taken away.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-TRIHALF:r2-A",
        "description": "Chose \\(96\\) cm²",
        "rootCause": "Triangle Area Not Halved, or Halved Twice — Took away \\(6 × 5 = 30\\) cm², a whole rectangle; the red corner is a triangle, half of that, \\(15\\) cm², so \\(126 − 15 = 111\\) cm².",
        "remediation": "A triangle is half of the rectangle with the same base and height: base × height ÷ 2, halving once."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:r2-C",
        "description": "Chose \\(32\\) cm²",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Took \\(6\\) cm off the length and \\(5\\) cm off the width and multiplied \\((8 × 4)\\); only a corner is red, so the area not red is \\(14 × 9 − 6 × 5 ÷ 2 = 111\\) cm².",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G7-OTHER:r2-D",
        "description": "Chose \\(115\\) cm²",
        "rootCause": "Not Yet Grouped (Grade 7) — Took the sum of the two sides \\((6 + 5 = 11)\\) away from the area; the red part is a triangle with area \\(6 × 5 ÷ 2 = 15\\) cm², so \\(126 − 15 = 111\\) cm².",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "r3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Work and combined rates",
    "question": "Three tailors stitch a batch of caps. How many days do they take working together? Rates: Meena \\(36\\) days, Ravi \\(18\\) days, Sana \\(12\\) days",
    "options": [
      {
        "text": "\\(6\\) days",
        "correct": true,
        "feedback": "Correct. In one day they do \\(\\frac{1}{36} + \\frac{1}{18} + \\frac{1}{12} = \\frac{1}{36} + \\frac{2}{36} + \\frac{3}{36} = \\frac{6}{36} = \\frac{1}{6}\\) of the batch, so the whole batch takes \\(6\\) days."
      },
      {
        "text": "\\(12\\) days",
        "correct": false,
        "feedback": "Chose \\(12\\) days. Shared the slowest time among the workers \\((36 ÷ 3 = 12)\\); the workers are not equally fast, so their rates are added: \\(\\frac{1}{36} + \\frac{1}{18} + \\frac{1}{12} = \\frac{1}{6}\\) of the batch a day, which is \\(6\\) days.",
        "misconceptionId": "G7-WORKRATE:r3-B"
      },
      {
        "text": "\\(4\\) days",
        "correct": false,
        "feedback": "Chose \\(4\\) days. Shared Sana's \\(12\\) days among the three workers \\((12 ÷ 3 = 4)\\), as if all were as quick as she is; Meena and Ravi are slower, so the rates add to \\(\\frac{1}{6}\\) of the batch a day and the batch takes \\(6\\) days.",
        "misconceptionId": "G7-WORKRATE:r3-C"
      },
      {
        "text": "\\(22\\) days",
        "correct": false,
        "feedback": "Chose \\(22\\) days. Took the mean of \\(36\\), \\(18\\) and \\(12\\) days \\((66 ÷ 3 = 22)\\); together they are faster than the quickest alone, so times are not averaged: the rates add to \\(\\frac{1}{6}\\) of the batch a day, which is \\(6\\) days.",
        "misconceptionId": "G7-WRONGOP:r3-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for three workers working together.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-WORKRATE:r3-B",
        "description": "Chose \\(12\\) days",
        "rootCause": "Combined Work Rate Misused (Work and Time) — Shared the slowest time among the workers \\((36 ÷ 3 = 12)\\); the workers are not equally fast, so their rates are added: \\(\\frac{1}{36} + \\frac{1}{18} + \\frac{1}{12} = \\frac{1}{6}\\) of the batch a day, which is \\(6\\) days.",
        "remediation": "Find the work of one worker in one day (or the part of the job each does in a day), add the rates, then divide the whole job by the total rate."
      },
      {
        "misconceptionId": "G7-WORKRATE:r3-C",
        "description": "Chose \\(4\\) days",
        "rootCause": "Combined Work Rate Misused (Work and Time) — Shared Sana's \\(12\\) days among the three workers \\((12 ÷ 3 = 4)\\), as if all were as quick as she is; Meena and Ravi are slower, so the rates add to \\(\\frac{1}{6}\\) of the batch a day and the batch takes \\(6\\) days.",
        "remediation": "Find the work of one worker in one day (or the part of the job each does in a day), add the rates, then divide the whole job by the total rate."
      },
      {
        "misconceptionId": "G7-WRONGOP:r3-D",
        "description": "Chose \\(22\\) days",
        "rootCause": "Wrong Operation Substituted — Took the mean of \\(36\\), \\(18\\) and \\(12\\) days \\((66 ÷ 3 = 22)\\); together they are faster than the quickest alone, so times are not averaged: the rates add to \\(\\frac{1}{6}\\) of the batch a day, which is \\(6\\) days.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "r4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Number puzzles",
    "question": "A painter numbers seats \\(20\\), \\(26\\), \\(32\\) and so on, adding \\(6\\) each time, up to \\(98\\). How many numbers does he paint?",
    "options": [
      {
        "text": "\\(12\\) numbers",
        "correct": false,
        "feedback": "Chose \\(12\\) numbers. Found \\(13\\) gaps and then took one away; the first number is added to the gaps, not taken off.",
        "misconceptionId": "G7-FENCEPOST:r4-A"
      },
      {
        "text": "\\(78\\) numbers",
        "correct": false,
        "feedback": "Chose \\(78\\) numbers. Stopped at the difference \\(98 − 20 = 78\\) and never divided by the step of \\(6\\).",
        "misconceptionId": "G7-PIVALUE:r4-B"
      },
      {
        "text": "\\(14\\) numbers",
        "correct": true,
        "feedback": "Correct. From \\(20\\) to \\(98\\) is \\(78\\), which is \\(13\\) steps of \\(6\\), and the \\(20\\) itself makes one more, so \\(14\\) numbers."
      },
      {
        "text": "\\(79\\) numbers",
        "correct": false,
        "feedback": "Chose \\(79\\) numbers. Counted every whole number from \\(20\\) to \\(98\\) \\((98 − 20 + 1)\\); the seats are numbered only every 6th number.",
        "misconceptionId": "G7-FENCEPOST:r4-D"
      }
    ],
    "backward": "Earlier in this chapter the same count was made for a list that goes up by equal steps.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-FENCEPOST:r4-A",
        "description": "Chose \\(12\\) numbers",
        "rootCause": "Fence-Post Miscount (Steps and Items) — Found \\(13\\) gaps and then took one away; the first number is added to the gaps, not taken off.",
        "remediation": "There is one more item than gaps: count = (last − first) ÷ step + 1. Add 1 once, not at both ends."
      },
      {
        "misconceptionId": "G7-PIVALUE:r4-B",
        "description": "Chose \\(78\\) numbers",
        "rootCause": "Wrong Value of Pi or Last Step Missing (Circle Area) — Stopped at the difference \\(98 − 20 = 78\\) and never divided by the step of \\(6\\).",
        "remediation": "Use the value of π the question gives, then finish the last step: cost = area × rate, litres = area ÷ cover."
      },
      {
        "misconceptionId": "G7-FENCEPOST:r4-D",
        "description": "Chose \\(79\\) numbers",
        "rootCause": "Fence-Post Miscount (Steps and Items) — Counted every whole number from \\(20\\) to \\(98\\) \\((98 − 20 + 1)\\); the seats are numbered only every 6th number.",
        "remediation": "There is one more item than gaps: count = (last − first) ÷ step + 1. Add 1 once, not at both ends."
      }
    ]
  },
  {
    "itemId": "r5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Circle area, sectors and rings",
    "question": "Asha cuts a round hole of radius \\(4\\) cm at the centre of a steel disc of diameter \\(20\\) cm. What area is left, in terms of \\({\\pi}\\)?",
    "options": [
      {
        "text": "\\(384{\\pi}\\) cm²",
        "correct": false,
        "feedback": "Chose \\(384{\\pi}\\) cm². Used the diameter \\(20\\) cm as the radius \\((20 × 20 = 400)\\) and took away \\(16\\); the plate's radius is \\(10\\) cm, so \\(100 − 16 = 84\\) and the steel is \\(84{\\pi}\\) cm².",
        "misconceptionId": "G7-RADIUSDIAM:r5-A"
      },
      {
        "text": "\\(84{\\pi}\\) cm²",
        "correct": true,
        "feedback": "Correct. The plate's radius is half of \\(20\\) cm, which is \\(10\\) cm, so its circle is \\(10 × 10 = 100{\\pi}\\) cm². The hole is \\(4 × 4 = 16{\\pi}\\) cm², so the steel is \\(100{\\pi} − 16{\\pi} = 84{\\pi}\\) cm²."
      },
      {
        "text": "\\(116{\\pi}\\) cm²",
        "correct": false,
        "feedback": "Chose \\(116{\\pi}\\) cm². Added the plate and the hole \\((100 + 16 = 116)\\); the hole is cut out, so take it away: \\(100 − 16 = 84\\) and the steel is \\(84{\\pi}\\) cm².",
        "misconceptionId": "G7-RINGAREA:r5-C"
      },
      {
        "text": "\\(6{\\pi}\\) cm²",
        "correct": false,
        "feedback": "Chose \\(6{\\pi}\\) cm². Took the radii away \\((10 − 4 = 6)\\) and used that number in front of \\({\\pi}\\); each circle has its own area, \\(100{\\pi}\\) and \\(16{\\pi}\\), so the steel is \\(84{\\pi}\\) cm².",
        "misconceptionId": "G7-RINGAREA:r5-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding a ring when one radius comes from a diameter.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-RADIUSDIAM:r5-A",
        "description": "Chose \\(384{\\pi}\\) cm²",
        "rootCause": "Diameter Used as the Radius (Circle Area) — Used the diameter \\(20\\) cm as the radius \\((20 × 20 = 400)\\) and took away \\(16\\); the plate's radius is \\(10\\) cm, so \\(100 − 16 = 84\\) and the steel is \\(84{\\pi}\\) cm².",
        "remediation": "The radius is half the diameter. A circle that just fits in a square has the side as its diameter. Area = π × radius × radius."
      },
      {
        "misconceptionId": "G7-RINGAREA:r5-C",
        "description": "Chose \\(116{\\pi}\\) cm²",
        "rootCause": "Ring or Cut-Out Area Found Wrongly (Circle Area) — Added the plate and the hole \\((100 + 16 = 116)\\); the hole is cut out, so take it away: \\(100 − 16 = 84\\) and the steel is \\(84{\\pi}\\) cm².",
        "remediation": "A ring is the big circle's area minus the small circle's area: π(R × R − r × r), never π × (R − r) squared. Take away every part that is not covered."
      },
      {
        "misconceptionId": "G7-RINGAREA:r5-D",
        "description": "Chose \\(6{\\pi}\\) cm²",
        "rootCause": "Ring or Cut-Out Area Found Wrongly (Circle Area) — Took the radii away \\((10 − 4 = 6)\\) and used that number in front of \\({\\pi}\\); each circle has its own area, \\(100{\\pi}\\) and \\(16{\\pi}\\), so the steel is \\(84{\\pi}\\) cm².",
        "remediation": "A ring is the big circle's area minus the small circle's area: π(R × R − r × r), never π × (R − r) squared. Take away every part that is not covered."
      }
    ]
  },
  {
    "itemId": "r6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Synthesis: rates and measure joined",
    "question": "A cart travels for \\(5\\) hours. Use the clues to find the distance, then the speed of the cart. Clues: \\(1\\)) the distance in km has two digits; \\(2\\)) the digits add up to \\(12\\); \\(3\\)) its tens digit is \\(2\\) more than its units digit",
    "options": [
      {
        "text": "\\(75\\) km/h",
        "correct": false,
        "feedback": "Chose \\(75\\) km/h. Found the distance \\(75\\) km and stopped; the speed is the distance for each hour, \\(75 ÷ 5 = 15\\) km/h.",
        "misconceptionId": "G7-SPEEDDT:r6-A"
      },
      {
        "text": "\\(375\\) km/h",
        "correct": false,
        "feedback": "Chose \\(375\\) km/h. Multiplied the distance by the time \\((75 × 5)\\); a speed is the distance divided by the time, \\(75 ÷ 5 = 15\\) km/h.",
        "misconceptionId": "G7-SPEEDDT:r6-B"
      },
      {
        "text": "\\(2.4\\) km/h",
        "correct": false,
        "feedback": "Chose \\(2.4\\) km/h. Used the digit sum \\(12\\) as the distance \\((12 ÷ 5)\\); the clues give the two digits \\(7\\) and \\(5\\), so the distance is \\(75\\) km and the speed is \\(75 ÷ 5 = 15\\) km/h.",
        "misconceptionId": "G7-SPEEDDT:r6-C"
      },
      {
        "text": "\\(15\\) km/h",
        "correct": true,
        "feedback": "Correct. The digits add up to \\(12\\) and the tens digit is \\(2\\) more than the units digit, so the digits are \\(7\\) and \\(5\\) and the distance is \\(75\\) km. The speed is \\(75 ÷ 5 = 15\\) km/h."
      }
    ],
    "backward": "Earlier in this chapter the same skill found a distance from clues and then the speed.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-SPEEDDT:r6-A",
        "description": "Chose \\(75\\) km/h",
        "rootCause": "Speed, Distance and Time Relation Misused — Found the distance \\(75\\) km and stopped; the speed is the distance for each hour, \\(75 ÷ 5 = 15\\) km/h.",
        "remediation": "Distance = speed × time, time = distance ÷ speed. Average speed = total distance ÷ total time, never the mean of the speeds. Towards each other, add the speeds; change minutes to hours first."
      },
      {
        "misconceptionId": "G7-SPEEDDT:r6-B",
        "description": "Chose \\(375\\) km/h",
        "rootCause": "Speed, Distance and Time Relation Misused — Multiplied the distance by the time \\((75 × 5)\\); a speed is the distance divided by the time, \\(75 ÷ 5 = 15\\) km/h.",
        "remediation": "Distance = speed × time, time = distance ÷ speed. Average speed = total distance ÷ total time, never the mean of the speeds. Towards each other, add the speeds; change minutes to hours first."
      },
      {
        "misconceptionId": "G7-SPEEDDT:r6-C",
        "description": "Chose \\(2.4\\) km/h",
        "rootCause": "Speed, Distance and Time Relation Misused — Used the digit sum \\(12\\) as the distance \\((12 ÷ 5)\\); the clues give the two digits \\(7\\) and \\(5\\), so the distance is \\(75\\) km and the speed is \\(75 ÷ 5 = 15\\) km/h.",
        "remediation": "Distance = speed × time, time = distance ÷ speed. Average speed = total distance ÷ total time, never the mean of the speeds. Towards each other, add the speeds; change minutes to hours first."
      }
    ]
  },
  {
    "itemId": "r7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Speed, distance and time",
    "question": "A tractor works at \\(14\\) km/h for \\(3.5\\) hours. How far does it go?",
    "options": [
      {
        "text": "\\(4\\) km",
        "correct": false,
        "feedback": "Chose \\(4\\) km. Divided \\(14 ÷ 3.5\\); the distance is the speed times the time, so \\(14 × 3.5 = 49\\) km.",
        "misconceptionId": "G7-SPEEDDT:r7-A"
      },
      {
        "text": "\\(42\\) km",
        "correct": false,
        "feedback": "Chose \\(42\\) km. Used only the \\(3\\) whole hours, \\(14 × 3 = 42\\); the half hour adds \\(14 × 0.5 = 7\\) km, so \\(14 × 3.5 = 49\\) km.",
        "misconceptionId": "G7-INCOMPLETE:r7-B"
      },
      {
        "text": "\\(49\\) km",
        "correct": true,
        "feedback": "Correct. The tractor goes \\(14\\) km in each hour, so in \\(3.5\\) hours it goes \\(14 × 3.5 = 49\\) km."
      },
      {
        "text": "\\(490\\) km",
        "correct": false,
        "feedback": "Chose \\(490\\) km. Lost the decimal point and multiplied \\(14 × 35\\); \\(3.5\\) hours is \\(3\\) and a half hours, so \\(14 × 3.5 = 49\\) km.",
        "misconceptionId": "G7-DECIMAL:r7-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding a distance from a speed and a time with a half hour.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-SPEEDDT:r7-A",
        "description": "Chose \\(4\\) km",
        "rootCause": "Speed, Distance and Time Relation Misused — Divided \\(14 ÷ 3.5\\); the distance is the speed times the time, so \\(14 × 3.5 = 49\\) km.",
        "remediation": "Distance = speed × time, time = distance ÷ speed. Average speed = total distance ÷ total time, never the mean of the speeds. Towards each other, add the speeds; change minutes to hours first."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:r7-B",
        "description": "Chose \\(42\\) km",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Used only the \\(3\\) whole hours, \\(14 × 3 = 42\\); the half hour adds \\(14 × 0.5 = 7\\) km, so \\(14 × 3.5 = 49\\) km.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G7-DECIMAL:r7-D",
        "description": "Chose \\(490\\) km",
        "rootCause": "Decimal Point Shift — Lost the decimal point and multiplied \\(14 × 35\\); \\(3.5\\) hours is \\(3\\) and a half hours, so \\(14 × 3.5 = 49\\) km.",
        "remediation": "Line digits up by place value; multiplying by 100 moves digits two places."
      }
    ]
  },
  {
    "itemId": "r8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Area scale factors, dissection and nets",
    "question": "Ravi draws a square tile of side \\(3\\) cm, then draws it again with every length \\(3\\) times as long. What area does the second tile cover?",
    "options": [
      {
        "text": "\\(81\\) cm²",
        "correct": true,
        "feedback": "Correct. The second tile has sides of \\(3 × 3 = 9\\) cm, so its area is \\(9 × 9 = 81\\) cm²."
      },
      {
        "text": "\\(90\\) cm²",
        "correct": false,
        "feedback": "Chose \\(90\\) cm². Added the first tile's area to the second's \\((81 + 9)\\); the second tile alone covers \\(9 × 9 = 81\\) cm².",
        "misconceptionId": "G7-AREASCALE:r8-B"
      },
      {
        "text": "\\(9\\) cm²",
        "correct": false,
        "feedback": "Chose \\(9\\) cm². Gave the side of the second tile (\\(3 × 3 = 9\\) cm) as the area; the area is side times side, \\(9 × 9 = 81\\) cm².",
        "misconceptionId": "G7-WRONGOP:r8-C"
      },
      {
        "text": "\\(27\\) cm²",
        "correct": false,
        "feedback": "Chose \\(27\\) cm². Tripled the area \\(9\\) cm² once; the second tile has sides of \\(9\\) cm, so its area is \\(9 × 9 = 81\\) cm².",
        "misconceptionId": "G7-AREASCALE:r8-D"
      }
    ],
    "backward": "Earlier in this chapter a rectangle with every length doubled was found from its new sides.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-AREASCALE:r8-B",
        "description": "Chose \\(90\\) cm²",
        "rootCause": "Area Scaled Like a Length (Enlargement Scale) — Added the first tile's area to the second's \\((81 + 9)\\); the second tile alone covers \\(9 × 9 = 81\\) cm².",
        "remediation": "When every length is multiplied by k, the area is multiplied by k × k. Twice the radius gives four times the area."
      },
      {
        "misconceptionId": "G7-WRONGOP:r8-C",
        "description": "Chose \\(9\\) cm²",
        "rootCause": "Wrong Operation Substituted — Gave the side of the second tile (\\(3 × 3 = 9\\) cm) as the area; the area is side times side, \\(9 × 9 = 81\\) cm².",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G7-AREASCALE:r8-D",
        "description": "Chose \\(27\\) cm²",
        "rootCause": "Area Scaled Like a Length (Enlargement Scale) — Tripled the area \\(9\\) cm² once; the second tile has sides of \\(9\\) cm, so its area is \\(9 × 9 = 81\\) cm².",
        "remediation": "When every length is multiplied by k, the area is multiplied by k × k. Twice the radius gives four times the area."
      }
    ]
  },
  {
    "itemId": "r9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Work and combined rates",
    "question": "Kiran and Lata sew one quilt together. In how many days is it finished? Rates: Kiran \\(20\\) days, Lata \\(5\\) days",
    "options": [
      {
        "text": "\\(10\\) days",
        "correct": false,
        "feedback": "Chose \\(10\\) days. Halved the slower time \\((20 ÷ 2 = 10)\\), as if both worked at Kiran's pace; Lata is much quicker, so the rates add: \\(\\frac{1}{20} + \\frac{1}{5} = \\frac{1}{20} + \\frac{4}{20} = \\frac{5}{20} = \\frac{1}{4}\\) of the quilt a day, which is \\(4\\) days.",
        "misconceptionId": "G7-TRIHALF:r9-A"
      },
      {
        "text": "\\(15\\) days",
        "correct": false,
        "feedback": "Chose \\(15\\) days. Took the difference of the two times \\((20 − 5 = 15)\\); the workers' rates add, not their times: \\(\\frac{1}{20} + \\frac{1}{5} = \\frac{5}{20} = \\frac{1}{4}\\) of the quilt a day, so \\(4\\) days.",
        "misconceptionId": "G7-WORKRATE:r9-B"
      },
      {
        "text": "\\(4\\) days",
        "correct": true,
        "feedback": "Correct. In one day Kiran does \\(\\frac{1}{20}\\) of the quilt and Lata does \\(\\frac{1}{5}\\), so together they do \\(\\frac{1}{20} + \\frac{4}{20} = \\frac{5}{20} = \\frac{1}{4}\\) of the quilt a day, and the whole quilt takes \\(4\\) days."
      },
      {
        "text": "\\(25\\) days",
        "correct": false,
        "feedback": "Chose \\(25\\) days. Added the \\(20\\) days and the \\(5\\) days; two workers together take less time than either alone, because their rates add: \\(\\frac{1}{4}\\) of the quilt a day, which is \\(4\\) days.",
        "misconceptionId": "G7-WORKRATE:r9-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for two workers working together.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-TRIHALF:r9-A",
        "description": "Chose \\(10\\) days",
        "rootCause": "Triangle Area Not Halved, or Halved Twice — Halved the slower time \\((20 ÷ 2 = 10)\\), as if both worked at Kiran's pace; Lata is much quicker, so the rates add: \\(\\frac{1}{20} + \\frac{1}{5} = \\frac{1}{20} + \\frac{4}{20} = \\frac{5}{20} = \\frac{1}{4}\\) of the quilt a day, which is \\(4\\) days.",
        "remediation": "A triangle is half of the rectangle with the same base and height: base × height ÷ 2, halving once."
      },
      {
        "misconceptionId": "G7-WORKRATE:r9-B",
        "description": "Chose \\(15\\) days",
        "rootCause": "Combined Work Rate Misused (Work and Time) — Took the difference of the two times \\((20 − 5 = 15)\\); the workers' rates add, not their times: \\(\\frac{1}{20} + \\frac{1}{5} = \\frac{5}{20} = \\frac{1}{4}\\) of the quilt a day, so \\(4\\) days.",
        "remediation": "Find the work of one worker in one day (or the part of the job each does in a day), add the rates, then divide the whole job by the total rate."
      },
      {
        "misconceptionId": "G7-WORKRATE:r9-D",
        "description": "Chose \\(25\\) days",
        "rootCause": "Combined Work Rate Misused (Work and Time) — Added the \\(20\\) days and the \\(5\\) days; two workers together take less time than either alone, because their rates add: \\(\\frac{1}{4}\\) of the quilt a day, which is \\(4\\) days.",
        "remediation": "Find the work of one worker in one day (or the part of the job each does in a day), add the rates, then divide the whole job by the total rate."
      }
    ]
  },
  {
    "itemId": "r10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Number puzzles",
    "question": "A rangoli has \\(18\\) rows of \\(23\\) dots, and \\(49\\) such rangolis are made. What is the units digit of the total number of dots?",
    "options": [
      {
        "text": "units digit \\(2\\)",
        "correct": false,
        "feedback": "Chose units digit \\(2\\). Changed \\(49\\) to \\(48\\) while multiplying \\((8 × 3 × 8 = 192)\\); the last digit of \\(49\\) is \\(9\\), so it is \\(8 × 3 × 9\\).",
        "misconceptionId": "G7-UNITSDIGIT:r10-A"
      },
      {
        "text": "units digit \\(6\\)",
        "correct": true,
        "feedback": "Correct. Only the last digits matter: \\(8 × 3 = 24\\) ends in \\(4\\), and \\(4 × 9 = 36\\) ends in \\(6\\), so the units digit is \\(6\\)."
      },
      {
        "text": "units digit \\(7\\)",
        "correct": false,
        "feedback": "Chose units digit \\(7\\). Left out the \\(18\\) and multiplied only \\(3 × 9 = 27\\); the \\(8\\) from \\(18\\) has to be multiplied in as well.",
        "misconceptionId": "G7-INCOMPLETE:r10-C"
      },
      {
        "text": "units digit \\(8\\)",
        "correct": false,
        "feedback": "Chose units digit \\(8\\). After \\(8 × 3 = 24\\) carried on with the \\(2\\) instead of the \\(4\\) \\((2 × 9 = 18)\\); only the last digit \\(4\\) of \\(24\\) is carried forward.",
        "misconceptionId": "G7-UNITSDIGIT:r10-D"
      }
    ],
    "backward": "Earlier in this chapter the last digits of a product were multiplied one pair at a time.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-UNITSDIGIT:r10-A",
        "description": "Chose units digit \\(2\\)",
        "rootCause": "Units Digit Found From the Wrong Digits — Changed \\(49\\) to \\(48\\) while multiplying \\((8 × 3 × 8 = 192)\\); the last digit of \\(49\\) is \\(9\\), so it is \\(8 × 3 × 9\\).",
        "remediation": "Only units digits decide the last digit: multiply (or add) the units digits and keep the units digit of that result."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:r10-C",
        "description": "Chose units digit \\(7\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Left out the \\(18\\) and multiplied only \\(3 × 9 = 27\\); the \\(8\\) from \\(18\\) has to be multiplied in as well.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G7-UNITSDIGIT:r10-D",
        "description": "Chose units digit \\(8\\)",
        "rootCause": "Units Digit Found From the Wrong Digits — After \\(8 × 3 = 24\\) carried on with the \\(2\\) instead of the \\(4\\) \\((2 × 9 = 18)\\); only the last digit \\(4\\) of \\(24\\) is carried forward.",
        "remediation": "Only units digits decide the last digit: multiply (or add) the units digits and keep the units digit of that result."
      }
    ]
  },
  {
    "itemId": "r11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Circle area, sectors and rings",
    "question": "The base of a drum is a circle with diameter \\(18\\) cm. What area does the base cover? Leave \\({\\pi}\\) in your answer.",
    "options": [
      {
        "text": "\\(20.25{\\pi}\\) cm²",
        "correct": false,
        "feedback": "Chose \\(20.25{\\pi}\\) cm². Halved the diameter twice (\\(18 ÷ 4 = 4.5\\), \\(4.5 × 4.5 = 20.25\\)); the radius is half the diameter once, \\(9\\) cm, so \\(9 × 9 = 81\\) and the area is \\(81{\\pi}\\) cm².",
        "misconceptionId": "G7-RADIUSDIAM:r11-A"
      },
      {
        "text": "\\(324{\\pi}\\) cm²",
        "correct": false,
        "feedback": "Chose \\(324{\\pi}\\) cm². Used the diameter \\(18\\) cm as the radius \\((18 × 18 = 324)\\); the radius is half the diameter, \\(9\\) cm, so \\(9 × 9 = 81\\) and the area is \\(81{\\pi}\\) cm².",
        "misconceptionId": "G7-RADIUSDIAM:r11-B"
      },
      {
        "text": "\\(162{\\pi}\\) cm²",
        "correct": false,
        "feedback": "Chose \\(162{\\pi}\\) cm². Squared the diameter and then halved it \\((324 ÷ 2 = 162)\\); the diameter is halved before squaring, so \\(9 × 9 = 81\\) and the area is \\(81{\\pi}\\) cm².",
        "misconceptionId": "G7-TRIHALF:r11-C"
      },
      {
        "text": "\\(81{\\pi}\\) cm²",
        "correct": true,
        "feedback": "Correct. The radius is half of \\(18\\) cm, which is \\(9\\) cm, and \\(9 × 9 = 81\\), so the base covers \\(81{\\pi}\\) cm²."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the area of a circle from its diameter.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-RADIUSDIAM:r11-A",
        "description": "Chose \\(20.25{\\pi}\\) cm²",
        "rootCause": "Diameter Used as the Radius (Circle Area) — Halved the diameter twice (\\(18 ÷ 4 = 4.5\\), \\(4.5 × 4.5 = 20.25\\)); the radius is half the diameter once, \\(9\\) cm, so \\(9 × 9 = 81\\) and the area is \\(81{\\pi}\\) cm².",
        "remediation": "The radius is half the diameter. A circle that just fits in a square has the side as its diameter. Area = π × radius × radius."
      },
      {
        "misconceptionId": "G7-RADIUSDIAM:r11-B",
        "description": "Chose \\(324{\\pi}\\) cm²",
        "rootCause": "Diameter Used as the Radius (Circle Area) — Used the diameter \\(18\\) cm as the radius \\((18 × 18 = 324)\\); the radius is half the diameter, \\(9\\) cm, so \\(9 × 9 = 81\\) and the area is \\(81{\\pi}\\) cm².",
        "remediation": "The radius is half the diameter. A circle that just fits in a square has the side as its diameter. Area = π × radius × radius."
      },
      {
        "misconceptionId": "G7-TRIHALF:r11-C",
        "description": "Chose \\(162{\\pi}\\) cm²",
        "rootCause": "Triangle Area Not Halved, or Halved Twice — Squared the diameter and then halved it \\((324 ÷ 2 = 162)\\); the diameter is halved before squaring, so \\(9 × 9 = 81\\) and the area is \\(81{\\pi}\\) cm².",
        "remediation": "A triangle is half of the rectangle with the same base and height: base × height ÷ 2, halving once."
      }
    ]
  },
  {
    "itemId": "r12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Synthesis: rates and measure joined",
    "question": "A dance floor is a circle of radius \\(5\\) m. A cover for it costs \\(2\\) rupees for each m². Use \\({\\pi} = 3.14\\). What does the cover cost?",
    "options": [
      {
        "text": "\\(157\\) rupees",
        "correct": true,
        "feedback": "Correct. The area is \\(5 × 5 × 3.14 = 78.5\\) m², and \\(78.5\\) m² at \\(2\\) rupees for each m² costs \\(78.5 × 2 = 157\\) rupees."
      },
      {
        "text": "\\(200\\) rupees",
        "correct": false,
        "feedback": "Chose \\(200\\) rupees. Priced the square round the circle \\((10 × 10 × 2)\\); the circle is smaller, \\(5 × 5 × 3.14 = 78.5\\) m², so the cost is \\(157\\) rupees.",
        "misconceptionId": "G7-COMPARE:r12-B"
      },
      {
        "text": "\\(628\\) rupees",
        "correct": false,
        "feedback": "Chose \\(628\\) rupees. Used the diameter \\(10\\) m as the radius \\((10 × 10 × 3.14 × 2)\\); the radius is \\(5\\) m, so the cost is \\(5 × 5 × 3.14 × 2 = 157\\) rupees.",
        "misconceptionId": "G7-RADIUSDIAM:r12-C"
      },
      {
        "text": "\\(150\\) rupees",
        "correct": false,
        "feedback": "Chose \\(150\\) rupees. Used \\(3\\) for \\({\\pi}\\) \\((5 × 5 × 3 × 2 = 150)\\); the stem says \\({\\pi} = 3.14\\), so the area is \\(78.5\\) m² and the cost is \\(78.5 × 2 = 157\\) rupees.",
        "misconceptionId": "G7-PIVALUE:r12-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill priced a circle by its area.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-COMPARE:r12-B",
        "description": "Chose \\(200\\) rupees",
        "rootCause": "Values Not Actually Compared — Priced the square round the circle \\((10 × 10 × 2)\\); the circle is smaller, \\(5 × 5 × 3.14 = 78.5\\) m², so the cost is \\(157\\) rupees.",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
      },
      {
        "misconceptionId": "G7-RADIUSDIAM:r12-C",
        "description": "Chose \\(628\\) rupees",
        "rootCause": "Diameter Used as the Radius (Circle Area) — Used the diameter \\(10\\) m as the radius \\((10 × 10 × 3.14 × 2)\\); the radius is \\(5\\) m, so the cost is \\(5 × 5 × 3.14 × 2 = 157\\) rupees.",
        "remediation": "The radius is half the diameter. A circle that just fits in a square has the side as its diameter. Area = π × radius × radius."
      },
      {
        "misconceptionId": "G7-PIVALUE:r12-D",
        "description": "Chose \\(150\\) rupees",
        "rootCause": "Wrong Value of Pi or Last Step Missing (Circle Area) — Used \\(3\\) for \\({\\pi}\\) \\((5 × 5 × 3 × 2 = 150)\\); the stem says \\({\\pi} = 3.14\\), so the area is \\(78.5\\) m² and the cost is \\(78.5 × 2 = 157\\) rupees.",
        "remediation": "Use the value of π the question gives, then finish the last step: cost = area × rate, litres = area ÷ cover."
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
  title: "Rates, Measure and Puzzles — Core Fluency",
  subtitle: "Grade 7 · Level 1 · Core Fluency",
  description: "Speed, distance and time, work and combined rates, circle area, sectors and rings, area scale factors, dissection and nets, and number puzzles — warm-up, diagnostic, and spaced recheck for core fluency.",
  clusterNames: CLUSTER_NAMES,
  gateReviewHTML: "<p><strong>Warm-up done.</strong> Next comes the diagnostic. It is not a test and it is not timed, so there is no prize for speed. It checks how secure you already are with: speed, distance and time, work and combined rates, the area of circles, rings and sectors, area scale factors and cutting shapes, number puzzles with digits and remainders, and questions that join two of these ideas. Write your working on paper before you choose. In this chapter speed is the distance gone in one unit of time, and average speed is the whole distance divided by the whole time. A rate is an amount done in one unit of time, and the whole job counts as 1. The radius of a circle is from its centre to its edge, and the diameter is across the circle through the centre. A sector is the slice of a circle between two radii, and a ring is the area between two circles with the same centre. Similar shapes have the same shape and different sizes. The units digit of a number is its last digit, and a remainder is what is left after dividing as far as whole numbers go. Every answer carries its unit, and where a question says to use a value of π you use it. A statement is always true when it holds in every case, and a counterexample is one case that shows a statement is not always true. Information is shown in lines. A Legs line gives the stages of a journey, such as Legs: 60 km at 40 km/h. A Rates line gives each worker or tap and the time it takes alone, such as Rates: Asha 6 days, Binu 12 days. A Table line shows rows, each its name, a dash and its cells, separated by semicolons, and a blank ☐ stands for one missing value. A List line shows a short list of numbers or objects. A Digits line is a puzzle in which each capital letter stands for one digit, different letters for different digits, and a leading letter is never 0. Two letters together, such as AB, are a two-digit number, not A times B. A base-5 numeral uses only the digits 0 to 4, and an ordinary number added to it is a base-10 number. In terms of π means the answer keeps the symbol π, as in 36π cm². An area written 5 × 5 = 25π means 5 × 5 × π, with π kept as a symbol. A Clues line gives numbered clues, and Step lines show a working one line at a time. Where a question shows a picture, a value that the question asks for is not printed on it, and the picture is drawn to scale. Where a rule is needed, the question gives it. Multiplication between numbers is written × and division ÷.</p><p>You will meet all six topics, mixed together. Take your time.</p>",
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
