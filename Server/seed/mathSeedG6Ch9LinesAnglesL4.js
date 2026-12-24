// Lines and Angles — Grade 6, Level 4 (Speed & Strategy).
// Warm-up, diagnostic and spaced recheck items, converted from
// ch09-lines-angles-level-4.json (v4 text bank) by seed/tools/convertG6Json.js.
// Run with: node seed/mathSeedG6Ch9LinesAnglesL4.js
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const MathChapter = require('../model/MathChapter');
const MathQuestion = require('../model/MathQuestion');

const GRADE = "grade-6";
const GRADE_LABEL = "Grade 6";
const CHAPTER_SLUG = "ch-9-lines-angles";
const CHAPTER_NAME = "Lines and Angles";
const LEVEL = 4;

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
    "tier": "C",
    "question": "AB is twice AO = \\(4\\) cm, and CD = \\(7\\) cm. Which segment is longer?",
    "options": [
      {
        "text": "AB, by \\(1\\) cm",
        "correct": true,
        "feedback": "Correct. AB = \\(4 × 2 = 8\\) cm and \\(8 − 7 = 1\\), so AB is longer by \\(1\\) cm."
      },
      {
        "text": "AB, by \\(4\\) cm",
        "correct": false,
        "feedback": "Chose AB, by \\(4\\) cm. Subtracted AO from AB instead of CD from AB: \\(8 − 4 = 4\\).",
        "misconceptionId": "G6-WRONGOP:w1-B"
      },
      {
        "text": "CD, by \\(5\\) cm",
        "correct": false,
        "feedback": "Chose CD, by \\(5\\) cm. Halved AO instead of doubling it: \\(4 ÷ 2 = 2\\), then \\(7 − 2 = 5\\).",
        "misconceptionId": "G6-OPSWAP:w1-C"
      },
      {
        "text": "CD, by \\(3\\) cm",
        "correct": false,
        "feedback": "Chose CD, by \\(3\\) cm. Compared CD with AO instead of AB: \\(7 − 4 = 3\\).",
        "misconceptionId": "G6-COMPARE:w1-D"
      }
    ],
    "retryHint": "Find the length of AB first, then compare it with CD.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-WRONGOP:w1-B",
        "description": "Chose AB, by \\(4\\) cm",
        "rootCause": "Wrong Operation Substituted — Subtracted AO from AB instead of CD from AB: \\(8 − 4 = 4\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G6-OPSWAP:w1-C",
        "description": "Chose CD, by \\(5\\) cm",
        "rootCause": "Wrong Operation Substituted — Halved AO instead of doubling it: \\(4 ÷ 2 = 2\\), then \\(7 − 2 = 5\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G6-COMPARE:w1-D",
        "description": "Chose CD, by \\(3\\) cm",
        "rootCause": "Values Not Actually Compared — Compared CD with AO instead of AB: \\(7 − 4 = 3\\).",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
      }
    ]
  },
  {
    "itemId": "w2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Intersecting, perpendicular and parallel lines",
    "tier": "H",
    "question": "AB, CD cross at O: ∠AOC = \\(4y + 6\\)°, ∠BOD = \\(110\\)°. Find the value of \\(y\\).",
    "options": [
      {
        "text": "\\(104\\)°",
        "correct": false,
        "feedback": "Chose \\(104\\)°. Subtracted \\(6\\)° from \\(110\\)°: \\(110\\)° − \\(6\\)° = \\(104\\)°, which is \\(4y\\), and stopped without dividing.",
        "misconceptionId": "G6-INCOMPLETE:w2-A"
      },
      {
        "text": "\\(26\\)°",
        "correct": true,
        "feedback": "Correct. Opposite angles are equal, so \\(4y + 6\\)° = \\(110\\)°. Then \\(4y = 110\\)° − \\(6\\)° = \\(104\\)°, and \\(y = 104\\)° ÷ \\(4 = 26\\)°."
      },
      {
        "text": "\\(29\\)°",
        "correct": false,
        "feedback": "Chose \\(29\\)°. Increased \\(110\\)° by \\(6\\)° when it should be lowered: \\(110\\)° + \\(6\\)° = \\(116\\)°, then \\(116\\)° ÷ \\(4 = 29\\)°.",
        "misconceptionId": "G6-BISECT:w2-C"
      },
      {
        "text": "\\(16\\)°",
        "correct": false,
        "feedback": "Chose \\(16\\)°. Took the opposite angles as summing to \\(180\\)°: \\(180\\)° − \\(110\\)° = \\(70\\)°, then \\(70\\)° − \\(6\\)° = \\(64\\)° and \\(64\\)° ÷ \\(4 = 16\\)°.",
        "misconceptionId": "G6-OPPOSITE:w2-D"
      }
    ],
    "retryHint": "Set the two opposite angles equal, then undo the added \\(6\\)° before dividing.",
    "backward": "From Chapter 7, solving an equation for a letter; new in this chapter; no Stage 6 source covers opposite angles.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-INCOMPLETE:w2-A",
        "description": "Chose \\(104\\)°",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Subtracted \\(6\\)° from \\(110\\)°: \\(110\\)° − \\(6\\)° = \\(104\\)°, which is \\(4y\\), and stopped without dividing.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G6-BISECT:w2-C",
        "description": "Chose \\(29\\)°",
        "rootCause": "Bisected Angle Halved or Doubled Wrongly (Angle Bisector) — Increased \\(110\\)° by \\(6\\)° when it should be lowered: \\(110\\)° + \\(6\\)° = \\(116\\)°, then \\(116\\)° ÷ \\(4 = 29\\)°.",
        "remediation": "A bisector splits an angle into two equal halves: half = whole ÷ 2, and whole = half × 2. Check which one the question gives and which it asks for."
      },
      {
        "misconceptionId": "G6-OPPOSITE:w2-D",
        "description": "Chose \\(16\\)°",
        "rootCause": "Opposite and Neighbouring Angles Confused (Crossing Lines) — Took the opposite angles as summing to \\(180\\)°: \\(180\\)° − \\(110\\)° = \\(70\\)°, then \\(70\\)° − \\(6\\)° = \\(64\\)° and \\(64\\)° ÷ \\(4 = 16\\)°.",
        "remediation": "Where two lines cross, opposite angles are equal and neighbouring angles (sharing an arm on a straight line) add to 180°."
      }
    ]
  },
  {
    "itemId": "w3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Measuring and classifying angles",
    "tier": "S",
    "question": "Which angle is nearest a half turn?",
    "options": [
      {
        "text": "\\(85\\)°",
        "correct": false,
        "feedback": "Chose \\(85\\)°. Took a half turn as a right angle, \\(90\\)°, and picked the angle nearest it: \\(90\\)° − \\(85\\)° = \\(5\\)°.",
        "misconceptionId": "G6-RIGHTASSUME:w3-A"
      },
      {
        "text": "\\(205\\)°",
        "correct": false,
        "feedback": "Chose \\(205\\)°. Picked the angle just past a half turn, \\(205\\)° − \\(180\\)° = \\(25\\)° away, though \\(165\\)° is only \\(180\\)° − \\(165\\)° = \\(15\\)° away.",
        "misconceptionId": "G6-BISECT:w3-B"
      },
      {
        "text": "\\(165\\)°",
        "correct": true,
        "feedback": "Correct. A half turn is \\(180\\)°, and \\(180\\)° − \\(165\\)° = \\(15\\)° is the smallest gap."
      },
      {
        "text": "\\(260\\)°",
        "correct": false,
        "feedback": "Chose \\(260\\)°. Took a half turn as a three-quarter turn, \\(270\\)°, and picked the nearest angle: \\(270\\)° − \\(260\\)° = \\(10\\)°.",
        "misconceptionId": "G6-BISECT:w3-D"
      }
    ],
    "retryHint": "Turn the half turn into degrees, then find the gap between it and each angle.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-RIGHTASSUME:w3-A",
        "description": "Chose \\(85\\)°",
        "rootCause": "Right Angle Taken Where None Is Given (Angle Total) — Took a half turn as a right angle, \\(90\\)°, and picked the angle nearest it: \\(90\\)° − \\(85\\)° = \\(5\\)°.",
        "remediation": "Use a right angle only when the figure marks it or the words say perpendicular. A straight line is 180°, two right angles, not one."
      },
      {
        "misconceptionId": "G6-BISECT:w3-B",
        "description": "Chose \\(205\\)°",
        "rootCause": "Bisected Angle Halved or Doubled Wrongly (Angle Bisector) — Picked the angle just past a half turn, \\(205\\)° − \\(180\\)° = \\(25\\)° away, though \\(165\\)° is only \\(180\\)° − \\(165\\)° = \\(15\\)° away.",
        "remediation": "A bisector splits an angle into two equal halves: half = whole ÷ 2, and whole = half × 2. Check which one the question gives and which it asks for."
      },
      {
        "misconceptionId": "G6-BISECT:w3-D",
        "description": "Chose \\(260\\)°",
        "rootCause": "Bisected Angle Halved or Doubled Wrongly (Angle Bisector) — Took a half turn as a three-quarter turn, \\(270\\)°, and picked the nearest angle: \\(270\\)° − \\(260\\)° = \\(10\\)°.",
        "remediation": "A bisector splits an angle into two equal halves: half = whole ÷ 2, and whole = half × 2. Check which one the question gives and which it asks for."
      }
    ]
  },
  {
    "itemId": "w4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Constructions and drawing",
    "tier": "S",
    "question": "A set square slides along a ruler held still. Which of these stays unchanged?",
    "options": [
      {
        "text": "The place of its corner on the page",
        "correct": false,
        "feedback": "Chose The place of its corner on the page. Took the corner as a fixed point, but sliding carries the corner along the ruler to a new place.",
        "misconceptionId": "G6-CONSTRUCT:w4-A"
      },
      {
        "text": "Only the edge touching the ruler keeps its direction",
        "correct": false,
        "feedback": "Chose Only the edge touching the ruler keeps its direction. Fixed the direction of the touching edge alone, but the set square moves as one piece, so every edge keeps its direction.",
        "misconceptionId": "G6-CONSTRUCT:w4-B"
      },
      {
        "text": "Nothing; every edge turns as it slides",
        "correct": false,
        "feedback": "Chose Nothing; every edge turns as it slides. Confused sliding with turning, but the still ruler holds the set square so that it cannot turn.",
        "misconceptionId": "G6-CONSTRUCT:w4-C"
      },
      {
        "text": "The direction of each of its edges",
        "correct": true,
        "feedback": "Correct. The ruler stops the set square from turning, so as it slides each edge stays pointing the same way."
      }
    ],
    "retryHint": "Picture the set square at two places on the ruler and compare where each edge points.",
    "backward": "New in this chapter; no Stage 6 source covers sliding a set square along a ruler.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-CONSTRUCT:w4-A",
        "description": "Chose The place of its corner on the page",
        "rootCause": "Construction Step Misused (Compass Arcs on an Angle) — Took the corner as a fixed point, but sliding carries the corner along the ruler to a new place.",
        "remediation": "The compass point stays on the centre and the setting is the distance to the pencil. Equal arcs from both ends of a segment give 60°; wider equal arcs from two marks give a perpendicular or a bisector."
      },
      {
        "misconceptionId": "G6-CONSTRUCT:w4-B",
        "description": "Chose Only the edge touching the ruler keeps its direction",
        "rootCause": "Construction Step Misused (Compass Arcs on an Angle) — Fixed the direction of the touching edge alone, but the set square moves as one piece, so every edge keeps its direction.",
        "remediation": "The compass point stays on the centre and the setting is the distance to the pencil. Equal arcs from both ends of a segment give 60°; wider equal arcs from two marks give a perpendicular or a bisector."
      },
      {
        "misconceptionId": "G6-CONSTRUCT:w4-C",
        "description": "Chose Nothing; every edge turns as it slides",
        "rootCause": "Construction Step Misused (Compass Arcs on an Angle) — Confused sliding with turning, but the still ruler holds the set square so that it cannot turn.",
        "remediation": "The compass point stays on the centre and the setting is the distance to the pencil. Equal arcs from both ends of a segment give 60°; wider equal arcs from two marks give a perpendicular or a bisector."
      }
    ]
  },
  {
    "itemId": "w5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Angles at a point, on a line, in a triangle and in a quadrilateral",
    "tier": "H",
    "question": "Angles on a straight line: \\(a + 3a + 28\\)° = \\(180\\)°. Find the value of a.",
    "options": [
      {
        "text": "\\(a = 152\\)°",
        "correct": false,
        "feedback": "Chose \\(a = 152\\)°. Subtracted \\(28\\)° from \\(180\\)°, \\(180\\)° − \\(28\\)° = \\(152\\)°, and stopped before sharing it between a and \\(3a\\).",
        "misconceptionId": "G6-ORDER:w5-A"
      },
      {
        "text": "\\(a = 114\\)°",
        "correct": false,
        "feedback": "Chose \\(a = 114\\)°. Found the larger angle \\(3a\\), \\(3 × 38\\)° = \\(114\\)°, instead of a.",
        "misconceptionId": "G6-COMPARE:w5-B"
      },
      {
        "text": "\\(a = 45\\)°",
        "correct": false,
        "feedback": "Chose \\(a = 45\\)°. Ignored the \\(28\\)°, so \\(180\\)° ÷ \\(4 = 45\\)°, but \\(28\\)° is also on the line.",
        "misconceptionId": "G6-INCOMPLETE:w5-C"
      },
      {
        "text": "\\(a = 38\\)°",
        "correct": true,
        "feedback": "Correct. \\(a + 3a\\) is \\(4a\\), so \\(4a = 180\\)° − \\(28\\)° = \\(152\\)° and \\(a = 152\\)° ÷ \\(4 = 38\\)°."
      }
    ],
    "retryHint": "Join a and \\(3a\\) into one amount first, then take away the \\(28\\)°.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-ORDER:w5-A",
        "description": "Chose \\(a = 152\\)°",
        "rootCause": "Numbers Compared or Ordered Incorrectly — Subtracted \\(28\\)° from \\(180\\)°, \\(180\\)° − \\(28\\)° = \\(152\\)°, and stopped before sharing it between a and \\(3a\\).",
        "remediation": "Compare the number of digits first, then the digits place by place from the left."
      },
      {
        "misconceptionId": "G6-COMPARE:w5-B",
        "description": "Chose \\(a = 114\\)°",
        "rootCause": "Values Not Actually Compared — Found the larger angle \\(3a\\), \\(3 × 38\\)° = \\(114\\)°, instead of a.",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:w5-C",
        "description": "Chose \\(a = 45\\)°",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Ignored the \\(28\\)°, so \\(180\\)° ÷ \\(4 = 45\\)°, but \\(28\\)° is also on the line.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "w6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "tier": "H",
    "question": "A \\(120\\)° angle is bisected. Half + \\(c = 360\\)°. Claim: \\(c = 240\\)°. What should c be?",
    "options": [
      {
        "text": "\\(c = 240\\)°",
        "correct": false,
        "feedback": "Chose \\(c = 240\\)°. Subtracted the whole \\(120\\)° angle from \\(360\\)° without halving it: \\(360\\)° − \\(120\\)° = \\(240\\)°, which is the claim.",
        "misconceptionId": "G6-BISECT:w6-A"
      },
      {
        "text": "\\(c = 300\\)°",
        "correct": true,
        "feedback": "Correct. The half is \\(120\\)° ÷ \\(2 = 60\\)°, so \\(c = 360\\)° − \\(60\\)° = \\(300\\)°, not \\(240\\)°."
      },
      {
        "text": "\\(c = 330\\)°",
        "correct": false,
        "feedback": "Chose \\(c = 330\\)°. Bisected twice, taking a quarter of \\(120\\)°: \\(120\\)° ÷ \\(2 = 60\\)°, \\(60\\)° ÷ \\(2 = 30\\)°, and \\(360\\)° − \\(30\\)° = \\(330\\)°.",
        "misconceptionId": "G6-BISECT:w6-C"
      },
      {
        "text": "\\(c = 60\\)°",
        "correct": false,
        "feedback": "Chose \\(c = 60\\)°. Halved \\(120\\)° and reported the half as c: \\(120\\)° ÷ \\(2 = 60\\)°, but \\(c = 360\\)° − \\(60\\)° = \\(300\\)°.",
        "misconceptionId": "G6-BISECT:w6-D"
      }
    ],
    "retryHint": "Halve the angle first, then take the half from the total.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-BISECT:w6-A",
        "description": "Chose \\(c = 240\\)°",
        "rootCause": "Bisected Angle Halved or Doubled Wrongly (Angle Bisector) — Subtracted the whole \\(120\\)° angle from \\(360\\)° without halving it: \\(360\\)° − \\(120\\)° = \\(240\\)°, which is the claim.",
        "remediation": "A bisector splits an angle into two equal halves: half = whole ÷ 2, and whole = half × 2. Check which one the question gives and which it asks for."
      },
      {
        "misconceptionId": "G6-BISECT:w6-C",
        "description": "Chose \\(c = 330\\)°",
        "rootCause": "Bisected Angle Halved or Doubled Wrongly (Angle Bisector) — Bisected twice, taking a quarter of \\(120\\)°: \\(120\\)° ÷ \\(2 = 60\\)°, \\(60\\)° ÷ \\(2 = 30\\)°, and \\(360\\)° − \\(30\\)° = \\(330\\)°.",
        "remediation": "A bisector splits an angle into two equal halves: half = whole ÷ 2, and whole = half × 2. Check which one the question gives and which it asks for."
      },
      {
        "misconceptionId": "G6-BISECT:w6-D",
        "description": "Chose \\(c = 60\\)°",
        "rootCause": "Bisected Angle Halved or Doubled Wrongly (Angle Bisector) — Halved \\(120\\)° and reported the half as c: \\(120\\)° ÷ \\(2 = 60\\)°, but \\(c = 360\\)° − \\(60\\)° = \\(300\\)°.",
        "remediation": "A bisector splits an angle into two equal halves: half = whole ÷ 2, and whole = half × 2. Check which one the question gives and which it asks for."
      }
    ]
  },
  {
    "itemId": "w7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Points, lines and the language of angles",
    "tier": "C",
    "question": "A segment runs from \\(2\\) cm to \\(10\\) cm. Which line contains the first mistake? Line \\(1\\): Start at \\(2\\) cm, end at \\(10\\) cm. Line \\(2\\): Length = \\(10 + 2 = 12\\) cm. Line \\(3\\): Half of \\(12\\) cm = \\(6\\) cm. Line \\(4\\): So the mid-point is \\(6\\) cm from the start.",
    "options": [
      {
        "text": "Line \\(2\\) (the length)",
        "correct": true,
        "feedback": "Correct. The length is the gap between the marks, so \\(10 − 2 = 8\\) cm, not \\(10 + 2 = 12\\) cm."
      },
      {
        "text": "Line \\(1\\) (start and end)",
        "correct": false,
        "feedback": "Chose Line \\(1\\) (start and end). Read the marks \\(2\\) cm and \\(10\\) cm off the ruler, which is right because the stem gives them.",
        "misconceptionId": "G6-CONSTRUCT:w7-B"
      },
      {
        "text": "Line \\(3\\) (the half)",
        "correct": false,
        "feedback": "Chose Line \\(3\\) (the half). Halved \\(12\\) cm, \\(12 ÷ 2 = 6\\) cm, which follows correctly from Line \\(2\\); the slip came earlier.",
        "misconceptionId": "G6-BISECT:w7-C"
      },
      {
        "text": "Line \\(4\\) (the answer)",
        "correct": false,
        "feedback": "Chose Line \\(4\\) (the answer). Blamed the final line, but it only restates the half from Line \\(3\\); the slip is further up.",
        "misconceptionId": "G6-BISECT:w7-D"
      }
    ],
    "retryHint": "Check each line against the stem, one at a time.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-CONSTRUCT:w7-B",
        "description": "Chose Line \\(1\\) (start and end)",
        "rootCause": "Construction Step Misused (Compass Arcs on an Angle) — Read the marks \\(2\\) cm and \\(10\\) cm off the ruler, which is right because the stem gives them.",
        "remediation": "The compass point stays on the centre and the setting is the distance to the pencil. Equal arcs from both ends of a segment give 60°; wider equal arcs from two marks give a perpendicular or a bisector."
      },
      {
        "misconceptionId": "G6-BISECT:w7-C",
        "description": "Chose Line \\(3\\) (the half)",
        "rootCause": "Bisected Angle Halved or Doubled Wrongly (Angle Bisector) — Halved \\(12\\) cm, \\(12 ÷ 2 = 6\\) cm, which follows correctly from Line \\(2\\); the slip came earlier.",
        "remediation": "A bisector splits an angle into two equal halves: half = whole ÷ 2, and whole = half × 2. Check which one the question gives and which it asks for."
      },
      {
        "misconceptionId": "G6-BISECT:w7-D",
        "description": "Chose Line \\(4\\) (the answer)",
        "rootCause": "Bisected Angle Halved or Doubled Wrongly (Angle Bisector) — Blamed the final line, but it only restates the half from Line \\(3\\); the slip is further up.",
        "remediation": "A bisector splits an angle into two equal halves: half = whole ÷ 2, and whole = half × 2. Check which one the question gives and which it asks for."
      }
    ]
  },
  {
    "itemId": "w8",
    "order": 8,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "tier": "H",
    "question": "Each half of ∠POQ = \\(28\\)°. Straight line: a + ∠POQ = \\(180\\)°. What size is a?",
    "options": [
      {
        "text": "\\(a = 152\\)°",
        "correct": false,
        "feedback": "Chose \\(a = 152\\)°. Subtracted one half from \\(180\\)° without doubling it: \\(180\\)° − \\(28\\)° = \\(152\\)°.",
        "misconceptionId": "G6-BISECT:w8-A"
      },
      {
        "text": "\\(a = 56\\)°",
        "correct": false,
        "feedback": "Chose \\(a = 56\\)°. Doubled \\(28\\)° to find ∠POQ and stopped: \\(28\\)° × \\(2 = 56\\)°, but that is ∠POQ, not a.",
        "misconceptionId": "G6-BISECT:w8-B"
      },
      {
        "text": "\\(a = 124\\)°",
        "correct": true,
        "feedback": "Correct. ∠POQ = \\(28\\)° × \\(2 = 56\\)°, so \\(a = 180\\)° − \\(56\\)° = \\(124\\)°."
      },
      {
        "text": "\\(a = 28\\)°",
        "correct": false,
        "feedback": "Chose \\(a = 28\\)°. Reported the given half as the answer: \\(28\\)° is half of ∠POQ, not a.",
        "misconceptionId": "G6-BISECT:w8-D"
      }
    ],
    "retryHint": "Build the whole angle ∠POQ from its two halves first.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-BISECT:w8-A",
        "description": "Chose \\(a = 152\\)°",
        "rootCause": "Bisected Angle Halved or Doubled Wrongly (Angle Bisector) — Subtracted one half from \\(180\\)° without doubling it: \\(180\\)° − \\(28\\)° = \\(152\\)°.",
        "remediation": "A bisector splits an angle into two equal halves: half = whole ÷ 2, and whole = half × 2. Check which one the question gives and which it asks for."
      },
      {
        "misconceptionId": "G6-BISECT:w8-B",
        "description": "Chose \\(a = 56\\)°",
        "rootCause": "Bisected Angle Halved or Doubled Wrongly (Angle Bisector) — Doubled \\(28\\)° to find ∠POQ and stopped: \\(28\\)° × \\(2 = 56\\)°, but that is ∠POQ, not a.",
        "remediation": "A bisector splits an angle into two equal halves: half = whole ÷ 2, and whole = half × 2. Check which one the question gives and which it asks for."
      },
      {
        "misconceptionId": "G6-BISECT:w8-D",
        "description": "Chose \\(a = 28\\)°",
        "rootCause": "Bisected Angle Halved or Doubled Wrongly (Angle Bisector) — Reported the given half as the answer: \\(28\\)° is half of ∠POQ, not a.",
        "remediation": "A bisector splits an angle into two equal halves: half = whole ÷ 2, and whole = half × 2. Check which one the question gives and which it asks for."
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
    "tier": "S",
    "question": "Which statement about the ray OA is true?",
    "options": [
      {
        "text": "It starts at A and never ends",
        "correct": false,
        "feedback": "Chose It starts at A and never ends. Took the second letter as the starting point, but the ray OA starts at the first letter, O.",
        "misconceptionId": "G6-RAYLINE:d1-A"
      },
      {
        "text": "It stops at both O and A",
        "correct": false,
        "feedback": "Chose It stops at both O and A. Treated the ray as the segment OA, which stops at both of its end points.",
        "misconceptionId": "G6-RAYLINE:d1-B"
      },
      {
        "text": "It never starts and never ends",
        "correct": false,
        "feedback": "Chose It never starts and never ends. Treated the ray as a whole line, which goes on forever both ways.",
        "misconceptionId": "G6-RAYLINE:d1-C"
      },
      {
        "text": "It starts at O and never ends",
        "correct": true,
        "feedback": "Correct. A ray is named from its start point first, so the ray OA starts at O and goes on through A forever."
      }
    ],
    "backward": "New in this chapter; no Stage 6 source covers the ray.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-RAYLINE:d1-A",
        "description": "Chose It starts at A and never ends",
        "rootCause": "Ray, Line and Segment Confused (End Points of a Shape) — Took the second letter as the starting point, but the ray OA starts at the first letter, O.",
        "remediation": "A segment stops at both end points, a ray starts at one point and goes on forever one way, a line goes on forever both ways. A closed curve has no ends."
      },
      {
        "misconceptionId": "G6-RAYLINE:d1-B",
        "description": "Chose It stops at both O and A",
        "rootCause": "Ray, Line and Segment Confused (End Points of a Shape) — Treated the ray as the segment OA, which stops at both of its end points.",
        "remediation": "A segment stops at both end points, a ray starts at one point and goes on forever one way, a line goes on forever both ways. A closed curve has no ends."
      },
      {
        "misconceptionId": "G6-RAYLINE:d1-C",
        "description": "Chose It never starts and never ends",
        "rootCause": "Ray, Line and Segment Confused (End Points of a Shape) — Treated the ray as a whole line, which goes on forever both ways.",
        "remediation": "A segment stops at both end points, a ray starts at one point and goes on forever one way, a line goes on forever both ways. A closed curve has no ends."
      }
    ]
  },
  {
    "itemId": "d2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Intersecting, perpendicular and parallel lines",
    "tier": "C",
    "question": "AB, CD cross at O; ∠AOC = \\(84\\)°. Why might a learner write ∠BOD = \\(96\\)°?",
    "options": [
      {
        "text": "They took opposite angles as summing to \\(180\\)°",
        "correct": true,
        "feedback": "Correct. \\(180\\)° − \\(84\\)° = \\(96\\)°, so the learner made opposite angles sum to \\(180\\)°; in fact they are equal, so ∠BOD = \\(84\\)°."
      },
      {
        "text": "They took opposite angles as summing to \\(90\\)°",
        "correct": false,
        "feedback": "Chose They took opposite angles as summing to \\(90\\)°. Subtracted \\(84\\)° from a right angle: \\(90\\)° − \\(84\\)° = \\(6\\)°, not the \\(96\\)° the learner got.",
        "misconceptionId": "G6-RIGHTASSUME:d2-B"
      },
      {
        "text": "They took opposite angles as equal",
        "correct": false,
        "feedback": "Chose They took opposite angles as equal. Applied the equal-angle rule, which gives ∠BOD = \\(84\\)°, not \\(96\\)°.",
        "misconceptionId": "G6-OPPOSITE:d2-C"
      },
      {
        "text": "They took opposite angles as summing to \\(360\\)°",
        "correct": false,
        "feedback": "Chose They took opposite angles as summing to \\(360\\)°. Took \\(84\\)° away from a complete turn: \\(360\\)° − \\(84\\)° = \\(276\\)°, so the learner would not get \\(96\\)°.",
        "misconceptionId": "G6-TURNS:d2-D"
      }
    ],
    "backward": "New in this chapter; no Stage 6 source covers opposite angles.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-RIGHTASSUME:d2-B",
        "description": "Chose They took opposite angles as summing to \\(90\\)°",
        "rootCause": "Right Angle Taken Where None Is Given (Angle Total) — Subtracted \\(84\\)° from a right angle: \\(90\\)° − \\(84\\)° = \\(6\\)°, not the \\(96\\)° the learner got.",
        "remediation": "Use a right angle only when the figure marks it or the words say perpendicular. A straight line is 180°, two right angles, not one."
      },
      {
        "misconceptionId": "G6-OPPOSITE:d2-C",
        "description": "Chose They took opposite angles as equal",
        "rootCause": "Opposite and Neighbouring Angles Confused (Crossing Lines) — Applied the equal-angle rule, which gives ∠BOD = \\(84\\)°, not \\(96\\)°.",
        "remediation": "Where two lines cross, opposite angles are equal and neighbouring angles (sharing an arm on a straight line) add to 180°."
      },
      {
        "misconceptionId": "G6-TURNS:d2-D",
        "description": "Chose They took opposite angles as summing to \\(360\\)°",
        "rootCause": "Turn Given the Wrong Number of Degrees (Angle of a Turn) — Took \\(84\\)° away from a complete turn: \\(360\\)° − \\(84\\)° = \\(276\\)°, so the learner would not get \\(96\\)°.",
        "remediation": "A full turn is 360°, a half turn 180°, a quarter turn 90°, a three-quarter turn 270°. A minute hand turns 6° a minute, an hour hand 30° an hour, clockwise."
      }
    ]
  },
  {
    "itemId": "d3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Measuring and classifying angles",
    "tier": "T",
    "question": "Which of these angles is reflex?",
    "options": [
      {
        "text": "\\(175\\)°",
        "correct": false,
        "feedback": "Chose \\(175\\)°. Took \\(175\\)° for an angle past a half turn, but \\(175\\)° is an obtuse angle and \\(180\\)° − \\(175\\)° = \\(5\\)° short of \\(180\\)°.",
        "misconceptionId": "G6-BISECT:d3-A"
      },
      {
        "text": "\\(185\\)°",
        "correct": true,
        "feedback": "Correct. \\(185\\)° is more than \\(180\\)° and less than \\(360\\)°, so it is reflex."
      },
      {
        "text": "\\(360\\)°",
        "correct": false,
        "feedback": "Chose \\(360\\)°. Took the complete turn for a reflex angle, but \\(360\\)° is a complete angle, not less than \\(360\\)°.",
        "misconceptionId": "G6-TURNS:d3-C"
      },
      {
        "text": "\\(180\\)°",
        "correct": false,
        "feedback": "Chose \\(180\\)°. Took the half turn for a reflex angle, but \\(180\\)° is a straight angle, not more than \\(180\\)°.",
        "misconceptionId": "G6-BISECT:d3-D"
      }
    ],
    "backward": "New in this chapter; no Stage 6 source covers reflex angles.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-BISECT:d3-A",
        "description": "Chose \\(175\\)°",
        "rootCause": "Bisected Angle Halved or Doubled Wrongly (Angle Bisector) — Took \\(175\\)° for an angle past a half turn, but \\(175\\)° is an obtuse angle and \\(180\\)° − \\(175\\)° = \\(5\\)° short of \\(180\\)°.",
        "remediation": "A bisector splits an angle into two equal halves: half = whole ÷ 2, and whole = half × 2. Check which one the question gives and which it asks for."
      },
      {
        "misconceptionId": "G6-TURNS:d3-C",
        "description": "Chose \\(360\\)°",
        "rootCause": "Turn Given the Wrong Number of Degrees (Angle of a Turn) — Took the complete turn for a reflex angle, but \\(360\\)° is a complete angle, not less than \\(360\\)°.",
        "remediation": "A full turn is 360°, a half turn 180°, a quarter turn 90°, a three-quarter turn 270°. A minute hand turns 6° a minute, an hour hand 30° an hour, clockwise."
      },
      {
        "misconceptionId": "G6-BISECT:d3-D",
        "description": "Chose \\(180\\)°",
        "rootCause": "Bisected Angle Halved or Doubled Wrongly (Angle Bisector) — Took the half turn for a reflex angle, but \\(180\\)° is a straight angle, not more than \\(180\\)°.",
        "remediation": "A bisector splits an angle into two equal halves: half = whole ÷ 2, and whole = half × 2. Check which one the question gives and which it asks for."
      }
    ]
  },
  {
    "itemId": "d4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Constructions and drawing",
    "tier": "C",
    "question": "A set square's edge lies on AB. Which step next gives a parallel through P?",
    "options": [
      {
        "text": "Hold a ruler against another edge, then turn the set square until its edge meets P",
        "correct": false,
        "feedback": "Chose Hold a ruler against another edge, then turn the set square until its edge meets P. Turned the set square instead of sliding it, but turning changes the direction of its edge, so the line through P would not keep the direction of AB.",
        "misconceptionId": "G6-CONSTRUCT:d4-A"
      },
      {
        "text": "Turn the set square so its right-angle corner is on P, then rule",
        "correct": false,
        "feedback": "Chose Turn the set square so its right-angle corner is on P, then rule. Used the right angle, which gives a perpendicular, but a parallel keeps the direction of AB.",
        "misconceptionId": "G6-PARPERP:d4-B"
      },
      {
        "text": "Hold a ruler against another edge, slide the set square until its edge meets P",
        "correct": true,
        "feedback": "Correct. The ruler fixes the direction, so the set square slides along it with its edge keeping the same direction until the edge meets P, and the line ruled there is parallel to AB."
      },
      {
        "text": "Hold a ruler against another edge, then slide the ruler until it meets P and rule along it",
        "correct": false,
        "feedback": "Chose Hold a ruler against another edge, then slide the ruler until it meets P and rule along it. Moved the ruler instead of the set square, but the ruler lies along the set square's other edge, so a line ruled along it has that edge's direction, not the direction of AB.",
        "misconceptionId": "G6-CONSTRUCT:d4-D"
      }
    ],
    "backward": "New in this chapter, first used in this level; no Stage 6 source covers a parallel made with a set square.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-CONSTRUCT:d4-A",
        "description": "Chose Hold a ruler against another edge, then turn the set square until its edge meets P",
        "rootCause": "Construction Step Misused (Compass Arcs on an Angle) — Turned the set square instead of sliding it, but turning changes the direction of its edge, so the line through P would not keep the direction of AB.",
        "remediation": "The compass point stays on the centre and the setting is the distance to the pencil. Equal arcs from both ends of a segment give 60°; wider equal arcs from two marks give a perpendicular or a bisector."
      },
      {
        "misconceptionId": "G6-PARPERP:d4-B",
        "description": "Chose Turn the set square so its right-angle corner is on P, then rule",
        "rootCause": "Parallel and Perpendicular Lines Confused — Used the right angle, which gives a perpendicular, but a parallel keeps the direction of AB.",
        "remediation": "Parallel lines never meet, however far they go (AB ∥ CD). Perpendicular lines meet at a right angle (AB ⊥ CD) and make four right angles where they cross."
      },
      {
        "misconceptionId": "G6-CONSTRUCT:d4-D",
        "description": "Chose Hold a ruler against another edge, then slide the ruler until it meets P and rule along it",
        "rootCause": "Construction Step Misused (Compass Arcs on an Angle) — Moved the ruler instead of the set square, but the ruler lies along the set square's other edge, so a line ruled along it has that edge's direction, not the direction of AB.",
        "remediation": "The compass point stays on the centre and the setting is the distance to the pencil. Equal arcs from both ends of a segment give 60°; wider equal arcs from two marks give a perpendicular or a bisector."
      }
    ]
  },
  {
    "itemId": "d5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Angles at a point, on a line, in a triangle and in a quadrilateral",
    "tier": "C",
    "question": "In quadrilateral ABCD, the angles marked \\(x\\) are equal. Find the size of \\(x\\).<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 371.785 223.305\" width=\"371.785\" height=\"223.305\" role=\"img\" aria-label=\"A quadrilateral ABCD, drawn with its vertices lettered in order; marked: x at A; x at B; 56° at C; 68° at D. The figure is not drawn to scale.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A quadrilateral ABCD, drawn with its vertices lettered in order; marked: x at A; x at B; 56° at C; 68° at D. The figure is not drawn to scale.</title>\n<line class=\"ray\" x1=\"100.857\" y1=\"163.305\" x2=\"256.857\" y2=\"163.305\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"256.857\" y1=\"163.305\" x2=\"311.785\" y2=\"60\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"311.785\" y1=\"60\" x2=\"60\" y2=\"86.464\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"60\" y1=\"86.464\" x2=\"100.857\" y2=\"163.305\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<text class=\"point-name\" x=\"88.34\" y=\"170.22\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"17\" font-weight=\"bold\" fill=\"#1f2937\">A</text>\n<text class=\"point-name\" x=\"269.094\" y=\"170.704\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"17\" font-weight=\"bold\" fill=\"#1f2937\">B</text>\n<text class=\"point-name\" x=\"324.825\" y=\"54.129\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"17\" font-weight=\"bold\" fill=\"#1f2937\">C</text>\n<text class=\"point-name\" x=\"46.16\" y=\"82.867\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"17\" font-weight=\"bold\" fill=\"#1f2937\">D</text>\n<path class=\"angle-arc\" d=\"M 128.157 163.305 A 27.3 27.3 0 0 0 88.041 139.2\" fill=\"none\" stroke=\"#051230\" stroke-width=\"2.4\" stroke-dasharray=\"7 4\"/>\n<text class=\"angle-label\" x=\"122.463\" y=\"127.347\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">x</text>\n<path class=\"angle-arc\" d=\"M 269.674 139.2 A 27.3 27.3 0 0 0 229.557 163.305\" fill=\"none\" stroke=\"#051230\" stroke-width=\"2.4\" stroke-dasharray=\"7 4\"/>\n<text class=\"angle-label\" x=\"235.251\" y=\"127.347\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">x</text>\n<path class=\"angle-arc\" d=\"M 284.635 62.854 A 27.3 27.3 0 0 0 298.969 84.104\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2\"/>\n<text class=\"angle-label\" x=\"271.933\" y=\"86.88\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">56°</text>\n<path class=\"angle-arc\" d=\"M 72.817 110.568 A 27.3 27.3 0 0 0 87.15 83.61\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2\"/>\n<text class=\"angle-label\" x=\"102.622\" y=\"109.126\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">68°</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(x = 236\\)°",
        "correct": false,
        "feedback": "Chose \\(x = 236\\)°. Subtracted \\(56\\)° and \\(68\\)° from \\(360\\)°, \\(360\\)° − \\(56\\)° − \\(68\\)° = \\(236\\)°, and stopped before sharing it between the two \\(x\\)'s.",
        "misconceptionId": "G6-ORDER:d5-A"
      },
      {
        "text": "\\(x = 118\\)°",
        "correct": true,
        "feedback": "Correct. The two \\(x\\)'s share \\(360\\)° − \\(56\\)° − \\(68\\)° = \\(236\\)°, so \\(x = 236\\)° ÷ \\(2 = 118\\)°."
      },
      {
        "text": "\\(x = 28\\)°",
        "correct": false,
        "feedback": "Chose \\(x = 28\\)°. Subtracted from \\(180\\)° instead of \\(360\\)° and then halved: \\(180\\)° − \\(56\\)° − \\(68\\)° = \\(56\\)°, and \\(56\\)° ÷ \\(2 = 28\\)°.",
        "misconceptionId": "G6-BISECT:d5-C"
      },
      {
        "text": "\\(x = 62\\)°",
        "correct": false,
        "feedback": "Chose \\(x = 62\\)°. Halved the two given angles, \\(56\\)° + \\(68\\)° = \\(124\\)°, and \\(124\\)° ÷ \\(2 = 62\\)°, instead of sharing what is left of \\(360\\)°.",
        "misconceptionId": "G6-BISECT:d5-D"
      }
    ],
    "backward": "New in this chapter; no Stage 6 source covers a quadrilateral's \\(360\\)°.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-ORDER:d5-A",
        "description": "Chose \\(x = 236\\)°",
        "rootCause": "Numbers Compared or Ordered Incorrectly — Subtracted \\(56\\)° and \\(68\\)° from \\(360\\)°, \\(360\\)° − \\(56\\)° − \\(68\\)° = \\(236\\)°, and stopped before sharing it between the two \\(x\\)'s.",
        "remediation": "Compare the number of digits first, then the digits place by place from the left."
      },
      {
        "misconceptionId": "G6-BISECT:d5-C",
        "description": "Chose \\(x = 28\\)°",
        "rootCause": "Bisected Angle Halved or Doubled Wrongly (Angle Bisector) — Subtracted from \\(180\\)° instead of \\(360\\)° and then halved: \\(180\\)° − \\(56\\)° − \\(68\\)° = \\(56\\)°, and \\(56\\)° ÷ \\(2 = 28\\)°.",
        "remediation": "A bisector splits an angle into two equal halves: half = whole ÷ 2, and whole = half × 2. Check which one the question gives and which it asks for."
      },
      {
        "misconceptionId": "G6-BISECT:d5-D",
        "description": "Chose \\(x = 62\\)°",
        "rootCause": "Bisected Angle Halved or Doubled Wrongly (Angle Bisector) — Halved the two given angles, \\(56\\)° + \\(68\\)° = \\(124\\)°, and \\(124\\)° ÷ \\(2 = 62\\)°, instead of sharing what is left of \\(360\\)°.",
        "remediation": "A bisector splits an angle into two equal halves: half = whole ÷ 2, and whole = half × 2. Check which one the question gives and which it asks for."
      }
    ]
  },
  {
    "itemId": "d6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "tier": "H",
    "question": "Triangle: \\(a + a + b = 180\\)°. Claim: a is always acute. Which reply is correct?",
    "options": [
      {
        "text": "No: \\(90\\)° and \\(90\\)° are equal angles of a triangle",
        "correct": false,
        "feedback": "Chose No: \\(90\\)° and \\(90\\)° are equal angles of a triangle. Added the two right angles: \\(90\\)° + \\(90\\)° = \\(180\\)°, which leaves nothing for the third angle, so no triangle has them.",
        "misconceptionId": "G6-RIGHTASSUME:d6-A"
      },
      {
        "text": "Yes: every angle of a triangle is acute",
        "correct": false,
        "feedback": "Chose Yes: every angle of a triangle is acute. Took a claim about two equal angles as a claim about all three: \\(100\\)° + \\(40\\)° + \\(40\\)° = \\(180\\)° has an obtuse angle.",
        "misconceptionId": "G6-ANGLETYPE:d6-B"
      },
      {
        "text": "No: \\(100\\)° and \\(100\\)° are equal angles of a triangle",
        "correct": false,
        "feedback": "Chose No: \\(100\\)° and \\(100\\)° are equal angles of a triangle. Added the two obtuse angles: \\(100\\)° + \\(100\\)° = \\(200\\)°, which is more than \\(180\\)°, so no triangle has them.",
        "misconceptionId": "G6-ANGLETYPE:d6-C"
      },
      {
        "text": "Yes: two angles of \\(90\\)° or more already total at least \\(180\\)°",
        "correct": true,
        "feedback": "Correct. Two equal angles of \\(90\\)° or more would total at least \\(90\\)° + \\(90\\)° = \\(180\\)°, leaving nothing for the third angle; so each equal angle is under \\(90\\)°."
      }
    ],
    "backward": "The \\(180\\)° angle sum of a triangle is new in this chapter (the Class VI book does not teach it), so it is declared an extension; 6Gs6 is cited only for angles around a point.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-RIGHTASSUME:d6-A",
        "description": "Chose No: \\(90\\)° and \\(90\\)° are equal angles of a triangle",
        "rootCause": "Right Angle Taken Where None Is Given (Angle Total) — Added the two right angles: \\(90\\)° + \\(90\\)° = \\(180\\)°, which leaves nothing for the third angle, so no triangle has them.",
        "remediation": "Use a right angle only when the figure marks it or the words say perpendicular. A straight line is 180°, two right angles, not one."
      },
      {
        "misconceptionId": "G6-ANGLETYPE:d6-B",
        "description": "Chose Yes: every angle of a triangle is acute",
        "rootCause": "Angle Type Misjudged (Acute, Obtuse, Reflex) — Took a claim about two equal angles as a claim about all three: \\(100\\)° + \\(40\\)° + \\(40\\)° = \\(180\\)° has an obtuse angle.",
        "remediation": "Acute is under 90°, right is 90°, obtuse is between 90° and 180°, straight is 180°, reflex is between 180° and 360°, complete is 360°."
      },
      {
        "misconceptionId": "G6-ANGLETYPE:d6-C",
        "description": "Chose No: \\(100\\)° and \\(100\\)° are equal angles of a triangle",
        "rootCause": "Angle Type Misjudged (Acute, Obtuse, Reflex) — Added the two obtuse angles: \\(100\\)° + \\(100\\)° = \\(200\\)°, which is more than \\(180\\)°, so no triangle has them.",
        "remediation": "Acute is under 90°, right is 90°, obtuse is between 90° and 180°, straight is 180°, reflex is between 180° and 360°, complete is 360°."
      }
    ]
  },
  {
    "itemId": "d7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Points, lines and the language of angles",
    "tier": "S",
    "question": "Which of these is closed and simple?",
    "options": [
      {
        "text": "A circle",
        "correct": true,
        "feedback": "Correct. A circle ends where it starts, so it is closed, and it never crosses itself, so it is simple."
      },
      {
        "text": "A curve shaped like an \\(8\\)",
        "correct": false,
        "feedback": "Chose A curve shaped like an \\(8\\). Called a closed curve simple without checking that this one crosses itself in the middle.",
        "misconceptionId": "G6-RAYLINE:d7-B"
      },
      {
        "text": "A line segment",
        "correct": false,
        "feedback": "Chose A line segment. Called a curve with two end points closed, but a closed curve has no ends.",
        "misconceptionId": "G6-RAYLINE:d7-C"
      },
      {
        "text": "A curve shaped like the letter C",
        "correct": false,
        "feedback": "Chose A curve shaped like the letter C. Took a curve that never crosses itself for a closed one, but the C has two ends that do not meet.",
        "misconceptionId": "G6-OPPOSITE:d7-D"
      }
    ],
    "backward": "New in this chapter; no Stage 6 source covers open, closed and simple curves.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-RAYLINE:d7-B",
        "description": "Chose A curve shaped like an \\(8\\)",
        "rootCause": "Ray, Line and Segment Confused (End Points of a Shape) — Called a closed curve simple without checking that this one crosses itself in the middle.",
        "remediation": "A segment stops at both end points, a ray starts at one point and goes on forever one way, a line goes on forever both ways. A closed curve has no ends."
      },
      {
        "misconceptionId": "G6-RAYLINE:d7-C",
        "description": "Chose A line segment",
        "rootCause": "Ray, Line and Segment Confused (End Points of a Shape) — Called a curve with two end points closed, but a closed curve has no ends.",
        "remediation": "A segment stops at both end points, a ray starts at one point and goes on forever one way, a line goes on forever both ways. A closed curve has no ends."
      },
      {
        "misconceptionId": "G6-OPPOSITE:d7-D",
        "description": "Chose A curve shaped like the letter C",
        "rootCause": "Opposite and Neighbouring Angles Confused (Crossing Lines) — Took a curve that never crosses itself for a closed one, but the C has two ends that do not meet.",
        "remediation": "Where two lines cross, opposite angles are equal and neighbouring angles (sharing an arm on a straight line) add to 180°."
      }
    ]
  },
  {
    "itemId": "d8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Intersecting, perpendicular and parallel lines",
    "tier": "C",
    "question": "The figure shows two parallel lines cut by a third. Find the value of \\(x\\).<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 336.746 294.297\" width=\"336.746\" height=\"294.297\" role=\"img\" aria-label=\"Two parallel lines, each marked with a single arrow, are cut by a straight line at P on the upper parallel and Q on the lower; marked: 2x + 4° to the right of P; x + 40° to the right of Q. The figure is not drawn to scale.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>Two parallel lines, each marked with a single arrow, are cut by a straight line at P on the upper parallel and Q on the lower; marked: 2x + 4° to the right of P; x + 40° to the right of Q. The figure is not drawn to scale.</title>\n<line class=\"ray\" x1=\"105.146\" y1=\"97.268\" x2=\"276.746\" y2=\"97.268\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"60\" y1=\"198.668\" x2=\"231.6\" y2=\"198.668\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"129.937\" y1=\"234.297\" x2=\"206.809\" y2=\"61.64\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<text class=\"point-name\" x=\"200.739\" y=\"112.348\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"17\" font-weight=\"bold\" fill=\"#1f2937\">P</text>\n<text class=\"point-name\" x=\"155.593\" y=\"213.748\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"17\" font-weight=\"bold\" fill=\"#1f2937\">Q</text>\n<path class=\"par-mark\" d=\"M 184.331 93.135 L 190.946 97.268 L 184.331 101.402\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/>\n<path class=\"par-mark\" d=\"M 139.185 194.535 L 145.8 198.668 L 139.185 202.802\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/>\n<path class=\"angle-arc\" d=\"M 218.246 97.268 A 27.3 27.3 0 0 0 202.05 72.329\" fill=\"none\" stroke=\"#051230\" stroke-width=\"2.4\" stroke-dasharray=\"7 4\"/>\n<text class=\"angle-label\" x=\"239.865\" y=\"65.5\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">2x + 4°</text>\n<path class=\"angle-arc\" d=\"M 173.1 198.668 A 27.3 27.3 0 0 0 156.904 173.729\" fill=\"none\" stroke=\"#051230\" stroke-width=\"2.4\" stroke-dasharray=\"7 4\"/>\n<text class=\"angle-label\" x=\"194.719\" y=\"166.9\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">x + 40°</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(76\\)°",
        "correct": false,
        "feedback": "Chose \\(76\\)°. Found \\(x = 36\\)° and then gave the angle itself: \\(2 × 36\\)° + \\(4\\)° = \\(76\\)°.",
        "misconceptionId": "G6-OTHER:d8-A"
      },
      {
        "text": "\\(44\\)°",
        "correct": false,
        "feedback": "Chose \\(44\\)°. Moved the \\(4\\)° across with the wrong sign: \\(x + 4\\)° = \\(40\\)° became \\(x = 40\\)° + \\(4\\)° = \\(44\\)°.",
        "misconceptionId": "G6-SIGN:d8-B"
      },
      {
        "text": "\\(36\\)°",
        "correct": true,
        "feedback": "Correct. Same-position angles are equal, so \\(2x + 4\\)° = \\(x + 40\\)°. Taking \\(x\\) from both sides, \\(x + 4\\)° = \\(40\\)°, so \\(x = 40\\)° − \\(4\\)° = \\(36\\)°."
      },
      {
        "text": "\\(40\\)°",
        "correct": false,
        "feedback": "Chose \\(40\\)°. Read \\(x + 40\\)° as \\(x = 40\\)° and ignored the other angle, \\(2x + 4\\)°.",
        "misconceptionId": "G6-INCOMPLETE:d8-D"
      }
    ],
    "backward": "From Chapter 7, solving an equation for a letter; new in this chapter; no Stage 6 source covers same-position angles on parallel lines.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-OTHER:d8-A",
        "description": "Chose \\(76\\)°",
        "rootCause": "Not Yet Grouped (Grade 6) — Found \\(x = 36\\)° and then gave the angle itself: \\(2 × 36\\)° + \\(4\\)° = \\(76\\)°.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G6-SIGN:d8-B",
        "description": "Chose \\(44\\)°",
        "rootCause": "Sign Error (Negative Numbers) — Moved the \\(4\\)° across with the wrong sign: \\(x + 4\\)° = \\(40\\)° became \\(x = 40\\)° + \\(4\\)° = \\(44\\)°.",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:d8-D",
        "description": "Chose \\(40\\)°",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Read \\(x + 40\\)° as \\(x = 40\\)° and ignored the other angle, \\(2x + 4\\)°.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "d9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Measuring and classifying angles",
    "tier": "C",
    "question": "A hand turns \\(35\\)° less than a three-quarter turn. How far does it turn?",
    "options": [
      {
        "text": "\\(100\\)°",
        "correct": false,
        "feedback": "Chose \\(100\\)°. Took each quarter as \\(45\\)°, so \\(3 × 45\\)° = \\(135\\)°, then \\(135\\)° − \\(35\\)° = \\(100\\)°.",
        "misconceptionId": "G6-TURNS:d9-A"
      },
      {
        "text": "\\(235\\)°",
        "correct": true,
        "feedback": "Correct. A three-quarter turn is \\(3 × 90\\)° = \\(270\\)°, and \\(270\\)° − \\(35\\)° = \\(235\\)°."
      },
      {
        "text": "\\(270\\)°",
        "correct": false,
        "feedback": "Chose \\(270\\)°. Found the three-quarter turn, \\(3 × 90\\)° = \\(270\\)°, and stopped without taking off the \\(35\\)°.",
        "misconceptionId": "G6-TURNS:d9-C"
      },
      {
        "text": "\\(305\\)°",
        "correct": false,
        "feedback": "Chose \\(305\\)°. Added the \\(35\\)° on top of the three-quarter turn instead of taking it off: \\(270\\)° + \\(35\\)° = \\(305\\)°.",
        "misconceptionId": "G6-TURNS:d9-D"
      }
    ],
    "backward": "New in this chapter; no Stage 6 source covers turns measured in degrees.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-TURNS:d9-A",
        "description": "Chose \\(100\\)°",
        "rootCause": "Turn Given the Wrong Number of Degrees (Angle of a Turn) — Took each quarter as \\(45\\)°, so \\(3 × 45\\)° = \\(135\\)°, then \\(135\\)° − \\(35\\)° = \\(100\\)°.",
        "remediation": "A full turn is 360°, a half turn 180°, a quarter turn 90°, a three-quarter turn 270°. A minute hand turns 6° a minute, an hour hand 30° an hour, clockwise."
      },
      {
        "misconceptionId": "G6-TURNS:d9-C",
        "description": "Chose \\(270\\)°",
        "rootCause": "Turn Given the Wrong Number of Degrees (Angle of a Turn) — Found the three-quarter turn, \\(3 × 90\\)° = \\(270\\)°, and stopped without taking off the \\(35\\)°.",
        "remediation": "A full turn is 360°, a half turn 180°, a quarter turn 90°, a three-quarter turn 270°. A minute hand turns 6° a minute, an hour hand 30° an hour, clockwise."
      },
      {
        "misconceptionId": "G6-TURNS:d9-D",
        "description": "Chose \\(305\\)°",
        "rootCause": "Turn Given the Wrong Number of Degrees (Angle of a Turn) — Added the \\(35\\)° on top of the three-quarter turn instead of taking it off: \\(270\\)° + \\(35\\)° = \\(305\\)°.",
        "remediation": "A full turn is 360°, a half turn 180°, a quarter turn 90°, a three-quarter turn 270°. A minute hand turns 6° a minute, an hour hand 30° an hour, clockwise."
      }
    ]
  },
  {
    "itemId": "d10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Constructions and drawing",
    "tier": "T",
    "question": "Bisecting ∠AOB, equal crossing arcs are wider than the first arc. Does it still work?",
    "options": [
      {
        "text": "Yes, because both crossing arcs match each other",
        "correct": true,
        "feedback": "Correct. The first arc may use any setting; what matters is that the two crossing arcs are equal, so the crossing point is equally far from both marks."
      },
      {
        "text": "Yes, because any setting works for each arc",
        "correct": false,
        "feedback": "Chose Yes, because any setting works for each arc. Accepted any setting for each arc, but unequal crossing arcs would meet off the bisector.",
        "misconceptionId": "G6-CONSTRUCT:d10-B"
      },
      {
        "text": "No, because the setting changed between arcs",
        "correct": false,
        "feedback": "Chose No, because the setting changed between arcs. Applied the rule that the setting never changes, but only the two crossing arcs must match each other.",
        "misconceptionId": "G6-CONSTRUCT:d10-C"
      },
      {
        "text": "No, because a wider setting makes a bigger angle",
        "correct": false,
        "feedback": "Chose No, because a wider setting makes a bigger angle. Read the setting as the size of the angle, but the setting does not change ∠AOB.",
        "misconceptionId": "G6-CONSTRUCT:d10-D"
      }
    ],
    "backward": "New in this chapter; no Stage 6 source covers compass constructions.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-CONSTRUCT:d10-B",
        "description": "Chose Yes, because any setting works for each arc",
        "rootCause": "Construction Step Misused (Compass Arcs on an Angle) — Accepted any setting for each arc, but unequal crossing arcs would meet off the bisector.",
        "remediation": "The compass point stays on the centre and the setting is the distance to the pencil. Equal arcs from both ends of a segment give 60°; wider equal arcs from two marks give a perpendicular or a bisector."
      },
      {
        "misconceptionId": "G6-CONSTRUCT:d10-C",
        "description": "Chose No, because the setting changed between arcs",
        "rootCause": "Construction Step Misused (Compass Arcs on an Angle) — Applied the rule that the setting never changes, but only the two crossing arcs must match each other.",
        "remediation": "The compass point stays on the centre and the setting is the distance to the pencil. Equal arcs from both ends of a segment give 60°; wider equal arcs from two marks give a perpendicular or a bisector."
      },
      {
        "misconceptionId": "G6-CONSTRUCT:d10-D",
        "description": "Chose No, because a wider setting makes a bigger angle",
        "rootCause": "Construction Step Misused (Compass Arcs on an Angle) — Read the setting as the size of the angle, but the setting does not change ∠AOB.",
        "remediation": "The compass point stays on the centre and the setting is the distance to the pencil. Equal arcs from both ends of a segment give 60°; wider equal arcs from two marks give a perpendicular or a bisector."
      }
    ]
  },
  {
    "itemId": "d11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Angles at a point, on a line, in a triangle and in a quadrilateral",
    "tier": "C",
    "question": "Around a point: \\(a + 50\\)° + \\(62\\)° = \\(360\\)°. Find the value of a.",
    "options": [
      {
        "text": "\\(68\\)°",
        "correct": false,
        "feedback": "Chose \\(68\\)°. Subtracted from \\(180\\)° instead of \\(360\\)°: \\(180\\)° − \\(50\\)° − \\(62\\)° = \\(68\\)°, but angles around a point make \\(360\\)°.",
        "misconceptionId": "G6-ANGLESUM:d11-A"
      },
      {
        "text": "\\(112\\)°",
        "correct": false,
        "feedback": "Chose \\(112\\)°. Added the two given angles, \\(50\\)° + \\(62\\)° = \\(112\\)°, and stopped before subtracting from \\(360\\)°.",
        "misconceptionId": "G6-OTHER:d11-B"
      },
      {
        "text": "\\(298\\)°",
        "correct": false,
        "feedback": "Chose \\(298\\)°. Subtracted only \\(62\\)° from \\(360\\)°, so \\(360\\)° − \\(62\\)° = \\(298\\)°, and left \\(50\\)° in the answer.",
        "misconceptionId": "G6-INCOMPLETE:d11-C"
      },
      {
        "text": "\\(248\\)°",
        "correct": true,
        "feedback": "Correct. The angles around a point sum to \\(360\\)°, so \\(a = 360\\)° − \\(50\\)° − \\(62\\)° = \\(248\\)°, a reflex angle."
      }
    ],
    "backward": "6Gs6 from earlier years covers calculating angles around a point.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-ANGLESUM:d11-A",
        "description": "Chose \\(68\\)°",
        "rootCause": "Angle Total Used Wrongly (Line, Point, Triangle, Quadrilateral) — Subtracted from \\(180\\)° instead of \\(360\\)°: \\(180\\)° − \\(50\\)° − \\(62\\)° = \\(68\\)°, but angles around a point make \\(360\\)°.",
        "remediation": "Angles on a straight line add to 180°, round a point to 360°, in a triangle to 180° and in a quadrilateral to 360°. Take every given angle off the right total."
      },
      {
        "misconceptionId": "G6-OTHER:d11-B",
        "description": "Chose \\(112\\)°",
        "rootCause": "Not Yet Grouped (Grade 6) — Added the two given angles, \\(50\\)° + \\(62\\)° = \\(112\\)°, and stopped before subtracting from \\(360\\)°.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:d11-C",
        "description": "Chose \\(298\\)°",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Subtracted only \\(62\\)° from \\(360\\)°, so \\(360\\)° − \\(62\\)° = \\(298\\)°, and left \\(50\\)° in the answer.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "d12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "tier": "C",
    "question": "Around a point the angles are b, \\(3b\\) and \\(5b\\). What size is b?",
    "options": [
      {
        "text": "\\(20\\)°",
        "correct": false,
        "feedback": "Chose \\(20\\)°. Used a straight line's \\(180\\)° for the angles around a point: \\(180\\)° ÷ \\(9 = 20\\)°, but a full turn is \\(360\\)°.",
        "misconceptionId": "G6-TURNS:d12-A"
      },
      {
        "text": "\\(45\\)°",
        "correct": false,
        "feedback": "Chose \\(45\\)°. Added only \\(3 + 5 = 8\\) parts, leaving out the b itself, which counts as \\(1\\): \\(360\\)° ÷ \\(8 = 45\\)°.",
        "misconceptionId": "G6-BISECT:d12-B"
      },
      {
        "text": "\\(40\\)°",
        "correct": true,
        "feedback": "Correct. \\(b + 3b + 5b = 9b\\), so \\(9b = 360\\)° and \\(b = 360\\)° ÷ \\(9 = 40\\)°."
      },
      {
        "text": "\\(120\\)°",
        "correct": false,
        "feedback": "Chose \\(120\\)°. Shared the full turn equally among the three angles, \\(360\\)° ÷ \\(3 = 120\\)°, though \\(3b\\) and \\(5b\\) are larger than b.",
        "misconceptionId": "G6-TURNS:d12-D"
      }
    ],
    "backward": "From Chapter 7, an unknown angle written as a letter is solved like an equation; 6Gs6 from earlier years covers calculating angles around a point.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-TURNS:d12-A",
        "description": "Chose \\(20\\)°",
        "rootCause": "Turn Given the Wrong Number of Degrees (Angle of a Turn) — Used a straight line's \\(180\\)° for the angles around a point: \\(180\\)° ÷ \\(9 = 20\\)°, but a full turn is \\(360\\)°.",
        "remediation": "A full turn is 360°, a half turn 180°, a quarter turn 90°, a three-quarter turn 270°. A minute hand turns 6° a minute, an hour hand 30° an hour, clockwise."
      },
      {
        "misconceptionId": "G6-BISECT:d12-B",
        "description": "Chose \\(45\\)°",
        "rootCause": "Bisected Angle Halved or Doubled Wrongly (Angle Bisector) — Added only \\(3 + 5 = 8\\) parts, leaving out the b itself, which counts as \\(1\\): \\(360\\)° ÷ \\(8 = 45\\)°.",
        "remediation": "A bisector splits an angle into two equal halves: half = whole ÷ 2, and whole = half × 2. Check which one the question gives and which it asks for."
      },
      {
        "misconceptionId": "G6-TURNS:d12-D",
        "description": "Chose \\(120\\)°",
        "rootCause": "Turn Given the Wrong Number of Degrees (Angle of a Turn) — Shared the full turn equally among the three angles, \\(360\\)° ÷ \\(3 = 120\\)°, though \\(3b\\) and \\(5b\\) are larger than b.",
        "remediation": "A full turn is 360°, a half turn 180°, a quarter turn 90°, a three-quarter turn 270°. A minute hand turns 6° a minute, an hour hand 30° an hour, clockwise."
      }
    ]
  },
  {
    "itemId": "d13",
    "order": 13,
    "cluster": "C1",
    "clusterName": "Points, lines and the language of angles",
    "tier": "T",
    "question": "Which statement about ∠ABC and ∠BCA is true?",
    "options": [
      {
        "text": "Their vertices are A and B",
        "correct": false,
        "feedback": "Chose Their vertices are A and B. Took the first letter of each name as the vertex, but the vertex is the middle letter.",
        "misconceptionId": "G6-ANGLENAME:d13-A"
      },
      {
        "text": "They are the same angle",
        "correct": false,
        "feedback": "Chose They are the same angle. Matched the letters A, B and C in both names, but ∠ABC has vertex B and ∠BCA has vertex C.",
        "misconceptionId": "G6-ANGLENAME:d13-B"
      },
      {
        "text": "Their vertices are B and C",
        "correct": true,
        "feedback": "Correct. The middle letter is the vertex: B in ∠ABC and C in ∠BCA, so they are different angles."
      },
      {
        "text": "Their vertices are C and A",
        "correct": false,
        "feedback": "Chose Their vertices are C and A. Took the last letter of each name as the vertex, but the vertex is the middle letter.",
        "misconceptionId": "G6-ANGLENAME:d13-D"
      }
    ],
    "backward": "New in this chapter; no Stage 6 source covers the notation ∠ABC.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-ANGLENAME:d13-A",
        "description": "Chose Their vertices are A and B",
        "rootCause": "Angle Named With the Wrong Vertex (Middle Letter) — Took the first letter of each name as the vertex, but the vertex is the middle letter.",
        "remediation": "In ∠ABC the middle letter B is the vertex and BA, BC are the arms. The two arm letters may be swapped, but the vertex always stays in the middle."
      },
      {
        "misconceptionId": "G6-ANGLENAME:d13-B",
        "description": "Chose They are the same angle",
        "rootCause": "Angle Named With the Wrong Vertex (Middle Letter) — Matched the letters A, B and C in both names, but ∠ABC has vertex B and ∠BCA has vertex C.",
        "remediation": "In ∠ABC the middle letter B is the vertex and BA, BC are the arms. The two arm letters may be swapped, but the vertex always stays in the middle."
      },
      {
        "misconceptionId": "G6-ANGLENAME:d13-D",
        "description": "Chose Their vertices are C and A",
        "rootCause": "Angle Named With the Wrong Vertex (Middle Letter) — Took the last letter of each name as the vertex, but the vertex is the middle letter.",
        "remediation": "In ∠ABC the middle letter B is the vertex and BA, BC are the arms. The two arm letters may be swapped, but the vertex always stays in the middle."
      }
    ]
  },
  {
    "itemId": "d14",
    "order": 14,
    "cluster": "C4",
    "clusterName": "Intersecting, perpendicular and parallel lines",
    "tier": "T",
    "question": "Lines AB and CD cross at O. ∠AOC = \\(46\\)°. What is ∠BOC, and why?",
    "options": [
      {
        "text": "∠BOC = \\(134\\)°, since ∠BOC and ∠AOC are on the straight line AB",
        "correct": true,
        "feedback": "Correct. ∠AOC and ∠BOC share the arm OC and lie on the straight line AB, so ∠BOC = \\(180\\)° − \\(46\\)° = \\(134\\)°."
      },
      {
        "text": "∠BOC = \\(134\\)°, since opposite angles sum to \\(180\\)°",
        "correct": false,
        "feedback": "Chose ∠BOC = \\(134\\)°, since opposite angles sum to \\(180\\)°. Subtracted \\(46\\)° from \\(180\\)° for a wrong reason: opposite angles are equal, and ∠BOC is not opposite ∠AOC, so the value is right only by luck.",
        "misconceptionId": "G6-OPPOSITE:d14-B"
      },
      {
        "text": "∠BOC = \\(44\\)°, since ∠BOC and ∠AOC make a right angle",
        "correct": false,
        "feedback": "Chose ∠BOC = \\(44\\)°, since ∠BOC and ∠AOC make a right angle. Subtracted from a right angle: \\(90\\)° − \\(46\\)° = \\(44\\)°, but nothing says the lines are perpendicular; ∠BOC and ∠AOC fill the straight line AB.",
        "misconceptionId": "G6-RIGHTASSUME:d14-C"
      },
      {
        "text": "∠BOC = \\(46\\)°, since ∠BOC is opposite ∠AOC",
        "correct": false,
        "feedback": "Chose ∠BOC = \\(46\\)°, since ∠BOC is opposite ∠AOC. Read ∠BOC as the angle opposite ∠AOC because the A became a B, but only one letter changed: ∠BOC shares the arm OC with ∠AOC, and the opposite angle is ∠BOD.",
        "misconceptionId": "G6-ANGLENAME:d14-D"
      }
    ],
    "backward": "New in this chapter; no Stage 6 source covers opposite angles or angles on a straight line.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-OPPOSITE:d14-B",
        "description": "Chose ∠BOC = \\(134\\)°, since opposite angles sum to \\(180\\)°",
        "rootCause": "Opposite and Neighbouring Angles Confused (Crossing Lines) — Subtracted \\(46\\)° from \\(180\\)° for a wrong reason: opposite angles are equal, and ∠BOC is not opposite ∠AOC, so the value is right only by luck.",
        "remediation": "Where two lines cross, opposite angles are equal and neighbouring angles (sharing an arm on a straight line) add to 180°."
      },
      {
        "misconceptionId": "G6-RIGHTASSUME:d14-C",
        "description": "Chose ∠BOC = \\(44\\)°, since ∠BOC and ∠AOC make a right angle",
        "rootCause": "Right Angle Taken Where None Is Given (Angle Total) — Subtracted from a right angle: \\(90\\)° − \\(46\\)° = \\(44\\)°, but nothing says the lines are perpendicular; ∠BOC and ∠AOC fill the straight line AB.",
        "remediation": "Use a right angle only when the figure marks it or the words say perpendicular. A straight line is 180°, two right angles, not one."
      },
      {
        "misconceptionId": "G6-ANGLENAME:d14-D",
        "description": "Chose ∠BOC = \\(46\\)°, since ∠BOC is opposite ∠AOC",
        "rootCause": "Angle Named With the Wrong Vertex (Middle Letter) — Read ∠BOC as the angle opposite ∠AOC because the A became a B, but only one letter changed: ∠BOC shares the arm OC with ∠AOC, and the opposite angle is ∠BOD.",
        "remediation": "In ∠ABC the middle letter B is the vertex and BA, BC are the arms. The two arm letters may be swapped, but the vertex always stays in the middle."
      }
    ]
  },
  {
    "itemId": "d15",
    "order": 15,
    "cluster": "C2",
    "clusterName": "Measuring and classifying angles",
    "tier": "C",
    "question": "Fold a straight angle in half twice. How many such parts make a complete turn?",
    "options": [
      {
        "text": "\\(2\\) parts",
        "correct": false,
        "feedback": "Chose \\(2\\) parts. Never folded the straight angle: \\(360\\)° ÷ \\(180\\)° = \\(2\\).",
        "misconceptionId": "G6-BISECT:d15-A"
      },
      {
        "text": "\\(4\\) parts",
        "correct": false,
        "feedback": "Chose \\(4\\) parts. Folded once only, making \\(90\\)° parts: \\(360\\)° ÷ \\(90\\)° = \\(4\\).",
        "misconceptionId": "G6-BISECT:d15-B"
      },
      {
        "text": "\\(6\\) parts",
        "correct": false,
        "feedback": "Chose \\(6\\) parts. Counted creases instead of parts: two folds leave \\(3\\) creases inside the straight angle, and a complete turn holds two straight angles, \\(2 × 3 = 6\\).",
        "misconceptionId": "G6-BISECT:d15-C"
      },
      {
        "text": "\\(8\\) parts",
        "correct": true,
        "feedback": "Correct. Two folds make \\(180\\)° ÷ \\(4 = 45\\)° parts, and \\(360\\)° ÷ \\(45\\)° = \\(8\\)."
      }
    ],
    "backward": "New in this chapter; no Stage 6 source covers paper folding of angles.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-BISECT:d15-A",
        "description": "Chose \\(2\\) parts",
        "rootCause": "Bisected Angle Halved or Doubled Wrongly (Angle Bisector) — Never folded the straight angle: \\(360\\)° ÷ \\(180\\)° = \\(2\\).",
        "remediation": "A bisector splits an angle into two equal halves: half = whole ÷ 2, and whole = half × 2. Check which one the question gives and which it asks for."
      },
      {
        "misconceptionId": "G6-BISECT:d15-B",
        "description": "Chose \\(4\\) parts",
        "rootCause": "Bisected Angle Halved or Doubled Wrongly (Angle Bisector) — Folded once only, making \\(90\\)° parts: \\(360\\)° ÷ \\(90\\)° = \\(4\\).",
        "remediation": "A bisector splits an angle into two equal halves: half = whole ÷ 2, and whole = half × 2. Check which one the question gives and which it asks for."
      },
      {
        "misconceptionId": "G6-BISECT:d15-C",
        "description": "Chose \\(6\\) parts",
        "rootCause": "Bisected Angle Halved or Doubled Wrongly (Angle Bisector) — Counted creases instead of parts: two folds leave \\(3\\) creases inside the straight angle, and a complete turn holds two straight angles, \\(2 × 3 = 6\\).",
        "remediation": "A bisector splits an angle into two equal halves: half = whole ÷ 2, and whole = half × 2. Check which one the question gives and which it asks for."
      }
    ]
  },
  {
    "itemId": "d16",
    "order": 16,
    "cluster": "C5",
    "clusterName": "Constructions and drawing",
    "tier": "S",
    "question": "Which tools copy an angle without reading a scale?",
    "options": [
      {
        "text": "A protractor and a ruler",
        "correct": false,
        "feedback": "Chose A protractor and a ruler. Used a protractor, which copies by reading a scale, but the question rules that out.",
        "misconceptionId": "G6-CONSTRUCT:d16-A"
      },
      {
        "text": "A compass and a ruler",
        "correct": true,
        "feedback": "Correct. Arcs of one setting from the vertex and then from the copy are matched with a compass, and the ruler joins the points."
      },
      {
        "text": "A compass alone",
        "correct": false,
        "feedback": "Chose A compass alone. Kept only the tool that makes the matching arcs, but without a straight edge the arms of the copy through the vertex and the arc crossing cannot be ruled.",
        "misconceptionId": "G6-CONSTRUCT:d16-C"
      },
      {
        "text": "A set square and a ruler",
        "correct": false,
        "feedback": "Chose A set square and a ruler. Used a set square, whose corners are fixed at \\(90\\)°, \\(60\\)° and \\(30\\)°, or at \\(90\\)°, \\(45\\)° and \\(45\\)°, so it cannot copy an angle of another size.",
        "misconceptionId": "G6-CONSTRUCT:d16-D"
      }
    ],
    "backward": "New in this chapter, first used in this level; no Stage 6 source covers copying an angle with a compass and ruler.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-CONSTRUCT:d16-A",
        "description": "Chose A protractor and a ruler",
        "rootCause": "Construction Step Misused (Compass Arcs on an Angle) — Used a protractor, which copies by reading a scale, but the question rules that out.",
        "remediation": "The compass point stays on the centre and the setting is the distance to the pencil. Equal arcs from both ends of a segment give 60°; wider equal arcs from two marks give a perpendicular or a bisector."
      },
      {
        "misconceptionId": "G6-CONSTRUCT:d16-C",
        "description": "Chose A compass alone",
        "rootCause": "Construction Step Misused (Compass Arcs on an Angle) — Kept only the tool that makes the matching arcs, but without a straight edge the arms of the copy through the vertex and the arc crossing cannot be ruled.",
        "remediation": "The compass point stays on the centre and the setting is the distance to the pencil. Equal arcs from both ends of a segment give 60°; wider equal arcs from two marks give a perpendicular or a bisector."
      },
      {
        "misconceptionId": "G6-CONSTRUCT:d16-D",
        "description": "Chose A set square and a ruler",
        "rootCause": "Construction Step Misused (Compass Arcs on an Angle) — Used a set square, whose corners are fixed at \\(90\\)°, \\(60\\)° and \\(30\\)°, or at \\(90\\)°, \\(45\\)° and \\(45\\)°, so it cannot copy an angle of another size.",
        "remediation": "The compass point stays on the centre and the setting is the distance to the pencil. Equal arcs from both ends of a segment give 60°; wider equal arcs from two marks give a perpendicular or a bisector."
      }
    ]
  },
  {
    "itemId": "d17",
    "order": 17,
    "cluster": "C3",
    "clusterName": "Angles at a point, on a line, in a triangle and in a quadrilateral",
    "tier": "H",
    "question": "In the figure, ABCD is a quadrilateral. Find the size of ∠B.<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 362.948 360.017\" width=\"362.948\" height=\"360.017\" role=\"img\" aria-label=\"A quadrilateral ABCD, drawn with its vertices lettered in order; marked: x at A; 2x at B; x + 20° at C; 64° at D. The figure is not drawn to scale.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A quadrilateral ABCD, drawn with its vertices lettered in order; marked: x at A; 2x at B; x + 20° at C; 64° at D. The figure is not drawn to scale.</title>\n<line class=\"ray\" x1=\"60\" y1=\"300.017\" x2=\"216\" y2=\"300.017\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"216\" y1=\"300.017\" x2=\"302.948\" y2=\"221.728\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"302.948\" y1=\"221.728\" x2=\"152.134\" y2=\"60\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"152.134\" y1=\"60\" x2=\"60\" y2=\"300.017\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<text class=\"point-name\" x=\"48\" y=\"307.795\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"17\" font-weight=\"bold\" fill=\"#1f2937\">A</text>\n<text class=\"point-name\" x=\"221.51\" y=\"313.212\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"17\" font-weight=\"bold\" fill=\"#1f2937\">B</text>\n<text class=\"point-name\" x=\"317.247\" y=\"221.882\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"17\" font-weight=\"bold\" fill=\"#1f2937\">C</text>\n<text class=\"point-name\" x=\"149.452\" y=\"45.954\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"17\" font-weight=\"bold\" fill=\"#1f2937\">D</text>\n<path class=\"angle-arc\" d=\"M 87.3 300.017 A 27.3 27.3 0 0 0 69.783 274.53\" fill=\"none\" stroke=\"#051230\" stroke-width=\"2.4\" stroke-dasharray=\"7 4\"/>\n<text class=\"angle-label\" x=\"94.706\" y=\"276.164\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">x</text>\n<path class=\"angle-arc\" d=\"M 236.288 281.749 A 27.3 27.3 0 0 0 188.7 300.017\" fill=\"none\" stroke=\"#051230\" stroke-width=\"2.4\" stroke-dasharray=\"7 4\"/>\n<text class=\"angle-label\" x=\"200.596\" y=\"259.889\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">2x</text>\n<path class=\"angle-arc\" d=\"M 284.329 201.762 A 27.3 27.3 0 0 0 282.66 239.996\" fill=\"none\" stroke=\"#051230\" stroke-width=\"2.4\" stroke-dasharray=\"7 4\"/>\n<text class=\"angle-label\" x=\"243.409\" y=\"219.129\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">x + 20°</text>\n<path class=\"angle-arc\" d=\"M 142.35 85.487 A 27.3 27.3 0 0 0 170.752 79.966\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2\"/>\n<text class=\"angle-label\" x=\"160.178\" y=\"101.386\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">64°</text>\n</svg></div>",
    "options": [
      {
        "text": "∠\\(B = 138\\)°",
        "correct": true,
        "feedback": "Correct. A quadrilateral's angles sum to \\(360\\)°; \\(x + 2x + x\\) is \\(4x\\) and \\(20\\)° + \\(64\\)° = \\(84\\)°, so \\(4x = 360\\)° − \\(84\\)° = \\(276\\)°, \\(x = 276\\)° ÷ \\(4 = 69\\)° and ∠B is \\(2x = 2 × 69\\)° = \\(138\\)°."
      },
      {
        "text": "∠\\(B = 148\\)°",
        "correct": false,
        "feedback": "Chose ∠\\(B = 148\\)°. Ignored the \\(20\\)° in \\(x + 20\\)°, so \\(4x = 360\\)° − \\(64\\)° = \\(296\\)°, \\(x = 74\\)° and \\(2 × 74\\)° = \\(148\\)°.",
        "misconceptionId": "G6-INCOMPLETE:d17-B"
      },
      {
        "text": "∠\\(B = 69\\)°",
        "correct": false,
        "feedback": "Chose ∠\\(B = 69\\)°. Found \\(x = 69\\)° and stopped there; ∠B is marked \\(2x\\), so it is \\(2 × 69\\)° = \\(138\\)°.",
        "misconceptionId": "G6-OTHER:d17-C"
      },
      {
        "text": "∠\\(B = 48\\)°",
        "correct": false,
        "feedback": "Chose ∠\\(B = 48\\)°. Used \\(180\\)° for the quadrilateral instead of \\(360\\)°: \\(4x = 180\\)° − \\(84\\)° = \\(96\\)°, \\(x = 24\\)° and \\(2 × 24\\)° = \\(48\\)°.",
        "misconceptionId": "G6-ANGLESUM:d17-D"
      }
    ],
    "backward": "From Chapter 7, solving an equation for a letter; new in this chapter; no Stage 6 source covers a quadrilateral's \\(360\\)°.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-INCOMPLETE:d17-B",
        "description": "Chose ∠\\(B = 148\\)°",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Ignored the \\(20\\)° in \\(x + 20\\)°, so \\(4x = 360\\)° − \\(64\\)° = \\(296\\)°, \\(x = 74\\)° and \\(2 × 74\\)° = \\(148\\)°.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G6-OTHER:d17-C",
        "description": "Chose ∠\\(B = 69\\)°",
        "rootCause": "Not Yet Grouped (Grade 6) — Found \\(x = 69\\)° and stopped there; ∠B is marked \\(2x\\), so it is \\(2 × 69\\)° = \\(138\\)°.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G6-ANGLESUM:d17-D",
        "description": "Chose ∠\\(B = 48\\)°",
        "rootCause": "Angle Total Used Wrongly (Line, Point, Triangle, Quadrilateral) — Used \\(180\\)° for the quadrilateral instead of \\(360\\)°: \\(4x = 180\\)° − \\(84\\)° = \\(96\\)°, \\(x = 24\\)° and \\(2 × 24\\)° = \\(48\\)°.",
        "remediation": "Angles on a straight line add to 180°, round a point to 360°, in a triangle to 180° and in a quadrilateral to 360°. Take every given angle off the right total."
      }
    ]
  },
  {
    "itemId": "d18",
    "order": 18,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "tier": "H",
    "question": "Line AOB: OC bisects ∠AOD; OP bisects ∠BOD. If ∠AOC = \\(26\\)°, what is ∠AOP?",
    "options": [
      {
        "text": "∠AOP = \\(64\\)°",
        "correct": false,
        "feedback": "Chose ∠AOP = \\(64\\)°. Stopped at ∠BOP and gave it as ∠AOP: ∠BOD = \\(180\\)° − \\(52\\)° = \\(128\\)° and \\(128\\)° ÷ \\(2 = 64\\)°, but ∠AOP is the rest of the straight angle, \\(180\\)° − \\(64\\)° = \\(116\\)°.",
        "misconceptionId": "G6-ANGLETYPE:d18-A"
      },
      {
        "text": "∠AOP = \\(90\\)°",
        "correct": false,
        "feedback": "Chose ∠AOP = \\(90\\)°. Added the half ∠AOC where the whole ∠AOD belongs: \\(26\\)° + \\(64\\)° = \\(90\\)° is ∠COP, but ∠AOP = \\(52\\)° + \\(64\\)° = \\(116\\)°.",
        "misconceptionId": "G6-BISECT:d18-B"
      },
      {
        "text": "∠AOP = \\(116\\)°",
        "correct": true,
        "feedback": "Correct. Work back from the half: ∠AOD = \\(26\\)° × \\(2 = 52\\)°, so ∠BOD = \\(180\\)° − \\(52\\)° = \\(128\\)° and ∠BOP = \\(128\\)° ÷ \\(2 = 64\\)°. Then ∠AOP = \\(180\\)° − \\(64\\)° = \\(116\\)°."
      },
      {
        "text": "∠AOP = \\(103\\)°",
        "correct": false,
        "feedback": "Chose ∠AOP = \\(103\\)°. Used \\(26\\)° as ∠AOD without doubling it: \\(180\\)° − \\(26\\)° = \\(154\\)°, \\(154\\)° ÷ \\(2 = 77\\)°, and \\(180\\)° − \\(77\\)° = \\(103\\)°.",
        "misconceptionId": "G6-BISECT:d18-D"
      }
    ],
    "backward": "New in this chapter; no Stage 6 source covers a bisector or a straight line's \\(180\\)°.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-ANGLETYPE:d18-A",
        "description": "Chose ∠AOP = \\(64\\)°",
        "rootCause": "Angle Type Misjudged (Acute, Obtuse, Reflex) — Stopped at ∠BOP and gave it as ∠AOP: ∠BOD = \\(180\\)° − \\(52\\)° = \\(128\\)° and \\(128\\)° ÷ \\(2 = 64\\)°, but ∠AOP is the rest of the straight angle, \\(180\\)° − \\(64\\)° = \\(116\\)°.",
        "remediation": "Acute is under 90°, right is 90°, obtuse is between 90° and 180°, straight is 180°, reflex is between 180° and 360°, complete is 360°."
      },
      {
        "misconceptionId": "G6-BISECT:d18-B",
        "description": "Chose ∠AOP = \\(90\\)°",
        "rootCause": "Bisected Angle Halved or Doubled Wrongly (Angle Bisector) — Added the half ∠AOC where the whole ∠AOD belongs: \\(26\\)° + \\(64\\)° = \\(90\\)° is ∠COP, but ∠AOP = \\(52\\)° + \\(64\\)° = \\(116\\)°.",
        "remediation": "A bisector splits an angle into two equal halves: half = whole ÷ 2, and whole = half × 2. Check which one the question gives and which it asks for."
      },
      {
        "misconceptionId": "G6-BISECT:d18-D",
        "description": "Chose ∠AOP = \\(103\\)°",
        "rootCause": "Bisected Angle Halved or Doubled Wrongly (Angle Bisector) — Used \\(26\\)° as ∠AOD without doubling it: \\(180\\)° − \\(26\\)° = \\(154\\)°, \\(154\\)° ÷ \\(2 = 77\\)°, and \\(180\\)° − \\(77\\)° = \\(103\\)°.",
        "remediation": "A bisector splits an angle into two equal halves: half = whole ÷ 2, and whole = half × 2. Check which one the question gives and which it asks for."
      }
    ]
  },
  {
    "itemId": "d19",
    "order": 19,
    "cluster": "C2",
    "clusterName": "Measuring and classifying angles",
    "tier": "H",
    "question": "A minute hand turns, leaving \\(150\\)° to a complete turn. How many minutes passed?",
    "options": [
      {
        "text": "\\(25\\) minutes",
        "correct": false,
        "feedback": "Chose \\(25\\) minutes. Divided the \\(150\\)° that is left instead of the angle turned: \\(150\\)° ÷ \\(6\\)° = \\(25\\). The hand turned \\(360\\)° − \\(150\\)° = \\(210\\)°.",
        "misconceptionId": "G6-TURNS:d19-A"
      },
      {
        "text": "\\(42\\) minutes",
        "correct": false,
        "feedback": "Chose \\(42\\) minutes. Divided by \\(5\\)° a minute, taking the \\(5\\) minutes between numbers on the face as \\(5\\)°: \\(210\\)° ÷ \\(5\\)° = \\(42\\). A minute is \\(360\\)° ÷ \\(60 = 6\\)°.",
        "misconceptionId": "G6-TURNS:d19-B"
      },
      {
        "text": "\\(5\\) minutes",
        "correct": false,
        "feedback": "Chose \\(5\\) minutes. Took a complete turn as \\(180\\)°: \\(180\\)° − \\(150\\)° = \\(30\\)° and \\(30\\)° ÷ \\(6\\)° = \\(5\\). A complete turn is \\(360\\)°.",
        "misconceptionId": "G6-TURNS:d19-C"
      },
      {
        "text": "\\(35\\) minutes",
        "correct": true,
        "feedback": "Correct. The hand turned \\(360\\)° − \\(150\\)° = \\(210\\)°, and at \\(360\\)° ÷ \\(60 = 6\\)° a minute that is \\(210\\)° ÷ \\(6\\)° = \\(35\\) minutes."
      }
    ],
    "backward": "New in this chapter; no Stage 6 source covers turns measured in degrees.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-TURNS:d19-A",
        "description": "Chose \\(25\\) minutes",
        "rootCause": "Turn Given the Wrong Number of Degrees (Angle of a Turn) — Divided the \\(150\\)° that is left instead of the angle turned: \\(150\\)° ÷ \\(6\\)° = \\(25\\).",
        "remediation": "The hand turned \\(360\\)° − \\(150\\)° = \\(210\\)°."
      },
      {
        "misconceptionId": "G6-TURNS:d19-B",
        "description": "Chose \\(42\\) minutes",
        "rootCause": "Turn Given the Wrong Number of Degrees (Angle of a Turn) — Divided by \\(5\\)° a minute, taking the \\(5\\) minutes between numbers on the face as \\(5\\)°: \\(210\\)° ÷ \\(5\\)° = \\(42\\).",
        "remediation": "A minute is \\(360\\)° ÷ \\(60 = 6\\)°."
      },
      {
        "misconceptionId": "G6-TURNS:d19-C",
        "description": "Chose \\(5\\) minutes",
        "rootCause": "Turn Given the Wrong Number of Degrees (Angle of a Turn) — Took a complete turn as \\(180\\)°: \\(180\\)° − \\(150\\)° = \\(30\\)° and \\(30\\)° ÷ \\(6\\)° = \\(5\\).",
        "remediation": "A complete turn is \\(360\\)°."
      }
    ]
  },
  {
    "itemId": "d20",
    "order": 20,
    "cluster": "C5",
    "clusterName": "Constructions and drawing",
    "tier": "H",
    "question": "Which line contains the first mistake? Line \\(1\\): ∠POQ = \\(90\\)° by the perpendicular construction. Line \\(2\\): OC bisects ∠POQ, so ∠POC = \\(90\\)° ÷ \\(2 = 45\\)°. Line \\(3\\): Equal arcs of radius OP make ∠POD = \\(60\\)° on the other side of OP. Line \\(4\\): So ∠COD = \\(90\\)° + \\(60\\)° = \\(150\\)°.",
    "options": [
      {
        "text": "Line \\(1\\), the perpendicular",
        "correct": false,
        "feedback": "Chose Line \\(1\\), the perpendicular. Took the perpendicular as making \\(180\\)° and doubted \\(90\\)°, but a perpendicular makes \\(90\\)°, so Line \\(1\\) is right.",
        "misconceptionId": "G6-OTHER:d20-A"
      },
      {
        "text": "Line \\(4\\), the added total",
        "correct": true,
        "feedback": "Correct. ∠COD is made from the half ∠POC = \\(45\\)° and ∠POD = \\(60\\)°, so ∠COD = \\(45\\)° + \\(60\\)° = \\(105\\)°, not \\(90\\)° + \\(60\\)° = \\(150\\)°."
      },
      {
        "text": "Line \\(3\\), the equal arcs",
        "correct": false,
        "feedback": "Chose Line \\(3\\), the equal arcs. Took equal arcs of radius OP as making a right angle, but they make a triangle with three equal sides, so \\(60\\)° is right.",
        "misconceptionId": "G6-CONSTRUCT:d20-C"
      },
      {
        "text": "Line \\(2\\), the bisector",
        "correct": false,
        "feedback": "Chose Line \\(2\\), the bisector. Read the bisector as the whole angle and expected \\(90\\)°, but \\(90\\)° ÷ \\(2 = 45\\)° is right.",
        "misconceptionId": "G6-BISECT:d20-D"
      }
    ],
    "backward": "New in this chapter; no Stage 6 source covers compass constructions.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-OTHER:d20-A",
        "description": "Chose Line \\(1\\), the perpendicular",
        "rootCause": "Not Yet Grouped (Grade 6) — Took the perpendicular as making \\(180\\)° and doubted \\(90\\)°, but a perpendicular makes \\(90\\)°, so Line \\(1\\) is right.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G6-CONSTRUCT:d20-C",
        "description": "Chose Line \\(3\\), the equal arcs",
        "rootCause": "Construction Step Misused (Compass Arcs on an Angle) — Took equal arcs of radius OP as making a right angle, but they make a triangle with three equal sides, so \\(60\\)° is right.",
        "remediation": "The compass point stays on the centre and the setting is the distance to the pencil. Equal arcs from both ends of a segment give 60°; wider equal arcs from two marks give a perpendicular or a bisector."
      },
      {
        "misconceptionId": "G6-BISECT:d20-D",
        "description": "Chose Line \\(2\\), the bisector",
        "rootCause": "Bisected Angle Halved or Doubled Wrongly (Angle Bisector) — Read the bisector as the whole angle and expected \\(90\\)°, but \\(90\\)° ÷ \\(2 = 45\\)° is right.",
        "remediation": "A bisector splits an angle into two equal halves: half = whole ÷ 2, and whole = half × 2. Check which one the question gives and which it asks for."
      }
    ]
  }
];

