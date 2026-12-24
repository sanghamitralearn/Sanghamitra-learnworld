// Rates, Measure and Puzzles — Grade 7, Level 2 (Advanced Core).
// Warm-up, diagnostic and spaced recheck items, converted from
// ch14-rates-measure-puzzles-level-2.json (v4 text bank) by seed/tools/convertG7Json.js.
// Run with: node seed/mathSeedG7Ch14RatesMeasurePuzzlesL2.js
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const MathChapter = require('../model/MathChapter');
const MathQuestion = require('../model/MathQuestion');

const GRADE = "grade-7";
const GRADE_LABEL = "Grade 7";
const CHAPTER_SLUG = "ch-14-rates-measure-puzzles";
const CHAPTER_NAME = "Rates, Measure and Puzzles";
const LEVEL = 2;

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
    "question": "A bus goes at \\(24\\) km/h. What is its speed in m/min?",
    "options": [
      {
        "text": "\\(240\\) m/min",
        "correct": false,
        "feedback": "Chose \\(240\\) m/min. Used \\(100\\) minutes in an hour; an hour holds \\(60\\) minutes, so \\(24 × 1000 ÷ 60 = 400\\) m/min.",
        "misconceptionId": "G7-TIME:w1-A"
      },
      {
        "text": "\\(0.4\\) m/min",
        "correct": false,
        "feedback": "Chose \\(0.4\\) m/min. Divided \\(24 ÷ 60 = 0.4\\) and left it in km; a kilometre is \\(1000\\) m, so \\(0.4\\) km = \\(400\\) m.",
        "misconceptionId": "G7-SPEEDDT:w1-B"
      },
      {
        "text": "\\(400\\) m/min",
        "correct": true,
        "feedback": "Correct. In one hour the bus goes \\(24\\) km, which is \\(24 × 1000\\) m, and an hour holds \\(60\\) minutes, so each minute it goes \\(24 × 1000 ÷ 60 = 400\\) m/min."
      },
      {
        "text": "\\(40\\) m/min",
        "correct": false,
        "feedback": "Chose \\(40\\) m/min. Changed km to m with \\(100\\) instead of \\(1000\\); a kilometre is \\(1000\\) m, so \\(0.4\\) km = \\(400\\) m each minute.",
        "misconceptionId": "G7-WRONGOP:w1-D"
      }
    ],
    "retryHint": "Write the metres in \\(1\\) km and the minutes in \\(1\\) hour first.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-TIME:w1-A",
        "description": "Chose \\(240\\) m/min",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — Used \\(100\\) minutes in an hour; an hour holds \\(60\\) minutes, so \\(24 × 1000 ÷ 60 = 400\\) m/min.",
        "remediation": "An hour has 60 minutes, not 100; for time zones add or subtract the difference and say which clock the answer uses."
      },
      {
        "misconceptionId": "G7-SPEEDDT:w1-B",
        "description": "Chose \\(0.4\\) m/min",
        "rootCause": "Speed, Distance and Time Relation Misused — Divided \\(24 ÷ 60 = 0.4\\) and left it in km; a kilometre is \\(1000\\) m, so \\(0.4\\) km = \\(400\\) m.",
        "remediation": "Distance = speed × time, time = distance ÷ speed. Average speed = total distance ÷ total time, never the mean of the speeds. Towards each other, add the speeds; change minutes to hours first."
      },
      {
        "misconceptionId": "G7-WRONGOP:w1-D",
        "description": "Chose \\(40\\) m/min",
        "rootCause": "Wrong Operation Substituted — Changed km to m with \\(100\\) instead of \\(1000\\); a kilometre is \\(1000\\) m, so \\(0.4\\) km = \\(400\\) m each minute.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "w2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Area scale factors, dissection and nets",
    "question": "A wooden board is \\(9\\) cm by \\(8\\) cm. A rectangle \\(3\\) cm by \\(5\\) cm is cut out of it. What area is left?",
    "options": [
      {
        "text": "\\(57\\) cm²",
        "correct": true,
        "feedback": "Correct. The board has area \\(9 × 8 = 72\\) cm² and the cut-out has area \\(3 × 5 = 15\\) cm², so \\(72 − 15 = 57\\) cm²."
      },
      {
        "text": "\\(87\\) cm²",
        "correct": false,
        "feedback": "Chose \\(87\\) cm². Added the cut-out rectangle to the board \\((72 + 15)\\); it is taken away, so \\(72 − 15 = 57\\) cm².",
        "misconceptionId": "G7-FENCEPOST:w2-B"
      },
      {
        "text": "\\(15\\) cm²",
        "correct": false,
        "feedback": "Chose \\(15\\) cm². Gave the area of the piece that is cut out; the question asks for what is left, so \\(72 − 15 = 57\\) cm².",
        "misconceptionId": "G7-WRONGQ:w2-C"
      },
      {
        "text": "\\(18\\) cm²",
        "correct": false,
        "feedback": "Chose \\(18\\) cm². Took \\(3\\) cm off the length and \\(5\\) cm off the width and multiplied \\((6 × 3)\\); only a rectangle is cut out, so \\(72 − 15 = 57\\) cm².",
        "misconceptionId": "G7-INCOMPLETE:w2-D"
      }
    ],
    "retryHint": "Find the whole board first, then take away the piece that is cut out.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-FENCEPOST:w2-B",
        "description": "Chose \\(87\\) cm²",
        "rootCause": "Fence-Post Miscount (Steps and Items) — Added the cut-out rectangle to the board \\((72 + 15)\\); it is taken away, so \\(72 − 15 = 57\\) cm².",
        "remediation": "There is one more item than gaps: count = (last − first) ÷ step + 1. Add 1 once, not at both ends."
      },
      {
        "misconceptionId": "G7-WRONGQ:w2-C",
        "description": "Chose \\(15\\) cm²",
        "rootCause": "Wrong Value Reported — Gave the area of the piece that is cut out; the question asks for what is left, so \\(72 − 15 = 57\\) cm².",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:w2-D",
        "description": "Chose \\(18\\) cm²",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Took \\(3\\) cm off the length and \\(5\\) cm off the width and multiplied \\((6 × 3)\\); only a rectangle is cut out, so \\(72 − 15 = 57\\) cm².",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "w3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Work and combined rates",
    "question": "Six workers clear a field in \\(15\\) days. All workers work at the same rate. How many workers clear it in \\(10\\) days?",
    "options": [
      {
        "text": "\\(4\\) workers",
        "correct": false,
        "feedback": "Chose \\(4\\) workers. Cut the workers because the days are fewer \\((6 × 10 ÷ 15 = 4)\\); a quicker finish needs more workers. The job is \\(6 × 15 = 90\\) days of one worker's work, and \\(90 ÷ 10 = 9\\) workers.",
        "misconceptionId": "G7-WORKRATE:w3-A"
      },
      {
        "text": "\\(11\\) workers",
        "correct": false,
        "feedback": "Chose \\(11\\) workers. Added the \\(5\\) days saved to the \\(6\\) workers \\((6 + 5 = 11)\\); the job is \\(6 × 15 = 90\\) days of one worker's work, so \\(10\\) days needs \\(90 ÷ 10 = 9\\) workers.",
        "misconceptionId": "G7-WORKRATE:w3-B"
      },
      {
        "text": "\\(90\\) workers",
        "correct": false,
        "feedback": "Chose \\(90\\) workers. Stopped at the \\(90\\) days of one worker's work \\((6 × 15 = 90)\\) and gave it as the number of workers; sharing those days over \\(10\\) days needs \\(90 ÷ 10 = 9\\) workers.",
        "misconceptionId": "G7-WORKRATE:w3-C"
      },
      {
        "text": "\\(9\\) workers",
        "correct": true,
        "feedback": "Correct. The job is \\(6 × 15 = 90\\) days of one worker's work, so finishing in \\(10\\) days needs \\(90 ÷ 10 = 9\\) workers."
      }
    ],
    "retryHint": "Find how many days one worker would need for the whole field, then share those days over the \\(10\\) days allowed.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-WORKRATE:w3-A",
        "description": "Chose \\(4\\) workers",
        "rootCause": "Combined Work Rate Misused (Work and Time) — Cut the workers because the days are fewer \\((6 × 10 ÷ 15 = 4)\\); a quicker finish needs more workers.",
        "remediation": "The job is \\(6 × 15 = 90\\) days of one worker's work, and \\(90 ÷ 10 = 9\\) workers."
      },
      {
        "misconceptionId": "G7-WORKRATE:w3-B",
        "description": "Chose \\(11\\) workers",
        "rootCause": "Combined Work Rate Misused (Work and Time) — Added the \\(5\\) days saved to the \\(6\\) workers \\((6 + 5 = 11)\\); the job is \\(6 × 15 = 90\\) days of one worker's work, so \\(10\\) days needs \\(90 ÷ 10 = 9\\) workers.",
        "remediation": "Find the work of one worker in one day (or the part of the job each does in a day), add the rates, then divide the whole job by the total rate."
      },
      {
        "misconceptionId": "G7-WORKRATE:w3-C",
        "description": "Chose \\(90\\) workers",
        "rootCause": "Combined Work Rate Misused (Work and Time) — Stopped at the \\(90\\) days of one worker's work \\((6 × 15 = 90)\\) and gave it as the number of workers; sharing those days over \\(10\\) days needs \\(90 ÷ 10 = 9\\) workers.",
        "remediation": "Find the work of one worker in one day (or the part of the job each does in a day), add the rates, then divide the whole job by the total rate."
      }
    ]
  },
  {
    "itemId": "w4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Number puzzles",
    "question": "In a queue one person joins in minute \\(1\\), two in minute \\(2\\), and so on up to \\(12\\) in minute \\(12\\). How many people joined altogether?",
    "options": [
      {
        "text": "\\(144\\) people",
        "correct": false,
        "feedback": "Chose \\(144\\) people. Treated every minute as \\(12\\) people \\((12 × 12)\\); the numbers grow from \\(1\\) to \\(12\\), so pair them: \\(6\\) pairs of \\(13\\) is \\(78\\) people.",
        "misconceptionId": "G7-PAIRSUM:w4-A"
      },
      {
        "text": "\\(78\\) people",
        "correct": true,
        "feedback": "Correct. Pair minute \\(1\\) with minute \\(12\\), minute \\(2\\) with minute \\(11\\), and so on: \\(6\\) pairs of \\(13\\) people, so \\(6 × 13 = 78\\) people."
      },
      {
        "text": "\\(156\\) people",
        "correct": false,
        "feedback": "Chose \\(156\\) people. Multiplied \\(12\\) by \\(13\\) and did not halve; each pair adds to \\(13\\) and there are \\(6\\) pairs, so \\(6 × 13 = 78\\) people.",
        "misconceptionId": "G7-PAIRSUM:w4-C"
      },
      {
        "text": "\\(66\\) people",
        "correct": false,
        "feedback": "Chose \\(66\\) people. Added only \\(1\\) to \\(11\\) and left out the \\(12\\) people of the last minute; with it the total is \\(66 + 12 = 78\\) people.",
        "misconceptionId": "G7-FENCEPOST:w4-D"
      }
    ],
    "retryHint": "Pair the first minute with the last, the second with the second from last, and so on.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-PAIRSUM:w4-A",
        "description": "Chose \\(144\\) people",
        "rootCause": "Pairing Sum Built Wrongly (Number of Pairs or Pair Total) — Treated every minute as \\(12\\) people \\((12 × 12)\\); the numbers grow from \\(1\\) to \\(12\\), so pair them: \\(6\\) pairs of \\(13\\) is \\(78\\) people.",
        "remediation": "Pair the first with the last: each pair has the same total, and there are half as many pairs as numbers. Sum = pairs × pair total."
      },
      {
        "misconceptionId": "G7-PAIRSUM:w4-C",
        "description": "Chose \\(156\\) people",
        "rootCause": "Pairing Sum Built Wrongly (Number of Pairs or Pair Total) — Multiplied \\(12\\) by \\(13\\) and did not halve; each pair adds to \\(13\\) and there are \\(6\\) pairs, so \\(6 × 13 = 78\\) people.",
        "remediation": "Pair the first with the last: each pair has the same total, and there are half as many pairs as numbers. Sum = pairs × pair total."
      },
      {
        "misconceptionId": "G7-FENCEPOST:w4-D",
        "description": "Chose \\(66\\) people",
        "rootCause": "Fence-Post Miscount (Steps and Items) — Added only \\(1\\) to \\(11\\) and left out the \\(12\\) people of the last minute; with it the total is \\(66 + 12 = 78\\) people.",
        "remediation": "There is one more item than gaps: count = (last − first) ÷ step + 1. Add 1 once, not at both ends."
      }
    ]
  },
  {
    "itemId": "w5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Circle area, sectors and rings",
    "question": "A round rangoli has a radius of \\(9\\) cm. Its plain centre is a circle of radius \\(6\\) cm. What is the coloured area, in terms of \\({\\pi}\\)?",
    "options": [
      {
        "text": "\\(117{\\pi}\\) cm²",
        "correct": false,
        "feedback": "Chose \\(117{\\pi}\\) cm². Added the two circles \\((81 + 36 = 117)\\); the plain centre is not coloured, so take it away: \\(81 − 36 = 45\\) and the area is \\(45{\\pi}\\) cm².",
        "misconceptionId": "G7-RINGAREA:w5-A"
      },
      {
        "text": "\\(3{\\pi}\\) cm²",
        "correct": false,
        "feedback": "Chose \\(3{\\pi}\\) cm². Took the radii away \\((9 − 6 = 3)\\) and stopped; each circle has its own area, so \\(81{\\pi} − 36{\\pi} = 45{\\pi}\\) cm².",
        "misconceptionId": "G7-RINGAREA:w5-B"
      },
      {
        "text": "\\(9{\\pi}\\) cm²",
        "correct": false,
        "feedback": "Chose \\(9{\\pi}\\) cm². Took the radii away and then squared \\((3 × 3 = 9)\\); the coloured ring is the big circle less the centre circle, \\(81{\\pi} − 36{\\pi} = 45{\\pi}\\) cm².",
        "misconceptionId": "G7-RINGAREA:w5-C"
      },
      {
        "text": "\\(45{\\pi}\\) cm²",
        "correct": true,
        "feedback": "Correct. The whole rangoli is \\(9 × 9 = 81{\\pi}\\) cm² and the plain centre is \\(6 × 6 = 36{\\pi}\\) cm², so the coloured part is \\(81{\\pi} − 36{\\pi} = 45{\\pi}\\) cm²."
      }
    ],
    "retryHint": "Find the area of the big circle and of the centre circle, then take the small one away from the big one.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-RINGAREA:w5-A",
        "description": "Chose \\(117{\\pi}\\) cm²",
        "rootCause": "Ring or Cut-Out Area Found Wrongly (Circle Area) — Added the two circles \\((81 + 36 = 117)\\); the plain centre is not coloured, so take it away: \\(81 − 36 = 45\\) and the area is \\(45{\\pi}\\) cm².",
        "remediation": "A ring is the big circle's area minus the small circle's area: π(R × R − r × r), never π × (R − r) squared. Take away every part that is not covered."
      },
      {
        "misconceptionId": "G7-RINGAREA:w5-B",
        "description": "Chose \\(3{\\pi}\\) cm²",
        "rootCause": "Ring or Cut-Out Area Found Wrongly (Circle Area) — Took the radii away \\((9 − 6 = 3)\\) and stopped; each circle has its own area, so \\(81{\\pi} − 36{\\pi} = 45{\\pi}\\) cm².",
        "remediation": "A ring is the big circle's area minus the small circle's area: π(R × R − r × r), never π × (R − r) squared. Take away every part that is not covered."
      },
      {
        "misconceptionId": "G7-RINGAREA:w5-C",
        "description": "Chose \\(9{\\pi}\\) cm²",
        "rootCause": "Ring or Cut-Out Area Found Wrongly (Circle Area) — Took the radii away and then squared \\((3 × 3 = 9)\\); the coloured ring is the big circle less the centre circle, \\(81{\\pi} − 36{\\pi} = 45{\\pi}\\) cm².",
        "remediation": "A ring is the big circle's area minus the small circle's area: π(R × R − r × r), never π × (R − r) squared. Take away every part that is not covered."
      }
    ]
  },
  {
    "itemId": "w6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Synthesis: rates and measure joined",
    "question": "A grasshopper starts at \\(0\\) and jumps \\(5\\) to the right and then \\(2\\) to the left, over and over. How many hops until it first lands on \\(14\\)?",
    "options": [
      {
        "text": "\\(10\\) hops",
        "correct": false,
        "feedback": "Chose \\(10\\) hops. Divided \\(14\\) by the gain of \\(3\\) for each round and used \\(5\\) full rounds; the grasshopper lands on \\(14\\) sooner, at the 7th hop.",
        "misconceptionId": "G7-ROUND:w6-A"
      },
      {
        "text": "\\(6\\) hops",
        "correct": false,
        "feedback": "Chose \\(6\\) hops. Counted only the three full rounds, which end on \\(9\\); the next hop to the right lands on \\(14\\), which is the 7th hop.",
        "misconceptionId": "G7-COUNT:w6-B"
      },
      {
        "text": "\\(7\\) hops",
        "correct": true,
        "feedback": "Correct. The landing spots are \\(5\\), \\(3\\), \\(8\\), \\(6\\), \\(11\\), \\(9\\) and then \\(14\\), so it first lands on \\(14\\) at the 7th hop."
      },
      {
        "text": "\\(3\\) hops",
        "correct": false,
        "feedback": "Chose \\(3\\) hops. Divided \\(14\\) by \\(5\\) and rounded up; the hops back cost steps too, and the landing spots show that the 7th hop lands on \\(14\\).",
        "misconceptionId": "G7-FENCEPOST:w6-D"
      }
    ],
    "retryHint": "List the landing spot after each hop until you reach \\(14\\).",
    "backward": "No Stage 8 objective covers rates and measure joined; new here.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-ROUND:w6-A",
        "description": "Chose \\(10\\) hops",
        "rootCause": "Rounding or Significant Figures Error — Divided \\(14\\) by the gain of \\(3\\) for each round and used \\(5\\) full rounds; the grasshopper lands on \\(14\\) sooner, at the 7th hop.",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      },
      {
        "misconceptionId": "G7-COUNT:w6-B",
        "description": "Chose \\(6\\) hops",
        "rootCause": "Counting Off-By-One — Counted only the three full rounds, which end on \\(9\\); the next hop to the right lands on \\(14\\), which is the 7th hop.",
        "remediation": "Count with a small case first and decide whether the end points are included."
      },
      {
        "misconceptionId": "G7-FENCEPOST:w6-D",
        "description": "Chose \\(3\\) hops",
        "rootCause": "Fence-Post Miscount (Steps and Items) — Divided \\(14\\) by \\(5\\) and rounded up; the hops back cost steps too, and the landing spots show that the 7th hop lands on \\(14\\).",
        "remediation": "There is one more item than gaps: count = (last − first) ÷ step + 1. Add 1 once, not at both ends."
      }
    ]
  },
  {
    "itemId": "w7",
    "order": 7,
    "cluster": "C2",
    "clusterName": "Work and combined rates",
    "question": "Each of \\(3\\) printers prints \\(20\\) pages a minute. How many pages do the printers print together in \\(4\\) minutes?",
    "options": [
      {
        "text": "\\(240\\) pages",
        "correct": true,
        "feedback": "Correct. In one minute \\(3\\) printers print \\(20 × 3 = 60\\) pages, so in \\(4\\) minutes they print \\(60 × 4 = 240\\) pages."
      },
      {
        "text": "\\(60\\) pages",
        "correct": false,
        "feedback": "Chose \\(60\\) pages. Found what \\(3\\) printers print in one minute \\((20 × 3 = 60)\\) and stopped; they print for \\(4\\) minutes, so \\(60 × 4 = 240\\) pages.",
        "misconceptionId": "G7-TIME:w7-B"
      },
      {
        "text": "\\(80\\) pages",
        "correct": false,
        "feedback": "Chose \\(80\\) pages. Found what one printer prints in \\(4\\) minutes \\((20 × 4 = 80)\\) and forgot the other printers; \\(3\\) printers print \\(20 × 3 = 60\\) pages a minute, so \\(60 × 4 = 240\\) pages.",
        "misconceptionId": "G7-TIME:w7-C"
      },
      {
        "text": "\\(27\\) pages",
        "correct": false,
        "feedback": "Chose \\(27\\) pages. Added the \\(20\\) pages, the \\(3\\) printers and the \\(4\\) minutes; the \\(3\\) printers each print \\(20\\) pages in every minute, so \\(20 × 3 × 4 = 240\\) pages.",
        "misconceptionId": "G7-TIME:w7-D"
      }
    ],
    "retryHint": "Find the pages that \\(3\\) printers print in one minute, then count \\(4\\) minutes.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-TIME:w7-B",
        "description": "Chose \\(60\\) pages",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — Found what \\(3\\) printers print in one minute \\((20 × 3 = 60)\\) and stopped; they print for \\(4\\) minutes, so \\(60 × 4 = 240\\) pages.",
        "remediation": "An hour has 60 minutes, not 100; for time zones add or subtract the difference and say which clock the answer uses."
      },
      {
        "misconceptionId": "G7-TIME:w7-C",
        "description": "Chose \\(80\\) pages",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — Found what one printer prints in \\(4\\) minutes \\((20 × 4 = 80)\\) and forgot the other printers; \\(3\\) printers print \\(20 × 3 = 60\\) pages a minute, so \\(60 × 4 = 240\\) pages.",
        "remediation": "An hour has 60 minutes, not 100; for time zones add or subtract the difference and say which clock the answer uses."
      },
      {
        "misconceptionId": "G7-TIME:w7-D",
        "description": "Chose \\(27\\) pages",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — Added the \\(20\\) pages, the \\(3\\) printers and the \\(4\\) minutes; the \\(3\\) printers each print \\(20\\) pages in every minute, so \\(20 × 3 × 4 = 240\\) pages.",
        "remediation": "An hour has 60 minutes, not 100; for time zones add or subtract the difference and say which clock the answer uses."
      }
    ]
  },
  {
    "itemId": "w8",
    "order": 8,
    "cluster": "C5",
    "clusterName": "Number puzzles",
    "question": "A plant doubles its leaves every week, starting from \\(1\\) leaf. What is the units digit of the number of leaves after \\(7\\) weeks?",
    "options": [
      {
        "text": "units digit \\(7\\)",
        "correct": false,
        "feedback": "Chose units digit \\(7\\). Used the number of weeks as the units digit; the leaf numbers go \\(2\\), \\(4\\), \\(8\\), \\(16\\), \\(32\\) and so on, and week \\(7\\) ends in \\(8\\).",
        "misconceptionId": "G7-UNITSDIGIT:w8-A"
      },
      {
        "text": "units digit \\(8\\)",
        "correct": true,
        "feedback": "Correct. The leaf numbers \\(2\\), \\(4\\), \\(8\\), \\(16\\), \\(32\\), \\(64\\), \\(128\\) end in \\(2\\), \\(4\\), \\(8\\), \\(6\\), \\(2\\), \\(4\\), \\(8\\), so after \\(7\\) weeks the units digit is \\(8\\)."
      },
      {
        "text": "units digit \\(4\\)",
        "correct": false,
        "feedback": "Chose units digit \\(4\\). Multiplied \\(2\\) by \\(7\\) \\((2 × 7 = 14)\\) and kept the \\(4\\); the leaves are doubled seven times, not multiplied by \\(7\\).",
        "misconceptionId": "G7-WRONGOP:w8-C"
      },
      {
        "text": "units digit \\(6\\)",
        "correct": false,
        "feedback": "Chose units digit \\(6\\). Went one place too far in the pattern \\(2\\), \\(4\\), \\(8\\), \\(6\\); week \\(7\\) is the third place of the second round, which is \\(8\\).",
        "misconceptionId": "G7-ROUND:w8-D"
      }
    ],
    "retryHint": "Write the number of leaves after each week and keep only its last digit.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-UNITSDIGIT:w8-A",
        "description": "Chose units digit \\(7\\)",
        "rootCause": "Units Digit Found From the Wrong Digits — Used the number of weeks as the units digit; the leaf numbers go \\(2\\), \\(4\\), \\(8\\), \\(16\\), \\(32\\) and so on, and week \\(7\\) ends in \\(8\\).",
        "remediation": "Only units digits decide the last digit: multiply (or add) the units digits and keep the units digit of that result."
      },
      {
        "misconceptionId": "G7-WRONGOP:w8-C",
        "description": "Chose units digit \\(4\\)",
        "rootCause": "Wrong Operation Substituted — Multiplied \\(2\\) by \\(7\\) \\((2 × 7 = 14)\\) and kept the \\(4\\); the leaves are doubled seven times, not multiplied by \\(7\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G7-ROUND:w8-D",
        "description": "Chose units digit \\(6\\)",
        "rootCause": "Rounding or Significant Figures Error — Went one place too far in the pattern \\(2\\), \\(4\\), \\(8\\), \\(6\\); week \\(7\\) is the third place of the second round, which is \\(8\\).",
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
    "clusterName": "Speed, distance and time",
    "question": "Two cyclists start \\(90\\) km apart and ride towards each other at \\(12\\) km/h and \\(18\\) km/h. After how many hours do they meet?",
    "options": [
      {
        "text": "\\(1.5\\) hours",
        "correct": false,
        "feedback": "Chose \\(1.5\\) hours. Added the speeds, \\(12 + 18 = 30\\) km/h, but divided only half of the gap, \\(45 ÷ 30\\); the two cyclists together must cover the whole \\(90\\) km, so \\(90 ÷ 30 = 3\\) hours.",
        "misconceptionId": "G7-SPEEDDT:d1-A"
      },
      {
        "text": "\\(15\\) hours",
        "correct": false,
        "feedback": "Chose \\(15\\) hours. Used the difference of the speeds, \\(18 − 12 = 6\\) km/h; riding towards each other the speeds add, \\(12 + 18 = 30\\) km/h, and \\(90 ÷ 30 = 3\\) hours.",
        "misconceptionId": "G7-SPEEDDT:d1-B"
      },
      {
        "text": "\\(3\\) hours",
        "correct": true,
        "feedback": "Correct. Each hour the gap shrinks by \\(12 + 18 = 30\\) km, so the cyclists meet after \\(90 ÷ 30 = 3\\) hours."
      },
      {
        "text": "\\(5\\) hours",
        "correct": false,
        "feedback": "Chose \\(5\\) hours. Divided \\(90\\) by the faster speed, \\(90 ÷ 18\\); the slower cyclist closes the gap too, so it shrinks by \\(30\\) km each hour and \\(90 ÷ 30 = 3\\) hours.",
        "misconceptionId": "G7-SPEEDDT:d1-D"
      }
    ],
    "backward": "No Stage 8 objective covers speed, distance and time; new here; fw: Level 3 D13 uses the same idea with a head start.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-SPEEDDT:d1-A",
        "description": "Chose \\(1.5\\) hours",
        "rootCause": "Speed, Distance and Time Relation Misused — Added the speeds, \\(12 + 18 = 30\\) km/h, but divided only half of the gap, \\(45 ÷ 30\\); the two cyclists together must cover the whole \\(90\\) km, so \\(90 ÷ 30 = 3\\) hours.",
        "remediation": "Distance = speed × time, time = distance ÷ speed. Average speed = total distance ÷ total time, never the mean of the speeds. Towards each other, add the speeds; change minutes to hours first."
      },
      {
        "misconceptionId": "G7-SPEEDDT:d1-B",
        "description": "Chose \\(15\\) hours",
        "rootCause": "Speed, Distance and Time Relation Misused — Used the difference of the speeds, \\(18 − 12 = 6\\) km/h; riding towards each other the speeds add, \\(12 + 18 = 30\\) km/h, and \\(90 ÷ 30 = 3\\) hours.",
        "remediation": "Distance = speed × time, time = distance ÷ speed. Average speed = total distance ÷ total time, never the mean of the speeds. Towards each other, add the speeds; change minutes to hours first."
      },
      {
        "misconceptionId": "G7-SPEEDDT:d1-D",
        "description": "Chose \\(5\\) hours",
        "rootCause": "Speed, Distance and Time Relation Misused — Divided \\(90\\) by the faster speed, \\(90 ÷ 18\\); the slower cyclist closes the gap too, so it shrinks by \\(30\\) km each hour and \\(90 ÷ 30 = 3\\) hours.",
        "remediation": "Distance = speed × time, time = distance ÷ speed. Average speed = total distance ÷ total time, never the mean of the speeds. Towards each other, add the speeds; change minutes to hours first."
      }
    ]
  },
  {
    "itemId": "d2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Area scale factors, dissection and nets",
    "question": "Each square of the grid is \\(1\\) cm by \\(1\\) cm. What is the area of the shape ABCDE?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-10 0 308 236\" width=\"308\" height=\"236\" role=\"img\" aria-label=\"A coordinate grid with x from 0 to 8 and y from 0 to 6; point A at (0, 0); point B at (8, 0); point C at (8, 5); point D at (4, 2); point E at (0, 5); the object shape with vertices A, B, C, D, E is drawn.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with x from 0 to 8 and y from 0 to 6; point A at (0, 0); point B at (8, 0); point C at (8, 5); point D at (4, 2); point E at (0, 5); the object shape with vertices A, B, C, D, E is drawn.</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"34\" x2=\"118\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"34\" x2=\"146\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"34\" x2=\"174\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"34\" x2=\"202\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"230\" y1=\"34\" x2=\"230\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"258\" y1=\"34\" x2=\"258\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"202\" x2=\"258\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"174\" x2=\"258\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"146\" x2=\"258\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"258\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"258\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"258\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"258\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<polygon class=\"shape-object\" points=\"34,202 258,202 258,62 146,146 34,62\" fill=\"#1d4ed8\" fill-opacity=\"0.16\" stroke=\"#1d4ed8\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"202\" x2=\"270\" y2=\"202\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"276,202 267,197 267,207\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"34\" y1=\"212\" x2=\"34\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"34,16 29,25 39,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"280\" y=\"222\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">x</text>\n<text class=\"axis-name\" x=\"44\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">y</text>\n<text class=\"xt\" x=\"62\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"90\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"118\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"xt\" x=\"146\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"xt\" x=\"174\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"xt\" x=\"202\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"xt\" x=\"230\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"xt\" x=\"258\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"yt\" x=\"29\" y=\"178\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"yt\" x=\"29\" y=\"150\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"29\" y=\"122\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"yt\" x=\"29\" y=\"94\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"29\" y=\"66\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"yt\" x=\"29\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"origin\" x=\"29\" y=\"217\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<circle class=\"pt\" id=\"pt-A\" cx=\"34\" cy=\"202\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"17\" y=\"220\" text-anchor=\"end\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">A</text>\n<circle class=\"pt\" id=\"pt-B\" cx=\"258\" cy=\"202\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"265\" y=\"220\" text-anchor=\"start\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">B</text>\n<circle class=\"pt\" id=\"pt-C\" cx=\"258\" cy=\"62\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"265\" y=\"54\" text-anchor=\"start\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">C</text>\n<circle class=\"pt\" id=\"pt-D\" cx=\"146\" cy=\"146\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"146\" y=\"168\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">D</text>\n<circle class=\"pt\" id=\"pt-E\" cx=\"34\" cy=\"62\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"17\" y=\"54\" text-anchor=\"end\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">E</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(32\\) cm²",
        "correct": false,
        "feedback": "Chose \\(32\\) cm². Used the height of D, \\(2\\) cm, as the depth of the notch \\((8 × 2 ÷ 2 = 8)\\); the notch is \\(5 − 2 = 3\\) cm deep, so \\(40 − 12 = 28\\) cm².",
        "misconceptionId": "G7-COMPOUND:d2-A"
      },
      {
        "text": "\\(28\\) cm²",
        "correct": true,
        "feedback": "Correct. The \\(8\\) cm by \\(5\\) cm rectangle has area \\(40\\) cm² and the notch is a triangle with base \\(8\\) cm and depth \\(3\\) cm, area \\(8 × 3 ÷ 2 = 12\\) cm², so the shape has area \\(40 − 12 = 28\\) cm²."
      },
      {
        "text": "\\(40\\) cm²",
        "correct": false,
        "feedback": "Chose \\(40\\) cm². Gave the area of the \\(8\\) cm by \\(5\\) cm rectangle round the shape; the notch is not part of the shape, so \\(40 − 12 = 28\\) cm².",
        "misconceptionId": "G7-REPEAT:d2-C"
      },
      {
        "text": "\\(16\\) cm²",
        "correct": false,
        "feedback": "Chose \\(16\\) cm². Took away \\(8 × 3 = 24\\) cm², a whole rectangle; the notch is a triangle with base \\(8\\) cm and depth \\(3\\) cm, half of that, \\(12\\) cm², so \\(40 − 12 = 28\\) cm².",
        "misconceptionId": "G7-TRIHALF:d2-D"
      }
    ],
    "backward": "Chapter 8 shapes and nets: the area of a shape found by cutting it up or taking a piece away.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-COMPOUND:d2-A",
        "description": "Chose \\(32\\) cm²",
        "rootCause": "Compound Shape Part Added or Taken Away Wrongly (Area) — Used the height of D, \\(2\\) cm, as the depth of the notch \\((8 × 2 ÷ 2 = 8)\\); the notch is \\(5 − 2 = 3\\) cm deep, so \\(40 − 12 = 28\\) cm².",
        "remediation": "Sketch the shape: a part that sits outside is added, a part cut out is taken away. Find each part's area before adding or subtracting."
      },
      {
        "misconceptionId": "G7-REPEAT:d2-C",
        "description": "Chose \\(40\\) cm²",
        "rootCause": "Repeating Pattern Position Miscounted — Gave the area of the \\(8\\) cm by \\(5\\) cm rectangle round the shape; the notch is not part of the shape, so \\(40 − 12 = 28\\) cm².",
        "remediation": "Divide the position by the length of the group; the remainder says how far into the next group to count (remainder 0 means the last item)."
      },
      {
        "misconceptionId": "G7-TRIHALF:d2-D",
        "description": "Chose \\(16\\) cm²",
        "rootCause": "Triangle Area Not Halved, or Halved Twice — Took away \\(8 × 3 = 24\\) cm², a whole rectangle; the notch is a triangle with base \\(8\\) cm and depth \\(3\\) cm, half of that, \\(12\\) cm², so \\(40 − 12 = 28\\) cm².",
        "remediation": "A triangle is half of the rectangle with the same base and height: base × height ÷ 2, halving once."
      }
    ]
  },
  {
    "itemId": "d3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Work and combined rates",
    "question": "Two taps fill a tank. How many minutes do they take with both taps open? Rates: tap A \\(20\\) minutes, tap B \\(30\\) minutes",
    "options": [
      {
        "text": "\\(25\\) minutes",
        "correct": false,
        "feedback": "Chose \\(25\\) minutes. Took the mean of \\(20\\) and \\(30\\) minutes; two taps together fill the tank faster than the quicker tap alone, so times are not averaged. In one minute they fill \\(\\frac{1}{20} + \\frac{1}{30} = \\frac{1}{12}\\) of the tank, so \\(12\\) minutes.",
        "misconceptionId": "G7-WRONGOP:d3-A"
      },
      {
        "text": "\\(50\\) minutes",
        "correct": false,
        "feedback": "Chose \\(50\\) minutes. Added the \\(20\\) minutes and the \\(30\\) minutes; both taps together take less time than either alone, because the rates add: \\(\\frac{1}{20} + \\frac{1}{30} = \\frac{1}{12}\\) of the tank a minute, so \\(12\\) minutes.",
        "misconceptionId": "G7-WORKRATE:d3-B"
      },
      {
        "text": "\\(10\\) minutes",
        "correct": false,
        "feedback": "Chose \\(10\\) minutes. Halved the quicker tap's \\(20\\) minutes \\((20 ÷ 2 = 10)\\), as if both taps were as quick as tap A; tap B is slower, so the two taps fill \\(\\frac{1}{20} + \\frac{1}{30} = \\frac{1}{12}\\) of the tank a minute and take \\(12\\) minutes.",
        "misconceptionId": "G7-WORKRATE:d3-C"
      },
      {
        "text": "\\(12\\) minutes",
        "correct": true,
        "feedback": "Correct. In one minute tap A fills \\(\\frac{1}{20}\\) of the tank and tap B fills \\(\\frac{1}{30}\\), so together they fill \\(\\frac{3}{60} + \\frac{2}{60} = \\frac{5}{60} = \\frac{1}{12}\\) of the tank a minute, and the whole tank takes \\(12\\) minutes."
      }
    ],
    "backward": "No Stage 8 objective covers work and combined rates; new here.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-WRONGOP:d3-A",
        "description": "Chose \\(25\\) minutes",
        "rootCause": "Wrong Operation Substituted — Took the mean of \\(20\\) and \\(30\\) minutes; two taps together fill the tank faster than the quicker tap alone, so times are not averaged.",
        "remediation": "In one minute they fill \\(\\frac{1}{20} + \\frac{1}{30} = \\frac{1}{12}\\) of the tank, so \\(12\\) minutes."
      },
      {
        "misconceptionId": "G7-WORKRATE:d3-B",
        "description": "Chose \\(50\\) minutes",
        "rootCause": "Combined Work Rate Misused (Work and Time) — Added the \\(20\\) minutes and the \\(30\\) minutes; both taps together take less time than either alone, because the rates add: \\(\\frac{1}{20} + \\frac{1}{30} = \\frac{1}{12}\\) of the tank a minute, so \\(12\\) minutes.",
        "remediation": "Find the work of one worker in one day (or the part of the job each does in a day), add the rates, then divide the whole job by the total rate."
      },
      {
        "misconceptionId": "G7-WORKRATE:d3-C",
        "description": "Chose \\(10\\) minutes",
        "rootCause": "Combined Work Rate Misused (Work and Time) — Halved the quicker tap's \\(20\\) minutes \\((20 ÷ 2 = 10)\\), as if both taps were as quick as tap A; tap B is slower, so the two taps fill \\(\\frac{1}{20} + \\frac{1}{30} = \\frac{1}{12}\\) of the tank a minute and take \\(12\\) minutes.",
        "remediation": "Find the work of one worker in one day (or the part of the job each does in a day), add the rates, then divide the whole job by the total rate."
      }
    ]
  },
  {
    "itemId": "d4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Number puzzles",
    "question": "A game multiplies the score by \\(7\\) every round, starting from \\(1\\). What is the units digit of the score after \\(12\\) rounds?",
    "options": [
      {
        "text": "units digit \\(1\\)",
        "correct": true,
        "feedback": "Correct. The last digits go \\(7\\), \\(9\\), \\(3\\), \\(1\\) and then repeat every \\(4\\) rounds; \\(12\\) rounds is exactly \\(3\\) rounds of the pattern, so the units digit is \\(1\\)."
      },
      {
        "text": "units digit \\(7\\)",
        "correct": false,
        "feedback": "Chose units digit \\(7\\). Took the leftover \\(0\\) after \\(12 ÷ 4\\) as the start of the pattern; a leftover of \\(0\\) means the last digit of the pattern, which is \\(1\\).",
        "misconceptionId": "G7-UNITSDIGIT:d4-B"
      },
      {
        "text": "units digit \\(3\\)",
        "correct": false,
        "feedback": "Chose units digit \\(3\\). Used the number of full patterns \\((12 ÷ 4 = 3)\\) as the place in the pattern; what matters is the leftover after dividing by \\(4\\), which is \\(0\\).",
        "misconceptionId": "G7-REMAINDER:d4-C"
      },
      {
        "text": "units digit \\(2\\)",
        "correct": false,
        "feedback": "Chose units digit \\(2\\). Took the last digit of the number of rounds \\((12)\\); the units digit comes from the pattern \\(7\\), \\(9\\), \\(3\\), \\(1\\) of last digits.",
        "misconceptionId": "G7-UNITSDIGIT:d4-D"
      }
    ],
    "backward": "Chapter 1 digits and place value, here to find the last digit.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-UNITSDIGIT:d4-B",
        "description": "Chose units digit \\(7\\)",
        "rootCause": "Units Digit Found From the Wrong Digits — Took the leftover \\(0\\) after \\(12 ÷ 4\\) as the start of the pattern; a leftover of \\(0\\) means the last digit of the pattern, which is \\(1\\).",
        "remediation": "Only units digits decide the last digit: multiply (or add) the units digits and keep the units digit of that result."
      },
      {
        "misconceptionId": "G7-REMAINDER:d4-C",
        "description": "Chose units digit \\(3\\)",
        "rootCause": "Remainder Dropped or Misplaced (Division) — Used the number of full patterns \\((12 ÷ 4 = 3)\\) as the place in the pattern; what matters is the leftover after dividing by \\(4\\), which is \\(0\\).",
        "remediation": "Write the whole-number answer, then the leftover as r; decide from the story whether the leftover needs one more group."
      },
      {
        "misconceptionId": "G7-UNITSDIGIT:d4-D",
        "description": "Chose units digit \\(2\\)",
        "rootCause": "Units Digit Found From the Wrong Digits — Took the last digit of the number of rounds \\((12)\\); the units digit comes from the pattern \\(7\\), \\(9\\), \\(3\\), \\(1\\) of last digits.",
        "remediation": "Only units digits decide the last digit: multiply (or add) the units digits and keep the units digit of that result."
      }
    ]
  },
  {
    "itemId": "d5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Circle area, sectors and rings",
    "question": "Binu's round rug has a radius of \\(3\\) m. A new rug has twice the radius. How much more area does the new rug cover, in terms of \\({\\pi}\\)?",
    "options": [
      {
        "text": "\\(9{\\pi}\\) m²",
        "correct": false,
        "feedback": "Chose \\(9{\\pi}\\) m². Doubled the area \\((18{\\pi} − 9{\\pi} = 9{\\pi})\\) as if the area doubles with the radius; the new radius is \\(6\\) m, so the new area is \\(6 × 6 = 36{\\pi}\\) and the extra is \\(36{\\pi} − 9{\\pi} = 27{\\pi}\\) m².",
        "misconceptionId": "G7-AREASCALE:d5-A"
      },
      {
        "text": "\\(36{\\pi}\\) m²",
        "correct": false,
        "feedback": "Chose \\(36{\\pi}\\) m². Gave the area of the new rug \\((6 × 6 = 36)\\) and not how much more; take away the old rug's \\(9{\\pi}\\): \\(36{\\pi} − 9{\\pi} = 27{\\pi}\\) m².",
        "misconceptionId": "G7-WRONGQ:d5-B"
      },
      {
        "text": "\\(27{\\pi}\\) m²",
        "correct": true,
        "feedback": "Correct. The old rug is \\(3 × 3 = 9{\\pi}\\) m². Twice the radius is \\(6\\) m, so the new rug is \\(6 × 6 = 36{\\pi}\\) m², and it covers \\(36{\\pi} − 9{\\pi} = 27{\\pi}\\) m² more."
      },
      {
        "text": "\\(3{\\pi}\\) m²",
        "correct": false,
        "feedback": "Chose \\(3{\\pi}\\) m². Took the radii away \\((6 − 3 = 3)\\) and used that; the rugs cover \\(9{\\pi}\\) and \\(36{\\pi}\\) m², so the extra is \\(36{\\pi} − 9{\\pi} = 27{\\pi}\\) m².",
        "misconceptionId": "G7-RINGAREA:d5-D"
      }
    ],
    "backward": "No Stage 8 objective covers circle area; new here.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-AREASCALE:d5-A",
        "description": "Chose \\(9{\\pi}\\) m²",
        "rootCause": "Area Scaled Like a Length (Enlargement Scale) — Doubled the area \\((18{\\pi} − 9{\\pi} = 9{\\pi})\\) as if the area doubles with the radius; the new radius is \\(6\\) m, so the new area is \\(6 × 6 = 36{\\pi}\\) and the extra is \\(36{\\pi} − 9{\\pi} = 27{\\pi}\\) m².",
        "remediation": "When every length is multiplied by k, the area is multiplied by k × k. Twice the radius gives four times the area."
      },
      {
        "misconceptionId": "G7-WRONGQ:d5-B",
        "description": "Chose \\(36{\\pi}\\) m²",
        "rootCause": "Wrong Value Reported — Gave the area of the new rug \\((6 × 6 = 36)\\) and not how much more; take away the old rug's \\(9{\\pi}\\): \\(36{\\pi} − 9{\\pi} = 27{\\pi}\\) m².",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G7-RINGAREA:d5-D",
        "description": "Chose \\(3{\\pi}\\) m²",
        "rootCause": "Ring or Cut-Out Area Found Wrongly (Circle Area) — Took the radii away \\((6 − 3 = 3)\\) and used that; the rugs cover \\(9{\\pi}\\) and \\(36{\\pi}\\) m², so the extra is \\(36{\\pi} − 9{\\pi} = 27{\\pi}\\) m².",
        "remediation": "A ring is the big circle's area minus the small circle's area: π(R × R − r × r), never π × (R − r) squared. Take away every part that is not covered."
      }
    ]
  },
  {
    "itemId": "d6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Synthesis: rates and measure joined",
    "question": "A mural is \\(3\\) m by \\(4\\) m. A copy has every length tripled. Paint covers \\(2\\) m² for each litre. How many litres does the copy need?",
    "options": [
      {
        "text": "\\(18\\) litres",
        "correct": false,
        "feedback": "Chose \\(18\\) litres. Found \\(6\\) litres for the original and multiplied by the length factor \\(3\\); the area grows by \\(3 × 3 = 9\\), so the copy needs \\(6 × 9 = 54\\) litres.",
        "misconceptionId": "G7-FACTORS:d6-A"
      },
      {
        "text": "\\(48\\) litres",
        "correct": false,
        "feedback": "Chose \\(48\\) litres. Took the \\(6\\) litres for the original mural away from the \\(54\\) litres \\((54 − 6)\\); the question asks for all the paint the copy needs, which is \\(108 ÷ 2 = 54\\) litres.",
        "misconceptionId": "G7-WRONGQ:d6-B"
      },
      {
        "text": "\\(108\\) litres",
        "correct": false,
        "feedback": "Chose \\(108\\) litres. Stopped at the area of the copy in m²; each litre covers \\(2\\) m², so the copy needs \\(108 ÷ 2 = 54\\) litres.",
        "misconceptionId": "G7-PIVALUE:d6-C"
      },
      {
        "text": "\\(54\\) litres",
        "correct": true,
        "feedback": "Correct. The copy is \\(9\\) m by \\(12\\) m, so its area is \\(9 × 12 = 108\\) m², and \\(108 ÷ 2 = 54\\) litres."
      }
    ],
    "backward": "No Stage 8 objective covers rates and measure joined; new here.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-FACTORS:d6-A",
        "description": "Chose \\(18\\) litres",
        "rootCause": "Factor Left Off the List (or a Non-factor Added) — Found \\(6\\) litres for the original and multiplied by the length factor \\(3\\); the area grows by \\(3 × 3 = 9\\), so the copy needs \\(6 × 9 = 54\\) litres.",
        "remediation": "List factors in pairs (1 × 20, 2 × 10, 4 × 5); a factor divides exactly, with nothing left over."
      },
      {
        "misconceptionId": "G7-WRONGQ:d6-B",
        "description": "Chose \\(48\\) litres",
        "rootCause": "Wrong Value Reported — Took the \\(6\\) litres for the original mural away from the \\(54\\) litres \\((54 − 6)\\); the question asks for all the paint the copy needs, which is \\(108 ÷ 2 = 54\\) litres.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G7-PIVALUE:d6-C",
        "description": "Chose \\(108\\) litres",
        "rootCause": "Wrong Value of Pi or Last Step Missing (Circle Area) — Stopped at the area of the copy in m²; each litre covers \\(2\\) m², so the copy needs \\(108 ÷ 2 = 54\\) litres.",
        "remediation": "Use the value of π the question gives, then finish the last step: cost = area × rate, litres = area ÷ cover."
      }
    ]
  },
  {
    "itemId": "d7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Speed, distance and time",
    "question": "A coach makes one stop on its trip. What is its speed after the stop? Table: Columns time, distance; \\(1\\) hour — \\(60\\) km; \\(2\\) hours — \\(120\\) km; \\(3\\) hours — \\(120\\) km; \\(5\\) hours — \\(220\\) km",
    "options": [
      {
        "text": "\\(50\\) km/h",
        "correct": true,
        "feedback": "Correct. The distance stays at \\(120\\) km from \\(2\\) hours to \\(3\\) hours, so that hour is the stop. From \\(3\\) hours to \\(5\\) hours the coach goes \\(220 − 120 = 100\\) km in \\(2\\) hours, so its speed is \\(100 ÷ 2 = 50\\) km/h."
      },
      {
        "text": "\\(100\\) km/h",
        "correct": false,
        "feedback": "Chose \\(100\\) km/h. Found the \\(100\\) km after the stop and did not divide by the \\(2\\) hours it took; \\(100 ÷ 2 = 50\\) km/h.",
        "misconceptionId": "G7-TIME:d7-B"
      },
      {
        "text": "\\(44\\) km/h",
        "correct": false,
        "feedback": "Chose \\(44\\) km/h. Divided the whole \\(220\\) km by the whole \\(5\\) hours; the question asks only for the stretch after the stop, \\(220 − 120 = 100\\) km in \\(2\\) hours, which is \\(50\\) km/h.",
        "misconceptionId": "G7-WRONGQ:d7-C"
      },
      {
        "text": "\\(60\\) km/h",
        "correct": false,
        "feedback": "Chose \\(60\\) km/h. Read the speed of the first hour; after the stop the coach goes \\(100\\) km in \\(2\\) hours, which is \\(50\\) km/h.",
        "misconceptionId": "G7-SPEEDDT:d7-D"
      }
    ],
    "backward": "No Stage 8 objective covers speed, distance and time; new here.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-TIME:d7-B",
        "description": "Chose \\(100\\) km/h",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — Found the \\(100\\) km after the stop and did not divide by the \\(2\\) hours it took; \\(100 ÷ 2 = 50\\) km/h.",
        "remediation": "An hour has 60 minutes, not 100; for time zones add or subtract the difference and say which clock the answer uses."
      },
      {
        "misconceptionId": "G7-WRONGQ:d7-C",
        "description": "Chose \\(44\\) km/h",
        "rootCause": "Wrong Value Reported — Divided the whole \\(220\\) km by the whole \\(5\\) hours; the question asks only for the stretch after the stop, \\(220 − 120 = 100\\) km in \\(2\\) hours, which is \\(50\\) km/h.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G7-SPEEDDT:d7-D",
        "description": "Chose \\(60\\) km/h",
        "rootCause": "Speed, Distance and Time Relation Misused — Read the speed of the first hour; after the stop the coach goes \\(100\\) km in \\(2\\) hours, which is \\(50\\) km/h.",
        "remediation": "Distance = speed × time, time = distance ÷ speed. Average speed = total distance ÷ total time, never the mean of the speeds. Towards each other, add the speeds; change minutes to hours first."
      }
    ]
  },
  {
    "itemId": "d8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Area scale factors, dissection and nets",
    "question": "Each square of the grid is \\(1\\) cm by \\(1\\) cm. D and E are the midpoints of AC and BC. What is the area of the trapezoid ABED?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-10 0 308 236\" width=\"308\" height=\"236\" role=\"img\" aria-label=\"A coordinate grid with x from 0 to 8 and y from 0 to 6; point A at (0, 0); point B at (8, 0); point C at (4, 6); point D at (2, 3); point E at (6, 3); segment DE is drawn; the object shape with vertices A, B, C is drawn.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with x from 0 to 8 and y from 0 to 6; point A at (0, 0); point B at (8, 0); point C at (4, 6); point D at (2, 3); point E at (6, 3); segment DE is drawn; the object shape with vertices A, B, C is drawn.</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"34\" x2=\"118\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"34\" x2=\"146\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"34\" x2=\"174\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"34\" x2=\"202\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"230\" y1=\"34\" x2=\"230\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"258\" y1=\"34\" x2=\"258\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"202\" x2=\"258\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"174\" x2=\"258\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"146\" x2=\"258\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"258\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"258\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"258\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"258\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<polygon class=\"shape-object\" points=\"34,202 258,202 146,34\" fill=\"#1d4ed8\" fill-opacity=\"0.16\" stroke=\"#1d4ed8\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"202\" x2=\"270\" y2=\"202\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"276,202 267,197 267,207\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"34\" y1=\"212\" x2=\"34\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"34,16 29,25 39,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"280\" y=\"222\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">x</text>\n<text class=\"axis-name\" x=\"44\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">y</text>\n<text class=\"xt\" x=\"62\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"90\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"118\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"xt\" x=\"146\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"xt\" x=\"174\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"xt\" x=\"202\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"xt\" x=\"230\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"xt\" x=\"258\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"yt\" x=\"29\" y=\"178\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"yt\" x=\"29\" y=\"150\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"29\" y=\"122\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"yt\" x=\"29\" y=\"94\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"29\" y=\"66\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"yt\" x=\"29\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"origin\" x=\"29\" y=\"217\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<line class=\"segment\" x1=\"90\" y1=\"118\" x2=\"202\" y2=\"118\" stroke=\"#1f2937\" stroke-width=\"2.5\"/>\n<circle class=\"pt\" id=\"pt-A\" cx=\"34\" cy=\"202\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"17\" y=\"220\" text-anchor=\"end\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">A</text>\n<circle class=\"pt\" id=\"pt-B\" cx=\"258\" cy=\"202\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"265\" y=\"220\" text-anchor=\"start\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">B</text>\n<circle class=\"pt\" id=\"pt-C\" cx=\"146\" cy=\"34\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"146\" y=\"23\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">C</text>\n<circle class=\"pt\" id=\"pt-D\" cx=\"90\" cy=\"118\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"81\" y=\"123\" text-anchor=\"end\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">D</text>\n<circle class=\"pt\" id=\"pt-E\" cx=\"202\" cy=\"118\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"211\" y=\"123\" text-anchor=\"start\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">E</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(12\\) cm²",
        "correct": false,
        "feedback": "Chose \\(12\\) cm². Halved the area of triangle ABC \\((24 ÷ 2)\\); halving the sides makes the small triangle CDE a quarter of the area, \\(24 ÷ 4 = 6\\) cm², so the trapezoid is \\(24 − 6 = 18\\) cm².",
        "misconceptionId": "G7-TRIHALF:d8-A"
      },
      {
        "text": "\\(18\\) cm²",
        "correct": true,
        "feedback": "Correct. Triangle ABC has area \\(8 × 6 ÷ 2 = 24\\) cm². Triangle CDE has sides half as long, so its area is \\(24 ÷ 4 = 6\\) cm², and the trapezoid has area \\(24 − 6 = 18\\) cm²."
      },
      {
        "text": "\\(6\\) cm²",
        "correct": false,
        "feedback": "Chose \\(6\\) cm². Gave the area of the small triangle CDE \\((24 ÷ 4)\\); the trapezoid is the rest of triangle ABC, so \\(24 − 6 = 18\\) cm².",
        "misconceptionId": "G7-OTHER:d8-C"
      },
      {
        "text": "\\(30\\) cm²",
        "correct": false,
        "feedback": "Chose \\(30\\) cm². Added the small triangle to the whole triangle \\((24 + 6)\\); the trapezoid is what is left after the small triangle is taken away, so \\(24 − 6 = 18\\) cm².",
        "misconceptionId": "G7-WRONGQ:d8-D"
      }
    ],
    "backward": "Chapter 5 ratio and scale: similar shapes have their lengths in the same ratio; fw: Level 4 D2 joins midpoints again and again.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-TRIHALF:d8-A",
        "description": "Chose \\(12\\) cm²",
        "rootCause": "Triangle Area Not Halved, or Halved Twice — Halved the area of triangle ABC \\((24 ÷ 2)\\); halving the sides makes the small triangle CDE a quarter of the area, \\(24 ÷ 4 = 6\\) cm², so the trapezoid is \\(24 − 6 = 18\\) cm².",
        "remediation": "A triangle is half of the rectangle with the same base and height: base × height ÷ 2, halving once."
      },
      {
        "misconceptionId": "G7-OTHER:d8-C",
        "description": "Chose \\(6\\) cm²",
        "rootCause": "Not Yet Grouped (Grade 7) — Gave the area of the small triangle CDE \\((24 ÷ 4)\\); the trapezoid is the rest of triangle ABC, so \\(24 − 6 = 18\\) cm².",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G7-WRONGQ:d8-D",
        "description": "Chose \\(30\\) cm²",
        "rootCause": "Wrong Value Reported — Added the small triangle to the whole triangle \\((24 + 6)\\); the trapezoid is what is left after the small triangle is taken away, so \\(24 − 6 = 18\\) cm².",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      }
    ]
  },
  {
    "itemId": "d9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Work and combined rates",
    "question": "Six workers pack \\(360\\) boxes in \\(5\\) days. At the same rate, how many boxes do \\(9\\) workers pack in \\(4\\) days?",
    "options": [
      {
        "text": "\\(432\\) boxes",
        "correct": true,
        "feedback": "Correct. One worker packs \\(360 ÷ 6 ÷ 5 = 12\\) boxes a day, so \\(9\\) workers in \\(4\\) days pack \\(9 × 4 × 12 = 432\\) boxes."
      },
      {
        "text": "\\(288\\) boxes",
        "correct": false,
        "feedback": "Chose \\(288\\) boxes. Changed the days from \\(5\\) to \\(4\\) but kept the \\(6\\) workers \\((360 × 4 ÷ 5 = 288)\\); there are \\(9\\) workers, and one worker packs \\(12\\) boxes a day, so \\(9 × 4 × 12 = 432\\) boxes.",
        "misconceptionId": "G7-WORKRATE:d9-B"
      },
      {
        "text": "\\(156\\) boxes",
        "correct": false,
        "feedback": "Chose \\(156\\) boxes. Added the \\(9\\) workers and the \\(4\\) days \\((9 + 4 = 13)\\) and multiplied by \\(12\\) boxes; each of the \\(9\\) workers packs \\(12\\) boxes on each of the \\(4\\) days, so \\(9 × 4 × 12 = 432\\) boxes.",
        "misconceptionId": "G7-WORKRATE:d9-C"
      },
      {
        "text": "\\(540\\) boxes",
        "correct": false,
        "feedback": "Chose \\(540\\) boxes. Changed the workers from \\(6\\) to \\(9\\) but kept the \\(5\\) days \\((360 × 9 ÷ 6 = 540)\\); the \\(9\\) workers work only \\(4\\) days, and one worker packs \\(12\\) boxes a day, so \\(9 × 4 × 12 = 432\\) boxes.",
        "misconceptionId": "G7-WORKRATE:d9-D"
      }
    ],
    "backward": "No Stage 8 objective covers work rates; new here.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-WORKRATE:d9-B",
        "description": "Chose \\(288\\) boxes",
        "rootCause": "Combined Work Rate Misused (Work and Time) — Changed the days from \\(5\\) to \\(4\\) but kept the \\(6\\) workers \\((360 × 4 ÷ 5 = 288)\\); there are \\(9\\) workers, and one worker packs \\(12\\) boxes a day, so \\(9 × 4 × 12 = 432\\) boxes.",
        "remediation": "Find the work of one worker in one day (or the part of the job each does in a day), add the rates, then divide the whole job by the total rate."
      },
      {
        "misconceptionId": "G7-WORKRATE:d9-C",
        "description": "Chose \\(156\\) boxes",
        "rootCause": "Combined Work Rate Misused (Work and Time) — Added the \\(9\\) workers and the \\(4\\) days \\((9 + 4 = 13)\\) and multiplied by \\(12\\) boxes; each of the \\(9\\) workers packs \\(12\\) boxes on each of the \\(4\\) days, so \\(9 × 4 × 12 = 432\\) boxes.",
        "remediation": "Find the work of one worker in one day (or the part of the job each does in a day), add the rates, then divide the whole job by the total rate."
      },
      {
        "misconceptionId": "G7-WORKRATE:d9-D",
        "description": "Chose \\(540\\) boxes",
        "rootCause": "Combined Work Rate Misused (Work and Time) — Changed the workers from \\(6\\) to \\(9\\) but kept the \\(5\\) days \\((360 × 9 ÷ 6 = 540)\\); the \\(9\\) workers work only \\(4\\) days, and one worker packs \\(12\\) boxes a day, so \\(9 × 4 × 12 = 432\\) boxes.",
        "remediation": "Find the work of one worker in one day (or the part of the job each does in a day), add the rates, then divide the whole job by the total rate."
      }
    ]
  },
  {
    "itemId": "d10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Number puzzles",
    "question": "A camp counts three groups every day. Each later day's counts are day \\(1\\)'s counts times one whole number. How many people are in group \\(2\\) on day \\(3\\)? Table: Columns group \\(1\\), group \\(2\\), group \\(3\\); Day \\(1\\) — \\(8\\), \\(15\\), \\(17\\); Day \\(3\\) — \\(24\\), ☐, \\(51\\)",
    "options": [
      {
        "text": "\\(31\\) people",
        "correct": false,
        "feedback": "Chose \\(31\\) people. Added the same amount to every group (\\(8\\) to \\(24\\) is \\(16\\) more, so \\(15 + 16 = 31\\)); the counts are multiplied, not added to.",
        "misconceptionId": "G7-FENCEPOST:d10-A"
      },
      {
        "text": "\\(45\\) people",
        "correct": true,
        "feedback": "Correct. Day \\(3\\) has \\(24\\) where day \\(1\\) has \\(8\\), so the multiplier is \\(3\\); group \\(2\\) has \\(15 × 3 = 45\\) people."
      },
      {
        "text": "\\(30\\) people",
        "correct": false,
        "feedback": "Chose \\(30\\) people. Doubled \\(15\\); the multiplier is \\(24 ÷ 8 = 3\\), not \\(2\\).",
        "misconceptionId": "G7-OTHER:d10-C"
      },
      {
        "text": "\\(51\\) people",
        "correct": false,
        "feedback": "Chose \\(51\\) people. Copied the number printed for group \\(3\\) on day \\(3\\); group \\(2\\) is the blank, found by the same multiplier.",
        "misconceptionId": "G7-OTHER:d10-D"
      }
    ],
    "backward": "No Stage 8 objective covers number puzzles; new here.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-FENCEPOST:d10-A",
        "description": "Chose \\(31\\) people",
        "rootCause": "Fence-Post Miscount (Steps and Items) — Added the same amount to every group (\\(8\\) to \\(24\\) is \\(16\\) more, so \\(15 + 16 = 31\\)); the counts are multiplied, not added to.",
        "remediation": "There is one more item than gaps: count = (last − first) ÷ step + 1. Add 1 once, not at both ends."
      },
      {
        "misconceptionId": "G7-OTHER:d10-C",
        "description": "Chose \\(30\\) people",
        "rootCause": "Not Yet Grouped (Grade 7) — Doubled \\(15\\); the multiplier is \\(24 ÷ 8 = 3\\), not \\(2\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G7-OTHER:d10-D",
        "description": "Chose \\(51\\) people",
        "rootCause": "Not Yet Grouped (Grade 7) — Copied the number printed for group \\(3\\) on day \\(3\\); group \\(2\\) is the blank, found by the same multiplier.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "d11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Circle area, sectors and rings",
    "question": "A round rangoli has a radius of \\(6\\) cm. A red sector has an angle of \\(120\\)° between its two radii. What is the area of the sector, in terms of \\({\\pi}\\)?",
    "options": [
      {
        "text": "\\(36{\\pi}\\) cm²",
        "correct": false,
        "feedback": "Chose \\(36{\\pi}\\) cm². Gave the whole circle \\((6 × 6 = 36)\\) with no fraction; the sector is \\(120 ÷ 360 = \\frac{1}{3}\\) of it, \\(36 ÷ 3 = 12\\), so the area is \\(12{\\pi}\\) cm².",
        "misconceptionId": "G7-SECTORFRAC:d11-A"
      },
      {
        "text": "\\(24{\\pi}\\) cm²",
        "correct": false,
        "feedback": "Chose \\(24{\\pi}\\) cm². Found the part outside the sector (\\(\\frac{2}{3}\\) of \\(36{\\pi}\\)); the sector is \\(120 ÷ 360 = \\frac{1}{3}\\) of the circle, so the area is \\(12{\\pi}\\) cm².",
        "misconceptionId": "G7-SECTORFRAC:d11-B"
      },
      {
        "text": "\\(4{\\pi}\\) cm²",
        "correct": false,
        "feedback": "Chose \\(4{\\pi}\\) cm². Took \\(\\frac{1}{3}\\) of the radius before squaring (\\(6 ÷ 3 = 2\\), \\(2 × 2 = 4\\)); take \\(\\frac{1}{3}\\) of the area instead, \\(36 ÷ 3 = 12\\), so the area is \\(12{\\pi}\\) cm².",
        "misconceptionId": "G7-WRONGOP:d11-C"
      },
      {
        "text": "\\(12{\\pi}\\) cm²",
        "correct": true,
        "feedback": "Correct. The whole circle is \\(6 × 6 = 36{\\pi}\\) cm². The angle \\(120\\)° is \\(120 ÷ 360 = \\frac{1}{3}\\) of a full turn, so the sector is \\(36{\\pi} ÷ 3 = 12{\\pi}\\) cm²."
      }
    ],
    "backward": "No Stage 8 objective covers circle area; new here.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-SECTORFRAC:d11-A",
        "description": "Chose \\(36{\\pi}\\) cm²",
        "rootCause": "Sector Part of the Circle Left Out (Circle Area) — Gave the whole circle \\((6 × 6 = 36)\\) with no fraction; the sector is \\(120 ÷ 360 = \\frac{1}{3}\\) of it, \\(36 ÷ 3 = 12\\), so the area is \\(12{\\pi}\\) cm².",
        "remediation": "A sector of angle a° is a ÷ 360 of the whole circle; a quarter ring is a quarter of the ring."
      },
      {
        "misconceptionId": "G7-SECTORFRAC:d11-B",
        "description": "Chose \\(24{\\pi}\\) cm²",
        "rootCause": "Sector Part of the Circle Left Out (Circle Area) — Found the part outside the sector (\\(\\frac{2}{3}\\) of \\(36{\\pi}\\)); the sector is \\(120 ÷ 360 = \\frac{1}{3}\\) of the circle, so the area is \\(12{\\pi}\\) cm².",
        "remediation": "A sector of angle a° is a ÷ 360 of the whole circle; a quarter ring is a quarter of the ring."
      },
      {
        "misconceptionId": "G7-WRONGOP:d11-C",
        "description": "Chose \\(4{\\pi}\\) cm²",
        "rootCause": "Wrong Operation Substituted — Took \\(\\frac{1}{3}\\) of the radius before squaring (\\(6 ÷ 3 = 2\\), \\(2 × 2 = 4\\)); take \\(\\frac{1}{3}\\) of the area instead, \\(36 ÷ 3 = 12\\), so the area is \\(12{\\pi}\\) cm².",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "d12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Synthesis: rates and measure joined",
    "question": "A path is a ring with outer radius \\(9\\) m and inner radius \\(5\\) m. One worker lays \\(11\\) m² an hour. Use \\({\\pi} = \\frac{22}{7}\\). How many hours does the worker need?",
    "options": [
      {
        "text": "\\(14\\) hours",
        "correct": false,
        "feedback": "Chose \\(14\\) hours. Took one circle of radius \\(7\\) m, the middle of the two radii (\\(7 × 7 × \\frac{22}{7} = 154\\) m²); a ring is the big circle take away the small circle, \\(176\\) m², so the time is \\(176 ÷ 11 = 16\\) hours.",
        "misconceptionId": "G7-TIME:d12-A"
      },
      {
        "text": "\\(64\\) hours",
        "correct": false,
        "feedback": "Chose \\(64\\) hours. Used the diameters \\(18\\) m and \\(10\\) m as the radii; the radii are \\(9\\) m and \\(5\\) m, so the area is \\(176\\) m² and the time is \\(176 ÷ 11 = 16\\) hours.",
        "misconceptionId": "G7-TIME:d12-B"
      },
      {
        "text": "\\(16\\) hours",
        "correct": true,
        "feedback": "Correct. The ring area is \\((9 × 9 − 5 × 5) × \\frac{22}{7} = 56 × \\frac{22}{7} = 176\\) m², and \\(176 ÷ 11 = 16\\) hours."
      },
      {
        "text": "\\(56\\) hours",
        "correct": false,
        "feedback": "Chose \\(56\\) hours. Added the two radii and squared the sum (\\(14 × 14 × \\frac{22}{7} = 616\\) m²); a ring is the big circle take away the small circle, \\(176\\) m², so the time is \\(176 ÷ 11 = 16\\) hours.",
        "misconceptionId": "G7-TIME:d12-D"
      }
    ],
    "backward": "No Stage 8 objective covers rates and measure joined; new here; fw: Level 3 D18 times two workers on a ring.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-TIME:d12-A",
        "description": "Chose \\(14\\) hours",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — Took one circle of radius \\(7\\) m, the middle of the two radii (\\(7 × 7 × \\frac{22}{7} = 154\\) m²); a ring is the big circle take away the small circle, \\(176\\) m², so the time is \\(176 ÷ 11 = 16\\) hours.",
        "remediation": "An hour has 60 minutes, not 100; for time zones add or subtract the difference and say which clock the answer uses."
      },
      {
        "misconceptionId": "G7-TIME:d12-B",
        "description": "Chose \\(64\\) hours",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — Used the diameters \\(18\\) m and \\(10\\) m as the radii; the radii are \\(9\\) m and \\(5\\) m, so the area is \\(176\\) m² and the time is \\(176 ÷ 11 = 16\\) hours.",
        "remediation": "An hour has 60 minutes, not 100; for time zones add or subtract the difference and say which clock the answer uses."
      },
      {
        "misconceptionId": "G7-TIME:d12-D",
        "description": "Chose \\(56\\) hours",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — Added the two radii and squared the sum (\\(14 × 14 × \\frac{22}{7} = 616\\) m²); a ring is the big circle take away the small circle, \\(176\\) m², so the time is \\(176 ÷ 11 = 16\\) hours.",
        "remediation": "An hour has 60 minutes, not 100; for time zones add or subtract the difference and say which clock the answer uses."
      }
    ]
  },
  {
    "itemId": "d13",
    "order": 13,
    "cluster": "C1",
    "clusterName": "Speed, distance and time",
    "question": "A van's journey is shown. What is its average speed for the whole journey? Legs: \\(90\\) km at \\(30\\) km/h, \\(90\\) km at \\(45\\) km/h",
    "options": [
      {
        "text": "\\(37.5\\) km/h",
        "correct": false,
        "feedback": "Chose \\(37.5\\) km/h. Took the mean of the speeds, \\((30 + 45) ÷ 2\\); the van spends longer at the slower speed, so the average is the whole distance over the whole time, \\(180 ÷ 5 = 36\\) km/h.",
        "misconceptionId": "G7-SPEEDDT:d13-A"
      },
      {
        "text": "\\(18\\) km/h",
        "correct": false,
        "feedback": "Chose \\(18\\) km/h. Divided only one leg, \\(90\\) km, by the whole \\(5\\) hours; the whole distance is \\(90 + 90 = 180\\) km, and \\(180 ÷ 5 = 36\\) km/h.",
        "misconceptionId": "G7-INCOMPLETE:d13-B"
      },
      {
        "text": "\\(75\\) km/h",
        "correct": false,
        "feedback": "Chose \\(75\\) km/h. Added the speeds, \\(30 + 45\\); the average speed is the whole distance over the whole time, \\(180 ÷ 5 = 36\\) km/h.",
        "misconceptionId": "G7-SPEEDDT:d13-C"
      },
      {
        "text": "\\(36\\) km/h",
        "correct": true,
        "feedback": "Correct. The first leg takes \\(90 ÷ 30 = 3\\) hours and the second takes \\(90 ÷ 45 = 2\\) hours, so the whole \\(90 + 90 = 180\\) km takes \\(3 + 2 = 5\\) hours and the average speed is \\(180 ÷ 5 = 36\\) km/h."
      }
    ],
    "backward": "No Stage 8 objective covers speed, distance and time; new here.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-SPEEDDT:d13-A",
        "description": "Chose \\(37.5\\) km/h",
        "rootCause": "Speed, Distance and Time Relation Misused — Took the mean of the speeds, \\((30 + 45) ÷ 2\\); the van spends longer at the slower speed, so the average is the whole distance over the whole time, \\(180 ÷ 5 = 36\\) km/h.",
        "remediation": "Distance = speed × time, time = distance ÷ speed. Average speed = total distance ÷ total time, never the mean of the speeds. Towards each other, add the speeds; change minutes to hours first."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:d13-B",
        "description": "Chose \\(18\\) km/h",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Divided only one leg, \\(90\\) km, by the whole \\(5\\) hours; the whole distance is \\(90 + 90 = 180\\) km, and \\(180 ÷ 5 = 36\\) km/h.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G7-SPEEDDT:d13-C",
        "description": "Chose \\(75\\) km/h",
        "rootCause": "Speed, Distance and Time Relation Misused — Added the speeds, \\(30 + 45\\); the average speed is the whole distance over the whole time, \\(180 ÷ 5 = 36\\) km/h.",
        "remediation": "Distance = speed × time, time = distance ÷ speed. Average speed = total distance ÷ total time, never the mean of the speeds. Towards each other, add the speeds; change minutes to hours first."
      }
    ]
  },
  {
    "itemId": "d14",
    "order": 14,
    "cluster": "C4",
    "clusterName": "Area scale factors, dissection and nets",
    "question": "A shape is scaled up by multiplying every length by the same number. Which statement is true?",
    "options": [
      {
        "text": "To make the area \\(4\\) times as big, make every length \\(4\\) times as long.",
        "correct": false,
        "feedback": "Chose To make the area \\(4\\) times as big, make every length \\(4\\) times as long. Not true: making every length \\(4\\) times as long makes the area \\(4 × 4 = 16\\) times as big; to make the area \\(4\\) times as big, every length must be \\(2\\) times as long, since \\(2 × 2 = 4\\).",
        "misconceptionId": "G7-WRONGOP:d14-A"
      },
      {
        "text": "Making every length \\(2\\) times as long makes the area \\(8\\) times as big.",
        "correct": false,
        "feedback": "Chose Making every length \\(2\\) times as long makes the area \\(8\\) times as big. Not true: making every length \\(2\\) times as long makes the area \\(2 × 2 = 4\\) times as big, not \\(8\\) times.",
        "misconceptionId": "G7-WRONGOP:d14-B"
      },
      {
        "text": "To make the area \\(9\\) times as big, make every length \\(3\\) times as long.",
        "correct": true,
        "feedback": "Correct. Making every length \\(3\\) times as long makes the area \\(3 × 3 = 9\\) times as big, so \\(9\\) times the area needs \\(3\\) times the length."
      },
      {
        "text": "Making every length \\(\\frac{3}{2}\\) times as long makes the area \\(3\\) times as big.",
        "correct": false,
        "feedback": "Chose Making every length \\(\\frac{3}{2}\\) times as long makes the area \\(3\\) times as big. Not true: making every length \\(\\frac{3}{2}\\) times as long makes the area \\(\\frac{3}{2} × \\frac{3}{2} = \\frac{9}{4}\\) times as big, which is not \\(3\\) times.",
        "misconceptionId": "G7-WRONGOP:d14-D"
      }
    ],
    "backward": "No Stage 8 objective covers area scale factors; new here.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-WRONGOP:d14-A",
        "description": "Chose To make the area \\(4\\) times as big, make every length \\(4\\) times as long.",
        "rootCause": "Wrong Operation Substituted — Not true: making every length \\(4\\) times as long makes the area \\(4 × 4 = 16\\) times as big; to make the area \\(4\\) times as big, every length must be \\(2\\) times as long, since \\(2 × 2 = 4\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G7-WRONGOP:d14-B",
        "description": "Chose Making every length \\(2\\) times as long makes the area \\(8\\) times as big.",
        "rootCause": "Wrong Operation Substituted — Not true: making every length \\(2\\) times as long makes the area \\(2 × 2 = 4\\) times as big, not \\(8\\) times.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G7-WRONGOP:d14-D",
        "description": "Chose Making every length \\(\\frac{3}{2}\\) times as long makes the area \\(3\\) times as big.",
        "rootCause": "Wrong Operation Substituted — Not true: making every length \\(\\frac{3}{2}\\) times as long makes the area \\(\\frac{3}{2} × \\frac{3}{2} = \\frac{9}{4}\\) times as big, which is not \\(3\\) times.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "d15",
    "order": 15,
    "cluster": "C2",
    "clusterName": "Work and combined rates",
    "question": "A tank has an inlet pipe and a drain. How many hours does an empty tank take to fill with both open? Rates: inlet \\(6\\) hours, drain \\(18\\) hours",
    "options": [
      {
        "text": "\\(9\\) hours",
        "correct": true,
        "feedback": "Correct. In one hour the inlet fills \\(\\frac{1}{6}\\) of the tank and the drain empties \\(\\frac{1}{18}\\), so the tank gains \\(\\frac{1}{6} − \\frac{1}{18} = \\frac{3}{18} − \\frac{1}{18} = \\frac{2}{18} = \\frac{1}{9}\\) of its size an hour, and it takes \\(9\\) hours."
      },
      {
        "text": "\\(4.5\\) hours",
        "correct": false,
        "feedback": "Chose \\(4.5\\) hours. Added the drain's rate to the inlet's (\\(\\frac{1}{6} + \\frac{1}{18} = \\frac{4}{18} = \\frac{2}{9}\\) of the tank an hour, which is \\(4.5\\) hours); a drain takes water out, so its rate is taken away: \\(\\frac{1}{6} − \\frac{1}{18} = \\frac{1}{9}\\), and the tank takes \\(9\\) hours.",
        "misconceptionId": "G7-TIME:d15-B"
      },
      {
        "text": "\\(12\\) hours",
        "correct": false,
        "feedback": "Chose \\(12\\) hours. Took the times away \\((18 − 6 = 12)\\); rates combine, not times: the tank gains \\(\\frac{1}{6} − \\frac{1}{18} = \\frac{1}{9}\\) of its size an hour, so it takes \\(9\\) hours.",
        "misconceptionId": "G7-WRONGOP:d15-C"
      },
      {
        "text": "\\(108\\) hours",
        "correct": false,
        "feedback": "Chose \\(108\\) hours. Multiplied the two times \\((6 × 18 = 108)\\); the inlet gains \\(\\frac{1}{6}\\) of the tank an hour and the drain loses \\(\\frac{1}{18}\\), a net \\(\\frac{1}{9}\\) an hour, so the tank takes \\(9\\) hours.",
        "misconceptionId": "G7-WRONGOP:d15-D"
      }
    ],
    "backward": "No Stage 8 objective covers work and combined rates; new here.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-TIME:d15-B",
        "description": "Chose \\(4.5\\) hours",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — Added the drain's rate to the inlet's (\\(\\frac{1}{6} + \\frac{1}{18} = \\frac{4}{18} = \\frac{2}{9}\\) of the tank an hour, which is \\(4.5\\) hours); a drain takes water out, so its rate is taken away: \\(\\frac{1}{6} − \\frac{1}{18} = \\frac{1}{9}\\), and the tank takes \\(9\\) hours.",
        "remediation": "An hour has 60 minutes, not 100; for time zones add or subtract the difference and say which clock the answer uses."
      },
      {
        "misconceptionId": "G7-WRONGOP:d15-C",
        "description": "Chose \\(12\\) hours",
        "rootCause": "Wrong Operation Substituted — Took the times away \\((18 − 6 = 12)\\); rates combine, not times: the tank gains \\(\\frac{1}{6} − \\frac{1}{18} = \\frac{1}{9}\\) of its size an hour, so it takes \\(9\\) hours.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G7-WRONGOP:d15-D",
        "description": "Chose \\(108\\) hours",
        "rootCause": "Wrong Operation Substituted — Multiplied the two times \\((6 × 18 = 108)\\); the inlet gains \\(\\frac{1}{6}\\) of the tank an hour and the drain loses \\(\\frac{1}{18}\\), a net \\(\\frac{1}{9}\\) an hour, so the tank takes \\(9\\) hours.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "d16",
    "order": 16,
    "cluster": "C5",
    "clusterName": "Number puzzles",
    "question": "Which is the base-\\(2\\) numeral for the number \\(22\\)?",
    "options": [
      {
        "text": "base-\\(2\\) numeral \\(01101\\)",
        "correct": false,
        "feedback": "Chose base-\\(2\\) numeral \\(01101\\). Wrote the remainders of the halving (\\(0\\), \\(1\\), \\(1\\), \\(0\\), \\(1\\)) in the order they were found; they are written in the opposite order, and no numeral starts with \\(0\\).",
        "misconceptionId": "G7-CRYPTO:d16-A"
      },
      {
        "text": "base-\\(2\\) numeral \\(10110\\)",
        "correct": true,
        "feedback": "Correct. \\(22 = 16 + 4 + 2\\), so the places for \\(16\\), \\(4\\) and \\(2\\) hold \\(1\\) and the places for \\(8\\) and \\(1\\) hold \\(0\\), giving \\(10110\\)."
      },
      {
        "text": "base-\\(2\\) numeral \\(1011\\)",
        "correct": false,
        "feedback": "Chose base-\\(2\\) numeral \\(1011\\). Halved once \\((22 ÷ 2 = 11)\\) and wrote \\(11\\) in base \\(2\\); the halving has to go on, and \\(22\\) is \\(16 + 4 + 2\\).",
        "misconceptionId": "G7-TRIHALF:d16-C"
      },
      {
        "text": "base-\\(2\\) numeral \\(10111\\)",
        "correct": false,
        "feedback": "Chose base-\\(2\\) numeral \\(10111\\). Counted the \\(1\\) place as well \\((16 + 4 + 2 + 1 = 23)\\); \\(22\\) has no \\(1\\) in its last place.",
        "misconceptionId": "G7-FENCEPOST:d16-D"
      }
    ],
    "backward": "Chapter 5 patterns, here to follow place values that grow by the same factor; fw: Level 3 D22 writes a number in base \\(5\\).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-CRYPTO:d16-A",
        "description": "Chose base-\\(2\\) numeral \\(01101\\)",
        "rootCause": "Letter Puzzle Condition Broken (Different Letters, No Leading 0) — Wrote the remainders of the halving (\\(0\\), \\(1\\), \\(1\\), \\(0\\), \\(1\\)) in the order they were found; they are written in the opposite order, and no numeral starts with \\(0\\).",
        "remediation": "In a letter puzzle each letter is one digit, different letters are different digits and no number starts with 0. Check every column and every condition."
      },
      {
        "misconceptionId": "G7-TRIHALF:d16-C",
        "description": "Chose base-\\(2\\) numeral \\(1011\\)",
        "rootCause": "Triangle Area Not Halved, or Halved Twice — Halved once \\((22 ÷ 2 = 11)\\) and wrote \\(11\\) in base \\(2\\); the halving has to go on, and \\(22\\) is \\(16 + 4 + 2\\).",
        "remediation": "A triangle is half of the rectangle with the same base and height: base × height ÷ 2, halving once."
      },
      {
        "misconceptionId": "G7-FENCEPOST:d16-D",
        "description": "Chose base-\\(2\\) numeral \\(10111\\)",
        "rootCause": "Fence-Post Miscount (Steps and Items) — Counted the \\(1\\) place as well \\((16 + 4 + 2 + 1 = 23)\\); \\(22\\) has no \\(1\\) in its last place.",
        "remediation": "There is one more item than gaps: count = (last − first) ÷ step + 1. Add 1 once, not at both ends."
      }
    ]
  },
  {
    "itemId": "d17",
    "order": 17,
    "cluster": "C3",
    "clusterName": "Circle area, sectors and rings",
    "question": "A circular pond just fits inside a square garden of side \\(16\\) m, touching all four sides. What is the area of the pond, in terms of \\({\\pi}\\)?",
    "options": [
      {
        "text": "\\(128{\\pi}\\) m²",
        "correct": false,
        "feedback": "Chose \\(128{\\pi}\\) m². Used the side as the radius, squared it and halved it \\((256 ÷ 2 = 128)\\); the radius is \\(8\\) m, so \\(8 × 8 = 64\\) and the area is \\(64{\\pi}\\) m².",
        "misconceptionId": "G7-RADIUSDIAM:d17-A"
      },
      {
        "text": "\\(256{\\pi}\\) m²",
        "correct": false,
        "feedback": "Chose \\(256{\\pi}\\) m². Used the side \\(16\\) m as the radius \\((16 × 16 = 256)\\); the side is the diameter, so the radius is \\(8\\) m and \\(8 × 8 = 64\\), which gives \\(64{\\pi}\\) m².",
        "misconceptionId": "G7-RADIUSDIAM:d17-B"
      },
      {
        "text": "\\(8{\\pi}\\) m²",
        "correct": false,
        "feedback": "Chose \\(8{\\pi}\\) m². Found the radius \\(8\\) m but did not square it; the area needs \\(8 × 8 = 64\\), so it is \\(64{\\pi}\\) m².",
        "misconceptionId": "G7-SQUARE:d17-C"
      },
      {
        "text": "\\(64{\\pi}\\) m²",
        "correct": true,
        "feedback": "Correct. The pond touches all four sides, so its diameter is the side, \\(16\\) m, and its radius is \\(8\\) m. The area is \\(8 × 8 = 64{\\pi}\\) m²."
      }
    ],
    "backward": "No Stage 8 objective covers circle area; new here.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-RADIUSDIAM:d17-A",
        "description": "Chose \\(128{\\pi}\\) m²",
        "rootCause": "Diameter Used as the Radius (Circle Area) — Used the side as the radius, squared it and halved it \\((256 ÷ 2 = 128)\\); the radius is \\(8\\) m, so \\(8 × 8 = 64\\) and the area is \\(64{\\pi}\\) m².",
        "remediation": "The radius is half the diameter. A circle that just fits in a square has the side as its diameter. Area = π × radius × radius."
      },
      {
        "misconceptionId": "G7-RADIUSDIAM:d17-B",
        "description": "Chose \\(256{\\pi}\\) m²",
        "rootCause": "Diameter Used as the Radius (Circle Area) — Used the side \\(16\\) m as the radius \\((16 × 16 = 256)\\); the side is the diameter, so the radius is \\(8\\) m and \\(8 × 8 = 64\\), which gives \\(64{\\pi}\\) m².",
        "remediation": "The radius is half the diameter. A circle that just fits in a square has the side as its diameter. Area = π × radius × radius."
      },
      {
        "misconceptionId": "G7-SQUARE:d17-C",
        "description": "Chose \\(8{\\pi}\\) m²",
        "rootCause": "Square Number Confused — Found the radius \\(8\\) m but did not square it; the area needs \\(8 × 8 = 64\\), so it is \\(64{\\pi}\\) m².",
        "remediation": "A square number is a number times itself, like 6 × 6 = 36; the two factors must be equal."
      }
    ]
  },
  {
    "itemId": "d18",
    "order": 18,
    "cluster": "C6",
    "clusterName": "Synthesis: rates and measure joined",
    "question": "Binu waits at a house and starts painting when Asha arrives. Asha travels there, then both paint. How many hours pass from the start of her trip until the painting is done? Legs: \\(90\\) km at \\(45\\) km/h Rates: Asha \\(6\\) hours, Binu \\(12\\) hours",
    "options": [
      {
        "text": "\\(4\\) hours",
        "correct": false,
        "feedback": "Chose \\(4\\) hours. Found the time painting together and left out the \\(2\\) hours of travel; the question counts from the start of the trip, so \\(2 + 4 = 6\\) hours.",
        "misconceptionId": "G7-WORKBACK:d18-A"
      },
      {
        "text": "\\(6\\) hours",
        "correct": true,
        "feedback": "Correct. The trip takes \\(90 ÷ 45 = 2\\) hours. Together they do \\(\\frac{1}{6} + \\frac{1}{12} = \\frac{1}{4}\\) of the job each hour, so the job takes \\(4\\) hours, and \\(2 + 4 = 6\\) hours."
      },
      {
        "text": "\\(20\\) hours",
        "correct": false,
        "feedback": "Chose \\(20\\) hours. Added the trip and both times alone \\((2 + 6 + 12)\\); rates add, not times, and together they take \\(4\\) hours, so the total is \\(2 + 4 = 6\\) hours.",
        "misconceptionId": "G7-FENCEPOST:d18-C"
      },
      {
        "text": "\\(8\\) hours",
        "correct": false,
        "feedback": "Chose \\(8\\) hours. Added the trip to Asha's time alone \\((2 + 6)\\); she paints with Binu, and together they take \\(4\\) hours, so the total is \\(2 + 4 = 6\\) hours.",
        "misconceptionId": "G7-TIME:d18-D"
      }
    ],
    "backward": "No Stage 8 objective covers rates and measure joined; new here.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-WORKBACK:d18-A",
        "description": "Chose \\(4\\) hours",
        "rootCause": "Inverse Operation Not Used When Working Back — Found the time painting together and left out the \\(2\\) hours of travel; the question counts from the start of the trip, so \\(2 + 4 = 6\\) hours.",
        "remediation": "To work back, start from the end and undo each change in reverse order with its inverse: an addition is undone by subtracting, a multiplication by dividing."
      },
      {
        "misconceptionId": "G7-FENCEPOST:d18-C",
        "description": "Chose \\(20\\) hours",
        "rootCause": "Fence-Post Miscount (Steps and Items) — Added the trip and both times alone \\((2 + 6 + 12)\\); rates add, not times, and together they take \\(4\\) hours, so the total is \\(2 + 4 = 6\\) hours.",
        "remediation": "There is one more item than gaps: count = (last − first) ÷ step + 1. Add 1 once, not at both ends."
      },
      {
        "misconceptionId": "G7-TIME:d18-D",
        "description": "Chose \\(8\\) hours",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — Added the trip to Asha's time alone \\((2 + 6)\\); she paints with Binu, and together they take \\(4\\) hours, so the total is \\(2 + 4 = 6\\) hours.",
        "remediation": "An hour has 60 minutes, not 100; for time zones add or subtract the difference and say which clock the answer uses."
      }
    ]
  },
  {
    "itemId": "d19",
    "order": 19,
    "cluster": "C1",
    "clusterName": "Speed, distance and time",
    "question": "Dev cycles at \\(20\\) km/h for \\(45\\) minutes and then at \\(10\\) km/h for \\(30\\) minutes. He finds the distance. Which line is the first mistake: the first line that is wrong, whether or not later lines follow from it? Step 1: \\(45\\) minutes is \\(0.75\\) hours Step 2: \\(20 × 0.75 = 15\\) km Step 3: \\(10 × 0.5 = 5\\) km Step 4: \\(15 + 5 = 20\\) km",
    "options": [
      {
        "text": "No step is wrong: \\(15 + 5 = 20\\) km",
        "correct": true,
        "feedback": "Correct. Every line is right: \\(45\\) minutes is \\(0.75\\) hours, \\(20 × 0.75 = 15\\) km, \\(30\\) minutes is \\(0.5\\) hours so \\(10 × 0.5 = 5\\) km, and the two legs add to \\(15 + 5 = 20\\) km."
      },
      {
        "text": "Step 2: \\(20 × 0.75 = 15\\) km",
        "correct": false,
        "feedback": "Chose Step 2: \\(20 × 0.75 = 15\\) km. Thought the distance should be \\(20 ÷ 0.75\\); the distance is the speed times the time, so \\(20 × 0.75 = 15\\) km is right.",
        "misconceptionId": "G7-SPEEDDT:d19-B"
      },
      {
        "text": "Step 3: \\(10 × 0.5 = 5\\) km",
        "correct": false,
        "feedback": "Chose Step 3: \\(10 × 0.5 = 5\\) km. Thought the \\(30\\) minutes should be used as \\(30\\); the speed is per hour and \\(30\\) minutes is \\(0.5\\) hours, so \\(10 × 0.5 = 5\\) km is right.",
        "misconceptionId": "G7-SPEEDDT:d19-C"
      },
      {
        "text": "Step 1: \\(45\\) minutes is \\(0.75\\) hours",
        "correct": false,
        "feedback": "Chose Step 1: \\(45\\) minutes is \\(0.75\\) hours. Thought \\(45\\) minutes should be \\(0.45\\) hours; \\(45 ÷ 60 = 0.75\\), so this line is right.",
        "misconceptionId": "G7-TIME:d19-D"
      }
    ],
    "backward": "No Stage 8 objective covers speed, distance and time; new here.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-SPEEDDT:d19-B",
        "description": "Chose Step 2: \\(20 × 0.75 = 15\\) km",
        "rootCause": "Speed, Distance and Time Relation Misused — Thought the distance should be \\(20 ÷ 0.75\\); the distance is the speed times the time, so \\(20 × 0.75 = 15\\) km is right.",
        "remediation": "Distance = speed × time, time = distance ÷ speed. Average speed = total distance ÷ total time, never the mean of the speeds. Towards each other, add the speeds; change minutes to hours first."
      },
      {
        "misconceptionId": "G7-SPEEDDT:d19-C",
        "description": "Chose Step 3: \\(10 × 0.5 = 5\\) km",
        "rootCause": "Speed, Distance and Time Relation Misused — Thought the \\(30\\) minutes should be used as \\(30\\); the speed is per hour and \\(30\\) minutes is \\(0.5\\) hours, so \\(10 × 0.5 = 5\\) km is right.",
        "remediation": "Distance = speed × time, time = distance ÷ speed. Average speed = total distance ÷ total time, never the mean of the speeds. Towards each other, add the speeds; change minutes to hours first."
      },
      {
        "misconceptionId": "G7-TIME:d19-D",
        "description": "Chose Step 1: \\(45\\) minutes is \\(0.75\\) hours",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — Thought \\(45\\) minutes should be \\(0.45\\) hours; \\(45 ÷ 60 = 0.75\\), so this line is right.",
        "remediation": "An hour has 60 minutes, not 100; for time zones add or subtract the difference and say which clock the answer uses."
      }
    ]
  },
  {
    "itemId": "d20",
    "order": 20,
    "cluster": "C4",
    "clusterName": "Area scale factors, dissection and nets",
    "question": "A card net folds into a prism with triangular ends. Each triangular end is \\(4\\) cm high. What is the volume of the prism?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 681.38 696\" width=\"681.38\" height=\"696\" role=\"img\" aria-label=\"A flat net made of 3 rectangles side by side in one row, all the same height, with a triangle joined to the top of the first rectangle and a triangle joined to its bottom. The edge it shares with the neighbouring face of the triangle above the first rectangle is labelled 6 cm. The left edge of the triangle above the first rectangle is labelled 5 cm. The left edge of the first rectangle from the left is labelled 10 cm.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A flat net made of 3 rectangles side by side in one row, all the same height, with a triangle joined to the top of the first rectangle and a triangle joined to its bottom. The edge it shares with the neighbouring face of the triangle above the first rectangle is labelled 6 cm. The left edge of the triangle above the first rectangle is labelled 5 cm. The left edge of the first rectangle from the left is labelled 10 cm.</title>\n<polygon class=\"face\" points=\"109.38,188 301.38,188 301.38,508 109.38,508\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<polygon class=\"face\" points=\"301.38,188 461.38,188 461.38,508 301.38,508\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<polygon class=\"face\" points=\"461.38,188 621.38,188 621.38,508 461.38,508\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<polygon class=\"face\" points=\"109.38,188 301.38,188 205.38,60\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<polygon class=\"face\" points=\"109.38,508 301.38,508 205.38,636\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<text class=\"dim-label\" x=\"205.38\" y=\"177.5\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">6 cm</text>\n<text class=\"dim-label\" x=\"137.306\" y=\"108.945\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">5 cm</text>\n<text class=\"dim-label\" x=\"80.19\" y=\"348\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">10 cm</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(150\\) cm³",
        "correct": false,
        "feedback": "Chose \\(150\\) cm³. Used the slanting side, \\(5\\) cm, as the height of the end \\((6 × 5 ÷ 2 × 10)\\); the end is \\(4\\) cm high, so \\(6 × 4 ÷ 2 × 10 = 120\\) cm³.",
        "misconceptionId": "G7-SLANT:d20-A"
      },
      {
        "text": "\\(240\\) cm³",
        "correct": false,
        "feedback": "Chose \\(240\\) cm³. Multiplied \\(6 × 4 × 10\\) and did not halve for the triangle; each end has area \\(6 × 4 ÷ 2 = 12\\) cm², so the volume is \\(12 × 10 = 120\\) cm³.",
        "misconceptionId": "G7-TRIHALF:d20-B"
      },
      {
        "text": "\\(120\\) cm³",
        "correct": true,
        "feedback": "Correct. Each end has base \\(6\\) cm and height \\(4\\) cm, so its area is \\(6 × 4 ÷ 2 = 12\\) cm², and the volume is \\(12 × 10 = 120\\) cm³."
      },
      {
        "text": "\\(12\\) cm³",
        "correct": false,
        "feedback": "Chose \\(12\\) cm³. Found the area of one end, \\(6 × 4 ÷ 2 = 12\\) cm², and stopped; the volume also multiplies by the \\(10\\) cm length, \\(12 × 10 = 120\\) cm³.",
        "misconceptionId": "G7-WRONGOP:d20-D"
      }
    ],
    "backward": "Chapter 8 shapes and nets: a net folds into a prism.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-SLANT:d20-A",
        "description": "Chose \\(150\\) cm³",
        "rootCause": "Slant Side Used as the Height (Triangle Area) — Used the slanting side, \\(5\\) cm, as the height of the end \\((6 × 5 ÷ 2 × 10)\\); the end is \\(4\\) cm high, so \\(6 × 4 ÷ 2 × 10 = 120\\) cm³.",
        "remediation": "The height of a triangle meets the base at a right angle. A slant side is longer than the height and is not used in base × height ÷ 2."
      },
      {
        "misconceptionId": "G7-TRIHALF:d20-B",
        "description": "Chose \\(240\\) cm³",
        "rootCause": "Triangle Area Not Halved, or Halved Twice — Multiplied \\(6 × 4 × 10\\) and did not halve for the triangle; each end has area \\(6 × 4 ÷ 2 = 12\\) cm², so the volume is \\(12 × 10 = 120\\) cm³.",
        "remediation": "A triangle is half of the rectangle with the same base and height: base × height ÷ 2, halving once."
      },
      {
        "misconceptionId": "G7-WRONGOP:d20-D",
        "description": "Chose \\(12\\) cm³",
        "rootCause": "Wrong Operation Substituted — Found the area of one end, \\(6 × 4 ÷ 2 = 12\\) cm², and stopped; the volume also multiplies by the \\(10\\) cm length, \\(12 × 10 = 120\\) cm³.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "d21",
    "order": 21,
    "cluster": "C2",
    "clusterName": "Work and combined rates",
    "question": "Asha and Binu paint a wall together for \\(3\\) days. Then Binu leaves. How many more days does Asha need to finish alone? Rates: Asha \\(10\\) days, Binu \\(15\\) days",
    "options": [
      {
        "text": "\\(3\\) days",
        "correct": false,
        "feedback": "Chose \\(3\\) days. Kept both workers for the rest too (\\(\\frac{1}{2}\\) left at \\(\\frac{1}{6}\\) a day is \\(3\\) days); Binu has left, so only Asha's \\(\\frac{1}{10}\\) a day is working: \\(\\frac{1}{2} ÷ \\frac{1}{10} = 5\\) days.",
        "misconceptionId": "G7-WORKRATE:d21-A"
      },
      {
        "text": "\\(7\\) days",
        "correct": false,
        "feedback": "Chose \\(7\\) days. Took the \\(3\\) days worked away from Asha's \\(10\\) days \\((10 − 3 = 7)\\); those \\(3\\) days were done by both workers and made half the wall, so Asha needs half of her \\(10\\) days: \\(5\\) days.",
        "misconceptionId": "G7-WORKRATE:d21-B"
      },
      {
        "text": "\\(7.5\\) days",
        "correct": false,
        "feedback": "Chose \\(7.5\\) days. Used Binu's time for the rest (half of \\(15\\) days); Binu is the worker who leaves, so Asha finishes the other half in half of her \\(10\\) days: \\(5\\) days.",
        "misconceptionId": "G7-WORKRATE:d21-C"
      },
      {
        "text": "\\(5\\) days",
        "correct": true,
        "feedback": "Correct. Together they do \\(\\frac{1}{10} + \\frac{1}{15} = \\frac{1}{6}\\) of the wall a day, so in \\(3\\) days they do \\(\\frac{1}{2}\\). The other \\(\\frac{1}{2}\\) is Asha's alone at \\(\\frac{1}{10}\\) a day, which is \\(5\\) days."
      }
    ],
    "backward": "No Stage 8 objective covers work and combined rates; new here.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-WORKRATE:d21-A",
        "description": "Chose \\(3\\) days",
        "rootCause": "Combined Work Rate Misused (Work and Time) — Kept both workers for the rest too (\\(\\frac{1}{2}\\) left at \\(\\frac{1}{6}\\) a day is \\(3\\) days); Binu has left, so only Asha's \\(\\frac{1}{10}\\) a day is working: \\(\\frac{1}{2} ÷ \\frac{1}{10} = 5\\) days.",
        "remediation": "Find the work of one worker in one day (or the part of the job each does in a day), add the rates, then divide the whole job by the total rate."
      },
      {
        "misconceptionId": "G7-WORKRATE:d21-B",
        "description": "Chose \\(7\\) days",
        "rootCause": "Combined Work Rate Misused (Work and Time) — Took the \\(3\\) days worked away from Asha's \\(10\\) days \\((10 − 3 = 7)\\); those \\(3\\) days were done by both workers and made half the wall, so Asha needs half of her \\(10\\) days: \\(5\\) days.",
        "remediation": "Find the work of one worker in one day (or the part of the job each does in a day), add the rates, then divide the whole job by the total rate."
      },
      {
        "misconceptionId": "G7-WORKRATE:d21-C",
        "description": "Chose \\(7.5\\) days",
        "rootCause": "Combined Work Rate Misused (Work and Time) — Used Binu's time for the rest (half of \\(15\\) days); Binu is the worker who leaves, so Asha finishes the other half in half of her \\(10\\) days: \\(5\\) days.",
        "remediation": "Find the work of one worker in one day (or the part of the job each does in a day), add the rates, then divide the whole job by the total rate."
      }
    ]
  },
  {
    "itemId": "d22",
    "order": 22,
    "cluster": "C5",
    "clusterName": "Number puzzles",
    "question": "Each letter is one digit, different letters are different digits, and no number starts with \\(0\\). Which digit does B stand for? Digits: AB × \\(6\\) = CBA",
    "options": [
      {
        "text": "digit \\(4\\)",
        "correct": false,
        "feedback": "Chose digit \\(4\\). Allowed A and B both to be \\(4\\) because \\(6 × 4 = 24\\) ends in \\(4\\); different letters stand for different digits, and \\(44 × 6 = 264\\) does not fit CBA anyway.",
        "misconceptionId": "G7-UNITSDIGIT:d22-A"
      },
      {
        "text": "digit \\(7\\)",
        "correct": false,
        "feedback": "Chose digit \\(7\\). Checked only the last column: \\(6 × 7 = 42\\) ends in \\(2\\), but \\(27 × 6 = 162\\) does not match the pattern in the puzzle.",
        "misconceptionId": "G7-UNITSDIGIT:d22-B"
      },
      {
        "text": "digit \\(9\\)",
        "correct": true,
        "feedback": "Correct. The last digit of \\(6 × B\\) must be A, and trying the digits shows only \\(A = 4\\) and \\(B = 9\\) works: \\(49 × 6 = 294\\), so B is \\(9\\)."
      },
      {
        "text": "digit \\(5\\)",
        "correct": false,
        "feedback": "Chose digit \\(5\\). Allowed A to be \\(0\\) because \\(6 × 5 = 30\\) ends in \\(0\\), so AB would be \\(05\\) and the answer reads \\(030\\); a number does not start with \\(0\\).",
        "misconceptionId": "G7-UNITSDIGIT:d22-D"
      }
    ],
    "backward": "Chapter 13 listing cases, here to try each possible digit.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-UNITSDIGIT:d22-A",
        "description": "Chose digit \\(4\\)",
        "rootCause": "Units Digit Found From the Wrong Digits — Allowed A and B both to be \\(4\\) because \\(6 × 4 = 24\\) ends in \\(4\\); different letters stand for different digits, and \\(44 × 6 = 264\\) does not fit CBA anyway.",
        "remediation": "Only units digits decide the last digit: multiply (or add) the units digits and keep the units digit of that result."
      },
      {
        "misconceptionId": "G7-UNITSDIGIT:d22-B",
        "description": "Chose digit \\(7\\)",
        "rootCause": "Units Digit Found From the Wrong Digits — Checked only the last column: \\(6 × 7 = 42\\) ends in \\(2\\), but \\(27 × 6 = 162\\) does not match the pattern in the puzzle.",
        "remediation": "Only units digits decide the last digit: multiply (or add) the units digits and keep the units digit of that result."
      },
      {
        "misconceptionId": "G7-UNITSDIGIT:d22-D",
        "description": "Chose digit \\(5\\)",
        "rootCause": "Units Digit Found From the Wrong Digits — Allowed A to be \\(0\\) because \\(6 × 5 = 30\\) ends in \\(0\\), so AB would be \\(05\\) and the answer reads \\(030\\); a number does not start with \\(0\\).",
        "remediation": "Only units digits decide the last digit: multiply (or add) the units digits and keep the units digit of that result."
      }
    ]
  },
  {
    "itemId": "d23",
    "order": 23,
    "cluster": "C3",
    "clusterName": "Circle area, sectors and rings",
    "question": "Two circles share a centre. The ring between them is shaded. What fraction of the figure is shaded?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" width=\"260\" height=\"260\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 260 260\" role=\"img\" data-scale=\"9\" data-kind=\"circle\" data-shade=\"ring\">\n<g transform=\"translate(0 0)\">\n<path class=\"shade\" fill-rule=\"evenodd\" fill=\"#bfdbfe\" d=\"M 22 130 A 108 108 0 1 0 238 130 A 108 108 0 1 0 22 130 Z M 76 130 A 54 54 0 1 0 184 130 A 54 54 0 1 0 76 130 Z\"/>\n<circle class=\"outer\" cx=\"130\" cy=\"130\" r=\"108\" fill=\"none\" stroke=\"#1d4ed8\" stroke-width=\"2\"/>\n<circle class=\"inner\" cx=\"130\" cy=\"130\" r=\"54\" fill=\"none\" stroke=\"#1d4ed8\" stroke-width=\"2\"/>\n<circle class=\"centre\" cx=\"130\" cy=\"130\" r=\"2.5\" fill=\"#1f2937\"/>\n<line class=\"radius\" x1=\"130\" y1=\"130\" x2=\"231.49\" y2=\"93.06\" stroke=\"#1f2937\" stroke-width=\"1.5\" stroke-dasharray=\"4 3\"/>\n<text class=\"lab-r\" x=\"180.74\" y=\"107.53\" text-anchor=\"middle\" font-size=\"13\" fill=\"#1f2937\">12 cm</text>\n<line class=\"radius\" x1=\"130\" y1=\"130\" x2=\"79.26\" y2=\"148.47\" stroke=\"#1f2937\" stroke-width=\"1.5\" stroke-dasharray=\"4 3\"/>\n<text class=\"lab-r_in\" x=\"104.63\" y=\"135.23\" text-anchor=\"middle\" font-size=\"13\" fill=\"#1f2937\">6 cm</text>\n</g></svg></div>",
    "options": [
      {
        "text": "\\(\\frac{3}{4}\\) of the figure",
        "correct": true,
        "feedback": "Correct. The larger circle is \\(12 × 12 = 144{\\pi}\\) cm² and the inner circle is \\(6 × 6 = 36{\\pi}\\) cm², so the ring is \\(144{\\pi} − 36{\\pi} = 108{\\pi}\\) cm², and \\(108 ÷ 144 = \\frac{3}{4}\\)."
      },
      {
        "text": "\\(\\frac{1}{2}\\) of the figure",
        "correct": false,
        "feedback": "Chose \\(\\frac{1}{2}\\) of the figure. Used the radii (\\(6\\) out of \\(12\\) is \\(\\frac{1}{2}\\)) without squaring them; the areas are \\(144{\\pi}\\) and \\(36{\\pi}\\), so the ring is \\(108{\\pi}\\) and \\(108 ÷ 144 = \\frac{3}{4}\\).",
        "misconceptionId": "G7-INCOMPLETE:d23-B"
      },
      {
        "text": "\\(\\frac{1}{4}\\) of the figure",
        "correct": false,
        "feedback": "Chose \\(\\frac{1}{4}\\) of the figure. Gave the inner circle (\\(36{\\pi}\\) out of \\(144{\\pi}\\)) as the shaded part; the ring is the rest, \\(144{\\pi} − 36{\\pi} = 108{\\pi}\\), and \\(108 ÷ 144 = \\frac{3}{4}\\).",
        "misconceptionId": "G7-RINGAREA:d23-C"
      },
      {
        "text": "\\(\\frac{3}{5}\\) of the figure",
        "correct": false,
        "feedback": "Chose \\(\\frac{3}{5}\\) of the figure. Compared the ring with the two circles added together (\\(108\\) out of \\(144 + 36 = 180\\), which is \\(\\frac{3}{5}\\)); the larger circle alone is the whole, so \\(108 ÷ 144 = \\frac{3}{4}\\).",
        "misconceptionId": "G7-COMPARE:d23-D"
      }
    ],
    "backward": "No Stage 8 objective covers circle area; new here.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-INCOMPLETE:d23-B",
        "description": "Chose \\(\\frac{1}{2}\\) of the figure",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Used the radii (\\(6\\) out of \\(12\\) is \\(\\frac{1}{2}\\)) without squaring them; the areas are \\(144{\\pi}\\) and \\(36{\\pi}\\), so the ring is \\(108{\\pi}\\) and \\(108 ÷ 144 = \\frac{3}{4}\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G7-RINGAREA:d23-C",
        "description": "Chose \\(\\frac{1}{4}\\) of the figure",
        "rootCause": "Ring or Cut-Out Area Found Wrongly (Circle Area) — Gave the inner circle (\\(36{\\pi}\\) out of \\(144{\\pi}\\)) as the shaded part; the ring is the rest, \\(144{\\pi} − 36{\\pi} = 108{\\pi}\\), and \\(108 ÷ 144 = \\frac{3}{4}\\).",
        "remediation": "A ring is the big circle's area minus the small circle's area: π(R × R − r × r), never π × (R − r) squared. Take away every part that is not covered."
      },
      {
        "misconceptionId": "G7-COMPARE:d23-D",
        "description": "Chose \\(\\frac{3}{5}\\) of the figure",
        "rootCause": "Values Not Actually Compared — Compared the ring with the two circles added together (\\(108\\) out of \\(144 + 36 = 180\\), which is \\(\\frac{3}{5}\\)); the larger circle alone is the whole, so \\(108 ÷ 144 = \\frac{3}{4}\\).",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
      }
    ]
  },
  {
    "itemId": "d24",
    "order": 24,
    "cluster": "C6",
    "clusterName": "Synthesis: rates and measure joined",
    "question": "A square courtyard is \\(14\\) m by \\(14\\) m with a round pond of radius \\(7\\) m in it. Paving the rest costs \\(3\\) rupees for each m². Use \\({\\pi} = \\frac{22}{7}\\). What does the paving cost?",
    "options": [
      {
        "text": "\\(462\\) rupees",
        "correct": false,
        "feedback": "Chose \\(462\\) rupees. Paved the pond \\((154 × 3)\\); the paving is on the rest of the courtyard, \\(196 − 154 = 42\\) m², so the cost is \\(42 × 3 = 126\\) rupees.",
        "misconceptionId": "G7-RINGAREA:d24-A"
      },
      {
        "text": "\\(126\\) rupees",
        "correct": true,
        "feedback": "Correct. The courtyard is \\(14 × 14 = 196\\) m² and the pond is \\(7 × 7 × \\frac{22}{7} = 154\\) m², so the paved part is \\(196 − 154 = 42\\) m², which costs \\(42 × 3 = 126\\) rupees."
      },
      {
        "text": "\\(588\\) rupees",
        "correct": false,
        "feedback": "Chose \\(588\\) rupees. Paved the whole courtyard \\((196 × 3)\\); the pond is not paved, so the cost is \\(42 × 3 = 126\\) rupees.",
        "misconceptionId": "G7-RINGAREA:d24-C"
      },
      {
        "text": "\\(147\\) rupees",
        "correct": false,
        "feedback": "Chose \\(147\\) rupees. Used \\(3\\) for \\({\\pi}\\), so the pond came out as \\(147\\) m² \\((7 × 7 × 3)\\); the stem says \\({\\pi} = \\frac{22}{7}\\), so the pond is \\(154\\) m², the paved part is \\(42\\) m² and the cost is \\(126\\) rupees.",
        "misconceptionId": "G7-PIVALUE:d24-D"
      }
    ],
    "backward": "No Stage 8 objective covers rates and measure joined; new here.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-RINGAREA:d24-A",
        "description": "Chose \\(462\\) rupees",
        "rootCause": "Ring or Cut-Out Area Found Wrongly (Circle Area) — Paved the pond \\((154 × 3)\\); the paving is on the rest of the courtyard, \\(196 − 154 = 42\\) m², so the cost is \\(42 × 3 = 126\\) rupees.",
        "remediation": "A ring is the big circle's area minus the small circle's area: π(R × R − r × r), never π × (R − r) squared. Take away every part that is not covered."
      },
      {
        "misconceptionId": "G7-RINGAREA:d24-C",
        "description": "Chose \\(588\\) rupees",
        "rootCause": "Ring or Cut-Out Area Found Wrongly (Circle Area) — Paved the whole courtyard \\((196 × 3)\\); the pond is not paved, so the cost is \\(42 × 3 = 126\\) rupees.",
        "remediation": "A ring is the big circle's area minus the small circle's area: π(R × R − r × r), never π × (R − r) squared. Take away every part that is not covered."
      },
      {
        "misconceptionId": "G7-PIVALUE:d24-D",
        "description": "Chose \\(147\\) rupees",
        "rootCause": "Wrong Value of Pi or Last Step Missing (Circle Area) — Used \\(3\\) for \\({\\pi}\\), so the pond came out as \\(147\\) m² \\((7 × 7 × 3)\\); the stem says \\({\\pi} = \\frac{22}{7}\\), so the pond is \\(154\\) m², the paved part is \\(42\\) m² and the cost is \\(126\\) rupees.",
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
    "question": "Isha cycles at \\(16\\) km/h for \\(30\\) minutes and then at \\(10\\) km/h for \\(90\\) minutes. She finds the distance. Which line is the first mistake: the first line that is wrong, whether or not later lines follow from it? Step 1: \\(16 × 0.5 = 8\\) km Step 2: \\(10 × 0.9 = 9\\) km Step 3: \\(8 + 9 = 17\\) km",
    "options": [
      {
        "text": "Step 1: \\(16 × 0.5 = 8\\) km",
        "correct": false,
        "feedback": "Chose Step 1: \\(16 × 0.5 = 8\\) km. Thought \\(30\\) minutes should be \\(0.3\\) hours; \\(30 ÷ 60 = 0.5\\), so this line is right.",
        "misconceptionId": "G7-TIME:r1-A"
      },
      {
        "text": "Step 2: \\(10 × 0.9 = 9\\) km",
        "correct": true,
        "feedback": "Correct. \\(90\\) minutes is \\(1\\) hour \\(30\\) minutes, which is \\(1.5\\) hours, not \\(0.9\\) hours, so the second leg is \\(10 × 1.5 = 15\\) km. The first line is right, and Step 2 is the first wrong line."
      },
      {
        "text": "Step 3: \\(8 + 9 = 17\\) km",
        "correct": false,
        "feedback": "Chose Step 3: \\(8 + 9 = 17\\) km. Thought the two distances should be multiplied; the legs follow one another, so they add and this line is right for the values it uses. The wrong line comes earlier.",
        "misconceptionId": "G7-STEP:r1-C"
      },
      {
        "text": "No step is wrong: \\(8 + 9 = 17\\) km",
        "correct": false,
        "feedback": "Chose No step is wrong: \\(8 + 9 = 17\\) km. Checked only the sums; \\(90\\) minutes is \\(1.5\\) hours, not \\(0.9\\) hours, so Step 2 is wrong and the distance should be \\(8 + 15 = 23\\) km.",
        "misconceptionId": "G7-STEP:r1-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for checking a distance working line by line.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-TIME:r1-A",
        "description": "Chose Step 1: \\(16 × 0.5 = 8\\) km",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — Thought \\(30\\) minutes should be \\(0.3\\) hours; \\(30 ÷ 60 = 0.5\\), so this line is right.",
        "remediation": "An hour has 60 minutes, not 100; for time zones add or subtract the difference and say which clock the answer uses."
      },
      {
        "misconceptionId": "G7-STEP:r1-C",
        "description": "Chose Step 3: \\(8 + 9 = 17\\) km",
        "rootCause": "Error Location Misidentified — Thought the two distances should be multiplied; the legs follow one another, so they add and this line is right for the values it uses.",
        "remediation": "The wrong line comes earlier."
      },
      {
        "misconceptionId": "G7-STEP:r1-D",
        "description": "Chose No step is wrong: \\(8 + 9 = 17\\) km",
        "rootCause": "Error Location Misidentified — Checked only the sums; \\(90\\) minutes is \\(1.5\\) hours, not \\(0.9\\) hours, so Step 2 is wrong and the distance should be \\(8 + 15 = 23\\) km.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      }
    ]
  },
  {
    "itemId": "r2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Area scale factors, dissection and nets",
    "question": "This net is folded to make a small tent with triangular ends \\(3\\) cm high. How much space is inside the tent?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 736.98 600\" width=\"736.98\" height=\"600\" role=\"img\" aria-label=\"A flat net made of 3 rectangles side by side in one row, all the same height, with a triangle joined to the top of the first rectangle and a triangle joined to its bottom. The edge it shares with the neighbouring face of the triangle above the first rectangle is labelled 8 cm. The left edge of the triangle above the first rectangle is labelled 5 cm. The left edge of the first rectangle from the left is labelled 9 cm.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A flat net made of 3 rectangles side by side in one row, all the same height, with a triangle joined to the top of the first rectangle and a triangle joined to its bottom. The edge it shares with the neighbouring face of the triangle above the first rectangle is labelled 8 cm. The left edge of the triangle above the first rectangle is labelled 5 cm. The left edge of the first rectangle from the left is labelled 9 cm.</title>\n<polygon class=\"face\" points=\"100.98,156 356.98,156 356.98,444 100.98,444\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<polygon class=\"face\" points=\"356.98,156 516.98,156 516.98,444 356.98,444\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<polygon class=\"face\" points=\"516.98,156 676.98,156 676.98,444 516.98,444\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<polygon class=\"face\" points=\"100.98,156 356.98,156 228.98,60\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<polygon class=\"face\" points=\"100.98,444 356.98,444 228.98,540\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<text class=\"dim-label\" x=\"228.98\" y=\"145.5\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">8 cm</text>\n<text class=\"dim-label\" x=\"151.184\" y=\"89.605\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">5 cm</text>\n<text class=\"dim-label\" x=\"75.99\" y=\"300\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">9 cm</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(216\\) cm³",
        "correct": false,
        "feedback": "Chose \\(216\\) cm³. Multiplied \\(8 × 3 × 9\\) and did not halve for the triangle; each end has area \\(8 × 3 ÷ 2 = 12\\) cm², so the volume is \\(12 × 9 = 108\\) cm³.",
        "misconceptionId": "G7-TRIHALF:r2-A"
      },
      {
        "text": "\\(54\\) cm³",
        "correct": false,
        "feedback": "Chose \\(54\\) cm³. Halved twice \\((8 × 3 ÷ 4 × 9)\\); an end is halved only once, so its area is \\(8 × 3 ÷ 2 = 12\\) cm² and the volume is \\(12 × 9 = 108\\) cm³.",
        "misconceptionId": "G7-INCOMPLETE:r2-B"
      },
      {
        "text": "\\(96\\) cm³",
        "correct": false,
        "feedback": "Chose \\(96\\) cm³. Multiplied the end area \\(12\\) cm² by \\(8\\), the base, instead of the \\(9\\) cm length; the volume is \\(12 × 9 = 108\\) cm³.",
        "misconceptionId": "G7-WRONGOP:r2-C"
      },
      {
        "text": "\\(108\\) cm³",
        "correct": true,
        "feedback": "Correct. Each end has base \\(8\\) cm and height \\(3\\) cm, so its area is \\(8 × 3 ÷ 2 = 12\\) cm², and the volume is \\(12 × 9 = 108\\) cm³."
      }
    ],
    "backward": "Earlier in this chapter the volume of a prism was found from the area of its triangular end and its length.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-TRIHALF:r2-A",
        "description": "Chose \\(216\\) cm³",
        "rootCause": "Triangle Area Not Halved, or Halved Twice — Multiplied \\(8 × 3 × 9\\) and did not halve for the triangle; each end has area \\(8 × 3 ÷ 2 = 12\\) cm², so the volume is \\(12 × 9 = 108\\) cm³.",
        "remediation": "A triangle is half of the rectangle with the same base and height: base × height ÷ 2, halving once."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:r2-B",
        "description": "Chose \\(54\\) cm³",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Halved twice \\((8 × 3 ÷ 4 × 9)\\); an end is halved only once, so its area is \\(8 × 3 ÷ 2 = 12\\) cm² and the volume is \\(12 × 9 = 108\\) cm³.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G7-WRONGOP:r2-C",
        "description": "Chose \\(96\\) cm³",
        "rootCause": "Wrong Operation Substituted — Multiplied the end area \\(12\\) cm² by \\(8\\), the base, instead of the \\(9\\) cm length; the volume is \\(12 × 9 = 108\\) cm³.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "r3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Work and combined rates",
    "question": "Ravi and Sana start ploughing a field together. After \\(2\\) days Sana has to go. How many more days does Ravi take to finish the field alone? Rates: Ravi \\(24\\) days, Sana \\(8\\) days",
    "options": [
      {
        "text": "\\(4\\) days",
        "correct": false,
        "feedback": "Chose \\(4\\) days. Kept both workers for the rest too (\\(\\frac{2}{3}\\) left at \\(\\frac{1}{6}\\) a day is \\(4\\) days); Sana has left, so only Ravi's \\(\\frac{1}{24}\\) a day is working: \\(\\frac{2}{3} ÷ \\frac{1}{24} = 16\\) days.",
        "misconceptionId": "G7-WORKRATE:r3-A"
      },
      {
        "text": "\\(24\\) days",
        "correct": false,
        "feedback": "Chose \\(24\\) days. Gave Ravi's time for the whole field and forgot the \\(2\\) days of joint work, which did \\(2 × \\frac{1}{6} = \\frac{1}{3}\\) of it; only \\(\\frac{2}{3}\\) is left, and \\(\\frac{2}{3}\\) of \\(24\\) days is \\(16\\) days.",
        "misconceptionId": "G7-INCOMPLETE:r3-B"
      },
      {
        "text": "\\(16\\) days",
        "correct": true,
        "feedback": "Correct. Together they do \\(\\frac{1}{24} + \\frac{1}{8} = \\frac{1}{6}\\) of the field a day, so in \\(2\\) days they do \\(\\frac{1}{3}\\). The other \\(\\frac{2}{3}\\) is Ravi's alone at \\(\\frac{1}{24}\\) a day, which is \\(16\\) days."
      },
      {
        "text": "\\(12\\) days",
        "correct": false,
        "feedback": "Chose \\(12\\) days. Took half of the field as left (half of \\(24\\) days is \\(12\\)); in \\(2\\) days the two workers do \\(2 × \\frac{1}{6} = \\frac{1}{3}\\) of the field, so \\(\\frac{2}{3}\\) is left and Ravi needs \\(16\\) days.",
        "misconceptionId": "G7-WORKRATE:r3-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for one worker leaving and the other finishing alone.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-WORKRATE:r3-A",
        "description": "Chose \\(4\\) days",
        "rootCause": "Combined Work Rate Misused (Work and Time) — Kept both workers for the rest too (\\(\\frac{2}{3}\\) left at \\(\\frac{1}{6}\\) a day is \\(4\\) days); Sana has left, so only Ravi's \\(\\frac{1}{24}\\) a day is working: \\(\\frac{2}{3} ÷ \\frac{1}{24} = 16\\) days.",
        "remediation": "Find the work of one worker in one day (or the part of the job each does in a day), add the rates, then divide the whole job by the total rate."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:r3-B",
        "description": "Chose \\(24\\) days",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Gave Ravi's time for the whole field and forgot the \\(2\\) days of joint work, which did \\(2 × \\frac{1}{6} = \\frac{1}{3}\\) of it; only \\(\\frac{2}{3}\\) is left, and \\(\\frac{2}{3}\\) of \\(24\\) days is \\(16\\) days.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G7-WORKRATE:r3-D",
        "description": "Chose \\(12\\) days",
        "rootCause": "Combined Work Rate Misused (Work and Time) — Took half of the field as left (half of \\(24\\) days is \\(12\\)); in \\(2\\) days the two workers do \\(2 × \\frac{1}{6} = \\frac{1}{3}\\) of the field, so \\(\\frac{2}{3}\\) is left and Ravi needs \\(16\\) days.",
        "remediation": "Find the work of one worker in one day (or the part of the job each does in a day), add the rates, then divide the whole job by the total rate."
      }
    ]
  },
  {
    "itemId": "r4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Number puzzles",
    "question": "Each letter is one digit and different letters are different digits. No number starts with \\(0\\). Which digit does R stand for? Digits: PQ × \\(4\\) = RQP",
    "options": [
      {
        "text": "digit \\(3\\)",
        "correct": true,
        "feedback": "Correct. Trying the digits for Q shows that only \\(8\\) for P and \\(2\\) for Q works: \\(82 × 4 = 328\\), so R is \\(3\\)."
      },
      {
        "text": "digit \\(0\\)",
        "correct": false,
        "feedback": "Chose digit \\(0\\). Allowed P to be \\(0\\) because \\(4 × 5 = 20\\) ends in \\(0\\), so PQ would be \\(05\\) and the answer reads \\(020\\); a number does not start with \\(0\\).",
        "misconceptionId": "G7-UNITSDIGIT:r4-B"
      },
      {
        "text": "digit \\(1\\)",
        "correct": false,
        "feedback": "Chose digit \\(1\\). Found PQ as \\(28\\) from \\(4 × 8 = 32\\) and took R from the first digit of \\(28 × 4 = 112\\) without comparing the other two digits; RQP would be \\(182\\), not \\(112\\).",
        "misconceptionId": "G7-INCOMPLETE:r4-C"
      },
      {
        "text": "digit \\(2\\)",
        "correct": false,
        "feedback": "Chose digit \\(2\\). Checked only the last column: \\(4 × 4 = 16\\) ends in \\(6\\), so PQ would be \\(64\\), and R was read as the first digit of \\(64 × 4 = 256\\); but RQP would then be \\(246\\), not \\(256\\).",
        "misconceptionId": "G7-UNITSDIGIT:r4-D"
      }
    ],
    "backward": "Earlier in this chapter a letter puzzle was solved by trying digits and checking the whole answer.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-UNITSDIGIT:r4-B",
        "description": "Chose digit \\(0\\)",
        "rootCause": "Units Digit Found From the Wrong Digits — Allowed P to be \\(0\\) because \\(4 × 5 = 20\\) ends in \\(0\\), so PQ would be \\(05\\) and the answer reads \\(020\\); a number does not start with \\(0\\).",
        "remediation": "Only units digits decide the last digit: multiply (or add) the units digits and keep the units digit of that result."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:r4-C",
        "description": "Chose digit \\(1\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Found PQ as \\(28\\) from \\(4 × 8 = 32\\) and took R from the first digit of \\(28 × 4 = 112\\) without comparing the other two digits; RQP would be \\(182\\), not \\(112\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G7-UNITSDIGIT:r4-D",
        "description": "Chose digit \\(2\\)",
        "rootCause": "Units Digit Found From the Wrong Digits — Checked only the last column: \\(4 × 4 = 16\\) ends in \\(6\\), so PQ would be \\(64\\), and R was read as the first digit of \\(64 × 4 = 256\\); but RQP would then be \\(246\\), not \\(256\\).",
        "remediation": "Only units digits decide the last digit: multiply (or add) the units digits and keep the units digit of that result."
      }
    ]
  },
  {
    "itemId": "r5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Circle area, sectors and rings",
    "question": "A dartboard has a green ring between two circles with the same centre, as drawn. What fraction of the figure is green?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" width=\"260\" height=\"260\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 260 260\" role=\"img\" data-scale=\"10.8\" data-kind=\"circle\" data-shade=\"ring\">\n<g transform=\"translate(0 0)\">\n<path class=\"shade\" fill-rule=\"evenodd\" fill=\"#bfdbfe\" d=\"M 22 130 A 108 108 0 1 0 238 130 A 108 108 0 1 0 22 130 Z M 86.8 130 A 43.2 43.2 0 1 0 173.2 130 A 43.2 43.2 0 1 0 86.8 130 Z\"/>\n<circle class=\"outer\" cx=\"130\" cy=\"130\" r=\"108\" fill=\"none\" stroke=\"#1d4ed8\" stroke-width=\"2\"/>\n<circle class=\"inner\" cx=\"130\" cy=\"130\" r=\"43.2\" fill=\"none\" stroke=\"#1d4ed8\" stroke-width=\"2\"/>\n<circle class=\"centre\" cx=\"130\" cy=\"130\" r=\"2.5\" fill=\"#1f2937\"/>\n<line class=\"radius\" x1=\"130\" y1=\"130\" x2=\"231.49\" y2=\"93.06\" stroke=\"#1f2937\" stroke-width=\"1.5\" stroke-dasharray=\"4 3\"/>\n<text class=\"lab-r\" x=\"180.74\" y=\"107.53\" text-anchor=\"middle\" font-size=\"13\" fill=\"#1f2937\">10 cm</text>\n<line class=\"radius\" x1=\"130\" y1=\"130\" x2=\"89.41\" y2=\"144.78\" stroke=\"#1f2937\" stroke-width=\"1.5\" stroke-dasharray=\"4 3\"/>\n<text class=\"lab-r_in\" x=\"109.7\" y=\"133.39\" text-anchor=\"middle\" font-size=\"13\" fill=\"#1f2937\">4 cm</text>\n</g></svg></div>",
    "options": [
      {
        "text": "\\(\\frac{17}{25}\\) of the figure",
        "correct": false,
        "feedback": "Chose \\(\\frac{17}{25}\\) of the figure. Doubled the inner circle \\((2 × 16 = 32)\\) before taking it away, so \\(100 − 32 = 68\\) and \\(68 ÷ 100 = \\frac{17}{25}\\); the inner circle is \\(4 × 4 = 16{\\pi}\\) once, so the ring is \\(84{\\pi}\\) and \\(84 ÷ 100 = \\frac{21}{25}\\).",
        "misconceptionId": "G7-RINGAREA:r5-A"
      },
      {
        "text": "\\(\\frac{21}{25}\\) of the figure",
        "correct": true,
        "feedback": "Correct. The board is \\(10 × 10 = 100{\\pi}\\) cm² and the inner circle is \\(4 × 4 = 16{\\pi}\\) cm², so the green ring is \\(100{\\pi} − 16{\\pi} = 84{\\pi}\\) cm², and \\(84 ÷ 100 = \\frac{21}{25}\\)."
      },
      {
        "text": "\\(\\frac{24}{25}\\) of the figure",
        "correct": false,
        "feedback": "Chose \\(\\frac{24}{25}\\) of the figure. Took \\(4\\) and not \\(16\\) from \\(100\\) \\((100 − 4 = 96)\\); the inner circle is \\(4 × 4 = 16{\\pi}\\), so the ring is \\(84{\\pi}\\) and \\(84 ÷ 100 = \\frac{21}{25}\\).",
        "misconceptionId": "G7-RINGAREA:r5-C"
      },
      {
        "text": "\\(\\frac{9}{25}\\) of the figure",
        "correct": false,
        "feedback": "Chose \\(\\frac{9}{25}\\) of the figure. Squared the ring's width (\\(10 − 4 = 6\\), \\(36\\) out of \\(100\\) is \\(\\frac{9}{25}\\)); the ring is the big circle less the inner circle, \\(100{\\pi} − 16{\\pi} = 84{\\pi}\\), and \\(84 ÷ 100 = \\frac{21}{25}\\).",
        "misconceptionId": "G7-RINGAREA:r5-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the fraction of a figure that is a ring.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-RINGAREA:r5-A",
        "description": "Chose \\(\\frac{17}{25}\\) of the figure",
        "rootCause": "Ring or Cut-Out Area Found Wrongly (Circle Area) — Doubled the inner circle \\((2 × 16 = 32)\\) before taking it away, so \\(100 − 32 = 68\\) and \\(68 ÷ 100 = \\frac{17}{25}\\); the inner circle is \\(4 × 4 = 16{\\pi}\\) once, so the ring is \\(84{\\pi}\\) and \\(84 ÷ 100 = \\frac{21}{25}\\).",
        "remediation": "A ring is the big circle's area minus the small circle's area: π(R × R − r × r), never π × (R − r) squared. Take away every part that is not covered."
      },
      {
        "misconceptionId": "G7-RINGAREA:r5-C",
        "description": "Chose \\(\\frac{24}{25}\\) of the figure",
        "rootCause": "Ring or Cut-Out Area Found Wrongly (Circle Area) — Took \\(4\\) and not \\(16\\) from \\(100\\) \\((100 − 4 = 96)\\); the inner circle is \\(4 × 4 = 16{\\pi}\\), so the ring is \\(84{\\pi}\\) and \\(84 ÷ 100 = \\frac{21}{25}\\).",
        "remediation": "A ring is the big circle's area minus the small circle's area: π(R × R − r × r), never π × (R − r) squared. Take away every part that is not covered."
      },
      {
        "misconceptionId": "G7-RINGAREA:r5-D",
        "description": "Chose \\(\\frac{9}{25}\\) of the figure",
        "rootCause": "Ring or Cut-Out Area Found Wrongly (Circle Area) — Squared the ring's width (\\(10 − 4 = 6\\), \\(36\\) out of \\(100\\) is \\(\\frac{9}{25}\\)); the ring is the big circle less the inner circle, \\(100{\\pi} − 16{\\pi} = 84{\\pi}\\), and \\(84 ÷ 100 = \\frac{21}{25}\\).",
        "remediation": "A ring is the big circle's area minus the small circle's area: π(R × R − r × r), never π × (R − r) squared. Take away every part that is not covered."
      }
    ]
  },
  {
    "itemId": "r6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Synthesis: rates and measure joined",
    "question": "A square floor of side \\(10\\) m has a round rangoli of radius \\(5\\) m drawn on it. The rest of the floor is tiled at \\(4\\) rupees for each m². Use \\({\\pi} = 3.14\\). What does the tiling cost?",
    "options": [
      {
        "text": "\\(86\\) rupees",
        "correct": true,
        "feedback": "Correct. The floor is \\(10 × 10 = 100\\) m² and the rangoli is \\(5 × 5 × 3.14 = 78.5\\) m², so the tiled part is \\(100 − 78.5 = 21.5\\) m², which costs \\(21.5 × 4 = 86\\) rupees."
      },
      {
        "text": "\\(88\\) rupees",
        "correct": false,
        "feedback": "Chose \\(88\\) rupees. Rounded the tiled part \\(21.5\\) m² up to \\(22\\) m² \\((22 × 4)\\); the tiled part is exactly \\(21.5\\) m², so the cost is \\(21.5 × 4 = 86\\) rupees.",
        "misconceptionId": "G7-ROUND:r6-B"
      },
      {
        "text": "\\(314\\) rupees",
        "correct": false,
        "feedback": "Chose \\(314\\) rupees. Tiled the rangoli \\((78.5 × 4)\\); the tiling is on the rest of the floor, \\(100 − 78.5 = 21.5\\) m², so the cost is \\(21.5 × 4 = 86\\) rupees.",
        "misconceptionId": "G7-RINGAREA:r6-C"
      },
      {
        "text": "\\(300\\) rupees",
        "correct": false,
        "feedback": "Chose \\(300\\) rupees. Left out \\({\\pi}\\), so the circle came out as \\(25\\) m²; the circle is \\(5 × 5 × 3.14 = 78.5\\) m², the tiled part is \\(21.5\\) m² and the cost is \\(21.5 × 4 = 86\\) rupees.",
        "misconceptionId": "G7-INCOMPLETE:r6-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill priced the part of a square left round a circle.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-ROUND:r6-B",
        "description": "Chose \\(88\\) rupees",
        "rootCause": "Rounding or Significant Figures Error — Rounded the tiled part \\(21.5\\) m² up to \\(22\\) m² \\((22 × 4)\\); the tiled part is exactly \\(21.5\\) m², so the cost is \\(21.5 × 4 = 86\\) rupees.",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      },
      {
        "misconceptionId": "G7-RINGAREA:r6-C",
        "description": "Chose \\(314\\) rupees",
        "rootCause": "Ring or Cut-Out Area Found Wrongly (Circle Area) — Tiled the rangoli \\((78.5 × 4)\\); the tiling is on the rest of the floor, \\(100 − 78.5 = 21.5\\) m², so the cost is \\(21.5 × 4 = 86\\) rupees.",
        "remediation": "A ring is the big circle's area minus the small circle's area: π(R × R − r × r), never π × (R − r) squared. Take away every part that is not covered."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:r6-D",
        "description": "Chose \\(300\\) rupees",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Left out \\({\\pi}\\), so the circle came out as \\(25\\) m²; the circle is \\(5 × 5 × 3.14 = 78.5\\) m², the tiled part is \\(21.5\\) m² and the cost is \\(21.5 × 4 = 86\\) rupees.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "r7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Speed, distance and time",
    "question": "A cyclist rests for one hour of her ride. What is her speed after the rest? Table: Columns time, distance; \\(1\\) hour — \\(12\\) km; \\(2\\) hours — \\(24\\) km; \\(3\\) hours — \\(24\\) km; \\(6\\) hours — \\(78\\) km",
    "options": [
      {
        "text": "\\(13\\) km/h",
        "correct": false,
        "feedback": "Chose \\(13\\) km/h. Divided the whole \\(78\\) km by the whole \\(6\\) hours; the question asks for the stretch after the rest, \\(78 − 24 = 54\\) km in \\(3\\) hours, which is \\(18\\) km/h.",
        "misconceptionId": "G7-WRONGQ:r7-A"
      },
      {
        "text": "\\(26\\) km/h",
        "correct": false,
        "feedback": "Chose \\(26\\) km/h. Divided the whole \\(78\\) km by the \\(3\\) hours of the stretch; the \\(24\\) km before the stretch must come off, \\(54 ÷ 3 = 18\\) km/h.",
        "misconceptionId": "G7-TIME:r7-B"
      },
      {
        "text": "\\(13.5\\) km/h",
        "correct": false,
        "feedback": "Chose \\(13.5\\) km/h. Counted the rest hour inside the stretch, \\(54 ÷ 4\\); the rest ends at \\(3\\) hours, so the stretch lasts \\(3\\) hours and \\(54 ÷ 3 = 18\\) km/h.",
        "misconceptionId": "G7-COUNT:r7-C"
      },
      {
        "text": "\\(18\\) km/h",
        "correct": true,
        "feedback": "Correct. The distance stays at \\(24\\) km from \\(2\\) hours to \\(3\\) hours, so that hour is the rest. From \\(3\\) hours to \\(6\\) hours she rides \\(78 − 24 = 54\\) km in \\(3\\) hours, so her speed is \\(54 ÷ 3 = 18\\) km/h."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the speed after a stop from a table.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-WRONGQ:r7-A",
        "description": "Chose \\(13\\) km/h",
        "rootCause": "Wrong Value Reported — Divided the whole \\(78\\) km by the whole \\(6\\) hours; the question asks for the stretch after the rest, \\(78 − 24 = 54\\) km in \\(3\\) hours, which is \\(18\\) km/h.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G7-TIME:r7-B",
        "description": "Chose \\(26\\) km/h",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — Divided the whole \\(78\\) km by the \\(3\\) hours of the stretch; the \\(24\\) km before the stretch must come off, \\(54 ÷ 3 = 18\\) km/h.",
        "remediation": "An hour has 60 minutes, not 100; for time zones add or subtract the difference and say which clock the answer uses."
      },
      {
        "misconceptionId": "G7-COUNT:r7-C",
        "description": "Chose \\(13.5\\) km/h",
        "rootCause": "Counting Off-By-One — Counted the rest hour inside the stretch, \\(54 ÷ 4\\); the rest ends at \\(3\\) hours, so the stretch lasts \\(3\\) hours and \\(54 ÷ 3 = 18\\) km/h.",
        "remediation": "Count with a small case first and decide whether the end points are included."
      }
    ]
  },
  {
    "itemId": "r8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Area scale factors, dissection and nets",
    "question": "A tent flap PQR is drawn on a grid of \\(1\\) cm squares. The line DE joins the midpoints of PR and QR. What is the area of the part below DE?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-10 0 308 292\" width=\"308\" height=\"292\" role=\"img\" aria-label=\"A coordinate grid with x from 0 to 8 and y from 0 to 8; point P at (0, 0); point Q at (8, 0); point R at (4, 8); point D at (2, 4); point E at (6, 4); segment DE is drawn; the object shape with vertices P, Q, R is drawn.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with x from 0 to 8 and y from 0 to 8; point P at (0, 0); point Q at (8, 0); point R at (4, 8); point D at (2, 4); point E at (6, 4); segment DE is drawn; the object shape with vertices P, Q, R is drawn.</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"34\" x2=\"118\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"34\" x2=\"146\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"34\" x2=\"174\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"34\" x2=\"202\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"230\" y1=\"34\" x2=\"230\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"258\" y1=\"34\" x2=\"258\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"258\" x2=\"258\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"230\" x2=\"258\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"202\" x2=\"258\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"174\" x2=\"258\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"146\" x2=\"258\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"258\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"258\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"258\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"258\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<polygon class=\"shape-object\" points=\"34,258 258,258 146,34\" fill=\"#1d4ed8\" fill-opacity=\"0.16\" stroke=\"#1d4ed8\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"258\" x2=\"270\" y2=\"258\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"276,258 267,253 267,263\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"34\" y1=\"268\" x2=\"34\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"34,16 29,25 39,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"280\" y=\"278\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">x</text>\n<text class=\"axis-name\" x=\"44\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">y</text>\n<text class=\"xt\" x=\"62\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"90\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"118\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"xt\" x=\"146\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"xt\" x=\"174\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"xt\" x=\"202\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"xt\" x=\"230\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"xt\" x=\"258\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"yt\" x=\"29\" y=\"234\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"yt\" x=\"29\" y=\"206\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"29\" y=\"178\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"yt\" x=\"29\" y=\"150\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"29\" y=\"122\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"yt\" x=\"29\" y=\"94\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"yt\" x=\"29\" y=\"66\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"yt\" x=\"29\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"origin\" x=\"29\" y=\"273\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<line class=\"segment\" x1=\"90\" y1=\"146\" x2=\"202\" y2=\"146\" stroke=\"#1f2937\" stroke-width=\"2.5\"/>\n<circle class=\"pt\" id=\"pt-P\" cx=\"34\" cy=\"258\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"17\" y=\"276\" text-anchor=\"end\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">P</text>\n<circle class=\"pt\" id=\"pt-Q\" cx=\"258\" cy=\"258\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"265\" y=\"276\" text-anchor=\"start\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">Q</text>\n<circle class=\"pt\" id=\"pt-R\" cx=\"146\" cy=\"34\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"146\" y=\"23\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">R</text>\n<circle class=\"pt\" id=\"pt-D\" cx=\"90\" cy=\"146\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"81\" y=\"151\" text-anchor=\"end\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">D</text>\n<circle class=\"pt\" id=\"pt-E\" cx=\"202\" cy=\"146\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"211\" y=\"151\" text-anchor=\"start\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">E</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(8\\) cm²",
        "correct": false,
        "feedback": "Chose \\(8\\) cm². Gave the area of the small triangle RDE \\((32 ÷ 4)\\); the part below DE is the rest of triangle PQR, so \\(32 − 8 = 24\\) cm².",
        "misconceptionId": "G7-OTHER:r8-A"
      },
      {
        "text": "\\(32\\) cm²",
        "correct": false,
        "feedback": "Chose \\(32\\) cm². Multiplied the base \\(8\\) cm by the height \\(4\\) cm of the trapezoid as if it were a rectangle; its top edge DE is only \\(4\\) cm long, so its area is \\(32 − 8 = 24\\) cm².",
        "misconceptionId": "G7-INCOMPLETE:r8-B"
      },
      {
        "text": "\\(24\\) cm²",
        "correct": true,
        "feedback": "Correct. Triangle PQR has area \\(8 × 8 ÷ 2 = 32\\) cm². Triangle RDE has sides half as long, so its area is \\(32 ÷ 4 = 8\\) cm², and the trapezoid has area \\(32 − 8 = 24\\) cm²."
      },
      {
        "text": "\\(48\\) cm²",
        "correct": false,
        "feedback": "Chose \\(48\\) cm². Used the full height of triangle PQR, \\(8\\) cm, for the trapezoid; it is only \\(4\\) cm high, and the easier way is \\(32 − 8 = 24\\) cm².",
        "misconceptionId": "G7-INCOMPLETE:r8-D"
      }
    ],
    "backward": "Earlier in this chapter a triangle cut at the midpoints of two sides was split into a small triangle and a trapezoid.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-OTHER:r8-A",
        "description": "Chose \\(8\\) cm²",
        "rootCause": "Not Yet Grouped (Grade 7) — Gave the area of the small triangle RDE \\((32 ÷ 4)\\); the part below DE is the rest of triangle PQR, so \\(32 − 8 = 24\\) cm².",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:r8-B",
        "description": "Chose \\(32\\) cm²",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Multiplied the base \\(8\\) cm by the height \\(4\\) cm of the trapezoid as if it were a rectangle; its top edge DE is only \\(4\\) cm long, so its area is \\(32 − 8 = 24\\) cm².",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:r8-D",
        "description": "Chose \\(48\\) cm²",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Used the full height of triangle PQR, \\(8\\) cm, for the trapezoid; it is only \\(4\\) cm high, and the easier way is \\(32 − 8 = 24\\) cm².",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "r9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Work and combined rates",
    "question": "Four machines print \\(300\\) pages in \\(3\\) hours. At the same rate, how many pages do \\(6\\) machines print in \\(5\\) hours?",
    "options": [
      {
        "text": "\\(450\\) pages",
        "correct": false,
        "feedback": "Chose \\(450\\) pages. Changed the machines from \\(4\\) to \\(6\\) but kept the \\(3\\) hours \\((300 × 6 ÷ 4 = 450)\\); the machines run for \\(5\\) hours, and one machine prints \\(25\\) pages an hour, so \\(6 × 5 × 25 = 750\\) pages.",
        "misconceptionId": "G7-TIME:r9-A"
      },
      {
        "text": "\\(375\\) pages",
        "correct": false,
        "feedback": "Chose \\(375\\) pages. Found the pages one machine prints \\((300 ÷ 4 = 75)\\) and multiplied by the \\(5\\) hours; those \\(75\\) pages took \\(3\\) hours, so a machine prints \\(25\\) an hour and \\(6\\) machines in \\(5\\) hours print \\(6 × 5 × 25 = 750\\) pages.",
        "misconceptionId": "G7-TIME:r9-B"
      },
      {
        "text": "\\(600\\) pages",
        "correct": false,
        "feedback": "Chose \\(600\\) pages. Used the first \\(4\\) hours instead of \\(5\\) \\((25 × 6 × 4 = 600)\\); the machines run for \\(5\\) hours, so \\(6 × 5 × 25 = 750\\) pages.",
        "misconceptionId": "G7-WRONGOP:r9-C"
      },
      {
        "text": "\\(750\\) pages",
        "correct": true,
        "feedback": "Correct. One machine prints \\(300 ÷ 4 ÷ 3 = 25\\) pages an hour, so \\(6\\) machines in \\(5\\) hours print \\(6 × 5 × 25 = 750\\) pages."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for a rate for one worker used for more workers and more time.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-TIME:r9-A",
        "description": "Chose \\(450\\) pages",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — Changed the machines from \\(4\\) to \\(6\\) but kept the \\(3\\) hours \\((300 × 6 ÷ 4 = 450)\\); the machines run for \\(5\\) hours, and one machine prints \\(25\\) pages an hour, so \\(6 × 5 × 25 = 750\\) pages.",
        "remediation": "An hour has 60 minutes, not 100; for time zones add or subtract the difference and say which clock the answer uses."
      },
      {
        "misconceptionId": "G7-TIME:r9-B",
        "description": "Chose \\(375\\) pages",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — Found the pages one machine prints \\((300 ÷ 4 = 75)\\) and multiplied by the \\(5\\) hours; those \\(75\\) pages took \\(3\\) hours, so a machine prints \\(25\\) an hour and \\(6\\) machines in \\(5\\) hours print \\(6 × 5 × 25 = 750\\) pages.",
        "remediation": "An hour has 60 minutes, not 100; for time zones add or subtract the difference and say which clock the answer uses."
      },
      {
        "misconceptionId": "G7-WRONGOP:r9-C",
        "description": "Chose \\(600\\) pages",
        "rootCause": "Wrong Operation Substituted — Used the first \\(4\\) hours instead of \\(5\\) \\((25 × 6 × 4 = 600)\\); the machines run for \\(5\\) hours, so \\(6 × 5 × 25 = 750\\) pages.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "r10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Number puzzles",
    "question": "Three buses take people to a cricket ground on day \\(1\\) and day \\(4\\). Day \\(4\\)'s numbers are day \\(1\\)'s numbers times one whole number. How many people ride bus \\(2\\) on day \\(4\\)? Table: Columns bus \\(1\\), bus \\(2\\), bus \\(3\\); Day \\(1\\) — \\(7\\), \\(24\\), \\(25\\); Day \\(4\\) — \\(28\\), ☐, \\(100\\)",
    "options": [
      {
        "text": "\\(6\\) people",
        "correct": false,
        "feedback": "Chose \\(6\\) people. Divided \\(24\\) by the multiplier \\(4\\); the day \\(1\\) number is multiplied by it, not divided.",
        "misconceptionId": "G7-OTHER:r10-A"
      },
      {
        "text": "\\(72\\) people",
        "correct": false,
        "feedback": "Chose \\(72\\) people. Multiplied \\(24\\) by \\(3\\), the number of buses, instead of by the multiplier \\(4\\).",
        "misconceptionId": "G7-WRONGOP:r10-B"
      },
      {
        "text": "\\(96\\) people",
        "correct": true,
        "feedback": "Correct. Day \\(4\\) has \\(28\\) where day \\(1\\) has \\(7\\), so the multiplier is \\(4\\); bus \\(2\\) carries \\(24 × 4 = 96\\) people."
      },
      {
        "text": "\\(80\\) people",
        "correct": false,
        "feedback": "Chose \\(80\\) people. Multiplied only the \\(20\\) of \\(24\\) by \\(4\\) and left out the \\(4\\) ones (\\(4 × 4 = 16\\) more); the whole \\(24\\) is multiplied.",
        "misconceptionId": "G7-INCOMPLETE:r10-D"
      }
    ],
    "backward": "Earlier in this chapter a blank in a table of multiples was found with the multiplier.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-OTHER:r10-A",
        "description": "Chose \\(6\\) people",
        "rootCause": "Not Yet Grouped (Grade 7) — Divided \\(24\\) by the multiplier \\(4\\); the day \\(1\\) number is multiplied by it, not divided.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G7-WRONGOP:r10-B",
        "description": "Chose \\(72\\) people",
        "rootCause": "Wrong Operation Substituted — Multiplied \\(24\\) by \\(3\\), the number of buses, instead of by the multiplier \\(4\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:r10-D",
        "description": "Chose \\(80\\) people",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Multiplied only the \\(20\\) of \\(24\\) by \\(4\\) and left out the \\(4\\) ones (\\(4 × 4 = 16\\) more); the whole \\(24\\) is multiplied.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "r11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Circle area, sectors and rings",
    "question": "A pizza of radius \\(10\\) cm is cut by radii \\(72\\)° apart into equal slices. What area does one slice cover, in terms of \\({\\pi}\\)?",
    "options": [
      {
        "text": "\\(100{\\pi}\\) cm²",
        "correct": false,
        "feedback": "Chose \\(100{\\pi}\\) cm². Gave the whole pizza \\((10 × 10 = 100)\\) with no fraction; a slice is \\(72 ÷ 360 = \\frac{1}{5}\\) of it, \\(100 ÷ 5 = 20\\), so the area is \\(20{\\pi}\\) cm².",
        "misconceptionId": "G7-SECTORFRAC:r11-A"
      },
      {
        "text": "\\(20{\\pi}\\) cm²",
        "correct": true,
        "feedback": "Correct. The whole pizza is \\(10 × 10 = 100{\\pi}\\) cm². The angle \\(72\\)° is \\(72 ÷ 360 = \\frac{1}{5}\\) of a full turn, so one slice is \\(100{\\pi} ÷ 5 = 20{\\pi}\\) cm²."
      },
      {
        "text": "\\(2{\\pi}\\) cm²",
        "correct": false,
        "feedback": "Chose \\(2{\\pi}\\) cm². Took \\(\\frac{1}{5}\\) of the radius \\((10 ÷ 5 = 2)\\) and did not square it; take \\(\\frac{1}{5}\\) of the area instead, \\(100 ÷ 5 = 20\\), so a slice is \\(20{\\pi}\\) cm².",
        "misconceptionId": "G7-WRONGOP:r11-C"
      },
      {
        "text": "\\(50{\\pi}\\) cm²",
        "correct": false,
        "feedback": "Chose \\(50{\\pi}\\) cm². Took half of the pizza for a slice; half is \\(180\\)°, but \\(72 ÷ 360 = \\frac{1}{5}\\), so a slice is \\(100{\\pi} ÷ 5 = 20{\\pi}\\) cm².",
        "misconceptionId": "G7-SECTORFRAC:r11-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the area of a sector from its angle.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-SECTORFRAC:r11-A",
        "description": "Chose \\(100{\\pi}\\) cm²",
        "rootCause": "Sector Part of the Circle Left Out (Circle Area) — Gave the whole pizza \\((10 × 10 = 100)\\) with no fraction; a slice is \\(72 ÷ 360 = \\frac{1}{5}\\) of it, \\(100 ÷ 5 = 20\\), so the area is \\(20{\\pi}\\) cm².",
        "remediation": "A sector of angle a° is a ÷ 360 of the whole circle; a quarter ring is a quarter of the ring."
      },
      {
        "misconceptionId": "G7-WRONGOP:r11-C",
        "description": "Chose \\(2{\\pi}\\) cm²",
        "rootCause": "Wrong Operation Substituted — Took \\(\\frac{1}{5}\\) of the radius \\((10 ÷ 5 = 2)\\) and did not square it; take \\(\\frac{1}{5}\\) of the area instead, \\(100 ÷ 5 = 20\\), so a slice is \\(20{\\pi}\\) cm².",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G7-SECTORFRAC:r11-D",
        "description": "Chose \\(50{\\pi}\\) cm²",
        "rootCause": "Sector Part of the Circle Left Out (Circle Area) — Took half of the pizza for a slice; half is \\(180\\)°, but \\(72 ÷ 360 = \\frac{1}{5}\\), so a slice is \\(100{\\pi} ÷ 5 = 20{\\pi}\\) cm².",
        "remediation": "A sector of angle a° is a ÷ 360 of the whole circle; a quarter ring is a quarter of the ring."
      }
    ]
  },
  {
    "itemId": "r12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Synthesis: rates and measure joined",
    "question": "A running track is a ring with outer radius \\(10\\) m and inner radius \\(3\\) m. A worker lays \\(11\\) m² an hour. Use \\({\\pi} = \\frac{22}{7}\\). How many hours does the worker need?",
    "options": [
      {
        "text": "\\(26\\) hours",
        "correct": true,
        "feedback": "Correct. The ring area is \\((10 × 10 − 3 × 3) × \\frac{22}{7} = 91 × \\frac{22}{7} = 286\\) m², and \\(286 ÷ 11 = 26\\) hours."
      },
      {
        "text": "\\(286\\) hours",
        "correct": false,
        "feedback": "Chose \\(286\\) hours. Gave the area \\(286\\) m² as the time and did not divide by the rate; the time is the area divided by the rate, so \\(286 ÷ 11 = 26\\) hours.",
        "misconceptionId": "G7-TIME:r12-B"
      },
      {
        "text": "\\(22\\) hours",
        "correct": false,
        "feedback": "Chose \\(22\\) hours. Divided the area by \\(13\\), the sum of the radii \\((286 ÷ 13)\\), in place of the rate; the time is the area divided by the rate, \\(286 ÷ 11 = 26\\) hours.",
        "misconceptionId": "G7-DEFOP:r12-C"
      },
      {
        "text": "\\(13\\) hours",
        "correct": false,
        "feedback": "Chose \\(13\\) hours. Halved the area of the ring before dividing \\((286 ÷ 2 = 143)\\); the whole ring must be laid, \\(286\\) m², so the time is \\(286 ÷ 11 = 26\\) hours.",
        "misconceptionId": "G7-WORKBACK:r12-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill timed a worker on a ring.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-TIME:r12-B",
        "description": "Chose \\(286\\) hours",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — Gave the area \\(286\\) m² as the time and did not divide by the rate; the time is the area divided by the rate, so \\(286 ÷ 11 = 26\\) hours.",
        "remediation": "An hour has 60 minutes, not 100; for time zones add or subtract the difference and say which clock the answer uses."
      },
      {
        "misconceptionId": "G7-DEFOP:r12-C",
        "description": "Chose \\(22\\) hours",
        "rootCause": "Defined Rule Substituted Wrongly (a and b Order) — Divided the area by \\(13\\), the sum of the radii \\((286 ÷ 13)\\), in place of the rate; the time is the area divided by the rate, \\(286 ÷ 11 = 26\\) hours.",
        "remediation": "Put the first number in place of a and the second in place of b, then follow the rule exactly, step by step."
      },
      {
        "misconceptionId": "G7-WORKBACK:r12-D",
        "description": "Chose \\(13\\) hours",
        "rootCause": "Inverse Operation Not Used When Working Back — Halved the area of the ring before dividing \\((286 ÷ 2 = 143)\\); the whole ring must be laid, \\(286\\) m², so the time is \\(286 ÷ 11 = 26\\) hours.",
        "remediation": "To work back, start from the end and undo each change in reverse order with its inverse: an addition is undone by subtracting, a multiplication by dividing."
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
  title: "Rates, Measure and Puzzles — Advanced Core",
  subtitle: "Grade 7 · Level 2 · Advanced Core",
  description: "Speed, distance and time, work and combined rates, circle area, sectors and rings, area scale factors, dissection and nets, and number puzzles — warm-up, diagnostic, and spaced recheck for advanced core.",
  clusterNames: CLUSTER_NAMES,
  gateReviewHTML: "<p><strong>Warm-up done.</strong> This level goes one step further than Level 1: the same six topics, with more cases and questions that take two steps. It is untimed. Write your working on paper before you choose. In this chapter speed is the distance gone in one unit of time, and average speed is the whole distance divided by the whole time. A rate is an amount done in one unit of time, and the whole job counts as 1. The radius of a circle is from its centre to its edge, and the diameter is across the circle through the centre. A sector is the slice of a circle between two radii, and a ring is the area between two circles with the same centre. Similar shapes have the same shape and different sizes. The units digit of a number is its last digit, and a remainder is what is left after dividing as far as whole numbers go. Every answer carries its unit, and where a question says to use a value of π you use it. A statement is always true when it holds in every case, and a counterexample is one case that shows a statement is not always true. Information is shown in lines. A Legs line gives the stages of a journey, such as Legs: 60 km at 40 km/h. A Rates line gives each worker or tap and the time it takes alone, such as Rates: Asha 6 days, Binu 12 days. A Table line shows rows, each its name, a dash and its cells, separated by semicolons, and a blank ☐ stands for one missing value. A List line shows a short list of numbers or objects. A Digits line is a puzzle in which each capital letter stands for one digit, different letters for different digits, and a leading letter is never 0. Two letters together, such as AB, are a two-digit number, not A times B. A base-5 numeral uses only the digits 0 to 4, and an ordinary number added to it is a base-10 number. In terms of π means the answer keeps the symbol π, as in 36π cm². An area written 5 × 5 = 25π means 5 × 5 × π, with π kept as a symbol. A Clues line gives numbered clues, and Step lines show a working one line at a time. Where a question shows a picture, a value that the question asks for is not printed on it, and the picture is drawn to scale. Where a rule is needed, the question gives it. Multiplication between numbers is written × and division ÷.</p><p>You will meet all six topics, mixed together. Take your time.</p>",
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
