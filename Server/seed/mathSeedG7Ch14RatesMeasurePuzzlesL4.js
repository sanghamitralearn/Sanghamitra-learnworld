// Rates, Measure and Puzzles — Grade 7, Level 4 (Speed & Strategy).
// Warm-up, diagnostic and spaced recheck items, converted from
// ch14-rates-measure-puzzles-level-4.json (v4 text bank) by seed/tools/convertG7Json.js.
// Run with: node seed/mathSeedG7Ch14RatesMeasurePuzzlesL4.js
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const MathChapter = require('../model/MathChapter');
const MathQuestion = require('../model/MathQuestion');

const GRADE = "grade-7";
const GRADE_LABEL = "Grade 7";
const CHAPTER_SLUG = "ch-14-rates-measure-puzzles";
const CHAPTER_NAME = "Rates, Measure and Puzzles";
const LEVEL = 4;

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
    "tier": "H",
    "question": "Dev walks at \\(6\\) km/h. Eesha leaves the same gate \\(30\\) minutes later at \\(10\\) km/h. How far from the gate does she catch up with Dev?",
    "options": [
      {
        "text": "\\(7.5\\) km",
        "correct": true,
        "feedback": "Correct. In \\(30\\) minutes, which is \\(0.5\\) hours, Dev walks \\(6 × 0.5 = 3\\) km. Eesha gains \\(10 − 6 = 4\\) km each hour, so she catches up after \\(3 ÷ 4 = 0.75\\) hours, having gone \\(10 × 0.75 = 7.5\\) km."
      },
      {
        "text": "\\(3\\) km",
        "correct": false,
        "feedback": "Chose \\(3\\) km. Gave Dev's head start, \\(6 × 0.5 = 3\\) km, and stopped there; Eesha gains \\(10 − 6 = 4\\) km each hour, so she needs \\(3 ÷ 4 = 0.75\\) hours and goes \\(10 × 0.75 = 7.5\\) km.",
        "misconceptionId": "G7-TIME:w1-B"
      },
      {
        "text": "\\(4.5\\) km",
        "correct": false,
        "feedback": "Chose \\(4.5\\) km. Gave only the distance Dev walks after Eesha leaves, \\(6 × 0.75 = 4.5\\) km; he was already \\(3\\) km ahead, so the meeting point is \\(3 + 4.5 = 7.5\\) km from the gate.",
        "misconceptionId": "G7-INCOMPLETE:w1-C"
      },
      {
        "text": "\\(40\\) km",
        "correct": false,
        "feedback": "Chose \\(40\\) km. Used the gain of \\(4\\) km/h as the number of hours, \\(10 × 4\\); the time is the head start divided by the gain, \\(3 ÷ 4 = 0.75\\) hours, and \\(10 × 0.75 = 7.5\\) km.",
        "misconceptionId": "G7-TIME:w1-D"
      }
    ],
    "retryHint": "Find how far ahead Dev is when Eesha sets off.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-TIME:w1-B",
        "description": "Chose \\(3\\) km",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — Gave Dev's head start, \\(6 × 0.5 = 3\\) km, and stopped there; Eesha gains \\(10 − 6 = 4\\) km each hour, so she needs \\(3 ÷ 4 = 0.75\\) hours and goes \\(10 × 0.75 = 7.5\\) km.",
        "remediation": "An hour has 60 minutes, not 100; for time zones add or subtract the difference and say which clock the answer uses."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:w1-C",
        "description": "Chose \\(4.5\\) km",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Gave only the distance Dev walks after Eesha leaves, \\(6 × 0.75 = 4.5\\) km; he was already \\(3\\) km ahead, so the meeting point is \\(3 + 4.5 = 7.5\\) km from the gate.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G7-TIME:w1-D",
        "description": "Chose \\(40\\) km",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — Used the gain of \\(4\\) km/h as the number of hours, \\(10 × 4\\); the time is the head start divided by the gain, \\(3 ÷ 4 = 0.75\\) hours, and \\(10 × 0.75 = 7.5\\) km.",
        "remediation": "An hour has 60 minutes, not 100; for time zones add or subtract the difference and say which clock the answer uses."
      }
    ]
  },
  {
    "itemId": "w2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Area scale factors, dissection and nets",
    "tier": "H",
    "question": "A small triangle with area \\(5\\) cm² is cut off the top of a bigger similar triangle by a line parallel to its base. Each side of the bigger triangle is \\(4\\) times as long as the matching side of the small one. What area is left?",
    "options": [
      {
        "text": "\\(20\\) cm²",
        "correct": false,
        "feedback": "Chose \\(20\\) cm². Multiplied the small area by \\(4\\), the factor for lengths; area grows by \\(4 × 4 = 16\\) times, so the big triangle is \\(80\\) cm² and \\(80 − 5 = 75\\) cm² is left.",
        "misconceptionId": "G7-WRONGOP:w2-A"
      },
      {
        "text": "\\(75\\) cm²",
        "correct": true,
        "feedback": "Correct. Lengths \\(4\\) times as long make the area \\(4 × 4 = 16\\) times as big, so the bigger triangle has area \\(5 × 16 = 80\\) cm², and \\(80 − 5 = 75\\) cm² is left."
      },
      {
        "text": "\\(80\\) cm²",
        "correct": false,
        "feedback": "Chose \\(80\\) cm². Gave the area of the whole bigger triangle \\((5 × 16)\\); what is left is the whole take away the small triangle, \\(80 − 5 = 75\\) cm².",
        "misconceptionId": "G7-COMPARE:w2-C"
      },
      {
        "text": "\\(85\\) cm²",
        "correct": false,
        "feedback": "Chose \\(85\\) cm². Added the small triangle to the bigger one \\((80 + 5)\\); the small triangle is cut off, so \\(80 − 5 = 75\\) cm².",
        "misconceptionId": "G7-COMPARE:w2-D"
      }
    ],
    "retryHint": "Find the area of the whole triangle first, then take the small triangle away.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-WRONGOP:w2-A",
        "description": "Chose \\(20\\) cm²",
        "rootCause": "Wrong Operation Substituted — Multiplied the small area by \\(4\\), the factor for lengths; area grows by \\(4 × 4 = 16\\) times, so the big triangle is \\(80\\) cm² and \\(80 − 5 = 75\\) cm² is left.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G7-COMPARE:w2-C",
        "description": "Chose \\(80\\) cm²",
        "rootCause": "Values Not Actually Compared — Gave the area of the whole bigger triangle \\((5 × 16)\\); what is left is the whole take away the small triangle, \\(80 − 5 = 75\\) cm².",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
      },
      {
        "misconceptionId": "G7-COMPARE:w2-D",
        "description": "Chose \\(85\\) cm²",
        "rootCause": "Values Not Actually Compared — Added the small triangle to the bigger one \\((80 + 5)\\); the small triangle is cut off, so \\(80 − 5 = 75\\) cm².",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
      }
    ]
  },
  {
    "itemId": "w3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Work and combined rates",
    "tier": "H",
    "question": "Tap A alone fills a tank in \\(30\\) hours. Taps A and B together fill it in \\(10\\) hours. How many hours would tap B alone take?",
    "options": [
      {
        "text": "\\(20\\) hours",
        "correct": false,
        "feedback": "Chose \\(20\\) hours. Took the times away \\((30 − 10 = 20)\\); rates are taken away, not times: together they fill \\(\\frac{1}{10}\\) of the tank an hour and tap A fills \\(\\frac{1}{30}\\), so tap B fills \\(\\frac{1}{15}\\) an hour and takes \\(15\\) hours.",
        "misconceptionId": "G7-WRONGOP:w3-A"
      },
      {
        "text": "\\(40\\) hours",
        "correct": false,
        "feedback": "Chose \\(40\\) hours. Added the \\(30\\) hours and the \\(10\\) hours; tap B's rate is what is left of the pair's rate after tap A's: \\(\\frac{1}{10} − \\frac{1}{30} = \\frac{1}{15}\\) of the tank an hour, so \\(15\\) hours.",
        "misconceptionId": "G7-PAIRSUM:w3-B"
      },
      {
        "text": "\\(15\\) hours",
        "correct": true,
        "feedback": "Correct. Together the taps fill \\(\\frac{1}{10}\\) of the tank an hour and tap A fills \\(\\frac{1}{30}\\), so tap B fills \\(\\frac{1}{10} − \\frac{1}{30} = \\frac{3}{30} − \\frac{1}{30} = \\frac{2}{30} = \\frac{1}{15}\\) of the tank an hour, which takes \\(15\\) hours."
      },
      {
        "text": "\\(3\\) hours",
        "correct": false,
        "feedback": "Chose \\(3\\) hours. Divided the times \\((30 ÷ 10 = 3)\\); tap B fills \\(\\frac{1}{10} − \\frac{1}{30} = \\frac{1}{15}\\) of the tank an hour, so it takes \\(15\\) hours.",
        "misconceptionId": "G7-WRONGOP:w3-D"
      }
    ],
    "retryHint": "Write what the two taps fill in one hour together, then take away what tap A fills in one hour.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-WRONGOP:w3-A",
        "description": "Chose \\(20\\) hours",
        "rootCause": "Wrong Operation Substituted — Took the times away \\((30 − 10 = 20)\\); rates are taken away, not times: together they fill \\(\\frac{1}{10}\\) of the tank an hour and tap A fills \\(\\frac{1}{30}\\), so tap B fills \\(\\frac{1}{15}\\) an hour and takes \\(15\\) hours.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G7-PAIRSUM:w3-B",
        "description": "Chose \\(40\\) hours",
        "rootCause": "Pairing Sum Built Wrongly (Number of Pairs or Pair Total) — Added the \\(30\\) hours and the \\(10\\) hours; tap B's rate is what is left of the pair's rate after tap A's: \\(\\frac{1}{10} − \\frac{1}{30} = \\frac{1}{15}\\) of the tank an hour, so \\(15\\) hours.",
        "remediation": "Pair the first with the last: each pair has the same total, and there are half as many pairs as numbers. Sum = pairs × pair total."
      },
      {
        "misconceptionId": "G7-WRONGOP:w3-D",
        "description": "Chose \\(3\\) hours",
        "rootCause": "Wrong Operation Substituted — Divided the times \\((30 ÷ 10 = 3)\\); tap B fills \\(\\frac{1}{10} − \\frac{1}{30} = \\frac{1}{15}\\) of the tank an hour, so it takes \\(15\\) hours.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "w4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Number puzzles",
    "tier": "H",
    "question": "What is the remainder when \\(4\\) to the power \\(35 + 2\\) to the power \\(50\\) is divided by \\(5\\)?",
    "options": [
      {
        "text": "remainder \\(0\\)",
        "correct": false,
        "feedback": "Chose remainder \\(0\\). Took the remainder of \\(4\\) to the power \\(35\\) as \\(1\\) (\\(1 + 4 = 5\\) leaves \\(0\\)); odd powers of \\(4\\) leave \\(4\\), which gives \\(4 + 4 = 8\\), and \\(8 ÷ 5\\) leaves \\(3\\).",
        "misconceptionId": "G7-CYCLE:w4-A"
      },
      {
        "text": "remainder \\(2\\)",
        "correct": false,
        "feedback": "Chose remainder \\(2\\). Went one place too far in the pattern for \\(2\\) to the power \\(50\\) (\\(3\\) instead of \\(4\\), so \\(4 + 3 = 7\\) leaves \\(2\\)); the pattern \\(2\\), \\(4\\), \\(3\\), \\(1\\) puts \\(50\\) at its second place, \\(4\\).",
        "misconceptionId": "G7-CYCLE:w4-B"
      },
      {
        "text": "remainder \\(1\\)",
        "correct": false,
        "feedback": "Chose remainder \\(1\\). Multiplied the two remainders (\\(4 × 4 = 16\\), which leaves \\(1\\)); the powers are added, so \\(4 + 4 = 8\\), which leaves \\(3\\).",
        "misconceptionId": "G7-CYCLE:w4-C"
      },
      {
        "text": "remainder \\(3\\)",
        "correct": true,
        "feedback": "Correct. Powers of \\(4\\) leave \\(4\\), \\(1\\), \\(4\\), \\(1\\) and so on, so \\(35\\) leaves \\(4\\); powers of \\(2\\) leave \\(2\\), \\(4\\), \\(3\\), \\(1\\) and \\(50\\) sits at the second place, \\(4\\); \\(4 + 4 = 8\\), and \\(8 ÷ 5\\) leaves \\(3\\)."
      }
    ],
    "retryHint": "Find how the remainders repeat for each power, add the two remainders, then divide by \\(5\\) again.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-CYCLE:w4-A",
        "description": "Chose remainder \\(0\\)",
        "rootCause": "Units-Digit Cycle Position Misread (Remainder of the Exponent) — Took the remainder of \\(4\\) to the power \\(35\\) as \\(1\\) (\\(1 + 4 = 5\\) leaves \\(0\\)); odd powers of \\(4\\) leave \\(4\\), which gives \\(4 + 4 = 8\\), and \\(8 ÷ 5\\) leaves \\(3\\).",
        "remediation": "List the units digits of the first powers until they repeat. Divide the whole exponent by the cycle length: remainder 1 is the first digit, remainder 0 the last."
      },
      {
        "misconceptionId": "G7-CYCLE:w4-B",
        "description": "Chose remainder \\(2\\)",
        "rootCause": "Units-Digit Cycle Position Misread (Remainder of the Exponent) — Went one place too far in the pattern for \\(2\\) to the power \\(50\\) (\\(3\\) instead of \\(4\\), so \\(4 + 3 = 7\\) leaves \\(2\\)); the pattern \\(2\\), \\(4\\), \\(3\\), \\(1\\) puts \\(50\\) at its second place, \\(4\\).",
        "remediation": "List the units digits of the first powers until they repeat. Divide the whole exponent by the cycle length: remainder 1 is the first digit, remainder 0 the last."
      },
      {
        "misconceptionId": "G7-CYCLE:w4-C",
        "description": "Chose remainder \\(1\\)",
        "rootCause": "Units-Digit Cycle Position Misread (Remainder of the Exponent) — Multiplied the two remainders (\\(4 × 4 = 16\\), which leaves \\(1\\)); the powers are added, so \\(4 + 4 = 8\\), which leaves \\(3\\).",
        "remediation": "List the units digits of the first powers until they repeat. Divide the whole exponent by the cycle length: remainder 1 is the first digit, remainder 0 the last."
      }
    ]
  },
  {
    "itemId": "w5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Circle area, sectors and rings",
    "tier": "H",
    "question": "A coil of rope is wound on a core of radius \\(3\\) cm in \\(4\\) turns, each \\(2\\) cm thick. Seen end-on, what area does the rope cover, in terms of \\({\\pi}\\)?",
    "options": [
      {
        "text": "\\(64{\\pi}\\) cm²",
        "correct": false,
        "feedback": "Chose \\(64{\\pi}\\) cm². Squared the thickness of the four turns (\\(4 × 2 = 8\\), \\(8 × 8 = 64\\)) and ignored the core; the outer radius is \\(3 + 8 = 11\\) cm, so the rope covers \\(121{\\pi} − 9{\\pi} = 112{\\pi}\\) cm².",
        "misconceptionId": "G7-RINGAREA:w5-A"
      },
      {
        "text": "\\(130{\\pi}\\) cm²",
        "correct": false,
        "feedback": "Chose \\(130{\\pi}\\) cm². Added the outer circle and the core \\((121 + 9 = 130)\\); the core holds no rope, so take it away: \\(121 − 9 = 112\\) and the area is \\(112{\\pi}\\) cm².",
        "misconceptionId": "G7-RINGAREA:w5-B"
      },
      {
        "text": "\\(121{\\pi}\\) cm²",
        "correct": false,
        "feedback": "Chose \\(121{\\pi}\\) cm². Gave the whole outer circle \\((11 × 11 = 121)\\) with the empty core included; the core is \\(3 × 3 = 9{\\pi}\\), so the rope covers \\(121{\\pi} − 9{\\pi} = 112{\\pi}\\) cm².",
        "misconceptionId": "G7-RINGAREA:w5-C"
      },
      {
        "text": "\\(112{\\pi}\\) cm²",
        "correct": true,
        "feedback": "Correct. Four turns of \\(2\\) cm add \\(8\\) cm to the core's radius of \\(3\\) cm, so the outer radius is \\(11\\) cm. The outer circle is \\(11 × 11 = 121{\\pi}\\) cm², the core is \\(3 × 3 = 9{\\pi}\\) cm², and the rope covers \\(121{\\pi} − 9{\\pi} = 112{\\pi}\\) cm²."
      }
    ],
    "retryHint": "Add the thickness of all the turns to the core's radius, find the area of that big circle, and take the core's area away.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-RINGAREA:w5-A",
        "description": "Chose \\(64{\\pi}\\) cm²",
        "rootCause": "Ring or Cut-Out Area Found Wrongly (Circle Area) — Squared the thickness of the four turns (\\(4 × 2 = 8\\), \\(8 × 8 = 64\\)) and ignored the core; the outer radius is \\(3 + 8 = 11\\) cm, so the rope covers \\(121{\\pi} − 9{\\pi} = 112{\\pi}\\) cm².",
        "remediation": "A ring is the big circle's area minus the small circle's area: π(R × R − r × r), never π × (R − r) squared. Take away every part that is not covered."
      },
      {
        "misconceptionId": "G7-RINGAREA:w5-B",
        "description": "Chose \\(130{\\pi}\\) cm²",
        "rootCause": "Ring or Cut-Out Area Found Wrongly (Circle Area) — Added the outer circle and the core \\((121 + 9 = 130)\\); the core holds no rope, so take it away: \\(121 − 9 = 112\\) and the area is \\(112{\\pi}\\) cm².",
        "remediation": "A ring is the big circle's area minus the small circle's area: π(R × R − r × r), never π × (R − r) squared. Take away every part that is not covered."
      },
      {
        "misconceptionId": "G7-RINGAREA:w5-C",
        "description": "Chose \\(121{\\pi}\\) cm²",
        "rootCause": "Ring or Cut-Out Area Found Wrongly (Circle Area) — Gave the whole outer circle \\((11 × 11 = 121)\\) with the empty core included; the core is \\(3 × 3 = 9{\\pi}\\), so the rope covers \\(121{\\pi} − 9{\\pi} = 112{\\pi}\\) cm².",
        "remediation": "A ring is the big circle's area minus the small circle's area: π(R × R − r × r), never π × (R − r) squared. Take away every part that is not covered."
      }
    ]
  },
  {
    "itemId": "w6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Synthesis: rates and measure joined",
    "tier": "H",
    "question": "A school buys one round carpet of radius \\(10\\) m, or three round carpets of radius \\(5\\) m, at the same price for each m². Which choice gives more carpet, and what shows it?",
    "options": [
      {
        "text": "Three carpets give more: \\(15\\) m of radius against \\(10\\) m",
        "correct": false,
        "feedback": "Chose Three carpets give more: \\(15\\) m of radius against \\(10\\) m. Added the three radii; areas are compared, not radii, and the three small carpets have \\(75{\\pi}\\) m² against \\(100{\\pi}\\) m² for the big one.",
        "misconceptionId": "G7-COMPARE:w6-A"
      },
      {
        "text": "One carpet gives more: \\(100{\\pi}\\) m² against \\(75{\\pi}\\) m²",
        "correct": true,
        "feedback": "Correct. One carpet has area \\(10 × 10 × {\\pi} = 100{\\pi}\\) m². Three small carpets have \\(3 × (5 × 5 × {\\pi}) = 75{\\pi}\\) m² in all, so the one big carpet gives more."
      },
      {
        "text": "Three carpets give more: \\(225{\\pi}\\) m² against \\(100{\\pi}\\) m²",
        "correct": false,
        "feedback": "Chose Three carpets give more: \\(225{\\pi}\\) m² against \\(100{\\pi}\\) m². Added the radii first \\((5 + 5 + 5 = 15)\\) and then found the area; each small carpet has its own area, \\(25{\\pi}\\) m², so three give \\(75{\\pi}\\) m² against \\(100{\\pi}\\) m².",
        "misconceptionId": "G7-AREASCALE:w6-C"
      },
      {
        "text": "One carpet gives more: \\(100{\\pi}\\) m² against \\(25{\\pi}\\) m²",
        "correct": false,
        "feedback": "Chose One carpet gives more: \\(100{\\pi}\\) m² against \\(25{\\pi}\\) m². Counted only one small carpet; there are three, so they give \\(3 × 25{\\pi} = 75{\\pi}\\) m² against \\(100{\\pi}\\) m² for the big one.",
        "misconceptionId": "G7-COUNT:w6-D"
      }
    ],
    "retryHint": "Find the area of one big carpet, then the area of one small carpet, then count how many small ones.",
    "backward": "No Stage 8 objective covers rates and measure joined; new here.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-COMPARE:w6-A",
        "description": "Chose Three carpets give more: \\(15\\) m of radius against \\(10\\) m",
        "rootCause": "Values Not Actually Compared — Added the three radii; areas are compared, not radii, and the three small carpets have \\(75{\\pi}\\) m² against \\(100{\\pi}\\) m² for the big one.",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
      },
      {
        "misconceptionId": "G7-AREASCALE:w6-C",
        "description": "Chose Three carpets give more: \\(225{\\pi}\\) m² against \\(100{\\pi}\\) m²",
        "rootCause": "Area Scaled Like a Length (Enlargement Scale) — Added the radii first \\((5 + 5 + 5 = 15)\\) and then found the area; each small carpet has its own area, \\(25{\\pi}\\) m², so three give \\(75{\\pi}\\) m² against \\(100{\\pi}\\) m².",
        "remediation": "When every length is multiplied by k, the area is multiplied by k × k. Twice the radius gives four times the area."
      },
      {
        "misconceptionId": "G7-COUNT:w6-D",
        "description": "Chose One carpet gives more: \\(100{\\pi}\\) m² against \\(25{\\pi}\\) m²",
        "rootCause": "Counting Off-By-One — Counted only one small carpet; there are three, so they give \\(3 × 25{\\pi} = 75{\\pi}\\) m² against \\(100{\\pi}\\) m² for the big one.",
        "remediation": "Count with a small case first and decide whether the end points are included."
      }
    ]
  },
  {
    "itemId": "w7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Speed, distance and time",
    "tier": "H",
    "question": "Two cyclists start \\(150\\) km apart and ride towards each other. They meet after \\(3\\) hours and one rides at \\(20\\) km/h. How fast is the other?",
    "options": [
      {
        "text": "\\(30\\) km/h",
        "correct": true,
        "feedback": "Correct. The two cyclists close the gap at \\(150 ÷ 3 = 50\\) km/h together. One of them gives \\(20\\) km/h, so the other rides at \\(50 − 20 = 30\\) km/h."
      },
      {
        "text": "\\(130\\) km/h",
        "correct": false,
        "feedback": "Chose \\(130\\) km/h. Took \\(150 − 20\\); the \\(150\\) km is the gap, not a speed, and the other cyclist is \\(150 ÷ 3 − 20 = 30\\) km/h.",
        "misconceptionId": "G7-SPEEDDT:w7-B"
      },
      {
        "text": "\\(50\\) km/h",
        "correct": false,
        "feedback": "Chose \\(50\\) km/h. Found the closing speed, \\(150 ÷ 3 = 50\\) km/h, which is both cyclists together; the other is \\(50 − 20 = 30\\) km/h.",
        "misconceptionId": "G7-SPEEDDT:w7-C"
      },
      {
        "text": "\\(90\\) km/h",
        "correct": false,
        "feedback": "Chose \\(90\\) km/h. Found the distance the other cyclist covers, \\(150 − 20 × 3 = 90\\) km, and did not divide by the \\(3\\) hours; \\(90 ÷ 3 = 30\\) km/h.",
        "misconceptionId": "G7-TIME:w7-D"
      }
    ],
    "retryHint": "Find how fast the gap closes in one hour.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-SPEEDDT:w7-B",
        "description": "Chose \\(130\\) km/h",
        "rootCause": "Speed, Distance and Time Relation Misused — Took \\(150 − 20\\); the \\(150\\) km is the gap, not a speed, and the other cyclist is \\(150 ÷ 3 − 20 = 30\\) km/h.",
        "remediation": "Distance = speed × time, time = distance ÷ speed. Average speed = total distance ÷ total time, never the mean of the speeds. Towards each other, add the speeds; change minutes to hours first."
      },
      {
        "misconceptionId": "G7-SPEEDDT:w7-C",
        "description": "Chose \\(50\\) km/h",
        "rootCause": "Speed, Distance and Time Relation Misused — Found the closing speed, \\(150 ÷ 3 = 50\\) km/h, which is both cyclists together; the other is \\(50 − 20 = 30\\) km/h.",
        "remediation": "Distance = speed × time, time = distance ÷ speed. Average speed = total distance ÷ total time, never the mean of the speeds. Towards each other, add the speeds; change minutes to hours first."
      },
      {
        "misconceptionId": "G7-TIME:w7-D",
        "description": "Chose \\(90\\) km/h",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — Found the distance the other cyclist covers, \\(150 − 20 × 3 = 90\\) km, and did not divide by the \\(3\\) hours; \\(90 ÷ 3 = 30\\) km/h.",
        "remediation": "An hour has 60 minutes, not 100; for time zones add or subtract the difference and say which clock the answer uses."
      }
    ]
  },
  {
    "itemId": "w8",
    "order": 8,
    "cluster": "C6",
    "clusterName": "Synthesis: rates and measure joined",
    "tier": "H",
    "question": "Meena starts ploughing a field. Kiran walks as shown, then joins her. How many hours after Meena starts is the field finished? Legs: \\(12\\) km at \\(4\\) km/h Rates: Meena \\(6\\) hours, Kiran \\(3\\) hours",
    "options": [
      {
        "text": "\\(2\\) hours",
        "correct": false,
        "feedback": "Chose \\(2\\) hours. Treated both as starting together (\\(\\frac{1}{6} + \\frac{1}{3} = \\frac{1}{2}\\) each hour); Kiran only joins after her \\(3\\)-hour walk, so the field is done at \\(3 + 1 = 4\\) hours.",
        "misconceptionId": "G7-FENCEPOST:w8-A"
      },
      {
        "text": "\\(1\\) hour",
        "correct": false,
        "feedback": "Chose \\(1\\) hour. Stopped at the time they work together; Meena works alone for \\(3\\) hours first, so the field is done at \\(3 + 1 = 4\\) hours.",
        "misconceptionId": "G7-PIVALUE:w8-B"
      },
      {
        "text": "\\(4\\) hours",
        "correct": true,
        "feedback": "Correct. The walk takes \\(12 ÷ 4 = 3\\) hours. In that time Meena does \\(\\frac{3}{6} = \\frac{1}{2}\\) of the job. Together they do \\(\\frac{1}{6} + \\frac{1}{3} = \\frac{1}{2}\\) of the job each hour, so the other half takes \\(1\\) hour, and \\(3 + 1 = 4\\) hours."
      },
      {
        "text": "\\(5\\) hours",
        "correct": false,
        "feedback": "Chose \\(5\\) hours. Added the \\(3\\)-hour walk to a full \\(2\\) hours of working together; Meena has already done half the job by then, so only \\(1\\) hour is left, and \\(3 + 1 = 4\\) hours.",
        "misconceptionId": "G7-FENCEPOST:w8-D"
      }
    ],
    "retryHint": "Find the walking time, how much Meena does in that time, then how long the two need for the rest.",
    "backward": "No Stage 8 objective covers rates and measure joined; new here.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-FENCEPOST:w8-A",
        "description": "Chose \\(2\\) hours",
        "rootCause": "Fence-Post Miscount (Steps and Items) — Treated both as starting together (\\(\\frac{1}{6} + \\frac{1}{3} = \\frac{1}{2}\\) each hour); Kiran only joins after her \\(3\\)-hour walk, so the field is done at \\(3 + 1 = 4\\) hours.",
        "remediation": "There is one more item than gaps: count = (last − first) ÷ step + 1. Add 1 once, not at both ends."
      },
      {
        "misconceptionId": "G7-PIVALUE:w8-B",
        "description": "Chose \\(1\\) hour",
        "rootCause": "Wrong Value of Pi or Last Step Missing (Circle Area) — Stopped at the time they work together; Meena works alone for \\(3\\) hours first, so the field is done at \\(3 + 1 = 4\\) hours.",
        "remediation": "Use the value of π the question gives, then finish the last step: cost = area × rate, litres = area ÷ cover."
      },
      {
        "misconceptionId": "G7-FENCEPOST:w8-D",
        "description": "Chose \\(5\\) hours",
        "rootCause": "Fence-Post Miscount (Steps and Items) — Added the \\(3\\)-hour walk to a full \\(2\\) hours of working together; Meena has already done half the job by then, so only \\(1\\) hour is left, and \\(3 + 1 = 4\\) hours.",
        "remediation": "There is one more item than gaps: count = (last − first) ÷ step + 1. Add 1 once, not at both ends."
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
    "tier": "S",
    "question": "A bus plans a \\(120\\) km trip in \\(2\\) hours but leaves \\(40\\) minutes late. What speed gets it there on time?",
    "options": [
      {
        "text": "\\(45\\) km/h",
        "correct": false,
        "feedback": "Chose \\(45\\) km/h. Added the \\(40\\) minutes to the \\(2\\) hours, which gives \\(160\\) minutes; a late start takes time away, so \\(80\\) minutes are left and the speed is \\(90\\) km/h.",
        "misconceptionId": "G7-SPEEDDT:d1-A"
      },
      {
        "text": "\\(100\\) km/h",
        "correct": false,
        "feedback": "Chose \\(100\\) km/h. Added the \\(40\\) minutes to the planned \\(60\\) km/h; the delay takes time away instead, leaving \\(80\\) minutes, so the speed is \\(120 ÷ 80 × 60 = 90\\) km/h.",
        "misconceptionId": "G7-SPEEDDT:d1-B"
      },
      {
        "text": "\\(75\\) km/h",
        "correct": false,
        "feedback": "Chose \\(75\\) km/h. Wrote \\(40\\) minutes as \\(0.4\\) hours, which leaves \\(1.6\\) hours; \\(40\\) minutes is \\(\\frac{2}{3}\\) of an hour, not \\(0.4\\), so \\(80\\) minutes are left and the speed is \\(90\\) km/h.",
        "misconceptionId": "G7-SPEEDDT:d1-C"
      },
      {
        "text": "\\(90\\) km/h",
        "correct": true,
        "feedback": "Correct. The \\(2\\) hours are \\(120\\) minutes, and \\(120 − 40 = 80\\) minutes are left for the \\(120\\) km. That is \\(120 ÷ 80 = 1.5\\) km each minute, and \\(1.5 × 60 = 90\\) km/h."
      }
    ],
    "backward": "No Stage 8 objective covers speed, distance and time; new here.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-SPEEDDT:d1-A",
        "description": "Chose \\(45\\) km/h",
        "rootCause": "Speed, Distance and Time Relation Misused — Added the \\(40\\) minutes to the \\(2\\) hours, which gives \\(160\\) minutes; a late start takes time away, so \\(80\\) minutes are left and the speed is \\(90\\) km/h.",
        "remediation": "Distance = speed × time, time = distance ÷ speed. Average speed = total distance ÷ total time, never the mean of the speeds. Towards each other, add the speeds; change minutes to hours first."
      },
      {
        "misconceptionId": "G7-SPEEDDT:d1-B",
        "description": "Chose \\(100\\) km/h",
        "rootCause": "Speed, Distance and Time Relation Misused — Added the \\(40\\) minutes to the planned \\(60\\) km/h; the delay takes time away instead, leaving \\(80\\) minutes, so the speed is \\(120 ÷ 80 × 60 = 90\\) km/h.",
        "remediation": "Distance = speed × time, time = distance ÷ speed. Average speed = total distance ÷ total time, never the mean of the speeds. Towards each other, add the speeds; change minutes to hours first."
      },
      {
        "misconceptionId": "G7-SPEEDDT:d1-C",
        "description": "Chose \\(75\\) km/h",
        "rootCause": "Speed, Distance and Time Relation Misused — Wrote \\(40\\) minutes as \\(0.4\\) hours, which leaves \\(1.6\\) hours; \\(40\\) minutes is \\(\\frac{2}{3}\\) of an hour, not \\(0.4\\), so \\(80\\) minutes are left and the speed is \\(90\\) km/h.",
        "remediation": "Distance = speed × time, time = distance ÷ speed. Average speed = total distance ÷ total time, never the mean of the speeds. Towards each other, add the speeds; change minutes to hours first."
      }
    ]
  },
  {
    "itemId": "d2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Area scale factors, dissection and nets",
    "tier": "C",
    "question": "The midpoints of the sides of triangle ABC are joined to make a smaller triangle. The midpoints of that triangle's sides are joined to make an even smaller one. The region between the two smaller triangles is painted. What is the ratio of the painted area to the area of triangle ABC?",
    "options": [
      {
        "text": "\\(3\\) to \\(16\\)",
        "correct": true,
        "feedback": "Correct. Each joining of midpoints makes a triangle one quarter of the one before. The first is \\(4\\) sixteenths of triangle ABC and the second is \\(1\\) sixteenth, so the painted part is \\(4 − 1 = 3\\) sixteenths, a ratio of \\(3\\) to \\(16\\)."
      },
      {
        "text": "\\(1\\) to \\(16\\)",
        "correct": false,
        "feedback": "Chose \\(1\\) to \\(16\\). Gave only the smallest triangle; the painted region is between the two smaller triangles, \\(4 − 1 = 3\\) sixteenths of ABC, so the ratio is \\(3\\) to \\(16\\).",
        "misconceptionId": "G7-COMPARE:d2-B"
      },
      {
        "text": "\\(1\\) to \\(4\\)",
        "correct": false,
        "feedback": "Chose \\(1\\) to \\(4\\). Gave the first smaller triangle, which is \\(4\\) sixteenths of ABC; the second smaller triangle, \\(1\\) sixteenth, is not painted, so the painted part is \\(3\\) sixteenths and the ratio is \\(3\\) to \\(16\\).",
        "misconceptionId": "G7-COMPARE:d2-C"
      },
      {
        "text": "\\(3\\) to \\(4\\)",
        "correct": false,
        "feedback": "Chose \\(3\\) to \\(4\\). Gave the three corners outside the first smaller triangle; the painted region lies between the two smaller triangles, so the ratio is \\(3\\) to \\(16\\).",
        "misconceptionId": "G7-COMPARE:d2-D"
      }
    ],
    "backward": "Chapter 5 ratio and scale: the midpoints halve every side.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-COMPARE:d2-B",
        "description": "Chose \\(1\\) to \\(16\\)",
        "rootCause": "Values Not Actually Compared — Gave only the smallest triangle; the painted region is between the two smaller triangles, \\(4 − 1 = 3\\) sixteenths of ABC, so the ratio is \\(3\\) to \\(16\\).",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
      },
      {
        "misconceptionId": "G7-COMPARE:d2-C",
        "description": "Chose \\(1\\) to \\(4\\)",
        "rootCause": "Values Not Actually Compared — Gave the first smaller triangle, which is \\(4\\) sixteenths of ABC; the second smaller triangle, \\(1\\) sixteenth, is not painted, so the painted part is \\(3\\) sixteenths and the ratio is \\(3\\) to \\(16\\).",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
      },
      {
        "misconceptionId": "G7-COMPARE:d2-D",
        "description": "Chose \\(3\\) to \\(4\\)",
        "rootCause": "Values Not Actually Compared — Gave the three corners outside the first smaller triangle; the painted region lies between the two smaller triangles, so the ratio is \\(3\\) to \\(16\\).",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
      }
    ]
  },
  {
    "itemId": "d3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Work and combined rates",
    "tier": "C",
    "question": "Six workers can paint a hall in \\(9\\) days. After \\(2\\) days, \\(3\\) workers leave. How many more days do the other workers need to finish?",
    "options": [
      {
        "text": "\\(7\\) days",
        "correct": false,
        "feedback": "Chose \\(7\\) days. Took the days left \\((9 − 2 = 7)\\) as if all \\(6\\) workers stayed; with only \\(3\\) workers the rest takes longer: \\(42 ÷ 3 = 14\\) days.",
        "misconceptionId": "G7-WORKRATE:d3-A"
      },
      {
        "text": "\\(14\\) days",
        "correct": true,
        "feedback": "Correct. The job is \\(6 × 9 = 54\\) days of one worker's work. The first \\(2\\) days did \\(6 × 2 = 12\\) of it, so \\(42\\) is left, and \\(3\\) workers need \\(42 ÷ 3 = 14\\) days."
      },
      {
        "text": "\\(18\\) days",
        "correct": false,
        "feedback": "Chose \\(18\\) days. Ignored the work already done in the first \\(2\\) days: the whole job is \\(6 × 9 = 54\\) days of one worker's work, and the first \\(2\\) days did \\(6 × 2 = 12\\) of it, so \\(42\\) is left and \\(42 ÷ 3 = 14\\) days.",
        "misconceptionId": "G7-WORKRATE:d3-C"
      },
      {
        "text": "\\(21\\) days",
        "correct": false,
        "feedback": "Chose \\(21\\) days. Multiplied the \\(7\\) days left by the \\(3\\) workers who left \\((7 × 3 = 21)\\); \\(42\\) days of one worker's work are left and \\(3\\) workers share them, so \\(42 ÷ 3 = 14\\) days.",
        "misconceptionId": "G7-WORKRATE:d3-D"
      }
    ],
    "backward": "Chapter 5 ratio and inverse proportion, here more workers for fewer days.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-WORKRATE:d3-A",
        "description": "Chose \\(7\\) days",
        "rootCause": "Combined Work Rate Misused (Work and Time) — Took the days left \\((9 − 2 = 7)\\) as if all \\(6\\) workers stayed; with only \\(3\\) workers the rest takes longer: \\(42 ÷ 3 = 14\\) days.",
        "remediation": "Find the work of one worker in one day (or the part of the job each does in a day), add the rates, then divide the whole job by the total rate."
      },
      {
        "misconceptionId": "G7-WORKRATE:d3-C",
        "description": "Chose \\(18\\) days",
        "rootCause": "Combined Work Rate Misused (Work and Time) — Ignored the work already done in the first \\(2\\) days: the whole job is \\(6 × 9 = 54\\) days of one worker's work, and the first \\(2\\) days did \\(6 × 2 = 12\\) of it, so \\(42\\) is left and \\(42 ÷ 3 = 14\\) days.",
        "remediation": "Find the work of one worker in one day (or the part of the job each does in a day), add the rates, then divide the whole job by the total rate."
      },
      {
        "misconceptionId": "G7-WORKRATE:d3-D",
        "description": "Chose \\(21\\) days",
        "rootCause": "Combined Work Rate Misused (Work and Time) — Multiplied the \\(7\\) days left by the \\(3\\) workers who left \\((7 × 3 = 21)\\); \\(42\\) days of one worker's work are left and \\(3\\) workers share them, so \\(42 ÷ 3 = 14\\) days.",
        "remediation": "Find the work of one worker in one day (or the part of the job each does in a day), add the rates, then divide the whole job by the total rate."
      }
    ]
  },
  {
    "itemId": "d4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Number puzzles",
    "tier": "S",
    "question": "What is the units digit of \\(2\\) to the power \\(26 + 3\\) to the power \\(49\\)?",
    "options": [
      {
        "text": "units digit \\(2\\)",
        "correct": false,
        "feedback": "Chose units digit \\(2\\). Multiplied the last digits \\((4 × 3 = 12)\\) instead of adding them; the powers are added.",
        "misconceptionId": "G7-OPSWAP:d4-A"
      },
      {
        "text": "units digit \\(5\\)",
        "correct": false,
        "feedback": "Chose units digit \\(5\\). Used the last digits of the exponents \\((6 + 9 = 15)\\); the last digits come from the powers themselves, not from the exponents.",
        "misconceptionId": "G7-CYCLE:d4-B"
      },
      {
        "text": "units digit \\(7\\)",
        "correct": true,
        "feedback": "Correct. The last digits of the powers of \\(2\\) repeat as \\(2\\), \\(4\\), \\(8\\), \\(6\\), so \\(26\\) gives \\(4\\); those of \\(3\\) repeat as \\(3\\), \\(9\\), \\(7\\), \\(1\\), so \\(49\\) gives \\(3\\); \\(4 + 3 = 7\\)."
      },
      {
        "text": "units digit \\(1\\)",
        "correct": false,
        "feedback": "Chose units digit \\(1\\). Went one place too far in the pattern for \\(2\\) to the power \\(26\\) (\\(8\\) instead of \\(4\\)), which gives \\(8 + 3 = 11\\); \\(26\\) sits at the second place of \\(2\\), \\(4\\), \\(8\\), \\(6\\).",
        "misconceptionId": "G7-CYCLE:d4-D"
      }
    ],
    "backward": "Chapter 1 digits and place value, here to find the last digit.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-OPSWAP:d4-A",
        "description": "Chose units digit \\(2\\)",
        "rootCause": "Wrong Operation Substituted — Multiplied the last digits \\((4 × 3 = 12)\\) instead of adding them; the powers are added.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G7-CYCLE:d4-B",
        "description": "Chose units digit \\(5\\)",
        "rootCause": "Units-Digit Cycle Position Misread (Remainder of the Exponent) — Used the last digits of the exponents \\((6 + 9 = 15)\\); the last digits come from the powers themselves, not from the exponents.",
        "remediation": "List the units digits of the first powers until they repeat. Divide the whole exponent by the cycle length: remainder 1 is the first digit, remainder 0 the last."
      },
      {
        "misconceptionId": "G7-CYCLE:d4-D",
        "description": "Chose units digit \\(1\\)",
        "rootCause": "Units-Digit Cycle Position Misread (Remainder of the Exponent) — Went one place too far in the pattern for \\(2\\) to the power \\(26\\) (\\(8\\) instead of \\(4\\)), which gives \\(8 + 3 = 11\\); \\(26\\) sits at the second place of \\(2\\), \\(4\\), \\(8\\), \\(6\\).",
        "remediation": "List the units digits of the first powers until they repeat. Divide the whole exponent by the cycle length: remainder 1 is the first digit, remainder 0 the last."
      }
    ]
  },
  {
    "itemId": "d5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Circle area, sectors and rings",
    "tier": "C",
    "question": "Seen end-on, the tape of a roll covers \\(96{\\pi}\\) cm² round a hollow core of radius \\(2\\) cm. Each layer of tape is \\(2\\) cm thick. What area does the outermost layer cover, in terms of \\({\\pi}\\)?",
    "options": [
      {
        "text": "\\(100{\\pi}\\) cm²",
        "correct": false,
        "feedback": "Chose \\(100{\\pi}\\) cm². Gave the whole outer circle \\((10 × 10 = 100)\\) and not the outermost layer; the layer is the ring between radii \\(10\\) cm and \\(8\\) cm, so \\(100{\\pi} − 64{\\pi} = 36{\\pi}\\) cm².",
        "misconceptionId": "G7-RINGAREA:d5-A"
      },
      {
        "text": "\\(36{\\pi}\\) cm²",
        "correct": true,
        "feedback": "Correct. The tape is the outer circle less the core, so the outer circle is \\(96{\\pi} + 2 × 2{\\pi} = 100{\\pi}\\) cm² and the outer radius is \\(10\\) cm. The circle inside the outermost layer has radius \\(10 − 2 = 8\\) cm, so \\(64{\\pi}\\) cm², and the layer covers \\(100{\\pi} − 64{\\pi} = 36{\\pi}\\) cm²."
      },
      {
        "text": "\\(4{\\pi}\\) cm²",
        "correct": false,
        "feedback": "Chose \\(4{\\pi}\\) cm². Took the radii away and squared (\\(10 − 8 = 2\\), \\(2 × 2 = 4\\)); the layer is the ring between two circles, \\(100{\\pi} − 64{\\pi} = 36{\\pi}\\) cm².",
        "misconceptionId": "G7-RINGAREA:d5-C"
      },
      {
        "text": "\\(64{\\pi}\\) cm²",
        "correct": false,
        "feedback": "Chose \\(64{\\pi}\\) cm². Gave the circle inside the outermost layer \\((8 × 8 = 64)\\); the layer is the ring between that circle and the outer circle, so \\(100{\\pi} − 64{\\pi} = 36{\\pi}\\) cm².",
        "misconceptionId": "G7-ORDER:d5-D"
      }
    ],
    "backward": "No Stage 8 objective covers circle area; new here.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-RINGAREA:d5-A",
        "description": "Chose \\(100{\\pi}\\) cm²",
        "rootCause": "Ring or Cut-Out Area Found Wrongly (Circle Area) — Gave the whole outer circle \\((10 × 10 = 100)\\) and not the outermost layer; the layer is the ring between radii \\(10\\) cm and \\(8\\) cm, so \\(100{\\pi} − 64{\\pi} = 36{\\pi}\\) cm².",
        "remediation": "A ring is the big circle's area minus the small circle's area: π(R × R − r × r), never π × (R − r) squared. Take away every part that is not covered."
      },
      {
        "misconceptionId": "G7-RINGAREA:d5-C",
        "description": "Chose \\(4{\\pi}\\) cm²",
        "rootCause": "Ring or Cut-Out Area Found Wrongly (Circle Area) — Took the radii away and squared (\\(10 − 8 = 2\\), \\(2 × 2 = 4\\)); the layer is the ring between two circles, \\(100{\\pi} − 64{\\pi} = 36{\\pi}\\) cm².",
        "remediation": "A ring is the big circle's area minus the small circle's area: π(R × R − r × r), never π × (R − r) squared. Take away every part that is not covered."
      },
      {
        "misconceptionId": "G7-ORDER:d5-D",
        "description": "Chose \\(64{\\pi}\\) cm²",
        "rootCause": "Numbers Compared or Ordered Incorrectly — Gave the circle inside the outermost layer \\((8 × 8 = 64)\\); the layer is the ring between that circle and the outer circle, so \\(100{\\pi} − 64{\\pi} = 36{\\pi}\\) cm².",
        "remediation": "Compare the number of digits first, then the digits place by place from the left."
      }
    ]
  },
  {
    "itemId": "d6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Synthesis: rates and measure joined",
    "tier": "C",
    "question": "The grid shows a triangular sail; each grid unit is \\(1\\) m. A similar sail has every length \\(\\frac{3}{2}\\) times as long. Painting costs \\(2\\) rupees for each m². What does it cost to paint the bigger sail?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"-10 0 330 264\" width=\"330\" height=\"264\" role=\"img\" aria-label=\"A coordinate grid with x from 0 to 9 and y from 0 to 7; point A at (0, 0); point B at (8, 0); point C at (2, 6); the object shape with vertices A, B, C is drawn.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with x from 0 to 9 and y from 0 to 7; point A at (0, 0); point B at (8, 0); point C at (2, 6); the object shape with vertices A, B, C is drawn.</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"34\" x2=\"118\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"34\" x2=\"146\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"34\" x2=\"174\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"34\" x2=\"202\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"230\" y1=\"34\" x2=\"230\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"258\" y1=\"34\" x2=\"258\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"286\" y1=\"34\" x2=\"286\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"230\" x2=\"286\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"202\" x2=\"286\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"174\" x2=\"286\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"146\" x2=\"286\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"286\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"286\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"286\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"286\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<polygon class=\"shape-object\" points=\"34,230 258,230 90,62\" fill=\"#1d4ed8\" fill-opacity=\"0.16\" stroke=\"#1d4ed8\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"230\" x2=\"298\" y2=\"230\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"304,230 295,225 295,235\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"34\" y1=\"240\" x2=\"34\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"34,16 29,25 39,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"302\" y=\"250\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">x</text>\n<text class=\"axis-name\" x=\"44\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">y</text>\n<text class=\"xt\" x=\"62\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"90\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"118\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"xt\" x=\"146\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"xt\" x=\"174\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"xt\" x=\"202\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"xt\" x=\"230\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"xt\" x=\"258\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"xt\" x=\"286\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">9</text>\n<text class=\"yt\" x=\"29\" y=\"206\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"yt\" x=\"29\" y=\"178\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"29\" y=\"150\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"yt\" x=\"29\" y=\"122\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"29\" y=\"94\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"yt\" x=\"29\" y=\"66\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"yt\" x=\"29\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"origin\" x=\"29\" y=\"245\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<circle class=\"pt\" id=\"pt-A\" cx=\"34\" cy=\"230\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"17\" y=\"248\" text-anchor=\"end\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">A</text>\n<circle class=\"pt\" id=\"pt-B\" cx=\"258\" cy=\"230\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"265\" y=\"248\" text-anchor=\"start\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">B</text>\n<circle class=\"pt\" id=\"pt-C\" cx=\"90\" cy=\"62\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"90\" y=\"51\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">C</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(72\\) rupees",
        "correct": false,
        "feedback": "Chose \\(72\\) rupees. Used the length factor \\(\\frac{3}{2}\\) on the area (\\(24 × \\frac{3}{2} = 36\\) m²); the area grows by \\(\\frac{3}{2} × \\frac{3}{2} = \\frac{9}{4}\\), so the area is \\(54\\) m² and the cost is \\(54 × 2 = 108\\) rupees.",
        "misconceptionId": "G7-FACTORS:d6-A"
      },
      {
        "text": "\\(120\\) rupees",
        "correct": false,
        "feedback": "Chose \\(120\\) rupees. Added \\(\\frac{3}{2}\\) of the old area to the old area (\\(24 + 36 = 60\\) m²); the area grows by \\(\\frac{3}{2} × \\frac{3}{2} = \\frac{9}{4}\\), so the area is \\(54\\) m² and the cost is \\(54 × 2 = 108\\) rupees.",
        "misconceptionId": "G7-UNITS:d6-B"
      },
      {
        "text": "\\(216\\) rupees",
        "correct": false,
        "feedback": "Chose \\(216\\) rupees. Took the area factor as \\(3 × 3 ÷ 2 = \\frac{9}{2}\\) (\\(24 × \\frac{9}{2} = 108\\) m²); both lengths are multiplied by \\(\\frac{3}{2}\\), so the factor is \\(\\frac{9}{4}\\), the area is \\(54\\) m² and the cost is \\(108\\) rupees.",
        "misconceptionId": "G7-FACTORS:d6-C"
      },
      {
        "text": "\\(108\\) rupees",
        "correct": true,
        "feedback": "Correct. The sail has base \\(8\\) m and height \\(6\\) m, so its area is \\(8 × 6 ÷ 2 = 24\\) m². Lengths \\(\\frac{3}{2}\\) times as long make the area \\(\\frac{3}{2} × \\frac{3}{2} = \\frac{9}{4}\\) times as big, which is \\(54\\) m², and \\(54 × 2 = 108\\) rupees."
      }
    ],
    "backward": "No Stage 8 objective covers rates and measure joined; new here.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-FACTORS:d6-A",
        "description": "Chose \\(72\\) rupees",
        "rootCause": "Factor Left Off the List (or a Non-factor Added) — Used the length factor \\(\\frac{3}{2}\\) on the area (\\(24 × \\frac{3}{2} = 36\\) m²); the area grows by \\(\\frac{3}{2} × \\frac{3}{2} = \\frac{9}{4}\\), so the area is \\(54\\) m² and the cost is \\(54 × 2 = 108\\) rupees.",
        "remediation": "List factors in pairs (1 × 20, 2 × 10, 4 × 5); a factor divides exactly, with nothing left over."
      },
      {
        "misconceptionId": "G7-UNITS:d6-B",
        "description": "Chose \\(120\\) rupees",
        "rootCause": "Unit Conversion Error — Added \\(\\frac{3}{2}\\) of the old area to the old area (\\(24 + 36 = 60\\) m²); the area grows by \\(\\frac{3}{2} × \\frac{3}{2} = \\frac{9}{4}\\), so the area is \\(54\\) m² and the cost is \\(54 × 2 = 108\\) rupees.",
        "remediation": "Convert everything to one unit first (1 litre = 1000 ml, 1 m = 100 cm) and write the unit next to every number."
      },
      {
        "misconceptionId": "G7-FACTORS:d6-C",
        "description": "Chose \\(216\\) rupees",
        "rootCause": "Factor Left Off the List (or a Non-factor Added) — Took the area factor as \\(3 × 3 ÷ 2 = \\frac{9}{2}\\) (\\(24 × \\frac{9}{2} = 108\\) m²); both lengths are multiplied by \\(\\frac{3}{2}\\), so the factor is \\(\\frac{9}{4}\\), the area is \\(54\\) m² and the cost is \\(108\\) rupees.",
        "remediation": "List factors in pairs (1 × 20, 2 × 10, 4 × 5); a factor divides exactly, with nothing left over."
      }
    ]
  },
  {
    "itemId": "d7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Speed, distance and time",
    "tier": "S",
    "question": "A cyclist rests for one hour of her ride. By how many km/h is her riding speed faster than her average speed over all \\(6\\) hours? Table: Columns time, distance; \\(1\\) hour — \\(18\\) km; \\(2\\) hours — \\(36\\) km; \\(3\\) hours — \\(36\\) km; \\(6\\) hours — \\(90\\) km",
    "options": [
      {
        "text": "\\(3\\) km/h",
        "correct": true,
        "feedback": "Correct. The distance stays at \\(36\\) km from \\(2\\) hours to \\(3\\) hours, so that hour is the rest, and she rides \\(90\\) km in the other \\(5\\) hours, which is \\(90 ÷ 5 = 18\\) km/h. Her average over all \\(6\\) hours is \\(90 ÷ 6 = 15\\) km/h, so she is \\(18 − 15 = 3\\) km/h faster while riding."
      },
      {
        "text": "\\(15\\) km/h",
        "correct": false,
        "feedback": "Chose \\(15\\) km/h. Gave her average speed over all \\(6\\) hours, \\(90 ÷ 6 = 15\\) km/h; the question asks how much faster her riding speed is, \\(18 − 15 = 3\\) km/h.",
        "misconceptionId": "G7-SPEEDDT:d7-B"
      },
      {
        "text": "\\(0\\) km/h",
        "correct": false,
        "feedback": "Chose \\(0\\) km/h. Found \\(90 ÷ 5 = 18\\) km/h and took that as the average too, so the difference is \\(0\\); the average over all \\(6\\) hours includes the rest, \\(90 ÷ 6 = 15\\) km/h, so the riding speed is \\(18 − 15 = 3\\) km/h faster.",
        "misconceptionId": "G7-SPEEDDT:d7-C"
      },
      {
        "text": "\\(18\\) km/h",
        "correct": false,
        "feedback": "Chose \\(18\\) km/h. Gave her riding speed, \\(18\\) km each riding hour; the question asks how much faster it is than the average, \\(18 − 15 = 3\\) km/h.",
        "misconceptionId": "G7-SPEEDDT:d7-D"
      }
    ],
    "backward": "No Stage 8 objective covers speed, distance and time; new here.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-SPEEDDT:d7-B",
        "description": "Chose \\(15\\) km/h",
        "rootCause": "Speed, Distance and Time Relation Misused — Gave her average speed over all \\(6\\) hours, \\(90 ÷ 6 = 15\\) km/h; the question asks how much faster her riding speed is, \\(18 − 15 = 3\\) km/h.",
        "remediation": "Distance = speed × time, time = distance ÷ speed. Average speed = total distance ÷ total time, never the mean of the speeds. Towards each other, add the speeds; change minutes to hours first."
      },
      {
        "misconceptionId": "G7-SPEEDDT:d7-C",
        "description": "Chose \\(0\\) km/h",
        "rootCause": "Speed, Distance and Time Relation Misused — Found \\(90 ÷ 5 = 18\\) km/h and took that as the average too, so the difference is \\(0\\); the average over all \\(6\\) hours includes the rest, \\(90 ÷ 6 = 15\\) km/h, so the riding speed is \\(18 − 15 = 3\\) km/h faster.",
        "remediation": "Distance = speed × time, time = distance ÷ speed. Average speed = total distance ÷ total time, never the mean of the speeds. Towards each other, add the speeds; change minutes to hours first."
      },
      {
        "misconceptionId": "G7-SPEEDDT:d7-D",
        "description": "Chose \\(18\\) km/h",
        "rootCause": "Speed, Distance and Time Relation Misused — Gave her riding speed, \\(18\\) km each riding hour; the question asks how much faster it is than the average, \\(18 − 15 = 3\\) km/h.",
        "remediation": "Distance = speed × time, time = distance ÷ speed. Average speed = total distance ÷ total time, never the mean of the speeds. Towards each other, add the speeds; change minutes to hours first."
      }
    ]
  },
  {
    "itemId": "d8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Area scale factors, dissection and nets",
    "tier": "C",
    "question": "A triangle has area \\(48\\) cm². A line parallel to its base joins the midpoints of the other two sides. A working finds the area of the trapezoid below the line. Which line is the first mistake: the first line that is wrong, whether or not later lines follow from it? Step 1: The whole triangle has area \\(2 × 2 = 4\\) times the small triangle Step 2: \\(48 ÷ 4 = 12\\) cm² Step 3: \\(48 + 12 = 60\\) cm²",
    "options": [
      {
        "text": "Step 1: The whole triangle has area \\(2 × 2 = 4\\) times the small triangle",
        "correct": false,
        "feedback": "Chose Step 1: The whole triangle has area \\(2 × 2 = 4\\) times the small triangle. Doubted the factor; the sides of the small triangle are half as long, so the whole triangle has \\(2 × 2 = 4\\) times its area and this line is right.",
        "misconceptionId": "G7-WRONGOP:d8-A"
      },
      {
        "text": "Step 2: \\(48 ÷ 4 = 12\\) cm²",
        "correct": false,
        "feedback": "Chose Step 2: \\(48 ÷ 4 = 12\\) cm². Doubted the small area; it is a quarter of the whole triangle, \\(48 ÷ 4 = 12\\) cm², and this line is right.",
        "misconceptionId": "G7-STEP:d8-B"
      },
      {
        "text": "Step 3: \\(48 + 12 = 60\\) cm²",
        "correct": true,
        "feedback": "Correct. The trapezoid is the whole triangle take away the small triangle, so it should be \\(48 − 12 = 36\\) cm²; adding them in this line is the first mistake."
      },
      {
        "text": "No step is wrong: \\(60\\) cm²",
        "correct": false,
        "feedback": "Chose No step is wrong: \\(60\\) cm². Missed the mistake in Step 3; the trapezoid is the whole triangle take away the small triangle, \\(48 − 12 = 36\\) cm², not the sum \\(60\\) cm².",
        "misconceptionId": "G7-STEP:d8-D"
      }
    ],
    "backward": "No Stage 8 objective covers area scale factors; new here.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-WRONGOP:d8-A",
        "description": "Chose Step 1: The whole triangle has area \\(2 × 2 = 4\\) times the small triangle",
        "rootCause": "Wrong Operation Substituted — Doubted the factor; the sides of the small triangle are half as long, so the whole triangle has \\(2 × 2 = 4\\) times its area and this line is right.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G7-STEP:d8-B",
        "description": "Chose Step 2: \\(48 ÷ 4 = 12\\) cm²",
        "rootCause": "Error Location Misidentified — Doubted the small area; it is a quarter of the whole triangle, \\(48 ÷ 4 = 12\\) cm², and this line is right.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G7-STEP:d8-D",
        "description": "Chose No step is wrong: \\(60\\) cm²",
        "rootCause": "Error Location Misidentified — Missed the mistake in Step 3; the trapezoid is the whole triangle take away the small triangle, \\(48 − 12 = 36\\) cm², not the sum \\(60\\) cm².",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      }
    ]
  },
  {
    "itemId": "d9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Work and combined rates",
    "tier": "H",
    "question": "Asha starts a job alone. Binu joins after \\(3\\) days and Chitra after \\(5\\) days from the start. Then all three work until it is done. How many days from the start until it is done? Rates: Asha \\(15\\) days, Binu \\(12\\) days, Chitra \\(10\\) days",
    "options": [
      {
        "text": "\\(4\\) days",
        "correct": false,
        "feedback": "Chose \\(4\\) days. Let all three work from the start (\\(\\frac{1}{15} + \\frac{1}{12} + \\frac{1}{10} = \\frac{1}{4}\\) of the job a day); Binu and Chitra arrive late, so the job takes longer: \\(7\\) days from the start.",
        "misconceptionId": "G7-WORKBACK:d9-A"
      },
      {
        "text": "\\(7\\) days",
        "correct": true,
        "feedback": "Correct. Asha alone does \\(\\frac{3}{15} = \\frac{1}{5}\\) in \\(3\\) days, then Asha and Binu do \\(2 × (\\frac{1}{15} + \\frac{1}{12}) = 2 × \\frac{3}{20} = \\frac{3}{10}\\) in \\(2\\) days, so \\(\\frac{1}{2}\\) is done by day \\(5\\). All three do \\(\\frac{1}{4}\\) a day, so the last \\(\\frac{1}{2}\\) takes \\(2\\) days: \\(7\\) days."
      },
      {
        "text": "\\(9\\) days",
        "correct": false,
        "feedback": "Chose \\(9\\) days. Counted the last \\(2\\) days twice \\((7 + 2 = 9)\\); the first \\(5\\) days do \\(\\frac{1}{2}\\) of the job and the last \\(\\frac{1}{2}\\) takes \\(2\\) days at \\(\\frac{1}{4}\\) a day, so the job is done on day \\(7\\).",
        "misconceptionId": "G7-COUNT:d9-C"
      },
      {
        "text": "\\(5\\) days",
        "correct": false,
        "feedback": "Chose \\(5\\) days. Stopped when Chitra joined, at day \\(5\\); by then only \\(\\frac{1}{2}\\) of the job is done (\\(\\frac{1}{5}\\) by Asha alone and \\(\\frac{3}{10}\\) by Asha and Binu), and the other \\(\\frac{1}{2}\\) takes \\(2\\) more days at \\(\\frac{1}{4}\\) a day, so \\(7\\) days.",
        "misconceptionId": "G7-INCOMPLETE:d9-D"
      }
    ],
    "backward": "No Stage 8 objective covers work and combined rates; new here.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-WORKBACK:d9-A",
        "description": "Chose \\(4\\) days",
        "rootCause": "Inverse Operation Not Used When Working Back — Let all three work from the start (\\(\\frac{1}{15} + \\frac{1}{12} + \\frac{1}{10} = \\frac{1}{4}\\) of the job a day); Binu and Chitra arrive late, so the job takes longer: \\(7\\) days from the start.",
        "remediation": "To work back, start from the end and undo each change in reverse order with its inverse: an addition is undone by subtracting, a multiplication by dividing."
      },
      {
        "misconceptionId": "G7-COUNT:d9-C",
        "description": "Chose \\(9\\) days",
        "rootCause": "Counting Off-By-One — Counted the last \\(2\\) days twice \\((7 + 2 = 9)\\); the first \\(5\\) days do \\(\\frac{1}{2}\\) of the job and the last \\(\\frac{1}{2}\\) takes \\(2\\) days at \\(\\frac{1}{4}\\) a day, so the job is done on day \\(7\\).",
        "remediation": "Count with a small case first and decide whether the end points are included."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:d9-D",
        "description": "Chose \\(5\\) days",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Stopped when Chitra joined, at day \\(5\\); by then only \\(\\frac{1}{2}\\) of the job is done (\\(\\frac{1}{5}\\) by Asha alone and \\(\\frac{3}{10}\\) by Asha and Binu), and the other \\(\\frac{1}{2}\\) takes \\(2\\) more days at \\(\\frac{1}{4}\\) a day, so \\(7\\) days.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "d10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Number puzzles",
    "tier": "C",
    "question": "A hall has rows of seats. The first row has \\(6\\) people, the next \\(9\\), then \\(12\\), and so on, going up by \\(3\\) each row, to \\(42\\) people in the last row. How many people are in the hall altogether?",
    "options": [
      {
        "text": "\\(312\\) people",
        "correct": true,
        "feedback": "Correct. From \\(6\\) to \\(42\\) is \\(36\\), which is \\(12\\) steps of \\(3\\), so there are \\(13\\) rows; the pairs \\(6\\) and \\(42\\), \\(9\\) and \\(39\\) and so on add to \\(48\\), so the total is \\(13 × 48 ÷ 2 = 312\\) people."
      },
      {
        "text": "\\(288\\) people",
        "correct": false,
        "feedback": "Chose \\(288\\) people. Counted \\(12\\) rows, the steps of \\(3\\), and left out the first row \\((12 × 48 ÷ 2 = 288)\\); there are \\(13\\) rows, so the total is \\(13 × 48 ÷ 2 = 312\\) people.",
        "misconceptionId": "G7-FENCEPOST:d10-B"
      },
      {
        "text": "\\(336\\) people",
        "correct": false,
        "feedback": "Chose \\(336\\) people. Counted \\(14\\) rows by adding \\(1\\) for the first row and \\(1\\) for the last row \\((14 × 48 ÷ 2 = 336)\\); the steps already reach the last row, so only one is added.",
        "misconceptionId": "G7-FENCEPOST:d10-C"
      },
      {
        "text": "\\(624\\) people",
        "correct": false,
        "feedback": "Chose \\(624\\) people. Multiplied the \\(13\\) rows by \\(48\\) and did not halve; each pair of rows adds to \\(48\\), so the total is \\(13 × 48 ÷ 2 = 312\\) people.",
        "misconceptionId": "G7-PAIRSUM:d10-D"
      }
    ],
    "backward": "No Stage 8 objective covers number patterns; new here.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-FENCEPOST:d10-B",
        "description": "Chose \\(288\\) people",
        "rootCause": "Fence-Post Miscount (Steps and Items) — Counted \\(12\\) rows, the steps of \\(3\\), and left out the first row \\((12 × 48 ÷ 2 = 288)\\); there are \\(13\\) rows, so the total is \\(13 × 48 ÷ 2 = 312\\) people.",
        "remediation": "There is one more item than gaps: count = (last − first) ÷ step + 1. Add 1 once, not at both ends."
      },
      {
        "misconceptionId": "G7-FENCEPOST:d10-C",
        "description": "Chose \\(336\\) people",
        "rootCause": "Fence-Post Miscount (Steps and Items) — Counted \\(14\\) rows by adding \\(1\\) for the first row and \\(1\\) for the last row \\((14 × 48 ÷ 2 = 336)\\); the steps already reach the last row, so only one is added.",
        "remediation": "There is one more item than gaps: count = (last − first) ÷ step + 1. Add 1 once, not at both ends."
      },
      {
        "misconceptionId": "G7-PAIRSUM:d10-D",
        "description": "Chose \\(624\\) people",
        "rootCause": "Pairing Sum Built Wrongly (Number of Pairs or Pair Total) — Multiplied the \\(13\\) rows by \\(48\\) and did not halve; each pair of rows adds to \\(48\\), so the total is \\(13 × 48 ÷ 2 = 312\\) people.",
        "remediation": "Pair the first with the last: each pair has the same total, and there are half as many pairs as numbers. Sum = pairs × pair total."
      }
    ]
  },
  {
    "itemId": "d11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Circle area, sectors and rings",
    "tier": "S",
    "question": "A pupil finds the area of a \\(90\\)° sector of a circle with diameter \\(24\\) cm. Which line is the first mistake? The first mistake is the first line that is wrong, whether or not later lines follow from it. Step 1: \\(24 ÷ 2 = 12\\) Step 2: whole circle area \\(24 × 24 = 576{\\pi}\\) Step 3: \\(576{\\pi} ÷ 4 = 144{\\pi}\\) Step 4: the sector is \\(144{\\pi}\\) cm²",
    "options": [
      {
        "text": "Step 1: \\(24 ÷ 2 = 12\\)",
        "correct": false,
        "feedback": "Chose Step 1: \\(24 ÷ 2 = 12\\). Doubted halving the diameter; the radius is half of \\(24\\) cm, which is \\(12\\) cm, so the line is right.",
        "misconceptionId": "G7-RADIUSDIAM:d11-A"
      },
      {
        "text": "Step 4: the sector is \\(144{\\pi}\\) cm²",
        "correct": false,
        "feedback": "Chose Step 4: the sector is \\(144{\\pi}\\) cm². This line follows from the \\(144{\\pi}\\) of Step 3, so the slip is earlier, in the number squared in Step 2.",
        "misconceptionId": "G7-STEP:d11-B"
      },
      {
        "text": "Step 3: \\(576{\\pi} ÷ 4 = 144{\\pi}\\)",
        "correct": false,
        "feedback": "Chose Step 3: \\(576{\\pi} ÷ 4 = 144{\\pi}\\). Doubted dividing by \\(4\\); a \\(90\\)° sector is \\(90 ÷ 360 = \\frac{1}{4}\\) of the circle and \\(576{\\pi} ÷ 4 = 144{\\pi}\\) follows from the line before, so the line is right and the slip is earlier.",
        "misconceptionId": "G7-SECTORFRAC:d11-C"
      },
      {
        "text": "Step 2: whole circle area \\(24 × 24 = 576{\\pi}\\)",
        "correct": true,
        "feedback": "Correct. Step 1 found the radius, \\(12\\) cm, so Step 2 should square it: \\(12 × 12 = 144{\\pi}\\). Squaring the diameter \\(24\\) is the first wrong line; the sector is \\(90 ÷ 360 = \\frac{1}{4}\\) of \\(144{\\pi}\\), which is \\(36{\\pi}\\) cm²."
      }
    ],
    "backward": "No Stage 8 objective covers circle area; new here.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-RADIUSDIAM:d11-A",
        "description": "Chose Step 1: \\(24 ÷ 2 = 12\\)",
        "rootCause": "Diameter Used as the Radius (Circle Area) — Doubted halving the diameter; the radius is half of \\(24\\) cm, which is \\(12\\) cm, so the line is right.",
        "remediation": "The radius is half the diameter. A circle that just fits in a square has the side as its diameter. Area = π × radius × radius."
      },
      {
        "misconceptionId": "G7-STEP:d11-B",
        "description": "Chose Step 4: the sector is \\(144{\\pi}\\) cm²",
        "rootCause": "Error Location Misidentified — This line follows from the \\(144{\\pi}\\) of Step 3, so the slip is earlier, in the number squared in Step 2.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G7-SECTORFRAC:d11-C",
        "description": "Chose Step 3: \\(576{\\pi} ÷ 4 = 144{\\pi}\\)",
        "rootCause": "Sector Part of the Circle Left Out (Circle Area) — Doubted dividing by \\(4\\); a \\(90\\)° sector is \\(90 ÷ 360 = \\frac{1}{4}\\) of the circle and \\(576{\\pi} ÷ 4 = 144{\\pi}\\) follows from the line before, so the line is right and the slip is earlier.",
        "remediation": "A sector of angle a° is a ÷ 360 of the whole circle; a quarter ring is a quarter of the ring."
      }
    ]
  },
  {
    "itemId": "d12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Synthesis: rates and measure joined",
    "tier": "T",
    "question": "A bus drives for \\(5\\) hours at one steady speed. The distance in km is the three-digit number CAB. Find the speed. Digits: AB × \\(7\\) = CAB",
    "options": [
      {
        "text": "\\(350\\) km/h",
        "correct": false,
        "feedback": "Chose \\(350\\) km/h. Found the distance \\(350\\) km and stopped; the speed is the distance for each hour, \\(350 ÷ 5 = 70\\) km/h.",
        "misconceptionId": "G7-SPEEDDT:d12-A"
      },
      {
        "text": "\\(10\\) km/h",
        "correct": false,
        "feedback": "Chose \\(10\\) km/h. Used the two-digit number \\(50\\) as the distance \\((50 ÷ 5)\\); the distance is the three-digit number \\(350\\) km, so the speed is \\(350 ÷ 5 = 70\\) km/h.",
        "misconceptionId": "G7-SPEEDDT:d12-B"
      },
      {
        "text": "\\(70\\) km/h",
        "correct": true,
        "feedback": "Correct. Seven times the number AB is CAB, so six times AB is \\(100\\) times C and AB is a multiple of \\(50\\). The only choice is AB as \\(50\\) with C as \\(3\\), since \\(50 × 7 = 350\\), so the distance is \\(350\\) km. The speed is \\(350 ÷ 5 = 70\\) km/h."
      },
      {
        "text": "\\(50\\) km/h",
        "correct": false,
        "feedback": "Chose \\(50\\) km/h. Divided the distance \\(350\\) km by \\(7\\), the number in the puzzle; the bus drives for \\(5\\) hours, so the speed is \\(350 ÷ 5 = 70\\) km/h.",
        "misconceptionId": "G7-SPEEDDT:d12-D"
      }
    ],
    "backward": "No Stage 8 objective covers rates and measure joined; new here.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-SPEEDDT:d12-A",
        "description": "Chose \\(350\\) km/h",
        "rootCause": "Speed, Distance and Time Relation Misused — Found the distance \\(350\\) km and stopped; the speed is the distance for each hour, \\(350 ÷ 5 = 70\\) km/h.",
        "remediation": "Distance = speed × time, time = distance ÷ speed. Average speed = total distance ÷ total time, never the mean of the speeds. Towards each other, add the speeds; change minutes to hours first."
      },
      {
        "misconceptionId": "G7-SPEEDDT:d12-B",
        "description": "Chose \\(10\\) km/h",
        "rootCause": "Speed, Distance and Time Relation Misused — Used the two-digit number \\(50\\) as the distance \\((50 ÷ 5)\\); the distance is the three-digit number \\(350\\) km, so the speed is \\(350 ÷ 5 = 70\\) km/h.",
        "remediation": "Distance = speed × time, time = distance ÷ speed. Average speed = total distance ÷ total time, never the mean of the speeds. Towards each other, add the speeds; change minutes to hours first."
      },
      {
        "misconceptionId": "G7-SPEEDDT:d12-D",
        "description": "Chose \\(50\\) km/h",
        "rootCause": "Speed, Distance and Time Relation Misused — Divided the distance \\(350\\) km by \\(7\\), the number in the puzzle; the bus drives for \\(5\\) hours, so the speed is \\(350 ÷ 5 = 70\\) km/h.",
        "remediation": "Distance = speed × time, time = distance ÷ speed. Average speed = total distance ÷ total time, never the mean of the speeds. Towards each other, add the speeds; change minutes to hours first."
      }
    ]
  },
  {
    "itemId": "d13",
    "order": 13,
    "cluster": "C1",
    "clusterName": "Speed, distance and time",
    "tier": "H",
    "question": "A cyclist climbs a hill at \\(8\\) km/h and comes back down the same road at \\(24\\) km/h. What is her average speed for the whole trip?",
    "options": [
      {
        "text": "\\(16\\) km/h",
        "correct": false,
        "feedback": "Chose \\(16\\) km/h. Took the mean of the speeds, \\((8 + 24) ÷ 2\\); she spends longer on the slow climb, so the average is lower. Taking the road as \\(24\\) km, she needs \\(3 + 1 = 4\\) hours for \\(48\\) km, which is \\(12\\) km/h.",
        "misconceptionId": "G7-SPEEDDT:d13-A"
      },
      {
        "text": "\\(32\\) km/h",
        "correct": false,
        "feedback": "Chose \\(32\\) km/h. Added the speeds, \\(8 + 24\\); the average speed is the whole distance over the whole time, and for a \\(24\\) km road that is \\(48 ÷ 4 = 12\\) km/h.",
        "misconceptionId": "G7-SPEEDDT:d13-B"
      },
      {
        "text": "\\(12\\) km/h",
        "correct": true,
        "feedback": "Correct. The length of the road is not given and does not change the answer, so take it as \\(24\\) km. The climb takes \\(24 ÷ 8 = 3\\) hours and the descent takes \\(24 ÷ 24 = 1\\) hour, so the whole \\(48\\) km takes \\(4\\) hours and the average speed is \\(48 ÷ 4 = 12\\) km/h."
      },
      {
        "text": "\\(6\\) km/h",
        "correct": false,
        "feedback": "Chose \\(6\\) km/h. Counted the \\(24\\) km road only once, \\(24 ÷ 4\\); she rides the road twice, \\(24 + 24 = 48\\) km, so the average speed is \\(48 ÷ 4 = 12\\) km/h.",
        "misconceptionId": "G7-SPEEDDT:d13-D"
      }
    ],
    "backward": "No Stage 8 objective covers speed, distance and time; new here.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-SPEEDDT:d13-A",
        "description": "Chose \\(16\\) km/h",
        "rootCause": "Speed, Distance and Time Relation Misused — Took the mean of the speeds, \\((8 + 24) ÷ 2\\); she spends longer on the slow climb, so the average is lower.",
        "remediation": "Taking the road as \\(24\\) km, she needs \\(3 + 1 = 4\\) hours for \\(48\\) km, which is \\(12\\) km/h."
      },
      {
        "misconceptionId": "G7-SPEEDDT:d13-B",
        "description": "Chose \\(32\\) km/h",
        "rootCause": "Speed, Distance and Time Relation Misused — Added the speeds, \\(8 + 24\\); the average speed is the whole distance over the whole time, and for a \\(24\\) km road that is \\(48 ÷ 4 = 12\\) km/h.",
        "remediation": "Distance = speed × time, time = distance ÷ speed. Average speed = total distance ÷ total time, never the mean of the speeds. Towards each other, add the speeds; change minutes to hours first."
      },
      {
        "misconceptionId": "G7-SPEEDDT:d13-D",
        "description": "Chose \\(6\\) km/h",
        "rootCause": "Speed, Distance and Time Relation Misused — Counted the \\(24\\) km road only once, \\(24 ÷ 4\\); she rides the road twice, \\(24 + 24 = 48\\) km, so the average speed is \\(48 ÷ 4 = 12\\) km/h.",
        "remediation": "Distance = speed × time, time = distance ÷ speed. Average speed = total distance ÷ total time, never the mean of the speeds. Towards each other, add the speeds; change minutes to hours first."
      }
    ]
  },
  {
    "itemId": "d14",
    "order": 14,
    "cluster": "C4",
    "clusterName": "Area scale factors, dissection and nets",
    "tier": "T",
    "question": "Two lines parallel to the base BC cut the height of triangle ABC into three equal parts. They split the triangle into a top triangle and two trapezoids. What is the ratio of the area of the middle part to the area of the bottom part?",
    "options": [
      {
        "text": "\\(3\\) to \\(5\\)",
        "correct": true,
        "feedback": "Correct. The triangles above the two lines and the whole triangle have lengths in the ratio \\(1\\), \\(2\\), \\(3\\), so their areas are in the ratio \\(1\\), \\(4\\), \\(9\\). The middle part is \\(4 − 1 = 3\\) and the bottom part is \\(9 − 4 = 5\\), so the ratio is \\(3\\) to \\(5\\)."
      },
      {
        "text": "\\(1\\) to \\(1\\)",
        "correct": false,
        "feedback": "Chose \\(1\\) to \\(1\\). Took equal heights to mean equal areas; the triangles above the lines have lengths in the ratio \\(1\\), \\(2\\), \\(3\\), so their areas are \\(1\\), \\(4\\), \\(9\\) and the parts are \\(1\\), \\(4 − 1 = 3\\) and \\(9 − 4 = 5\\).",
        "misconceptionId": "G7-AREASCALE:d14-B"
      },
      {
        "text": "\\(2\\) to \\(3\\)",
        "correct": false,
        "feedback": "Chose \\(2\\) to \\(3\\). Compared the lengths of the two lines; areas change by the square, so the triangles are \\(1\\), \\(4\\), \\(9\\) and the middle and bottom parts are \\(3\\) and \\(5\\).",
        "misconceptionId": "G7-COMPARE:d14-C"
      },
      {
        "text": "\\(4\\) to \\(5\\)",
        "correct": false,
        "feedback": "Chose \\(4\\) to \\(5\\). Compared the whole triangle above the lower line \\((1 + 3 = 4)\\) with the bottom part; the middle part alone is \\(4 − 1 = 3\\), so the ratio is \\(3\\) to \\(5\\).",
        "misconceptionId": "G7-COMPARE:d14-D"
      }
    ],
    "backward": "Chapter 5 ratio and scale: similar shapes have their lengths in the same ratio.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-AREASCALE:d14-B",
        "description": "Chose \\(1\\) to \\(1\\)",
        "rootCause": "Area Scaled Like a Length (Enlargement Scale) — Took equal heights to mean equal areas; the triangles above the lines have lengths in the ratio \\(1\\), \\(2\\), \\(3\\), so their areas are \\(1\\), \\(4\\), \\(9\\) and the parts are \\(1\\), \\(4 − 1 = 3\\) and \\(9 − 4 = 5\\).",
        "remediation": "When every length is multiplied by k, the area is multiplied by k × k. Twice the radius gives four times the area."
      },
      {
        "misconceptionId": "G7-COMPARE:d14-C",
        "description": "Chose \\(2\\) to \\(3\\)",
        "rootCause": "Values Not Actually Compared — Compared the lengths of the two lines; areas change by the square, so the triangles are \\(1\\), \\(4\\), \\(9\\) and the middle and bottom parts are \\(3\\) and \\(5\\).",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
      },
      {
        "misconceptionId": "G7-COMPARE:d14-D",
        "description": "Chose \\(4\\) to \\(5\\)",
        "rootCause": "Values Not Actually Compared — Compared the whole triangle above the lower line \\((1 + 3 = 4)\\) with the bottom part; the middle part alone is \\(4 − 1 = 3\\), so the ratio is \\(3\\) to \\(5\\).",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
      }
    ]
  },
  {
    "itemId": "d15",
    "order": 15,
    "cluster": "C2",
    "clusterName": "Work and combined rates",
    "tier": "C",
    "question": "Two taps and a drain work on an empty tank. Which line is the first mistake, whether or not the lines after it follow from it? Rates: tap A \\(12\\) hours, tap B \\(6\\) hours, drain \\(9\\) hours Step 1: the two taps fill \\(\\frac{1}{12} + \\frac{1}{6} = \\frac{1}{4}\\) of the tank in one hour Step 2: the drain empties \\(\\frac{1}{9}\\) of the tank in one hour Step 3: the tank gains \\(\\frac{1}{4} + \\frac{1}{9} = \\frac{13}{36}\\) of its size in one hour Step 4: the tank fills in \\(1 ÷ \\frac{13}{36} = \\frac{36}{13}\\) hours",
    "options": [
      {
        "text": "Step 1: the two taps fill \\(\\frac{1}{12} + \\frac{1}{6} = \\frac{1}{4}\\) of the tank in one hour",
        "correct": false,
        "feedback": "Chose Step 1: the two taps fill \\(\\frac{1}{12} + \\frac{1}{6} = \\frac{1}{4}\\) of the tank in one hour. The two taps add: tap A fills \\(\\frac{1}{12}\\) of the tank an hour and tap B fills \\(\\frac{1}{6}\\), so \\(\\frac{1}{12} + \\frac{2}{12} = \\frac{3}{12} = \\frac{1}{4}\\), and this line is right.",
        "misconceptionId": "G7-TIME:d15-A"
      },
      {
        "text": "Step 2: the drain empties \\(\\frac{1}{9}\\) of the tank in one hour",
        "correct": false,
        "feedback": "Chose Step 2: the drain empties \\(\\frac{1}{9}\\) of the tank in one hour. The drain empties a full tank in \\(9\\) hours, so it empties \\(\\frac{1}{9}\\) of the tank each hour, and this line is right.",
        "misconceptionId": "G7-TIME:d15-B"
      },
      {
        "text": "Step 4: the tank fills in \\(1 ÷ \\frac{13}{36} = \\frac{36}{13}\\) hours",
        "correct": false,
        "feedback": "Chose Step 4: the tank fills in \\(1 ÷ \\frac{13}{36} = \\frac{36}{13}\\) hours. Dividing \\(1\\) by the part gained in an hour is the right way to find the time, and \\(1 ÷ \\frac{13}{36} = \\frac{36}{13}\\) is correct arithmetic; the fault lies in the line before it.",
        "misconceptionId": "G7-WRONGOP:d15-C"
      },
      {
        "text": "Step 3: the tank gains \\(\\frac{1}{4} + \\frac{1}{9} = \\frac{13}{36}\\) of its size in one hour",
        "correct": true,
        "feedback": "Correct. The drain takes water out, so its \\(\\frac{1}{9}\\) is taken away from the \\(\\frac{1}{4}\\), not added: the tank gains \\(\\frac{1}{4} − \\frac{1}{9} = \\frac{9}{36} − \\frac{4}{36} = \\frac{5}{36}\\) of its size an hour."
      }
    ],
    "backward": "No Stage 8 objective covers work and combined rates; new here.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-TIME:d15-A",
        "description": "Chose Step 1: the two taps fill \\(\\frac{1}{12} + \\frac{1}{6} = \\frac{1}{4}\\) of the tank in one hour",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — The two taps add: tap A fills \\(\\frac{1}{12}\\) of the tank an hour and tap B fills \\(\\frac{1}{6}\\), so \\(\\frac{1}{12} + \\frac{2}{12} = \\frac{3}{12} = \\frac{1}{4}\\), and this line is right.",
        "remediation": "An hour has 60 minutes, not 100; for time zones add or subtract the difference and say which clock the answer uses."
      },
      {
        "misconceptionId": "G7-TIME:d15-B",
        "description": "Chose Step 2: the drain empties \\(\\frac{1}{9}\\) of the tank in one hour",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — The drain empties a full tank in \\(9\\) hours, so it empties \\(\\frac{1}{9}\\) of the tank each hour, and this line is right.",
        "remediation": "An hour has 60 minutes, not 100; for time zones add or subtract the difference and say which clock the answer uses."
      },
      {
        "misconceptionId": "G7-WRONGOP:d15-C",
        "description": "Chose Step 4: the tank fills in \\(1 ÷ \\frac{13}{36} = \\frac{36}{13}\\) hours",
        "rootCause": "Wrong Operation Substituted — Dividing \\(1\\) by the part gained in an hour is the right way to find the time, and \\(1 ÷ \\frac{13}{36} = \\frac{36}{13}\\) is correct arithmetic; the fault lies in the line before it.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "d16",
    "order": 16,
    "cluster": "C5",
    "clusterName": "Number puzzles",
    "tier": "H",
    "question": "Each letter is one digit, different letters are different digits, and no number starts with \\(0\\). Which digit does D stand for? Digits: AB × AB = CDA",
    "options": [
      {
        "text": "digit \\(2\\)",
        "correct": false,
        "feedback": "Chose digit \\(2\\). Allowed A and B to be the same digit \\((11 × 11 = 121)\\); different letters stand for different digits, so \\(11\\) is not allowed.",
        "misconceptionId": "G7-CRYPTO:d16-A"
      },
      {
        "text": "digit \\(6\\)",
        "correct": true,
        "feedback": "Correct. A three-digit answer means AB is at most \\(31\\), and \\(B × B\\) must end in A, which leaves only \\(A = 1\\) and \\(B = 9\\): \\(19 × 19 = 361\\), so D is \\(6\\)."
      },
      {
        "text": "digit \\(8\\)",
        "correct": false,
        "feedback": "Chose digit \\(8\\). Forgot the carry in \\(19 × 9\\) (wrote \\(91\\) instead of \\(171\\)), so \\(91 + 190 = 281\\) and D looked like \\(8\\); the true product is \\(361\\).",
        "misconceptionId": "G7-FENCEPOST:d16-C"
      },
      {
        "text": "digit \\(9\\)",
        "correct": false,
        "feedback": "Chose digit \\(9\\). Did not move the second row one place to the left \\((171 + 19 = 190)\\) and took its middle digit; with the row moved, \\(171 + 190 = 361\\).",
        "misconceptionId": "G7-FENCEPOST:d16-D"
      }
    ],
    "backward": "Chapter 13 listing cases, here to try each possible digit.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-CRYPTO:d16-A",
        "description": "Chose digit \\(2\\)",
        "rootCause": "Letter Puzzle Condition Broken (Different Letters, No Leading 0) — Allowed A and B to be the same digit \\((11 × 11 = 121)\\); different letters stand for different digits, so \\(11\\) is not allowed.",
        "remediation": "In a letter puzzle each letter is one digit, different letters are different digits and no number starts with 0. Check every column and every condition."
      },
      {
        "misconceptionId": "G7-FENCEPOST:d16-C",
        "description": "Chose digit \\(8\\)",
        "rootCause": "Fence-Post Miscount (Steps and Items) — Forgot the carry in \\(19 × 9\\) (wrote \\(91\\) instead of \\(171\\)), so \\(91 + 190 = 281\\) and D looked like \\(8\\); the true product is \\(361\\).",
        "remediation": "There is one more item than gaps: count = (last − first) ÷ step + 1. Add 1 once, not at both ends."
      },
      {
        "misconceptionId": "G7-FENCEPOST:d16-D",
        "description": "Chose digit \\(9\\)",
        "rootCause": "Fence-Post Miscount (Steps and Items) — Did not move the second row one place to the left \\((171 + 19 = 190)\\) and took its middle digit; with the row moved, \\(171 + 190 = 361\\).",
        "remediation": "There is one more item than gaps: count = (last − first) ÷ step + 1. Add 1 once, not at both ends."
      }
    ]
  },
  {
    "itemId": "d17",
    "order": 17,
    "cluster": "C3",
    "clusterName": "Circle area, sectors and rings",
    "tier": "H",
    "question": "A square has its four corners on a circle, as drawn. The part of the circle outside the square is shaded. Use \\({\\pi} = \\frac{22}{7}\\). What is the shaded area?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" width=\"260\" height=\"260\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 260 260\" role=\"img\" data-scale=\"15.43\" data-kind=\"circle\" data-shade=\"circle_minus_square\">\n<g transform=\"translate(0 0)\">\n<path class=\"shade\" fill-rule=\"evenodd\" fill=\"#bfdbfe\" d=\"M 22 130 A 108 108 0 1 0 238 130 A 108 108 0 1 0 22 130 Z M 206.37 53.63 L 53.63 53.63 L 53.63 206.37 L 206.37 206.37 Z\"/>\n<circle class=\"outer\" cx=\"130\" cy=\"130\" r=\"108\" fill=\"none\" stroke=\"#1d4ed8\" stroke-width=\"2\"/>\n<polygon class=\"square\" points=\"206.37,53.63 53.63,53.63 53.63,206.37 206.37,206.37\" fill=\"none\" stroke=\"#1d4ed8\" stroke-width=\"2\"/>\n<circle class=\"centre\" cx=\"130\" cy=\"130\" r=\"2.5\" fill=\"#1f2937\"/>\n<line class=\"radius\" x1=\"130\" y1=\"130\" x2=\"231.49\" y2=\"93.06\" stroke=\"#1f2937\" stroke-width=\"1.5\" stroke-dasharray=\"4 3\"/>\n<text class=\"lab-r\" x=\"180.74\" y=\"107.53\" text-anchor=\"middle\" font-size=\"13\" fill=\"#1f2937\">7 m</text>\n</g></svg></div>",
    "options": [
      {
        "text": "\\(56\\) m²",
        "correct": true,
        "feedback": "Correct. The circle is \\(\\frac{22}{7} × 7 × 7 = 154\\) m². The square's diagonals are diameters, so it is four triangles, each \\(\\frac{1}{2} × 7 × 7 = 24.5\\) m², \\(98\\) m² in all. The shaded part is \\(154 − 98 = 56\\) m²."
      },
      {
        "text": "\\(105\\) m²",
        "correct": false,
        "feedback": "Chose \\(105\\) m². Took the square's side as the radius \\((7 × 7 = 49)\\) and found \\(154 − 49 = 105\\); the square's diagonals are diameters, so it is \\(4\\) triangles of \\(\\frac{1}{2} × 7 × 7 = 24.5\\) m², \\(98\\) m² in all, and \\(154 − 98 = 56\\) m².",
        "misconceptionId": "G7-RADIUSDIAM:d17-B"
      },
      {
        "text": "\\(129.5\\) m²",
        "correct": false,
        "feedback": "Chose \\(129.5\\) m². Took the square as one triangle (\\(24.5\\) m²) and not four; four triangles make \\(98\\) m², so \\(154 − 98 = 56\\) m².",
        "misconceptionId": "G7-SQUARE:d17-C"
      },
      {
        "text": "\\(42\\) m²",
        "correct": false,
        "feedback": "Chose \\(42\\) m². Used the square round the circle \\((14 × 14 = 196)\\) and took \\(154\\) from it; this square is inside the circle, with area \\(98\\) m², so \\(154 − 98 = 56\\) m².",
        "misconceptionId": "G7-SQUARE:d17-D"
      }
    ],
    "backward": "No Stage 8 objective covers circle area; new here.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-RADIUSDIAM:d17-B",
        "description": "Chose \\(105\\) m²",
        "rootCause": "Diameter Used as the Radius (Circle Area) — Took the square's side as the radius \\((7 × 7 = 49)\\) and found \\(154 − 49 = 105\\); the square's diagonals are diameters, so it is \\(4\\) triangles of \\(\\frac{1}{2} × 7 × 7 = 24.5\\) m², \\(98\\) m² in all, and \\(154 − 98 = 56\\) m².",
        "remediation": "The radius is half the diameter. A circle that just fits in a square has the side as its diameter. Area = π × radius × radius."
      },
      {
        "misconceptionId": "G7-SQUARE:d17-C",
        "description": "Chose \\(129.5\\) m²",
        "rootCause": "Square Number Confused — Took the square as one triangle (\\(24.5\\) m²) and not four; four triangles make \\(98\\) m², so \\(154 − 98 = 56\\) m².",
        "remediation": "A square number is a number times itself, like 6 × 6 = 36; the two factors must be equal."
      },
      {
        "misconceptionId": "G7-SQUARE:d17-D",
        "description": "Chose \\(42\\) m²",
        "rootCause": "Square Number Confused — Used the square round the circle \\((14 × 14 = 196)\\) and took \\(154\\) from it; this square is inside the circle, with area \\(98\\) m², so \\(154 − 98 = 56\\) m².",
        "remediation": "A square number is a number times itself, like 6 × 6 = 36; the two factors must be equal."
      }
    ]
  },
  {
    "itemId": "d18",
    "order": 18,
    "cluster": "C6",
    "clusterName": "Synthesis: rates and measure joined",
    "tier": "H",
    "question": "A frog starts at \\(0\\) on a number line. Each hop is \\(7\\) to the right or \\(3\\) to the left. What is the fewest number of hops that lands exactly on \\(26\\)?",
    "options": [
      {
        "text": "\\(5\\) hops",
        "correct": false,
        "feedback": "Chose \\(5\\) hops. Counted only the \\(5\\) hops to the right; \\(5\\) hops right reach \\(35\\) and \\(3\\) hops left are also needed to land on \\(26\\), so the total is \\(8\\) hops.",
        "misconceptionId": "G7-COUNT:d18-A"
      },
      {
        "text": "\\(18\\) hops",
        "correct": false,
        "feedback": "Chose \\(18\\) hops. Used the next pair of hop counts (\\(8\\) right and \\(10\\) left); \\(5\\) right and \\(3\\) left already lands on \\(26\\), so the fewest is \\(8\\) hops.",
        "misconceptionId": "G7-PAIRSUM:d18-B"
      },
      {
        "text": "\\(8\\) hops",
        "correct": true,
        "feedback": "Correct. The hops right total \\(7\\), \\(14\\), \\(21\\), \\(28\\), \\(35\\), and so on. The total must be at least \\(26\\) and leave remainder \\(2\\) when divided by \\(3\\), as \\(26\\) does. \\(14\\) is too small and \\(35\\) is the first that fits, so there are \\(35 ÷ 7 = 5\\) hops right and \\((35 − 26) ÷ 3 = 3\\) hops left, which is \\(8\\) hops."
      },
      {
        "text": "\\(4\\) hops",
        "correct": false,
        "feedback": "Chose \\(4\\) hops. Divided \\(26\\) by \\(7\\) and rounded up; \\(4\\) hops right reach \\(28\\), which is not \\(26\\), and hops to the left are needed too, so the fewest is \\(8\\) hops.",
        "misconceptionId": "G7-ROUND:d18-D"
      }
    ],
    "backward": "No Stage 8 objective covers hop and jump puzzles; new here.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-COUNT:d18-A",
        "description": "Chose \\(5\\) hops",
        "rootCause": "Counting Off-By-One — Counted only the \\(5\\) hops to the right; \\(5\\) hops right reach \\(35\\) and \\(3\\) hops left are also needed to land on \\(26\\), so the total is \\(8\\) hops.",
        "remediation": "Count with a small case first and decide whether the end points are included."
      },
      {
        "misconceptionId": "G7-PAIRSUM:d18-B",
        "description": "Chose \\(18\\) hops",
        "rootCause": "Pairing Sum Built Wrongly (Number of Pairs or Pair Total) — Used the next pair of hop counts (\\(8\\) right and \\(10\\) left); \\(5\\) right and \\(3\\) left already lands on \\(26\\), so the fewest is \\(8\\) hops.",
        "remediation": "Pair the first with the last: each pair has the same total, and there are half as many pairs as numbers. Sum = pairs × pair total."
      },
      {
        "misconceptionId": "G7-ROUND:d18-D",
        "description": "Chose \\(4\\) hops",
        "rootCause": "Rounding or Significant Figures Error — Divided \\(26\\) by \\(7\\) and rounded up; \\(4\\) hops right reach \\(28\\), which is not \\(26\\), and hops to the left are needed too, so the fewest is \\(8\\) hops.",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      }
    ]
  },
  {
    "itemId": "d19",
    "order": 19,
    "cluster": "C2",
    "clusterName": "Work and combined rates",
    "tier": "T",
    "question": "An empty tank has two taps and a drain. Tap P opens first. Tap Q opens after \\(3\\) hours and the drain after \\(5\\) hours, both counted from the start. How many hours from the start until the tank is full? Rates: tap P \\(15\\) hours, tap Q \\(30\\) hours, drain \\(20\\) hours",
    "options": [
      {
        "text": "\\(11\\) hours",
        "correct": false,
        "feedback": "Chose \\(11\\) hours. Forgot the drain: after \\(5\\) hours \\(\\frac{2}{5}\\) of the tank is full and taps P and Q alone fill \\(\\frac{1}{10}\\) an hour, so \\(\\frac{3}{5}\\) takes \\(6\\) hours, which gives \\(11\\). The drain slows the filling to \\(\\frac{1}{20}\\) an hour, so the last \\(\\frac{3}{5}\\) takes \\(12\\) hours and the tank is full after \\(17\\) hours.",
        "misconceptionId": "G7-TIME:d19-A"
      },
      {
        "text": "\\(20\\) hours",
        "correct": false,
        "feedback": "Chose \\(20\\) hours. Opened everything at the start: the net rate \\(\\frac{1}{15} + \\frac{1}{30} − \\frac{1}{20} = \\frac{1}{20}\\) of the tank an hour gives \\(20\\) hours; but tap Q and the drain start late, and the first \\(5\\) hours do \\(\\frac{2}{5}\\) of the tank, so the answer is \\(17\\) hours.",
        "misconceptionId": "G7-WORKBACK:d19-B"
      },
      {
        "text": "\\(12\\) hours",
        "correct": false,
        "feedback": "Chose \\(12\\) hours. Gave only the hours after the drain opens \\((\\frac{3}{5} ÷ \\frac{1}{20} = 12)\\); the first \\(5\\) hours also count from the start, so the tank is full after \\(5 + 12 = 17\\) hours.",
        "misconceptionId": "G7-FENCEPOST:d19-C"
      },
      {
        "text": "\\(17\\) hours",
        "correct": true,
        "feedback": "Correct. P alone does \\(\\frac{3}{15} = \\frac{1}{5}\\) in \\(3\\) hours; P and Q do \\(2 × (\\frac{1}{15} + \\frac{1}{30}) = 2 × \\frac{1}{10} = \\frac{1}{5}\\) in the next \\(2\\) hours, so \\(\\frac{2}{5}\\) is full at hour \\(5\\). With the drain open the tank gains \\(\\frac{1}{15} + \\frac{1}{30} − \\frac{1}{20} = \\frac{1}{20}\\) an hour, so the last \\(\\frac{3}{5}\\) takes \\(12\\) hours: \\(17\\) hours."
      }
    ],
    "backward": "No Stage 8 objective covers work and combined rates; new here.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-TIME:d19-A",
        "description": "Chose \\(11\\) hours",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — Forgot the drain: after \\(5\\) hours \\(\\frac{2}{5}\\) of the tank is full and taps P and Q alone fill \\(\\frac{1}{10}\\) an hour, so \\(\\frac{3}{5}\\) takes \\(6\\) hours, which gives \\(11\\).",
        "remediation": "The drain slows the filling to \\(\\frac{1}{20}\\) an hour, so the last \\(\\frac{3}{5}\\) takes \\(12\\) hours and the tank is full after \\(17\\) hours."
      },
      {
        "misconceptionId": "G7-WORKBACK:d19-B",
        "description": "Chose \\(20\\) hours",
        "rootCause": "Inverse Operation Not Used When Working Back — Opened everything at the start: the net rate \\(\\frac{1}{15} + \\frac{1}{30} − \\frac{1}{20} = \\frac{1}{20}\\) of the tank an hour gives \\(20\\) hours; but tap Q and the drain start late, and the first \\(5\\) hours do \\(\\frac{2}{5}\\) of the tank, so the answer is \\(17\\) hours.",
        "remediation": "To work back, start from the end and undo each change in reverse order with its inverse: an addition is undone by subtracting, a multiplication by dividing."
      },
      {
        "misconceptionId": "G7-FENCEPOST:d19-C",
        "description": "Chose \\(12\\) hours",
        "rootCause": "Fence-Post Miscount (Steps and Items) — Gave only the hours after the drain opens \\((\\frac{3}{5} ÷ \\frac{1}{20} = 12)\\); the first \\(5\\) hours also count from the start, so the tank is full after \\(5 + 12 = 17\\) hours.",
        "remediation": "There is one more item than gaps: count = (last − first) ÷ step + 1. Add 1 once, not at both ends."
      }
    ]
  },
  {
    "itemId": "d20",
    "order": 20,
    "cluster": "C5",
    "clusterName": "Number puzzles",
    "tier": "H",
    "question": "A scoreboard shows \\(2102\\) in base \\(3\\). A second board shows the same number in base \\(5\\). What does the second board show?",
    "options": [
      {
        "text": "base-\\(5\\) numeral \\(2102\\)",
        "correct": false,
        "feedback": "Chose base-\\(5\\) numeral \\(2102\\). Copied the digits of the base \\(3\\) numeral; the same digits mean a different number in a different base, so the number has to be found first.",
        "misconceptionId": "G7-CRYPTO:d20-A"
      },
      {
        "text": "base-\\(5\\) numeral \\(230\\)",
        "correct": true,
        "feedback": "Correct. \\(2102\\) in base \\(3\\) is \\(2 × 27 + 1 × 9 + 0 × 3 + 2 = 65\\), and \\(65 = 2 × 25 + 3 × 5 + 0\\), so the second board shows \\(230\\)."
      },
      {
        "text": "base-\\(5\\) numeral \\(214\\)",
        "correct": false,
        "feedback": "Chose base-\\(5\\) numeral \\(214\\). Gave the places the worths \\(1\\), \\(3\\), \\(9\\), \\(27\\) from left to right \\((2 + 3 + 0 + 54 = 59)\\); the leftmost digit has the largest worth, \\(27\\), so the number is \\(65\\).",
        "misconceptionId": "G7-PLACEVALUE:d20-C"
      },
      {
        "text": "base-\\(5\\) numeral \\(032\\)",
        "correct": false,
        "feedback": "Chose base-\\(5\\) numeral \\(032\\). Wrote the remainders of \\(65\\) in the order they were found (\\(0\\), \\(3\\), \\(2\\)); they are written in the opposite order, which gives \\(230\\), and no numeral starts with \\(0\\).",
        "misconceptionId": "G7-CRYPTO:d20-D"
      }
    ],
    "backward": "Chapter 5 patterns, here to follow place values that grow by the same factor.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-CRYPTO:d20-A",
        "description": "Chose base-\\(5\\) numeral \\(2102\\)",
        "rootCause": "Letter Puzzle Condition Broken (Different Letters, No Leading 0) — Copied the digits of the base \\(3\\) numeral; the same digits mean a different number in a different base, so the number has to be found first.",
        "remediation": "In a letter puzzle each letter is one digit, different letters are different digits and no number starts with 0. Check every column and every condition."
      },
      {
        "misconceptionId": "G7-PLACEVALUE:d20-C",
        "description": "Chose base-\\(5\\) numeral \\(214\\)",
        "rootCause": "Place Value Confused (Digit Value) — Gave the places the worths \\(1\\), \\(3\\), \\(9\\), \\(27\\) from left to right \\((2 + 3 + 0 + 54 = 59)\\); the leftmost digit has the largest worth, \\(27\\), so the number is \\(65\\).",
        "remediation": "Name each digit's place (ones, tens, hundreds, thousands, lakhs); its value is the digit times that place, with a 0 in any empty place."
      },
      {
        "misconceptionId": "G7-CRYPTO:d20-D",
        "description": "Chose base-\\(5\\) numeral \\(032\\)",
        "rootCause": "Letter Puzzle Condition Broken (Different Letters, No Leading 0) — Wrote the remainders of \\(65\\) in the order they were found (\\(0\\), \\(3\\), \\(2\\)); they are written in the opposite order, which gives \\(230\\), and no numeral starts with \\(0\\).",
        "remediation": "In a letter puzzle each letter is one digit, different letters are different digits and no number starts with 0. Check every column and every condition."
      }
    ]
  }
];

