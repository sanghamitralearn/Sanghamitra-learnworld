// Lines and Angles — Grade 6, Level 1 (Core Fluency).
// Warm-up, diagnostic and spaced recheck items, converted from
// ch09-lines-angles-level-1.json (v4 text bank) by seed/tools/convertG6Json.js.
// Run with: node seed/mathSeedG6Ch9LinesAnglesL1.js
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const MathChapter = require('../model/MathChapter');
const MathQuestion = require('../model/MathQuestion');

const GRADE = "grade-6";
const GRADE_LABEL = "Grade 6";
const CHAPTER_SLUG = "ch-9-lines-angles";
const CHAPTER_NAME = "Lines and Angles";
const LEVEL = 1;

const CLUSTER_NAMES = {
  "C1": "Points, lines and the language of angles",
  "C2": "Measuring and classifying angles",
  "C3": "Angles at a point, on a line, in a triangle and in a quadrilateral",
  "C4": "Intersecting, perpendicular and parallel lines",
  "C5": "Constructions and drawing",
  "C6": "Synthesis"
};

const warmupItems = [
  {
    "itemId": "w1",
    "order": 1,
    "cluster": "C1",
    "clusterName": "Points, lines and the language of angles",
    "question": "How many end points does the line segment AB have?",
    "options": [
      {
        "text": "One end point",
        "correct": false,
        "feedback": "Chose One end point. Treated AB as a ray, which starts at one point and goes on forever; AB stops at both of its ends.",
        "misconceptionId": "G6-RAYLINE:w1-A"
      },
      {
        "text": "No end points",
        "correct": false,
        "feedback": "Chose No end points. Treated AB as a line, which goes on forever both ways; AB stops at each end.",
        "misconceptionId": "G6-RAYLINE:w1-B"
      },
      {
        "text": "Two end points",
        "correct": true,
        "feedback": "Correct. A segment stops at both of its ends, so AB has two end points."
      },
      {
        "text": "Many end points",
        "correct": false,
        "feedback": "Chose Many end points. Counted every point along AB as an end point, though only its two ends stop it.",
        "misconceptionId": "G6-RAYLINE:w1-D"
      }
    ],
    "retryHint": "Say where AB starts and where it stops, then count those places.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-RAYLINE:w1-A",
        "description": "Chose One end point",
        "rootCause": "Ray, Line and Segment Confused (End Points of a Shape) — Treated AB as a ray, which starts at one point and goes on forever; AB stops at both of its ends.",
        "remediation": "A segment stops at both end points, a ray starts at one point and goes on forever one way, a line goes on forever both ways. A closed curve has no ends."
      },
      {
        "misconceptionId": "G6-RAYLINE:w1-B",
        "description": "Chose No end points",
        "rootCause": "Ray, Line and Segment Confused (End Points of a Shape) — Treated AB as a line, which goes on forever both ways; AB stops at each end.",
        "remediation": "A segment stops at both end points, a ray starts at one point and goes on forever one way, a line goes on forever both ways. A closed curve has no ends."
      },
      {
        "misconceptionId": "G6-RAYLINE:w1-D",
        "description": "Chose Many end points",
        "rootCause": "Ray, Line and Segment Confused (End Points of a Shape) — Counted every point along AB as an end point, though only its two ends stop it.",
        "remediation": "A segment stops at both end points, a ray starts at one point and goes on forever one way, a line goes on forever both ways. A closed curve has no ends."
      }
    ]
  },
  {
    "itemId": "w2",
    "order": 2,
    "cluster": "C2",
    "clusterName": "Measuring and classifying angles",
    "question": "Which turn is \\(180\\)°?",
    "options": [
      {
        "text": "A quarter turn",
        "correct": false,
        "feedback": "Chose A quarter turn. Took a quarter of \\(360\\)° as the turn: \\(360\\)° ÷ \\(4 = 90\\)°, but \\(180\\)° is two quarter turns.",
        "misconceptionId": "G6-TURNS:w2-A"
      },
      {
        "text": "A half turn",
        "correct": true,
        "feedback": "Correct. A complete turn is \\(360\\)°, so a half turn is \\(360\\)° ÷ \\(2 = 180\\)°."
      },
      {
        "text": "A three-quarter turn",
        "correct": false,
        "feedback": "Chose A three-quarter turn. Took three quarters of \\(360\\)° as the turn: \\(3 × 90\\)° = \\(270\\)°, but \\(180\\)° is only two quarter turns.",
        "misconceptionId": "G6-TURNS:w2-C"
      },
      {
        "text": "A complete turn",
        "correct": false,
        "feedback": "Chose A complete turn. Took the whole \\(360\\)° as the turn, but \\(180\\)° is half of it: \\(360\\)° ÷ \\(2 = 180\\)°.",
        "misconceptionId": "G6-BISECT:w2-D"
      }
    ],
    "retryHint": "A complete turn is \\(360\\)°; \\(180\\)° is half of that.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-TURNS:w2-A",
        "description": "Chose A quarter turn",
        "rootCause": "Turn Given the Wrong Number of Degrees (Angle of a Turn) — Took a quarter of \\(360\\)° as the turn: \\(360\\)° ÷ \\(4 = 90\\)°, but \\(180\\)° is two quarter turns.",
        "remediation": "A full turn is 360°, a half turn 180°, a quarter turn 90°, a three-quarter turn 270°. A minute hand turns 6° a minute, an hour hand 30° an hour, clockwise."
      },
      {
        "misconceptionId": "G6-TURNS:w2-C",
        "description": "Chose A three-quarter turn",
        "rootCause": "Turn Given the Wrong Number of Degrees (Angle of a Turn) — Took three quarters of \\(360\\)° as the turn: \\(3 × 90\\)° = \\(270\\)°, but \\(180\\)° is only two quarter turns.",
        "remediation": "A full turn is 360°, a half turn 180°, a quarter turn 90°, a three-quarter turn 270°. A minute hand turns 6° a minute, an hour hand 30° an hour, clockwise."
      },
      {
        "misconceptionId": "G6-BISECT:w2-D",
        "description": "Chose A complete turn",
        "rootCause": "Bisected Angle Halved or Doubled Wrongly (Angle Bisector) — Took the whole \\(360\\)° as the turn, but \\(180\\)° is half of it: \\(360\\)° ÷ \\(2 = 180\\)°.",
        "remediation": "A bisector splits an angle into two equal halves: half = whole ÷ 2, and whole = half × 2. Check which one the question gives and which it asks for."
      }
    ]
  },
  {
    "itemId": "w3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Measuring and classifying angles",
    "question": "How many quarter turns make a complete turn?",
    "options": [
      {
        "text": "\\(4\\) quarter turns",
        "correct": true,
        "feedback": "Correct. A quarter turn is \\(90\\)° and \\(360\\)° ÷ \\(90\\)° = \\(4\\), so \\(4\\) quarter turns fill a complete turn."
      },
      {
        "text": "\\(3\\) quarter turns",
        "correct": false,
        "feedback": "Chose \\(3\\) quarter turns. Stopped at three quarters, which is only \\(3 × 90\\)° = \\(270\\)°, short of the complete turn.",
        "misconceptionId": "G6-TURNS:w3-B"
      },
      {
        "text": "\\(2\\) quarter turns",
        "correct": false,
        "feedback": "Chose \\(2\\) quarter turns. Divided the complete turn by a half turn, so counted halves instead of quarters: \\(360\\)° ÷ \\(180\\)° = \\(2\\).",
        "misconceptionId": "G6-BISECT:w3-C"
      },
      {
        "text": "\\(8\\) quarter turns",
        "correct": false,
        "feedback": "Chose \\(8\\) quarter turns. Took a quarter turn as \\(45\\)° and divided: \\(360\\)° ÷ \\(45\\)° = \\(8\\).",
        "misconceptionId": "G6-TURNS:w3-D"
      }
    ],
    "retryHint": "Count the quarter turns one after another until the hand is back where it started.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-TURNS:w3-B",
        "description": "Chose \\(3\\) quarter turns",
        "rootCause": "Turn Given the Wrong Number of Degrees (Angle of a Turn) — Stopped at three quarters, which is only \\(3 × 90\\)° = \\(270\\)°, short of the complete turn.",
        "remediation": "A full turn is 360°, a half turn 180°, a quarter turn 90°, a three-quarter turn 270°. A minute hand turns 6° a minute, an hour hand 30° an hour, clockwise."
      },
      {
        "misconceptionId": "G6-BISECT:w3-C",
        "description": "Chose \\(2\\) quarter turns",
        "rootCause": "Bisected Angle Halved or Doubled Wrongly (Angle Bisector) — Divided the complete turn by a half turn, so counted halves instead of quarters: \\(360\\)° ÷ \\(180\\)° = \\(2\\).",
        "remediation": "A bisector splits an angle into two equal halves: half = whole ÷ 2, and whole = half × 2. Check which one the question gives and which it asks for."
      },
      {
        "misconceptionId": "G6-TURNS:w3-D",
        "description": "Chose \\(8\\) quarter turns",
        "rootCause": "Turn Given the Wrong Number of Degrees (Angle of a Turn) — Took a quarter turn as \\(45\\)° and divided: \\(360\\)° ÷ \\(45\\)° = \\(8\\).",
        "remediation": "A full turn is 360°, a half turn 180°, a quarter turn 90°, a three-quarter turn 270°. A minute hand turns 6° a minute, an hour hand 30° an hour, clockwise."
      }
    ]
  },
  {
    "itemId": "w4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Constructions and drawing",
    "question": "Which part of a compass stays fixed at a circle's centre?",
    "options": [
      {
        "text": "Neither leg",
        "correct": false,
        "feedback": "Chose Neither leg. Let both legs move, but the circle needs one fixed centre.",
        "misconceptionId": "G6-CONSTRUCT:w4-A"
      },
      {
        "text": "The pencil leg",
        "correct": false,
        "feedback": "Chose The pencil leg. Took the moving leg as the fixed one, but the pencil leg is the one that makes the arc.",
        "misconceptionId": "G6-CONSTRUCT:w4-B"
      },
      {
        "text": "Both legs",
        "correct": false,
        "feedback": "Chose Both legs. Kept both legs still, but then no arc could be made at all.",
        "misconceptionId": "G6-CONSTRUCT:w4-C"
      },
      {
        "text": "The pointed leg",
        "correct": true,
        "feedback": "Correct. The pointed leg stays on the centre while the pencil leg moves round it."
      }
    ],
    "retryHint": "Ask which end must not slip while the other end goes round.",
    "backward": "New in this chapter; no Stage 6 source covers compass constructions.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-CONSTRUCT:w4-A",
        "description": "Chose Neither leg",
        "rootCause": "Construction Step Misused (Compass Arcs on an Angle) — Let both legs move, but the circle needs one fixed centre.",
        "remediation": "The compass point stays on the centre and the setting is the distance to the pencil. Equal arcs from both ends of a segment give 60°; wider equal arcs from two marks give a perpendicular or a bisector."
      },
      {
        "misconceptionId": "G6-CONSTRUCT:w4-B",
        "description": "Chose The pencil leg",
        "rootCause": "Construction Step Misused (Compass Arcs on an Angle) — Took the moving leg as the fixed one, but the pencil leg is the one that makes the arc.",
        "remediation": "The compass point stays on the centre and the setting is the distance to the pencil. Equal arcs from both ends of a segment give 60°; wider equal arcs from two marks give a perpendicular or a bisector."
      },
      {
        "misconceptionId": "G6-CONSTRUCT:w4-C",
        "description": "Chose Both legs",
        "rootCause": "Construction Step Misused (Compass Arcs on an Angle) — Kept both legs still, but then no arc could be made at all.",
        "remediation": "The compass point stays on the centre and the setting is the distance to the pencil. Equal arcs from both ends of a segment give 60°; wider equal arcs from two marks give a perpendicular or a bisector."
      }
    ]
  },
  {
    "itemId": "w5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Angles at a point, on a line, in a triangle and in a quadrilateral",
    "question": "Work out \\(360\\)° − \\(150\\)° − \\(68\\)°.",
    "options": [
      {
        "text": "\\(218\\)°",
        "correct": false,
        "feedback": "Chose \\(218\\)°. Added the two subtracted angles, \\(150\\)° + \\(68\\)° = \\(218\\)°, instead of taking each away from \\(360\\)°.",
        "misconceptionId": "G6-WRONGOP:w5-A"
      },
      {
        "text": "\\(142\\)°",
        "correct": true,
        "feedback": "Correct. Take away one angle at a time: \\(360\\)° − \\(150\\)° = \\(210\\)°, then \\(210\\)° − \\(68\\)° = \\(142\\)°."
      },
      {
        "text": "\\(278\\)°",
        "correct": false,
        "feedback": "Chose \\(278\\)°. Subtracted \\(150\\)° but then added \\(68\\)°, so \\(360\\)° − \\(150\\)° + \\(68\\)° = \\(278\\)°, not \\(360\\)° − \\(150\\)° − \\(68\\)°.",
        "misconceptionId": "G6-OTHER:w5-C"
      },
      {
        "text": "\\(210\\)°",
        "correct": false,
        "feedback": "Chose \\(210\\)°. Subtracted only \\(150\\)° from \\(360\\)°, so \\(360\\)° − \\(150\\)° = \\(210\\)°, and stopped before taking away \\(68\\)°.",
        "misconceptionId": "G6-INCOMPLETE:w5-D"
      }
    ],
    "retryHint": "Subtract the first angle from \\(360\\)°, then subtract the second from what is left.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-WRONGOP:w5-A",
        "description": "Chose \\(218\\)°",
        "rootCause": "Wrong Operation Substituted — Added the two subtracted angles, \\(150\\)° + \\(68\\)° = \\(218\\)°, instead of taking each away from \\(360\\)°.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G6-OTHER:w5-C",
        "description": "Chose \\(278\\)°",
        "rootCause": "Not Yet Grouped (Grade 6) — Subtracted \\(150\\)° but then added \\(68\\)°, so \\(360\\)° − \\(150\\)° + \\(68\\)° = \\(278\\)°, not \\(360\\)° − \\(150\\)° − \\(68\\)°.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:w5-D",
        "description": "Chose \\(210\\)°",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Subtracted only \\(150\\)° from \\(360\\)°, so \\(360\\)° − \\(150\\)° = \\(210\\)°, and stopped before taking away \\(68\\)°.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "w6",
    "order": 6,
    "cluster": "C3",
    "clusterName": "Angles at a point, on a line, in a triangle and in a quadrilateral",
    "question": "Find \\(180 − 63\\).",
    "options": [
      {
        "text": "\\(243\\)",
        "correct": false,
        "feedback": "Chose \\(243\\). Added \\(63\\) to \\(180\\) instead of subtracting: \\(180 + 63 = 243\\).",
        "misconceptionId": "G6-OPSWAP:w6-A"
      },
      {
        "text": "\\(123\\)",
        "correct": false,
        "feedback": "Chose \\(123\\). Subtracted digit by digit, taking the smaller digit from the larger in each place: \\(1 − 0 = 1\\), \\(8 − 6 = 2\\), \\(3 − 0 = 3\\), which reads \\(123\\).",
        "misconceptionId": "G6-COMPARE:w6-B"
      },
      {
        "text": "\\(117\\)",
        "correct": true,
        "feedback": "Correct. Take \\(63\\) from \\(180\\): \\(180 − 63 = 117\\)."
      },
      {
        "text": "\\(297\\)",
        "correct": false,
        "feedback": "Chose \\(297\\). Subtracted from \\(360\\) instead of \\(180\\): \\(360 − 63 = 297\\).",
        "misconceptionId": "G6-WRONGOP:w6-D"
      }
    ],
    "retryHint": "Split \\(180\\) into \\(100\\) and \\(80\\), and take \\(63\\) from the \\(100\\) first.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-OPSWAP:w6-A",
        "description": "Chose \\(243\\)",
        "rootCause": "Wrong Operation Substituted — Added \\(63\\) to \\(180\\) instead of subtracting: \\(180 + 63 = 243\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G6-COMPARE:w6-B",
        "description": "Chose \\(123\\)",
        "rootCause": "Values Not Actually Compared — Subtracted digit by digit, taking the smaller digit from the larger in each place: \\(1 − 0 = 1\\), \\(8 − 6 = 2\\), \\(3 − 0 = 3\\), which reads \\(123\\).",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
      },
      {
        "misconceptionId": "G6-WRONGOP:w6-D",
        "description": "Chose \\(297\\)",
        "rootCause": "Wrong Operation Substituted — Subtracted from \\(360\\) instead of \\(180\\): \\(360 − 63 = 297\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "w7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Points, lines and the language of angles",
    "question": "A segment runs from \\(3\\) cm to \\(9\\) cm. Its length?",
    "options": [
      {
        "text": "\\(12\\) cm",
        "correct": false,
        "feedback": "Chose \\(12\\) cm. Added the two marks, \\(3 + 9 = 12\\), instead of finding the gap between them.",
        "misconceptionId": "G6-WRONGOP:w7-A"
      },
      {
        "text": "\\(9\\) cm",
        "correct": false,
        "feedback": "Chose \\(9\\) cm. Read off the end mark and ignored where the segment starts.",
        "misconceptionId": "G6-RAYLINE:w7-B"
      },
      {
        "text": "\\(7\\) cm",
        "correct": false,
        "feedback": "Chose \\(7\\) cm. Counted the marks from \\(3\\) to \\(9\\) including both ends, \\(9 − 3 + 1 = 7\\), but the length is the gap.",
        "misconceptionId": "G6-COUNT:w7-C"
      },
      {
        "text": "\\(6\\) cm",
        "correct": true,
        "feedback": "Correct. The length is the gap between the marks: \\(9 − 3 = 6\\) cm."
      }
    ],
    "retryHint": "Find how far the end mark is from the start mark.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-WRONGOP:w7-A",
        "description": "Chose \\(12\\) cm",
        "rootCause": "Wrong Operation Substituted — Added the two marks, \\(3 + 9 = 12\\), instead of finding the gap between them.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G6-RAYLINE:w7-B",
        "description": "Chose \\(9\\) cm",
        "rootCause": "Ray, Line and Segment Confused (End Points of a Shape) — Read off the end mark and ignored where the segment starts.",
        "remediation": "A segment stops at both end points, a ray starts at one point and goes on forever one way, a line goes on forever both ways. A closed curve has no ends."
      },
      {
        "misconceptionId": "G6-COUNT:w7-C",
        "description": "Chose \\(7\\) cm",
        "rootCause": "Counting Off-By-One — Counted the marks from \\(3\\) to \\(9\\) including both ends, \\(9 − 3 + 1 = 7\\), but the length is the gap.",
        "remediation": "Count with a small case first and decide whether the end points are included."
      }
    ]
  },
  {
    "itemId": "w8",
    "order": 8,
    "cluster": "C3",
    "clusterName": "Angles at a point, on a line, in a triangle and in a quadrilateral",
    "question": "A right angle splits: \\(x + 36\\)° = \\(90\\)°. Find \\(x\\).",
    "options": [
      {
        "text": "\\(54\\)°",
        "correct": true,
        "feedback": "Correct. \\(x = 90\\)° − \\(36\\)° = \\(54\\)°."
      },
      {
        "text": "\\(126\\)°",
        "correct": false,
        "feedback": "Chose \\(126\\)°. Added the two numbers: \\(90\\)° + \\(36\\)° = \\(126\\)°, instead of taking \\(36\\)° away from \\(90\\)°.",
        "misconceptionId": "G6-WRONGOP:w8-B"
      },
      {
        "text": "\\(144\\)°",
        "correct": false,
        "feedback": "Chose \\(144\\)°. Subtracted \\(36\\)° from \\(180\\)° instead of \\(90\\)°: \\(180\\)° − \\(36\\)° = \\(144\\)°.",
        "misconceptionId": "G6-WRONGOP:w8-C"
      },
      {
        "text": "\\(36\\)°",
        "correct": false,
        "feedback": "Chose \\(36\\)°. Repeated the given angle, but \\(x = 36\\)° would make \\(x + 36\\)° = \\(72\\)°, not \\(90\\)°.",
        "misconceptionId": "G6-OPPOSITE:w8-D"
      }
    ],
    "retryHint": "Ask what must be added to \\(36\\)° to reach the right angle, then subtract.",
    "backward": "From Chapter 7, solving \\(x + 36\\)° = \\(90\\)° for a letter; new in this chapter; no Stage 6 source covers splitting a right angle.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-WRONGOP:w8-B",
        "description": "Chose \\(126\\)°",
        "rootCause": "Wrong Operation Substituted — Added the two numbers: \\(90\\)° + \\(36\\)° = \\(126\\)°, instead of taking \\(36\\)° away from \\(90\\)°.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G6-WRONGOP:w8-C",
        "description": "Chose \\(144\\)°",
        "rootCause": "Wrong Operation Substituted — Subtracted \\(36\\)° from \\(180\\)° instead of \\(90\\)°: \\(180\\)° − \\(36\\)° = \\(144\\)°.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G6-OPPOSITE:w8-D",
        "description": "Chose \\(36\\)°",
        "rootCause": "Opposite and Neighbouring Angles Confused (Crossing Lines) — Repeated the given angle, but \\(x = 36\\)° would make \\(x + 36\\)° = \\(72\\)°, not \\(90\\)°.",
        "remediation": "Where two lines cross, opposite angles are equal and neighbouring angles (sharing an arm on a straight line) add to 180°."
      }
    ]
  }
];

