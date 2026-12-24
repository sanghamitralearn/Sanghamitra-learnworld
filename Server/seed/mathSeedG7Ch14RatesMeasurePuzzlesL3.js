// Rates, Measure and Puzzles — Grade 7, Level 3 (Synthesis).
// Warm-up, diagnostic and spaced recheck items, converted from
// ch14-rates-measure-puzzles-level-3.json (v4 text bank) by seed/tools/convertG7Json.js.
// Run with: node seed/mathSeedG7Ch14RatesMeasurePuzzlesL3.js
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const MathChapter = require('../model/MathChapter');
const MathQuestion = require('../model/MathQuestion');

const GRADE = "grade-7";
const GRADE_LABEL = "Grade 7";
const CHAPTER_SLUG = "ch-14-rates-measure-puzzles";
const CHAPTER_NAME = "Rates, Measure and Puzzles";
const LEVEL = 3;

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
    "question": "Two boats start \\(180\\) km apart and sail towards each other at \\(40\\) km/h and \\(50\\) km/h. After how many hours do they meet?",
    "options": [
      {
        "text": "\\(4.5\\) hours",
        "correct": false,
        "feedback": "Chose \\(4.5\\) hours. Divided \\(180\\) by the slower speed, \\(180 ÷ 40\\); both boats close the gap, so it shrinks by \\(40 + 50 = 90\\) km each hour and \\(180 ÷ 90 = 2\\) hours.",
        "misconceptionId": "G7-SPEEDDT:w1-A"
      },
      {
        "text": "\\(18\\) hours",
        "correct": false,
        "feedback": "Chose \\(18\\) hours. Used the difference of the speeds, \\(50 − 40 = 10\\) km/h; sailing towards each other the speeds add, \\(40 + 50 = 90\\) km/h, and \\(180 ÷ 90 = 2\\) hours.",
        "misconceptionId": "G7-SPEEDDT:w1-B"
      },
      {
        "text": "\\(2\\) hours",
        "correct": true,
        "feedback": "Correct. Each hour the gap shrinks by \\(40 + 50 = 90\\) km, so the boats meet after \\(180 ÷ 90 = 2\\) hours."
      },
      {
        "text": "\\(3.6\\) hours",
        "correct": false,
        "feedback": "Chose \\(3.6\\) hours. Divided \\(180\\) by the faster speed, \\(180 ÷ 50\\); the slower boat closes the gap too, so \\(180 ÷ 90 = 2\\) hours.",
        "misconceptionId": "G7-SPEEDDT:w1-D"
      }
    ],
    "retryHint": "Find how much closer the boats come in one hour.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-SPEEDDT:w1-A",
        "description": "Chose \\(4.5\\) hours",
        "rootCause": "Speed, Distance and Time Relation Misused — Divided \\(180\\) by the slower speed, \\(180 ÷ 40\\); both boats close the gap, so it shrinks by \\(40 + 50 = 90\\) km each hour and \\(180 ÷ 90 = 2\\) hours.",
        "remediation": "Distance = speed × time, time = distance ÷ speed. Average speed = total distance ÷ total time, never the mean of the speeds. Towards each other, add the speeds; change minutes to hours first."
      },
      {
        "misconceptionId": "G7-SPEEDDT:w1-B",
        "description": "Chose \\(18\\) hours",
        "rootCause": "Speed, Distance and Time Relation Misused — Used the difference of the speeds, \\(50 − 40 = 10\\) km/h; sailing towards each other the speeds add, \\(40 + 50 = 90\\) km/h, and \\(180 ÷ 90 = 2\\) hours.",
        "remediation": "Distance = speed × time, time = distance ÷ speed. Average speed = total distance ÷ total time, never the mean of the speeds. Towards each other, add the speeds; change minutes to hours first."
      },
      {
        "misconceptionId": "G7-SPEEDDT:w1-D",
        "description": "Chose \\(3.6\\) hours",
        "rootCause": "Speed, Distance and Time Relation Misused — Divided \\(180\\) by the faster speed, \\(180 ÷ 50\\); the slower boat closes the gap too, so \\(180 ÷ 90 = 2\\) hours.",
        "remediation": "Distance = speed × time, time = distance ÷ speed. Average speed = total distance ÷ total time, never the mean of the speeds. Towards each other, add the speeds; change minutes to hours first."
      }
    ]
  },
  {
    "itemId": "w2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Area scale factors, dissection and nets",
    "question": "A signboard is \\(11\\) cm by \\(6\\) cm. A triangular notch \\(8\\) cm wide and \\(3\\) cm deep is cut from the top edge. What area is left?",
    "options": [
      {
        "text": "\\(78\\) cm²",
        "correct": false,
        "feedback": "Chose \\(78\\) cm². Added the notch to the board \\((66 + 12)\\); the notch is cut away, so \\(66 − 12 = 54\\) cm².",
        "misconceptionId": "G7-FENCEPOST:w2-A"
      },
      {
        "text": "\\(12\\) cm²",
        "correct": false,
        "feedback": "Chose \\(12\\) cm². Gave the area of the notch \\((8 × 3 ÷ 2)\\); the question asks for what is left, so \\(66 − 12 = 54\\) cm².",
        "misconceptionId": "G7-WRONGQ:w2-B"
      },
      {
        "text": "\\(42\\) cm²",
        "correct": false,
        "feedback": "Chose \\(42\\) cm². Took away \\(8 × 3 = 24\\) cm², a whole rectangle; the notch is a triangle, half of that, \\(12\\) cm², so \\(66 − 12 = 54\\) cm².",
        "misconceptionId": "G7-TRIHALF:w2-C"
      },
      {
        "text": "\\(54\\) cm²",
        "correct": true,
        "feedback": "Correct. The board has area \\(11 × 6 = 66\\) cm² and the notch is a triangle with area \\(8 × 3 ÷ 2 = 12\\) cm², so \\(66 − 12 = 54\\) cm²."
      }
    ],
    "retryHint": "The notch is a triangle: base times depth, halved.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-FENCEPOST:w2-A",
        "description": "Chose \\(78\\) cm²",
        "rootCause": "Fence-Post Miscount (Steps and Items) — Added the notch to the board \\((66 + 12)\\); the notch is cut away, so \\(66 − 12 = 54\\) cm².",
        "remediation": "There is one more item than gaps: count = (last − first) ÷ step + 1. Add 1 once, not at both ends."
      },
      {
        "misconceptionId": "G7-WRONGQ:w2-B",
        "description": "Chose \\(12\\) cm²",
        "rootCause": "Wrong Value Reported — Gave the area of the notch \\((8 × 3 ÷ 2)\\); the question asks for what is left, so \\(66 − 12 = 54\\) cm².",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G7-TRIHALF:w2-C",
        "description": "Chose \\(42\\) cm²",
        "rootCause": "Triangle Area Not Halved, or Halved Twice — Took away \\(8 × 3 = 24\\) cm², a whole rectangle; the notch is a triangle, half of that, \\(12\\) cm², so \\(66 − 12 = 54\\) cm².",
        "remediation": "A triangle is half of the rectangle with the same base and height: base × height ÷ 2, halving once."
      }
    ]
  },
  {
    "itemId": "w3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Work and combined rates",
    "question": "Leela and Mohan knit a banner. How many days do they take working together? Rates: Leela \\(12\\) days, Mohan \\(36\\) days",
    "options": [
      {
        "text": "\\(9\\) days",
        "correct": true,
        "feedback": "Correct. In one day Leela does \\(\\frac{1}{12}\\) of the banner and Mohan does \\(\\frac{1}{36}\\), so together they do \\(\\frac{3}{36} + \\frac{1}{36} = \\frac{4}{36} = \\frac{1}{9}\\) of the banner a day, and the whole banner takes \\(9\\) days."
      },
      {
        "text": "\\(48\\) days",
        "correct": false,
        "feedback": "Chose \\(48\\) days. Added the \\(12\\) days and the \\(36\\) days; two workers together take less time than either alone, because the rates add: \\(\\frac{1}{12} + \\frac{1}{36} = \\frac{1}{9}\\) of the banner a day, which is \\(9\\) days.",
        "misconceptionId": "G7-WORKRATE:w3-B"
      },
      {
        "text": "\\(24\\) days",
        "correct": false,
        "feedback": "Chose \\(24\\) days. Took the mean of \\(12\\) and \\(36\\) days; together they are faster than Leela alone, so times are not averaged. In one day they do \\(\\frac{1}{12} + \\frac{1}{36} = \\frac{4}{36} = \\frac{1}{9}\\) of the banner, so \\(9\\) days.",
        "misconceptionId": "G7-WRONGOP:w3-C"
      },
      {
        "text": "\\(12\\) days",
        "correct": false,
        "feedback": "Chose \\(12\\) days. Used Leela's time on her own; Mohan helps as well, so together they do \\(\\frac{1}{9}\\) of the banner a day and finish in \\(9\\) days.",
        "misconceptionId": "G7-WORKRATE:w3-D"
      }
    ],
    "retryHint": "Write the part of the banner each worker knits in one day, then add the two parts.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-WORKRATE:w3-B",
        "description": "Chose \\(48\\) days",
        "rootCause": "Combined Work Rate Misused (Work and Time) — Added the \\(12\\) days and the \\(36\\) days; two workers together take less time than either alone, because the rates add: \\(\\frac{1}{12} + \\frac{1}{36} = \\frac{1}{9}\\) of the banner a day, which is \\(9\\) days.",
        "remediation": "Find the work of one worker in one day (or the part of the job each does in a day), add the rates, then divide the whole job by the total rate."
      },
      {
        "misconceptionId": "G7-WRONGOP:w3-C",
        "description": "Chose \\(24\\) days",
        "rootCause": "Wrong Operation Substituted — Took the mean of \\(12\\) and \\(36\\) days; together they are faster than Leela alone, so times are not averaged.",
        "remediation": "In one day they do \\(\\frac{1}{12} + \\frac{1}{36} = \\frac{4}{36} = \\frac{1}{9}\\) of the banner, so \\(9\\) days."
      },
      {
        "misconceptionId": "G7-WORKRATE:w3-D",
        "description": "Chose \\(12\\) days",
        "rootCause": "Combined Work Rate Misused (Work and Time) — Used Leela's time on her own; Mohan helps as well, so together they do \\(\\frac{1}{9}\\) of the banner a day and finish in \\(9\\) days.",
        "remediation": "Find the work of one worker in one day (or the part of the job each does in a day), add the rates, then divide the whole job by the total rate."
      }
    ]
  },
  {
    "itemId": "w4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Number puzzles",
    "question": "Algae in a tank triples every day, starting from \\(1\\) cell. What is the units digit of the number of cells after \\(21\\) days?",
    "options": [
      {
        "text": "units digit \\(9\\)",
        "correct": false,
        "feedback": "Chose units digit \\(9\\). Went one place too far in the pattern of last digits \\(3\\), \\(9\\), \\(7\\), \\(1\\); \\(21\\) days leaves \\(1\\) over after the full patterns, which is the first place, \\(3\\).",
        "misconceptionId": "G7-UNITSDIGIT:w4-A"
      },
      {
        "text": "units digit \\(3\\)",
        "correct": true,
        "feedback": "Correct. The last digits go \\(3\\), \\(9\\), \\(7\\), \\(1\\) and repeat every \\(4\\) days; \\(21\\) days leaves \\(1\\) over after \\(5\\) full patterns, so the units digit is \\(3\\)."
      },
      {
        "text": "units digit \\(1\\)",
        "correct": false,
        "feedback": "Chose units digit \\(1\\). Took the last digit of the number of days \\((21)\\); the units digit comes from the pattern \\(3\\), \\(9\\), \\(7\\), \\(1\\).",
        "misconceptionId": "G7-UNITSDIGIT:w4-C"
      },
      {
        "text": "units digit \\(7\\)",
        "correct": false,
        "feedback": "Chose units digit \\(7\\). Used a pattern of \\(3\\) places (\\(21 ÷ 3\\) leaves nothing, so the third place); the pattern \\(3\\), \\(9\\), \\(7\\), \\(1\\) has \\(4\\) places.",
        "misconceptionId": "G7-VOLLAYER:w4-D"
      }
    ],
    "retryHint": "Find how the last digit repeats, then see where day \\(21\\) falls in the repeat.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-UNITSDIGIT:w4-A",
        "description": "Chose units digit \\(9\\)",
        "rootCause": "Units Digit Found From the Wrong Digits — Went one place too far in the pattern of last digits \\(3\\), \\(9\\), \\(7\\), \\(1\\); \\(21\\) days leaves \\(1\\) over after the full patterns, which is the first place, \\(3\\).",
        "remediation": "Only units digits decide the last digit: multiply (or add) the units digits and keep the units digit of that result."
      },
      {
        "misconceptionId": "G7-UNITSDIGIT:w4-C",
        "description": "Chose units digit \\(1\\)",
        "rootCause": "Units Digit Found From the Wrong Digits — Took the last digit of the number of days \\((21)\\); the units digit comes from the pattern \\(3\\), \\(9\\), \\(7\\), \\(1\\).",
        "remediation": "Only units digits decide the last digit: multiply (or add) the units digits and keep the units digit of that result."
      },
      {
        "misconceptionId": "G7-VOLLAYER:w4-D",
        "description": "Chose units digit \\(7\\)",
        "rootCause": "Volume Found From Too Few Dimensions (Layers) — Used a pattern of \\(3\\) places (\\(21 ÷ 3\\) leaves nothing, so the third place); the pattern \\(3\\), \\(9\\), \\(7\\), \\(1\\) has \\(4\\) places.",
        "remediation": "Volume = the base area × the height: one layer of cubes, then as many layers as the height."
      }
    ]
  },
  {
    "itemId": "w5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Circle area, sectors and rings",
    "question": "A round flower bed has a radius of \\(2\\) m. A new bed has three times the radius. How much more area does the new bed cover, in terms of \\({\\pi}\\)?",
    "options": [
      {
        "text": "\\(8{\\pi}\\) m²",
        "correct": false,
        "feedback": "Chose \\(8{\\pi}\\) m². Tripled the area \\((12{\\pi} − 4{\\pi} = 8{\\pi})\\) as if the area triples with the radius; the new radius is \\(6\\) m, so the new area is \\(6 × 6 = 36{\\pi}\\) and the extra is \\(36{\\pi} − 4{\\pi} = 32{\\pi}\\) m².",
        "misconceptionId": "G7-AREASCALE:w5-A"
      },
      {
        "text": "\\(36{\\pi}\\) m²",
        "correct": false,
        "feedback": "Chose \\(36{\\pi}\\) m². Gave the area of the new bed \\((6 × 6 = 36)\\) and not how much more; take away the old bed's \\(4{\\pi}\\): \\(36{\\pi} − 4{\\pi} = 32{\\pi}\\) m².",
        "misconceptionId": "G7-WRONGQ:w5-B"
      },
      {
        "text": "\\(32{\\pi}\\) m²",
        "correct": true,
        "feedback": "Correct. The old bed is \\(2 × 2 = 4{\\pi}\\) m². Three times the radius is \\(6\\) m, so the new bed is \\(6 × 6 = 36{\\pi}\\) m², and it covers \\(36{\\pi} − 4{\\pi} = 32{\\pi}\\) m² more."
      },
      {
        "text": "\\(4{\\pi}\\) m²",
        "correct": false,
        "feedback": "Chose \\(4{\\pi}\\) m². Took the radii away \\((6 − 2 = 4)\\) and used that; the beds cover \\(4{\\pi}\\) and \\(36{\\pi}\\) m², so the extra is \\(36{\\pi} − 4{\\pi} = 32{\\pi}\\) m².",
        "misconceptionId": "G7-RINGAREA:w5-D"
      }
    ],
    "retryHint": "Find the area of each bed from its radius, then take the old area away from the new area.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-AREASCALE:w5-A",
        "description": "Chose \\(8{\\pi}\\) m²",
        "rootCause": "Area Scaled Like a Length (Enlargement Scale) — Tripled the area \\((12{\\pi} − 4{\\pi} = 8{\\pi})\\) as if the area triples with the radius; the new radius is \\(6\\) m, so the new area is \\(6 × 6 = 36{\\pi}\\) and the extra is \\(36{\\pi} − 4{\\pi} = 32{\\pi}\\) m².",
        "remediation": "When every length is multiplied by k, the area is multiplied by k × k. Twice the radius gives four times the area."
      },
      {
        "misconceptionId": "G7-WRONGQ:w5-B",
        "description": "Chose \\(36{\\pi}\\) m²",
        "rootCause": "Wrong Value Reported — Gave the area of the new bed \\((6 × 6 = 36)\\) and not how much more; take away the old bed's \\(4{\\pi}\\): \\(36{\\pi} − 4{\\pi} = 32{\\pi}\\) m².",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G7-RINGAREA:w5-D",
        "description": "Chose \\(4{\\pi}\\) m²",
        "rootCause": "Ring or Cut-Out Area Found Wrongly (Circle Area) — Took the radii away \\((6 − 2 = 4)\\) and used that; the beds cover \\(4{\\pi}\\) and \\(36{\\pi}\\) m², so the extra is \\(36{\\pi} − 4{\\pi} = 32{\\pi}\\) m².",
        "remediation": "A ring is the big circle's area minus the small circle's area: π(R × R − r × r), never π × (R − r) squared. Take away every part that is not covered."
      }
    ]
  },
  {
    "itemId": "w6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Synthesis: rates and measure joined",
    "question": "A board is \\(2\\) m by \\(5\\) m. A bigger board has every length doubled. Varnish covers \\(5\\) m² for each litre. How many litres does the bigger board need?",
    "options": [
      {
        "text": "\\(4\\) litres",
        "correct": false,
        "feedback": "Chose \\(4\\) litres. Found \\(2\\) litres for the original and multiplied by the length factor \\(2\\); the area grows by \\(2 × 2 = 4\\), so the bigger board needs \\(2 × 4 = 8\\) litres.",
        "misconceptionId": "G7-COMPARE:w6-A"
      },
      {
        "text": "\\(2\\) litres",
        "correct": false,
        "feedback": "Chose \\(2\\) litres. Found the varnish for the original board, \\(10 ÷ 5 = 2\\) litres; the question is about the bigger board, which needs \\(40 ÷ 5 = 8\\) litres.",
        "misconceptionId": "G7-COMPARE:w6-B"
      },
      {
        "text": "\\(40\\) litres",
        "correct": false,
        "feedback": "Chose \\(40\\) litres. Stopped at the area of the bigger board in m²; each litre covers \\(5\\) m², so it needs \\(40 ÷ 5 = 8\\) litres.",
        "misconceptionId": "G7-PIVALUE:w6-C"
      },
      {
        "text": "\\(8\\) litres",
        "correct": true,
        "feedback": "Correct. The bigger board is \\(4\\) m by \\(10\\) m, so its area is \\(4 × 10 = 40\\) m², and \\(40 ÷ 5 = 8\\) litres."
      }
    ],
    "retryHint": "Double both lengths first, then find the new area, then divide by what one litre covers.",
    "backward": "No Stage 8 objective covers rates and measure joined; new here.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-COMPARE:w6-A",
        "description": "Chose \\(4\\) litres",
        "rootCause": "Values Not Actually Compared — Found \\(2\\) litres for the original and multiplied by the length factor \\(2\\); the area grows by \\(2 × 2 = 4\\), so the bigger board needs \\(2 × 4 = 8\\) litres.",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
      },
      {
        "misconceptionId": "G7-COMPARE:w6-B",
        "description": "Chose \\(2\\) litres",
        "rootCause": "Values Not Actually Compared — Found the varnish for the original board, \\(10 ÷ 5 = 2\\) litres; the question is about the bigger board, which needs \\(40 ÷ 5 = 8\\) litres.",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
      },
      {
        "misconceptionId": "G7-PIVALUE:w6-C",
        "description": "Chose \\(40\\) litres",
        "rootCause": "Wrong Value of Pi or Last Step Missing (Circle Area) — Stopped at the area of the bigger board in m²; each litre covers \\(5\\) m², so it needs \\(40 ÷ 5 = 8\\) litres.",
        "remediation": "Use the value of π the question gives, then finish the last step: cost = area × rate, litres = area ÷ cover."
      }
    ]
  },
  {
    "itemId": "w7",
    "order": 7,
    "cluster": "C3",
    "clusterName": "Circle area, sectors and rings",
    "question": "A circular mat just fits inside a square room of side \\(14\\) m, touching all four walls. What is the area of the mat, in terms of \\({\\pi}\\)?",
    "options": [
      {
        "text": "\\(49{\\pi}\\) m²",
        "correct": true,
        "feedback": "Correct. The mat touches all four walls, so its diameter is the side, \\(14\\) m, and its radius is \\(7\\) m. The area is \\(7 × 7 = 49{\\pi}\\) m²."
      },
      {
        "text": "\\(7{\\pi}\\) m²",
        "correct": false,
        "feedback": "Chose \\(7{\\pi}\\) m². Found the radius \\(7\\) m but did not square it; the area needs \\(7 × 7 = 49\\), so it is \\(49{\\pi}\\) m².",
        "misconceptionId": "G7-SQUARE:w7-B"
      },
      {
        "text": "\\(98{\\pi}\\) m²",
        "correct": false,
        "feedback": "Chose \\(98{\\pi}\\) m². Used the side as the radius, squared it and halved it \\((196 ÷ 2 = 98)\\); the radius is \\(7\\) m, so \\(7 × 7 = 49\\) and the area is \\(49{\\pi}\\) m².",
        "misconceptionId": "G7-RADIUSDIAM:w7-C"
      },
      {
        "text": "\\(196{\\pi}\\) m²",
        "correct": false,
        "feedback": "Chose \\(196{\\pi}\\) m². Used the side \\(14\\) m as the radius \\((14 × 14 = 196)\\); the side is the diameter, so the radius is \\(7\\) m and \\(7 × 7 = 49\\), which gives \\(49{\\pi}\\) m².",
        "misconceptionId": "G7-RADIUSDIAM:w7-D"
      }
    ],
    "retryHint": "The mat touches opposite walls, so the side of the room is the diameter of the mat; halve it to get the radius.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-SQUARE:w7-B",
        "description": "Chose \\(7{\\pi}\\) m²",
        "rootCause": "Square Number Confused — Found the radius \\(7\\) m but did not square it; the area needs \\(7 × 7 = 49\\), so it is \\(49{\\pi}\\) m².",
        "remediation": "A square number is a number times itself, like 6 × 6 = 36; the two factors must be equal."
      },
      {
        "misconceptionId": "G7-RADIUSDIAM:w7-C",
        "description": "Chose \\(98{\\pi}\\) m²",
        "rootCause": "Diameter Used as the Radius (Circle Area) — Used the side as the radius, squared it and halved it \\((196 ÷ 2 = 98)\\); the radius is \\(7\\) m, so \\(7 × 7 = 49\\) and the area is \\(49{\\pi}\\) m².",
        "remediation": "The radius is half the diameter. A circle that just fits in a square has the side as its diameter. Area = π × radius × radius."
      },
      {
        "misconceptionId": "G7-RADIUSDIAM:w7-D",
        "description": "Chose \\(196{\\pi}\\) m²",
        "rootCause": "Diameter Used as the Radius (Circle Area) — Used the side \\(14\\) m as the radius \\((14 × 14 = 196)\\); the side is the diameter, so the radius is \\(7\\) m and \\(7 × 7 = 49\\), which gives \\(49{\\pi}\\) m².",
        "remediation": "The radius is half the diameter. A circle that just fits in a square has the side as its diameter. Area = π × radius × radius."
      }
    ]
  },
  {
    "itemId": "w8",
    "order": 8,
    "cluster": "C6",
    "clusterName": "Synthesis: rates and measure joined",
    "question": "Sanju waits at a farm and starts ploughing when Meera arrives. Meera cycles there, then both plough. How many hours pass from the start of her ride until the ploughing is done? Legs: \\(45\\) km at \\(15\\) km/h Rates: Meera \\(3\\) hours, Sanju \\(6\\) hours",
    "options": [
      {
        "text": "\\(2\\) hours",
        "correct": false,
        "feedback": "Chose \\(2\\) hours. Found the time ploughing together and left out the \\(3\\) hours of riding; the question counts from the start of the ride, so \\(3 + 2 = 5\\) hours.",
        "misconceptionId": "G7-WORKBACK:w8-A"
      },
      {
        "text": "\\(5\\) hours",
        "correct": true,
        "feedback": "Correct. The ride takes \\(45 ÷ 15 = 3\\) hours. Together they do \\(\\frac{1}{3} + \\frac{1}{6} = \\frac{1}{2}\\) of the job each hour, so the job takes \\(2\\) hours, and \\(3 + 2 = 5\\) hours."
      },
      {
        "text": "\\(12\\) hours",
        "correct": false,
        "feedback": "Chose \\(12\\) hours. Added the ride and both times alone \\((3 + 3 + 6)\\); rates add, not times, and together they take \\(2\\) hours, so the total is \\(3 + 2 = 5\\) hours.",
        "misconceptionId": "G7-WRONGOP:w8-C"
      },
      {
        "text": "\\(6\\) hours",
        "correct": false,
        "feedback": "Chose \\(6\\) hours. Added the ride to Meera's time alone \\((3 + 3)\\); she ploughs with Sanju, and together they take \\(2\\) hours, so the total is \\(3 + 2 = 5\\) hours.",
        "misconceptionId": "G7-TIME:w8-D"
      }
    ],
    "retryHint": "Find the riding time first, then the time the two take together, then add.",
    "backward": "No Stage 8 objective covers rates and measure joined; new here.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-WORKBACK:w8-A",
        "description": "Chose \\(2\\) hours",
        "rootCause": "Inverse Operation Not Used When Working Back — Found the time ploughing together and left out the \\(3\\) hours of riding; the question counts from the start of the ride, so \\(3 + 2 = 5\\) hours.",
        "remediation": "To work back, start from the end and undo each change in reverse order with its inverse: an addition is undone by subtracting, a multiplication by dividing."
      },
      {
        "misconceptionId": "G7-WRONGOP:w8-C",
        "description": "Chose \\(12\\) hours",
        "rootCause": "Wrong Operation Substituted — Added the ride and both times alone \\((3 + 3 + 6)\\); rates add, not times, and together they take \\(2\\) hours, so the total is \\(3 + 2 = 5\\) hours.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G7-TIME:w8-D",
        "description": "Chose \\(6\\) hours",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — Added the ride to Meera's time alone \\((3 + 3)\\); she ploughs with Sanju, and together they take \\(2\\) hours, so the total is \\(3 + 2 = 5\\) hours.",
        "remediation": "An hour has 60 minutes, not 100; for time zones add or subtract the difference and say which clock the answer uses."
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
    "question": "Asha cycles at \\(8\\) km/h. Binu leaves the same place \\(45\\) minutes later at \\(12\\) km/h. How far from the start does Binu catch up with Asha?",
    "options": [
      {
        "text": "\\(6\\) km",
        "correct": false,
        "feedback": "Chose \\(6\\) km. Found Asha's head start, \\(8 × 0.75 = 6\\) km, and stopped there; Binu gains \\(12 − 8 = 4\\) km each hour, so the catch-up takes \\(6 ÷ 4 = 1.5\\) hours and Binu goes \\(12 × 1.5 = 18\\) km.",
        "misconceptionId": "G7-TIME:d1-A"
      },
      {
        "text": "\\(18\\) km",
        "correct": true,
        "feedback": "Correct. In \\(45\\) minutes, which is \\(0.75\\) hours, Asha rides \\(8 × 0.75 = 6\\) km. Binu gains \\(12 − 8 = 4\\) km each hour, so he catches up after \\(6 ÷ 4 = 1.5\\) hours, having gone \\(12 × 1.5 = 18\\) km."
      },
      {
        "text": "\\(12\\) km",
        "correct": false,
        "feedback": "Chose \\(12\\) km. Gave only the distance Asha rides after Binu leaves, \\(8 × 1.5 = 12\\) km; she was already \\(6\\) km ahead, so the meeting point is \\(6 + 12 = 18\\) km from the start.",
        "misconceptionId": "G7-FENCEPOST:d1-C"
      },
      {
        "text": "\\(48\\) km",
        "correct": false,
        "feedback": "Chose \\(48\\) km. Used the gain of \\(4\\) km/h as the number of hours, \\(12 × 4\\); the time is the head start divided by the gain, \\(6 ÷ 4 = 1.5\\) hours, and \\(12 × 1.5 = 18\\) km.",
        "misconceptionId": "G7-TIME:d1-D"
      }
    ],
    "backward": "No Stage 8 objective covers speed, distance and time; new here.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-TIME:d1-A",
        "description": "Chose \\(6\\) km",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — Found Asha's head start, \\(8 × 0.75 = 6\\) km, and stopped there; Binu gains \\(12 − 8 = 4\\) km each hour, so the catch-up takes \\(6 ÷ 4 = 1.5\\) hours and Binu goes \\(12 × 1.5 = 18\\) km.",
        "remediation": "An hour has 60 minutes, not 100; for time zones add or subtract the difference and say which clock the answer uses."
      },
      {
        "misconceptionId": "G7-FENCEPOST:d1-C",
        "description": "Chose \\(12\\) km",
        "rootCause": "Fence-Post Miscount (Steps and Items) — Gave only the distance Asha rides after Binu leaves, \\(8 × 1.5 = 12\\) km; she was already \\(6\\) km ahead, so the meeting point is \\(6 + 12 = 18\\) km from the start.",
        "remediation": "There is one more item than gaps: count = (last − first) ÷ step + 1. Add 1 once, not at both ends."
      },
      {
        "misconceptionId": "G7-TIME:d1-D",
        "description": "Chose \\(48\\) km",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — Used the gain of \\(4\\) km/h as the number of hours, \\(12 × 4\\); the time is the head start divided by the gain, \\(6 ÷ 4 = 1.5\\) hours, and \\(12 × 1.5 = 18\\) km.",
        "remediation": "An hour has 60 minutes, not 100; for time zones add or subtract the difference and say which clock the answer uses."
      }
    ]
  },
  {
    "itemId": "d2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Area scale factors, dissection and nets",
    "question": "A line parallel to the base cuts a small triangle off the top of a triangle. The small triangle has area \\(8\\) cm² and is similar to the whole, whose sides are \\(3\\) times as long. What is the area of the trapezoid left?",
    "options": [
      {
        "text": "\\(64\\) cm²",
        "correct": true,
        "feedback": "Correct. With every length \\(3\\) times as long, the whole triangle has area \\(8 × 3 × 3 = 72\\) cm², and the trapezoid is what is left after the small triangle, so \\(72 − 8 = 64\\) cm²."
      },
      {
        "text": "\\(72\\) cm²",
        "correct": false,
        "feedback": "Chose \\(72\\) cm². Gave the area of the whole triangle \\((8 × 9)\\); the trapezoid is what is left after the small triangle, \\(8\\) cm², is taken away, so \\(72 − 8 = 64\\) cm².",
        "misconceptionId": "G7-COMPOUND:d2-B"
      },
      {
        "text": "\\(80\\) cm²",
        "correct": false,
        "feedback": "Chose \\(80\\) cm². Added the small triangle to the whole triangle \\((72 + 8)\\); the trapezoid is the whole take away the small triangle, so \\(72 − 8 = 64\\) cm².",
        "misconceptionId": "G7-WRONGQ:d2-C"
      },
      {
        "text": "\\(24\\) cm²",
        "correct": false,
        "feedback": "Chose \\(24\\) cm². Multiplied the small area by \\(3\\), the factor for lengths; area grows by \\(3 × 3 = 9\\), so the whole triangle is \\(72\\) cm² and the trapezoid is \\(72 − 8 = 64\\) cm².",
        "misconceptionId": "G7-FACTORS:d2-D"
      }
    ],
    "backward": "Chapter 5 ratio and scale: similar shapes have their lengths in the same ratio.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-COMPOUND:d2-B",
        "description": "Chose \\(72\\) cm²",
        "rootCause": "Compound Shape Part Added or Taken Away Wrongly (Area) — Gave the area of the whole triangle \\((8 × 9)\\); the trapezoid is what is left after the small triangle, \\(8\\) cm², is taken away, so \\(72 − 8 = 64\\) cm².",
        "remediation": "Sketch the shape: a part that sits outside is added, a part cut out is taken away. Find each part's area before adding or subtracting."
      },
      {
        "misconceptionId": "G7-WRONGQ:d2-C",
        "description": "Chose \\(80\\) cm²",
        "rootCause": "Wrong Value Reported — Added the small triangle to the whole triangle \\((72 + 8)\\); the trapezoid is the whole take away the small triangle, so \\(72 − 8 = 64\\) cm².",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G7-FACTORS:d2-D",
        "description": "Chose \\(24\\) cm²",
        "rootCause": "Factor Left Off the List (or a Non-factor Added) — Multiplied the small area by \\(3\\), the factor for lengths; area grows by \\(3 × 3 = 9\\), so the whole triangle is \\(72\\) cm² and the trapezoid is \\(72 − 8 = 64\\) cm².",
        "remediation": "List factors in pairs (1 × 20, 2 × 10, 4 × 5); a factor divides exactly, with nothing left over."
      }
    ]
  },
  {
    "itemId": "d3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Work and combined rates",
    "question": "Asha alone takes \\(36\\) days to tile a floor. Asha and Binu together take \\(12\\) days. After \\(2\\) days together, Asha leaves. How many more days does Binu need to finish alone?",
    "options": [
      {
        "text": "\\(10\\) days",
        "correct": false,
        "feedback": "Chose \\(10\\) days. Kept both workers for the rest too (\\(\\frac{5}{6}\\) left at \\(\\frac{1}{12}\\) a day is \\(10\\) days); Asha has left, so only Binu's \\(\\frac{1}{18}\\) a day is working and \\(\\frac{5}{6} ÷ \\frac{1}{18} = 15\\) days.",
        "misconceptionId": "G7-WORKRATE:d3-A"
      },
      {
        "text": "\\(18\\) days",
        "correct": false,
        "feedback": "Chose \\(18\\) days. Gave Binu his whole time alone and ignored the \\(2\\) days already worked; those days did \\(\\frac{1}{6}\\) of the floor, so \\(\\frac{5}{6}\\) is left, and \\(\\frac{5}{6} ÷ \\frac{1}{18} = 15\\) days.",
        "misconceptionId": "G7-INCOMPLETE:d3-B"
      },
      {
        "text": "\\(16\\) days",
        "correct": false,
        "feedback": "Chose \\(16\\) days. Took the \\(2\\) days worked away from Binu's \\(18\\) days \\((18 − 2 = 16)\\); the \\(2\\) days were worked by both and did \\(\\frac{1}{6}\\) of the floor, so \\(\\frac{5}{6}\\) is left, and Binu alone needs \\(15\\) days.",
        "misconceptionId": "G7-WORKRATE:d3-C"
      },
      {
        "text": "\\(15\\) days",
        "correct": true,
        "feedback": "Correct. Binu does \\(\\frac{1}{12} − \\frac{1}{36} = \\frac{3}{36} − \\frac{1}{36} = \\frac{1}{18}\\) of the floor a day. In \\(2\\) days together they do \\(\\frac{2}{12} = \\frac{1}{6}\\), so \\(\\frac{5}{6}\\) is left and Binu alone needs \\(\\frac{5}{6} ÷ \\frac{1}{18} = 15\\) days."
      }
    ],
    "backward": "No Stage 8 objective covers work and combined rates; new here.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-WORKRATE:d3-A",
        "description": "Chose \\(10\\) days",
        "rootCause": "Combined Work Rate Misused (Work and Time) — Kept both workers for the rest too (\\(\\frac{5}{6}\\) left at \\(\\frac{1}{12}\\) a day is \\(10\\) days); Asha has left, so only Binu's \\(\\frac{1}{18}\\) a day is working and \\(\\frac{5}{6} ÷ \\frac{1}{18} = 15\\) days.",
        "remediation": "Find the work of one worker in one day (or the part of the job each does in a day), add the rates, then divide the whole job by the total rate."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:d3-B",
        "description": "Chose \\(18\\) days",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Gave Binu his whole time alone and ignored the \\(2\\) days already worked; those days did \\(\\frac{1}{6}\\) of the floor, so \\(\\frac{5}{6}\\) is left, and \\(\\frac{5}{6} ÷ \\frac{1}{18} = 15\\) days.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G7-WORKRATE:d3-C",
        "description": "Chose \\(16\\) days",
        "rootCause": "Combined Work Rate Misused (Work and Time) — Took the \\(2\\) days worked away from Binu's \\(18\\) days \\((18 − 2 = 16)\\); the \\(2\\) days were worked by both and did \\(\\frac{1}{6}\\) of the floor, so \\(\\frac{5}{6}\\) is left, and Binu alone needs \\(15\\) days.",
        "remediation": "Find the work of one worker in one day (or the part of the job each does in a day), add the rates, then divide the whole job by the total rate."
      }
    ]
  },
  {
    "itemId": "d4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Number puzzles",
    "question": "What is the remainder when \\(2\\) to the power \\(47 + 3\\) to the power \\(26\\) is divided by \\(5\\)?",
    "options": [
      {
        "text": "remainder \\(3\\)",
        "correct": false,
        "feedback": "Chose remainder \\(3\\). Kept only \\(2\\) to the power \\(47\\), whose remainder is \\(3\\), and left out the other power; both powers are added before the sum is divided.",
        "misconceptionId": "G7-CYCLE:d4-A"
      },
      {
        "text": "remainder \\(4\\)",
        "correct": false,
        "feedback": "Chose remainder \\(4\\). Kept only \\(3\\) to the power \\(26\\), whose remainder is \\(4\\), and left out the other power; both powers are added before the sum is divided.",
        "misconceptionId": "G7-CYCLE:d4-B"
      },
      {
        "text": "remainder \\(2\\)",
        "correct": true,
        "feedback": "Correct. The remainders of \\(2\\), \\(4\\), \\(8\\), \\(16\\) and so on repeat as \\(2\\), \\(4\\), \\(3\\), \\(1\\), so \\(47\\) (\\(3\\) over after full patterns of \\(4\\)) gives \\(3\\); those of \\(3\\), \\(9\\), \\(27\\), \\(81\\) repeat as \\(3\\), \\(4\\), \\(2\\), \\(1\\), so \\(26\\) gives \\(4\\); \\(3 + 4 = 7\\), and \\(7 ÷ 5\\) leaves \\(2\\)."
      },
      {
        "text": "remainder \\(0\\)",
        "correct": false,
        "feedback": "Chose remainder \\(0\\). Went one place too far in the pattern for \\(2\\) to the power \\(47\\) (\\(1\\) instead of \\(3\\)), which gives \\(1 + 4 = 5\\); the remainder pattern puts \\(47\\) at its third place.",
        "misconceptionId": "G7-CYCLE:d4-D"
      }
    ],
    "backward": "Chapter 13 listing cases, here to list the positions in order.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-CYCLE:d4-A",
        "description": "Chose remainder \\(3\\)",
        "rootCause": "Units-Digit Cycle Position Misread (Remainder of the Exponent) — Kept only \\(2\\) to the power \\(47\\), whose remainder is \\(3\\), and left out the other power; both powers are added before the sum is divided.",
        "remediation": "List the units digits of the first powers until they repeat. Divide the whole exponent by the cycle length: remainder 1 is the first digit, remainder 0 the last."
      },
      {
        "misconceptionId": "G7-CYCLE:d4-B",
        "description": "Chose remainder \\(4\\)",
        "rootCause": "Units-Digit Cycle Position Misread (Remainder of the Exponent) — Kept only \\(3\\) to the power \\(26\\), whose remainder is \\(4\\), and left out the other power; both powers are added before the sum is divided.",
        "remediation": "List the units digits of the first powers until they repeat. Divide the whole exponent by the cycle length: remainder 1 is the first digit, remainder 0 the last."
      },
      {
        "misconceptionId": "G7-CYCLE:d4-D",
        "description": "Chose remainder \\(0\\)",
        "rootCause": "Units-Digit Cycle Position Misread (Remainder of the Exponent) — Went one place too far in the pattern for \\(2\\) to the power \\(47\\) (\\(1\\) instead of \\(3\\)), which gives \\(1 + 4 = 5\\); the remainder pattern puts \\(47\\) at its third place.",
        "remediation": "List the units digits of the first powers until they repeat. Divide the whole exponent by the cycle length: remainder 1 is the first digit, remainder 0 the last."
      }
    ]
  },
  {
    "itemId": "d5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Circle area, sectors and rings",
    "question": "A roll of tape has a hollow core of radius \\(3\\) cm. Four layers of tape, each \\(1\\) cm thick, are wound on it. Seen end-on, what area does the tape cover, in terms of \\({\\pi}\\)?",
    "options": [
      {
        "text": "\\(16{\\pi}\\) cm²",
        "correct": false,
        "feedback": "Chose \\(16{\\pi}\\) cm². Squared the thickness of the four layers \\((4 × 4 = 16)\\) and ignored the core; the outer radius is \\(3 + 4 = 7\\) cm, so the tape covers \\(49{\\pi} − 9{\\pi} = 40{\\pi}\\) cm².",
        "misconceptionId": "G7-RINGAREA:d5-A"
      },
      {
        "text": "\\(58{\\pi}\\) cm²",
        "correct": false,
        "feedback": "Chose \\(58{\\pi}\\) cm². Added the outer circle and the core \\((49 + 9 = 58)\\); the core holds no tape, so take it away: \\(49 − 9 = 40\\) and the area is \\(40{\\pi}\\) cm².",
        "misconceptionId": "G7-RINGAREA:d5-B"
      },
      {
        "text": "\\(40{\\pi}\\) cm²",
        "correct": true,
        "feedback": "Correct. Four layers add \\(4\\) cm to the core's radius of \\(3\\) cm, so the outer radius is \\(7\\) cm. The outer circle is \\(7 × 7 = 49{\\pi}\\) cm², the empty core is \\(3 × 3 = 9{\\pi}\\) cm², and the tape covers \\(49{\\pi} − 9{\\pi} = 40{\\pi}\\) cm²."
      },
      {
        "text": "\\(49{\\pi}\\) cm²",
        "correct": false,
        "feedback": "Chose \\(49{\\pi}\\) cm². Gave the whole outer circle \\((7 × 7 = 49)\\) with the empty core included; the core is \\(3 × 3 = 9{\\pi}\\), so the tape covers \\(49{\\pi} − 9{\\pi} = 40{\\pi}\\) cm².",
        "misconceptionId": "G7-RINGAREA:d5-D"
      }
    ],
    "backward": "No Stage 8 objective covers circle area; new here.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-RINGAREA:d5-A",
        "description": "Chose \\(16{\\pi}\\) cm²",
        "rootCause": "Ring or Cut-Out Area Found Wrongly (Circle Area) — Squared the thickness of the four layers \\((4 × 4 = 16)\\) and ignored the core; the outer radius is \\(3 + 4 = 7\\) cm, so the tape covers \\(49{\\pi} − 9{\\pi} = 40{\\pi}\\) cm².",
        "remediation": "A ring is the big circle's area minus the small circle's area: π(R × R − r × r), never π × (R − r) squared. Take away every part that is not covered."
      },
      {
        "misconceptionId": "G7-RINGAREA:d5-B",
        "description": "Chose \\(58{\\pi}\\) cm²",
        "rootCause": "Ring or Cut-Out Area Found Wrongly (Circle Area) — Added the outer circle and the core \\((49 + 9 = 58)\\); the core holds no tape, so take it away: \\(49 − 9 = 40\\) and the area is \\(40{\\pi}\\) cm².",
        "remediation": "A ring is the big circle's area minus the small circle's area: π(R × R − r × r), never π × (R − r) squared. Take away every part that is not covered."
      },
      {
        "misconceptionId": "G7-RINGAREA:d5-D",
        "description": "Chose \\(49{\\pi}\\) cm²",
        "rootCause": "Ring or Cut-Out Area Found Wrongly (Circle Area) — Gave the whole outer circle \\((7 × 7 = 49)\\) with the empty core included; the core is \\(3 × 3 = 9{\\pi}\\), so the tape covers \\(49{\\pi} − 9{\\pi} = 40{\\pi}\\) cm².",
        "remediation": "A ring is the big circle's area minus the small circle's area: π(R × R − r × r), never π × (R − r) squared. Take away every part that is not covered."
      }
    ]
  },
  {
    "itemId": "d6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Synthesis: rates and measure joined",
    "question": "A shop sells one round mat of radius \\(6\\) m at \\(4\\) rupees for each m², or two round mats of radius \\(4\\) m at \\(5\\) rupees for each m². Which choice costs less, and what shows it?",
    "options": [
      {
        "text": "One mat costs less: \\(144{\\pi}\\) rupees against \\(160{\\pi}\\) rupees",
        "correct": true,
        "feedback": "Correct. One big mat is \\(6 × 6 × {\\pi} = 36{\\pi}\\) m², so \\(36{\\pi} × 4 = 144{\\pi}\\) rupees. Two small mats are \\(2 × (4 × 4 × {\\pi}) = 32{\\pi}\\) m², so \\(32{\\pi} × 5 = 160{\\pi}\\) rupees, and the big mat costs less."
      },
      {
        "text": "Two mats cost less: \\(128{\\pi}\\) rupees against \\(180{\\pi}\\) rupees",
        "correct": false,
        "feedback": "Chose Two mats cost less: \\(128{\\pi}\\) rupees against \\(180{\\pi}\\) rupees. Swapped the prices, using \\(5\\) rupees on the big mat and \\(4\\) rupees on the small ones; the big mat is \\(36{\\pi}\\) m² at \\(4\\) rupees, so \\(144{\\pi}\\) rupees.",
        "misconceptionId": "G7-SWAP:d6-B"
      },
      {
        "text": "Two mats cost less: \\(80{\\pi}\\) rupees against \\(144{\\pi}\\) rupees",
        "correct": false,
        "feedback": "Chose Two mats cost less: \\(80{\\pi}\\) rupees against \\(144{\\pi}\\) rupees. Counted only one small mat; there are two, so they cost \\(2 × 16{\\pi} × 5 = 160{\\pi}\\) rupees against \\(144{\\pi}\\) rupees for the big mat.",
        "misconceptionId": "G7-COUNT:d6-C"
      },
      {
        "text": "One mat costs less: \\(144{\\pi}\\) rupees against \\(320{\\pi}\\) rupees",
        "correct": false,
        "feedback": "Chose One mat costs less: \\(144{\\pi}\\) rupees against \\(320{\\pi}\\) rupees. Added the radii first \\((4 + 4 = 8)\\) and then found the area; each small mat has its own area, \\(16{\\pi}\\) m², so two cost \\(160{\\pi}\\) rupees.",
        "misconceptionId": "G7-AREASCALE:d6-D"
      }
    ],
    "backward": "No Stage 8 objective covers rates and measure joined; new here; fw: Level 4 D6 uses a length factor squared on an area.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-SWAP:d6-B",
        "description": "Chose Two mats cost less: \\(128{\\pi}\\) rupees against \\(180{\\pi}\\) rupees",
        "rootCause": "Values Swapped (Order Confused) — Swapped the prices, using \\(5\\) rupees on the big mat and \\(4\\) rupees on the small ones; the big mat is \\(36{\\pi}\\) m² at \\(4\\) rupees, so \\(144{\\pi}\\) rupees.",
        "remediation": "Label each value before using it, and check it goes in the right place in the formula or answer."
      },
      {
        "misconceptionId": "G7-COUNT:d6-C",
        "description": "Chose Two mats cost less: \\(80{\\pi}\\) rupees against \\(144{\\pi}\\) rupees",
        "rootCause": "Counting Off-By-One — Counted only one small mat; there are two, so they cost \\(2 × 16{\\pi} × 5 = 160{\\pi}\\) rupees against \\(144{\\pi}\\) rupees for the big mat.",
        "remediation": "Count with a small case first and decide whether the end points are included."
      },
      {
        "misconceptionId": "G7-AREASCALE:d6-D",
        "description": "Chose One mat costs less: \\(144{\\pi}\\) rupees against \\(320{\\pi}\\) rupees",
        "rootCause": "Area Scaled Like a Length (Enlargement Scale) — Added the radii first \\((4 + 4 = 8)\\) and then found the area; each small mat has its own area, \\(16{\\pi}\\) m², so two cost \\(160{\\pi}\\) rupees.",
        "remediation": "When every length is multiplied by k, the area is multiplied by k × k. Twice the radius gives four times the area."
      }
    ]
  },
  {
    "itemId": "d7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Speed, distance and time",
    "question": "A van drives \\(30\\) minutes at \\(48\\) km/h, then \\(90\\) km at a steady speed. Its average speed for the whole journey is \\(57\\) km/h. What is its speed on the second leg?",
    "options": [
      {
        "text": "\\(66\\) km/h",
        "correct": false,
        "feedback": "Chose \\(66\\) km/h. Worked back from the mean of the speeds, \\(57 × 2 − 48\\); average speed is the whole distance over the whole time, so the second leg is found from the distances and times.",
        "misconceptionId": "G7-SPEEDDT:d7-A"
      },
      {
        "text": "\\(60\\) km/h",
        "correct": true,
        "feedback": "Correct. The first leg is \\(30\\) minutes, which is \\(0.5\\) hours, so it goes \\(48 × 0.5 = 24\\) km. The whole journey is \\(24 + 90 = 114\\) km, and at \\(57\\) km/h it takes \\(114 ÷ 57 = 2\\) hours. The second leg takes \\(2 − 0.5 = 1.5\\) hours, so its speed is \\(90 ÷ 1.5 = 60\\) km/h."
      },
      {
        "text": "\\(76\\) km/h",
        "correct": false,
        "feedback": "Chose \\(76\\) km/h. Divided the whole \\(114\\) km by the \\(1.5\\) hours left for the second leg; the second leg is only \\(90\\) km, and \\(90 ÷ 1.5 = 60\\) km/h.",
        "misconceptionId": "G7-INCOMPLETE:d7-C"
      },
      {
        "text": "\\(45\\) km/h",
        "correct": false,
        "feedback": "Chose \\(45\\) km/h. Divided the \\(90\\) km by the whole \\(2\\) hours; the first leg already uses \\(0.5\\) hours, so the second leg takes \\(1.5\\) hours and \\(90 ÷ 1.5 = 60\\) km/h.",
        "misconceptionId": "G7-TIME:d7-D"
      }
    ],
    "backward": "No Stage 8 objective covers speed, distance and time; new here.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-SPEEDDT:d7-A",
        "description": "Chose \\(66\\) km/h",
        "rootCause": "Speed, Distance and Time Relation Misused — Worked back from the mean of the speeds, \\(57 × 2 − 48\\); average speed is the whole distance over the whole time, so the second leg is found from the distances and times.",
        "remediation": "Distance = speed × time, time = distance ÷ speed. Average speed = total distance ÷ total time, never the mean of the speeds. Towards each other, add the speeds; change minutes to hours first."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:d7-C",
        "description": "Chose \\(76\\) km/h",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Divided the whole \\(114\\) km by the \\(1.5\\) hours left for the second leg; the second leg is only \\(90\\) km, and \\(90 ÷ 1.5 = 60\\) km/h.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G7-TIME:d7-D",
        "description": "Chose \\(45\\) km/h",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — Divided the \\(90\\) km by the whole \\(2\\) hours; the first leg already uses \\(0.5\\) hours, so the second leg takes \\(1.5\\) hours and \\(90 ÷ 1.5 = 60\\) km/h.",
        "remediation": "An hour has 60 minutes, not 100; for time zones add or subtract the difference and say which clock the answer uses."
      }
    ]
  },
  {
    "itemId": "d8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Area scale factors, dissection and nets",
    "question": "Each square of the grid is \\(1\\) cm by \\(1\\) cm. Square PQRS joins the midpoints of square ABCD. The whole figure is then made \\(2\\) times as long in every length. What is the area of the new square PQRS?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-10 0 252 236\" width=\"252\" height=\"236\" role=\"img\" aria-label=\"A coordinate grid with x from 0 to 6 and y from 0 to 6; point A at (0, 0); point B at (6, 0); point C at (6, 6); point D at (0, 6); point P at (3, 0); point Q at (6, 3); point R at (3, 6); point S at (0, 3); the object shape with vertices A, B, C, D is drawn; the image shape with vertices P, Q, R, S is drawn.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with x from 0 to 6 and y from 0 to 6; point A at (0, 0); point B at (6, 0); point C at (6, 6); point D at (0, 6); point P at (3, 0); point Q at (6, 3); point R at (3, 6); point S at (0, 3); the object shape with vertices A, B, C, D is drawn; the image shape with vertices P, Q, R, S is drawn.</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"34\" x2=\"118\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"34\" x2=\"146\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"34\" x2=\"174\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"34\" x2=\"202\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"202\" x2=\"202\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"174\" x2=\"202\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"146\" x2=\"202\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"202\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"202\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"202\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"202\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<polygon class=\"shape-object\" points=\"34,202 202,202 202,34 34,34\" fill=\"#1d4ed8\" fill-opacity=\"0.16\" stroke=\"#1d4ed8\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<polygon class=\"shape-image\" points=\"118,202 202,118 118,34 34,118\" fill=\"#b91c1c\" fill-opacity=\"0.16\" stroke=\"#b91c1c\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"202\" x2=\"214\" y2=\"202\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"220,202 211,197 211,207\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"34\" y1=\"212\" x2=\"34\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"34,16 29,25 39,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"224\" y=\"222\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">x</text>\n<text class=\"axis-name\" x=\"44\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">y</text>\n<text class=\"xt\" x=\"62\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"90\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"146\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"xt\" x=\"174\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"xt\" x=\"202\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"yt\" x=\"29\" y=\"178\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"yt\" x=\"29\" y=\"150\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"29\" y=\"122\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"yt\" x=\"29\" y=\"94\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"29\" y=\"66\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"yt\" x=\"29\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"origin\" x=\"29\" y=\"217\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<circle class=\"pt\" id=\"pt-A\" cx=\"34\" cy=\"202\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"17\" y=\"220\" text-anchor=\"end\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">A</text>\n<circle class=\"pt\" id=\"pt-B\" cx=\"202\" cy=\"202\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"209\" y=\"220\" text-anchor=\"start\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">B</text>\n<circle class=\"pt\" id=\"pt-C\" cx=\"202\" cy=\"34\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"209\" y=\"26\" text-anchor=\"start\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">C</text>\n<circle class=\"pt\" id=\"pt-D\" cx=\"34\" cy=\"34\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"17\" y=\"26\" text-anchor=\"end\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">D</text>\n<circle class=\"pt\" id=\"pt-P\" cx=\"118\" cy=\"202\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"118\" y=\"224\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">P</text>\n<circle class=\"pt\" id=\"pt-Q\" cx=\"202\" cy=\"118\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"211\" y=\"123\" text-anchor=\"start\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">Q</text>\n<circle class=\"pt\" id=\"pt-R\" cx=\"118\" cy=\"34\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"118\" y=\"23\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">R</text>\n<circle class=\"pt\" id=\"pt-S\" cx=\"34\" cy=\"118\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"15\" y=\"123\" text-anchor=\"end\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">S</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(36\\) cm²",
        "correct": false,
        "feedback": "Chose \\(36\\) cm². Doubled the area of PQRS once \\((18 × 2)\\); every length is doubled, so the area grows by \\(2 × 2 = 4\\) times, \\(18 × 4 = 72\\) cm².",
        "misconceptionId": "G7-AREASCALE:d8-A"
      },
      {
        "text": "\\(18\\) cm²",
        "correct": false,
        "feedback": "Chose \\(18\\) cm². Found the area of PQRS before the figure is made bigger; every length is doubled, so \\(18 × 4 = 72\\) cm².",
        "misconceptionId": "G7-COMPARE:d8-B"
      },
      {
        "text": "\\(54\\) cm²",
        "correct": false,
        "feedback": "Chose \\(54\\) cm². Multiplied the area of PQRS by \\(3\\) \\((2 + 1)\\) instead of \\(2 × 2 = 4\\); \\(18 × 4 = 72\\) cm².",
        "misconceptionId": "G7-FENCEPOST:d8-C"
      },
      {
        "text": "\\(72\\) cm²",
        "correct": true,
        "feedback": "Correct. Square ABCD has area \\(6 × 6 = 36\\) cm² and joining the midpoints makes PQRS half of it, \\(18\\) cm². Every length doubled makes the area \\(2 × 2 = 4\\) times as big, so \\(18 × 4 = 72\\) cm²."
      }
    ],
    "backward": "Chapter 5 ratio and scale: the midpoints halve every side.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-AREASCALE:d8-A",
        "description": "Chose \\(36\\) cm²",
        "rootCause": "Area Scaled Like a Length (Enlargement Scale) — Doubled the area of PQRS once \\((18 × 2)\\); every length is doubled, so the area grows by \\(2 × 2 = 4\\) times, \\(18 × 4 = 72\\) cm².",
        "remediation": "When every length is multiplied by k, the area is multiplied by k × k. Twice the radius gives four times the area."
      },
      {
        "misconceptionId": "G7-COMPARE:d8-B",
        "description": "Chose \\(18\\) cm²",
        "rootCause": "Values Not Actually Compared — Found the area of PQRS before the figure is made bigger; every length is doubled, so \\(18 × 4 = 72\\) cm².",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
      },
      {
        "misconceptionId": "G7-FENCEPOST:d8-C",
        "description": "Chose \\(54\\) cm²",
        "rootCause": "Fence-Post Miscount (Steps and Items) — Multiplied the area of PQRS by \\(3\\) \\((2 + 1)\\) instead of \\(2 × 2 = 4\\); \\(18 × 4 = 72\\) cm².",
        "remediation": "There is one more item than gaps: count = (last − first) ÷ step + 1. Add 1 once, not at both ends."
      }
    ]
  },
  {
    "itemId": "d9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Work and combined rates",
    "question": "Asha and Binu paint a wall together for \\(2\\) days. Then Binu leaves. Which line is the first mistake, whether or not the lines after it follow from it? Rates: Asha \\(12\\) days, Binu \\(4\\) days Step 1: in one day together they do \\(\\frac{1}{12} + \\frac{1}{4} = \\frac{1}{3}\\) of the wall Step 2: in \\(2\\) days they do \\(2 × \\frac{1}{3} = \\frac{2}{3}\\) of the wall Step 3: the part left is \\(1 − \\frac{2}{3} = \\frac{1}{3}\\) of the wall Step 4: Asha alone does \\(\\frac{1}{12}\\) a day, so \\(\\frac{1}{3} ÷ \\frac{1}{12} = 4\\) days",
    "options": [
      {
        "text": "Step 1: in one day together they do \\(\\frac{1}{12} + \\frac{1}{4} = \\frac{1}{3}\\) of the wall",
        "correct": false,
        "feedback": "Chose Step 1: in one day together they do \\(\\frac{1}{12} + \\frac{1}{4} = \\frac{1}{3}\\) of the wall. Asha does \\(\\frac{1}{12}\\) of the wall a day and Binu does \\(\\frac{1}{4}\\), and the rates of two workers add, so \\(\\frac{1}{12} + \\frac{1}{4} = \\frac{1}{12} + \\frac{3}{12} = \\frac{4}{12} = \\frac{1}{3}\\) and this line is right.",
        "misconceptionId": "G7-WORKRATE:d9-A"
      },
      {
        "text": "Step 2: in \\(2\\) days they do \\(2 × \\frac{1}{3} = \\frac{2}{3}\\) of the wall",
        "correct": false,
        "feedback": "Chose Step 2: in \\(2\\) days they do \\(2 × \\frac{1}{3} = \\frac{2}{3}\\) of the wall. The pair does \\(\\frac{1}{3}\\) of the wall each day, so \\(2\\) days give \\(2 × \\frac{1}{3} = \\frac{2}{3}\\), and this line is right.",
        "misconceptionId": "G7-PAIRSUM:d9-B"
      },
      {
        "text": "Step 3: the part left is \\(1 − \\frac{2}{3} = \\frac{1}{3}\\) of the wall",
        "correct": false,
        "feedback": "Chose Step 3: the part left is \\(1 − \\frac{2}{3} = \\frac{1}{3}\\) of the wall. The whole wall counts as \\(1\\) and \\(\\frac{2}{3}\\) is done, so \\(1 − \\frac{2}{3} = \\frac{1}{3}\\) is left, and this line is right.",
        "misconceptionId": "G7-FACECOUNT:d9-C"
      },
      {
        "text": "No step is wrong: \\(\\frac{1}{3} ÷ \\frac{1}{12} = 4\\) days",
        "correct": true,
        "feedback": "Correct. Every line holds: the rates add to \\(\\frac{1}{3}\\) a day, \\(2\\) days do \\(\\frac{2}{3}\\), \\(\\frac{1}{3}\\) is left, and Asha alone does \\(\\frac{1}{12}\\) a day, so she needs \\(\\frac{1}{3} ÷ \\frac{1}{12} = 4\\) days."
      }
    ],
    "backward": "No Stage 8 objective covers work and combined rates; new here.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-WORKRATE:d9-A",
        "description": "Chose Step 1: in one day together they do \\(\\frac{1}{12} + \\frac{1}{4} = \\frac{1}{3}\\) of the wall",
        "rootCause": "Combined Work Rate Misused (Work and Time) — Asha does \\(\\frac{1}{12}\\) of the wall a day and Binu does \\(\\frac{1}{4}\\), and the rates of two workers add, so \\(\\frac{1}{12} + \\frac{1}{4} = \\frac{1}{12} + \\frac{3}{12} = \\frac{4}{12} = \\frac{1}{3}\\) and this line is right.",
        "remediation": "Find the work of one worker in one day (or the part of the job each does in a day), add the rates, then divide the whole job by the total rate."
      },
      {
        "misconceptionId": "G7-PAIRSUM:d9-B",
        "description": "Chose Step 2: in \\(2\\) days they do \\(2 × \\frac{1}{3} = \\frac{2}{3}\\) of the wall",
        "rootCause": "Pairing Sum Built Wrongly (Number of Pairs or Pair Total) — The pair does \\(\\frac{1}{3}\\) of the wall each day, so \\(2\\) days give \\(2 × \\frac{1}{3} = \\frac{2}{3}\\), and this line is right.",
        "remediation": "Pair the first with the last: each pair has the same total, and there are half as many pairs as numbers. Sum = pairs × pair total."
      },
      {
        "misconceptionId": "G7-FACECOUNT:d9-C",
        "description": "Chose Step 3: the part left is \\(1 − \\frac{2}{3} = \\frac{1}{3}\\) of the wall",
        "rootCause": "Faces of a Cuboid Miscounted (Surface Area) — The whole wall counts as \\(1\\) and \\(\\frac{2}{3}\\) is done, so \\(1 − \\frac{2}{3} = \\frac{1}{3}\\) is left, and this line is right.",
        "remediation": "A cuboid has 6 faces in 3 equal pairs; a closed cube has 6 equal faces. List every pair before adding, and leave out only faces that are hidden or missing."
      }
    ]
  },
  {
    "itemId": "d10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Number puzzles",
    "question": "Which statement about whole numbers is always true? Use a counterexample to rule out the others.",
    "options": [
      {
        "text": "The sum of any \\(4\\) consecutive whole numbers is a multiple of \\(4\\)",
        "correct": false,
        "feedback": "Chose The sum of any \\(4\\) consecutive whole numbers is a multiple of \\(4\\). Assumed a run of \\(4\\) numbers must add to a multiple of \\(4\\); but \\(1 + 2 + 3 + 4 = 10\\) is not a multiple of \\(4\\).",
        "misconceptionId": "G7-MULTIPLES:d10-A"
      },
      {
        "text": "The sum of any \\(6\\) consecutive whole numbers is a multiple of \\(6\\)",
        "correct": false,
        "feedback": "Chose The sum of any \\(6\\) consecutive whole numbers is a multiple of \\(6\\). Assumed the length of the run is the multiple; but \\(1 + 2 + 3 + 4 + 5 + 6 = 21\\) is not a multiple of \\(6\\).",
        "misconceptionId": "G7-MULTIPLES:d10-B"
      },
      {
        "text": "The sum of any \\(5\\) consecutive whole numbers is a multiple of \\(5\\)",
        "correct": true,
        "feedback": "Correct. Pairing the first with the fifth and the second with the fourth leaves the middle number: the sum is \\(5\\) times the middle number, so it is a multiple of \\(5\\) for every run, while the other three statements each fail for \\(1\\), \\(2\\), \\(3\\) and so on."
      },
      {
        "text": "The sum of any \\(5\\) consecutive whole numbers is a multiple of \\(10\\)",
        "correct": false,
        "feedback": "Chose The sum of any \\(5\\) consecutive whole numbers is a multiple of \\(10\\). Saw that a run of \\(5\\) gives a multiple of \\(5\\) and doubled the claim without testing it; \\(1 + 2 + 3 + 4 + 5 = 15\\) is not a multiple of \\(10\\).",
        "misconceptionId": "G7-INCOMPLETE:d10-D"
      }
    ],
    "backward": "No Stage 8 objective covers number puzzles; new here.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-MULTIPLES:d10-A",
        "description": "Chose The sum of any \\(4\\) consecutive whole numbers is a multiple of \\(4\\)",
        "rootCause": "Multiple Missed When Counting in a Table — Assumed a run of \\(4\\) numbers must add to a multiple of \\(4\\); but \\(1 + 2 + 3 + 4 = 10\\) is not a multiple of \\(4\\).",
        "remediation": "Count in the table from the start (8, 16, 24 …) and check the number is actually said."
      },
      {
        "misconceptionId": "G7-MULTIPLES:d10-B",
        "description": "Chose The sum of any \\(6\\) consecutive whole numbers is a multiple of \\(6\\)",
        "rootCause": "Multiple Missed When Counting in a Table — Assumed the length of the run is the multiple; but \\(1 + 2 + 3 + 4 + 5 + 6 = 21\\) is not a multiple of \\(6\\).",
        "remediation": "Count in the table from the start (8, 16, 24 …) and check the number is actually said."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:d10-D",
        "description": "Chose The sum of any \\(5\\) consecutive whole numbers is a multiple of \\(10\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Saw that a run of \\(5\\) gives a multiple of \\(5\\) and doubled the claim without testing it; \\(1 + 2 + 3 + 4 + 5 = 15\\) is not a multiple of \\(10\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "d11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Circle area, sectors and rings",
    "question": "A garden path is a quarter of a ring. The two circles have the same centre and radii \\(8\\) m and \\(2\\) m. What is the area of the path, in terms of \\({\\pi}\\)?",
    "options": [
      {
        "text": "\\(15{\\pi}\\) m²",
        "correct": true,
        "feedback": "Correct. The big circle is \\(8 × 8 = 64{\\pi}\\) m² and the small circle is \\(2 × 2 = 4{\\pi}\\) m², so the ring is \\(64{\\pi} − 4{\\pi} = 60{\\pi}\\) m². The path is a quarter of the ring, \\(60{\\pi} ÷ 4 = 15{\\pi}\\) m²."
      },
      {
        "text": "\\(9{\\pi}\\) m²",
        "correct": false,
        "feedback": "Chose \\(9{\\pi}\\) m². Took the radii away and squared (\\(8 − 2 = 6\\), \\(6 × 6 = 36\\)) and then a quarter \\((36 ÷ 4 = 9)\\); the ring is \\(64{\\pi} − 4{\\pi} = 60{\\pi}\\) and a quarter of it is \\(15{\\pi}\\) m².",
        "misconceptionId": "G7-RINGAREA:d11-B"
      },
      {
        "text": "\\(60{\\pi}\\) m²",
        "correct": false,
        "feedback": "Chose \\(60{\\pi}\\) m². Gave the whole ring \\((64{\\pi} − 4{\\pi} = 60{\\pi})\\) with no fraction; the path is a quarter of it, \\(60 ÷ 4 = 15\\), so the area is \\(15{\\pi}\\) m².",
        "misconceptionId": "G7-SECTORFRAC:d11-C"
      },
      {
        "text": "\\(16{\\pi}\\) m²",
        "correct": false,
        "feedback": "Chose \\(16{\\pi}\\) m². Took a quarter of the big circle only \\((64 ÷ 4 = 16)\\) and ignored the small circle; a quarter of the small circle, \\(4 ÷ 4 = 1\\), must go too, so \\(16{\\pi} − {\\pi} = 15{\\pi}\\) m².",
        "misconceptionId": "G7-INCOMPLETE:d11-D"
      }
    ],
    "backward": "No Stage 8 objective covers circle area; new here.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-RINGAREA:d11-B",
        "description": "Chose \\(9{\\pi}\\) m²",
        "rootCause": "Ring or Cut-Out Area Found Wrongly (Circle Area) — Took the radii away and squared (\\(8 − 2 = 6\\), \\(6 × 6 = 36\\)) and then a quarter \\((36 ÷ 4 = 9)\\); the ring is \\(64{\\pi} − 4{\\pi} = 60{\\pi}\\) and a quarter of it is \\(15{\\pi}\\) m².",
        "remediation": "A ring is the big circle's area minus the small circle's area: π(R × R − r × r), never π × (R − r) squared. Take away every part that is not covered."
      },
      {
        "misconceptionId": "G7-SECTORFRAC:d11-C",
        "description": "Chose \\(60{\\pi}\\) m²",
        "rootCause": "Sector Part of the Circle Left Out (Circle Area) — Gave the whole ring \\((64{\\pi} − 4{\\pi} = 60{\\pi})\\) with no fraction; the path is a quarter of it, \\(60 ÷ 4 = 15\\), so the area is \\(15{\\pi}\\) m².",
        "remediation": "A sector of angle a° is a ÷ 360 of the whole circle; a quarter ring is a quarter of the ring."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:d11-D",
        "description": "Chose \\(16{\\pi}\\) m²",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Took a quarter of the big circle only \\((64 ÷ 4 = 16)\\) and ignored the small circle; a quarter of the small circle, \\(4 ÷ 4 = 1\\), must go too, so \\(16{\\pi} − {\\pi} = 15{\\pi}\\) m².",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "d12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Synthesis: rates and measure joined",
    "question": "Binu starts painting a fence. At that moment Asha sets off as shown, then joins him. How many minutes after Binu starts is the fence finished? Legs: \\(6\\) km at \\(12\\) km/h Rates: Binu \\(90\\) minutes, Asha \\(45\\) minutes",
    "options": [
      {
        "text": "\\(30\\) minutes",
        "correct": false,
        "feedback": "Chose \\(30\\) minutes. Treated both as starting together (\\(\\frac{1}{90} + \\frac{1}{45} = \\frac{1}{30}\\) each minute); Asha only joins after her \\(30\\)-minute ride, so the fence is done at \\(30 + 20 = 50\\) minutes.",
        "misconceptionId": "G7-FENCEPOST:d12-A"
      },
      {
        "text": "\\(50\\) minutes",
        "correct": true,
        "feedback": "Correct. The ride takes \\(6 ÷ 12 = 0.5\\) hour, which is \\(30\\) minutes. In that time Binu does \\(\\frac{30}{90} = \\frac{1}{3}\\) of the job. Together they do \\(\\frac{1}{90} + \\frac{1}{45} = \\frac{1}{30}\\) of the job each minute, so the other \\(\\frac{2}{3}\\) takes \\(20\\) minutes, and \\(30 + 20 = 50\\) minutes."
      },
      {
        "text": "\\(60\\) minutes",
        "correct": false,
        "feedback": "Chose \\(60\\) minutes. Added the \\(30\\)-minute ride to a full \\(30\\) minutes of working together; Binu has already done \\(\\frac{1}{3}\\) of the job by then, so only \\(20\\) minutes are left, and \\(30 + 20 = 50\\) minutes.",
        "misconceptionId": "G7-INCOMPLETE:d12-C"
      },
      {
        "text": "\\(20\\) minutes",
        "correct": false,
        "feedback": "Chose \\(20\\) minutes. Stopped at the time they work together; Binu works alone for \\(30\\) minutes first, so the fence is done at \\(30 + 20 = 50\\) minutes.",
        "misconceptionId": "G7-PIVALUE:d12-D"
      }
    ],
    "backward": "No Stage 8 objective covers rates and measure joined; new here.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-FENCEPOST:d12-A",
        "description": "Chose \\(30\\) minutes",
        "rootCause": "Fence-Post Miscount (Steps and Items) — Treated both as starting together (\\(\\frac{1}{90} + \\frac{1}{45} = \\frac{1}{30}\\) each minute); Asha only joins after her \\(30\\)-minute ride, so the fence is done at \\(30 + 20 = 50\\) minutes.",
        "remediation": "There is one more item than gaps: count = (last − first) ÷ step + 1. Add 1 once, not at both ends."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:d12-C",
        "description": "Chose \\(60\\) minutes",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Added the \\(30\\)-minute ride to a full \\(30\\) minutes of working together; Binu has already done \\(\\frac{1}{3}\\) of the job by then, so only \\(20\\) minutes are left, and \\(30 + 20 = 50\\) minutes.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G7-PIVALUE:d12-D",
        "description": "Chose \\(20\\) minutes",
        "rootCause": "Wrong Value of Pi or Last Step Missing (Circle Area) — Stopped at the time they work together; Binu works alone for \\(30\\) minutes first, so the fence is done at \\(30 + 20 = 50\\) minutes.",
        "remediation": "Use the value of π the question gives, then finish the last step: cost = area × rate, litres = area ÷ cover."
      }
    ]
  },
  {
    "itemId": "d13",
    "order": 13,
    "cluster": "C1",
    "clusterName": "Speed, distance and time",
    "question": "Two trains start \\(340\\) km apart and run towards each other. The \\(60\\) km/h train leaves first; the \\(80\\) km/h train leaves \\(1\\) hour later. How far from the first train's station do they meet?",
    "options": [
      {
        "text": "\\(120\\) km",
        "correct": false,
        "feedback": "Chose \\(120\\) km. Gave the first train only the \\(2\\) hours after the other leaves; it also ran the first hour alone, so it goes \\(60 × 3 = 180\\) km.",
        "misconceptionId": "G7-INCOMPLETE:d13-A"
      },
      {
        "text": "\\(160\\) km",
        "correct": false,
        "feedback": "Chose \\(160\\) km. Found the distance from the second train's station, \\(80 × 2 = 160\\) km; the question asks from the first train's station, \\(340 − 160 = 180\\) km.",
        "misconceptionId": "G7-WRONGQ:d13-B"
      },
      {
        "text": "\\(180\\) km",
        "correct": true,
        "feedback": "Correct. In the first hour the \\(60\\) km/h train runs \\(60\\) km, leaving a gap of \\(340 − 60 = 280\\) km. Together the trains close \\(60 + 80 = 140\\) km/h, so they meet \\(280 ÷ 140 = 2\\) hours later. The first train has then run \\(3\\) hours, so it is \\(60 × 3 = 180\\) km from its station."
      },
      {
        "text": "\\(240\\) km",
        "correct": false,
        "feedback": "Chose \\(240\\) km. Gave the \\(80\\) km/h speed the whole \\(3\\) hours; the faster train runs only \\(2\\) hours, and the first train's distance is \\(60 × 3 = 180\\) km.",
        "misconceptionId": "G7-SPEEDDT:d13-D"
      }
    ],
    "backward": "No Stage 8 objective covers speed, distance and time; new here.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-INCOMPLETE:d13-A",
        "description": "Chose \\(120\\) km",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Gave the first train only the \\(2\\) hours after the other leaves; it also ran the first hour alone, so it goes \\(60 × 3 = 180\\) km.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G7-WRONGQ:d13-B",
        "description": "Chose \\(160\\) km",
        "rootCause": "Wrong Value Reported — Found the distance from the second train's station, \\(80 × 2 = 160\\) km; the question asks from the first train's station, \\(340 − 160 = 180\\) km.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G7-SPEEDDT:d13-D",
        "description": "Chose \\(240\\) km",
        "rootCause": "Speed, Distance and Time Relation Misused — Gave the \\(80\\) km/h speed the whole \\(3\\) hours; the faster train runs only \\(2\\) hours, and the first train's distance is \\(60 × 3 = 180\\) km.",
        "remediation": "Distance = speed × time, time = distance ÷ speed. Average speed = total distance ÷ total time, never the mean of the speeds. Towards each other, add the speeds; change minutes to hours first."
      }
    ]
  },
  {
    "itemId": "d14",
    "order": 14,
    "cluster": "C4",
    "clusterName": "Area scale factors, dissection and nets",
    "question": "A triangular flag has base \\(6\\) cm and height \\(4\\) cm. It is made with every length \\(3\\) times as long and pinned to a \\(20\\) cm by \\(15\\) cm board. What area of the board is left uncovered?",
    "options": [
      {
        "text": "\\(204\\) cm²",
        "correct": false,
        "feedback": "Chose \\(204\\) cm². Used \\(9 − 1 = 8\\) as the area factor \\((12 × 8 = 96)\\); lengths \\(3\\) times as long make the area \\(3 × 3 = 9\\) times as big, so the flag is \\(12 × 9 = 108\\) cm² and \\(300 − 108 = 192\\) cm².",
        "misconceptionId": "G7-WRONGOP:d14-A"
      },
      {
        "text": "\\(192\\) cm²",
        "correct": true,
        "feedback": "Correct. The flag at its old size has area \\(6 × 4 ÷ 2 = 12\\) cm². Lengths \\(3\\) times as long make the area \\(3 × 3 = 9\\) times as big, so the flag has area \\(12 × 9 = 108\\) cm². The board has area \\(20 × 15 = 300\\) cm², so \\(300 − 108 = 192\\) cm² is uncovered."
      },
      {
        "text": "\\(264\\) cm²",
        "correct": false,
        "feedback": "Chose \\(264\\) cm². Multiplied the flag's area by \\(3\\), the factor for lengths \\((12 × 3 = 36)\\); the area factor is \\(3 × 3 = 9\\), so the flag is \\(108\\) cm² and \\(300 − 108 = 192\\) cm².",
        "misconceptionId": "G7-FACTORS:d14-C"
      },
      {
        "text": "\\(84\\) cm²",
        "correct": false,
        "feedback": "Chose \\(84\\) cm². Did not halve for the triangle \\((6 × 4 × 9 = 216)\\); the flag is \\(12 × 9 = 108\\) cm², so \\(300 − 108 = 192\\) cm².",
        "misconceptionId": "G7-TRIHALF:d14-D"
      }
    ],
    "backward": "No Stage 8 objective covers area scale factors; new here.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-WRONGOP:d14-A",
        "description": "Chose \\(204\\) cm²",
        "rootCause": "Wrong Operation Substituted — Used \\(9 − 1 = 8\\) as the area factor \\((12 × 8 = 96)\\); lengths \\(3\\) times as long make the area \\(3 × 3 = 9\\) times as big, so the flag is \\(12 × 9 = 108\\) cm² and \\(300 − 108 = 192\\) cm².",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G7-FACTORS:d14-C",
        "description": "Chose \\(264\\) cm²",
        "rootCause": "Factor Left Off the List (or a Non-factor Added) — Multiplied the flag's area by \\(3\\), the factor for lengths \\((12 × 3 = 36)\\); the area factor is \\(3 × 3 = 9\\), so the flag is \\(108\\) cm² and \\(300 − 108 = 192\\) cm².",
        "remediation": "List factors in pairs (1 × 20, 2 × 10, 4 × 5); a factor divides exactly, with nothing left over."
      },
      {
        "misconceptionId": "G7-TRIHALF:d14-D",
        "description": "Chose \\(84\\) cm²",
        "rootCause": "Triangle Area Not Halved, or Halved Twice — Did not halve for the triangle \\((6 × 4 × 9 = 216)\\); the flag is \\(12 × 9 = 108\\) cm², so \\(300 − 108 = 192\\) cm².",
        "remediation": "A triangle is half of the rectangle with the same base and height: base × height ÷ 2, halving once."
      }
    ]
  },
  {
    "itemId": "d15",
    "order": 15,
    "cluster": "C2",
    "clusterName": "Work and combined rates",
    "question": "A tank is empty. The inlet runs alone for \\(2\\) hours. Then the drain opens too. How many more hours until the tank is full? Rates: inlet \\(9\\) hours, drain \\(12\\) hours",
    "options": [
      {
        "text": "\\(28\\) hours",
        "correct": true,
        "feedback": "Correct. In \\(2\\) hours the inlet fills \\(\\frac{2}{9}\\) of the tank, so \\(\\frac{7}{9}\\) is left. With the drain open the tank gains \\(\\frac{1}{9} − \\frac{1}{12} = \\frac{4}{36} − \\frac{3}{36} = \\frac{1}{36}\\) of its size an hour, so \\(\\frac{7}{9} ÷ \\frac{1}{36} = 28\\) hours."
      },
      {
        "text": "\\(36\\) hours",
        "correct": false,
        "feedback": "Chose \\(36\\) hours. Forgot the first \\(2\\) hours of the inlet alone and filled the whole tank at the net rate (\\(\\frac{1}{9} − \\frac{1}{12} = \\frac{1}{36}\\) of the tank an hour); \\(2\\) hours of the inlet alone fill \\(\\frac{2}{9}\\) of the tank, so only \\(\\frac{7}{9}\\) is left, and \\(\\frac{7}{9} ÷ \\frac{1}{36} = 28\\) hours.",
        "misconceptionId": "G7-INCOMPLETE:d15-B"
      },
      {
        "text": "\\(7\\) hours",
        "correct": false,
        "feedback": "Chose \\(7\\) hours. Ignored the drain once it opened (\\(\\frac{7}{9} ÷ \\frac{1}{9} = 7\\) hours); the drain empties \\(\\frac{1}{12}\\) of the tank an hour, so the tank gains only \\(\\frac{1}{36}\\) an hour and the \\(\\frac{7}{9}\\) left takes \\(28\\) hours.",
        "misconceptionId": "G7-INCOMPLETE:d15-C"
      },
      {
        "text": "\\(34\\) hours",
        "correct": false,
        "feedback": "Chose \\(34\\) hours. Took the \\(2\\) hours of head start away from the \\(36\\) hours a whole tank would take at the net rate \\((36 − 2 = 34)\\); the head start fills \\(\\frac{2}{9}\\) of the tank, so only \\(\\frac{7}{9}\\) is left, which takes \\(28\\) hours.",
        "misconceptionId": "G7-INCOMPLETE:d15-D"
      }
    ],
    "backward": "No Stage 8 objective covers work and combined rates; new here.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-INCOMPLETE:d15-B",
        "description": "Chose \\(36\\) hours",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Forgot the first \\(2\\) hours of the inlet alone and filled the whole tank at the net rate (\\(\\frac{1}{9} − \\frac{1}{12} = \\frac{1}{36}\\) of the tank an hour); \\(2\\) hours of the inlet alone fill \\(\\frac{2}{9}\\) of the tank, so only \\(\\frac{7}{9}\\) is left, and \\(\\frac{7}{9} ÷ \\frac{1}{36} = 28\\) hours.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:d15-C",
        "description": "Chose \\(7\\) hours",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Ignored the drain once it opened (\\(\\frac{7}{9} ÷ \\frac{1}{9} = 7\\) hours); the drain empties \\(\\frac{1}{12}\\) of the tank an hour, so the tank gains only \\(\\frac{1}{36}\\) an hour and the \\(\\frac{7}{9}\\) left takes \\(28\\) hours.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:d15-D",
        "description": "Chose \\(34\\) hours",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Took the \\(2\\) hours of head start away from the \\(36\\) hours a whole tank would take at the net rate \\((36 − 2 = 34)\\); the head start fills \\(\\frac{2}{9}\\) of the tank, so only \\(\\frac{7}{9}\\) is left, which takes \\(28\\) hours.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "d16",
    "order": 16,
    "cluster": "C5",
    "clusterName": "Number puzzles",
    "question": "A frog starts at \\(0\\) on a number line. It hops \\(5\\) forward, then \\(2\\) back, then \\(5\\) forward, then \\(2\\) back, and so on. After how many hops does it first land on \\(23\\)?",
    "options": [
      {
        "text": "\\(16\\) hops",
        "correct": false,
        "feedback": "Chose \\(16\\) hops. Used only the gain of \\(3\\) for each forward and back pair (\\(23 ÷ 3\\) rounds up to \\(8\\) pairs); the last forward hop reaches \\(23\\) without a hop back after it.",
        "misconceptionId": "G7-PAIRSUM:d16-A"
      },
      {
        "text": "\\(14\\) hops",
        "correct": false,
        "feedback": "Chose \\(14\\) hops. Counted the hop back that follows the landing; the frog first lands on \\(23\\) at hop \\(13\\), so that hop back is not needed.",
        "misconceptionId": "G7-WORKBACK:d16-B"
      },
      {
        "text": "\\(12\\) hops",
        "correct": false,
        "feedback": "Chose \\(12\\) hops. Stopped after \\(6\\) pairs of hops, when the frog is at \\(18\\); one more hop forward is needed to land on \\(23\\).",
        "misconceptionId": "G7-FENCEPOST:d16-C"
      },
      {
        "text": "\\(13\\) hops",
        "correct": true,
        "feedback": "Correct. After each forward and back pair the frog is \\(3\\) further on; after \\(6\\) pairs (\\(12\\) hops) it is at \\(18\\), and the next hop forward of \\(5\\) lands on \\(23\\), which is hop \\(13\\)."
      }
    ],
    "backward": "Chapter 13 listing cases, here to list the positions in order.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-PAIRSUM:d16-A",
        "description": "Chose \\(16\\) hops",
        "rootCause": "Pairing Sum Built Wrongly (Number of Pairs or Pair Total) — Used only the gain of \\(3\\) for each forward and back pair (\\(23 ÷ 3\\) rounds up to \\(8\\) pairs); the last forward hop reaches \\(23\\) without a hop back after it.",
        "remediation": "Pair the first with the last: each pair has the same total, and there are half as many pairs as numbers. Sum = pairs × pair total."
      },
      {
        "misconceptionId": "G7-WORKBACK:d16-B",
        "description": "Chose \\(14\\) hops",
        "rootCause": "Inverse Operation Not Used When Working Back — Counted the hop back that follows the landing; the frog first lands on \\(23\\) at hop \\(13\\), so that hop back is not needed.",
        "remediation": "To work back, start from the end and undo each change in reverse order with its inverse: an addition is undone by subtracting, a multiplication by dividing."
      },
      {
        "misconceptionId": "G7-FENCEPOST:d16-C",
        "description": "Chose \\(12\\) hops",
        "rootCause": "Fence-Post Miscount (Steps and Items) — Stopped after \\(6\\) pairs of hops, when the frog is at \\(18\\); one more hop forward is needed to land on \\(23\\).",
        "remediation": "There is one more item than gaps: count = (last − first) ÷ step + 1. Add 1 once, not at both ends."
      }
    ]
  },
  {
    "itemId": "d17",
    "order": 17,
    "cluster": "C3",
    "clusterName": "Circle area, sectors and rings",
    "question": "A square lawn has a round pond touching all four sides, as drawn. A round island of radius \\(2\\) m stands at the pond's centre. Use \\({\\pi} = 3.14\\). What area of the lawn is dry land, island included?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" width=\"260\" height=\"260\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 260 260\" role=\"img\" data-scale=\"18\" data-kind=\"circle\" data-shade=\"none\">\n<g transform=\"translate(0 0)\">\n<circle class=\"outer\" cx=\"130\" cy=\"130\" r=\"108\" fill=\"none\" stroke=\"#1d4ed8\" stroke-width=\"2\"/>\n<polygon class=\"square\" points=\"22,22 238,22 238,238 22,238\" fill=\"none\" stroke=\"#1d4ed8\" stroke-width=\"2\"/>\n<circle class=\"island\" cx=\"130\" cy=\"130\" r=\"36\" fill=\"#dcfce7\" stroke=\"#15803d\" stroke-width=\"2\"/>\n<text class=\"lab-island\" x=\"130\" y=\"148\" text-anchor=\"middle\" font-size=\"12\" fill=\"#15803d\">island</text>\n<circle class=\"centre\" cx=\"130\" cy=\"130\" r=\"2.5\" fill=\"#1f2937\"/>\n<line class=\"radius\" x1=\"130\" y1=\"130\" x2=\"231.49\" y2=\"93.06\" stroke=\"#1f2937\" stroke-width=\"1.5\" stroke-dasharray=\"4 3\"/>\n<text class=\"lab-r\" x=\"180.74\" y=\"107.53\" text-anchor=\"middle\" font-size=\"13\" fill=\"#1f2937\">6 m</text>\n</g></svg></div>",
    "options": [
      {
        "text": "\\(43.52\\) m²",
        "correct": true,
        "feedback": "Correct. The pond touches all four sides, so its radius is \\(6\\) m, its circle is \\(3.14 × 6 × 6 = 113.04\\) m² and the lawn is \\(12 × 12 = 144\\) m². The island is \\(3.14 × 2 × 2 = 12.56\\) m², so the water is \\(113.04 − 12.56 = 100.48\\) m² and the dry land is \\(144 − 100.48 = 43.52\\) m²."
      },
      {
        "text": "\\(30.96\\) m²",
        "correct": false,
        "feedback": "Chose \\(30.96\\) m². Forgot the island and took the whole pond as water \\((144 − 113.04 = 30.96)\\); the island is dry, \\(3.14 × 2 × 2 = 12.56\\) m², so the water is \\(113.04 − 12.56 = 100.48\\) and the dry land is \\(144 − 100.48 = 43.52\\) m².",
        "misconceptionId": "G7-RINGAREA:d17-B"
      },
      {
        "text": "\\(18.4\\) m²",
        "correct": false,
        "feedback": "Chose \\(18.4\\) m². Took the island away from the grass as well \\((144 − 113.04 − 12.56 = 18.4)\\); the island is dry land and stays in the answer, so the dry land is \\(144 − 100.48 = 43.52\\) m².",
        "misconceptionId": "G7-RINGAREA:d17-C"
      },
      {
        "text": "\\(131.44\\) m²",
        "correct": false,
        "feedback": "Chose \\(131.44\\) m². Did not square the radii (\\(3.14 × 6 = 18.84\\) and \\(3.14 × 2 = 6.28\\)), so the water came out as \\(12.56\\) m² and the dry land as \\(144 − 12.56 = 131.44\\); each area needs the radius times itself, and the dry land is \\(43.52\\) m².",
        "misconceptionId": "G7-WRONGOP:d17-D"
      }
    ],
    "backward": "No Stage 8 objective covers circle area; new here.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-RINGAREA:d17-B",
        "description": "Chose \\(30.96\\) m²",
        "rootCause": "Ring or Cut-Out Area Found Wrongly (Circle Area) — Forgot the island and took the whole pond as water \\((144 − 113.04 = 30.96)\\); the island is dry, \\(3.14 × 2 × 2 = 12.56\\) m², so the water is \\(113.04 − 12.56 = 100.48\\) and the dry land is \\(144 − 100.48 = 43.52\\) m².",
        "remediation": "A ring is the big circle's area minus the small circle's area: π(R × R − r × r), never π × (R − r) squared. Take away every part that is not covered."
      },
      {
        "misconceptionId": "G7-RINGAREA:d17-C",
        "description": "Chose \\(18.4\\) m²",
        "rootCause": "Ring or Cut-Out Area Found Wrongly (Circle Area) — Took the island away from the grass as well \\((144 − 113.04 − 12.56 = 18.4)\\); the island is dry land and stays in the answer, so the dry land is \\(144 − 100.48 = 43.52\\) m².",
        "remediation": "A ring is the big circle's area minus the small circle's area: π(R × R − r × r), never π × (R − r) squared. Take away every part that is not covered."
      },
      {
        "misconceptionId": "G7-WRONGOP:d17-D",
        "description": "Chose \\(131.44\\) m²",
        "rootCause": "Wrong Operation Substituted — Did not square the radii (\\(3.14 × 6 = 18.84\\) and \\(3.14 × 2 = 6.28\\)), so the water came out as \\(12.56\\) m² and the dry land as \\(144 − 12.56 = 131.44\\); each area needs the radius times itself, and the dry land is \\(43.52\\) m².",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "d18",
    "order": 18,
    "cluster": "C6",
    "clusterName": "Synthesis: rates and measure joined",
    "question": "The shaded ring is a path (lengths are in metres). Asha paints \\(2\\) m² an hour and Binu paints \\(4\\) m² an hour. Use \\({\\pi} = \\frac{22}{7}\\). How many hours do they take together?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" width=\"260\" height=\"260\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 260 260\" role=\"img\" data-scale=\"10.8\" data-kind=\"circle\" data-shade=\"ring\">\n<g transform=\"translate(0 0)\">\n<path class=\"shade\" fill-rule=\"evenodd\" fill=\"#bfdbfe\" d=\"M 22 130 A 108 108 0 1 0 238 130 A 108 108 0 1 0 22 130 Z M 86.8 130 A 43.2 43.2 0 1 0 173.2 130 A 43.2 43.2 0 1 0 86.8 130 Z\"/>\n<circle class=\"outer\" cx=\"130\" cy=\"130\" r=\"108\" fill=\"none\" stroke=\"#1d4ed8\" stroke-width=\"2\"/>\n<circle class=\"inner\" cx=\"130\" cy=\"130\" r=\"43.2\" fill=\"none\" stroke=\"#1d4ed8\" stroke-width=\"2\"/>\n<circle class=\"centre\" cx=\"130\" cy=\"130\" r=\"2.5\" fill=\"#1f2937\"/>\n<line class=\"radius\" x1=\"130\" y1=\"130\" x2=\"231.49\" y2=\"93.06\" stroke=\"#1f2937\" stroke-width=\"1.5\" stroke-dasharray=\"4 3\"/>\n<text class=\"lab-r\" x=\"180.74\" y=\"107.53\" text-anchor=\"middle\" font-size=\"13\" fill=\"#1f2937\">10 m</text>\n<line class=\"radius\" x1=\"130\" y1=\"130\" x2=\"89.41\" y2=\"144.78\" stroke=\"#1f2937\" stroke-width=\"1.5\" stroke-dasharray=\"4 3\"/>\n<text class=\"lab-r_in\" x=\"109.7\" y=\"133.39\" text-anchor=\"middle\" font-size=\"13\" fill=\"#1f2937\">4 m</text>\n</g></svg></div>",
    "options": [
      {
        "text": "\\(42\\) hours",
        "correct": false,
        "feedback": "Chose \\(42\\) hours. Used \\(3\\) for \\({\\pi}\\) (\\(84 × 3 = 252\\) m², then \\(252 ÷ 6\\)); the stem says \\({\\pi} = \\frac{22}{7}\\), so the area is \\(264\\) m² and the time is \\(264 ÷ 6 = 44\\) hours.",
        "misconceptionId": "G7-PIVALUE:d18-A"
      },
      {
        "text": "\\(176\\) hours",
        "correct": false,
        "feedback": "Chose \\(176\\) hours. Used the diameters \\(20\\) m and \\(8\\) m as the radii; the radii are \\(10\\) m and \\(4\\) m, so the area is \\(264\\) m² and the time is \\(264 ÷ 6 = 44\\) hours.",
        "misconceptionId": "G7-TIME:d18-B"
      },
      {
        "text": "\\(66\\) hours",
        "correct": false,
        "feedback": "Chose \\(66\\) hours. Used only Binu's rate \\((264 ÷ 4)\\); both paint at once, so their rates add to \\(6\\) m² an hour and the time is \\(264 ÷ 6 = 44\\) hours.",
        "misconceptionId": "G7-INCOMPLETE:d18-C"
      },
      {
        "text": "\\(44\\) hours",
        "correct": true,
        "feedback": "Correct. The ring area is \\((10 × 10 − 4 × 4) × \\frac{22}{7} = 84 × \\frac{22}{7} = 264\\) m². Together they paint \\(2 + 4 = 6\\) m² an hour, so \\(264 ÷ 6 = 44\\) hours."
      }
    ],
    "backward": "No Stage 8 objective covers rates and measure joined; new here.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-PIVALUE:d18-A",
        "description": "Chose \\(42\\) hours",
        "rootCause": "Wrong Value of Pi or Last Step Missing (Circle Area) — Used \\(3\\) for \\({\\pi}\\) (\\(84 × 3 = 252\\) m², then \\(252 ÷ 6\\)); the stem says \\({\\pi} = \\frac{22}{7}\\), so the area is \\(264\\) m² and the time is \\(264 ÷ 6 = 44\\) hours.",
        "remediation": "Use the value of π the question gives, then finish the last step: cost = area × rate, litres = area ÷ cover."
      },
      {
        "misconceptionId": "G7-TIME:d18-B",
        "description": "Chose \\(176\\) hours",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — Used the diameters \\(20\\) m and \\(8\\) m as the radii; the radii are \\(10\\) m and \\(4\\) m, so the area is \\(264\\) m² and the time is \\(264 ÷ 6 = 44\\) hours.",
        "remediation": "An hour has 60 minutes, not 100; for time zones add or subtract the difference and say which clock the answer uses."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:d18-C",
        "description": "Chose \\(66\\) hours",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Used only Binu's rate \\((264 ÷ 4)\\); both paint at once, so their rates add to \\(6\\) m² an hour and the time is \\(264 ÷ 6 = 44\\) hours.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "d19",
    "order": 19,
    "cluster": "C1",
    "clusterName": "Speed, distance and time",
    "question": "Ravi rides as shown and finds his average speed. Which line is the first mistake: the first line that is wrong, whether or not later lines follow from it? Legs: \\(30\\) minutes at \\(12\\) km/h, \\(24\\) km at \\(24\\) km/h Step 1: \\(12 × 0.5 = 6\\) km Step 2: \\(24 ÷ 24 = 1\\) hour Step 3: \\(30 ÷ 1.5 = 20\\) km/h",
    "options": [
      {
        "text": "Step 1: \\(12 × 0.5 = 6\\) km",
        "correct": false,
        "feedback": "Chose Step 1: \\(12 × 0.5 = 6\\) km. Thought \\(30\\) minutes should be written as \\(30\\) in the product; the speed is per hour, so \\(30\\) minutes is \\(0.5\\) hours and \\(12 × 0.5 = 6\\) km is right.",
        "misconceptionId": "G7-SPEEDDT:d19-A"
      },
      {
        "text": "No step is wrong: \\(30 ÷ 1.5 = 20\\) km/h",
        "correct": true,
        "feedback": "Correct. \\(30\\) minutes is \\(0.5\\) hours, so the first leg is \\(12 × 0.5 = 6\\) km. The second leg takes \\(24 ÷ 24 = 1\\) hour. The whole \\(6 + 24 = 30\\) km takes \\(0.5 + 1 = 1.5\\) hours, so \\(30 ÷ 1.5 = 20\\) km/h, and every line is right."
      },
      {
        "text": "Step 3: \\(30 ÷ 1.5 = 20\\) km/h",
        "correct": false,
        "feedback": "Chose Step 3: \\(30 ÷ 1.5 = 20\\) km/h. Thought the average should be the mean of the speeds, \\((12 + 24) ÷ 2 = 18\\); the whole distance is \\(6 + 24 = 30\\) km and the whole time is \\(0.5 + 1 = 1.5\\) hours, so \\(30 ÷ 1.5 = 20\\) km/h is right.",
        "misconceptionId": "G7-SPEEDDT:d19-C"
      },
      {
        "text": "Step 2: \\(24 ÷ 24 = 1\\) hour",
        "correct": false,
        "feedback": "Chose Step 2: \\(24 ÷ 24 = 1\\) hour. Thought the \\(24\\) km should be divided by the \\(12\\) km/h of the first leg; the second leg runs at \\(24\\) km/h, so \\(24 ÷ 24 = 1\\) hour is right.",
        "misconceptionId": "G7-TIME:d19-D"
      }
    ],
    "backward": "No Stage 8 objective covers speed, distance and time; new here.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-SPEEDDT:d19-A",
        "description": "Chose Step 1: \\(12 × 0.5 = 6\\) km",
        "rootCause": "Speed, Distance and Time Relation Misused — Thought \\(30\\) minutes should be written as \\(30\\) in the product; the speed is per hour, so \\(30\\) minutes is \\(0.5\\) hours and \\(12 × 0.5 = 6\\) km is right.",
        "remediation": "Distance = speed × time, time = distance ÷ speed. Average speed = total distance ÷ total time, never the mean of the speeds. Towards each other, add the speeds; change minutes to hours first."
      },
      {
        "misconceptionId": "G7-SPEEDDT:d19-C",
        "description": "Chose Step 3: \\(30 ÷ 1.5 = 20\\) km/h",
        "rootCause": "Speed, Distance and Time Relation Misused — Thought the average should be the mean of the speeds, \\((12 + 24) ÷ 2 = 18\\); the whole distance is \\(6 + 24 = 30\\) km and the whole time is \\(0.5 + 1 = 1.5\\) hours, so \\(30 ÷ 1.5 = 20\\) km/h is right.",
        "remediation": "Distance = speed × time, time = distance ÷ speed. Average speed = total distance ÷ total time, never the mean of the speeds. Towards each other, add the speeds; change minutes to hours first."
      },
      {
        "misconceptionId": "G7-TIME:d19-D",
        "description": "Chose Step 2: \\(24 ÷ 24 = 1\\) hour",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — Thought the \\(24\\) km should be divided by the \\(12\\) km/h of the first leg; the second leg runs at \\(24\\) km/h, so \\(24 ÷ 24 = 1\\) hour is right.",
        "remediation": "An hour has 60 minutes, not 100; for time zones add or subtract the difference and say which clock the answer uses."
      }
    ]
  },
  {
    "itemId": "d20",
    "order": 20,
    "cluster": "C4",
    "clusterName": "Area scale factors, dissection and nets",
    "question": "A square card is made \\(\\frac{3}{2}\\) times as long in every length, giving a poster of area \\(225\\) cm². The card was cut from a \\(12\\) cm by \\(10\\) cm sheet. What area of the sheet is left?",
    "options": [
      {
        "text": "\\(45\\) cm²",
        "correct": false,
        "feedback": "Chose \\(45\\) cm². Divided the poster area by \\(3\\) \\((225 ÷ 3 = 75)\\) to get the card; lengths \\(\\frac{3}{2}\\) times as long make the area \\(\\frac{3}{2} × \\frac{3}{2} = \\frac{9}{4}\\) times as big, so the card is \\(225 ÷ 9 × 4 = 100\\) cm², and \\(120 − 100 = 20\\) cm².",
        "misconceptionId": "G7-WRONGOP:d20-A"
      },
      {
        "text": "\\(24\\) cm²",
        "correct": false,
        "feedback": "Chose \\(24\\) cm². Took the strip left beside a \\(10\\) cm card as \\(2\\) cm wide along the \\(12\\) cm side \\((2 × 12)\\); the card has area \\(100\\) cm² and the sheet \\(120\\) cm², so \\(120 − 100 = 20\\) cm².",
        "misconceptionId": "G7-OTHER:d20-B"
      },
      {
        "text": "\\(20\\) cm²",
        "correct": true,
        "feedback": "Correct. Lengths \\(\\frac{3}{2}\\) times as long make the area \\(\\frac{3}{2} × \\frac{3}{2} = \\frac{9}{4}\\) times as big, so the card has area \\(225 ÷ 9 × 4 = 100\\) cm². The sheet has area \\(12 × 10 = 120\\) cm², so \\(120 − 100 = 20\\) cm² is left."
      },
      {
        "text": "\\(100\\) cm²",
        "correct": false,
        "feedback": "Chose \\(100\\) cm². Found the area of the card and stopped; the question asks for the sheet that is left, so \\(120 − 100 = 20\\) cm².",
        "misconceptionId": "G7-WRONGQ:d20-D"
      }
    ],
    "backward": "Chapter 5 ratio and scale: every length is multiplied by the same number.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-WRONGOP:d20-A",
        "description": "Chose \\(45\\) cm²",
        "rootCause": "Wrong Operation Substituted — Divided the poster area by \\(3\\) \\((225 ÷ 3 = 75)\\) to get the card; lengths \\(\\frac{3}{2}\\) times as long make the area \\(\\frac{3}{2} × \\frac{3}{2} = \\frac{9}{4}\\) times as big, so the card is \\(225 ÷ 9 × 4 = 100\\) cm², and \\(120 − 100 = 20\\) cm².",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G7-OTHER:d20-B",
        "description": "Chose \\(24\\) cm²",
        "rootCause": "Not Yet Grouped (Grade 7) — Took the strip left beside a \\(10\\) cm card as \\(2\\) cm wide along the \\(12\\) cm side \\((2 × 12)\\); the card has area \\(100\\) cm² and the sheet \\(120\\) cm², so \\(120 − 100 = 20\\) cm².",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G7-WRONGQ:d20-D",
        "description": "Chose \\(100\\) cm²",
        "rootCause": "Wrong Value Reported — Found the area of the card and stopped; the question asks for the sheet that is left, so \\(120 − 100 = 20\\) cm².",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      }
    ]
  },
  {
    "itemId": "d21",
    "order": 21,
    "cluster": "C2",
    "clusterName": "Work and combined rates",
    "question": "Pump A fills a tank alone in \\(4\\) hours and pump B alone in \\(12\\) hours. Which statement about the two pumps working together is correct?",
    "options": [
      {
        "text": "Together they take \\(8\\) hours, and pump A does \\(3\\) times as much of the job as pump B",
        "correct": false,
        "feedback": "Chose Together they take \\(8\\) hours, and pump A does \\(3\\) times as much of the job as pump B. The mean of \\(4\\) and \\(12\\) hours is not the time together: in one hour they fill \\(\\frac{1}{4} + \\frac{1}{12} = \\frac{1}{3}\\) of the tank, so they take \\(3\\) hours (pump A does \\(3\\) times as much as pump B, which is right).",
        "misconceptionId": "G7-WRONGOP:d21-A"
      },
      {
        "text": "Together they take \\(3\\) hours, and pump A does \\(3\\) times as much of the job as pump B",
        "correct": true,
        "feedback": "Correct. In one hour pump A fills \\(\\frac{1}{4}\\) of the tank and pump B fills \\(\\frac{1}{12}\\), so together they fill \\(\\frac{1}{3}\\) of it and take \\(3\\) hours; pump A's share is \\(\\frac{1}{4}\\) against \\(\\frac{1}{12}\\), which is \\(3\\) times as much."
      },
      {
        "text": "Together they take \\(3\\) hours, and pump B does \\(3\\) times as much of the job as pump A",
        "correct": false,
        "feedback": "Chose Together they take \\(3\\) hours, and pump B does \\(3\\) times as much of the job as pump A. The time together is \\(3\\) hours, but the quicker pump does more: pump A fills \\(\\frac{1}{4}\\) of the tank an hour and pump B only \\(\\frac{1}{12}\\), so pump A does \\(3\\) times as much as pump B.",
        "misconceptionId": "G7-INCOMPLETE:d21-C"
      },
      {
        "text": "Together they take \\(3\\) hours, and each pump does the same amount of the job",
        "correct": false,
        "feedback": "Chose Together they take \\(3\\) hours, and each pump does the same amount of the job. The time together is \\(3\\) hours, but the pumps do not share the job equally: pump A fills \\(\\frac{1}{4}\\) of the tank an hour and pump B only \\(\\frac{1}{12}\\), so pump A does \\(3\\) times as much.",
        "misconceptionId": "G7-INCOMPLETE:d21-D"
      }
    ],
    "backward": "No Stage 8 objective covers work and combined rates; new here.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-WRONGOP:d21-A",
        "description": "Chose Together they take \\(8\\) hours, and pump A does \\(3\\) times as much of the job as pump B",
        "rootCause": "Wrong Operation Substituted — The mean of \\(4\\) and \\(12\\) hours is not the time together: in one hour they fill \\(\\frac{1}{4} + \\frac{1}{12} = \\frac{1}{3}\\) of the tank, so they take \\(3\\) hours (pump A does \\(3\\) times as much as pump B, which is right).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:d21-C",
        "description": "Chose Together they take \\(3\\) hours, and pump B does \\(3\\) times as much of the job as pump A",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — The time together is \\(3\\) hours, but the quicker pump does more: pump A fills \\(\\frac{1}{4}\\) of the tank an hour and pump B only \\(\\frac{1}{12}\\), so pump A does \\(3\\) times as much as pump B.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:d21-D",
        "description": "Chose Together they take \\(3\\) hours, and each pump does the same amount of the job",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — The time together is \\(3\\) hours, but the pumps do not share the job equally: pump A fills \\(\\frac{1}{4}\\) of the tank an hour and pump B only \\(\\frac{1}{12}\\), so pump A does \\(3\\) times as much.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "d22",
    "order": 22,
    "cluster": "C5",
    "clusterName": "Number puzzles",
    "question": "In base \\(5\\) Kavya writes a number as \\(134\\). She adds seventeen to the number. What does she now write in base \\(5\\)?",
    "options": [
      {
        "text": "base-\\(5\\) numeral \\(221\\)",
        "correct": true,
        "feedback": "Correct. \\(134\\) in base \\(5\\) is \\(1 × 25 + 3 × 5 + 4 = 44\\); adding \\(17\\) gives \\(61\\), and \\(61 = 2 × 25 + 2 × 5 + 1\\), so she writes \\(221\\)."
      },
      {
        "text": "base-\\(5\\) numeral \\(1101\\)",
        "correct": false,
        "feedback": "Chose base-\\(5\\) numeral \\(1101\\). Added \\(17\\) to \\(134\\) as if \\(134\\) were an ordinary number \\((151)\\) and then wrote that in base \\(5\\); \\(134\\) in base \\(5\\) is \\(1 × 25 + 3 × 5 + 4 = 44\\) first.",
        "misconceptionId": "G7-OTHER:d22-B"
      },
      {
        "text": "base-\\(5\\) numeral \\(122\\)",
        "correct": false,
        "feedback": "Chose base-\\(5\\) numeral \\(122\\). Wrote the remainders of \\(61\\) in the order they were found (\\(1\\), \\(2\\), \\(2\\)); they are written in the opposite order, which gives \\(221\\).",
        "misconceptionId": "G7-WRONGOP:d22-C"
      },
      {
        "text": "base-\\(5\\) numeral \\(1013\\)",
        "correct": false,
        "feedback": "Chose base-\\(5\\) numeral \\(1013\\). Gave the places of \\(134\\) the worths \\(1\\), \\(5\\), \\(25\\) from left to right; the leftmost digit has the largest worth, \\(25\\), so \\(134\\) is \\(44\\).",
        "misconceptionId": "G7-PLACEVALUE:d22-D"
      }
    ],
    "backward": "Chapter 5 patterns, here to follow place values that grow by the same factor.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-OTHER:d22-B",
        "description": "Chose base-\\(5\\) numeral \\(1101\\)",
        "rootCause": "Not Yet Grouped (Grade 7) — Added \\(17\\) to \\(134\\) as if \\(134\\) were an ordinary number \\((151)\\) and then wrote that in base \\(5\\); \\(134\\) in base \\(5\\) is \\(1 × 25 + 3 × 5 + 4 = 44\\) first.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G7-WRONGOP:d22-C",
        "description": "Chose base-\\(5\\) numeral \\(122\\)",
        "rootCause": "Wrong Operation Substituted — Wrote the remainders of \\(61\\) in the order they were found (\\(1\\), \\(2\\), \\(2\\)); they are written in the opposite order, which gives \\(221\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G7-PLACEVALUE:d22-D",
        "description": "Chose base-\\(5\\) numeral \\(1013\\)",
        "rootCause": "Place Value Confused (Digit Value) — Gave the places of \\(134\\) the worths \\(1\\), \\(5\\), \\(25\\) from left to right; the leftmost digit has the largest worth, \\(25\\), so \\(134\\) is \\(44\\).",
        "remediation": "Name each digit's place (ones, tens, hundreds, thousands, lakhs); its value is the digit times that place, with a 0 in any empty place."
      }
    ]
  },
  {
    "itemId": "d23",
    "order": 23,
    "cluster": "C3",
    "clusterName": "Circle area, sectors and rings",
    "question": "A pupil finds what fraction of a lawn is grass, when the lawn has a round pond at its centre. Which line is the first mistake? The first mistake is the first line that is wrong, whether or not later lines follow from it. Step 1: lawn, radius \\(10\\) m, area \\(10 × 10 = 100{\\pi}\\) Step 2: pond, radius \\(5\\) m, area \\(5 × 5 = 25{\\pi}\\) Step 3: grass fraction \\((100{\\pi} − 25{\\pi}) ÷ 100{\\pi} = 0.75\\)",
    "options": [
      {
        "text": "Step 1: lawn, radius \\(10\\) m, area \\(10 × 10 = 100{\\pi}\\)",
        "correct": false,
        "feedback": "Chose Step 1: lawn, radius \\(10\\) m, area \\(10 × 10 = 100{\\pi}\\). Doubted squaring the radius; the lawn's radius is \\(10\\) m, so its area is \\(10 × 10 = 100{\\pi}\\), which is right.",
        "misconceptionId": "G7-STEP:d23-A"
      },
      {
        "text": "Step 2: pond, radius \\(5\\) m, area \\(5 × 5 = 25{\\pi}\\)",
        "correct": false,
        "feedback": "Chose Step 2: pond, radius \\(5\\) m, area \\(5 × 5 = 25{\\pi}\\). Doubted the pond's area; its radius is \\(5\\) m, so \\(5 × 5 = 25{\\pi}\\) is right.",
        "misconceptionId": "G7-STEP:d23-B"
      },
      {
        "text": "No step is wrong: \\(75{\\pi} ÷ 100{\\pi} = 0.75\\)",
        "correct": true,
        "feedback": "Correct. Step 1 gives the lawn \\(100{\\pi}\\), Step 2 gives the pond \\(25{\\pi}\\), and Step 3 takes the pond from the lawn and divides by the lawn, \\(75{\\pi} ÷ 100{\\pi} = 0.75\\). Every step is right."
      },
      {
        "text": "Step 3: grass fraction \\((100{\\pi} − 25{\\pi}) ÷ 100{\\pi} = 0.75\\)",
        "correct": false,
        "feedback": "Chose Step 3: grass fraction \\((100{\\pi} − 25{\\pi}) ÷ 100{\\pi} = 0.75\\). Doubted taking the pond away; the grass is the lawn less the pond, \\(75{\\pi}\\), and \\(75 ÷ 100 = 0.75\\), so the line is right.",
        "misconceptionId": "G7-STEP:d23-D"
      }
    ],
    "backward": "No Stage 8 objective covers circle area; new here.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-STEP:d23-A",
        "description": "Chose Step 1: lawn, radius \\(10\\) m, area \\(10 × 10 = 100{\\pi}\\)",
        "rootCause": "Error Location Misidentified — Doubted squaring the radius; the lawn's radius is \\(10\\) m, so its area is \\(10 × 10 = 100{\\pi}\\), which is right.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G7-STEP:d23-B",
        "description": "Chose Step 2: pond, radius \\(5\\) m, area \\(5 × 5 = 25{\\pi}\\)",
        "rootCause": "Error Location Misidentified — Doubted the pond's area; its radius is \\(5\\) m, so \\(5 × 5 = 25{\\pi}\\) is right.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G7-STEP:d23-D",
        "description": "Chose Step 3: grass fraction \\((100{\\pi} − 25{\\pi}) ÷ 100{\\pi} = 0.75\\)",
        "rootCause": "Error Location Misidentified — Doubted taking the pond away; the grass is the lawn less the pond, \\(75{\\pi}\\), and \\(75 ÷ 100 = 0.75\\), so the line is right.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      }
    ]
  },
  {
    "itemId": "d24",
    "order": 24,
    "cluster": "C6",
    "clusterName": "Synthesis: rates and measure joined",
    "question": "A square wall of side \\(3\\) m is painted at \\(4\\) rupees for each m². A second square wall of side \\(6\\) m is painted at the same rate. Which statement is correct?",
    "options": [
      {
        "text": "The new wall costs \\(72\\) rupees, which is \\(36\\) rupees more",
        "correct": false,
        "feedback": "Chose The new wall costs \\(72\\) rupees, which is \\(36\\) rupees more. Doubled the cost because the side doubled; the area grows by \\(2 × 2 = 4\\), so the cost is \\(4 × 36 = 144\\) rupees, which is \\(108\\) rupees more.",
        "misconceptionId": "G7-UNITS:d24-A"
      },
      {
        "text": "The new wall costs \\(180\\) rupees, which is \\(144\\) rupees more",
        "correct": false,
        "feedback": "Chose The new wall costs \\(180\\) rupees, which is \\(144\\) rupees more. Took the cost of the new wall as the extra cost and added it to the old one; the new wall costs \\(144\\) rupees in all, which is \\(144 − 36 = 108\\) rupees more.",
        "misconceptionId": "G7-FACECOUNT:d24-B"
      },
      {
        "text": "The new wall costs \\(63\\) rupees, which is \\(27\\) rupees more",
        "correct": false,
        "feedback": "Chose The new wall costs \\(63\\) rupees, which is \\(27\\) rupees more. Used the extra area (\\(36 − 9 = 27\\) m²) as the extra cost; each m² costs \\(4\\) rupees, so the extra cost is \\(27 × 4 = 108\\) rupees and the total is \\(144\\) rupees.",
        "misconceptionId": "G7-PIVALUE:d24-C"
      },
      {
        "text": "The new wall costs \\(144\\) rupees, which is \\(108\\) rupees more",
        "correct": true,
        "feedback": "Correct. The first wall is \\(3 × 3 = 9\\) m², costing \\(9 × 4 = 36\\) rupees. The second wall is \\(6 × 6 = 36\\) m², costing \\(36 × 4 = 144\\) rupees, which is \\(144 − 36 = 108\\) rupees more."
      }
    ],
    "backward": "No Stage 8 objective covers rates and measure joined; new here.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-UNITS:d24-A",
        "description": "Chose The new wall costs \\(72\\) rupees, which is \\(36\\) rupees more",
        "rootCause": "Unit Conversion Error — Doubled the cost because the side doubled; the area grows by \\(2 × 2 = 4\\), so the cost is \\(4 × 36 = 144\\) rupees, which is \\(108\\) rupees more.",
        "remediation": "Convert everything to one unit first (1 litre = 1000 ml, 1 m = 100 cm) and write the unit next to every number."
      },
      {
        "misconceptionId": "G7-FACECOUNT:d24-B",
        "description": "Chose The new wall costs \\(180\\) rupees, which is \\(144\\) rupees more",
        "rootCause": "Faces of a Cuboid Miscounted (Surface Area) — Took the cost of the new wall as the extra cost and added it to the old one; the new wall costs \\(144\\) rupees in all, which is \\(144 − 36 = 108\\) rupees more.",
        "remediation": "A cuboid has 6 faces in 3 equal pairs; a closed cube has 6 equal faces. List every pair before adding, and leave out only faces that are hidden or missing."
      },
      {
        "misconceptionId": "G7-PIVALUE:d24-C",
        "description": "Chose The new wall costs \\(63\\) rupees, which is \\(27\\) rupees more",
        "rootCause": "Wrong Value of Pi or Last Step Missing (Circle Area) — Used the extra area (\\(36 − 9 = 27\\) m²) as the extra cost; each m² costs \\(4\\) rupees, so the extra cost is \\(27 × 4 = 108\\) rupees and the total is \\(144\\) rupees.",
        "remediation": "Use the value of π the question gives, then finish the last step: cost = area × rate, litres = area ÷ cover."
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
    "question": "Meena travels as shown and finds her average speed. Which line is the first mistake: the first line that is wrong, whether or not later lines follow from it? Legs: \\(2\\) hours at \\(18\\) km/h, \\(48\\) km at \\(12\\) km/h Step 1: \\(18 × 2 = 36\\) km Step 2: \\(48 ÷ 12 = 4\\) hours Step 3: \\(84 ÷ 4 = 21\\) km/h",
    "options": [
      {
        "text": "Step 2: \\(48 ÷ 12 = 4\\) hours",
        "correct": false,
        "feedback": "Chose Step 2: \\(48 ÷ 12 = 4\\) hours. Thought the \\(48\\) km should be divided by the \\(18\\) km/h of the first leg; the second leg runs at \\(12\\) km/h, so \\(48 ÷ 12 = 4\\) hours is right.",
        "misconceptionId": "G7-TIME:r1-A"
      },
      {
        "text": "Step 1: \\(18 × 2 = 36\\) km",
        "correct": false,
        "feedback": "Chose Step 1: \\(18 × 2 = 36\\) km. Thought the distance should be \\(18 ÷ 2 = 9\\) km; the distance is the speed times the time, so \\(18 × 2 = 36\\) km is right.",
        "misconceptionId": "G7-SPEEDDT:r1-B"
      },
      {
        "text": "No step is wrong: \\(84 ÷ 4 = 21\\) km/h",
        "correct": false,
        "feedback": "Chose No step is wrong: \\(84 ÷ 4 = 21\\) km/h. Checked that \\(84 ÷ 4 = 21\\) and trusted the lines above it; the \\(4\\) hours are the second leg only, and the whole time is \\(2 + 4 = 6\\) hours, so the speed is \\(14\\) km/h.",
        "misconceptionId": "G7-SPEEDDT:r1-C"
      },
      {
        "text": "Step 3: \\(84 ÷ 4 = 21\\) km/h",
        "correct": true,
        "feedback": "Correct. The first leg is \\(18 × 2 = 36\\) km and the second leg takes \\(48 ÷ 12 = 4\\) hours, so the whole distance is \\(36 + 48 = 84\\) km. The whole time is \\(2 + 4 = 6\\) hours, not \\(4\\) hours, so the average speed is \\(84 ÷ 6 = 14\\) km/h and Step 3 is the first wrong line."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for checking an average speed working line by line.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-TIME:r1-A",
        "description": "Chose Step 2: \\(48 ÷ 12 = 4\\) hours",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — Thought the \\(48\\) km should be divided by the \\(18\\) km/h of the first leg; the second leg runs at \\(12\\) km/h, so \\(48 ÷ 12 = 4\\) hours is right.",
        "remediation": "An hour has 60 minutes, not 100; for time zones add or subtract the difference and say which clock the answer uses."
      },
      {
        "misconceptionId": "G7-SPEEDDT:r1-B",
        "description": "Chose Step 1: \\(18 × 2 = 36\\) km",
        "rootCause": "Speed, Distance and Time Relation Misused — Thought the distance should be \\(18 ÷ 2 = 9\\) km; the distance is the speed times the time, so \\(18 × 2 = 36\\) km is right.",
        "remediation": "Distance = speed × time, time = distance ÷ speed. Average speed = total distance ÷ total time, never the mean of the speeds. Towards each other, add the speeds; change minutes to hours first."
      },
      {
        "misconceptionId": "G7-SPEEDDT:r1-C",
        "description": "Chose No step is wrong: \\(84 ÷ 4 = 21\\) km/h",
        "rootCause": "Speed, Distance and Time Relation Misused — Checked that \\(84 ÷ 4 = 21\\) and trusted the lines above it; the \\(4\\) hours are the second leg only, and the whole time is \\(2 + 4 = 6\\) hours, so the speed is \\(14\\) km/h.",
        "remediation": "Distance = speed × time, time = distance ÷ speed. Average speed = total distance ÷ total time, never the mean of the speeds. Towards each other, add the speeds; change minutes to hours first."
      }
    ]
  },
  {
    "itemId": "r2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Area scale factors, dissection and nets",
    "question": "A shopkeeper prints a photo with every length \\(3\\) times as long, and the print has area \\(180\\) cm². The photo was trimmed from a \\(9\\) cm by \\(8\\) cm paper. How much paper is trimmed away?",
    "options": [
      {
        "text": "\\(12\\) cm²",
        "correct": false,
        "feedback": "Chose \\(12\\) cm². Divided the print area by \\(3\\) \\((180 ÷ 3 = 60)\\) to get the photo; the area grows \\(3 × 3 = 9\\) times, so the photo is \\(180 ÷ 9 = 20\\) cm², and \\(72 − 20 = 52\\) cm².",
        "misconceptionId": "G7-WRONGOP:r2-A"
      },
      {
        "text": "\\(52\\) cm²",
        "correct": true,
        "feedback": "Correct. Lengths \\(3\\) times as long make the area \\(3 × 3 = 9\\) times as big, so the photo has area \\(180 ÷ 9 = 20\\) cm². The paper has area \\(9 × 8 = 72\\) cm², so \\(72 − 20 = 52\\) cm² is trimmed away."
      },
      {
        "text": "\\(42\\) cm²",
        "correct": false,
        "feedback": "Chose \\(42\\) cm². Divided the print area by \\(6\\), adding the length factor to itself \\((3 + 3)\\); the area factor is \\(3 × 3 = 9\\), so the photo is \\(20\\) cm² and \\(72 − 20 = 52\\) cm².",
        "misconceptionId": "G7-FACTORS:r2-C"
      },
      {
        "text": "\\(72\\) cm²",
        "correct": false,
        "feedback": "Chose \\(72\\) cm². Gave the area of the whole paper; what is trimmed away is the paper take away the photo, \\(72 − 20 = 52\\) cm².",
        "misconceptionId": "G7-OTHER:r2-D"
      }
    ],
    "backward": "Earlier in this chapter the area of the original was found by working back from an enlarged area, and then taken from a sheet.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-WRONGOP:r2-A",
        "description": "Chose \\(12\\) cm²",
        "rootCause": "Wrong Operation Substituted — Divided the print area by \\(3\\) \\((180 ÷ 3 = 60)\\) to get the photo; the area grows \\(3 × 3 = 9\\) times, so the photo is \\(180 ÷ 9 = 20\\) cm², and \\(72 − 20 = 52\\) cm².",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G7-FACTORS:r2-C",
        "description": "Chose \\(42\\) cm²",
        "rootCause": "Factor Left Off the List (or a Non-factor Added) — Divided the print area by \\(6\\), adding the length factor to itself \\((3 + 3)\\); the area factor is \\(3 × 3 = 9\\), so the photo is \\(20\\) cm² and \\(72 − 20 = 52\\) cm².",
        "remediation": "List factors in pairs (1 × 20, 2 × 10, 4 × 5); a factor divides exactly, with nothing left over."
      },
      {
        "misconceptionId": "G7-OTHER:r2-D",
        "description": "Chose \\(72\\) cm²",
        "rootCause": "Not Yet Grouped (Grade 7) — Gave the area of the whole paper; what is trimmed away is the paper take away the photo, \\(72 − 20 = 52\\) cm².",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "r3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Work and combined rates",
    "question": "Rani paints a fence alone in \\(9\\) days and Sam alone in \\(18\\) days. Which statement about the two painting together is correct?",
    "options": [
      {
        "text": "Together they take \\(6\\) days, and Sam does \\(2\\) times as much of the job as Rani",
        "correct": false,
        "feedback": "Chose Together they take \\(6\\) days, and Sam does \\(2\\) times as much of the job as Rani. The time together is \\(6\\) days, but Rani is the quicker painter: she does \\(\\frac{1}{9}\\) of the fence a day against Sam's \\(\\frac{1}{18}\\), so Rani does \\(2\\) times as much as Sam.",
        "misconceptionId": "G7-FENCEPOST:r3-A"
      },
      {
        "text": "Together they take \\(27\\) days, and Rani does \\(2\\) times as much of the job as Sam",
        "correct": false,
        "feedback": "Chose Together they take \\(27\\) days, and Rani does \\(2\\) times as much of the job as Sam. Added the \\(9\\) days and the \\(18\\) days; working together is quicker than either alone, because the rates add to \\(\\frac{1}{6}\\) of the fence a day, which is \\(6\\) days.",
        "misconceptionId": "G7-FENCEPOST:r3-B"
      },
      {
        "text": "Together they take \\(6\\) days, and Rani does \\(2\\) times as much of the job as Sam",
        "correct": true,
        "feedback": "Correct. In one day Rani does \\(\\frac{1}{9}\\) of the fence and Sam does \\(\\frac{1}{18}\\), so together they do \\(\\frac{3}{18} = \\frac{1}{6}\\) of it and take \\(6\\) days; Rani's share is \\(\\frac{1}{9}\\) against \\(\\frac{1}{18}\\), which is \\(2\\) times as much."
      },
      {
        "text": "Together they take \\(9\\) days, and Rani does \\(2\\) times as much of the job as Sam",
        "correct": false,
        "feedback": "Chose Together they take \\(9\\) days, and Rani does \\(2\\) times as much of the job as Sam. Used Rani's time on her own; Sam helps as well, so in one day they do \\(\\frac{1}{9} + \\frac{1}{18} = \\frac{1}{6}\\) of the fence and take \\(6\\) days.",
        "misconceptionId": "G7-WORKRATE:r3-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the time together and the shares of two workers.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-FENCEPOST:r3-A",
        "description": "Chose Together they take \\(6\\) days, and Sam does \\(2\\) times as much of the job as Rani",
        "rootCause": "Fence-Post Miscount (Steps and Items) — The time together is \\(6\\) days, but Rani is the quicker painter: she does \\(\\frac{1}{9}\\) of the fence a day against Sam's \\(\\frac{1}{18}\\), so Rani does \\(2\\) times as much as Sam.",
        "remediation": "There is one more item than gaps: count = (last − first) ÷ step + 1. Add 1 once, not at both ends."
      },
      {
        "misconceptionId": "G7-FENCEPOST:r3-B",
        "description": "Chose Together they take \\(27\\) days, and Rani does \\(2\\) times as much of the job as Sam",
        "rootCause": "Fence-Post Miscount (Steps and Items) — Added the \\(9\\) days and the \\(18\\) days; working together is quicker than either alone, because the rates add to \\(\\frac{1}{6}\\) of the fence a day, which is \\(6\\) days.",
        "remediation": "There is one more item than gaps: count = (last − first) ÷ step + 1. Add 1 once, not at both ends."
      },
      {
        "misconceptionId": "G7-WORKRATE:r3-D",
        "description": "Chose Together they take \\(9\\) days, and Rani does \\(2\\) times as much of the job as Sam",
        "rootCause": "Combined Work Rate Misused (Work and Time) — Used Rani's time on her own; Sam helps as well, so in one day they do \\(\\frac{1}{9} + \\frac{1}{18} = \\frac{1}{6}\\) of the fence and take \\(6\\) days.",
        "remediation": "Find the work of one worker in one day (or the part of the job each does in a day), add the rates, then divide the whole job by the total rate."
      }
    ]
  },
  {
    "itemId": "r4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Number puzzles",
    "question": "A scoreboard shows \\(243\\), written in base \\(5\\). Nine more points are scored. What does the board show now, still in base \\(5\\)?",
    "options": [
      {
        "text": "base-\\(5\\) numeral \\(312\\)",
        "correct": true,
        "feedback": "Correct. \\(243\\) in base \\(5\\) is \\(2 × 25 + 4 × 5 + 3 = 73\\); adding \\(9\\) gives \\(82\\), and \\(82 = 3 × 25 + 1 × 5 + 2\\), so the board shows \\(312\\)."
      },
      {
        "text": "base-\\(5\\) numeral \\(213\\)",
        "correct": false,
        "feedback": "Chose base-\\(5\\) numeral \\(213\\). Wrote the remainders of \\(82\\) in the order they were found (\\(2\\), \\(1\\), \\(3\\)); they are written in the opposite order, which gives \\(312\\).",
        "misconceptionId": "G7-WRONGOP:r4-B"
      },
      {
        "text": "base-\\(5\\) numeral \\(310\\)",
        "correct": false,
        "feedback": "Chose base-\\(5\\) numeral \\(310\\). Dropped the leftover \\(2\\) when writing \\(82\\); \\(82 = 3 × 25 + 1 × 5 + 2\\), so the last place holds \\(2\\).",
        "misconceptionId": "G7-FENCEPOST:r4-C"
      },
      {
        "text": "base-\\(5\\) numeral \\(302\\)",
        "correct": false,
        "feedback": "Chose base-\\(5\\) numeral \\(302\\). Added \\(9\\) to the last digit and carried \\(1\\) for every \\(10\\), as in base \\(10\\); in base \\(5\\) a carry is made for every \\(5\\), so \\(3 + 9 = 12\\) is \\(2\\) fives and \\(2\\) over.",
        "misconceptionId": "G7-UNITSDIGIT:r4-D"
      }
    ],
    "backward": "Earlier in this chapter a base-\\(5\\) numeral was read, added to and written again.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-WRONGOP:r4-B",
        "description": "Chose base-\\(5\\) numeral \\(213\\)",
        "rootCause": "Wrong Operation Substituted — Wrote the remainders of \\(82\\) in the order they were found (\\(2\\), \\(1\\), \\(3\\)); they are written in the opposite order, which gives \\(312\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G7-FENCEPOST:r4-C",
        "description": "Chose base-\\(5\\) numeral \\(310\\)",
        "rootCause": "Fence-Post Miscount (Steps and Items) — Dropped the leftover \\(2\\) when writing \\(82\\); \\(82 = 3 × 25 + 1 × 5 + 2\\), so the last place holds \\(2\\).",
        "remediation": "There is one more item than gaps: count = (last − first) ÷ step + 1. Add 1 once, not at both ends."
      },
      {
        "misconceptionId": "G7-UNITSDIGIT:r4-D",
        "description": "Chose base-\\(5\\) numeral \\(302\\)",
        "rootCause": "Units Digit Found From the Wrong Digits — Added \\(9\\) to the last digit and carried \\(1\\) for every \\(10\\), as in base \\(10\\); in base \\(5\\) a carry is made for every \\(5\\), so \\(3 + 9 = 12\\) is \\(2\\) fives and \\(2\\) over.",
        "remediation": "Only units digits decide the last digit: multiply (or add) the units digits and keep the units digit of that result."
      }
    ]
  },
  {
    "itemId": "r5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Circle area, sectors and rings",
    "question": "A pupil finds the area of a path \\(2\\) m wide round a round pond of radius \\(4\\) m. Which line is the first mistake? The first mistake is the first line that is wrong, whether or not later lines follow from it. Step 1: outer radius \\(4 + 2 = 6\\) m Step 2: path area \\(36{\\pi} − 8{\\pi} = 28{\\pi}\\) Step 3: so the path covers \\(28{\\pi}\\) m²",
    "options": [
      {
        "text": "Step 2: path area \\(36{\\pi} − 8{\\pi} = 28{\\pi}\\)",
        "correct": true,
        "feedback": "Correct. The outer circle is \\(6 × 6 = 36{\\pi}\\), but the pond is \\(4 × 4 = 16{\\pi}\\), not \\(8{\\pi}\\) (that is \\(4 × 2\\), the radius doubled). Step 2 is the first wrong line, and the path covers \\(36{\\pi} − 16{\\pi} = 20{\\pi}\\) m²."
      },
      {
        "text": "Step 1: outer radius \\(4 + 2 = 6\\) m",
        "correct": false,
        "feedback": "Chose Step 1: outer radius \\(4 + 2 = 6\\) m. Doubted adding the width to the radius; the path is \\(2\\) m wide and the pond's radius is \\(4\\) m, so the outer radius is \\(6\\) m and the line is right.",
        "misconceptionId": "G7-STEP:r5-B"
      },
      {
        "text": "Step 3: so the path covers \\(28{\\pi}\\) m²",
        "correct": false,
        "feedback": "Chose Step 3: so the path covers \\(28{\\pi}\\) m². This line only repeats the \\(28{\\pi}\\) of Step 2, so the slip is earlier, in the pond's area in Step 2.",
        "misconceptionId": "G7-STEP:r5-C"
      },
      {
        "text": "No step is wrong: \\(28{\\pi}\\) m²",
        "correct": false,
        "feedback": "Chose No step is wrong: \\(28{\\pi}\\) m². Accepted the working because every line reads smoothly; the pond's circle is \\(4 × 4 = 16{\\pi}\\) and not \\(8{\\pi}\\), so the path is \\(36{\\pi} − 16{\\pi} = 20{\\pi}\\) m² and a step is wrong.",
        "misconceptionId": "G7-ALWAYSTRUE:r5-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for checking a working that finds a ring.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-STEP:r5-B",
        "description": "Chose Step 1: outer radius \\(4 + 2 = 6\\) m",
        "rootCause": "Error Location Misidentified — Doubted adding the width to the radius; the path is \\(2\\) m wide and the pond's radius is \\(4\\) m, so the outer radius is \\(6\\) m and the line is right.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G7-STEP:r5-C",
        "description": "Chose Step 3: so the path covers \\(28{\\pi}\\) m²",
        "rootCause": "Error Location Misidentified — This line only repeats the \\(28{\\pi}\\) of Step 2, so the slip is earlier, in the pond's area in Step 2.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G7-ALWAYSTRUE:r5-D",
        "description": "Chose No step is wrong: \\(28{\\pi}\\) m²",
        "rootCause": "Statement Judged True or False From Too Few Cases (Not Checked) — Accepted the working because every line reads smoothly; the pond's circle is \\(4 × 4 = 16{\\pi}\\) and not \\(8{\\pi}\\), so the path is \\(36{\\pi} − 16{\\pi} = 20{\\pi}\\) m² and a step is wrong.",
        "remediation": "Test several values, including 0, 1 and a negative. One match does not make a statement always true; one failure makes it not always true."
      }
    ]
  },
  {
    "itemId": "r6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Synthesis: rates and measure joined",
    "question": "A square floor of side \\(2\\) m is tiled at \\(5\\) rupees for each m². A second square floor of side \\(6\\) m is tiled at the same rate. Which statement is correct?",
    "options": [
      {
        "text": "The new floor costs \\(100\\) rupees, which is \\(80\\) rupees more",
        "correct": false,
        "feedback": "Chose The new floor costs \\(100\\) rupees, which is \\(80\\) rupees more. Squared the difference of the sides (\\(6 − 2 = 4\\), then \\(16\\) m²) as the extra area; the extra area is \\(36 − 4 = 32\\) m², so the extra cost is \\(32 × 5 = 160\\) rupees.",
        "misconceptionId": "G7-AREASCALE:r6-A"
      },
      {
        "text": "The new floor costs \\(180\\) rupees, which is \\(160\\) rupees more",
        "correct": true,
        "feedback": "Correct. The first floor is \\(2 × 2 = 4\\) m², costing \\(4 × 5 = 20\\) rupees. The second floor is \\(6 × 6 = 36\\) m², costing \\(36 × 5 = 180\\) rupees, which is \\(180 − 20 = 160\\) rupees more."
      },
      {
        "text": "The new floor costs \\(180\\) rupees, which is \\(170\\) rupees more",
        "correct": false,
        "feedback": "Chose The new floor costs \\(180\\) rupees, which is \\(170\\) rupees more. Took the side \\(2\\) m as the area of the first floor, so its cost seemed to be \\(2 × 5 = 10\\) rupees; the first floor is \\(2 × 2 = 4\\) m², costing \\(20\\) rupees, so the extra is \\(160\\) rupees.",
        "misconceptionId": "G7-AREAPERIM:r6-C"
      },
      {
        "text": "The new floor costs \\(540\\) rupees, which is \\(520\\) rupees more",
        "correct": false,
        "feedback": "Chose The new floor costs \\(540\\) rupees, which is \\(520\\) rupees more. Made the rate \\(3\\) times bigger as well \\((36 × 15)\\); the rate stays \\(5\\) rupees for each m², so the new cost is \\(36 × 5 = 180\\) rupees, which is \\(160\\) rupees more.",
        "misconceptionId": "G7-COMPARE:r6-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill found how a cost grows when the side grows.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-AREASCALE:r6-A",
        "description": "Chose The new floor costs \\(100\\) rupees, which is \\(80\\) rupees more",
        "rootCause": "Area Scaled Like a Length (Enlargement Scale) — Squared the difference of the sides (\\(6 − 2 = 4\\), then \\(16\\) m²) as the extra area; the extra area is \\(36 − 4 = 32\\) m², so the extra cost is \\(32 × 5 = 160\\) rupees.",
        "remediation": "When every length is multiplied by k, the area is multiplied by k × k. Twice the radius gives four times the area."
      },
      {
        "misconceptionId": "G7-AREAPERIM:r6-C",
        "description": "Chose The new floor costs \\(180\\) rupees, which is \\(170\\) rupees more",
        "rootCause": "Area and Perimeter Confused — Took the side \\(2\\) m as the area of the first floor, so its cost seemed to be \\(2 × 5 = 10\\) rupees; the first floor is \\(2 × 2 = 4\\) m², costing \\(20\\) rupees, so the extra is \\(160\\) rupees.",
        "remediation": "Perimeter is the distance round the edge, in cm or m. Area is the space inside, counted in squares, cm² or m²."
      },
      {
        "misconceptionId": "G7-COMPARE:r6-D",
        "description": "Chose The new floor costs \\(540\\) rupees, which is \\(520\\) rupees more",
        "rootCause": "Values Not Actually Compared — Made the rate \\(3\\) times bigger as well \\((36 × 15)\\); the rate stays \\(5\\) rupees for each m², so the new cost is \\(36 × 5 = 180\\) rupees, which is \\(160\\) rupees more.",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
      }
    ]
  },
  {
    "itemId": "r7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Speed, distance and time",
    "question": "A bus drives \\(30\\) minutes at \\(36\\) km/h, then \\(42\\) km at a steady speed. Its average speed for the whole journey is \\(30\\) km/h. What is its speed on the second leg?",
    "options": [
      {
        "text": "\\(30\\) km/h",
        "correct": false,
        "feedback": "Chose \\(30\\) km/h. Gave the average speed of the whole journey as the speed of the second leg; the first leg was faster, so the second leg is slower, and \\(42 ÷ 1.5 = 28\\) km/h.",
        "misconceptionId": "G7-SPEEDDT:r7-A"
      },
      {
        "text": "\\(40\\) km/h",
        "correct": false,
        "feedback": "Chose \\(40\\) km/h. Divided the whole \\(60\\) km by the \\(1.5\\) hours left for the second leg; the second leg is only \\(42\\) km, and \\(42 ÷ 1.5 = 28\\) km/h.",
        "misconceptionId": "G7-INCOMPLETE:r7-B"
      },
      {
        "text": "\\(28\\) km/h",
        "correct": true,
        "feedback": "Correct. The first leg is \\(30\\) minutes, which is \\(0.5\\) hours, so it goes \\(36 × 0.5 = 18\\) km. The whole journey is \\(18 + 42 = 60\\) km, and at \\(30\\) km/h it takes \\(60 ÷ 30 = 2\\) hours. The second leg takes \\(2 − 0.5 = 1.5\\) hours, so its speed is \\(42 ÷ 1.5 = 28\\) km/h."
      },
      {
        "text": "\\(84\\) km/h",
        "correct": false,
        "feedback": "Chose \\(84\\) km/h. Divided the \\(42\\) km by \\(0.5\\) hours, the time of the first leg; the second leg takes \\(2 − 0.5 = 1.5\\) hours, so \\(42 ÷ 1.5 = 28\\) km/h.",
        "misconceptionId": "G7-TIME:r7-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used to find a missing leg from the average speed.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-SPEEDDT:r7-A",
        "description": "Chose \\(30\\) km/h",
        "rootCause": "Speed, Distance and Time Relation Misused — Gave the average speed of the whole journey as the speed of the second leg; the first leg was faster, so the second leg is slower, and \\(42 ÷ 1.5 = 28\\) km/h.",
        "remediation": "Distance = speed × time, time = distance ÷ speed. Average speed = total distance ÷ total time, never the mean of the speeds. Towards each other, add the speeds; change minutes to hours first."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:r7-B",
        "description": "Chose \\(40\\) km/h",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Divided the whole \\(60\\) km by the \\(1.5\\) hours left for the second leg; the second leg is only \\(42\\) km, and \\(42 ÷ 1.5 = 28\\) km/h.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G7-TIME:r7-D",
        "description": "Chose \\(84\\) km/h",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — Divided the \\(42\\) km by \\(0.5\\) hours, the time of the first leg; the second leg takes \\(2 − 0.5 = 1.5\\) hours, so \\(42 ÷ 1.5 = 28\\) km/h.",
        "remediation": "An hour has 60 minutes, not 100; for time zones add or subtract the difference and say which clock the answer uses."
      }
    ]
  },
  {
    "itemId": "r8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Area scale factors, dissection and nets",
    "question": "On a grid of \\(1\\) cm squares, a tile pattern has a small square KLMN on the midpoints of the big square ABCD. It is printed with every length \\(3\\) times as long. What is the area of the printed KLMN?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-10 0 308 292\" width=\"308\" height=\"292\" role=\"img\" aria-label=\"A coordinate grid with x from 0 to 8 and y from 0 to 8; point A at (0, 0); point B at (8, 0); point C at (8, 8); point D at (0, 8); point K at (4, 0); point L at (8, 4); point M at (4, 8); point N at (0, 4); the object shape with vertices A, B, C, D is drawn; the image shape with vertices K, L, M, N is drawn.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with x from 0 to 8 and y from 0 to 8; point A at (0, 0); point B at (8, 0); point C at (8, 8); point D at (0, 8); point K at (4, 0); point L at (8, 4); point M at (4, 8); point N at (0, 4); the object shape with vertices A, B, C, D is drawn; the image shape with vertices K, L, M, N is drawn.</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"34\" x2=\"118\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"34\" x2=\"146\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"34\" x2=\"174\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"34\" x2=\"202\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"230\" y1=\"34\" x2=\"230\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"258\" y1=\"34\" x2=\"258\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"258\" x2=\"258\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"230\" x2=\"258\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"202\" x2=\"258\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"174\" x2=\"258\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"146\" x2=\"258\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"258\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"258\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"258\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"258\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<polygon class=\"shape-object\" points=\"34,258 258,258 258,34 34,34\" fill=\"#1d4ed8\" fill-opacity=\"0.16\" stroke=\"#1d4ed8\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<polygon class=\"shape-image\" points=\"146,258 258,146 146,34 34,146\" fill=\"#b91c1c\" fill-opacity=\"0.16\" stroke=\"#b91c1c\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"258\" x2=\"270\" y2=\"258\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"276,258 267,253 267,263\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"34\" y1=\"268\" x2=\"34\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"34,16 29,25 39,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"280\" y=\"278\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">x</text>\n<text class=\"axis-name\" x=\"44\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">y</text>\n<text class=\"xt\" x=\"62\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"90\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"118\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"xt\" x=\"174\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"xt\" x=\"202\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"xt\" x=\"230\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"xt\" x=\"258\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"yt\" x=\"29\" y=\"234\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"yt\" x=\"29\" y=\"206\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"29\" y=\"178\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"yt\" x=\"29\" y=\"150\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"29\" y=\"122\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"yt\" x=\"29\" y=\"94\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"yt\" x=\"29\" y=\"66\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"yt\" x=\"29\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"origin\" x=\"29\" y=\"273\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<circle class=\"pt\" id=\"pt-A\" cx=\"34\" cy=\"258\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"17\" y=\"276\" text-anchor=\"end\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">A</text>\n<circle class=\"pt\" id=\"pt-B\" cx=\"258\" cy=\"258\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"265\" y=\"276\" text-anchor=\"start\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">B</text>\n<circle class=\"pt\" id=\"pt-C\" cx=\"258\" cy=\"34\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"265\" y=\"26\" text-anchor=\"start\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">C</text>\n<circle class=\"pt\" id=\"pt-D\" cx=\"34\" cy=\"34\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"17\" y=\"26\" text-anchor=\"end\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">D</text>\n<circle class=\"pt\" id=\"pt-K\" cx=\"146\" cy=\"258\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"146\" y=\"280\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">K</text>\n<circle class=\"pt\" id=\"pt-L\" cx=\"258\" cy=\"146\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"267\" y=\"151\" text-anchor=\"start\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">L</text>\n<circle class=\"pt\" id=\"pt-M\" cx=\"146\" cy=\"34\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"146\" y=\"23\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">M</text>\n<circle class=\"pt\" id=\"pt-N\" cx=\"34\" cy=\"146\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"15\" y=\"151\" text-anchor=\"end\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">N</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(96\\) cm²",
        "correct": false,
        "feedback": "Chose \\(96\\) cm². Multiplied the area of KLMN by \\(3\\) \\((32 × 3)\\), the factor for lengths; the area grows by \\(3 × 3 = 9\\) times, so \\(32 × 9 = 288\\) cm².",
        "misconceptionId": "G7-WRONGOP:r8-A"
      },
      {
        "text": "\\(144\\) cm²",
        "correct": false,
        "feedback": "Chose \\(144\\) cm². Took KLMN to be a quarter of ABCD (\\(64 ÷ 4 = 16\\) cm²); joining midpoints makes the square half of ABCD, \\(32\\) cm², and \\(32 × 9 = 288\\) cm².",
        "misconceptionId": "G7-SQUARE:r8-B"
      },
      {
        "text": "\\(320\\) cm²",
        "correct": false,
        "feedback": "Chose \\(320\\) cm². Added the area of KLMN, \\(32\\) cm², to the printed area \\((288 + 32)\\); the printed KLMN alone is \\(32 × 9 = 288\\) cm².",
        "misconceptionId": "G7-AREASCALE:r8-C"
      },
      {
        "text": "\\(288\\) cm²",
        "correct": true,
        "feedback": "Correct. Square ABCD has area \\(8 × 8 = 64\\) cm², and KLMN is half of it, \\(32\\) cm². Every length \\(3\\) times as long makes the area \\(3 × 3 = 9\\) times as big, so \\(32 × 9 = 288\\) cm²."
      }
    ],
    "backward": "Earlier in this chapter a square joined at the midpoints was half of the outer square, then the area was scaled by the square of the length factor.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-WRONGOP:r8-A",
        "description": "Chose \\(96\\) cm²",
        "rootCause": "Wrong Operation Substituted — Multiplied the area of KLMN by \\(3\\) \\((32 × 3)\\), the factor for lengths; the area grows by \\(3 × 3 = 9\\) times, so \\(32 × 9 = 288\\) cm².",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G7-SQUARE:r8-B",
        "description": "Chose \\(144\\) cm²",
        "rootCause": "Square Number Confused — Took KLMN to be a quarter of ABCD (\\(64 ÷ 4 = 16\\) cm²); joining midpoints makes the square half of ABCD, \\(32\\) cm², and \\(32 × 9 = 288\\) cm².",
        "remediation": "A square number is a number times itself, like 6 × 6 = 36; the two factors must be equal."
      },
      {
        "misconceptionId": "G7-AREASCALE:r8-C",
        "description": "Chose \\(320\\) cm²",
        "rootCause": "Area Scaled Like a Length (Enlargement Scale) — Added the area of KLMN, \\(32\\) cm², to the printed area \\((288 + 32)\\); the printed KLMN alone is \\(32 × 9 = 288\\) cm².",
        "remediation": "When every length is multiplied by k, the area is multiplied by k × k. Twice the radius gives four times the area."
      }
    ]
  },
  {
    "itemId": "r9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Work and combined rates",
    "question": "A pond is empty. A channel fills it alone for \\(1\\) hour. Then a drain opens as well. How many more hours until the pond is full? Rates: channel \\(10\\) hours, drain \\(20\\) hours",
    "options": [
      {
        "text": "\\(18\\) hours",
        "correct": true,
        "feedback": "Correct. In \\(1\\) hour the channel fills \\(\\frac{1}{10}\\) of the pond, so \\(\\frac{9}{10}\\) is left. With the drain open the pond gains \\(\\frac{1}{10} − \\frac{1}{20} = \\frac{1}{20}\\) of its size an hour, so \\(\\frac{9}{10} ÷ \\frac{1}{20} = 18\\) hours."
      },
      {
        "text": "\\(20\\) hours",
        "correct": false,
        "feedback": "Chose \\(20\\) hours. Forgot the first hour of the channel alone and filled the whole pond at the net rate of \\(\\frac{1}{20}\\) an hour; that hour fills \\(\\frac{1}{10}\\) of the pond, so only \\(\\frac{9}{10}\\) is left, and \\(\\frac{9}{10} ÷ \\frac{1}{20} = 18\\) hours.",
        "misconceptionId": "G7-INCOMPLETE:r9-B"
      },
      {
        "text": "\\(2\\) hours",
        "correct": false,
        "feedback": "Chose \\(2\\) hours. Used the \\(\\frac{1}{10}\\) already filled as the part left (\\(\\frac{1}{10} ÷ \\frac{1}{20} = 2\\) hours); \\(\\frac{9}{10}\\) of the pond is still empty, and \\(\\frac{9}{10} ÷ \\frac{1}{20} = 18\\) hours.",
        "misconceptionId": "G7-TIME:r9-C"
      },
      {
        "text": "\\(6\\) hours",
        "correct": false,
        "feedback": "Chose \\(6\\) hours. Added the drain's rate to the channel's (\\(\\frac{1}{10} + \\frac{1}{20} = \\frac{3}{20}\\) of the pond an hour, so \\(\\frac{9}{10} ÷ \\frac{3}{20} = 6\\) hours); a drain takes water out, so the pond gains \\(\\frac{1}{10} − \\frac{1}{20} = \\frac{1}{20}\\) an hour and the \\(\\frac{9}{10}\\) left takes \\(18\\) hours.",
        "misconceptionId": "G7-TIME:r9-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for a head start and then a net rate with a drain open.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-INCOMPLETE:r9-B",
        "description": "Chose \\(20\\) hours",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Forgot the first hour of the channel alone and filled the whole pond at the net rate of \\(\\frac{1}{20}\\) an hour; that hour fills \\(\\frac{1}{10}\\) of the pond, so only \\(\\frac{9}{10}\\) is left, and \\(\\frac{9}{10} ÷ \\frac{1}{20} = 18\\) hours.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G7-TIME:r9-C",
        "description": "Chose \\(2\\) hours",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — Used the \\(\\frac{1}{10}\\) already filled as the part left (\\(\\frac{1}{10} ÷ \\frac{1}{20} = 2\\) hours); \\(\\frac{9}{10}\\) of the pond is still empty, and \\(\\frac{9}{10} ÷ \\frac{1}{20} = 18\\) hours.",
        "remediation": "An hour has 60 minutes, not 100; for time zones add or subtract the difference and say which clock the answer uses."
      },
      {
        "misconceptionId": "G7-TIME:r9-D",
        "description": "Chose \\(6\\) hours",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — Added the drain's rate to the channel's (\\(\\frac{1}{10} + \\frac{1}{20} = \\frac{3}{20}\\) of the pond an hour, so \\(\\frac{9}{10} ÷ \\frac{3}{20} = 6\\) hours); a drain takes water out, so the pond gains \\(\\frac{1}{10} − \\frac{1}{20} = \\frac{1}{20}\\) an hour and the \\(\\frac{9}{10}\\) left takes \\(18\\) hours.",
        "remediation": "An hour has 60 minutes, not 100; for time zones add or subtract the difference and say which clock the answer uses."
      }
    ]
  },
  {
    "itemId": "r10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Number puzzles",
    "question": "A cricket hops along a ruler marked \\(0\\), \\(1\\), \\(2\\) and so on. Starting at \\(0\\), it hops \\(6\\) forward, then \\(4\\) back, and repeats. After how many hops does it first land on \\(20\\)?",
    "options": [
      {
        "text": "\\(20\\) hops",
        "correct": false,
        "feedback": "Chose \\(20\\) hops. Used only the gain of \\(2\\) for each forward and back pair (\\(20 ÷ 2 = 10\\) pairs of \\(2\\) hops); the last forward hop reaches \\(20\\) without a hop back after it.",
        "misconceptionId": "G7-PAIRSUM:r10-A"
      },
      {
        "text": "\\(16\\) hops",
        "correct": false,
        "feedback": "Chose \\(16\\) hops. Counted the final forward hop and a hop back after it as well; the cricket lands on \\(20\\) as soon as the last forward hop is made.",
        "misconceptionId": "G7-WORKBACK:r10-B"
      },
      {
        "text": "\\(15\\) hops",
        "correct": true,
        "feedback": "Correct. After each forward and back pair the cricket is \\(2\\) further on; after \\(7\\) pairs (\\(14\\) hops) it is at \\(14\\), and the next hop forward of \\(6\\) lands on \\(20\\), which is hop \\(15\\)."
      },
      {
        "text": "\\(7\\) hops",
        "correct": false,
        "feedback": "Chose \\(7\\) hops. Counted the forward and back pairs \\((7)\\) as if each pair were one hop; every pair is \\(2\\) hops.",
        "misconceptionId": "G7-PAIRSUM:r10-D"
      }
    ],
    "backward": "Earlier in this chapter a forward and back pair gained a fixed amount and the last forward hop reached the number.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-PAIRSUM:r10-A",
        "description": "Chose \\(20\\) hops",
        "rootCause": "Pairing Sum Built Wrongly (Number of Pairs or Pair Total) — Used only the gain of \\(2\\) for each forward and back pair (\\(20 ÷ 2 = 10\\) pairs of \\(2\\) hops); the last forward hop reaches \\(20\\) without a hop back after it.",
        "remediation": "Pair the first with the last: each pair has the same total, and there are half as many pairs as numbers. Sum = pairs × pair total."
      },
      {
        "misconceptionId": "G7-WORKBACK:r10-B",
        "description": "Chose \\(16\\) hops",
        "rootCause": "Inverse Operation Not Used When Working Back — Counted the final forward hop and a hop back after it as well; the cricket lands on \\(20\\) as soon as the last forward hop is made.",
        "remediation": "To work back, start from the end and undo each change in reverse order with its inverse: an addition is undone by subtracting, a multiplication by dividing."
      },
      {
        "misconceptionId": "G7-PAIRSUM:r10-D",
        "description": "Chose \\(7\\) hops",
        "rootCause": "Pairing Sum Built Wrongly (Number of Pairs or Pair Total) — Counted the forward and back pairs \\((7)\\) as if each pair were one hop; every pair is \\(2\\) hops.",
        "remediation": "Pair the first with the last: each pair has the same total, and there are half as many pairs as numbers. Sum = pairs × pair total."
      }
    ]
  },
  {
    "itemId": "r11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Circle area, sectors and rings",
    "question": "A square courtyard has a round pool touching all four sides, as drawn. A round platform of radius \\(3\\) m stands at the pool's centre. Use \\({\\pi} = 3.14\\). What area of the courtyard is not under water, platform included?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" width=\"260\" height=\"260\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 260 260\" role=\"img\" data-scale=\"13.5\" data-kind=\"circle\" data-shade=\"none\">\n<g transform=\"translate(0 0)\">\n<circle class=\"outer\" cx=\"130\" cy=\"130\" r=\"108\" fill=\"none\" stroke=\"#1d4ed8\" stroke-width=\"2\"/>\n<polygon class=\"square\" points=\"22,22 238,22 238,238 22,238\" fill=\"none\" stroke=\"#1d4ed8\" stroke-width=\"2\"/>\n<circle class=\"island\" cx=\"130\" cy=\"130\" r=\"40.5\" fill=\"#dcfce7\" stroke=\"#15803d\" stroke-width=\"2\"/>\n<text class=\"lab-island\" x=\"130\" y=\"148\" text-anchor=\"middle\" font-size=\"12\" fill=\"#15803d\">platform</text>\n<circle class=\"centre\" cx=\"130\" cy=\"130\" r=\"2.5\" fill=\"#1f2937\"/>\n<line class=\"radius\" x1=\"130\" y1=\"130\" x2=\"231.49\" y2=\"93.06\" stroke=\"#1f2937\" stroke-width=\"1.5\" stroke-dasharray=\"4 3\"/>\n<text class=\"lab-r\" x=\"180.74\" y=\"107.53\" text-anchor=\"middle\" font-size=\"13\" fill=\"#1f2937\">8 m</text>\n</g></svg></div>",
    "options": [
      {
        "text": "\\(172.7\\) m²",
        "correct": false,
        "feedback": "Chose \\(172.7\\) m². Gave the water \\((200.96 − 28.26 = 172.7)\\) and not the part that is not under water; the courtyard is \\(16 × 16 = 256\\) m², so the dry part is \\(256 − 172.7 = 83.3\\) m².",
        "misconceptionId": "G7-OTHER:r11-A"
      },
      {
        "text": "\\(83.3\\) m²",
        "correct": true,
        "feedback": "Correct. The pool touches all four sides, so its radius is \\(8\\) m and its circle is \\(3.14 × 8 × 8 = 200.96\\) m². The platform is \\(3.14 × 3 × 3 = 28.26\\) m², so the water is \\(200.96 − 28.26 = 172.7\\) m². The courtyard is \\(16 × 16 = 256\\) m², so the part not under water is \\(256 − 172.7 = 83.3\\) m²."
      },
      {
        "text": "\\(177.5\\) m²",
        "correct": false,
        "feedback": "Chose \\(177.5\\) m². Took the radii away and squared (\\(8 − 3 = 5\\), \\(3.14 × 5 × 5 = 78.5\\)) and used that as the water; the water is the pool's circle less the platform's circle, \\(200.96 − 28.26 = 172.7\\), so the dry part is \\(256 − 172.7 = 83.3\\) m².",
        "misconceptionId": "G7-RINGAREA:r11-C"
      },
      {
        "text": "\\(55.04\\) m²",
        "correct": false,
        "feedback": "Chose \\(55.04\\) m². Forgot the platform and took the whole pool as water \\((256 − 200.96 = 55.04)\\); the platform is dry and not water, so the water is \\(172.7\\) m² and the dry part is \\(83.3\\) m².",
        "misconceptionId": "G7-RINGAREA:r11-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for a square with a circle touching all four sides and a round island inside it.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-OTHER:r11-A",
        "description": "Chose \\(172.7\\) m²",
        "rootCause": "Not Yet Grouped (Grade 7) — Gave the water \\((200.96 − 28.26 = 172.7)\\) and not the part that is not under water; the courtyard is \\(16 × 16 = 256\\) m², so the dry part is \\(256 − 172.7 = 83.3\\) m².",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G7-RINGAREA:r11-C",
        "description": "Chose \\(177.5\\) m²",
        "rootCause": "Ring or Cut-Out Area Found Wrongly (Circle Area) — Took the radii away and squared (\\(8 − 3 = 5\\), \\(3.14 × 5 × 5 = 78.5\\)) and used that as the water; the water is the pool's circle less the platform's circle, \\(200.96 − 28.26 = 172.7\\), so the dry part is \\(256 − 172.7 = 83.3\\) m².",
        "remediation": "A ring is the big circle's area minus the small circle's area: π(R × R − r × r), never π × (R − r) squared. Take away every part that is not covered."
      },
      {
        "misconceptionId": "G7-RINGAREA:r11-D",
        "description": "Chose \\(55.04\\) m²",
        "rootCause": "Ring or Cut-Out Area Found Wrongly (Circle Area) — Forgot the platform and took the whole pool as water \\((256 − 200.96 = 55.04)\\); the platform is dry and not water, so the water is \\(172.7\\) m² and the dry part is \\(83.3\\) m².",
        "remediation": "A ring is the big circle's area minus the small circle's area: π(R × R − r × r), never π × (R − r) squared. Take away every part that is not covered."
      }
    ]
  },
  {
    "itemId": "r12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Synthesis: rates and measure joined",
    "question": "Gita starts sweeping a hall. At that moment Rahul sets off as shown, then joins her. How many minutes after Gita starts is the hall swept? Legs: \\(5\\) km at \\(20\\) km/h Rates: Gita \\(45\\) minutes, Rahul \\(30\\) minutes",
    "options": [
      {
        "text": "\\(45\\) minutes",
        "correct": false,
        "feedback": "Chose \\(45\\) minutes. Gave Gita's time to sweep the hall alone and ignored Rahul; he joins after his \\(15\\)-minute ride and shortens the job, so the hall is done at \\(15 + 12 = 27\\) minutes.",
        "misconceptionId": "G7-FENCEPOST:r12-A"
      },
      {
        "text": "\\(33\\) minutes",
        "correct": false,
        "feedback": "Chose \\(33\\) minutes. Added the \\(15\\)-minute ride to the \\(18\\) minutes the two need for a whole hall; Gita has already done \\(\\frac{1}{3}\\) of the job by then, so only \\(12\\) minutes are left, and \\(15 + 12 = 27\\) minutes.",
        "misconceptionId": "G7-FENCEPOST:r12-B"
      },
      {
        "text": "\\(30\\) minutes",
        "correct": false,
        "feedback": "Chose \\(30\\) minutes. Took the ride away from Gita's time alone \\((45 − 15)\\); Rahul joins her for the rest, so only \\(\\frac{2}{3}\\) of the job is left at the faster rate, which takes \\(12\\) minutes, and \\(15 + 12 = 27\\) minutes.",
        "misconceptionId": "G7-FENCEPOST:r12-C"
      },
      {
        "text": "\\(27\\) minutes",
        "correct": true,
        "feedback": "Correct. The ride takes \\(5 ÷ 20 = 0.25\\) hour, which is \\(15\\) minutes. In that time Gita does \\(\\frac{15}{45} = \\frac{1}{3}\\) of the job. Together they do \\(\\frac{1}{45} + \\frac{1}{30} = \\frac{1}{18}\\) of the job each minute, so the other \\(\\frac{2}{3}\\) takes \\(12\\) minutes, and \\(15 + 12 = 27\\) minutes."
      }
    ],
    "backward": "Earlier in this chapter the same skill joined a ride to a shared job.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-FENCEPOST:r12-A",
        "description": "Chose \\(45\\) minutes",
        "rootCause": "Fence-Post Miscount (Steps and Items) — Gave Gita's time to sweep the hall alone and ignored Rahul; he joins after his \\(15\\)-minute ride and shortens the job, so the hall is done at \\(15 + 12 = 27\\) minutes.",
        "remediation": "There is one more item than gaps: count = (last − first) ÷ step + 1. Add 1 once, not at both ends."
      },
      {
        "misconceptionId": "G7-FENCEPOST:r12-B",
        "description": "Chose \\(33\\) minutes",
        "rootCause": "Fence-Post Miscount (Steps and Items) — Added the \\(15\\)-minute ride to the \\(18\\) minutes the two need for a whole hall; Gita has already done \\(\\frac{1}{3}\\) of the job by then, so only \\(12\\) minutes are left, and \\(15 + 12 = 27\\) minutes.",
        "remediation": "There is one more item than gaps: count = (last − first) ÷ step + 1. Add 1 once, not at both ends."
      },
      {
        "misconceptionId": "G7-FENCEPOST:r12-C",
        "description": "Chose \\(30\\) minutes",
        "rootCause": "Fence-Post Miscount (Steps and Items) — Took the ride away from Gita's time alone \\((45 − 15)\\); Rahul joins her for the rest, so only \\(\\frac{2}{3}\\) of the job is left at the faster rate, which takes \\(12\\) minutes, and \\(15 + 12 = 27\\) minutes.",
        "remediation": "There is one more item than gaps: count = (last − first) ÷ step + 1. Add 1 once, not at both ends."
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
  title: "Rates, Measure and Puzzles — Synthesis",
  subtitle: "Grade 7 · Level 3 · Synthesis",
  description: "Speed, distance and time, work and combined rates, circle area, sectors and rings, area scale factors, dissection and nets, and number puzzles — warm-up, diagnostic, and spaced recheck for synthesis.",
  clusterNames: CLUSTER_NAMES,
  gateReviewHTML: "<p><strong>Warm-up done.</strong> This level joins ideas together: working back from a result to the value that made it, joining two ideas in one question, such as a rate applied to an area, a speed joined to a work rate, or a digit puzzle that fixes a speed, and choosing the working that fits. Many join two, so write your working before you choose. It is untimed. In this chapter speed is the distance gone in one unit of time, and average speed is the whole distance divided by the whole time. A rate is an amount done in one unit of time, and the whole job counts as 1. The radius of a circle is from its centre to its edge, and the diameter is across the circle through the centre. A sector is the slice of a circle between two radii, and a ring is the area between two circles with the same centre. Similar shapes have the same shape and different sizes. The units digit of a number is its last digit, and a remainder is what is left after dividing as far as whole numbers go. Every answer carries its unit, and where a question says to use a value of π you use it. A statement is always true when it holds in every case, and a counterexample is one case that shows a statement is not always true. Information is shown in lines. A Legs line gives the stages of a journey, such as Legs: 60 km at 40 km/h. A Rates line gives each worker or tap and the time it takes alone, such as Rates: Asha 6 days, Binu 12 days. A Table line shows rows, each its name, a dash and its cells, separated by semicolons, and a blank ☐ stands for one missing value. A List line shows a short list of numbers or objects. A Digits line is a puzzle in which each capital letter stands for one digit, different letters for different digits, and a leading letter is never 0. Two letters together, such as AB, are a two-digit number, not A times B. A base-5 numeral uses only the digits 0 to 4, and an ordinary number added to it is a base-10 number. In terms of π means the answer keeps the symbol π, as in 36π cm². An area written 5 × 5 = 25π means 5 × 5 × π, with π kept as a symbol. A Clues line gives numbered clues, and Step lines show a working one line at a time. Where a question shows a picture, a value that the question asks for is not printed on it, and the picture is drawn to scale. Where a rule is needed, the question gives it. Multiplication between numbers is written × and division ÷.</p><p>You will meet all six topics, mixed together. Take your time.</p>",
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