const recheckItems = [
  {
    "itemId": "r1",
    "order": 1,
    "cluster": "C3",
    "clusterName": "Circle area, sectors and rings",
    "question": "A circular lawn has a square bed laid inside it with its four corners on the edge, as drawn. The shaded grass is the rest. Use \\({\\pi} = 3.14\\). What is the area of the grass?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" width=\"260\" height=\"260\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 260 260\" role=\"img\" data-scale=\"10.8\" data-kind=\"circle\" data-shade=\"circle_minus_square\">\n<g transform=\"translate(0 0)\">\n<path class=\"shade\" fill-rule=\"evenodd\" fill=\"#bfdbfe\" d=\"M 22 130 A 108 108 0 1 0 238 130 A 108 108 0 1 0 22 130 Z M 206.37 53.63 L 53.63 53.63 L 53.63 206.37 L 206.37 206.37 Z\"/>\n<circle class=\"outer\" cx=\"130\" cy=\"130\" r=\"108\" fill=\"none\" stroke=\"#1d4ed8\" stroke-width=\"2\"/>\n<polygon class=\"square\" points=\"206.37,53.63 53.63,53.63 53.63,206.37 206.37,206.37\" fill=\"none\" stroke=\"#1d4ed8\" stroke-width=\"2\"/>\n<circle class=\"centre\" cx=\"130\" cy=\"130\" r=\"2.5\" fill=\"#1f2937\"/>\n<line class=\"radius\" x1=\"130\" y1=\"130\" x2=\"231.49\" y2=\"93.06\" stroke=\"#1f2937\" stroke-width=\"1.5\" stroke-dasharray=\"4 3\"/>\n<text class=\"lab-r\" x=\"180.74\" y=\"107.53\" text-anchor=\"middle\" font-size=\"13\" fill=\"#1f2937\">10 m</text>\n</g></svg></div>",
    "options": [
      {
        "text": "\\(200\\) m²",
        "correct": false,
        "feedback": "Chose \\(200\\) m². Gave the area of the bed (four triangles of \\(50\\) m²) as the answer; the grass is the lawn less the bed, \\(314 − 200 = 114\\) m².",
        "misconceptionId": "G7-TRIHALF:r1-A"
      },
      {
        "text": "\\(157\\) m²",
        "correct": false,
        "feedback": "Chose \\(157\\) m². Halved the lawn \\((314 ÷ 2 = 157)\\) as if the bed covered half of it; the bed is four triangles of \\(50\\) m², \\(200\\) m² in all, so the grass is \\(314 − 200 = 114\\) m².",
        "misconceptionId": "G7-TRIHALF:r1-B"
      },
      {
        "text": "\\(114\\) m²",
        "correct": true,
        "feedback": "Correct. The lawn is \\(3.14 × 10 × 10 = 314\\) m². The bed's diagonals are diameters, so it is four triangles, each \\(\\frac{1}{2} × 10 × 10 = 50\\) m², \\(200\\) m² in all. The grass is \\(314 − 200 = 114\\) m²."
      },
      {
        "text": "\\(86\\) m²",
        "correct": false,
        "feedback": "Chose \\(86\\) m². Did not halve each triangle (\\(10 × 10 = 100\\), four make \\(400\\)) and took \\(314\\) from \\(400\\); each triangle is \\(\\frac{1}{2} × 10 × 10 = 50\\) m², the bed is \\(200\\) m², so \\(314 − 200 = 114\\) m².",
        "misconceptionId": "G7-TRIHALF:r1-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for a square inside a circle with its corners on the circle.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-TRIHALF:r1-A",
        "description": "Chose \\(200\\) m²",
        "rootCause": "Triangle Area Not Halved, or Halved Twice — Gave the area of the bed (four triangles of \\(50\\) m²) as the answer; the grass is the lawn less the bed, \\(314 − 200 = 114\\) m².",
        "remediation": "A triangle is half of the rectangle with the same base and height: base × height ÷ 2, halving once."
      },
      {
        "misconceptionId": "G7-TRIHALF:r1-B",
        "description": "Chose \\(157\\) m²",
        "rootCause": "Triangle Area Not Halved, or Halved Twice — Halved the lawn \\((314 ÷ 2 = 157)\\) as if the bed covered half of it; the bed is four triangles of \\(50\\) m², \\(200\\) m² in all, so the grass is \\(314 − 200 = 114\\) m².",
        "remediation": "A triangle is half of the rectangle with the same base and height: base × height ÷ 2, halving once."
      },
      {
        "misconceptionId": "G7-TRIHALF:r1-D",
        "description": "Chose \\(86\\) m²",
        "rootCause": "Triangle Area Not Halved, or Halved Twice — Did not halve each triangle (\\(10 × 10 = 100\\), four make \\(400\\)) and took \\(314\\) from \\(400\\); each triangle is \\(\\frac{1}{2} × 10 × 10 = 50\\) m², the bed is \\(200\\) m², so \\(314 − 200 = 114\\) m².",
        "remediation": "A triangle is half of the rectangle with the same base and height: base × height ÷ 2, halving once."
      }
    ]
  },
  {
    "itemId": "r2",
    "order": 2,
    "cluster": "C6",
    "clusterName": "Synthesis: rates and measure joined",
    "question": "A grasshopper starts at \\(0\\) on a number line. Each hop is \\(6\\) to the right or \\(5\\) to the left. What is the fewest number of hops that lands exactly on \\(17\\)?",
    "options": [
      {
        "text": "\\(34\\) hops",
        "correct": false,
        "feedback": "Chose \\(34\\) hops. Took each right-and-left pair as a gain of \\(1\\) and used \\(17\\) pairs; the pairs do not have to be equal, and \\(7\\) hops right with \\(5\\) hops left lands on \\(17\\), so the fewest is \\(12\\) hops.",
        "misconceptionId": "G7-PAIRSUM:r2-A"
      },
      {
        "text": "\\(2\\) hops",
        "correct": false,
        "feedback": "Chose \\(2\\) hops. Used the remainder \\(2\\) as the number of hops; \\(2\\) hops right reach only \\(12\\), so \\(7\\) hops right and \\(5\\) hops left are needed, which is \\(12\\) hops.",
        "misconceptionId": "G7-INCOMPLETE:r2-B"
      },
      {
        "text": "\\(11\\) hops",
        "correct": false,
        "feedback": "Chose \\(11\\) hops. Used the hop sizes as the hop counts (\\(6\\) right and \\(5\\) left); that lands on \\(36 − 25 = 11\\), not \\(17\\), so \\(7\\) hops right and \\(5\\) hops left are needed, which is \\(12\\) hops.",
        "misconceptionId": "G7-MULTIPLES:r2-C"
      },
      {
        "text": "\\(12\\) hops",
        "correct": true,
        "feedback": "Correct. The hops right total \\(6\\), \\(12\\), \\(18\\), \\(24\\), \\(30\\), \\(36\\), \\(42\\), and so on. The total must be at least \\(17\\) and leave remainder \\(2\\) when divided by \\(5\\), as \\(17\\) does. \\(12\\) is too small and \\(42\\) is the first that fits, so there are \\(42 ÷ 6 = 7\\) hops right and \\((42 − 17) ÷ 5 = 5\\) hops left, which is \\(12\\) hops."
      }
    ],
    "backward": "Earlier in this chapter the same skill found the fewest hops to land on a spot.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-PAIRSUM:r2-A",
        "description": "Chose \\(34\\) hops",
        "rootCause": "Pairing Sum Built Wrongly (Number of Pairs or Pair Total) — Took each right-and-left pair as a gain of \\(1\\) and used \\(17\\) pairs; the pairs do not have to be equal, and \\(7\\) hops right with \\(5\\) hops left lands on \\(17\\), so the fewest is \\(12\\) hops.",
        "remediation": "Pair the first with the last: each pair has the same total, and there are half as many pairs as numbers. Sum = pairs × pair total."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:r2-B",
        "description": "Chose \\(2\\) hops",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Used the remainder \\(2\\) as the number of hops; \\(2\\) hops right reach only \\(12\\), so \\(7\\) hops right and \\(5\\) hops left are needed, which is \\(12\\) hops.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G7-MULTIPLES:r2-C",
        "description": "Chose \\(11\\) hops",
        "rootCause": "Multiple Missed When Counting in a Table — Used the hop sizes as the hop counts (\\(6\\) right and \\(5\\) left); that lands on \\(36 − 25 = 11\\), not \\(17\\), so \\(7\\) hops right and \\(5\\) hops left are needed, which is \\(12\\) hops.",
        "remediation": "Count in the table from the start (8, 16, 24 …) and check the number is actually said."
      }
    ]
  },
  {
    "itemId": "r3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Work and combined rates",
    "question": "A pond starts empty. Channel P runs from the start, channel Q from hour \\(2\\) and a drain from hour \\(5\\). How many hours from the start until the pond is full? Rates: channel P \\(10\\) hours, channel Q \\(30\\) hours, drain \\(15\\) hours",
    "options": [
      {
        "text": "\\(11\\) hours",
        "correct": true,
        "feedback": "Correct. P alone does \\(\\frac{2}{10} = \\frac{1}{5}\\) in \\(2\\) hours; P and Q do \\(3 × (\\frac{1}{10} + \\frac{1}{30}) = 3 × \\frac{2}{15} = \\frac{2}{5}\\) in the next \\(3\\) hours, so \\(\\frac{3}{5}\\) is full at hour \\(5\\). With the drain open the pond gains \\(\\frac{1}{10} + \\frac{1}{30} − \\frac{1}{15} = \\frac{1}{15}\\) an hour, so the last \\(\\frac{2}{5}\\) takes \\(6\\) hours: \\(11\\) hours."
      },
      {
        "text": "\\(12.5\\) hours",
        "correct": false,
        "feedback": "Chose \\(12.5\\) hours. Left out channel Q's help in the first \\(5\\) hours (channel P alone does \\(\\frac{1}{2}\\) of the pond by hour \\(5\\)); Q opens after \\(2\\) hours, so \\(\\frac{3}{5}\\) is full at hour \\(5\\) and the last \\(\\frac{2}{5}\\) takes \\(6\\) hours: \\(11\\) hours.",
        "misconceptionId": "G7-INCOMPLETE:r3-B"
      },
      {
        "text": "\\(8\\) hours",
        "correct": false,
        "feedback": "Chose \\(8\\) hours. Forgot the drain: after \\(5\\) hours \\(\\frac{3}{5}\\) of the pond is full and channels P and Q alone fill \\(\\frac{2}{15}\\) an hour, so \\(\\frac{2}{5}\\) takes \\(3\\) hours, which gives \\(8\\). The drain slows the filling to \\(\\frac{1}{15}\\) an hour, so the last \\(\\frac{2}{5}\\) takes \\(6\\) hours and the pond is full after \\(11\\) hours.",
        "misconceptionId": "G7-TIME:r3-C"
      },
      {
        "text": "\\(7\\) hours",
        "correct": false,
        "feedback": "Chose \\(7\\) hours. Added the drain's rate to the filling rates (\\(\\frac{1}{10} + \\frac{1}{30} + \\frac{1}{15} = \\frac{1}{5}\\) of the pond an hour) after hour \\(5\\); a drain takes water out, so the pond gains \\(\\frac{1}{10} + \\frac{1}{30} − \\frac{1}{15} = \\frac{1}{15}\\) an hour and the pond is full after \\(11\\) hours.",
        "misconceptionId": "G7-TIME:r3-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for taps that open at different times with a drain.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-INCOMPLETE:r3-B",
        "description": "Chose \\(12.5\\) hours",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Left out channel Q's help in the first \\(5\\) hours (channel P alone does \\(\\frac{1}{2}\\) of the pond by hour \\(5\\)); Q opens after \\(2\\) hours, so \\(\\frac{3}{5}\\) is full at hour \\(5\\) and the last \\(\\frac{2}{5}\\) takes \\(6\\) hours: \\(11\\) hours.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G7-TIME:r3-C",
        "description": "Chose \\(8\\) hours",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — Forgot the drain: after \\(5\\) hours \\(\\frac{3}{5}\\) of the pond is full and channels P and Q alone fill \\(\\frac{2}{15}\\) an hour, so \\(\\frac{2}{5}\\) takes \\(3\\) hours, which gives \\(8\\).",
        "remediation": "The drain slows the filling to \\(\\frac{1}{15}\\) an hour, so the last \\(\\frac{2}{5}\\) takes \\(6\\) hours and the pond is full after \\(11\\) hours."
      },
      {
        "misconceptionId": "G7-TIME:r3-D",
        "description": "Chose \\(7\\) hours",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — Added the drain's rate to the filling rates (\\(\\frac{1}{10} + \\frac{1}{30} + \\frac{1}{15} = \\frac{1}{5}\\) of the pond an hour) after hour \\(5\\); a drain takes water out, so the pond gains \\(\\frac{1}{10} + \\frac{1}{30} − \\frac{1}{15} = \\frac{1}{15}\\) an hour and the pond is full after \\(11\\) hours.",
        "remediation": "An hour has 60 minutes, not 100; for time zones add or subtract the difference and say which clock the answer uses."
      }
    ]
  },
  {
    "itemId": "r4",
    "order": 4,
    "cluster": "C2",
    "clusterName": "Work and combined rates",
    "question": "Pump A starts to fill an empty pool alone. Pump B joins after \\(2\\) hours and pump C after \\(4\\) hours from the start. Then all three run until the pool is full. How many hours from the start until it is full? Rates: pump A \\(20\\) hours, pump B \\(10\\) hours, pump C \\(4\\) hours",
    "options": [
      {
        "text": "\\(6\\) hours",
        "correct": false,
        "feedback": "Chose \\(6\\) hours. Left out pump B: after \\(4\\) hours pump A alone has done \\(\\frac{1}{5}\\), but pump B also worked from hour \\(2\\), so \\(\\frac{2}{5}\\) is done at hour \\(4\\). With all three running the pool gains \\(\\frac{2}{5}\\) an hour, so the last \\(\\frac{3}{5}\\) takes \\(1.5\\) hours: \\(5.5\\) hours.",
        "misconceptionId": "G7-INCOMPLETE:r4-A"
      },
      {
        "text": "\\(5.5\\) hours",
        "correct": true,
        "feedback": "Correct. Pump A alone does \\(\\frac{2}{20} = \\frac{1}{10}\\) in \\(2\\) hours; pumps A and B do \\(2 × (\\frac{1}{20} + \\frac{1}{10}) = 2 × \\frac{3}{20} = \\frac{3}{10}\\) in the next \\(2\\) hours, so \\(\\frac{2}{5}\\) is done at hour \\(4\\). All three do \\(\\frac{1}{20} + \\frac{1}{10} + \\frac{1}{4} = \\frac{2}{5}\\) an hour, so the last \\(\\frac{3}{5}\\) takes \\(1.5\\) hours: \\(5.5\\) hours."
      },
      {
        "text": "\\(8\\) hours",
        "correct": false,
        "feedback": "Chose \\(8\\) hours. Left out pump C: pumps A and B alone do \\(\\frac{3}{20}\\) an hour, so the last \\(\\frac{3}{5}\\) takes \\(4\\) hours, which gives \\(8\\); pump C joins at hour \\(4\\) and the three pumps do \\(\\frac{2}{5}\\) an hour, so the last \\(\\frac{3}{5}\\) takes \\(1.5\\) hours: \\(5.5\\) hours.",
        "misconceptionId": "G7-INCOMPLETE:r4-C"
      },
      {
        "text": "\\(2.5\\) hours",
        "correct": false,
        "feedback": "Chose \\(2.5\\) hours. Let all three pumps run from the start (\\(\\frac{2}{5}\\) of the pool an hour gives \\(2.5\\) hours); pumps B and C start late, so the pool takes longer: \\(5.5\\) hours from the start.",
        "misconceptionId": "G7-WORKBACK:r4-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for three workers joining at different times.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-INCOMPLETE:r4-A",
        "description": "Chose \\(6\\) hours",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Left out pump B: after \\(4\\) hours pump A alone has done \\(\\frac{1}{5}\\), but pump B also worked from hour \\(2\\), so \\(\\frac{2}{5}\\) is done at hour \\(4\\).",
        "remediation": "With all three running the pool gains \\(\\frac{2}{5}\\) an hour, so the last \\(\\frac{3}{5}\\) takes \\(1.5\\) hours: \\(5.5\\) hours."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:r4-C",
        "description": "Chose \\(8\\) hours",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Left out pump C: pumps A and B alone do \\(\\frac{3}{20}\\) an hour, so the last \\(\\frac{3}{5}\\) takes \\(4\\) hours, which gives \\(8\\); pump C joins at hour \\(4\\) and the three pumps do \\(\\frac{2}{5}\\) an hour, so the last \\(\\frac{3}{5}\\) takes \\(1.5\\) hours: \\(5.5\\) hours.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G7-WORKBACK:r4-D",
        "description": "Chose \\(2.5\\) hours",
        "rootCause": "Inverse Operation Not Used When Working Back — Let all three pumps run from the start (\\(\\frac{2}{5}\\) of the pool an hour gives \\(2.5\\) hours); pumps B and C start late, so the pool takes longer: \\(5.5\\) hours from the start.",
        "remediation": "To work back, start from the end and undo each change in reverse order with its inverse: an addition is undone by subtracting, a multiplication by dividing."
      }
    ]
  },
  {
    "itemId": "r5",
    "order": 5,
    "cluster": "C5",
    "clusterName": "Number puzzles",
    "question": "Each letter is one digit and different letters are different digits. No number starts with \\(0\\). Which digit does P stand for? Digits: PQ × Q = RSR",
    "options": [
      {
        "text": "digit \\(1\\)",
        "correct": false,
        "feedback": "Chose digit \\(1\\). Allowed P and R to be the same digit \\((19 × 9 = 171)\\); different letters stand for different digits, so that is not allowed.",
        "misconceptionId": "G7-CRYPTO:r5-A"
      },
      {
        "text": "digit \\(7\\)",
        "correct": false,
        "feedback": "Chose digit \\(7\\). Read PQ as P times Q, so \\(7 × 6 × 6 = 252\\) looked like RSR; PQ is the two-digit number \\(76\\) there, and \\(76 × 6 = 456\\) is not RSR.",
        "misconceptionId": "G7-WRONGOP:r5-B"
      },
      {
        "text": "digit \\(6\\)",
        "correct": false,
        "feedback": "Chose digit \\(6\\). Checked only the last digit: \\(8 × 8\\) ends in \\(4\\), which fits for any P, so \\(68\\) was tried without the whole product; \\(68 × 8 = 544\\) is not RSR.",
        "misconceptionId": "G7-UNITSDIGIT:r5-C"
      },
      {
        "text": "digit \\(5\\)",
        "correct": true,
        "feedback": "Correct. Q multiplied by itself must end in R, and trying each digit for Q against the whole answer leaves only \\(8\\): \\(58 × 8 = 464\\), so P is \\(5\\)."
      }
    ],
    "backward": "Earlier in this chapter a letter puzzle with one solution was solved by listing the few digits that fit.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-CRYPTO:r5-A",
        "description": "Chose digit \\(1\\)",
        "rootCause": "Letter Puzzle Condition Broken (Different Letters, No Leading 0) — Allowed P and R to be the same digit \\((19 × 9 = 171)\\); different letters stand for different digits, so that is not allowed.",
        "remediation": "In a letter puzzle each letter is one digit, different letters are different digits and no number starts with 0. Check every column and every condition."
      },
      {
        "misconceptionId": "G7-WRONGOP:r5-B",
        "description": "Chose digit \\(7\\)",
        "rootCause": "Wrong Operation Substituted — Read PQ as P times Q, so \\(7 × 6 × 6 = 252\\) looked like RSR; PQ is the two-digit number \\(76\\) there, and \\(76 × 6 = 456\\) is not RSR.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G7-UNITSDIGIT:r5-C",
        "description": "Chose digit \\(6\\)",
        "rootCause": "Units Digit Found From the Wrong Digits — Checked only the last digit: \\(8 × 8\\) ends in \\(4\\), which fits for any P, so \\(68\\) was tried without the whole product; \\(68 × 8 = 544\\) is not RSR.",
        "remediation": "Only units digits decide the last digit: multiply (or add) the units digits and keep the units digit of that result."
      }
    ]
  },
  {
    "itemId": "r6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Synthesis: rates and measure joined",
    "question": "A train runs for \\(3\\) hours at one steady speed. The distance in km is the three-digit number BAC. Find the speed. Digits: AB × \\(6\\) = BAC",
    "options": [
      {
        "text": "\\(21\\) km/h",
        "correct": false,
        "feedback": "Chose \\(21\\) km/h. Found the distance \\(126\\) km and divided by \\(6\\), the multiplier in the puzzle; the train runs for \\(3\\) hours, so the speed is \\(126 ÷ 3 = 42\\) km/h.",
        "misconceptionId": "G7-SPEEDDT:r6-A"
      },
      {
        "text": "\\(42\\) km/h",
        "correct": true,
        "feedback": "Correct. Six times the number AB is BAC, and the only digits that work give AB as \\(21\\) and C as \\(6\\), since \\(21 × 6 = 126\\), so the distance is \\(126\\) km. The speed is \\(126 ÷ 3 = 42\\) km/h."
      },
      {
        "text": "\\(72\\) km/h",
        "correct": false,
        "feedback": "Chose \\(72\\) km/h. Read the distance as \\(216\\) km, with the digits in the order A, B, C; the puzzle gives the order B, A, C, which is \\(126\\) km, so the speed is \\(126 ÷ 3 = 42\\) km/h.",
        "misconceptionId": "G7-SPEEDDT:r6-C"
      },
      {
        "text": "\\(14\\) km/h",
        "correct": false,
        "feedback": "Chose \\(14\\) km/h. Divided the distance \\(126\\) km by \\(9\\), the sum of the digits; the train runs for \\(3\\) hours, so the speed is \\(126 ÷ 3 = 42\\) km/h.",
        "misconceptionId": "G7-SPEEDDT:r6-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill used a digit puzzle to find a distance and then the speed.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-SPEEDDT:r6-A",
        "description": "Chose \\(21\\) km/h",
        "rootCause": "Speed, Distance and Time Relation Misused — Found the distance \\(126\\) km and divided by \\(6\\), the multiplier in the puzzle; the train runs for \\(3\\) hours, so the speed is \\(126 ÷ 3 = 42\\) km/h.",
        "remediation": "Distance = speed × time, time = distance ÷ speed. Average speed = total distance ÷ total time, never the mean of the speeds. Towards each other, add the speeds; change minutes to hours first."
      },
      {
        "misconceptionId": "G7-SPEEDDT:r6-C",
        "description": "Chose \\(72\\) km/h",
        "rootCause": "Speed, Distance and Time Relation Misused — Read the distance as \\(216\\) km, with the digits in the order A, B, C; the puzzle gives the order B, A, C, which is \\(126\\) km, so the speed is \\(126 ÷ 3 = 42\\) km/h.",
        "remediation": "Distance = speed × time, time = distance ÷ speed. Average speed = total distance ÷ total time, never the mean of the speeds. Towards each other, add the speeds; change minutes to hours first."
      },
      {
        "misconceptionId": "G7-SPEEDDT:r6-D",
        "description": "Chose \\(14\\) km/h",
        "rootCause": "Speed, Distance and Time Relation Misused — Divided the distance \\(126\\) km by \\(9\\), the sum of the digits; the train runs for \\(3\\) hours, so the speed is \\(126 ÷ 3 = 42\\) km/h.",
        "remediation": "Distance = speed × time, time = distance ÷ speed. Average speed = total distance ÷ total time, never the mean of the speeds. Towards each other, add the speeds; change minutes to hours first."
      }
    ]
  },
  {
    "itemId": "r7",
    "order": 7,
    "cluster": "C2",
    "clusterName": "Work and combined rates",
    "question": "A pipe fills an empty cistern while a leak empties it. Which line is the first mistake, whether or not the lines after it follow from it? Rates: pipe \\(10\\) hours, leak \\(15\\) hours Step 1: the pipe fills \\(\\frac{1}{10}\\) of the cistern in one hour Step 2: the leak empties \\(\\frac{1}{25}\\) of the cistern in one hour Step 3: the cistern gains \\(\\frac{1}{10} − \\frac{1}{25} = \\frac{3}{50}\\) of its size in one hour Step 4: the cistern fills in \\(1 ÷ \\frac{3}{50} = \\frac{50}{3}\\) hours",
    "options": [
      {
        "text": "Step 2: the leak empties \\(\\frac{1}{25}\\) of the cistern in one hour",
        "correct": true,
        "feedback": "Correct. The leak empties a full cistern in \\(15\\) hours, so it empties \\(\\frac{1}{15}\\) each hour; \\(\\frac{1}{25}\\) comes from adding the two times \\((10 + 15 = 25)\\), which is not the leak's time. The cistern gains \\(\\frac{1}{10} − \\frac{1}{15} = \\frac{3}{30} − \\frac{2}{30} = \\frac{1}{30}\\) of its size an hour, so it takes \\(30\\) hours."
      },
      {
        "text": "Step 1: the pipe fills \\(\\frac{1}{10}\\) of the cistern in one hour",
        "correct": false,
        "feedback": "Chose Step 1: the pipe fills \\(\\frac{1}{10}\\) of the cistern in one hour. The pipe fills a full cistern in \\(10\\) hours, so it fills \\(\\frac{1}{10}\\) each hour, and this line is right.",
        "misconceptionId": "G7-TIME:r7-B"
      },
      {
        "text": "Step 4: the cistern fills in \\(1 ÷ \\frac{3}{50} = \\frac{50}{3}\\) hours",
        "correct": false,
        "feedback": "Chose Step 4: the cistern fills in \\(1 ÷ \\frac{3}{50} = \\frac{50}{3}\\) hours. \\(1 ÷ \\frac{3}{50} = \\frac{50}{3}\\) is correct arithmetic for the \\(\\frac{3}{50}\\) of the line before it; the fault lies in an earlier line.",
        "misconceptionId": "G7-ARITH:r7-C"
      },
      {
        "text": "No step is wrong: \\(1 ÷ \\frac{3}{50} = \\frac{50}{3}\\) hours",
        "correct": false,
        "feedback": "Chose No step is wrong: \\(1 ÷ \\frac{3}{50} = \\frac{50}{3}\\) hours. A fault exists: Step 2 gives the leak \\(\\frac{1}{25}\\) of the cistern an hour, but a leak that empties the cistern in \\(15\\) hours empties \\(\\frac{1}{15}\\) an hour, so the cistern gains \\(\\frac{1}{30}\\) an hour and takes \\(30\\) hours.",
        "misconceptionId": "G7-STEP:r7-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill used a drain that takes water out of a cistern.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-TIME:r7-B",
        "description": "Chose Step 1: the pipe fills \\(\\frac{1}{10}\\) of the cistern in one hour",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — The pipe fills a full cistern in \\(10\\) hours, so it fills \\(\\frac{1}{10}\\) each hour, and this line is right.",
        "remediation": "An hour has 60 minutes, not 100; for time zones add or subtract the difference and say which clock the answer uses."
      },
      {
        "misconceptionId": "G7-ARITH:r7-C",
        "description": "Chose Step 4: the cistern fills in \\(1 ÷ \\frac{3}{50} = \\frac{50}{3}\\) hours",
        "rootCause": "Computation Error — \\(1 ÷ \\frac{3}{50} = \\frac{50}{3}\\) is correct arithmetic for the \\(\\frac{3}{50}\\) of the line before it; the fault lies in an earlier line.",
        "remediation": "Check the arithmetic with the inverse operation or a quick estimate."
      },
      {
        "misconceptionId": "G7-STEP:r7-D",
        "description": "Chose No step is wrong: \\(1 ÷ \\frac{3}{50} = \\frac{50}{3}\\) hours",
        "rootCause": "Error Location Misidentified — A fault exists: Step 2 gives the leak \\(\\frac{1}{25}\\) of the cistern an hour, but a leak that empties the cistern in \\(15\\) hours empties \\(\\frac{1}{15}\\) an hour, so the cistern gains \\(\\frac{1}{30}\\) an hour and takes \\(30\\) hours.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      }
    ]
  },
  {
    "itemId": "r8",
    "order": 8,
    "cluster": "C5",
    "clusterName": "Number puzzles",
    "question": "A rangoli code reads \\(1211\\) in base \\(3\\). Written in base \\(5\\), what is the same code?",
    "options": [
      {
        "text": "base-\\(5\\) numeral \\(1211\\)",
        "correct": false,
        "feedback": "Chose base-\\(5\\) numeral \\(1211\\). Copied the digits of the base \\(3\\) numeral; the same digits mean a different number in another base, so the number has to be found first.",
        "misconceptionId": "G7-CRYPTO:r8-A"
      },
      {
        "text": "base-\\(5\\) numeral \\(100\\)",
        "correct": false,
        "feedback": "Chose base-\\(5\\) numeral \\(100\\). Gave the places the worths \\(1\\), \\(3\\), \\(6\\), \\(9\\) (adding \\(3\\) each time), which makes \\(9 + 12 + 3 + 1 = 25\\); each place is \\(3\\) times the one before, so the worths are \\(1\\), \\(3\\), \\(9\\), \\(27\\).",
        "misconceptionId": "G7-FENCEPOST:r8-B"
      },
      {
        "text": "base-\\(5\\) numeral \\(144\\)",
        "correct": true,
        "feedback": "Correct. \\(1211\\) in base \\(3\\) is \\(1 × 27 + 2 × 9 + 1 × 3 + 1 = 49\\), and \\(49 = 1 × 25 + 4 × 5 + 4\\), so the code in base \\(5\\) is \\(144\\)."
      },
      {
        "text": "base-\\(5\\) numeral \\(42\\)",
        "correct": false,
        "feedback": "Chose base-\\(5\\) numeral \\(42\\). Left out the leftmost digit \\(1\\) of the base \\(3\\) numeral, which is worth \\(27\\), so the number came out as \\(22\\) instead of \\(49\\).",
        "misconceptionId": "G7-INCOMPLETE:r8-D"
      }
    ],
    "backward": "Earlier in this chapter a base numeral was turned into an ordinary number and then written in the other base.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-CRYPTO:r8-A",
        "description": "Chose base-\\(5\\) numeral \\(1211\\)",
        "rootCause": "Letter Puzzle Condition Broken (Different Letters, No Leading 0) — Copied the digits of the base \\(3\\) numeral; the same digits mean a different number in another base, so the number has to be found first.",
        "remediation": "In a letter puzzle each letter is one digit, different letters are different digits and no number starts with 0. Check every column and every condition."
      },
      {
        "misconceptionId": "G7-FENCEPOST:r8-B",
        "description": "Chose base-\\(5\\) numeral \\(100\\)",
        "rootCause": "Fence-Post Miscount (Steps and Items) — Gave the places the worths \\(1\\), \\(3\\), \\(6\\), \\(9\\) (adding \\(3\\) each time), which makes \\(9 + 12 + 3 + 1 = 25\\); each place is \\(3\\) times the one before, so the worths are \\(1\\), \\(3\\), \\(9\\), \\(27\\).",
        "remediation": "There is one more item than gaps: count = (last − first) ÷ step + 1. Add 1 once, not at both ends."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:r8-D",
        "description": "Chose base-\\(5\\) numeral \\(42\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Left out the leftmost digit \\(1\\) of the base \\(3\\) numeral, which is worth \\(27\\), so the number came out as \\(22\\) instead of \\(49\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "r9",
    "order": 9,
    "cluster": "C1",
    "clusterName": "Speed, distance and time",
    "question": "A bus climbs a ghat road at \\(6\\) km/h and returns down it at \\(30\\) km/h. What is its average speed for the whole trip?",
    "options": [
      {
        "text": "\\(12\\) km/h",
        "correct": false,
        "feedback": "Chose \\(12\\) km/h. Divided the \\(60\\) km by \\(5\\) hours, the climb time only; the descent takes \\(1\\) hour more, \\(6\\) hours in all, so the speed is \\(60 ÷ 6 = 10\\) km/h.",
        "misconceptionId": "G7-SPEEDDT:r9-A"
      },
      {
        "text": "\\(10\\) km/h",
        "correct": true,
        "feedback": "Correct. The length of the road is not given and does not change the answer, so take it as \\(30\\) km. The climb takes \\(30 ÷ 6 = 5\\) hours and the descent takes \\(30 ÷ 30 = 1\\) hour, so the whole \\(60\\) km takes \\(6\\) hours and the average speed is \\(60 ÷ 6 = 10\\) km/h."
      },
      {
        "text": "\\(6\\) km/h",
        "correct": false,
        "feedback": "Chose \\(6\\) km/h. Took the slower speed because the climb takes most of the time; the descent still adds \\(30\\) km in \\(1\\) hour, so the average is \\(60 ÷ 6 = 10\\) km/h.",
        "misconceptionId": "G7-SPEEDDT:r9-C"
      },
      {
        "text": "\\(24\\) km/h",
        "correct": false,
        "feedback": "Chose \\(24\\) km/h. Took the difference of the speeds, \\(30 − 6\\); the average speed is the whole distance over the whole time, which for a \\(30\\) km road is \\(60 ÷ 6 = 10\\) km/h.",
        "misconceptionId": "G7-SPEEDDT:r9-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the average speed over a road driven both ways at two speeds.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-SPEEDDT:r9-A",
        "description": "Chose \\(12\\) km/h",
        "rootCause": "Speed, Distance and Time Relation Misused — Divided the \\(60\\) km by \\(5\\) hours, the climb time only; the descent takes \\(1\\) hour more, \\(6\\) hours in all, so the speed is \\(60 ÷ 6 = 10\\) km/h.",
        "remediation": "Distance = speed × time, time = distance ÷ speed. Average speed = total distance ÷ total time, never the mean of the speeds. Towards each other, add the speeds; change minutes to hours first."
      },
      {
        "misconceptionId": "G7-SPEEDDT:r9-C",
        "description": "Chose \\(6\\) km/h",
        "rootCause": "Speed, Distance and Time Relation Misused — Took the slower speed because the climb takes most of the time; the descent still adds \\(30\\) km in \\(1\\) hour, so the average is \\(60 ÷ 6 = 10\\) km/h.",
        "remediation": "Distance = speed × time, time = distance ÷ speed. Average speed = total distance ÷ total time, never the mean of the speeds. Towards each other, add the speeds; change minutes to hours first."
      },
      {
        "misconceptionId": "G7-SPEEDDT:r9-D",
        "description": "Chose \\(24\\) km/h",
        "rootCause": "Speed, Distance and Time Relation Misused — Took the difference of the speeds, \\(30 − 6\\); the average speed is the whole distance over the whole time, which for a \\(30\\) km road is \\(60 ÷ 6 = 10\\) km/h.",
        "remediation": "Distance = speed × time, time = distance ÷ speed. Average speed = total distance ÷ total time, never the mean of the speeds. Towards each other, add the speeds; change minutes to hours first."
      }
    ]
  },
  {
    "itemId": "r10",
    "order": 10,
    "cluster": "C4",
    "clusterName": "Area scale factors, dissection and nets",
    "question": "A triangular signboard is painted in four bands by three lines parallel to its base, which cut its height into four equal parts. What is the ratio of the area of the third band from the top to the area of the bottom band?",
    "options": [
      {
        "text": "\\(3\\) to \\(4\\)",
        "correct": false,
        "feedback": "Chose \\(3\\) to \\(4\\). Compared the lengths of the lines that end the third and the bottom band; areas change by the square, so the triangles are \\(9\\) and \\(16\\) and the bands are \\(9 − 4 = 5\\) and \\(16 − 9 = 7\\).",
        "misconceptionId": "G7-COMPARE:r10-A"
      },
      {
        "text": "\\(7\\) to \\(5\\)",
        "correct": false,
        "feedback": "Chose \\(7\\) to \\(5\\). Wrote the ratio the wrong way round; the third band is \\(5\\) and the bottom band is \\(7\\), so the ratio of the third to the bottom is \\(5\\) to \\(7\\).",
        "misconceptionId": "G7-SWAP:r10-B"
      },
      {
        "text": "\\(5\\) to \\(7\\)",
        "correct": true,
        "feedback": "Correct. The triangles above the lines and the whole triangle have lengths in the ratio \\(1\\), \\(2\\), \\(3\\), \\(4\\), so their areas are in the ratio \\(1\\), \\(4\\), \\(9\\), \\(16\\). The third band is \\(9 − 4 = 5\\) and the bottom band is \\(16 − 9 = 7\\), so the ratio is \\(5\\) to \\(7\\)."
      },
      {
        "text": "\\(9\\) to \\(16\\)",
        "correct": false,
        "feedback": "Chose \\(9\\) to \\(16\\). Compared the whole triangles above the third line and above the bottom line, not the bands; the bands are \\(9 − 4 = 5\\) and \\(16 − 9 = 7\\).",
        "misconceptionId": "G7-COMPARE:r10-D"
      }
    ],
    "backward": "Earlier in this chapter the parts of a triangle cut by parallel lines were found by taking the areas of nested similar triangles away from each other.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-COMPARE:r10-A",
        "description": "Chose \\(3\\) to \\(4\\)",
        "rootCause": "Values Not Actually Compared — Compared the lengths of the lines that end the third and the bottom band; areas change by the square, so the triangles are \\(9\\) and \\(16\\) and the bands are \\(9 − 4 = 5\\) and \\(16 − 9 = 7\\).",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
      },
      {
        "misconceptionId": "G7-SWAP:r10-B",
        "description": "Chose \\(7\\) to \\(5\\)",
        "rootCause": "Values Swapped (Order Confused) — Wrote the ratio the wrong way round; the third band is \\(5\\) and the bottom band is \\(7\\), so the ratio of the third to the bottom is \\(5\\) to \\(7\\).",
        "remediation": "Label each value before using it, and check it goes in the right place in the formula or answer."
      },
      {
        "misconceptionId": "G7-COMPARE:r10-D",
        "description": "Chose \\(9\\) to \\(16\\)",
        "rootCause": "Values Not Actually Compared — Compared the whole triangles above the third line and above the bottom line, not the bands; the bands are \\(9 − 4 = 5\\) and \\(16 − 9 = 7\\).",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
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
  title: "Rates, Measure and Puzzles — Speed & Strategy",
  subtitle: "Grade 7 · Level 4 · Speed & Strategy · Olympiad Simulation",
  description: "A 40-minute timed diagnostic mixing Speed, Core, Hard and Trap items across every rates, measure and puzzles cluster.",
  clusterNames: CLUSTER_NAMES,
  gateReviewHTML: "<p><strong>Warm-up done.</strong> The first 16 diagnostic questions are timed: you have 40 minutes for them. Some are quick; others take two or three steps, so plan your time. Some look routine but hide a common pitfall: read each question carefully before you answer. The last 4 diagnostic questions are challenge questions and are not timed. The re-check questions after the diagnostic are not timed either. If a question is eating your time, make your best choice and move on.</p><p>Each question carries a tier letter, which records how we built the question rather than telling you anything you need in order to answer it. In this chapter speed is the distance gone in one unit of time, and average speed is the whole distance divided by the whole time. A rate is an amount done in one unit of time, and the whole job counts as 1. The radius of a circle is from its centre to its edge, and the diameter is across the circle through the centre. A sector is the slice of a circle between two radii, and a ring is the area between two circles with the same centre. Similar shapes have the same shape and different sizes. The units digit of a number is its last digit, and a remainder is what is left after dividing as far as whole numbers go. Every answer carries its unit, and where a question says to use a value of π you use it. A statement is always true when it holds in every case, and a counterexample is one case that shows a statement is not always true. Information is shown in lines. A Legs line gives the stages of a journey, such as Legs: 60 km at 40 km/h. A Rates line gives each worker or tap and the time it takes alone, such as Rates: Asha 6 days, Binu 12 days. A Table line shows rows, each its name, a dash and its cells, separated by semicolons, and a blank ☐ stands for one missing value. A List line shows a short list of numbers or objects. A Digits line is a puzzle in which each capital letter stands for one digit, different letters for different digits, and a leading letter is never 0. Two letters together, such as AB, are a two-digit number, not A times B. A base-5 numeral uses only the digits 0 to 4, and an ordinary number added to it is a base-10 number. In terms of π means the answer keeps the symbol π, as in 36π cm². An area written 5 × 5 = 25π means 5 × 5 × π, with π kept as a symbol. A Clues line gives numbered clues, and Step lines show a working one line at a time. Where a question shows a picture, a value that the question asks for is not printed on it, and the picture is drawn to scale. Where a rule is needed, the question gives it. Multiplication between numbers is written × and division ÷.</p><p>You will meet all six topics, mixed together. The clock starts when you continue, and it stops after question 16.</p>",
  timedSeconds: 2400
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