const recheckItems = [
  {
    "itemId": "r1",
    "order": 1,
    "cluster": "C3",
    "clusterName": "Angles at a point, on a line, in a triangle and in a quadrilateral",
    "question": "Quadrilateral ABCD: ∠\\(A = x\\), ∠\\(B = 2x\\), ∠D = \\(96\\)°. If ∠C = \\(x + 48\\)°, find ∠C.",
    "options": [
      {
        "text": "∠C = \\(108\\)°",
        "correct": false,
        "feedback": "Chose ∠C = \\(108\\)°. Gave ∠B instead of ∠C: \\(x = 216\\)° ÷ \\(4 = 54\\)°, so ∠\\(B = 2 × 54\\)° = \\(108\\)°, but ∠C is \\(x + 48\\)°.",
        "misconceptionId": "G6-WRONGOP:r1-A"
      },
      {
        "text": "∠C = \\(126\\)°",
        "correct": false,
        "feedback": "Chose ∠C = \\(126\\)°. Added \\(48\\)° to the total instead of taking it away: \\(360\\)° − \\(96\\)° + \\(48\\)° = \\(312\\)°, so \\(x = 312\\)° ÷ \\(4 = 78\\)° and ∠C = \\(78\\)° + \\(48\\)° = \\(126\\)°.",
        "misconceptionId": "G6-OPSWAP:r1-B"
      },
      {
        "text": "∠C = \\(102\\)°",
        "correct": true,
        "feedback": "Correct. \\(x + 2x + x + 48\\)° + \\(96\\)° = \\(360\\)°. Then \\(4x = 360\\)° − \\(48\\)° − \\(96\\)° = \\(216\\)°, \\(x = 216\\)° ÷ \\(4 = 54\\)° and ∠C = \\(54\\)° + \\(48\\)° = \\(102\\)°."
      },
      {
        "text": "∠C = \\(120\\)°",
        "correct": false,
        "feedback": "Chose ∠C = \\(120\\)°. Left out the \\(x\\) inside ∠C and counted three lots of \\(x\\): \\(360\\)° − \\(48\\)° − \\(96\\)° = \\(216\\)°, so \\(x = 216\\)° ÷ \\(3 = 72\\)° and ∠C = \\(72\\)° + \\(48\\)° = \\(120\\)°.",
        "misconceptionId": "G6-INCOMPLETE:r1-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding a quadrilateral's angle written with a letter.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-WRONGOP:r1-A",
        "description": "Chose ∠C = \\(108\\)°",
        "rootCause": "Wrong Operation Substituted — Gave ∠B instead of ∠C: \\(x = 216\\)° ÷ \\(4 = 54\\)°, so ∠\\(B = 2 × 54\\)° = \\(108\\)°, but ∠C is \\(x + 48\\)°.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G6-OPSWAP:r1-B",
        "description": "Chose ∠C = \\(126\\)°",
        "rootCause": "Wrong Operation Substituted — Added \\(48\\)° to the total instead of taking it away: \\(360\\)° − \\(96\\)° + \\(48\\)° = \\(312\\)°, so \\(x = 312\\)° ÷ \\(4 = 78\\)° and ∠C = \\(78\\)° + \\(48\\)° = \\(126\\)°.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:r1-D",
        "description": "Chose ∠C = \\(120\\)°",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Left out the \\(x\\) inside ∠C and counted three lots of \\(x\\): \\(360\\)° − \\(48\\)° − \\(96\\)° = \\(216\\)°, so \\(x = 216\\)° ÷ \\(3 = 72\\)° and ∠C = \\(72\\)° + \\(48\\)° = \\(120\\)°.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "r2",
    "order": 2,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "In the figure, AOB is a straight line and ∠AOP = \\(118\\)°. What size is \\(y\\)?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 281.2 195.739\" width=\"281.2\" height=\"195.739\" role=\"img\" aria-label=\"5 rays from the point O, drawn in order round it and named OB, OP, OD, OC, OA; marked: x between the first and second rays; x between the second and third rays; y between the third and fourth rays; y between the fourth and fifth rays. The figure is not drawn to scale.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>5 rays from the point O, drawn in order round it and named OB, OP, OD, OC, OA; marked: x between the first and second rays; x between the second and third rays; y between the third and fourth rays; y between the fourth and fifth rays. The figure is not drawn to scale.</title>\n<line class=\"ray\" x1=\"140.6\" y1=\"135.739\" x2=\"221.2\" y2=\"135.739\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"140.6\" y1=\"135.739\" x2=\"186.83\" y2=\"69.716\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"140.6\" y1=\"135.739\" x2=\"113.033\" y2=\"60\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"140.6\" y1=\"135.739\" x2=\"74.576\" y2=\"89.509\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"140.6\" y1=\"135.739\" x2=\"60\" y2=\"135.739\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<text class=\"point-name\" x=\"234.2\" y=\"135.739\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"17\" font-weight=\"bold\" fill=\"#1f2937\">B</text>\n<text class=\"point-name\" x=\"194.287\" y=\"59.067\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"17\" font-weight=\"bold\" fill=\"#1f2937\">P</text>\n<text class=\"point-name\" x=\"108.587\" y=\"47.784\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"17\" font-weight=\"bold\" fill=\"#1f2937\">D</text>\n<text class=\"point-name\" x=\"63.927\" y=\"82.052\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"17\" font-weight=\"bold\" fill=\"#1f2937\">C</text>\n<text class=\"point-name\" x=\"47\" y=\"135.739\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"17\" font-weight=\"bold\" fill=\"#1f2937\">A</text>\n<text class=\"point-name\" x=\"140.6\" y=\"146.659\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"17\" font-weight=\"bold\" fill=\"#1f2937\">O</text>\n<path class=\"angle-arc\" d=\"M 167.9 135.739 A 27.3 27.3 0 0 0 156.259 113.376\" fill=\"none\" stroke=\"#051230\" stroke-width=\"2.4\" stroke-dasharray=\"7 4\"/>\n<text class=\"angle-label\" x=\"177.762\" y=\"116.394\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">x</text>\n<path class=\"angle-arc\" d=\"M 156.259 113.376 A 27.3 27.3 0 0 0 131.263 110.086\" fill=\"none\" stroke=\"#051230\" stroke-width=\"2.4\" stroke-dasharray=\"7 4\"/>\n<text class=\"angle-label\" x=\"146.03\" y=\"94.495\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">x</text>\n<path class=\"angle-arc\" d=\"M 131.263 110.086 A 27.3 27.3 0 0 0 118.237 120.081\" fill=\"none\" stroke=\"#051230\" stroke-width=\"2.4\" stroke-dasharray=\"7 4\"/>\n<text class=\"angle-label\" x=\"114.951\" y=\"102.313\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">y</text>\n<path class=\"angle-arc\" d=\"M 118.237 120.081 A 27.3 27.3 0 0 0 113.3 135.739\" fill=\"none\" stroke=\"#051230\" stroke-width=\"2.4\" stroke-dasharray=\"7 4\"/>\n<text class=\"angle-label\" x=\"100.925\" y=\"123.23\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">y</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(y = 62\\)°",
        "correct": false,
        "feedback": "Chose \\(y = 62\\)°. Stopped at \\(x\\), the angle left on the straight line: \\(180\\)° − \\(118\\)° = \\(62\\)° is ∠BOP, and \\(y\\) is still two steps away, \\(56\\)° ÷ \\(2 = 28\\)°.",
        "misconceptionId": "G6-ANGLESUM:r2-A"
      },
      {
        "text": "\\(y = 56\\)°",
        "correct": false,
        "feedback": "Chose \\(y = 56\\)°. Found ∠AOD and gave it as \\(y\\): \\(180\\)° − \\(124\\)° = \\(56\\)° is both \\(y\\) marks together, so \\(y = 56\\)° ÷ \\(2 = 28\\)°.",
        "misconceptionId": "G6-NUMLINE:r2-B"
      },
      {
        "text": "\\(y = 59\\)°",
        "correct": false,
        "feedback": "Chose \\(y = 59\\)°. Took ∠AOP for ∠AOD, the angle the two \\(y\\) marks fill, and halved it: \\(118\\)° ÷ \\(2 = 59\\)°, but ∠AOP also holds one \\(x\\).",
        "misconceptionId": "G6-BISECT:r2-C"
      },
      {
        "text": "\\(y = 28\\)°",
        "correct": true,
        "feedback": "Correct. Work back from ∠AOP: ∠BOP = \\(x = 180\\)° − \\(118\\)° = \\(62\\)°, so ∠BOD = \\(62\\)° × \\(2 = 124\\)°. Then ∠AOD = \\(180\\)° − \\(124\\)° = \\(56\\)°, and \\(y = 56\\)° ÷ \\(2 = 28\\)°."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for working back through two bisected angles on a straight line.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-ANGLESUM:r2-A",
        "description": "Chose \\(y = 62\\)°",
        "rootCause": "Angle Total Used Wrongly (Line, Point, Triangle, Quadrilateral) — Stopped at \\(x\\), the angle left on the straight line: \\(180\\)° − \\(118\\)° = \\(62\\)° is ∠BOP, and \\(y\\) is still two steps away, \\(56\\)° ÷ \\(2 = 28\\)°.",
        "remediation": "Angles on a straight line add to 180°, round a point to 360°, in a triangle to 180° and in a quadrilateral to 360°. Take every given angle off the right total."
      },
      {
        "misconceptionId": "G6-NUMLINE:r2-B",
        "description": "Chose \\(y = 56\\)°",
        "rootCause": "Number Line Reading Error — Found ∠AOD and gave it as \\(y\\): \\(180\\)° − \\(124\\)° = \\(56\\)° is both \\(y\\) marks together, so \\(y = 56\\)° ÷ \\(2 = 28\\)°.",
        "remediation": "Work out how much one gap between marks is worth, then count the gaps from a labelled number."
      },
      {
        "misconceptionId": "G6-BISECT:r2-C",
        "description": "Chose \\(y = 59\\)°",
        "rootCause": "Bisected Angle Halved or Doubled Wrongly (Angle Bisector) — Took ∠AOP for ∠AOD, the angle the two \\(y\\) marks fill, and halved it: \\(118\\)° ÷ \\(2 = 59\\)°, but ∠AOP also holds one \\(x\\).",
        "remediation": "A bisector splits an angle into two equal halves: half = whole ÷ 2, and whole = half × 2. Check which one the question gives and which it asks for."
      }
    ]
  },
  {
    "itemId": "r3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Measuring and classifying angles",
    "question": "From \\(12\\), an hour hand stops \\(60\\)° short of \\(12\\). How many hours passed?",
    "options": [
      {
        "text": "\\(10\\) hours",
        "correct": true,
        "feedback": "Correct. The hand turned \\(360\\)° − \\(60\\)° = \\(300\\)°, and at \\(360\\)° ÷ \\(12 = 30\\)° an hour that is \\(300\\)° ÷ \\(30\\)° = \\(10\\) hours."
      },
      {
        "text": "\\(5\\) hours",
        "correct": false,
        "feedback": "Chose \\(5\\) hours. Changed the \\(300\\)° turn into hours at \\(60\\)° an hour, mixing in the \\(60\\) minutes of an hour: \\(300\\)° ÷ \\(60\\)° = \\(5\\).",
        "misconceptionId": "G6-TURNS:r3-B"
      },
      {
        "text": "\\(2\\) hours",
        "correct": false,
        "feedback": "Chose \\(2\\) hours. Went \\(60\\)° on past \\(12\\) instead of stopping \\(60\\)° short of it: \\(60\\)° ÷ \\(30\\)° = \\(2\\) hours after \\(12\\).",
        "misconceptionId": "G6-TURNS:r3-C"
      },
      {
        "text": "\\(11\\) hours",
        "correct": false,
        "feedback": "Chose \\(11\\) hours. Read the \\(60\\)° still to go as \\(60\\) minutes still to go, so one hour before \\(12\\); but \\(60\\)° is \\(60\\)° ÷ \\(30\\)° = \\(2\\) hours of the hour hand.",
        "misconceptionId": "G6-TURNS:r3-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for working back from the angle left to the time a minute hand took.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-TURNS:r3-B",
        "description": "Chose \\(5\\) hours",
        "rootCause": "Turn Given the Wrong Number of Degrees (Angle of a Turn) — Changed the \\(300\\)° turn into hours at \\(60\\)° an hour, mixing in the \\(60\\) minutes of an hour: \\(300\\)° ÷ \\(60\\)° = \\(5\\).",
        "remediation": "A full turn is 360°, a half turn 180°, a quarter turn 90°, a three-quarter turn 270°. A minute hand turns 6° a minute, an hour hand 30° an hour, clockwise."
      },
      {
        "misconceptionId": "G6-TURNS:r3-C",
        "description": "Chose \\(2\\) hours",
        "rootCause": "Turn Given the Wrong Number of Degrees (Angle of a Turn) — Went \\(60\\)° on past \\(12\\) instead of stopping \\(60\\)° short of it: \\(60\\)° ÷ \\(30\\)° = \\(2\\) hours after \\(12\\).",
        "remediation": "A full turn is 360°, a half turn 180°, a quarter turn 90°, a three-quarter turn 270°. A minute hand turns 6° a minute, an hour hand 30° an hour, clockwise."
      },
      {
        "misconceptionId": "G6-TURNS:r3-D",
        "description": "Chose \\(11\\) hours",
        "rootCause": "Turn Given the Wrong Number of Degrees (Angle of a Turn) — Read the \\(60\\)° still to go as \\(60\\) minutes still to go, so one hour before \\(12\\); but \\(60\\)° is \\(60\\)° ÷ \\(30\\)° = \\(2\\) hours of the hour hand.",
        "remediation": "A full turn is 360°, a half turn 180°, a quarter turn 90°, a three-quarter turn 270°. A minute hand turns 6° a minute, an hour hand 30° an hour, clockwise."
      }
    ]
  },
  {
    "itemId": "r4",
    "order": 4,
    "cluster": "C2",
    "clusterName": "Measuring and classifying angles",
    "question": "Three of these turns are reflex angles. Which turn is not?",
    "options": [
      {
        "text": "\\(190\\)°",
        "correct": false,
        "feedback": "Chose \\(190\\)°. Called \\(190\\)° a straight angle because it is only just past \\(180\\)°, but a straight angle is exactly \\(180\\)°, so \\(190\\)° is reflex.",
        "misconceptionId": "G6-ANGLETYPE:r4-A"
      },
      {
        "text": "\\(360\\)°",
        "correct": true,
        "feedback": "Correct. A reflex angle is more than \\(180\\)° and less than \\(360\\)°; \\(360\\)° is the complete angle, so it is the one that is not reflex."
      },
      {
        "text": "\\(359\\)°",
        "correct": false,
        "feedback": "Chose \\(359\\)°. Called \\(359\\)° a complete angle because it is only \\(360\\)° − \\(359\\)° = \\(1\\)° short, but a complete angle is exactly \\(360\\)°, so \\(359\\)° is reflex.",
        "misconceptionId": "G6-ANGLETYPE:r4-C"
      },
      {
        "text": "\\(300\\)°",
        "correct": false,
        "feedback": "Chose \\(300\\)°. Read \\(300\\)° as the angle on its other side, \\(360\\)° − \\(300\\)° = \\(60\\)°, and called that acute; \\(300\\)° itself is between \\(180\\)° and \\(360\\)°, so it is reflex.",
        "misconceptionId": "G6-ANGLETYPE:r4-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for telling a reflex angle from the straight and complete angles at its two ends.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-ANGLETYPE:r4-A",
        "description": "Chose \\(190\\)°",
        "rootCause": "Angle Type Misjudged (Acute, Obtuse, Reflex) — Called \\(190\\)° a straight angle because it is only just past \\(180\\)°, but a straight angle is exactly \\(180\\)°, so \\(190\\)° is reflex.",
        "remediation": "Acute is under 90°, right is 90°, obtuse is between 90° and 180°, straight is 180°, reflex is between 180° and 360°, complete is 360°."
      },
      {
        "misconceptionId": "G6-ANGLETYPE:r4-C",
        "description": "Chose \\(359\\)°",
        "rootCause": "Angle Type Misjudged (Acute, Obtuse, Reflex) — Called \\(359\\)° a complete angle because it is only \\(360\\)° − \\(359\\)° = \\(1\\)° short, but a complete angle is exactly \\(360\\)°, so \\(359\\)° is reflex.",
        "remediation": "Acute is under 90°, right is 90°, obtuse is between 90° and 180°, straight is 180°, reflex is between 180° and 360°, complete is 360°."
      },
      {
        "misconceptionId": "G6-ANGLETYPE:r4-D",
        "description": "Chose \\(300\\)°",
        "rootCause": "Angle Type Misjudged (Acute, Obtuse, Reflex) — Read \\(300\\)° as the angle on its other side, \\(360\\)° − \\(300\\)° = \\(60\\)°, and called that acute; \\(300\\)° itself is between \\(180\\)° and \\(360\\)°, so it is reflex.",
        "remediation": "Acute is under 90°, right is 90°, obtuse is between 90° and 180°, straight is 180°, reflex is between 180° and 360°, complete is 360°."
      }
    ]
  },
  {
    "itemId": "r5",
    "order": 5,
    "cluster": "C5",
    "clusterName": "Constructions and drawing",
    "question": "Which line contains the first mistake? Line \\(1\\): Arcs set to OP, centred on O and on P, meet at Q, so ∠POQ = \\(60\\)°. Line \\(2\\): OC bisects ∠POQ, so ∠POC = \\(60\\)° ÷ \\(2 = 30\\)°. Line \\(3\\): Arcs set to OP, centred on O and on Q, meet at D beyond OQ, away from P, so ∠POD = \\(60\\)°. Line \\(4\\): So ∠COD = \\(60\\)° − \\(30\\)° = \\(30\\)°.",
    "options": [
      {
        "text": "Line \\(1\\), the \\(60\\)° from equal arcs",
        "correct": false,
        "feedback": "Chose Line \\(1\\), the \\(60\\)° from equal arcs. Added the angles of triangle OPQ to \\(360\\)°, so expected each to be \\(360\\)° ÷ \\(3 = 120\\)°, but they add to \\(180\\)° and each is \\(60\\)°.",
        "misconceptionId": "G6-ANGLESUM:r5-A"
      },
      {
        "text": "Line \\(2\\), the half",
        "correct": false,
        "feedback": "Chose Line \\(2\\), the half. Doubled the angle in place of halving it, \\(60\\)° × \\(2 = 120\\)°, but OC bisects ∠POQ, so \\(60\\)° ÷ \\(2 = 30\\)° is right.",
        "misconceptionId": "G6-BISECT:r5-B"
      },
      {
        "text": "Line \\(4\\), the difference",
        "correct": false,
        "feedback": "Chose Line \\(4\\), the difference. Spotted that ∠COD should be \\(30\\)° + \\(60\\)° = \\(90\\)° and blamed the line where the wrong value shows, but Line \\(4\\) works correctly from Line \\(3\\).",
        "misconceptionId": "G6-OTHER:r5-C"
      },
      {
        "text": "Line \\(3\\), the second \\(60\\)°",
        "correct": true,
        "feedback": "Correct. The arcs from O and Q make ∠QOD = \\(60\\)°, and D lies beyond OQ, so ∠POD = \\(60\\)° + \\(60\\)° = \\(120\\)°, not \\(60\\)°. Then ∠COD = \\(120\\)° − \\(30\\)° = \\(90\\)°."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the first mistake in a chain of constructed angles.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-ANGLESUM:r5-A",
        "description": "Chose Line \\(1\\), the \\(60\\)° from equal arcs",
        "rootCause": "Angle Total Used Wrongly (Line, Point, Triangle, Quadrilateral) — Added the angles of triangle OPQ to \\(360\\)°, so expected each to be \\(360\\)° ÷ \\(3 = 120\\)°, but they add to \\(180\\)° and each is \\(60\\)°.",
        "remediation": "Angles on a straight line add to 180°, round a point to 360°, in a triangle to 180° and in a quadrilateral to 360°. Take every given angle off the right total."
      },
      {
        "misconceptionId": "G6-BISECT:r5-B",
        "description": "Chose Line \\(2\\), the half",
        "rootCause": "Bisected Angle Halved or Doubled Wrongly (Angle Bisector) — Doubled the angle in place of halving it, \\(60\\)° × \\(2 = 120\\)°, but OC bisects ∠POQ, so \\(60\\)° ÷ \\(2 = 30\\)° is right.",
        "remediation": "A bisector splits an angle into two equal halves: half = whole ÷ 2, and whole = half × 2. Check which one the question gives and which it asks for."
      },
      {
        "misconceptionId": "G6-OTHER:r5-C",
        "description": "Chose Line \\(4\\), the difference",
        "rootCause": "Not Yet Grouped (Grade 6) — Spotted that ∠COD should be \\(30\\)° + \\(60\\)° = \\(90\\)° and blamed the line where the wrong value shows, but Line \\(4\\) works correctly from Line \\(3\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "r6",
    "order": 6,
    "cluster": "C3",
    "clusterName": "Angles at a point, on a line, in a triangle and in a quadrilateral",
    "question": "Triangle: one angle is obtuse. Which must be true of the other two angles?",
    "options": [
      {
        "text": "One of them can be a right angle",
        "correct": false,
        "feedback": "Chose One of them can be a right angle. Checked the right angle on its own against \\(180\\)°, not together with the obtuse angle: \\(100\\)° + \\(90\\)° = \\(190\\)° is already more than \\(180\\)°.",
        "misconceptionId": "G6-RIGHTASSUME:r6-A"
      },
      {
        "text": "Both are acute",
        "correct": true,
        "feedback": "Correct. If one of the other two were \\(90\\)° or more, it and the obtuse angle would total more than \\(90\\)° + \\(90\\)° = \\(180\\)°, leaving nothing for the third; so both are under \\(90\\)°, as in \\(100\\)° + \\(30\\)° + \\(50\\)° = \\(180\\)°."
      },
      {
        "text": "They must be equal",
        "correct": false,
        "feedback": "Chose They must be equal. Generalised from one case such as \\(100\\)°, \\(40\\)°, \\(40\\)°: \\(100\\)° + \\(40\\)° + \\(40\\)° = \\(180\\)°, but \\(100\\)° + \\(30\\)° + \\(50\\)° = \\(180\\)° works too.",
        "misconceptionId": "G6-ALWAYSTRUE:r6-C"
      },
      {
        "text": "Together they make more than \\(180\\)°",
        "correct": false,
        "feedback": "Chose Together they make more than \\(180\\)°. Used \\(360\\)° for the triangle's total: \\(360\\)° − \\(100\\)° = \\(260\\)° would be left, but the three angles total \\(180\\)°, so the other two make less than \\(180\\)° − \\(90\\)° = \\(90\\)°.",
        "misconceptionId": "G6-ANGLESUM:r6-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for showing that a triangle cannot hold two angles of \\(90\\)° or more.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-RIGHTASSUME:r6-A",
        "description": "Chose One of them can be a right angle",
        "rootCause": "Right Angle Taken Where None Is Given (Angle Total) — Checked the right angle on its own against \\(180\\)°, not together with the obtuse angle: \\(100\\)° + \\(90\\)° = \\(190\\)° is already more than \\(180\\)°.",
        "remediation": "Use a right angle only when the figure marks it or the words say perpendicular. A straight line is 180°, two right angles, not one."
      },
      {
        "misconceptionId": "G6-ALWAYSTRUE:r6-C",
        "description": "Chose They must be equal",
        "rootCause": "Statement Judged True or False From Too Few Cases (Not Checked) — Generalised from one case such as \\(100\\)°, \\(40\\)°, \\(40\\)°: \\(100\\)° + \\(40\\)° + \\(40\\)° = \\(180\\)°, but \\(100\\)° + \\(30\\)° + \\(50\\)° = \\(180\\)° works too.",
        "remediation": "Test several values, including 0, 1 and a negative. One match does not make a statement always true; one failure makes it not always true."
      },
      {
        "misconceptionId": "G6-ANGLESUM:r6-D",
        "description": "Chose Together they make more than \\(180\\)°",
        "rootCause": "Angle Total Used Wrongly (Line, Point, Triangle, Quadrilateral) — Used \\(360\\)° for the triangle's total: \\(360\\)° − \\(100\\)° = \\(260\\)° would be left, but the three angles total \\(180\\)°, so the other two make less than \\(180\\)° − \\(90\\)° = \\(90\\)°.",
        "remediation": "Angles on a straight line add to 180°, round a point to 360°, in a triangle to 180° and in a quadrilateral to 360°. Take every given angle off the right total."
      }
    ]
  },
  {
    "itemId": "r7",
    "order": 7,
    "cluster": "C2",
    "clusterName": "Measuring and classifying angles",
    "question": "A tap stops \\(25\\)° short of a three-quarter turn. Through what angle did it turn?",
    "options": [
      {
        "text": "\\(245\\)°",
        "correct": true,
        "feedback": "Correct. A three-quarter turn is \\(3 × 90\\)° = \\(270\\)°, and stopping \\(25\\)° short gives \\(270\\)° − \\(25\\)° = \\(245\\)°."
      },
      {
        "text": "\\(155\\)°",
        "correct": false,
        "feedback": "Chose \\(155\\)°. Took a three-quarter turn as a half turn, \\(180\\)°, and then \\(180\\)° − \\(25\\)° = \\(155\\)°; three quarter turns are \\(3 × 90\\)° = \\(270\\)°.",
        "misconceptionId": "G6-BISECT:r7-B"
      },
      {
        "text": "\\(65\\)°",
        "correct": false,
        "feedback": "Chose \\(65\\)°. Read only the word quarter and took one quarter turn: \\(90\\)° − \\(25\\)° = \\(65\\)°, but three quarter turns are \\(3 × 90\\)° = \\(270\\)°.",
        "misconceptionId": "G6-TURNS:r7-C"
      },
      {
        "text": "\\(270\\)°",
        "correct": false,
        "feedback": "Chose \\(270\\)°. Found the three-quarter turn, \\(3 × 90\\)° = \\(270\\)°, and forgot that the tap stops \\(25\\)° short of it.",
        "misconceptionId": "G6-TURNS:r7-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for a turn given as a difference from a named turn.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-BISECT:r7-B",
        "description": "Chose \\(155\\)°",
        "rootCause": "Bisected Angle Halved or Doubled Wrongly (Angle Bisector) — Took a three-quarter turn as a half turn, \\(180\\)°, and then \\(180\\)° − \\(25\\)° = \\(155\\)°; three quarter turns are \\(3 × 90\\)° = \\(270\\)°.",
        "remediation": "A bisector splits an angle into two equal halves: half = whole ÷ 2, and whole = half × 2. Check which one the question gives and which it asks for."
      },
      {
        "misconceptionId": "G6-TURNS:r7-C",
        "description": "Chose \\(65\\)°",
        "rootCause": "Turn Given the Wrong Number of Degrees (Angle of a Turn) — Read only the word quarter and took one quarter turn: \\(90\\)° − \\(25\\)° = \\(65\\)°, but three quarter turns are \\(3 × 90\\)° = \\(270\\)°.",
        "remediation": "A full turn is 360°, a half turn 180°, a quarter turn 90°, a three-quarter turn 270°. A minute hand turns 6° a minute, an hour hand 30° an hour, clockwise."
      },
      {
        "misconceptionId": "G6-TURNS:r7-D",
        "description": "Chose \\(270\\)°",
        "rootCause": "Turn Given the Wrong Number of Degrees (Angle of a Turn) — Found the three-quarter turn, \\(3 × 90\\)° = \\(270\\)°, and forgot that the tap stops \\(25\\)° short of it.",
        "remediation": "A full turn is 360°, a half turn 180°, a quarter turn 90°, a three-quarter turn 270°. A minute hand turns 6° a minute, an hour hand 30° an hour, clockwise."
      }
    ]
  },
  {
    "itemId": "r8",
    "order": 8,
    "cluster": "C5",
    "clusterName": "Constructions and drawing",
    "question": "Bisecting ∠AOB, a first-arc slip made OD longer than OC. Is the bisector still sure?",
    "options": [
      {
        "text": "Yes, because a slip in a length cannot change an angle",
        "correct": false,
        "feedback": "Chose Yes, because a slip in a length cannot change an angle. Separated lengths from angles, but here the uneven lengths OC and OD move the crossing point off the line that halves ∠AOB.",
        "misconceptionId": "G6-CONSTRUCT:r8-A"
      },
      {
        "text": "Yes, as long as the two crossing arcs from C and D are equal",
        "correct": false,
        "feedback": "Chose Yes, as long as the two crossing arcs from C and D are equal. Carried over the rule that only the crossing arcs must match, but that rule needs C and D equally far from O first.",
        "misconceptionId": "G6-CONSTRUCT:r8-B"
      },
      {
        "text": "No, because C and D are not equally far from O",
        "correct": true,
        "feedback": "Correct. Equal crossing arcs give a point equally far from C and D. That point lies on the bisector only when C and D are equally far from O; with OD longer than OC, the line from O is not sure to halve ∠AOB."
      },
      {
        "text": "No, because every arc must keep the first setting",
        "correct": false,
        "feedback": "Chose No, because every arc must keep the first setting. Applied the same-setting rule to every arc, but the crossing arcs may use a new setting; the fault is that OC and OD differ.",
        "misconceptionId": "G6-CONSTRUCT:r8-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for judging which compass settings a bisector needs.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-CONSTRUCT:r8-A",
        "description": "Chose Yes, because a slip in a length cannot change an angle",
        "rootCause": "Construction Step Misused (Compass Arcs on an Angle) — Separated lengths from angles, but here the uneven lengths OC and OD move the crossing point off the line that halves ∠AOB.",
        "remediation": "The compass point stays on the centre and the setting is the distance to the pencil. Equal arcs from both ends of a segment give 60°; wider equal arcs from two marks give a perpendicular or a bisector."
      },
      {
        "misconceptionId": "G6-CONSTRUCT:r8-B",
        "description": "Chose Yes, as long as the two crossing arcs from C and D are equal",
        "rootCause": "Construction Step Misused (Compass Arcs on an Angle) — Carried over the rule that only the crossing arcs must match, but that rule needs C and D equally far from O first.",
        "remediation": "The compass point stays on the centre and the setting is the distance to the pencil. Equal arcs from both ends of a segment give 60°; wider equal arcs from two marks give a perpendicular or a bisector."
      },
      {
        "misconceptionId": "G6-CONSTRUCT:r8-D",
        "description": "Chose No, because every arc must keep the first setting",
        "rootCause": "Construction Step Misused (Compass Arcs on an Angle) — Applied the same-setting rule to every arc, but the crossing arcs may use a new setting; the fault is that OC and OD differ.",
        "remediation": "The compass point stays on the centre and the setting is the distance to the pencil. Equal arcs from both ends of a segment give 60°; wider equal arcs from two marks give a perpendicular or a bisector."
      }
    ]
  },
  {
    "itemId": "r9",
    "order": 9,
    "cluster": "C1",
    "clusterName": "Points, lines and the language of angles",
    "question": "Which other name is the same angle as ∠PQO?",
    "options": [
      {
        "text": "∠QPO",
        "correct": false,
        "feedback": "Chose ∠QPO. Moved the vertex Q to the front, as if the vertex is written first, which makes P the middle letter and the vertex.",
        "misconceptionId": "G6-ANGLENAME:r9-A"
      },
      {
        "text": "∠OQP",
        "correct": true,
        "feedback": "Correct. The middle letter Q is the vertex, with arms QP and QO; writing the letters backwards keeps Q in the middle: ∠OQP."
      },
      {
        "text": "∠OPQ",
        "correct": false,
        "feedback": "Chose ∠OPQ. Sorted P, Q, O into alphabetical order, O, P, Q, which puts P in the middle instead of Q.",
        "misconceptionId": "G6-ANGLENAME:r9-C"
      },
      {
        "text": "∠POQ",
        "correct": false,
        "feedback": "Chose ∠POQ. Swapped only the last two letters of ∠PQO, which moves O to the middle and makes O the vertex.",
        "misconceptionId": "G6-ANGLENAME:r9-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the vertex from an angle's name.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-ANGLENAME:r9-A",
        "description": "Chose ∠QPO",
        "rootCause": "Angle Named With the Wrong Vertex (Middle Letter) — Moved the vertex Q to the front, as if the vertex is written first, which makes P the middle letter and the vertex.",
        "remediation": "In ∠ABC the middle letter B is the vertex and BA, BC are the arms. The two arm letters may be swapped, but the vertex always stays in the middle."
      },
      {
        "misconceptionId": "G6-ANGLENAME:r9-C",
        "description": "Chose ∠OPQ",
        "rootCause": "Angle Named With the Wrong Vertex (Middle Letter) — Sorted P, Q, O into alphabetical order, O, P, Q, which puts P in the middle instead of Q.",
        "remediation": "In ∠ABC the middle letter B is the vertex and BA, BC are the arms. The two arm letters may be swapped, but the vertex always stays in the middle."
      },
      {
        "misconceptionId": "G6-ANGLENAME:r9-D",
        "description": "Chose ∠POQ",
        "rootCause": "Angle Named With the Wrong Vertex (Middle Letter) — Swapped only the last two letters of ∠PQO, which moves O to the middle and makes O the vertex.",
        "remediation": "In ∠ABC the middle letter B is the vertex and BA, BC are the arms. The two arm letters may be swapped, but the vertex always stays in the middle."
      }
    ]
  },
  {
    "itemId": "r10",
    "order": 10,
    "cluster": "C4",
    "clusterName": "Intersecting, perpendicular and parallel lines",
    "question": "The figure shows lines PQ and AB crossing. Which of these is \\(142\\)°, and why?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 278.751 239.795\" width=\"278.751\" height=\"239.795\" role=\"img\" aria-label=\"2 straight lines through the point O, so 4 rays in all, named OP, OA, OQ, OB; marked: 38° between the first and second rays. The figure is not drawn to scale.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>2 straight lines through the point O, so 4 rays in all, named OP, OA, OQ, OB; marked: 38° between the first and second rays. The figure is not drawn to scale.</title>\n<line class=\"ray\" x1=\"139.376\" y1=\"119.897\" x2=\"218.751\" y2=\"105.901\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"139.376\" y1=\"119.897\" x2=\"193.307\" y2=\"60\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"139.376\" y1=\"119.897\" x2=\"60\" y2=\"133.894\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"139.376\" y1=\"119.897\" x2=\"85.444\" y2=\"179.795\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<text class=\"point-name\" x=\"231.554\" y=\"103.644\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"17\" font-weight=\"bold\" fill=\"#1f2937\">P</text>\n<text class=\"point-name\" x=\"202.006\" y=\"50.339\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"17\" font-weight=\"bold\" fill=\"#1f2937\">A</text>\n<text class=\"point-name\" x=\"47.197\" y=\"136.151\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"17\" font-weight=\"bold\" fill=\"#1f2937\">Q</text>\n<text class=\"point-name\" x=\"76.745\" y=\"189.456\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"17\" font-weight=\"bold\" fill=\"#1f2937\">B</text>\n<text class=\"point-name\" x=\"144.67\" y=\"129.448\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"17\" font-weight=\"bold\" fill=\"#1f2937\">O</text>\n<path class=\"angle-arc\" d=\"M 166.261 115.157 A 27.3 27.3 0 0 0 157.643 99.61\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2\"/>\n<text class=\"angle-label\" x=\"181.575\" y=\"96.506\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">38°</text>\n</svg></div>",
    "options": [
      {
        "text": "∠QOB, since opposite angles sum to \\(180\\)°",
        "correct": false,
        "feedback": "Chose ∠QOB, since opposite angles sum to \\(180\\)°. Took ∠QOB, opposite the marked angle, as \\(180\\)° − \\(38\\)° = \\(142\\)°, but opposite angles are equal, so ∠QOB = \\(38\\)°.",
        "misconceptionId": "G6-OPPOSITE:r10-A"
      },
      {
        "text": "∠AOP, since ∠AOP is next to ∠POA",
        "correct": false,
        "feedback": "Chose ∠AOP, since ∠AOP is next to ∠POA. Read ∠AOP as a new angle, but it is ∠POA with its letters reversed, the marked \\(38\\)° itself.",
        "misconceptionId": "G6-ANGLENAME:r10-B"
      },
      {
        "text": "∠BOP, since ∠BOP and ∠POA are on the straight line AB",
        "correct": true,
        "feedback": "Correct. ∠BOP and the marked ∠POA share the arm OP and lie on the straight line AB, so ∠BOP = \\(180\\)° − \\(38\\)° = \\(142\\)°."
      },
      {
        "text": "∠POQ, since ∠POQ is next to ∠POA on the line PQ",
        "correct": false,
        "feedback": "Chose ∠POQ, since ∠POQ is next to ∠POA on the line PQ. Named the neighbour by the two ends of line PQ, but ∠POQ is the straight angle of \\(180\\)°; the neighbour on PQ is ∠AOQ.",
        "misconceptionId": "G6-ANGLETYPE:r10-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for telling the angle beside a given angle from the one opposite it.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-OPPOSITE:r10-A",
        "description": "Chose ∠QOB, since opposite angles sum to \\(180\\)°",
        "rootCause": "Opposite and Neighbouring Angles Confused (Crossing Lines) — Took ∠QOB, opposite the marked angle, as \\(180\\)° − \\(38\\)° = \\(142\\)°, but opposite angles are equal, so ∠QOB = \\(38\\)°.",
        "remediation": "Where two lines cross, opposite angles are equal and neighbouring angles (sharing an arm on a straight line) add to 180°."
      },
      {
        "misconceptionId": "G6-ANGLENAME:r10-B",
        "description": "Chose ∠AOP, since ∠AOP is next to ∠POA",
        "rootCause": "Angle Named With the Wrong Vertex (Middle Letter) — Read ∠AOP as a new angle, but it is ∠POA with its letters reversed, the marked \\(38\\)° itself.",
        "remediation": "In ∠ABC the middle letter B is the vertex and BA, BC are the arms. The two arm letters may be swapped, but the vertex always stays in the middle."
      },
      {
        "misconceptionId": "G6-ANGLETYPE:r10-D",
        "description": "Chose ∠POQ, since ∠POQ is next to ∠POA on the line PQ",
        "rootCause": "Angle Type Misjudged (Acute, Obtuse, Reflex) — Named the neighbour by the two ends of line PQ, but ∠POQ is the straight angle of \\(180\\)°; the neighbour on PQ is ∠AOQ.",
        "remediation": "Acute is under 90°, right is 90°, obtuse is between 90° and 180°, straight is 180°, reflex is between 180° and 360°, complete is 360°."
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
  title: "Lines and Angles — Speed & Strategy",
  subtitle: "Grade 6 · Level 4 · Speed & Strategy · Olympiad Simulation",
  description: "A 24-minute timed diagnostic mixing Speed, Core, Hard and Trap items across every lines and angles cluster.",
  clusterNames: CLUSTER_NAMES,
  gateReviewHTML: "<p><strong>Warm-up done.</strong> The first 16 diagnostic questions are timed: you have 24 minutes for them. Some are quick; others take two or three steps, so plan your time. Some look routine but hide a common pitfall: read each question carefully before you answer. The last 4 diagnostic questions are challenge questions and are not timed. The re-check questions after the diagnostic are not timed either. If a question is eating your time, make your best choice and move on.</p><p>You will meet all six topics, mixed together. The clock starts when you continue, and it stops after question 16.</p>",
  timedSeconds: 1440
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