const diagnosticItems = [
  {
    "itemId": "d1",
    "order": 1,
    "cluster": "C1",
    "clusterName": "Points, lines and the language of angles",
    "question": "Which of these goes on forever in one direction only?",
    "options": [
      {
        "text": "A line segment",
        "correct": false,
        "feedback": "Chose A line segment. Took a segment for a ray, but a segment stops at both of its ends.",
        "misconceptionId": "G6-RAYLINE:d1-A"
      },
      {
        "text": "A ray",
        "correct": true,
        "feedback": "Correct. A ray starts at one point and goes on forever in one direction only."
      },
      {
        "text": "A point",
        "correct": false,
        "feedback": "Chose A point. Took a point for a ray, but a point has no length, so nothing goes on from it.",
        "misconceptionId": "G6-RAYLINE:d1-C"
      },
      {
        "text": "A line",
        "correct": false,
        "feedback": "Chose A line. Took a line for a ray, but a line goes on forever both ways, not one.",
        "misconceptionId": "G6-RAYLINE:d1-D"
      }
    ],
    "backward": "New in this chapter; no Stage 6 source covers the ray.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-RAYLINE:d1-A",
        "description": "Chose A line segment",
        "rootCause": "Ray, Line and Segment Confused (End Points of a Shape) — Took a segment for a ray, but a segment stops at both of its ends.",
        "remediation": "A segment stops at both end points, a ray starts at one point and goes on forever one way, a line goes on forever both ways. A closed curve has no ends."
      },
      {
        "misconceptionId": "G6-RAYLINE:d1-C",
        "description": "Chose A point",
        "rootCause": "Ray, Line and Segment Confused (End Points of a Shape) — Took a point for a ray, but a point has no length, so nothing goes on from it.",
        "remediation": "A segment stops at both end points, a ray starts at one point and goes on forever one way, a line goes on forever both ways. A closed curve has no ends."
      },
      {
        "misconceptionId": "G6-RAYLINE:d1-D",
        "description": "Chose A line",
        "rootCause": "Ray, Line and Segment Confused (End Points of a Shape) — Took a line for a ray, but a line goes on forever both ways, not one.",
        "remediation": "A segment stops at both end points, a ray starts at one point and goes on forever one way, a line goes on forever both ways. A closed curve has no ends."
      }
    ]
  },
  {
    "itemId": "d2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Intersecting, perpendicular and parallel lines",
    "question": "The figure shows lines AB and CD crossing at O. Find ∠BOD.<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 275.707 241.659\" width=\"275.707\" height=\"241.659\" role=\"img\" aria-label=\"2 straight lines through the point O, so 4 rays in all, named OA, OC, OB, OD; marked: 34° between the first and second rays. The figure is not drawn to scale.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>2 straight lines through the point O, so 4 rays in all, named OA, OC, OB, OD; marked: 34° between the first and second rays. The figure is not drawn to scale.</title>\n<line class=\"ray\" x1=\"137.854\" y1=\"120.83\" x2=\"215.707\" y2=\"99.969\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"137.854\" y1=\"120.83\" x2=\"190.732\" y2=\"60\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"137.854\" y1=\"120.83\" x2=\"60\" y2=\"141.69\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"137.854\" y1=\"120.83\" x2=\"84.975\" y2=\"181.659\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<text class=\"point-name\" x=\"228.264\" y=\"96.604\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"17\" font-weight=\"bold\" fill=\"#1f2937\">A</text>\n<text class=\"point-name\" x=\"199.261\" y=\"50.189\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"17\" font-weight=\"bold\" fill=\"#1f2937\">C</text>\n<text class=\"point-name\" x=\"47.443\" y=\"145.055\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"17\" font-weight=\"bold\" fill=\"#1f2937\">B</text>\n<text class=\"point-name\" x=\"76.446\" y=\"191.47\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"17\" font-weight=\"bold\" fill=\"#1f2937\">D</text>\n<text class=\"point-name\" x=\"143.64\" y=\"130.09\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"17\" font-weight=\"bold\" fill=\"#1f2937\">O</text>\n<path class=\"angle-arc\" d=\"M 164.223 113.764 A 27.3 27.3 0 0 0 155.764 100.226\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2\"/>\n<text class=\"angle-label\" x=\"178.691\" y=\"95.312\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">34°</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(146\\)°",
        "correct": false,
        "feedback": "Chose \\(146\\)°. Subtracted from a straight line: \\(180\\)° − \\(34\\)° = \\(146\\)°, treating opposite angles as summing to \\(180\\)°.",
        "misconceptionId": "G6-OPPOSITE:d2-A"
      },
      {
        "text": "\\(68\\)°",
        "correct": false,
        "feedback": "Chose \\(68\\)°. Added ∠AOC to the equal angle opposite it: \\(34\\)° + \\(34\\)° = \\(68\\)°, which is the two angles together, not ∠BOD on its own.",
        "misconceptionId": "G6-OPPOSITE:d2-B"
      },
      {
        "text": "\\(56\\)°",
        "correct": false,
        "feedback": "Chose \\(56\\)°. Subtracted from a right angle: \\(90\\)° − \\(34\\)° = \\(56\\)°, but crossing lines need not be perpendicular.",
        "misconceptionId": "G6-RIGHTASSUME:d2-C"
      },
      {
        "text": "\\(34\\)°",
        "correct": true,
        "feedback": "Correct. ∠BOD is opposite ∠AOC, and opposite angles are equal, so ∠BOD = \\(34\\)°."
      }
    ],
    "backward": "New in this chapter; no Stage 6 source covers opposite angles.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-OPPOSITE:d2-A",
        "description": "Chose \\(146\\)°",
        "rootCause": "Opposite and Neighbouring Angles Confused (Crossing Lines) — Subtracted from a straight line: \\(180\\)° − \\(34\\)° = \\(146\\)°, treating opposite angles as summing to \\(180\\)°.",
        "remediation": "Where two lines cross, opposite angles are equal and neighbouring angles (sharing an arm on a straight line) add to 180°."
      },
      {
        "misconceptionId": "G6-OPPOSITE:d2-B",
        "description": "Chose \\(68\\)°",
        "rootCause": "Opposite and Neighbouring Angles Confused (Crossing Lines) — Added ∠AOC to the equal angle opposite it: \\(34\\)° + \\(34\\)° = \\(68\\)°, which is the two angles together, not ∠BOD on its own.",
        "remediation": "Where two lines cross, opposite angles are equal and neighbouring angles (sharing an arm on a straight line) add to 180°."
      },
      {
        "misconceptionId": "G6-RIGHTASSUME:d2-C",
        "description": "Chose \\(56\\)°",
        "rootCause": "Right Angle Taken Where None Is Given (Angle Total) — Subtracted from a right angle: \\(90\\)° − \\(34\\)° = \\(56\\)°, but crossing lines need not be perpendicular.",
        "remediation": "Use a right angle only when the figure marks it or the words say perpendicular. A straight line is 180°, two right angles, not one."
      }
    ]
  },
  {
    "itemId": "d3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Measuring and classifying angles",
    "question": "Which of these angles is obtuse?",
    "options": [
      {
        "text": "\\(35\\)°",
        "correct": false,
        "feedback": "Chose \\(35\\)°. Picked an acute angle, which is under a right angle: \\(35\\)° is an acute angle and \\(90\\)° − \\(35\\)° = \\(55\\)° short of \\(90\\)°.",
        "misconceptionId": "G6-RIGHTASSUME:d3-A"
      },
      {
        "text": "\\(90\\)°",
        "correct": false,
        "feedback": "Chose \\(90\\)°. Took the right angle for an obtuse one: \\(90\\)° is a right angle, and obtuse angles are bigger than that.",
        "misconceptionId": "G6-RIGHTASSUME:d3-B"
      },
      {
        "text": "\\(125\\)°",
        "correct": true,
        "feedback": "Correct. \\(125\\)° is more than \\(90\\)° and less than \\(180\\)°, so it is obtuse."
      },
      {
        "text": "\\(180\\)°",
        "correct": false,
        "feedback": "Chose \\(180\\)°. Took the straight angle for an obtuse one: \\(180\\)° is a straight angle, and obtuse angles are smaller than that.",
        "misconceptionId": "G6-ANGLETYPE:d3-D"
      }
    ],
    "backward": "6Gs5 from earlier years covers recognising acute and obtuse angles.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-RIGHTASSUME:d3-A",
        "description": "Chose \\(35\\)°",
        "rootCause": "Right Angle Taken Where None Is Given (Angle Total) — Picked an acute angle, which is under a right angle: \\(35\\)° is an acute angle and \\(90\\)° − \\(35\\)° = \\(55\\)° short of \\(90\\)°.",
        "remediation": "Use a right angle only when the figure marks it or the words say perpendicular. A straight line is 180°, two right angles, not one."
      },
      {
        "misconceptionId": "G6-RIGHTASSUME:d3-B",
        "description": "Chose \\(90\\)°",
        "rootCause": "Right Angle Taken Where None Is Given (Angle Total) — Took the right angle for an obtuse one: \\(90\\)° is a right angle, and obtuse angles are bigger than that.",
        "remediation": "Use a right angle only when the figure marks it or the words say perpendicular. A straight line is 180°, two right angles, not one."
      },
      {
        "misconceptionId": "G6-ANGLETYPE:d3-D",
        "description": "Chose \\(180\\)°",
        "rootCause": "Angle Type Misjudged (Acute, Obtuse, Reflex) — Took the straight angle for an obtuse one: \\(180\\)° is a straight angle, and obtuse angles are smaller than that.",
        "remediation": "Acute is under 90°, right is 90°, obtuse is between 90° and 180°, straight is 180°, reflex is between 180° and 360°, complete is 360°."
      }
    ]
  },
  {
    "itemId": "d4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Constructions and drawing",
    "question": "Which instrument makes a circle of radius \\(5\\) cm?",
    "options": [
      {
        "text": "Compass",
        "correct": true,
        "feedback": "Correct. A compass is opened to \\(5\\) cm between its point and its pencil and swings round the centre, so it makes a circle of radius \\(5\\) cm."
      },
      {
        "text": "Ruler",
        "correct": false,
        "feedback": "Chose Ruler. Used a straight edge, but a ruler only rules straight lines and cannot swing round a centre.",
        "misconceptionId": "G6-CONSTRUCT:d4-B"
      },
      {
        "text": "Protractor",
        "correct": false,
        "feedback": "Chose Protractor. Traced round its curved edge, but that makes a curve only as big as the protractor, and a protractor cannot be set to a \\(5\\) cm radius.",
        "misconceptionId": "G6-CONSTRUCT:d4-C"
      },
      {
        "text": "Divider",
        "correct": false,
        "feedback": "Chose Divider. Picked the instrument shaped like a compass, whose two legs also open to \\(5\\) cm, but both legs of a divider end in points, so it can mark \\(5\\) cm but cannot make the circle.",
        "misconceptionId": "G6-CONSTRUCT:d4-D"
      }
    ],
    "backward": "New in this chapter; no Stage 6 source covers compass constructions.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-CONSTRUCT:d4-B",
        "description": "Chose Ruler",
        "rootCause": "Construction Step Misused (Compass Arcs on an Angle) — Used a straight edge, but a ruler only rules straight lines and cannot swing round a centre.",
        "remediation": "The compass point stays on the centre and the setting is the distance to the pencil. Equal arcs from both ends of a segment give 60°; wider equal arcs from two marks give a perpendicular or a bisector."
      },
      {
        "misconceptionId": "G6-CONSTRUCT:d4-C",
        "description": "Chose Protractor",
        "rootCause": "Construction Step Misused (Compass Arcs on an Angle) — Traced round its curved edge, but that makes a curve only as big as the protractor, and a protractor cannot be set to a \\(5\\) cm radius.",
        "remediation": "The compass point stays on the centre and the setting is the distance to the pencil. Equal arcs from both ends of a segment give 60°; wider equal arcs from two marks give a perpendicular or a bisector."
      },
      {
        "misconceptionId": "G6-CONSTRUCT:d4-D",
        "description": "Chose Divider",
        "rootCause": "Construction Step Misused (Compass Arcs on an Angle) — Picked the instrument shaped like a compass, whose two legs also open to \\(5\\) cm, but both legs of a divider end in points, so it can mark \\(5\\) cm but cannot make the circle.",
        "remediation": "The compass point stays on the centre and the setting is the distance to the pencil. Equal arcs from both ends of a segment give 60°; wider equal arcs from two marks give a perpendicular or a bisector."
      }
    ]
  },
  {
    "itemId": "d5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Angles at a point, on a line, in a triangle and in a quadrilateral",
    "question": "Angles on a straight line: \\(a + 118\\)° = \\(180\\)°. Find a.",
    "options": [
      {
        "text": "\\(a = 118\\)°",
        "correct": false,
        "feedback": "Chose \\(a = 118\\)°. Repeated the given angle as the answer, but \\(118\\)° + \\(118\\)° = \\(236\\)°, not \\(180\\)°.",
        "misconceptionId": "G6-OPPOSITE:d5-A"
      },
      {
        "text": "\\(a = 72\\)°",
        "correct": false,
        "feedback": "Chose \\(a = 72\\)°. Borrowed in the ones column of \\(180\\)° − \\(118\\)° but did not reduce the tens: \\(10 − 8 = 2\\), then \\(8 − 1 = 7\\) and \\(1 − 1 = 0\\). After the borrow the tens digit is \\(7\\), so \\(7 − 1 = 6\\) and \\(a = 180\\)° − \\(118\\)° = \\(62\\)°.",
        "misconceptionId": "G6-BORROW:d5-B"
      },
      {
        "text": "\\(a = 90\\)°",
        "correct": false,
        "feedback": "Chose \\(a = 90\\)°. Halved the straight-line total, \\(180\\)° ÷ \\(2 = 90\\)°, but \\(90\\)° + \\(118\\)° = \\(208\\)°, not \\(180\\)°.",
        "misconceptionId": "G6-BISECT:d5-C"
      },
      {
        "text": "\\(a = 62\\)°",
        "correct": true,
        "feedback": "Correct. The angles on a straight line sum to \\(180\\)°, so \\(a = 180\\)° − \\(118\\)° = \\(62\\)°."
      }
    ],
    "backward": "New in this chapter; no Stage 6 source covers a straight line's \\(180\\)°.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-OPPOSITE:d5-A",
        "description": "Chose \\(a = 118\\)°",
        "rootCause": "Opposite and Neighbouring Angles Confused (Crossing Lines) — Repeated the given angle as the answer, but \\(118\\)° + \\(118\\)° = \\(236\\)°, not \\(180\\)°.",
        "remediation": "Where two lines cross, opposite angles are equal and neighbouring angles (sharing an arm on a straight line) add to 180°."
      },
      {
        "misconceptionId": "G6-BORROW:d5-B",
        "description": "Chose \\(a = 72\\)°",
        "rootCause": "Borrowing Error in Subtraction — Borrowed in the ones column of \\(180\\)° − \\(118\\)° but did not reduce the tens: \\(10 − 8 = 2\\), then \\(8 − 1 = 7\\) and \\(1 − 1 = 0\\).",
        "remediation": "After the borrow the tens digit is \\(7\\), so \\(7 − 1 = 6\\) and \\(a = 180\\)° − \\(118\\)° = \\(62\\)°."
      },
      {
        "misconceptionId": "G6-BISECT:d5-C",
        "description": "Chose \\(a = 90\\)°",
        "rootCause": "Bisected Angle Halved or Doubled Wrongly (Angle Bisector) — Halved the straight-line total, \\(180\\)° ÷ \\(2 = 90\\)°, but \\(90\\)° + \\(118\\)° = \\(208\\)°, not \\(180\\)°.",
        "remediation": "A bisector splits an angle into two equal halves: half = whole ÷ 2, and whole = half × 2. Check which one the question gives and which it asks for."
      }
    ]
  },
  {
    "itemId": "d6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "Straight line: \\(a + b = 360\\)°. Which fixes it?",
    "options": [
      {
        "text": "Change \\(360\\)° to \\(90\\)°",
        "correct": false,
        "feedback": "Chose Change \\(360\\)° to \\(90\\)°. Took one right angle for the whole line: a straight line is two right angles, \\(90\\)° + \\(90\\)° = \\(180\\)°.",
        "misconceptionId": "G6-RIGHTASSUME:d6-A"
      },
      {
        "text": "Change \\(360\\)° to \\(180\\)°",
        "correct": true,
        "feedback": "Correct. A straight line is a half turn, so its angles add to \\(360\\)° ÷ \\(2 = 180\\)°."
      },
      {
        "text": "It is already true",
        "correct": false,
        "feedback": "Chose It is already true. Used the full-turn total for a line: a line is half a turn, \\(360\\)° ÷ \\(2 = 180\\)°.",
        "misconceptionId": "G6-BISECT:d6-C"
      },
      {
        "text": "Change \\(360\\)° to \\(270\\)°",
        "correct": false,
        "feedback": "Chose Change \\(360\\)° to \\(270\\)°. Subtracted a right angle from the full turn: \\(360\\)° − \\(90\\)° = \\(270\\)°, which is three quarters of a turn, not a line.",
        "misconceptionId": "G6-RIGHTASSUME:d6-D"
      }
    ],
    "backward": "New in this chapter; no Stage 6 source covers a straight line's \\(180\\)°.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-RIGHTASSUME:d6-A",
        "description": "Chose Change \\(360\\)° to \\(90\\)°",
        "rootCause": "Right Angle Taken Where None Is Given (Angle Total) — Took one right angle for the whole line: a straight line is two right angles, \\(90\\)° + \\(90\\)° = \\(180\\)°.",
        "remediation": "Use a right angle only when the figure marks it or the words say perpendicular. A straight line is 180°, two right angles, not one."
      },
      {
        "misconceptionId": "G6-BISECT:d6-C",
        "description": "Chose It is already true",
        "rootCause": "Bisected Angle Halved or Doubled Wrongly (Angle Bisector) — Used the full-turn total for a line: a line is half a turn, \\(360\\)° ÷ \\(2 = 180\\)°.",
        "remediation": "A bisector splits an angle into two equal halves: half = whole ÷ 2, and whole = half × 2. Check which one the question gives and which it asks for."
      },
      {
        "misconceptionId": "G6-RIGHTASSUME:d6-D",
        "description": "Chose Change \\(360\\)° to \\(270\\)°",
        "rootCause": "Right Angle Taken Where None Is Given (Angle Total) — Subtracted a right angle from the full turn: \\(360\\)° − \\(90\\)° = \\(270\\)°, which is three quarters of a turn, not a line.",
        "remediation": "Use a right angle only when the figure marks it or the words say perpendicular. A straight line is 180°, two right angles, not one."
      }
    ]
  },
  {
    "itemId": "d7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Points, lines and the language of angles",
    "question": "Name the marked angle.<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 275.115 221.76\" width=\"275.115\" height=\"221.76\" role=\"img\" aria-label=\"3 rays from the point O, drawn in order round it and named OA, OB, OC; marked: x between the first and second rays. The figure is not drawn to scale.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>3 rays from the point O, drawn in order round it and named OA, OB, OC; marked: x between the first and second rays. The figure is not drawn to scale.</title>\n<line class=\"ray\" x1=\"135.739\" y1=\"134.193\" x2=\"215.115\" y2=\"120.197\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"135.739\" y1=\"134.193\" x2=\"167.232\" y2=\"60\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"135.739\" y1=\"134.193\" x2=\"60\" y2=\"161.76\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<text class=\"point-name\" x=\"227.917\" y=\"117.939\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"17\" font-weight=\"bold\" fill=\"#1f2937\">A</text>\n<text class=\"point-name\" x=\"172.312\" y=\"48.033\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"17\" font-weight=\"bold\" fill=\"#1f2937\">B</text>\n<text class=\"point-name\" x=\"47.784\" y=\"166.206\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"17\" font-weight=\"bold\" fill=\"#1f2937\">C</text>\n<text class=\"point-name\" x=\"138.566\" y=\"144.741\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"17\" font-weight=\"bold\" fill=\"#1f2937\">O</text>\n<path class=\"angle-arc\" d=\"M 162.624 129.452 A 27.3 27.3 0 0 0 146.406 109.063\" fill=\"none\" stroke=\"#051230\" stroke-width=\"2.4\" stroke-dasharray=\"7 4\"/>\n<text class=\"angle-label\" x=\"168.753\" y=\"107.932\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">x</text>\n</svg></div>",
    "options": [
      {
        "text": "∠AOB",
        "correct": true,
        "feedback": "Correct. The vertex is O, where both arms start, so it goes in the middle: ∠AOB."
      },
      {
        "text": "∠ABO",
        "correct": false,
        "feedback": "Chose ∠ABO. Sorted the letters A, B, O in alphabetical order, which puts the vertex at B instead of O.",
        "misconceptionId": "G6-ANGLENAME:d7-B"
      },
      {
        "text": "∠BOC",
        "correct": false,
        "feedback": "Chose ∠BOC. Used the arm OC in place of OA, so named the angle between OB and OC, but \\(x\\) sits between OA and OB.",
        "misconceptionId": "G6-ANGLENAME:d7-C"
      },
      {
        "text": "∠OAB",
        "correct": false,
        "feedback": "Chose ∠OAB. Wrote the letters in the order O, A, B, which puts the vertex at A, not at O.",
        "misconceptionId": "G6-ANGLENAME:d7-D"
      }
    ],
    "backward": "New in this chapter; no Stage 6 source covers the notation ∠AOB.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-ANGLENAME:d7-B",
        "description": "Chose ∠ABO",
        "rootCause": "Angle Named With the Wrong Vertex (Middle Letter) — Sorted the letters A, B, O in alphabetical order, which puts the vertex at B instead of O.",
        "remediation": "In ∠ABC the middle letter B is the vertex and BA, BC are the arms. The two arm letters may be swapped, but the vertex always stays in the middle."
      },
      {
        "misconceptionId": "G6-ANGLENAME:d7-C",
        "description": "Chose ∠BOC",
        "rootCause": "Angle Named With the Wrong Vertex (Middle Letter) — Used the arm OC in place of OA, so named the angle between OB and OC, but \\(x\\) sits between OA and OB.",
        "remediation": "In ∠ABC the middle letter B is the vertex and BA, BC are the arms. The two arm letters may be swapped, but the vertex always stays in the middle."
      },
      {
        "misconceptionId": "G6-ANGLENAME:d7-D",
        "description": "Chose ∠OAB",
        "rootCause": "Angle Named With the Wrong Vertex (Middle Letter) — Wrote the letters in the order O, A, B, which puts the vertex at A, not at O.",
        "remediation": "In ∠ABC the middle letter B is the vertex and BA, BC are the arms. The two arm letters may be swapped, but the vertex always stays in the middle."
      }
    ]
  },
  {
    "itemId": "d8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Intersecting, perpendicular and parallel lines",
    "question": "In the figure, lines AB and CD are perpendicular. Find ∠BOC.<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 281.2 281.2\" width=\"281.2\" height=\"281.2\" role=\"img\" aria-label=\"2 straight lines through the point O, so 4 rays in all, named OA, OC, OB, OD; marked: a right-angle square between the first and second rays. The figure is not drawn to scale.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>2 straight lines through the point O, so 4 rays in all, named OA, OC, OB, OD; marked: a right-angle square between the first and second rays. The figure is not drawn to scale.</title>\n<line class=\"ray\" x1=\"140.6\" y1=\"140.6\" x2=\"221.2\" y2=\"140.6\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"140.6\" y1=\"140.6\" x2=\"140.6\" y2=\"60\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"140.6\" y1=\"140.6\" x2=\"60\" y2=\"140.6\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"140.6\" y1=\"140.6\" x2=\"140.6\" y2=\"221.2\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<text class=\"point-name\" x=\"234.2\" y=\"140.6\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"17\" font-weight=\"bold\" fill=\"#1f2937\">A</text>\n<text class=\"point-name\" x=\"140.6\" y=\"47\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"17\" font-weight=\"bold\" fill=\"#1f2937\">C</text>\n<text class=\"point-name\" x=\"47\" y=\"140.6\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"17\" font-weight=\"bold\" fill=\"#1f2937\">B</text>\n<text class=\"point-name\" x=\"140.6\" y=\"234.2\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"17\" font-weight=\"bold\" fill=\"#1f2937\">D</text>\n<text class=\"point-name\" x=\"148.322\" y=\"148.322\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"17\" font-weight=\"bold\" fill=\"#1f2937\">O</text>\n<path class=\"right-angle\" d=\"M 152.56 140.6 L 152.56 128.64 L 140.6 128.64\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2\"/>\n</svg></div>",
    "options": [
      {
        "text": "∠BOC = \\(180\\)°",
        "correct": false,
        "feedback": "Chose ∠BOC = \\(180\\)°. Doubled the right angle: \\(2 × 90\\)° = \\(180\\)°, which is a straight line, not one angle at O.",
        "misconceptionId": "G6-RIGHTASSUME:d8-A"
      },
      {
        "text": "∠BOC = \\(45\\)°",
        "correct": false,
        "feedback": "Chose ∠BOC = \\(45\\)°. Took ∠BOC to be a share of the one marked right angle and halved it: \\(90\\)° ÷ \\(2 = 45\\)°. ∠BOC is the unmarked angle on the other side of OC, and it is a right angle too.",
        "misconceptionId": "G6-RIGHTASSUME:d8-B"
      },
      {
        "text": "∠BOC = \\(90\\)°",
        "correct": true,
        "feedback": "Correct. Perpendicular lines make four right angles where they cross, so ∠BOC = \\(90\\)°."
      },
      {
        "text": "∠BOC = \\(120\\)°",
        "correct": false,
        "feedback": "Chose ∠BOC = \\(120\\)°. Shared the complete turn among three angles instead of four: \\(360\\)° ÷ \\(3 = 120\\)°.",
        "misconceptionId": "G6-TURNS:d8-D"
      }
    ],
    "backward": "New in this chapter; no Stage 6 source covers perpendicular lines.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-RIGHTASSUME:d8-A",
        "description": "Chose ∠BOC = \\(180\\)°",
        "rootCause": "Right Angle Taken Where None Is Given (Angle Total) — Doubled the right angle: \\(2 × 90\\)° = \\(180\\)°, which is a straight line, not one angle at O.",
        "remediation": "Use a right angle only when the figure marks it or the words say perpendicular. A straight line is 180°, two right angles, not one."
      },
      {
        "misconceptionId": "G6-RIGHTASSUME:d8-B",
        "description": "Chose ∠BOC = \\(45\\)°",
        "rootCause": "Right Angle Taken Where None Is Given (Angle Total) — Took ∠BOC to be a share of the one marked right angle and halved it: \\(90\\)° ÷ \\(2 = 45\\)°. ∠BOC is the unmarked angle on the other side of OC, and it is a right angle too.",
        "remediation": "Use a right angle only when the figure marks it or the words say perpendicular. A straight line is 180°, two right angles, not one."
      },
      {
        "misconceptionId": "G6-TURNS:d8-D",
        "description": "Chose ∠BOC = \\(120\\)°",
        "rootCause": "Turn Given the Wrong Number of Degrees (Angle of a Turn) — Shared the complete turn among three angles instead of four: \\(360\\)° ÷ \\(3 = 120\\)°.",
        "remediation": "A full turn is 360°, a half turn 180°, a quarter turn 90°, a three-quarter turn 270°. A minute hand turns 6° a minute, an hour hand 30° an hour, clockwise."
      }
    ]
  },
  {
    "itemId": "d9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Measuring and classifying angles",
    "question": "How many degrees are in a half turn?",
    "options": [
      {
        "text": "\\(90\\)°",
        "correct": false,
        "feedback": "Chose \\(90\\)°. Took a quarter of a turn instead of a half: \\(360\\)° ÷ \\(4 = 90\\)°.",
        "misconceptionId": "G6-BISECT:d9-A"
      },
      {
        "text": "\\(270\\)°",
        "correct": false,
        "feedback": "Chose \\(270\\)°. Counted three quarter turns instead of two: \\(3 × 90\\)° = \\(270\\)°.",
        "misconceptionId": "G6-TURNS:d9-B"
      },
      {
        "text": "\\(180\\)°",
        "correct": true,
        "feedback": "Correct. A complete turn is \\(360\\)°, so a half turn is \\(360\\)° ÷ \\(2 = 180\\)°."
      },
      {
        "text": "\\(360\\)°",
        "correct": false,
        "feedback": "Chose \\(360\\)°. Used the complete turn without halving it: \\(360\\)° is the complete turn, and half of it is \\(360\\)° ÷ \\(2 = 180\\)°.",
        "misconceptionId": "G6-BISECT:d9-D"
      }
    ],
    "backward": "New in this chapter; no Stage 6 source covers turns measured in degrees.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-BISECT:d9-A",
        "description": "Chose \\(90\\)°",
        "rootCause": "Bisected Angle Halved or Doubled Wrongly (Angle Bisector) — Took a quarter of a turn instead of a half: \\(360\\)° ÷ \\(4 = 90\\)°.",
        "remediation": "A bisector splits an angle into two equal halves: half = whole ÷ 2, and whole = half × 2. Check which one the question gives and which it asks for."
      },
      {
        "misconceptionId": "G6-TURNS:d9-B",
        "description": "Chose \\(270\\)°",
        "rootCause": "Turn Given the Wrong Number of Degrees (Angle of a Turn) — Counted three quarter turns instead of two: \\(3 × 90\\)° = \\(270\\)°.",
        "remediation": "A full turn is 360°, a half turn 180°, a quarter turn 90°, a three-quarter turn 270°. A minute hand turns 6° a minute, an hour hand 30° an hour, clockwise."
      },
      {
        "misconceptionId": "G6-BISECT:d9-D",
        "description": "Chose \\(360\\)°",
        "rootCause": "Bisected Angle Halved or Doubled Wrongly (Angle Bisector) — Used the complete turn without halving it: \\(360\\)° is the complete turn, and half of it is \\(360\\)° ÷ \\(2 = 180\\)°.",
        "remediation": "A bisector splits an angle into two equal halves: half = whole ÷ 2, and whole = half × 2. Check which one the question gives and which it asks for."
      }
    ]
  },
  {
    "itemId": "d10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Constructions and drawing",
    "question": "Compass set to \\(4\\) cm. The arc stays \\(4\\) cm from what?",
    "options": [
      {
        "text": "The start of the arc",
        "correct": false,
        "feedback": "Chose The start of the arc. Measured along the arc from where it begins, treating the arc like a straight line, but the setting is a distance from the centre.",
        "misconceptionId": "G6-CONSTRUCT:d10-A"
      },
      {
        "text": "The pencil end",
        "correct": false,
        "feedback": "Chose The pencil end. Took the moving end as the fixed one, but the pencil makes the arc and is never \\(4\\) cm from itself.",
        "misconceptionId": "G6-CONSTRUCT:d10-B"
      },
      {
        "text": "The hinge of the compass",
        "correct": false,
        "feedback": "Chose The hinge of the compass. Read the top pivot as the fixed end, but the setting is taken between the point and the pencil.",
        "misconceptionId": "G6-CONSTRUCT:d10-C"
      },
      {
        "text": "The compass point",
        "correct": true,
        "feedback": "Correct. The setting is the distance from the compass point to the pencil, so every point of the arc is \\(4\\) cm from the compass point."
      }
    ],
    "backward": "New in this chapter; no Stage 6 source covers compass constructions.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-CONSTRUCT:d10-A",
        "description": "Chose The start of the arc",
        "rootCause": "Construction Step Misused (Compass Arcs on an Angle) — Measured along the arc from where it begins, treating the arc like a straight line, but the setting is a distance from the centre.",
        "remediation": "The compass point stays on the centre and the setting is the distance to the pencil. Equal arcs from both ends of a segment give 60°; wider equal arcs from two marks give a perpendicular or a bisector."
      },
      {
        "misconceptionId": "G6-CONSTRUCT:d10-B",
        "description": "Chose The pencil end",
        "rootCause": "Construction Step Misused (Compass Arcs on an Angle) — Took the moving end as the fixed one, but the pencil makes the arc and is never \\(4\\) cm from itself.",
        "remediation": "The compass point stays on the centre and the setting is the distance to the pencil. Equal arcs from both ends of a segment give 60°; wider equal arcs from two marks give a perpendicular or a bisector."
      },
      {
        "misconceptionId": "G6-CONSTRUCT:d10-C",
        "description": "Chose The hinge of the compass",
        "rootCause": "Construction Step Misused (Compass Arcs on an Angle) — Read the top pivot as the fixed end, but the setting is taken between the point and the pencil.",
        "remediation": "The compass point stays on the centre and the setting is the distance to the pencil. Equal arcs from both ends of a segment give 60°; wider equal arcs from two marks give a perpendicular or a bisector."
      }
    ]
  },
  {
    "itemId": "d11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Angles at a point, on a line, in a triangle and in a quadrilateral",
    "question": "The three angles at O fill a full turn. Find a.<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 267.112 250.647\" width=\"267.112\" height=\"250.647\" role=\"img\" aria-label=\"3 rays from the point O, drawn in order round it and named OA, OB, OC; marked: 140° between the first and second rays; 118° between the second and third rays; a between the last ray and the first. The figure is not drawn to scale.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>3 rays from the point O, drawn in order round it and named OA, OB, OC; marked: 140° between the first and second rays; 118° between the second and third rays; a between the last ray and the first. The figure is not drawn to scale.</title>\n<line class=\"ray\" x1=\"126.512\" y1=\"111.809\" x2=\"207.112\" y2=\"111.809\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"126.512\" y1=\"111.809\" x2=\"64.769\" y2=\"60\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"126.512\" y1=\"111.809\" x2=\"109.754\" y2=\"190.647\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<text class=\"point-name\" x=\"220.112\" y=\"111.809\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"17\" font-weight=\"bold\" fill=\"#1f2937\">A</text>\n<text class=\"point-name\" x=\"54.81\" y=\"51.644\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"17\" font-weight=\"bold\" fill=\"#1f2937\">B</text>\n<text class=\"point-name\" x=\"107.051\" y=\"203.363\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"17\" font-weight=\"bold\" fill=\"#1f2937\">C</text>\n<text class=\"point-name\" x=\"130.247\" y=\"101.547\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"17\" font-weight=\"bold\" fill=\"#1f2937\">O</text>\n<path class=\"angle-arc\" d=\"M 153.812 111.809 A 27.3 27.3 0 0 0 105.599 94.261\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2\"/>\n<text class=\"angle-label\" x=\"142.011\" y=\"69.225\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">140°</text>\n<path class=\"angle-arc\" d=\"M 105.599 94.261 A 27.3 27.3 0 0 0 120.836 138.512\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2\"/>\n<text class=\"angle-label\" x=\"77.1\" y=\"128.823\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">118°</text>\n<path class=\"angle-arc\" d=\"M 120.836 138.512 A 27.3 27.3 0 0 0 153.812 111.809\" fill=\"none\" stroke=\"#051230\" stroke-width=\"2.4\" stroke-dasharray=\"7 4\"/>\n<text class=\"angle-label\" x=\"153.045\" y=\"144.574\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">a</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(a = 258\\)°",
        "correct": false,
        "feedback": "Chose \\(a = 258\\)°. Added the two given angles, \\(140\\)° + \\(118\\)° = \\(258\\)°, instead of subtracting them from \\(360\\)°.",
        "misconceptionId": "G6-OPSWAP:d11-A"
      },
      {
        "text": "\\(a = 102\\)°",
        "correct": true,
        "feedback": "Correct. The angles around a point sum to \\(360\\)°, so \\(a = 360\\)° − \\(140\\)° − \\(118\\)° = \\(102\\)°."
      },
      {
        "text": "\\(a = 220\\)°",
        "correct": false,
        "feedback": "Chose \\(a = 220\\)°. Subtracted only \\(140\\)° from \\(360\\)°, so \\(360\\)° − \\(140\\)° = \\(220\\)°, and stopped before taking away \\(118\\)°.",
        "misconceptionId": "G6-INCOMPLETE:d11-C"
      },
      {
        "text": "\\(a = 62\\)°",
        "correct": false,
        "feedback": "Chose \\(a = 62\\)°. Subtracted from \\(180\\)° instead of \\(360\\)°: \\(180\\)° − \\(118\\)° = \\(62\\)°, but angles around a point make \\(360\\)°.",
        "misconceptionId": "G6-ANGLESUM:d11-D"
      }
    ],
    "backward": "6Gs6 from earlier years covers calculating angles around a point.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-OPSWAP:d11-A",
        "description": "Chose \\(a = 258\\)°",
        "rootCause": "Wrong Operation Substituted — Added the two given angles, \\(140\\)° + \\(118\\)° = \\(258\\)°, instead of subtracting them from \\(360\\)°.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:d11-C",
        "description": "Chose \\(a = 220\\)°",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Subtracted only \\(140\\)° from \\(360\\)°, so \\(360\\)° − \\(140\\)° = \\(220\\)°, and stopped before taking away \\(118\\)°.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G6-ANGLESUM:d11-D",
        "description": "Chose \\(a = 62\\)°",
        "rootCause": "Angle Total Used Wrongly (Line, Point, Triangle, Quadrilateral) — Subtracted from \\(180\\)° instead of \\(360\\)°: \\(180\\)° − \\(118\\)° = \\(62\\)°, but angles around a point make \\(360\\)°.",
        "remediation": "Angles on a straight line add to 180°, round a point to 360°, in a triangle to 180° and in a quadrilateral to 360°. Take every given angle off the right total."
      }
    ]
  },
  {
    "itemId": "d12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "Compasses make ∠AOB = \\(60\\)°. AOC is a straight line. Find ∠BOC.",
    "options": [
      {
        "text": "∠BOC = \\(120\\)°",
        "correct": true,
        "feedback": "Correct. ∠AOB and ∠BOC together make the straight line AOC, so ∠BOC = \\(180\\)° − \\(60\\)° = \\(120\\)°."
      },
      {
        "text": "∠BOC = \\(60\\)°",
        "correct": false,
        "feedback": "Chose ∠BOC = \\(60\\)°. Copied the compass angle across the ray OB, as if ∠BOC matched ∠AOB: the two angles share the straight line, so ∠BOC = \\(180\\)° − \\(60\\)° = \\(120\\)°.",
        "misconceptionId": "G6-CONSTRUCT:d12-B"
      },
      {
        "text": "∠BOC = \\(150\\)°",
        "correct": false,
        "feedback": "Chose ∠BOC = \\(150\\)°. Took the compass arcs as bisecting the \\(60\\)° and used the half: \\(60\\)° ÷ \\(2 = 30\\)° and \\(180\\)° − \\(30\\)° = \\(150\\)°. The arcs make ∠AOB = \\(60\\)° itself, so ∠BOC = \\(180\\)° − \\(60\\)° = \\(120\\)°.",
        "misconceptionId": "G6-CONSTRUCT:d12-C"
      },
      {
        "text": "∠BOC = \\(30\\)°",
        "correct": false,
        "feedback": "Chose ∠BOC = \\(30\\)°. Used a right angle for the straight line: \\(90\\)° − \\(60\\)° = \\(30\\)°, but a line is two right angles, so ∠BOC = \\(180\\)° − \\(60\\)° = \\(120\\)°.",
        "misconceptionId": "G6-RIGHTASSUME:d12-D"
      }
    ],
    "backward": "New in this chapter; no Stage 6 source covers a compass construction or a straight line's \\(180\\)°.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-CONSTRUCT:d12-B",
        "description": "Chose ∠BOC = \\(60\\)°",
        "rootCause": "Construction Step Misused (Compass Arcs on an Angle) — Copied the compass angle across the ray OB, as if ∠BOC matched ∠AOB: the two angles share the straight line, so ∠BOC = \\(180\\)° − \\(60\\)° = \\(120\\)°.",
        "remediation": "The compass point stays on the centre and the setting is the distance to the pencil. Equal arcs from both ends of a segment give 60°; wider equal arcs from two marks give a perpendicular or a bisector."
      },
      {
        "misconceptionId": "G6-CONSTRUCT:d12-C",
        "description": "Chose ∠BOC = \\(150\\)°",
        "rootCause": "Construction Step Misused (Compass Arcs on an Angle) — Took the compass arcs as bisecting the \\(60\\)° and used the half: \\(60\\)° ÷ \\(2 = 30\\)° and \\(180\\)° − \\(30\\)° = \\(150\\)°.",
        "remediation": "The arcs make ∠AOB = \\(60\\)° itself, so ∠BOC = \\(180\\)° − \\(60\\)° = \\(120\\)°."
      },
      {
        "misconceptionId": "G6-RIGHTASSUME:d12-D",
        "description": "Chose ∠BOC = \\(30\\)°",
        "rootCause": "Right Angle Taken Where None Is Given (Angle Total) — Used a right angle for the straight line: \\(90\\)° − \\(60\\)° = \\(30\\)°, but a line is two right angles, so ∠BOC = \\(180\\)° − \\(60\\)° = \\(120\\)°.",
        "remediation": "Use a right angle only when the figure marks it or the words say perpendicular. A straight line is 180°, two right angles, not one."
      }
    ]
  },
  {
    "itemId": "d13",
    "order": 13,
    "cluster": "C1",
    "clusterName": "Points, lines and the language of angles",
    "question": "Two lines never meet, however far they go. What are they called?",
    "options": [
      {
        "text": "perpendicular",
        "correct": false,
        "feedback": "Chose perpendicular. Took lines that cross at a right angle for lines that never meet, but perpendicular lines do meet.",
        "misconceptionId": "G6-PARPERP:d13-A"
      },
      {
        "text": "line segments",
        "correct": false,
        "feedback": "Chose line segments. Thought two lines could only stay apart if they stopped short, as segments do, but these lines go on however far and still never meet.",
        "misconceptionId": "G6-RAYLINE:d13-B"
      },
      {
        "text": "intersecting",
        "correct": false,
        "feedback": "Chose intersecting. Took lines that cross at a point for lines that never meet, which is the opposite idea.",
        "misconceptionId": "G6-PARPERP:d13-C"
      },
      {
        "text": "parallel",
        "correct": true,
        "feedback": "Correct. Lines in one plane that never meet are parallel, written AB ∥ CD."
      }
    ],
    "backward": "New in this chapter; no Stage 6 source covers parallel and perpendicular lines.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-PARPERP:d13-A",
        "description": "Chose perpendicular",
        "rootCause": "Parallel and Perpendicular Lines Confused — Took lines that cross at a right angle for lines that never meet, but perpendicular lines do meet.",
        "remediation": "Parallel lines never meet, however far they go (AB ∥ CD). Perpendicular lines meet at a right angle (AB ⊥ CD) and make four right angles where they cross."
      },
      {
        "misconceptionId": "G6-RAYLINE:d13-B",
        "description": "Chose line segments",
        "rootCause": "Ray, Line and Segment Confused (End Points of a Shape) — Thought two lines could only stay apart if they stopped short, as segments do, but these lines go on however far and still never meet.",
        "remediation": "A segment stops at both end points, a ray starts at one point and goes on forever one way, a line goes on forever both ways. A closed curve has no ends."
      },
      {
        "misconceptionId": "G6-PARPERP:d13-C",
        "description": "Chose intersecting",
        "rootCause": "Parallel and Perpendicular Lines Confused — Took lines that cross at a point for lines that never meet, which is the opposite idea.",
        "remediation": "Parallel lines never meet, however far they go (AB ∥ CD). Perpendicular lines meet at a right angle (AB ⊥ CD) and make four right angles where they cross."
      }
    ]
  },
  {
    "itemId": "d14",
    "order": 14,
    "cluster": "C4",
    "clusterName": "Intersecting, perpendicular and parallel lines",
    "question": "The figure shows lines AB and CD crossing at O. Find ∠AOD.<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 271.478 280.807\" width=\"271.478\" height=\"280.807\" role=\"img\" aria-label=\"2 straight lines through the point O, so 4 rays in all, named OA, OC, OB, OD; marked: 74° between the first and second rays. The figure is not drawn to scale.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>2 straight lines through the point O, so 4 rays in all, named OA, OC, OB, OD; marked: 74° between the first and second rays. The figure is not drawn to scale.</title>\n<line class=\"ray\" x1=\"135.739\" y1=\"140.404\" x2=\"211.478\" y2=\"112.837\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"135.739\" y1=\"140.404\" x2=\"130.117\" y2=\"60\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"135.739\" y1=\"140.404\" x2=\"60\" y2=\"167.97\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"135.739\" y1=\"140.404\" x2=\"141.362\" y2=\"220.807\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<text class=\"point-name\" x=\"223.694\" y=\"108.391\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"17\" font-weight=\"bold\" fill=\"#1f2937\">A</text>\n<text class=\"point-name\" x=\"129.21\" y=\"47.032\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"17\" font-weight=\"bold\" fill=\"#1f2937\">C</text>\n<text class=\"point-name\" x=\"47.784\" y=\"172.417\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"17\" font-weight=\"bold\" fill=\"#1f2937\">B</text>\n<text class=\"point-name\" x=\"142.268\" y=\"233.776\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"17\" font-weight=\"bold\" fill=\"#1f2937\">D</text>\n<text class=\"point-name\" x=\"144.898\" y=\"146.351\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"17\" font-weight=\"bold\" fill=\"#1f2937\">O</text>\n<path class=\"angle-arc\" d=\"M 161.393 131.067 A 27.3 27.3 0 0 0 133.835 113.17\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2\"/>\n<text class=\"angle-label\" x=\"160.759\" y=\"101.876\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">74°</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(74\\)°",
        "correct": false,
        "feedback": "Chose \\(74\\)°. Repeated the given angle, treating the two angles on line CD as equal, but \\(74\\)° + \\(74\\)° = \\(148\\)°, not \\(180\\)°.",
        "misconceptionId": "G6-OPPOSITE:d14-A"
      },
      {
        "text": "\\(106\\)°",
        "correct": true,
        "feedback": "Correct. ∠AOC and ∠AOD are on the straight line CD, so ∠AOD = \\(180\\)° − \\(74\\)° = \\(106\\)°."
      },
      {
        "text": "\\(16\\)°",
        "correct": false,
        "feedback": "Chose \\(16\\)°. Subtracted from a right angle: \\(90\\)° − \\(74\\)° = \\(16\\)°, but angles on a straight line total \\(180\\)°.",
        "misconceptionId": "G6-RIGHTASSUME:d14-C"
      },
      {
        "text": "\\(114\\)°",
        "correct": false,
        "feedback": "Chose \\(114\\)°. Took the smaller digit from the larger in each column of \\(180\\)° − \\(74\\)°: \\(4 − 0 = 4\\) and \\(8 − 7 = 1\\), giving \\(114\\)°. The ones column needs a borrow, so \\(180\\)° − \\(74\\)° = \\(106\\)°.",
        "misconceptionId": "G6-COMPARE:d14-D"
      }
    ],
    "backward": "New in this chapter; no Stage 6 source covers angles on a straight line.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-OPPOSITE:d14-A",
        "description": "Chose \\(74\\)°",
        "rootCause": "Opposite and Neighbouring Angles Confused (Crossing Lines) — Repeated the given angle, treating the two angles on line CD as equal, but \\(74\\)° + \\(74\\)° = \\(148\\)°, not \\(180\\)°.",
        "remediation": "Where two lines cross, opposite angles are equal and neighbouring angles (sharing an arm on a straight line) add to 180°."
      },
      {
        "misconceptionId": "G6-RIGHTASSUME:d14-C",
        "description": "Chose \\(16\\)°",
        "rootCause": "Right Angle Taken Where None Is Given (Angle Total) — Subtracted from a right angle: \\(90\\)° − \\(74\\)° = \\(16\\)°, but angles on a straight line total \\(180\\)°.",
        "remediation": "Use a right angle only when the figure marks it or the words say perpendicular. A straight line is 180°, two right angles, not one."
      },
      {
        "misconceptionId": "G6-COMPARE:d14-D",
        "description": "Chose \\(114\\)°",
        "rootCause": "Values Not Actually Compared — Took the smaller digit from the larger in each column of \\(180\\)° − \\(74\\)°: \\(4 − 0 = 4\\) and \\(8 − 7 = 1\\), giving \\(114\\)°.",
        "remediation": "The ones column needs a borrow, so \\(180\\)° − \\(74\\)° = \\(106\\)°."
      }
    ]
  },
  {
    "itemId": "d15",
    "order": 15,
    "cluster": "C2",
    "clusterName": "Measuring and classifying angles",
    "question": "Which angle is closest to a right angle?",
    "options": [
      {
        "text": "\\(85\\)°",
        "correct": true,
        "feedback": "Correct. \\(85\\)° is only \\(90\\)° − \\(85\\)° = \\(5\\)° from a right angle, the smallest gap."
      },
      {
        "text": "\\(105\\)°",
        "correct": false,
        "feedback": "Chose \\(105\\)°. Preferred an obtuse angle just over \\(90\\)°: \\(105\\)° is an obtuse angle and \\(105\\)° − \\(90\\)° = \\(15\\)° away, farther than \\(5\\)°.",
        "misconceptionId": "G6-ANGLETYPE:d15-B"
      },
      {
        "text": "\\(350\\)°",
        "correct": false,
        "feedback": "Chose \\(350\\)°. Took a right angle to be a complete angle of \\(360\\)° and picked the angle nearest that: \\(360\\)° − \\(350\\)° = \\(10\\)°. A right angle is \\(90\\)°, and \\(350\\)° is a reflex angle, far past it.",
        "misconceptionId": "G6-RIGHTASSUME:d15-C"
      },
      {
        "text": "\\(170\\)°",
        "correct": false,
        "feedback": "Chose \\(170\\)°. Took a right angle to be a straight angle of \\(180\\)° and picked the angle nearest that: \\(180\\)° − \\(170\\)° = \\(10\\)°. A right angle is \\(90\\)°, and \\(170\\)° − \\(90\\)° = \\(80\\)° away.",
        "misconceptionId": "G6-RIGHTASSUME:d15-D"
      }
    ],
    "backward": "6Gs5 from earlier years covers estimating the size of an angle.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-ANGLETYPE:d15-B",
        "description": "Chose \\(105\\)°",
        "rootCause": "Angle Type Misjudged (Acute, Obtuse, Reflex) — Preferred an obtuse angle just over \\(90\\)°: \\(105\\)° is an obtuse angle and \\(105\\)° − \\(90\\)° = \\(15\\)° away, farther than \\(5\\)°.",
        "remediation": "Acute is under 90°, right is 90°, obtuse is between 90° and 180°, straight is 180°, reflex is between 180° and 360°, complete is 360°."
      },
      {
        "misconceptionId": "G6-RIGHTASSUME:d15-C",
        "description": "Chose \\(350\\)°",
        "rootCause": "Right Angle Taken Where None Is Given (Angle Total) — Took a right angle to be a complete angle of \\(360\\)° and picked the angle nearest that: \\(360\\)° − \\(350\\)° = \\(10\\)°.",
        "remediation": "A right angle is \\(90\\)°, and \\(350\\)° is a reflex angle, far past it."
      },
      {
        "misconceptionId": "G6-RIGHTASSUME:d15-D",
        "description": "Chose \\(170\\)°",
        "rootCause": "Right Angle Taken Where None Is Given (Angle Total) — Took a right angle to be a straight angle of \\(180\\)° and picked the angle nearest that: \\(180\\)° − \\(170\\)° = \\(10\\)°.",
        "remediation": "A right angle is \\(90\\)°, and \\(170\\)° − \\(90\\)° = \\(80\\)° away."
      }
    ]
  },
  {
    "itemId": "d16",
    "order": 16,
    "cluster": "C5",
    "clusterName": "Constructions and drawing",
    "question": "A protractor marks \\(90\\)° at A on AB. Its centre goes where?",
    "options": [
      {
        "text": "On B",
        "correct": false,
        "feedback": "Chose On B. Took the other end letter as the vertex, but the angle is wanted at A, so the centre goes on A.",
        "misconceptionId": "G6-ANGLENAME:d16-A"
      },
      {
        "text": "At the mid-point of AB",
        "correct": false,
        "feedback": "Chose At the mid-point of AB. Placed the centre halfway along the line to be neat, but then the angle would be made at the middle, not at A.",
        "misconceptionId": "G6-OTHER:d16-B"
      },
      {
        "text": "On A",
        "correct": true,
        "feedback": "Correct. The centre of the protractor sits on the vertex, which is A, with its base line along AB."
      },
      {
        "text": "With the end of its straight edge on A",
        "correct": false,
        "feedback": "Chose With the end of its straight edge on A. Lined up the end of the protractor's edge with A, as a ruler's end goes at the start of a line, but the angle is made at the centre mark, which then sits away from A.",
        "misconceptionId": "G6-CONSTRUCT:d16-D"
      }
    ],
    "backward": "6Gs5 from earlier years covers using a protractor to draw an angle to the nearest degree.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-ANGLENAME:d16-A",
        "description": "Chose On B",
        "rootCause": "Angle Named With the Wrong Vertex (Middle Letter) — Took the other end letter as the vertex, but the angle is wanted at A, so the centre goes on A.",
        "remediation": "In ∠ABC the middle letter B is the vertex and BA, BC are the arms. The two arm letters may be swapped, but the vertex always stays in the middle."
      },
      {
        "misconceptionId": "G6-OTHER:d16-B",
        "description": "Chose At the mid-point of AB",
        "rootCause": "Not Yet Grouped (Grade 6) — Placed the centre halfway along the line to be neat, but then the angle would be made at the middle, not at A.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G6-CONSTRUCT:d16-D",
        "description": "Chose With the end of its straight edge on A",
        "rootCause": "Construction Step Misused (Compass Arcs on an Angle) — Lined up the end of the protractor's edge with A, as a ruler's end goes at the start of a line, but the angle is made at the centre mark, which then sits away from A.",
        "remediation": "The compass point stays on the centre and the setting is the distance to the pencil. Equal arcs from both ends of a segment give 60°; wider equal arcs from two marks give a perpendicular or a bisector."
      }
    ]
  },
  {
    "itemId": "d17",
    "order": 17,
    "cluster": "C3",
    "clusterName": "Angles at a point, on a line, in a triangle and in a quadrilateral",
    "question": "In the figure, AOB is a straight line. Find ∠BOC.<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 281.2 196.655\" width=\"281.2\" height=\"196.655\" role=\"img\" aria-label=\"3 rays from the point O, drawn in order round it and named OA, OC, OB; marked: 72° between the first and second rays. The figure is not drawn to scale.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>3 rays from the point O, drawn in order round it and named OA, OC, OB; marked: 72° between the first and second rays. The figure is not drawn to scale.</title>\n<line class=\"ray\" x1=\"140.6\" y1=\"136.655\" x2=\"221.2\" y2=\"136.655\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"140.6\" y1=\"136.655\" x2=\"165.507\" y2=\"60\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"140.6\" y1=\"136.655\" x2=\"60\" y2=\"136.655\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<text class=\"point-name\" x=\"234.2\" y=\"136.655\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"17\" font-weight=\"bold\" fill=\"#1f2937\">A</text>\n<text class=\"point-name\" x=\"169.524\" y=\"47.636\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"17\" font-weight=\"bold\" fill=\"#1f2937\">C</text>\n<text class=\"point-name\" x=\"47\" y=\"136.655\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"17\" font-weight=\"bold\" fill=\"#1f2937\">B</text>\n<text class=\"point-name\" x=\"140.6\" y=\"147.575\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"17\" font-weight=\"bold\" fill=\"#1f2937\">O</text>\n<path class=\"angle-arc\" d=\"M 167.9 136.655 A 27.3 27.3 0 0 0 149.036 110.691\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2\"/>\n<text class=\"angle-label\" x=\"179.408\" y=\"108.46\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">72°</text>\n</svg></div>",
    "options": [
      {
        "text": "∠BOC = \\(72\\)°",
        "correct": false,
        "feedback": "Chose ∠BOC = \\(72\\)°. Repeated the given angle as the answer, but \\(72\\)° + \\(72\\)° = \\(144\\)°, not \\(180\\)°.",
        "misconceptionId": "G6-OPPOSITE:d17-A"
      },
      {
        "text": "∠BOC = \\(18\\)°",
        "correct": false,
        "feedback": "Chose ∠BOC = \\(18\\)°. Subtracted from a right angle, \\(90\\)° − \\(72\\)° = \\(18\\)°, instead of from the \\(180\\)° on a line.",
        "misconceptionId": "G6-RIGHTASSUME:d17-B"
      },
      {
        "text": "∠BOC = \\(90\\)°",
        "correct": false,
        "feedback": "Chose ∠BOC = \\(90\\)°. Took OC as perpendicular to AB because it looks nearly upright, but the figure is not drawn to scale and \\(90\\)° + \\(72\\)° = \\(162\\)°, not \\(180\\)°. The line gives ∠BOC = \\(180\\)° − \\(72\\)° = \\(108\\)°.",
        "misconceptionId": "G6-RIGHTASSUME:d17-C"
      },
      {
        "text": "∠BOC = \\(108\\)°",
        "correct": true,
        "feedback": "Correct. ∠AOC and ∠BOC are on a straight line, so ∠BOC = \\(180\\)° − \\(72\\)° = \\(108\\)°."
      }
    ],
    "backward": "New in this chapter; no Stage 6 source covers a straight line's \\(180\\)°.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-OPPOSITE:d17-A",
        "description": "Chose ∠BOC = \\(72\\)°",
        "rootCause": "Opposite and Neighbouring Angles Confused (Crossing Lines) — Repeated the given angle as the answer, but \\(72\\)° + \\(72\\)° = \\(144\\)°, not \\(180\\)°.",
        "remediation": "Where two lines cross, opposite angles are equal and neighbouring angles (sharing an arm on a straight line) add to 180°."
      },
      {
        "misconceptionId": "G6-RIGHTASSUME:d17-B",
        "description": "Chose ∠BOC = \\(18\\)°",
        "rootCause": "Right Angle Taken Where None Is Given (Angle Total) — Subtracted from a right angle, \\(90\\)° − \\(72\\)° = \\(18\\)°, instead of from the \\(180\\)° on a line.",
        "remediation": "Use a right angle only when the figure marks it or the words say perpendicular. A straight line is 180°, two right angles, not one."
      },
      {
        "misconceptionId": "G6-RIGHTASSUME:d17-C",
        "description": "Chose ∠BOC = \\(90\\)°",
        "rootCause": "Right Angle Taken Where None Is Given (Angle Total) — Took OC as perpendicular to AB because it looks nearly upright, but the figure is not drawn to scale and \\(90\\)° + \\(72\\)° = \\(162\\)°, not \\(180\\)°.",
        "remediation": "The line gives ∠BOC = \\(180\\)° − \\(72\\)° = \\(108\\)°."
      }
    ]
  },
  {
    "itemId": "d18",
    "order": 18,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "OD bisects ∠POQ. ∠POD = \\(37\\)°. Find ∠POQ.",
    "options": [
      {
        "text": "∠POQ = \\(143\\)°",
        "correct": false,
        "feedback": "Chose ∠POQ = \\(143\\)°. Subtracted from a straight line: \\(180\\)° − \\(37\\)° = \\(143\\)°, but ∠POQ is double the half.",
        "misconceptionId": "G6-BISECT:d18-A"
      },
      {
        "text": "∠POQ = \\(37\\)°",
        "correct": false,
        "feedback": "Chose ∠POQ = \\(37\\)°. Repeated the half as the whole angle: \\(37\\)° is ∠POD, and ∠POQ = \\(37\\)° × \\(2 = 74\\)°.",
        "misconceptionId": "G6-BISECT:d18-B"
      },
      {
        "text": "∠POQ = \\(74\\)°",
        "correct": true,
        "feedback": "Correct. OD halves ∠POQ, so work back by doubling the half: \\(37\\)° × \\(2 = 74\\)°."
      },
      {
        "text": "∠POQ = \\(53\\)°",
        "correct": false,
        "feedback": "Chose ∠POQ = \\(53\\)°. Subtracted from a right angle: \\(90\\)° − \\(37\\)° = \\(53\\)°, but ∠POQ is double the half.",
        "misconceptionId": "G6-RIGHTASSUME:d18-D"
      }
    ],
    "backward": "New in this chapter; no Stage 6 source covers a bisector.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-BISECT:d18-A",
        "description": "Chose ∠POQ = \\(143\\)°",
        "rootCause": "Bisected Angle Halved or Doubled Wrongly (Angle Bisector) — Subtracted from a straight line: \\(180\\)° − \\(37\\)° = \\(143\\)°, but ∠POQ is double the half.",
        "remediation": "A bisector splits an angle into two equal halves: half = whole ÷ 2, and whole = half × 2. Check which one the question gives and which it asks for."
      },
      {
        "misconceptionId": "G6-BISECT:d18-B",
        "description": "Chose ∠POQ = \\(37\\)°",
        "rootCause": "Bisected Angle Halved or Doubled Wrongly (Angle Bisector) — Repeated the half as the whole angle: \\(37\\)° is ∠POD, and ∠POQ = \\(37\\)° × \\(2 = 74\\)°.",
        "remediation": "A bisector splits an angle into two equal halves: half = whole ÷ 2, and whole = half × 2. Check which one the question gives and which it asks for."
      },
      {
        "misconceptionId": "G6-RIGHTASSUME:d18-D",
        "description": "Chose ∠POQ = \\(53\\)°",
        "rootCause": "Right Angle Taken Where None Is Given (Angle Total) — Subtracted from a right angle: \\(90\\)° − \\(37\\)° = \\(53\\)°, but ∠POQ is double the half.",
        "remediation": "Use a right angle only when the figure marks it or the words say perpendicular. A straight line is 180°, two right angles, not one."
      }
    ]
  },
  {
    "itemId": "d19",
    "order": 19,
    "cluster": "C1",
    "clusterName": "Points, lines and the language of angles",
    "question": "A ruler reads \\(1.8\\) cm. How many mm is that?",
    "options": [
      {
        "text": "\\(108\\) mm",
        "correct": false,
        "feedback": "Chose \\(108\\) mm. Read \\(1\\) cm \\(8\\) mm as one hundred and eight: \\(1 × 100 + 8 = 108\\), but \\(1\\) cm is only \\(10\\) mm.",
        "misconceptionId": "G6-INCOMPLETE:d19-A"
      },
      {
        "text": "\\(18\\) mm",
        "correct": true,
        "feedback": "Correct. \\(1\\) cm is \\(10\\) mm, so \\(1.8\\) cm is \\(1.8 × 10 = 18\\) mm."
      },
      {
        "text": "\\(180\\) mm",
        "correct": false,
        "feedback": "Chose \\(180\\) mm. Multiplied by \\(100\\) instead of \\(10\\): \\(1.8 × 100 = 180\\).",
        "misconceptionId": "G6-WRONGOP:d19-C"
      },
      {
        "text": "\\(10\\) mm",
        "correct": false,
        "feedback": "Chose \\(10\\) mm. Converted only the \\(1\\) whole centimetre, \\(1 × 10 = 10\\), and dropped the \\(0.8\\) cm.",
        "misconceptionId": "G6-INCOMPLETE:d19-D"
      }
    ],
    "backward": "From Chapter 5, a decimal times \\(10\\); 6Ml4 from earlier years covers a ruler reading such as \\(1.8\\) cm.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-INCOMPLETE:d19-A",
        "description": "Chose \\(108\\) mm",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Read \\(1\\) cm \\(8\\) mm as one hundred and eight: \\(1 × 100 + 8 = 108\\), but \\(1\\) cm is only \\(10\\) mm.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G6-WRONGOP:d19-C",
        "description": "Chose \\(180\\) mm",
        "rootCause": "Wrong Operation Substituted — Multiplied by \\(100\\) instead of \\(10\\): \\(1.8 × 100 = 180\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:d19-D",
        "description": "Chose \\(10\\) mm",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Converted only the \\(1\\) whole centimetre, \\(1 × 10 = 10\\), and dropped the \\(0.8\\) cm.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "d20",
    "order": 20,
    "cluster": "C4",
    "clusterName": "Intersecting, perpendicular and parallel lines",
    "question": "Two lines cross. Which angles always sum to \\(180\\)°?",
    "options": [
      {
        "text": "Two angles on a straight line",
        "correct": true,
        "feedback": "Correct. Two angles on a straight line fill a half turn, so they always sum to \\(180\\)°."
      },
      {
        "text": "All four angles around a point",
        "correct": false,
        "feedback": "Chose All four angles around a point. Added every angle at the crossing, which makes a complete turn of \\(360\\)°, not \\(180\\)°.",
        "misconceptionId": "G6-TURNS:d20-B"
      },
      {
        "text": "Two opposite angles",
        "correct": false,
        "feedback": "Chose Two opposite angles. Added a pair of equal angles, but opposite angles are equal, so \\(64\\)° + \\(64\\)° = \\(128\\)°, not \\(180\\)°.",
        "misconceptionId": "G6-OPPOSITE:d20-C"
      },
      {
        "text": "Any two of the four angles",
        "correct": false,
        "feedback": "Chose Any two of the four angles. Assumed every pair makes \\(180\\)°, yet an opposite pair of \\(50\\)° and \\(50\\)° gives \\(50\\)° + \\(50\\)° = \\(100\\)°.",
        "misconceptionId": "G6-OPPOSITE:d20-D"
      }
    ],
    "backward": "New in this chapter; no Stage 6 source covers the straight line's \\(180\\)°.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-TURNS:d20-B",
        "description": "Chose All four angles around a point",
        "rootCause": "Turn Given the Wrong Number of Degrees (Angle of a Turn) — Added every angle at the crossing, which makes a complete turn of \\(360\\)°, not \\(180\\)°.",
        "remediation": "A full turn is 360°, a half turn 180°, a quarter turn 90°, a three-quarter turn 270°. A minute hand turns 6° a minute, an hour hand 30° an hour, clockwise."
      },
      {
        "misconceptionId": "G6-OPPOSITE:d20-C",
        "description": "Chose Two opposite angles",
        "rootCause": "Opposite and Neighbouring Angles Confused (Crossing Lines) — Added a pair of equal angles, but opposite angles are equal, so \\(64\\)° + \\(64\\)° = \\(128\\)°, not \\(180\\)°.",
        "remediation": "Where two lines cross, opposite angles are equal and neighbouring angles (sharing an arm on a straight line) add to 180°."
      },
      {
        "misconceptionId": "G6-OPPOSITE:d20-D",
        "description": "Chose Any two of the four angles",
        "rootCause": "Opposite and Neighbouring Angles Confused (Crossing Lines) — Assumed every pair makes \\(180\\)°, yet an opposite pair of \\(50\\)° and \\(50\\)° gives \\(50\\)° + \\(50\\)° = \\(100\\)°.",
        "remediation": "Where two lines cross, opposite angles are equal and neighbouring angles (sharing an arm on a straight line) add to 180°."
      }
    ]
  },
  {
    "itemId": "d21",
    "order": 21,
    "cluster": "C2",
    "clusterName": "Measuring and classifying angles",
    "question": "A right angle is folded in half. How big is each part?",
    "options": [
      {
        "text": "\\(30\\)°",
        "correct": false,
        "feedback": "Chose \\(30\\)°. Divided the right angle into thirds, not halves: \\(90\\)° ÷ \\(3 = 30\\)°.",
        "misconceptionId": "G6-RIGHTASSUME:d21-A"
      },
      {
        "text": "\\(90\\)°",
        "correct": false,
        "feedback": "Chose \\(90\\)°. Took the right angle to be a straight angle and halved that: \\(180\\)° ÷ \\(2 = 90\\)°. A right angle is \\(90\\)°, so each part is \\(90\\)° ÷ \\(2 = 45\\)°.",
        "misconceptionId": "G6-RIGHTASSUME:d21-B"
      },
      {
        "text": "\\(45\\)°",
        "correct": true,
        "feedback": "Correct. Folding in half halves the right angle: \\(90\\)° ÷ \\(2 = 45\\)°."
      },
      {
        "text": "\\(180\\)°",
        "correct": false,
        "feedback": "Chose \\(180\\)°. Doubled the right angle instead of halving it: \\(90\\)° × \\(2 = 180\\)°.",
        "misconceptionId": "G6-OPSWAP:d21-D"
      }
    ],
    "backward": "New in this chapter; no Stage 6 source covers paper folding of angles.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-RIGHTASSUME:d21-A",
        "description": "Chose \\(30\\)°",
        "rootCause": "Right Angle Taken Where None Is Given (Angle Total) — Divided the right angle into thirds, not halves: \\(90\\)° ÷ \\(3 = 30\\)°.",
        "remediation": "Use a right angle only when the figure marks it or the words say perpendicular. A straight line is 180°, two right angles, not one."
      },
      {
        "misconceptionId": "G6-RIGHTASSUME:d21-B",
        "description": "Chose \\(90\\)°",
        "rootCause": "Right Angle Taken Where None Is Given (Angle Total) — Took the right angle to be a straight angle and halved that: \\(180\\)° ÷ \\(2 = 90\\)°.",
        "remediation": "A right angle is \\(90\\)°, so each part is \\(90\\)° ÷ \\(2 = 45\\)°."
      },
      {
        "misconceptionId": "G6-OPSWAP:d21-D",
        "description": "Chose \\(180\\)°",
        "rootCause": "Wrong Operation Substituted — Doubled the right angle instead of halving it: \\(90\\)° × \\(2 = 180\\)°.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "d22",
    "order": 22,
    "cluster": "C5",
    "clusterName": "Constructions and drawing",
    "question": "Which step comes first when bisecting ∠AOB with a compass?",
    "options": [
      {
        "text": "Measure ∠AOB with a protractor",
        "correct": false,
        "feedback": "Chose Measure ∠AOB with a protractor. Used a protractor where a compass is named, but this construction needs no measuring.",
        "misconceptionId": "G6-CONSTRUCT:d22-A"
      },
      {
        "text": "Join O to the point where two arcs cross",
        "correct": false,
        "feedback": "Chose Join O to the point where two arcs cross. Joined the last step first, but the crossing point does not exist until the arcs are made.",
        "misconceptionId": "G6-CONSTRUCT:d22-B"
      },
      {
        "text": "Put the compass point on A and mark an arc through O",
        "correct": false,
        "feedback": "Chose Put the compass point on A and mark an arc through O. Centred the arc on an end letter instead of the vertex, but the arcs must be centred on O.",
        "misconceptionId": "G6-CONSTRUCT:d22-C"
      },
      {
        "text": "Put the compass point on O and mark an arc across both arms",
        "correct": true,
        "feedback": "Correct. The first step centres the compass on the vertex O and cuts both arms with one arc."
      }
    ],
    "backward": "New in this chapter; no Stage 6 source covers compass constructions.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-CONSTRUCT:d22-A",
        "description": "Chose Measure ∠AOB with a protractor",
        "rootCause": "Construction Step Misused (Compass Arcs on an Angle) — Used a protractor where a compass is named, but this construction needs no measuring.",
        "remediation": "The compass point stays on the centre and the setting is the distance to the pencil. Equal arcs from both ends of a segment give 60°; wider equal arcs from two marks give a perpendicular or a bisector."
      },
      {
        "misconceptionId": "G6-CONSTRUCT:d22-B",
        "description": "Chose Join O to the point where two arcs cross",
        "rootCause": "Construction Step Misused (Compass Arcs on an Angle) — Joined the last step first, but the crossing point does not exist until the arcs are made.",
        "remediation": "The compass point stays on the centre and the setting is the distance to the pencil. Equal arcs from both ends of a segment give 60°; wider equal arcs from two marks give a perpendicular or a bisector."
      },
      {
        "misconceptionId": "G6-CONSTRUCT:d22-C",
        "description": "Chose Put the compass point on A and mark an arc through O",
        "rootCause": "Construction Step Misused (Compass Arcs on an Angle) — Centred the arc on an end letter instead of the vertex, but the arcs must be centred on O.",
        "remediation": "The compass point stays on the centre and the setting is the distance to the pencil. Equal arcs from both ends of a segment give 60°; wider equal arcs from two marks give a perpendicular or a bisector."
      }
    ]
  },
  {
    "itemId": "d23",
    "order": 23,
    "cluster": "C3",
    "clusterName": "Angles at a point, on a line, in a triangle and in a quadrilateral",
    "question": "Angles of a triangle: \\(a + 47\\)° + \\(85\\)° = \\(180\\)°. Find a.",
    "options": [
      {
        "text": "\\(a = 48\\)°",
        "correct": true,
        "feedback": "Correct. The angles of a triangle sum to \\(180\\)°, so \\(a = 180\\)° − \\(47\\)° − \\(85\\)° = \\(48\\)°."
      },
      {
        "text": "\\(a = 132\\)°",
        "correct": false,
        "feedback": "Chose \\(a = 132\\)°. Added the two given angles, \\(47\\)° + \\(85\\)° = \\(132\\)°, instead of subtracting them from \\(180\\)°.",
        "misconceptionId": "G6-OPSWAP:d23-B"
      },
      {
        "text": "\\(a = 142\\)°",
        "correct": false,
        "feedback": "Chose \\(a = 142\\)°. Took away \\(85\\)° but then added \\(47\\)° back: \\(180\\)° − \\(85\\)° = \\(95\\)°, then \\(95\\)° + \\(47\\)° = \\(142\\)°. Both given angles come off the \\(180\\)°, so \\(a = 180\\)° − \\(47\\)° − \\(85\\)° = \\(48\\)°.",
        "misconceptionId": "G6-OTHER:d23-C"
      },
      {
        "text": "\\(a = 95\\)°",
        "correct": false,
        "feedback": "Chose \\(a = 95\\)°. Subtracted only \\(85\\)° from \\(180\\)°, so \\(180\\)° − \\(85\\)° = \\(95\\)°, and stopped before taking away \\(47\\)°.",
        "misconceptionId": "G6-INCOMPLETE:d23-D"
      }
    ],
    "backward": "The \\(180\\)° angle sum of a triangle is new in this chapter, as the Class VI book does not teach it, so it is declared an extension, not taken from 6Gs6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-OPSWAP:d23-B",
        "description": "Chose \\(a = 132\\)°",
        "rootCause": "Wrong Operation Substituted — Added the two given angles, \\(47\\)° + \\(85\\)° = \\(132\\)°, instead of subtracting them from \\(180\\)°.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G6-OTHER:d23-C",
        "description": "Chose \\(a = 142\\)°",
        "rootCause": "Not Yet Grouped (Grade 6) — Took away \\(85\\)° but then added \\(47\\)° back: \\(180\\)° − \\(85\\)° = \\(95\\)°, then \\(95\\)° + \\(47\\)° = \\(142\\)°.",
        "remediation": "Both given angles come off the \\(180\\)°, so \\(a = 180\\)° − \\(47\\)° − \\(85\\)° = \\(48\\)°."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:d23-D",
        "description": "Chose \\(a = 95\\)°",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Subtracted only \\(85\\)° from \\(180\\)°, so \\(180\\)° − \\(85\\)° = \\(95\\)°, and stopped before taking away \\(47\\)°.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "d24",
    "order": 24,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "OD bisects ∠POQ = \\(134\\)°. Find ∠POD.",
    "options": [
      {
        "text": "\\(134\\)°",
        "correct": false,
        "feedback": "Chose \\(134\\)°. Read the bisector as the whole angle: ∠POD is only half of it, \\(134\\)° ÷ \\(2 = 67\\)°.",
        "misconceptionId": "G6-BISECT:d24-A"
      },
      {
        "text": "\\(67\\)°",
        "correct": true,
        "feedback": "Correct. A bisector halves the angle: \\(134\\)° ÷ \\(2 = 67\\)°."
      },
      {
        "text": "\\(46\\)°",
        "correct": false,
        "feedback": "Chose \\(46\\)°. Subtracted from a straight line: \\(180\\)° − \\(134\\)° = \\(46\\)°, which is the angle left on the line, not half of ∠POQ.",
        "misconceptionId": "G6-BISECT:d24-C"
      },
      {
        "text": "\\(44\\)°",
        "correct": false,
        "feedback": "Chose \\(44\\)°. Took a right angle away: \\(134\\)° − \\(90\\)° = \\(44\\)°, but a bisector halves the angle.",
        "misconceptionId": "G6-RIGHTASSUME:d24-D"
      }
    ],
    "backward": "New in this chapter; no Stage 6 source covers a bisector.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-BISECT:d24-A",
        "description": "Chose \\(134\\)°",
        "rootCause": "Bisected Angle Halved or Doubled Wrongly (Angle Bisector) — Read the bisector as the whole angle: ∠POD is only half of it, \\(134\\)° ÷ \\(2 = 67\\)°.",
        "remediation": "A bisector splits an angle into two equal halves: half = whole ÷ 2, and whole = half × 2. Check which one the question gives and which it asks for."
      },
      {
        "misconceptionId": "G6-BISECT:d24-C",
        "description": "Chose \\(46\\)°",
        "rootCause": "Bisected Angle Halved or Doubled Wrongly (Angle Bisector) — Subtracted from a straight line: \\(180\\)° − \\(134\\)° = \\(46\\)°, which is the angle left on the line, not half of ∠POQ.",
        "remediation": "A bisector splits an angle into two equal halves: half = whole ÷ 2, and whole = half × 2. Check which one the question gives and which it asks for."
      },
      {
        "misconceptionId": "G6-RIGHTASSUME:d24-D",
        "description": "Chose \\(44\\)°",
        "rootCause": "Right Angle Taken Where None Is Given (Angle Total) — Took a right angle away: \\(134\\)° − \\(90\\)° = \\(44\\)°, but a bisector halves the angle.",
        "remediation": "Use a right angle only when the figure marks it or the words say perpendicular. A straight line is 180°, two right angles, not one."
      }
    ]
  }
];

const recheckItems = [
  {
    "itemId": "r1",
    "order": 1,
    "cluster": "C1",
    "clusterName": "Points, lines and the language of angles",
    "question": "An eraser is \\(6.4\\) cm long. Which length is the same?",
    "options": [
      {
        "text": "\\(6.4\\) mm",
        "correct": false,
        "feedback": "Chose \\(6.4\\) mm. Kept the number \\(6.4\\) and only swapped the unit for mm, but each cm holds \\(10\\) mm, so the number must grow.",
        "misconceptionId": "G6-INCOMPLETE:r1-A"
      },
      {
        "text": "\\(60\\) mm",
        "correct": false,
        "feedback": "Chose \\(60\\) mm. Changed the \\(6\\) cm to \\(6 × 10 = 60\\) mm and left out the \\(4\\) mm that come after the point.",
        "misconceptionId": "G6-INCOMPLETE:r1-B"
      },
      {
        "text": "\\(100\\) mm",
        "correct": false,
        "feedback": "Chose \\(100\\) mm. Read the \\(0.4\\) cm as \\(40\\) mm, as if the \\(4\\) stood for forty: \\(6 × 10 = 60\\) and \\(60 + 40 = 100\\), but \\(0.4\\) cm is only \\(4\\) mm.",
        "misconceptionId": "G6-INCOMPLETE:r1-C"
      },
      {
        "text": "\\(64\\) mm",
        "correct": true,
        "feedback": "Correct. \\(1\\) cm is \\(10\\) mm, so \\(6.4\\) cm is \\(6.4 × 10 = 64\\) mm."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for changing a length in cm with a decimal into mm.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-INCOMPLETE:r1-A",
        "description": "Chose \\(6.4\\) mm",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Kept the number \\(6.4\\) and only swapped the unit for mm, but each cm holds \\(10\\) mm, so the number must grow.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:r1-B",
        "description": "Chose \\(60\\) mm",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Changed the \\(6\\) cm to \\(6 × 10 = 60\\) mm and left out the \\(4\\) mm that come after the point.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:r1-C",
        "description": "Chose \\(100\\) mm",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Read the \\(0.4\\) cm as \\(40\\) mm, as if the \\(4\\) stood for forty: \\(6 × 10 = 60\\) and \\(60 + 40 = 100\\), but \\(0.4\\) cm is only \\(4\\) mm.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "r2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Intersecting, perpendicular and parallel lines",
    "question": "In the figure, two lines cross. Which equation must be true?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 259.603 278.751\" width=\"259.603\" height=\"278.751\" role=\"img\" aria-label=\"2 straight lines through the point O, so 4 rays in all, named OA, OC, OB, OD; marked: a between the first and second rays; b between the second and third rays; c between the third and fourth rays. The figure is not drawn to scale.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>2 straight lines through the point O, so 4 rays in all, named OA, OC, OB, OD; marked: a between the first and second rays; b between the second and third rays; c between the third and fourth rays. The figure is not drawn to scale.</title>\n<line class=\"ray\" x1=\"129.802\" y1=\"139.376\" x2=\"199.603\" y2=\"99.076\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"129.802\" y1=\"139.376\" x2=\"115.806\" y2=\"60\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"129.802\" y1=\"139.376\" x2=\"60\" y2=\"179.676\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"129.802\" y1=\"139.376\" x2=\"143.798\" y2=\"218.751\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<text class=\"point-name\" x=\"210.862\" y=\"92.576\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"17\" font-weight=\"bold\" fill=\"#1f2937\">A</text>\n<text class=\"point-name\" x=\"113.548\" y=\"47.197\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"17\" font-weight=\"bold\" fill=\"#1f2937\">C</text>\n<text class=\"point-name\" x=\"48.742\" y=\"186.176\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"17\" font-weight=\"bold\" fill=\"#1f2937\">B</text>\n<text class=\"point-name\" x=\"146.055\" y=\"231.554\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"17\" font-weight=\"bold\" fill=\"#1f2937\">D</text>\n<text class=\"point-name\" x=\"139.699\" y=\"143.99\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"17\" font-weight=\"bold\" fill=\"#1f2937\">O</text>\n<path class=\"angle-arc\" d=\"M 153.444 125.726 A 27.3 27.3 0 0 0 125.061 112.49\" fill=\"none\" stroke=\"#051230\" stroke-width=\"2.4\" stroke-dasharray=\"7 4\"/>\n<text class=\"angle-label\" x=\"147.422\" y=\"101.588\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">a</text>\n<path class=\"angle-arc\" d=\"M 125.061 112.49 A 27.3 27.3 0 0 0 106.159 153.026\" fill=\"none\" stroke=\"#051230\" stroke-width=\"2.4\" stroke-dasharray=\"7 4\"/>\n<text class=\"angle-label\" x=\"91.927\" y=\"121.714\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">b</text>\n<path class=\"angle-arc\" d=\"M 106.159 153.026 A 27.3 27.3 0 0 0 134.542 166.261\" fill=\"none\" stroke=\"#051230\" stroke-width=\"2.4\" stroke-dasharray=\"7 4\"/>\n<text class=\"angle-label\" x=\"112.181\" y=\"177.163\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">c</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(a + c = 180\\)°",
        "correct": false,
        "feedback": "Chose \\(a + c = 180\\)°. Paired a with c, the angle opposite it, but opposite angles are equal, so with \\(a = 50\\)° the pair gives \\(50\\)° + \\(50\\)° = \\(100\\)°.",
        "misconceptionId": "G6-OPPOSITE:r2-A"
      },
      {
        "text": "\\(a + b = 180\\)°",
        "correct": true,
        "feedback": "Correct. a and b sit side by side on the straight line AB, so \\(a + b = 180\\)° for any crossing."
      },
      {
        "text": "\\(a = b\\)",
        "correct": false,
        "feedback": "Chose \\(a = b\\). Took the neighbouring angles a and b as equal, but they share a straight line, so \\(a = 50\\)° makes \\(b = 180\\)° − \\(50\\)° = \\(130\\)°.",
        "misconceptionId": "G6-OPPOSITE:r2-C"
      },
      {
        "text": "\\(a + b = 360\\)°",
        "correct": false,
        "feedback": "Chose \\(a + b = 360\\)°. Used the complete turn for two angles, but a and b together fill only a straight line, a half turn of \\(180\\)°.",
        "misconceptionId": "G6-BISECT:r2-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding which angles sum to \\(180\\)°.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-OPPOSITE:r2-A",
        "description": "Chose \\(a + c = 180\\)°",
        "rootCause": "Opposite and Neighbouring Angles Confused (Crossing Lines) — Paired a with c, the angle opposite it, but opposite angles are equal, so with \\(a = 50\\)° the pair gives \\(50\\)° + \\(50\\)° = \\(100\\)°.",
        "remediation": "Where two lines cross, opposite angles are equal and neighbouring angles (sharing an arm on a straight line) add to 180°."
      },
      {
        "misconceptionId": "G6-OPPOSITE:r2-C",
        "description": "Chose \\(a = b\\)",
        "rootCause": "Opposite and Neighbouring Angles Confused (Crossing Lines) — Took the neighbouring angles a and b as equal, but they share a straight line, so \\(a = 50\\)° makes \\(b = 180\\)° − \\(50\\)° = \\(130\\)°.",
        "remediation": "Where two lines cross, opposite angles are equal and neighbouring angles (sharing an arm on a straight line) add to 180°."
      },
      {
        "misconceptionId": "G6-BISECT:r2-D",
        "description": "Chose \\(a + b = 360\\)°",
        "rootCause": "Bisected Angle Halved or Doubled Wrongly (Angle Bisector) — Used the complete turn for two angles, but a and b together fill only a straight line, a half turn of \\(180\\)°.",
        "remediation": "A bisector splits an angle into two equal halves: half = whole ÷ 2, and whole = half × 2. Check which one the question gives and which it asks for."
      }
    ]
  },
  {
    "itemId": "r3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Measuring and classifying angles",
    "question": "Fold a card's \\(130\\)° corner so its edges meet. Find each angle.",
    "options": [
      {
        "text": "\\(65\\)°",
        "correct": true,
        "feedback": "Correct. Folding so the edges meet halves the corner: \\(130\\)° ÷ \\(2 = 65\\)°."
      },
      {
        "text": "\\(45\\)°",
        "correct": false,
        "feedback": "Chose \\(45\\)°. Gave the angle from folding a square's right-angle corner, \\(90\\)° ÷ \\(2 = 45\\)°, instead of halving this \\(130\\)° corner.",
        "misconceptionId": "G6-OPSWAP:r3-B"
      },
      {
        "text": "\\(40\\)°",
        "correct": false,
        "feedback": "Chose \\(40\\)°. Took the crease to make a right angle with an edge and cut that off the corner: \\(130\\)° − \\(90\\)° = \\(40\\)°. The crease halves the corner, so each angle is \\(130\\)° ÷ \\(2 = 65\\)°.",
        "misconceptionId": "G6-RIGHTASSUME:r3-C"
      },
      {
        "text": "\\(130\\)°",
        "correct": false,
        "feedback": "Chose \\(130\\)°. Gave the whole corner as if the fold left it in one piece, but the crease splits \\(130\\)° into two equal angles.",
        "misconceptionId": "G6-BISECT:r3-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for folding a right angle in half.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-OPSWAP:r3-B",
        "description": "Chose \\(45\\)°",
        "rootCause": "Wrong Operation Substituted — Gave the angle from folding a square's right-angle corner, \\(90\\)° ÷ \\(2 = 45\\)°, instead of halving this \\(130\\)° corner.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G6-RIGHTASSUME:r3-C",
        "description": "Chose \\(40\\)°",
        "rootCause": "Right Angle Taken Where None Is Given (Angle Total) — Took the crease to make a right angle with an edge and cut that off the corner: \\(130\\)° − \\(90\\)° = \\(40\\)°.",
        "remediation": "The crease halves the corner, so each angle is \\(130\\)° ÷ \\(2 = 65\\)°."
      },
      {
        "misconceptionId": "G6-BISECT:r3-D",
        "description": "Chose \\(130\\)°",
        "rootCause": "Bisected Angle Halved or Doubled Wrongly (Angle Bisector) — Gave the whole corner as if the fold left it in one piece, but the crease splits \\(130\\)° into two equal angles.",
        "remediation": "A bisector splits an angle into two equal halves: half = whole ÷ 2, and whole = half × 2. Check which one the question gives and which it asks for."
      }
    ]
  },
  {
    "itemId": "r4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Constructions and drawing",
    "question": "To halve ∠APB with compass arcs, what is done first?",
    "options": [
      {
        "text": "Mark two equal arcs that cross, centred where an arc cuts the arms",
        "correct": false,
        "feedback": "Chose Mark two equal arcs that cross, centred where an arc cuts the arms. Did the second step first: those arcs are centred on the points that the first arc makes, so they cannot come before it.",
        "misconceptionId": "G6-CONSTRUCT:r4-A"
      },
      {
        "text": "Join A to B and mark the mid-point of AB",
        "correct": false,
        "feedback": "Chose Join A to B and mark the mid-point of AB. Halved the segment between the arm ends, as when bisecting a segment, but A and B can be any distance from P, so that mid-point lies on the bisector only when PA = PB.",
        "misconceptionId": "G6-RAYLINE:r4-B"
      },
      {
        "text": "Put the compass point on P and mark one arc across both arms",
        "correct": true,
        "feedback": "Correct. The first step centres the compass on the vertex P and cuts both arms with one arc; the crossing arcs come after it."
      },
      {
        "text": "Rule a line from P through the middle of the angle by eye",
        "correct": false,
        "feedback": "Chose Rule a line from P through the middle of the angle by eye. Judged the halfway direction by eye, but a bisector runs through the point where two equal arcs cross, which the eye cannot fix.",
        "misconceptionId": "G6-CONSTRUCT:r4-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the first step of bisecting an angle.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-CONSTRUCT:r4-A",
        "description": "Chose Mark two equal arcs that cross, centred where an arc cuts the arms",
        "rootCause": "Construction Step Misused (Compass Arcs on an Angle) — Did the second step first: those arcs are centred on the points that the first arc makes, so they cannot come before it.",
        "remediation": "The compass point stays on the centre and the setting is the distance to the pencil. Equal arcs from both ends of a segment give 60°; wider equal arcs from two marks give a perpendicular or a bisector."
      },
      {
        "misconceptionId": "G6-RAYLINE:r4-B",
        "description": "Chose Join A to B and mark the mid-point of AB",
        "rootCause": "Ray, Line and Segment Confused (End Points of a Shape) — Halved the segment between the arm ends, as when bisecting a segment, but A and B can be any distance from P, so that mid-point lies on the bisector only when PA = PB.",
        "remediation": "A segment stops at both end points, a ray starts at one point and goes on forever one way, a line goes on forever both ways. A closed curve has no ends."
      },
      {
        "misconceptionId": "G6-CONSTRUCT:r4-D",
        "description": "Chose Rule a line from P through the middle of the angle by eye",
        "rootCause": "Construction Step Misused (Compass Arcs on an Angle) — Judged the halfway direction by eye, but a bisector runs through the point where two equal arcs cross, which the eye cannot fix.",
        "remediation": "The compass point stays on the centre and the setting is the distance to the pencil. Equal arcs from both ends of a segment give 60°; wider equal arcs from two marks give a perpendicular or a bisector."
      }
    ]
  },
  {
    "itemId": "r5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Angles at a point, on a line, in a triangle and in a quadrilateral",
    "question": "Triangle ABC: ∠A + ∠B + ∠C = \\(180\\)°, ∠\\(A = 64\\)°, ∠\\(B = 74\\)°. Find ∠C.",
    "options": [
      {
        "text": "∠C = \\(60\\)°",
        "correct": false,
        "feedback": "Chose ∠C = \\(60\\)°. Shared \\(180\\)° equally among the three angles, \\(180\\)° ÷ \\(3 = 60\\)°, as if every triangle had three equal angles; here \\(64\\)° and \\(74\\)° are not equal.",
        "misconceptionId": "G6-CONSTRUCT:r5-A"
      },
      {
        "text": "∠C = \\(42\\)°",
        "correct": true,
        "feedback": "Correct. The angles of a triangle sum to \\(180\\)°, so ∠C = \\(180\\)° − \\(64\\)° − \\(74\\)° = \\(42\\)°."
      },
      {
        "text": "∠C = \\(64\\)°",
        "correct": false,
        "feedback": "Chose ∠C = \\(64\\)°. Took ∠C to equal ∠A, as if the triangle had two equal angles, but \\(64\\)° + \\(74\\)° + \\(64\\)° = \\(202\\)°, not \\(180\\)°.",
        "misconceptionId": "G6-ANGLESUM:r5-C"
      },
      {
        "text": "∠C = \\(116\\)°",
        "correct": false,
        "feedback": "Chose ∠C = \\(116\\)°. Took away only ∠A, \\(180\\)° − \\(64\\)° = \\(116\\)°, and stopped before taking away ∠B; both given angles come off the \\(180\\)°.",
        "misconceptionId": "G6-INCOMPLETE:r5-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the third angle of a triangle.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-CONSTRUCT:r5-A",
        "description": "Chose ∠C = \\(60\\)°",
        "rootCause": "Construction Step Misused (Compass Arcs on an Angle) — Shared \\(180\\)° equally among the three angles, \\(180\\)° ÷ \\(3 = 60\\)°, as if every triangle had three equal angles; here \\(64\\)° and \\(74\\)° are not equal.",
        "remediation": "The compass point stays on the centre and the setting is the distance to the pencil. Equal arcs from both ends of a segment give 60°; wider equal arcs from two marks give a perpendicular or a bisector."
      },
      {
        "misconceptionId": "G6-ANGLESUM:r5-C",
        "description": "Chose ∠C = \\(64\\)°",
        "rootCause": "Angle Total Used Wrongly (Line, Point, Triangle, Quadrilateral) — Took ∠C to equal ∠A, as if the triangle had two equal angles, but \\(64\\)° + \\(74\\)° + \\(64\\)° = \\(202\\)°, not \\(180\\)°.",
        "remediation": "Angles on a straight line add to 180°, round a point to 360°, in a triangle to 180° and in a quadrilateral to 360°. Take every given angle off the right total."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:r5-D",
        "description": "Chose ∠C = \\(116\\)°",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Took away only ∠A, \\(180\\)° − \\(64\\)° = \\(116\\)°, and stopped before taking away ∠B; both given angles come off the \\(180\\)°.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "r6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "In the figure, ∠AOB = \\(152\\)°. Find \\(x\\).<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 250.222 192.443\" width=\"250.222\" height=\"192.443\" role=\"img\" aria-label=\"3 rays from the point O, drawn in order round it and named OA, OC, OB; marked: x between the first and second rays; x between the second and third rays. The figure is not drawn to scale.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>3 rays from the point O, drawn in order round it and named OA, OC, OB; marked: x between the first and second rays; x between the second and third rays. The figure is not drawn to scale.</title>\n<line class=\"ray\" x1=\"109.622\" y1=\"132.443\" x2=\"190.222\" y2=\"132.443\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"109.622\" y1=\"132.443\" x2=\"144.955\" y2=\"60\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"109.622\" y1=\"132.443\" x2=\"60\" y2=\"68.929\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<text class=\"point-name\" x=\"203.222\" y=\"132.443\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"17\" font-weight=\"bold\" fill=\"#1f2937\">A</text>\n<text class=\"point-name\" x=\"150.654\" y=\"48.316\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"17\" font-weight=\"bold\" fill=\"#1f2937\">C</text>\n<text class=\"point-name\" x=\"51.996\" y=\"58.685\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"17\" font-weight=\"bold\" fill=\"#1f2937\">B</text>\n<text class=\"point-name\" x=\"104.835\" y=\"142.258\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"17\" font-weight=\"bold\" fill=\"#1f2937\">O</text>\n<path class=\"angle-arc\" d=\"M 136.922 132.443 A 27.3 27.3 0 0 0 121.59 107.906\" fill=\"none\" stroke=\"#051230\" stroke-width=\"2.4\" stroke-dasharray=\"7 4\"/>\n<text class=\"angle-label\" x=\"145.281\" y=\"110.161\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">x</text>\n<path class=\"angle-arc\" d=\"M 121.59 107.906 A 27.3 27.3 0 0 0 92.815 110.93\" fill=\"none\" stroke=\"#051230\" stroke-width=\"2.4\" stroke-dasharray=\"7 4\"/>\n<text class=\"angle-label\" x=\"105.274\" y=\"91.071\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">x</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(x = 152\\)°",
        "correct": false,
        "feedback": "Chose \\(x = 152\\)°. Gave the whole of ∠AOB to one mark: the two angles marked \\(x\\) share \\(152\\)° between them, so \\(x = 152\\)° ÷ \\(2 = 76\\)°.",
        "misconceptionId": "G6-NUMLINE:r6-A"
      },
      {
        "text": "\\(x = 38\\)°",
        "correct": false,
        "feedback": "Chose \\(x = 38\\)°. Halved twice, splitting each marked angle again: \\(152\\)° ÷ \\(2 = 76\\)° and \\(76\\)° ÷ \\(2 = 38\\)°, but two equal marks need only one halving.",
        "misconceptionId": "G6-BISECT:r6-B"
      },
      {
        "text": "\\(x = 104\\)°",
        "correct": false,
        "feedback": "Chose \\(x = 104\\)°. Halved the reflex angle outside the arms: \\(360\\)° − \\(152\\)° = \\(208\\)° and \\(208\\)° ÷ \\(2 = 104\\)°, but the marks sit inside ∠AOB, so \\(x = 76\\)°.",
        "misconceptionId": "G6-ANGLENAME:r6-C"
      },
      {
        "text": "\\(x = 76\\)°",
        "correct": true,
        "feedback": "Correct. The two angles marked \\(x\\) are equal and together fill ∠AOB, so \\(x = 152\\)° ÷ \\(2 = 76\\)°."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for halving a bisected angle.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-NUMLINE:r6-A",
        "description": "Chose \\(x = 152\\)°",
        "rootCause": "Number Line Reading Error — Gave the whole of ∠AOB to one mark: the two angles marked \\(x\\) share \\(152\\)° between them, so \\(x = 152\\)° ÷ \\(2 = 76\\)°.",
        "remediation": "Work out how much one gap between marks is worth, then count the gaps from a labelled number."
      },
      {
        "misconceptionId": "G6-BISECT:r6-B",
        "description": "Chose \\(x = 38\\)°",
        "rootCause": "Bisected Angle Halved or Doubled Wrongly (Angle Bisector) — Halved twice, splitting each marked angle again: \\(152\\)° ÷ \\(2 = 76\\)° and \\(76\\)° ÷ \\(2 = 38\\)°, but two equal marks need only one halving.",
        "remediation": "A bisector splits an angle into two equal halves: half = whole ÷ 2, and whole = half × 2. Check which one the question gives and which it asks for."
      },
      {
        "misconceptionId": "G6-ANGLENAME:r6-C",
        "description": "Chose \\(x = 104\\)°",
        "rootCause": "Angle Named With the Wrong Vertex (Middle Letter) — Halved the reflex angle outside the arms: \\(360\\)° − \\(152\\)° = \\(208\\)° and \\(208\\)° ÷ \\(2 = 104\\)°, but the marks sit inside ∠AOB, so \\(x = 76\\)°.",
        "remediation": "In ∠ABC the middle letter B is the vertex and BA, BC are the arms. The two arm letters may be swapped, but the vertex always stays in the middle."
      }
    ]
  },
  {
    "itemId": "r7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Points, lines and the language of angles",
    "question": "Rays BQ and BD start at B. Name the angle between them.",
    "options": [
      {
        "text": "∠BDQ",
        "correct": false,
        "feedback": "Chose ∠BDQ. Sorted the letters B, D, Q into alphabetical order, which puts D in the middle instead of the vertex B.",
        "misconceptionId": "G6-ANGLENAME:r7-A"
      },
      {
        "text": "∠QDB",
        "correct": false,
        "feedback": "Chose ∠QDB. Wrote the two arm ends first and the vertex B last, so D became the middle letter.",
        "misconceptionId": "G6-ANGLENAME:r7-B"
      },
      {
        "text": "∠QBD",
        "correct": true,
        "feedback": "Correct. Both rays start at B, so B is the vertex and goes in the middle: ∠QBD."
      },
      {
        "text": "∠BQD",
        "correct": false,
        "feedback": "Chose ∠BQD. Copied the ray name BQ as it is and added D after it, which puts Q, an arm end, in the middle.",
        "misconceptionId": "G6-RAYLINE:r7-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for naming an angle from its vertex and arms.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-ANGLENAME:r7-A",
        "description": "Chose ∠BDQ",
        "rootCause": "Angle Named With the Wrong Vertex (Middle Letter) — Sorted the letters B, D, Q into alphabetical order, which puts D in the middle instead of the vertex B.",
        "remediation": "In ∠ABC the middle letter B is the vertex and BA, BC are the arms. The two arm letters may be swapped, but the vertex always stays in the middle."
      },
      {
        "misconceptionId": "G6-ANGLENAME:r7-B",
        "description": "Chose ∠QDB",
        "rootCause": "Angle Named With the Wrong Vertex (Middle Letter) — Wrote the two arm ends first and the vertex B last, so D became the middle letter.",
        "remediation": "In ∠ABC the middle letter B is the vertex and BA, BC are the arms. The two arm letters may be swapped, but the vertex always stays in the middle."
      },
      {
        "misconceptionId": "G6-RAYLINE:r7-D",
        "description": "Chose ∠BQD",
        "rootCause": "Ray, Line and Segment Confused (End Points of a Shape) — Copied the ray name BQ as it is and added D after it, which puts Q, an arm end, in the middle.",
        "remediation": "A segment stops at both end points, a ray starts at one point and goes on forever one way, a line goes on forever both ways. A closed curve has no ends."
      }
    ]
  },
  {
    "itemId": "r8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Intersecting, perpendicular and parallel lines",
    "question": "The figure shows perpendicular lines PQ and AB. How many right angles?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 271.478 271.478\" width=\"271.478\" height=\"271.478\" role=\"img\" aria-label=\"2 straight lines through the point O, so 4 rays in all, named OP, OA, OQ, OB; marked: a right-angle square between the first and second rays. The figure is not drawn to scale.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>2 straight lines through the point O, so 4 rays in all, named OP, OA, OQ, OB; marked: a right-angle square between the first and second rays. The figure is not drawn to scale.</title>\n<line class=\"ray\" x1=\"135.739\" y1=\"135.739\" x2=\"211.478\" y2=\"108.172\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"135.739\" y1=\"135.739\" x2=\"108.172\" y2=\"60\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"135.739\" y1=\"135.739\" x2=\"60\" y2=\"163.306\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"135.739\" y1=\"135.739\" x2=\"163.306\" y2=\"211.478\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<text class=\"point-name\" x=\"223.694\" y=\"103.726\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"17\" font-weight=\"bold\" fill=\"#1f2937\">P</text>\n<text class=\"point-name\" x=\"103.726\" y=\"47.784\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"17\" font-weight=\"bold\" fill=\"#1f2937\">A</text>\n<text class=\"point-name\" x=\"47.784\" y=\"167.752\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"17\" font-weight=\"bold\" fill=\"#1f2937\">Q</text>\n<text class=\"point-name\" x=\"167.752\" y=\"223.694\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"17\" font-weight=\"bold\" fill=\"#1f2937\">B</text>\n<text class=\"point-name\" x=\"145.636\" y=\"140.354\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"17\" font-weight=\"bold\" fill=\"#1f2937\">O</text>\n<path class=\"right-angle\" d=\"M 146.978 131.649 L 142.887 120.41 L 131.649 124.501\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2\"/>\n</svg></div>",
    "options": [
      {
        "text": "Four right angles",
        "correct": true,
        "feedback": "Correct. ∠POA = \\(90\\)°; the two angles beside it on the straight lines are \\(180\\)° − \\(90\\)° = \\(90\\)°, and the angle opposite it is \\(90\\)°, so all four angles at O are right angles."
      },
      {
        "text": "Two right angles",
        "correct": false,
        "feedback": "Chose Two right angles. Used opposite angles only: the marked angle and the one opposite it, missing the two beside it, each \\(180\\)° − \\(90\\)° = \\(90\\)°.",
        "misconceptionId": "G6-OPPOSITE:r8-B"
      },
      {
        "text": "Three right angles",
        "correct": false,
        "feedback": "Chose Three right angles. Counted round from OP to OA, OA to OQ and OQ to OB, and stopped at the last ray, missing the angle between OB and OP that closes the turn.",
        "misconceptionId": "G6-RAYLINE:r8-C"
      },
      {
        "text": "One right angle",
        "correct": false,
        "feedback": "Chose One right angle. Counted only the angle with the square mark, but perpendicular lines make a right angle in every corner where they cross.",
        "misconceptionId": "G6-PARPERP:r8-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the angles at perpendicular lines.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-OPPOSITE:r8-B",
        "description": "Chose Two right angles",
        "rootCause": "Opposite and Neighbouring Angles Confused (Crossing Lines) — Used opposite angles only: the marked angle and the one opposite it, missing the two beside it, each \\(180\\)° − \\(90\\)° = \\(90\\)°.",
        "remediation": "Where two lines cross, opposite angles are equal and neighbouring angles (sharing an arm on a straight line) add to 180°."
      },
      {
        "misconceptionId": "G6-RAYLINE:r8-C",
        "description": "Chose Three right angles",
        "rootCause": "Ray, Line and Segment Confused (End Points of a Shape) — Counted round from OP to OA, OA to OQ and OQ to OB, and stopped at the last ray, missing the angle between OB and OP that closes the turn.",
        "remediation": "A segment stops at both end points, a ray starts at one point and goes on forever one way, a line goes on forever both ways. A closed curve has no ends."
      },
      {
        "misconceptionId": "G6-PARPERP:r8-D",
        "description": "Chose One right angle",
        "rootCause": "Parallel and Perpendicular Lines Confused — Counted only the angle with the square mark, but perpendicular lines make a right angle in every corner where they cross.",
        "remediation": "Parallel lines never meet, however far they go (AB ∥ CD). Perpendicular lines meet at a right angle (AB ⊥ CD) and make four right angles where they cross."
      }
    ]
  },
  {
    "itemId": "r9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Measuring and classifying angles",
    "question": "A wheel makes a half turn. Through what angle does it turn?",
    "options": [
      {
        "text": "a \\(45\\)° turn",
        "correct": false,
        "feedback": "Chose a \\(45\\)° turn. Halved a right angle instead of a complete turn: \\(90\\)° ÷ \\(2 = 45\\)°, but a half turn is half of \\(360\\)°.",
        "misconceptionId": "G6-RIGHTASSUME:r9-A"
      },
      {
        "text": "a \\(90\\)° turn",
        "correct": false,
        "feedback": "Chose a \\(90\\)° turn. Took the complete turn as a straight angle of \\(180\\)° and halved that: \\(180\\)° ÷ \\(2 = 90\\)°, but a complete turn is \\(360\\)°.",
        "misconceptionId": "G6-BISECT:r9-B"
      },
      {
        "text": "a \\(180\\)° turn",
        "correct": true,
        "feedback": "Correct. A complete turn is \\(360\\)°, so a half turn is \\(360\\)° ÷ \\(2 = 180\\)°."
      },
      {
        "text": "a \\(360\\)° turn",
        "correct": false,
        "feedback": "Chose a \\(360\\)° turn. Gave the whole turn and never halved it, though the wheel goes only half way round: \\(360\\)° ÷ \\(2 = 180\\)°.",
        "misconceptionId": "G6-BISECT:r9-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the degrees in a half turn.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-RIGHTASSUME:r9-A",
        "description": "Chose a \\(45\\)° turn",
        "rootCause": "Right Angle Taken Where None Is Given (Angle Total) — Halved a right angle instead of a complete turn: \\(90\\)° ÷ \\(2 = 45\\)°, but a half turn is half of \\(360\\)°.",
        "remediation": "Use a right angle only when the figure marks it or the words say perpendicular. A straight line is 180°, two right angles, not one."
      },
      {
        "misconceptionId": "G6-BISECT:r9-B",
        "description": "Chose a \\(90\\)° turn",
        "rootCause": "Bisected Angle Halved or Doubled Wrongly (Angle Bisector) — Took the complete turn as a straight angle of \\(180\\)° and halved that: \\(180\\)° ÷ \\(2 = 90\\)°, but a complete turn is \\(360\\)°.",
        "remediation": "A bisector splits an angle into two equal halves: half = whole ÷ 2, and whole = half × 2. Check which one the question gives and which it asks for."
      },
      {
        "misconceptionId": "G6-BISECT:r9-D",
        "description": "Chose a \\(360\\)° turn",
        "rootCause": "Bisected Angle Halved or Doubled Wrongly (Angle Bisector) — Gave the whole turn and never halved it, though the wheel goes only half way round: \\(360\\)° ÷ \\(2 = 180\\)°.",
        "remediation": "A bisector splits an angle into two equal halves: half = whole ÷ 2, and whole = half × 2. Check which one the question gives and which it asks for."
      }
    ]
  },
  {
    "itemId": "r10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Constructions and drawing",
    "question": "Compass point on O, arc through Q. Which length equals the setting?",
    "options": [
      {
        "text": "The width across the full circle through Q",
        "correct": false,
        "feedback": "Chose The width across the full circle through Q. Doubled the setting by taking it as the width across, but that width is twice OQ; the setting is the distance from O.",
        "misconceptionId": "G6-CONSTRUCT:r10-A"
      },
      {
        "text": "The length OQ",
        "correct": true,
        "feedback": "Correct. Every point the pencil marks is one setting away from the compass point on O; Q is on the arc, so OQ equals the setting."
      },
      {
        "text": "The curved length of the arc",
        "correct": false,
        "feedback": "Chose The curved length of the arc. Measured along the curve, treating the arc like a straight segment, but the setting is a straight distance from the centre O.",
        "misconceptionId": "G6-CONSTRUCT:r10-C"
      },
      {
        "text": "The straight gap between the two ends of the arc",
        "correct": false,
        "feedback": "Chose The straight gap between the two ends of the arc. Took the gap across the ends of the arc as the setting, but that gap changes with how long the arc is, while the setting stays OQ.",
        "misconceptionId": "G6-CONSTRUCT:r10-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the compass setting as a distance from the centre.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-CONSTRUCT:r10-A",
        "description": "Chose The width across the full circle through Q",
        "rootCause": "Construction Step Misused (Compass Arcs on an Angle) — Doubled the setting by taking it as the width across, but that width is twice OQ; the setting is the distance from O.",
        "remediation": "The compass point stays on the centre and the setting is the distance to the pencil. Equal arcs from both ends of a segment give 60°; wider equal arcs from two marks give a perpendicular or a bisector."
      },
      {
        "misconceptionId": "G6-CONSTRUCT:r10-C",
        "description": "Chose The curved length of the arc",
        "rootCause": "Construction Step Misused (Compass Arcs on an Angle) — Measured along the curve, treating the arc like a straight segment, but the setting is a straight distance from the centre O.",
        "remediation": "The compass point stays on the centre and the setting is the distance to the pencil. Equal arcs from both ends of a segment give 60°; wider equal arcs from two marks give a perpendicular or a bisector."
      },
      {
        "misconceptionId": "G6-CONSTRUCT:r10-D",
        "description": "Chose The straight gap between the two ends of the arc",
        "rootCause": "Construction Step Misused (Compass Arcs on an Angle) — Took the gap across the ends of the arc as the setting, but that gap changes with how long the arc is, while the setting stays OQ.",
        "remediation": "The compass point stays on the centre and the setting is the distance to the pencil. Equal arcs from both ends of a segment give 60°; wider equal arcs from two marks give a perpendicular or a bisector."
      }
    ]
  },
  {
    "itemId": "r11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Angles at a point, on a line, in a triangle and in a quadrilateral",
    "question": "Angles around O: ∠AOB = \\(125\\)°, ∠BOC = \\(147\\)° and ∠COA. Find ∠COA.",
    "options": [
      {
        "text": "∠COA = \\(112\\)°",
        "correct": false,
        "feedback": "Chose ∠COA = \\(112\\)°. Took the smaller digit from the larger in each column of \\(360\\)° − \\(272\\)°, where \\(125\\)° + \\(147\\)° = \\(272\\)°: \\(2 − 0 = 2\\), \\(7 − 6 = 1\\) and \\(3 − 2 = 1\\), giving \\(112\\)°. The ones column needs a borrow, so \\(360\\)° − \\(272\\)° = \\(88\\)°.",
        "misconceptionId": "G6-COMPARE:r11-A"
      },
      {
        "text": "∠COA = \\(213\\)°",
        "correct": false,
        "feedback": "Chose ∠COA = \\(213\\)°. Took away only ∠BOC, \\(360\\)° − \\(147\\)° = \\(213\\)°, and stopped before taking away ∠AOB; both given angles come off the \\(360\\)°.",
        "misconceptionId": "G6-INCOMPLETE:r11-B"
      },
      {
        "text": "∠COA = \\(120\\)°",
        "correct": false,
        "feedback": "Chose ∠COA = \\(120\\)°. Shared the full turn equally, \\(360\\)° ÷ \\(3 = 120\\)°, as if the three angles around O were equal, though \\(125\\)° and \\(147\\)° are not.",
        "misconceptionId": "G6-TURNS:r11-C"
      },
      {
        "text": "∠COA = \\(88\\)°",
        "correct": true,
        "feedback": "Correct. The angles around a point sum to \\(360\\)°, so ∠COA = \\(360\\)° − \\(125\\)° − \\(147\\)° = \\(88\\)°."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the missing angle around a point.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-COMPARE:r11-A",
        "description": "Chose ∠COA = \\(112\\)°",
        "rootCause": "Values Not Actually Compared — Took the smaller digit from the larger in each column of \\(360\\)° − \\(272\\)°, where \\(125\\)° + \\(147\\)° = \\(272\\)°: \\(2 − 0 = 2\\), \\(7 − 6 = 1\\) and \\(3 − 2 = 1\\), giving \\(112\\)°.",
        "remediation": "The ones column needs a borrow, so \\(360\\)° − \\(272\\)° = \\(88\\)°."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:r11-B",
        "description": "Chose ∠COA = \\(213\\)°",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Took away only ∠BOC, \\(360\\)° − \\(147\\)° = \\(213\\)°, and stopped before taking away ∠AOB; both given angles come off the \\(360\\)°.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G6-TURNS:r11-C",
        "description": "Chose ∠COA = \\(120\\)°",
        "rootCause": "Turn Given the Wrong Number of Degrees (Angle of a Turn) — Shared the full turn equally, \\(360\\)° ÷ \\(3 = 120\\)°, as if the three angles around O were equal, though \\(125\\)° and \\(147\\)° are not.",
        "remediation": "A full turn is 360°, a half turn 180°, a quarter turn 90°, a three-quarter turn 270°. A minute hand turns 6° a minute, an hour hand 30° an hour, clockwise."
      }
    ]
  },
  {
    "itemId": "r12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "∠COB = \\(46\\)° and OC bisects ∠AOB. What is ∠AOB?",
    "options": [
      {
        "text": "∠AOB = \\(92\\)°",
        "correct": true,
        "feedback": "Correct. OC bisects ∠AOB, so ∠AOC = ∠COB = \\(46\\)°; work back by doubling the half: \\(46\\)° × \\(2 = 92\\)°."
      },
      {
        "text": "∠AOB = \\(268\\)°",
        "correct": false,
        "feedback": "Chose ∠AOB = \\(268\\)°. Gave the reflex angle on the far side of the two arms: \\(360\\)° − \\(92\\)° = \\(268\\)°, but ∠AOB is the angle that OC bisects, \\(46\\)° × \\(2 = 92\\)°.",
        "misconceptionId": "G6-ANGLENAME:r12-B"
      },
      {
        "text": "∠AOB = \\(46\\)°",
        "correct": false,
        "feedback": "Chose ∠AOB = \\(46\\)°. Took the half next to OB for the whole angle: \\(46\\)° is ∠COB alone, and the whole is \\(46\\)° + \\(46\\)° = \\(92\\)°.",
        "misconceptionId": "G6-BISECT:r12-C"
      },
      {
        "text": "∠AOB = \\(23\\)°",
        "correct": false,
        "feedback": "Chose ∠AOB = \\(23\\)°. Halved \\(46\\)° because OC bisects, but \\(46\\)° is already one of the two halves, so ∠AOB = \\(46\\)° × \\(2 = 92\\)°.",
        "misconceptionId": "G6-BISECT:r12-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for working back from a half to the whole angle.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-ANGLENAME:r12-B",
        "description": "Chose ∠AOB = \\(268\\)°",
        "rootCause": "Angle Named With the Wrong Vertex (Middle Letter) — Gave the reflex angle on the far side of the two arms: \\(360\\)° − \\(92\\)° = \\(268\\)°, but ∠AOB is the angle that OC bisects, \\(46\\)° × \\(2 = 92\\)°.",
        "remediation": "In ∠ABC the middle letter B is the vertex and BA, BC are the arms. The two arm letters may be swapped, but the vertex always stays in the middle."
      },
      {
        "misconceptionId": "G6-BISECT:r12-C",
        "description": "Chose ∠AOB = \\(46\\)°",
        "rootCause": "Bisected Angle Halved or Doubled Wrongly (Angle Bisector) — Took the half next to OB for the whole angle: \\(46\\)° is ∠COB alone, and the whole is \\(46\\)° + \\(46\\)° = \\(92\\)°.",
        "remediation": "A bisector splits an angle into two equal halves: half = whole ÷ 2, and whole = half × 2. Check which one the question gives and which it asks for."
      },
      {
        "misconceptionId": "G6-BISECT:r12-D",
        "description": "Chose ∠AOB = \\(23\\)°",
        "rootCause": "Bisected Angle Halved or Doubled Wrongly (Angle Bisector) — Halved \\(46\\)° because OC bisects, but \\(46\\)° is already one of the two halves, so ∠AOB = \\(46\\)° × \\(2 = 92\\)°.",
        "remediation": "A bisector splits an angle into two equal halves: half = whole ÷ 2, and whole = half × 2. Check which one the question gives and which it asks for."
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
  title: "Lines and Angles — Core Fluency",
  subtitle: "Grade 6 · Level 1 · Core Fluency",
  description: "Points, lines and the language of angles, measuring and classifying angles, angles at a point, on a line, in a triangle and in a quadrilateral, intersecting, perpendicular and parallel lines, constructions, and synthesis — warm-up, diagnostic, and spaced recheck for core fluency.",
  clusterNames: CLUSTER_NAMES,
  gateReviewHTML: "<p><strong>Warm-up done.</strong> Next comes the diagnostic. It is not a test and it is not timed, so there is no prize for speed. It checks how secure you already are with: points, lines and angles, measuring and classifying angles, angles at a point, on a line, in a triangle and in a quadrilateral, angles at crossing and parallel lines, constructions, and problems that need several of these at once. Write your working on paper before you choose. You do not need a calculator, and you may not use one.</p><p>You will meet all six topics, mixed together. Take your time.</p>",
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
