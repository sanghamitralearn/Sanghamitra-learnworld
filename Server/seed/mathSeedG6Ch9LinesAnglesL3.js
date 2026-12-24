// Lines and Angles — Grade 6, Level 3 (Synthesis).
// Warm-up, diagnostic and spaced recheck items, converted from
// ch09-lines-angles-level-3.json (v4 text bank) by seed/tools/convertG6Json.js.
// Run with: node seed/mathSeedG6Ch9LinesAnglesL3.js
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const MathChapter = require('../model/MathChapter');
const MathQuestion = require('../model/MathQuestion');

const GRADE = "grade-6";
const GRADE_LABEL = "Grade 6";
const CHAPTER_SLUG = "ch-9-lines-angles";
const CHAPTER_NAME = "Lines and Angles";
const LEVEL = 3;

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
    "question": "Which letter is the vertex of both ∠DAB and ∠BAC?",
    "options": [
      {
        "text": "The point B",
        "correct": false,
        "feedback": "Chose The point B. Took a letter that appears in both names as the vertex, but B is an end letter in both.",
        "misconceptionId": "G6-ANGLENAME:w1-A"
      },
      {
        "text": "The point D",
        "correct": false,
        "feedback": "Chose The point D. Took the first letter of the first name as the vertex, but the vertex is the middle letter.",
        "misconceptionId": "G6-ANGLENAME:w1-B"
      },
      {
        "text": "The point A",
        "correct": true,
        "feedback": "Correct. A is the middle letter of both names, so A is the vertex of both angles."
      },
      {
        "text": "The point C",
        "correct": false,
        "feedback": "Chose The point C. Took the last letter of the second name as the vertex, but the vertex is the middle letter.",
        "misconceptionId": "G6-ANGLENAME:w1-D"
      }
    ],
    "retryHint": "Find the middle letter of each angle name.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-ANGLENAME:w1-A",
        "description": "Chose The point B",
        "rootCause": "Angle Named With the Wrong Vertex (Middle Letter) — Took a letter that appears in both names as the vertex, but B is an end letter in both.",
        "remediation": "In ∠ABC the middle letter B is the vertex and BA, BC are the arms. The two arm letters may be swapped, but the vertex always stays in the middle."
      },
      {
        "misconceptionId": "G6-ANGLENAME:w1-B",
        "description": "Chose The point D",
        "rootCause": "Angle Named With the Wrong Vertex (Middle Letter) — Took the first letter of the first name as the vertex, but the vertex is the middle letter.",
        "remediation": "In ∠ABC the middle letter B is the vertex and BA, BC are the arms. The two arm letters may be swapped, but the vertex always stays in the middle."
      },
      {
        "misconceptionId": "G6-ANGLENAME:w1-D",
        "description": "Chose The point C",
        "rootCause": "Angle Named With the Wrong Vertex (Middle Letter) — Took the last letter of the second name as the vertex, but the vertex is the middle letter.",
        "remediation": "In ∠ABC the middle letter B is the vertex and BA, BC are the arms. The two arm letters may be swapped, but the vertex always stays in the middle."
      }
    ]
  },
  {
    "itemId": "w2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Intersecting, perpendicular and parallel lines",
    "question": "Crossing lines: opposite angles \\(a + b = 132\\)°; \\(c + a = 180\\)°. Find the value of c.",
    "options": [
      {
        "text": "\\(66\\)°",
        "correct": false,
        "feedback": "Chose \\(66\\)°. Halved the sum, \\(132\\)° ÷ \\(2 = 66\\)°, but gave a instead of c.",
        "misconceptionId": "G6-BISECT:w2-A"
      },
      {
        "text": "\\(48\\)°",
        "correct": false,
        "feedback": "Chose \\(48\\)°. Took the sum away from \\(180\\)° instead of halving it: \\(180\\)° − \\(132\\)° = \\(48\\)°, which is no angle at the crossing.",
        "misconceptionId": "G6-OPSWAP:w2-B"
      },
      {
        "text": "\\(246\\)°",
        "correct": false,
        "feedback": "Chose \\(246\\)°. Added after halving: \\(180\\)° + \\(66\\)° = \\(246\\)°, instead of subtracting.",
        "misconceptionId": "G6-OPSWAP:w2-C"
      },
      {
        "text": "\\(114\\)°",
        "correct": true,
        "feedback": "Correct. Opposite angles are equal, so \\(a = 132\\)° ÷ \\(2 = 66\\)°. Then \\(c = 180\\)° − \\(66\\)° = \\(114\\)°."
      }
    ],
    "retryHint": "Equal opposite angles share the sum between them; find one of them first, then use the straight line.",
    "backward": "New in this chapter; no Stage 6 source covers opposite angles or angles on a straight line.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-BISECT:w2-A",
        "description": "Chose \\(66\\)°",
        "rootCause": "Bisected Angle Halved or Doubled Wrongly (Angle Bisector) — Halved the sum, \\(132\\)° ÷ \\(2 = 66\\)°, but gave a instead of c.",
        "remediation": "A bisector splits an angle into two equal halves: half = whole ÷ 2, and whole = half × 2. Check which one the question gives and which it asks for."
      },
      {
        "misconceptionId": "G6-OPSWAP:w2-B",
        "description": "Chose \\(48\\)°",
        "rootCause": "Wrong Operation Substituted — Took the sum away from \\(180\\)° instead of halving it: \\(180\\)° − \\(132\\)° = \\(48\\)°, which is no angle at the crossing.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G6-OPSWAP:w2-C",
        "description": "Chose \\(246\\)°",
        "rootCause": "Wrong Operation Substituted — Added after halving: \\(180\\)° + \\(66\\)° = \\(246\\)°, instead of subtracting.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "w3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Measuring and classifying angles",
    "question": "The hour hand of a clock runs for \\(6\\) hours. Which turn does it make?",
    "options": [
      {
        "text": "\\(180\\)° clockwise",
        "correct": true,
        "feedback": "Correct. The hour hand turns \\(360\\)° ÷ \\(12 = 30\\)° an hour, so \\(6\\) hours is \\(6 × 30\\)° = \\(180\\)°, clockwise."
      },
      {
        "text": "\\(180\\)° anticlockwise",
        "correct": false,
        "feedback": "Chose \\(180\\)° anticlockwise. Found \\(6 × 30\\)° = \\(180\\)° but turned the hand the wrong way: an hour hand moves clockwise.",
        "misconceptionId": "G6-TURNS:w3-B"
      },
      {
        "text": "\\(6\\)° clockwise",
        "correct": false,
        "feedback": "Chose \\(6\\)° clockwise. Took each of the \\(6\\) hours as one degree: \\(6 × 1\\)° = \\(6\\)°.",
        "misconceptionId": "G6-TURNS:w3-C"
      },
      {
        "text": "\\(360\\)° clockwise",
        "correct": false,
        "feedback": "Chose \\(360\\)° clockwise. Used \\(60\\)° an hour: \\(6 × 60\\)° = \\(360\\)°, but an hour is \\(360\\)° ÷ \\(12 = 30\\)°.",
        "misconceptionId": "G6-TURNS:w3-D"
      }
    ],
    "retryHint": "Find how many hours the hand takes to go once round, then share \\(360\\)° between them.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-TURNS:w3-B",
        "description": "Chose \\(180\\)° anticlockwise",
        "rootCause": "Turn Given the Wrong Number of Degrees (Angle of a Turn) — Found \\(6 × 30\\)° = \\(180\\)° but turned the hand the wrong way: an hour hand moves clockwise.",
        "remediation": "A full turn is 360°, a half turn 180°, a quarter turn 90°, a three-quarter turn 270°. A minute hand turns 6° a minute, an hour hand 30° an hour, clockwise."
      },
      {
        "misconceptionId": "G6-TURNS:w3-C",
        "description": "Chose \\(6\\)° clockwise",
        "rootCause": "Turn Given the Wrong Number of Degrees (Angle of a Turn) — Took each of the \\(6\\) hours as one degree: \\(6 × 1\\)° = \\(6\\)°.",
        "remediation": "A full turn is 360°, a half turn 180°, a quarter turn 90°, a three-quarter turn 270°. A minute hand turns 6° a minute, an hour hand 30° an hour, clockwise."
      },
      {
        "misconceptionId": "G6-TURNS:w3-D",
        "description": "Chose \\(360\\)° clockwise",
        "rootCause": "Turn Given the Wrong Number of Degrees (Angle of a Turn) — Used \\(60\\)° an hour: \\(6 × 60\\)° = \\(360\\)°, but an hour is \\(360\\)° ÷ \\(12 = 30\\)°.",
        "remediation": "A full turn is 360°, a half turn 180°, a quarter turn 90°, a three-quarter turn 270°. A minute hand turns 6° a minute, an hour hand 30° an hour, clockwise."
      }
    ]
  },
  {
    "itemId": "w4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Constructions and drawing",
    "question": "Bisecting ∠AOB: an arc from O marks C and D. What step comes next?",
    "options": [
      {
        "text": "Join C to D and call that line the bisector",
        "correct": false,
        "feedback": "Chose Join C to D and call that line the bisector. Joined the two points just made, but CD cuts across the angle and does not pass through O.",
        "misconceptionId": "G6-BISECT:w4-A"
      },
      {
        "text": "From C and D, mark equal arcs that cross",
        "correct": true,
        "feedback": "Correct. Equal arcs from C and D cross at a point on the bisector, and O is then joined to it."
      },
      {
        "text": "Measure ∠AOB and halve it",
        "correct": false,
        "feedback": "Chose Measure ∠AOB and halve it. Used measuring in place of the compass step, but this construction is made with arcs only.",
        "misconceptionId": "G6-CONSTRUCT:w4-C"
      },
      {
        "text": "Join O to the middle of the first arc by eye",
        "correct": false,
        "feedback": "Chose Join O to the middle of the first arc by eye. Judged the middle by eye on an arc, but the bisector needs a crossing point made by two arcs.",
        "misconceptionId": "G6-CONSTRUCT:w4-D"
      }
    ],
    "retryHint": "Ask what new point is needed before O can be joined to anything.",
    "backward": "New in this chapter; no Stage 6 source covers compass constructions.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-BISECT:w4-A",
        "description": "Chose Join C to D and call that line the bisector",
        "rootCause": "Bisected Angle Halved or Doubled Wrongly (Angle Bisector) — Joined the two points just made, but CD cuts across the angle and does not pass through O.",
        "remediation": "A bisector splits an angle into two equal halves: half = whole ÷ 2, and whole = half × 2. Check which one the question gives and which it asks for."
      },
      {
        "misconceptionId": "G6-CONSTRUCT:w4-C",
        "description": "Chose Measure ∠AOB and halve it",
        "rootCause": "Construction Step Misused (Compass Arcs on an Angle) — Used measuring in place of the compass step, but this construction is made with arcs only.",
        "remediation": "The compass point stays on the centre and the setting is the distance to the pencil. Equal arcs from both ends of a segment give 60°; wider equal arcs from two marks give a perpendicular or a bisector."
      },
      {
        "misconceptionId": "G6-CONSTRUCT:w4-D",
        "description": "Chose Join O to the middle of the first arc by eye",
        "rootCause": "Construction Step Misused (Compass Arcs on an Angle) — Judged the middle by eye on an arc, but the bisector needs a crossing point made by two arcs.",
        "remediation": "The compass point stays on the centre and the setting is the distance to the pencil. Equal arcs from both ends of a segment give 60°; wider equal arcs from two marks give a perpendicular or a bisector."
      }
    ]
  },
  {
    "itemId": "w5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Angles at a point, on a line, in a triangle and in a quadrilateral",
    "question": "Around O: \\(x + 150\\)° + \\(98\\)° = \\(360\\)°. Find the value of \\(x\\).",
    "options": [
      {
        "text": "\\(x = 248\\)°",
        "correct": false,
        "feedback": "Chose \\(x = 248\\)°. Added the two given angles, \\(150\\)° + \\(98\\)° = \\(248\\)°, instead of subtracting them from \\(360\\)°.",
        "misconceptionId": "G6-OPSWAP:w5-A"
      },
      {
        "text": "\\(x = 210\\)°",
        "correct": false,
        "feedback": "Chose \\(x = 210\\)°. Subtracted only \\(150\\)° from \\(360\\)°, so \\(360\\)° − \\(150\\)° = \\(210\\)°, and left \\(98\\)° in the answer.",
        "misconceptionId": "G6-INCOMPLETE:w5-B"
      },
      {
        "text": "\\(x = 112\\)°",
        "correct": true,
        "feedback": "Correct. Take both given angles from \\(360\\)°: \\(360\\)° − \\(150\\)° − \\(98\\)° = \\(112\\)°."
      },
      {
        "text": "\\(x = 262\\)°",
        "correct": false,
        "feedback": "Chose \\(x = 262\\)°. Took \\(98\\)° from \\(360\\)°, \\(360\\)° − \\(98\\)° = \\(262\\)°, but never took away the \\(150\\)°.",
        "misconceptionId": "G6-OTHER:w5-D"
      }
    ],
    "retryHint": "Subtract each given angle from \\(360\\)° in turn.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-OPSWAP:w5-A",
        "description": "Chose \\(x = 248\\)°",
        "rootCause": "Wrong Operation Substituted — Added the two given angles, \\(150\\)° + \\(98\\)° = \\(248\\)°, instead of subtracting them from \\(360\\)°.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:w5-B",
        "description": "Chose \\(x = 210\\)°",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Subtracted only \\(150\\)° from \\(360\\)°, so \\(360\\)° − \\(150\\)° = \\(210\\)°, and left \\(98\\)° in the answer.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G6-OTHER:w5-D",
        "description": "Chose \\(x = 262\\)°",
        "rootCause": "Not Yet Grouped (Grade 6) — Took \\(98\\)° from \\(360\\)°, \\(360\\)° − \\(98\\)° = \\(262\\)°, but never took away the \\(150\\)°.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "w6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "OD bisects ∠POQ: each half = \\(29\\)°. Around O, ∠POQ + \\(c = 360\\)°. What size is c?",
    "options": [
      {
        "text": "\\(c = 58\\)°",
        "correct": false,
        "feedback": "Chose \\(c = 58\\)°. Doubled \\(29\\)° to get ∠POQ and stopped: \\(29\\)° × \\(2 = 58\\)°, but that is ∠POQ, not c.",
        "misconceptionId": "G6-BISECT:w6-A"
      },
      {
        "text": "\\(c = 122\\)°",
        "correct": false,
        "feedback": "Chose \\(c = 122\\)°. Took the total as \\(180\\)°: \\(180\\)° − \\(58\\)° = \\(122\\)°, but the angles around O total \\(360\\)°.",
        "misconceptionId": "G6-ANGLESUM:w6-B"
      },
      {
        "text": "\\(c = 331\\)°",
        "correct": false,
        "feedback": "Chose \\(c = 331\\)°. Subtracted one half from \\(360\\)° without doubling it first: \\(360\\)° − \\(29\\)° = \\(331\\)°.",
        "misconceptionId": "G6-BISECT:w6-C"
      },
      {
        "text": "\\(c = 302\\)°",
        "correct": true,
        "feedback": "Correct. ∠POQ = \\(29\\)° × \\(2 = 58\\)°, so \\(c = 360\\)° − \\(58\\)° = \\(302\\)°."
      }
    ],
    "retryHint": "Build the whole angle from its two equal halves before using the total.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-BISECT:w6-A",
        "description": "Chose \\(c = 58\\)°",
        "rootCause": "Bisected Angle Halved or Doubled Wrongly (Angle Bisector) — Doubled \\(29\\)° to get ∠POQ and stopped: \\(29\\)° × \\(2 = 58\\)°, but that is ∠POQ, not c.",
        "remediation": "A bisector splits an angle into two equal halves: half = whole ÷ 2, and whole = half × 2. Check which one the question gives and which it asks for."
      },
      {
        "misconceptionId": "G6-ANGLESUM:w6-B",
        "description": "Chose \\(c = 122\\)°",
        "rootCause": "Angle Total Used Wrongly (Line, Point, Triangle, Quadrilateral) — Took the total as \\(180\\)°: \\(180\\)° − \\(58\\)° = \\(122\\)°, but the angles around O total \\(360\\)°.",
        "remediation": "Angles on a straight line add to 180°, round a point to 360°, in a triangle to 180° and in a quadrilateral to 360°. Take every given angle off the right total."
      },
      {
        "misconceptionId": "G6-BISECT:w6-C",
        "description": "Chose \\(c = 331\\)°",
        "rootCause": "Bisected Angle Halved or Doubled Wrongly (Angle Bisector) — Subtracted one half from \\(360\\)° without doubling it first: \\(360\\)° − \\(29\\)° = \\(331\\)°.",
        "remediation": "A bisector splits an angle into two equal halves: half = whole ÷ 2, and whole = half × 2. Check which one the question gives and which it asks for."
      }
    ]
  },
  {
    "itemId": "w7",
    "order": 7,
    "cluster": "C3",
    "clusterName": "Angles at a point, on a line, in a triangle and in a quadrilateral",
    "question": "In triangle ABC, ∠B = ∠C and ∠\\(A = 76\\)°. Find the size of ∠B.",
    "options": [
      {
        "text": "∠\\(B = 52\\)°",
        "correct": true,
        "feedback": "Correct. ∠B and ∠C share \\(180\\)° − \\(76\\)° = \\(104\\)°, so ∠\\(B = 104\\)° ÷ \\(2 = 52\\)°."
      },
      {
        "text": "∠\\(B = 28\\)°",
        "correct": false,
        "feedback": "Chose ∠\\(B = 28\\)°. Took ∠B to be \\(76\\)° as well, so \\(180\\)° − \\(76\\)° − \\(76\\)° = \\(28\\)°, instead of sharing what is left.",
        "misconceptionId": "G6-WRONGOP:w7-B"
      },
      {
        "text": "∠\\(B = 104\\)°",
        "correct": false,
        "feedback": "Chose ∠\\(B = 104\\)°. Subtracted \\(76\\)° from \\(180\\)°, \\(180\\)° − \\(76\\)° = \\(104\\)°, and stopped before sharing it between ∠B and ∠C.",
        "misconceptionId": "G6-ORDER:w7-C"
      },
      {
        "text": "∠\\(B = 76\\)°",
        "correct": false,
        "feedback": "Chose ∠\\(B = 76\\)°. Repeated the given angle for ∠B, but \\(76\\)° + \\(76\\)° + \\(76\\)° = \\(228\\)°, not \\(180\\)°.",
        "misconceptionId": "G6-OPPOSITE:w7-D"
      }
    ],
    "retryHint": "Find what the two equal angles share, then split it into two.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-WRONGOP:w7-B",
        "description": "Chose ∠\\(B = 28\\)°",
        "rootCause": "Wrong Operation Substituted — Took ∠B to be \\(76\\)° as well, so \\(180\\)° − \\(76\\)° − \\(76\\)° = \\(28\\)°, instead of sharing what is left.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G6-ORDER:w7-C",
        "description": "Chose ∠\\(B = 104\\)°",
        "rootCause": "Numbers Compared or Ordered Incorrectly — Subtracted \\(76\\)° from \\(180\\)°, \\(180\\)° − \\(76\\)° = \\(104\\)°, and stopped before sharing it between ∠B and ∠C.",
        "remediation": "Compare the number of digits first, then the digits place by place from the left."
      },
      {
        "misconceptionId": "G6-OPPOSITE:w7-D",
        "description": "Chose ∠\\(B = 76\\)°",
        "rootCause": "Opposite and Neighbouring Angles Confused (Crossing Lines) — Repeated the given angle for ∠B, but \\(76\\)° + \\(76\\)° + \\(76\\)° = \\(228\\)°, not \\(180\\)°.",
        "remediation": "Where two lines cross, opposite angles are equal and neighbouring angles (sharing an arm on a straight line) add to 180°."
      }
    ]
  },
  {
    "itemId": "w8",
    "order": 8,
    "cluster": "C3",
    "clusterName": "Angles at a point, on a line, in a triangle and in a quadrilateral",
    "question": "Straight line: \\(a + b = 180\\)°. Around O: \\(a + b + c = 180\\)°. Which claim needs correcting?",
    "options": [
      {
        "text": "Straight line: its total is \\(360\\)°",
        "correct": false,
        "feedback": "Chose Straight line: its total is \\(360\\)°. Doubled the line's total: \\(180\\)° × \\(2 = 360\\)°, but a line is a half turn and its \\(180\\)° is right.",
        "misconceptionId": "G6-BISECT:w8-A"
      },
      {
        "text": "Around a point: its total is \\(360\\)°",
        "correct": true,
        "feedback": "Correct. A full turn is two half turns, so the angles around a point total \\(180\\)° × \\(2 = 360\\)°."
      },
      {
        "text": "Both: each total is \\(360\\)°",
        "correct": false,
        "feedback": "Chose Both: each total is \\(360\\)°. Changed both totals to \\(360\\)°, but a straight line is half of that: \\(360\\)° ÷ \\(2 = 180\\)°.",
        "misconceptionId": "G6-BISECT:w8-C"
      },
      {
        "text": "Neither: both totals are right",
        "correct": false,
        "feedback": "Chose Neither: both totals are right. Accepted both claims as written, but a full turn is two half turns: \\(180\\)° × \\(2 = 360\\)°.",
        "misconceptionId": "G6-BISECT:w8-D"
      }
    ],
    "retryHint": "Compare each total with a half turn and with a full turn.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-BISECT:w8-A",
        "description": "Chose Straight line: its total is \\(360\\)°",
        "rootCause": "Bisected Angle Halved or Doubled Wrongly (Angle Bisector) — Doubled the line's total: \\(180\\)° × \\(2 = 360\\)°, but a line is a half turn and its \\(180\\)° is right.",
        "remediation": "A bisector splits an angle into two equal halves: half = whole ÷ 2, and whole = half × 2. Check which one the question gives and which it asks for."
      },
      {
        "misconceptionId": "G6-BISECT:w8-C",
        "description": "Chose Both: each total is \\(360\\)°",
        "rootCause": "Bisected Angle Halved or Doubled Wrongly (Angle Bisector) — Changed both totals to \\(360\\)°, but a straight line is half of that: \\(360\\)° ÷ \\(2 = 180\\)°.",
        "remediation": "A bisector splits an angle into two equal halves: half = whole ÷ 2, and whole = half × 2. Check which one the question gives and which it asks for."
      },
      {
        "misconceptionId": "G6-BISECT:w8-D",
        "description": "Chose Neither: both totals are right",
        "rootCause": "Bisected Angle Halved or Doubled Wrongly (Angle Bisector) — Accepted both claims as written, but a full turn is two half turns: \\(180\\)° × \\(2 = 360\\)°.",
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
    "question": "Meena's compass, set to AB, marks arcs from A and B meeting at C. AC = \\(5.4\\) cm. How many mm is A from AB's mid-point?",
    "options": [
      {
        "text": "\\(54\\) mm",
        "correct": false,
        "feedback": "Chose \\(54\\) mm. Gave the whole of AB, \\(5.4 × 10 = 54\\), as the distance to the mid-point, without halving AB first.",
        "misconceptionId": "G6-BISECT:d1-A"
      },
      {
        "text": "\\(27\\) mm",
        "correct": true,
        "feedback": "Correct. The compass kept the length AB, so the arc from A gives AC = AB = \\(5.4\\) cm. The mid-point halves AB: \\(5.4 ÷ 2 = 2.7\\) cm, and \\(2.7 × 10 = 27\\) mm."
      },
      {
        "text": "\\(25\\) mm",
        "correct": false,
        "feedback": "Chose \\(25\\) mm. Halved only the \\(5\\) whole centimetres, \\(5 ÷ 2 = 2.5\\), then \\(2.5 × 10 = 25\\), and dropped the \\(0.4\\) cm.",
        "misconceptionId": "G6-BISECT:d1-C"
      },
      {
        "text": "\\(2.7\\) mm",
        "correct": false,
        "feedback": "Chose \\(2.7\\) mm. Halved AB correctly, \\(5.4 ÷ 2 = 2.7\\), but wrote the answer in mm without multiplying by \\(10\\).",
        "misconceptionId": "G6-BISECT:d1-D"
      }
    ],
    "backward": "6Ml4 from earlier years covers a length such as \\(5.4\\) cm in cm and mm; new in this chapter; no Stage 6 source covers a mid-point or arcs made with one compass setting.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-BISECT:d1-A",
        "description": "Chose \\(54\\) mm",
        "rootCause": "Bisected Angle Halved or Doubled Wrongly (Angle Bisector) — Gave the whole of AB, \\(5.4 × 10 = 54\\), as the distance to the mid-point, without halving AB first.",
        "remediation": "A bisector splits an angle into two equal halves: half = whole ÷ 2, and whole = half × 2. Check which one the question gives and which it asks for."
      },
      {
        "misconceptionId": "G6-BISECT:d1-C",
        "description": "Chose \\(25\\) mm",
        "rootCause": "Bisected Angle Halved or Doubled Wrongly (Angle Bisector) — Halved only the \\(5\\) whole centimetres, \\(5 ÷ 2 = 2.5\\), then \\(2.5 × 10 = 25\\), and dropped the \\(0.4\\) cm.",
        "remediation": "A bisector splits an angle into two equal halves: half = whole ÷ 2, and whole = half × 2. Check which one the question gives and which it asks for."
      },
      {
        "misconceptionId": "G6-BISECT:d1-D",
        "description": "Chose \\(2.7\\) mm",
        "rootCause": "Bisected Angle Halved or Doubled Wrongly (Angle Bisector) — Halved AB correctly, \\(5.4 ÷ 2 = 2.7\\), but wrote the answer in mm without multiplying by \\(10\\).",
        "remediation": "A bisector splits an angle into two equal halves: half = whole ÷ 2, and whole = half × 2. Check which one the question gives and which it asks for."
      }
    ]
  },
  {
    "itemId": "d2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Intersecting, perpendicular and parallel lines",
    "question": "In the figure the lines are parallel. Find the value of \\(x\\).<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 313.153 301.078\" width=\"313.153\" height=\"301.078\" role=\"img\" aria-label=\"Two parallel lines, each marked with a single arrow, are cut by a straight line at P on the upper parallel and Q on the lower; marked: 3x + 6° to the right of P; 78° to the right of Q. The figure is not drawn to scale.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>Two parallel lines, each marked with a single arrow, are cut by a straight line at P on the upper parallel and Q on the lower; marked: 3x + 6° to the right of P; 78° to the right of Q. The figure is not drawn to scale.</title>\n<line class=\"ray\" x1=\"81.553\" y1=\"101.53\" x2=\"253.153\" y2=\"101.53\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"60\" y1=\"202.93\" x2=\"231.6\" y2=\"202.93\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"137.691\" y1=\"241.078\" x2=\"175.462\" y2=\"63.382\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<text class=\"point-name\" x=\"179.565\" y=\"116.61\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"17\" font-weight=\"bold\" fill=\"#1f2937\">P</text>\n<text class=\"point-name\" x=\"158.012\" y=\"218.01\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"17\" font-weight=\"bold\" fill=\"#1f2937\">Q</text>\n<path class=\"par-mark\" d=\"M 160.738 97.397 L 167.353 101.53 L 160.738 105.663\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/>\n<path class=\"par-mark\" d=\"M 139.185 198.797 L 145.8 202.93 L 139.185 207.063\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/>\n<path class=\"angle-arc\" d=\"M 194.653 101.53 A 27.3 27.3 0 0 0 173.029 74.826\" fill=\"none\" stroke=\"#051230\" stroke-width=\"2.4\" stroke-dasharray=\"7 4\"/>\n<text class=\"angle-label\" x=\"211.846\" y=\"65.5\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">3x + 6°</text>\n<path class=\"angle-arc\" d=\"M 173.1 202.93 A 27.3 27.3 0 0 0 151.476 176.226\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2\"/>\n<text class=\"angle-label\" x=\"182.937\" y=\"172.857\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">78°</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(24\\)°",
        "correct": true,
        "feedback": "Correct. Same-position angles are equal, so \\(3x + 6\\)° = \\(78\\)°. Then \\(3x = 78\\)° − \\(6\\)° = \\(72\\)°, so \\(x = 72\\)° ÷ \\(3 = 24\\)°."
      },
      {
        "text": "\\(26\\)°",
        "correct": false,
        "feedback": "Chose \\(26\\)°. Divided \\(78\\)° and ignored the \\(6\\)°: \\(78\\)° ÷ \\(3 = 26\\)°.",
        "misconceptionId": "G6-INCOMPLETE:d2-B"
      },
      {
        "text": "\\(28\\)°",
        "correct": false,
        "feedback": "Chose \\(28\\)°. Added the \\(6\\)° instead of subtracting: \\(78\\)° + \\(6\\)° = \\(84\\)°, then \\(84\\)° ÷ \\(3 = 28\\)°.",
        "misconceptionId": "G6-OPSWAP:d2-C"
      },
      {
        "text": "\\(72\\)°",
        "correct": false,
        "feedback": "Chose \\(72\\)°. Subtracted \\(6\\)° from \\(78\\)°: \\(78\\)° − \\(6\\)° = \\(72\\)°, which is \\(3x\\), and stopped without dividing.",
        "misconceptionId": "G6-INCOMPLETE:d2-D"
      }
    ],
    "backward": "From Chapter 7, solving an equation for a letter; new in this chapter; no Stage 6 source covers same-position angles on parallel lines.",
    "forward": "The same idea is used next in the final level, in two items where a set square slid along a ruler keeps same-position angles equal and so draws a parallel line through a point.",
    "misconceptions": [
      {
        "misconceptionId": "G6-INCOMPLETE:d2-B",
        "description": "Chose \\(26\\)°",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Divided \\(78\\)° and ignored the \\(6\\)°: \\(78\\)° ÷ \\(3 = 26\\)°.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G6-OPSWAP:d2-C",
        "description": "Chose \\(28\\)°",
        "rootCause": "Wrong Operation Substituted — Added the \\(6\\)° instead of subtracting: \\(78\\)° + \\(6\\)° = \\(84\\)°, then \\(84\\)° ÷ \\(3 = 28\\)°.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:d2-D",
        "description": "Chose \\(72\\)°",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Subtracted \\(6\\)° from \\(78\\)°: \\(78\\)° − \\(6\\)° = \\(72\\)°, which is \\(3x\\), and stopped without dividing.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "d3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Measuring and classifying angles",
    "question": "Around O: \\(a + 85\\)° + \\(70\\)° = \\(360\\)°. Which list is in order, smallest first?",
    "options": [
      {
        "text": "a, half turn, three-quarter turn",
        "correct": false,
        "feedback": "Chose a, half turn, three-quarter turn. Used \\(180\\)° as the total around O instead of \\(360\\)°: the child found \\(a = 180\\)° − \\(85\\)° − \\(70\\)° = \\(25\\)°, so a came first. Around a point \\(a = 360\\)° − \\(85\\)° − \\(70\\)° = \\(205\\)°.",
        "misconceptionId": "G6-ANGLESUM:d3-A"
      },
      {
        "text": "three-quarter turn, half turn, a",
        "correct": false,
        "feedback": "Chose three-quarter turn, half turn, a. Counted a quarter turn as \\(45\\)°, so the three-quarter turn became \\(3 × 45\\)° = \\(135\\)°, under \\(180\\)°. A quarter turn is \\(90\\)°, so a three-quarter turn is \\(270\\)°.",
        "misconceptionId": "G6-TURNS:d3-B"
      },
      {
        "text": "half turn, three-quarter turn, a",
        "correct": false,
        "feedback": "Chose half turn, three-quarter turn, a. Took away only the \\(85\\)° and forgot the \\(70\\)°: \\(360\\)° − \\(85\\)° = \\(275\\)°, which is past \\(270\\)°. With both taken away, a is \\(205\\)°, short of \\(270\\)°.",
        "misconceptionId": "G6-INCOMPLETE:d3-C"
      },
      {
        "text": "half turn, a, three-quarter turn",
        "correct": true,
        "feedback": "Correct. \\(a = 360\\)° − \\(85\\)° − \\(70\\)° = \\(205\\)°; a half turn is \\(180\\)° and a three-quarter turn is \\(3 × 90\\)° = \\(270\\)°, so \\(180\\)° \\(&lt;\\) \\(205\\)° \\(&lt;\\) \\(270\\)°."
      }
    ],
    "backward": "6Gs6 from earlier years covers calculating angles around a point; new in this chapter; no Stage 6 source covers turns measured in degrees.",
    "forward": "The same turns in degrees return in Chapter 10 on rotation.",
    "misconceptions": [
      {
        "misconceptionId": "G6-ANGLESUM:d3-A",
        "description": "Chose a, half turn, three-quarter turn",
        "rootCause": "Angle Total Used Wrongly (Line, Point, Triangle, Quadrilateral) — Used \\(180\\)° as the total around O instead of \\(360\\)°: the child found \\(a = 180\\)° − \\(85\\)° − \\(70\\)° = \\(25\\)°, so a came first.",
        "remediation": "Around a point \\(a = 360\\)° − \\(85\\)° − \\(70\\)° = \\(205\\)°."
      },
      {
        "misconceptionId": "G6-TURNS:d3-B",
        "description": "Chose three-quarter turn, half turn, a",
        "rootCause": "Turn Given the Wrong Number of Degrees (Angle of a Turn) — Counted a quarter turn as \\(45\\)°, so the three-quarter turn became \\(3 × 45\\)° = \\(135\\)°, under \\(180\\)°.",
        "remediation": "A quarter turn is \\(90\\)°, so a three-quarter turn is \\(270\\)°."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:d3-C",
        "description": "Chose half turn, three-quarter turn, a",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Took away only the \\(85\\)° and forgot the \\(70\\)°: \\(360\\)° − \\(85\\)° = \\(275\\)°, which is past \\(270\\)°.",
        "remediation": "With both taken away, a is \\(205\\)°, short of \\(270\\)°."
      }
    ]
  },
  {
    "itemId": "d4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Constructions and drawing",
    "question": "Arcs of radius OB from O, B cross at Q. Find ∠AOQ on line AOB.",
    "options": [
      {
        "text": "∠AOQ = \\(60\\)°",
        "correct": false,
        "feedback": "Chose ∠AOQ = \\(60\\)°. Gave the angle the arcs make, ∠BOQ = \\(60\\)°, but ∠AOQ is the other angle on the straight line, so it is \\(180\\)° − \\(60\\)° = \\(120\\)°.",
        "misconceptionId": "G6-CONSTRUCT:d4-A"
      },
      {
        "text": "∠AOQ = \\(90\\)°",
        "correct": false,
        "feedback": "Chose ∠AOQ = \\(90\\)°. Took equal arcs for the perpendicular construction, so ∠BOQ became \\(90\\)° and \\(180\\)° − \\(90\\)° = \\(90\\)°, but three equal sides make ∠BOQ = \\(60\\)°.",
        "misconceptionId": "G6-CONSTRUCT:d4-B"
      },
      {
        "text": "∠AOQ = \\(120\\)°",
        "correct": true,
        "feedback": "Correct. OB = OQ = BQ, so triangle OBQ has three equal angles and ∠BOQ = \\(180\\)° ÷ \\(3 = 60\\)°. On the straight line AOB, ∠AOQ = \\(180\\)° − \\(60\\)° = \\(120\\)°."
      },
      {
        "text": "∠AOQ = \\(30\\)°",
        "correct": false,
        "feedback": "Chose ∠AOQ = \\(30\\)°. Treated the straight line as a right angle, \\(90\\)° − \\(60\\)° = \\(30\\)°, but the two angles on line AOB add to \\(180\\)°.",
        "misconceptionId": "G6-RIGHTASSUME:d4-D"
      }
    ],
    "backward": "New in this chapter; no Stage 6 source covers compass constructions, that a triangle with three equal sides has three equal angles of \\(60\\)°, or a straight line's \\(180\\)°.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-CONSTRUCT:d4-A",
        "description": "Chose ∠AOQ = \\(60\\)°",
        "rootCause": "Construction Step Misused (Compass Arcs on an Angle) — Gave the angle the arcs make, ∠BOQ = \\(60\\)°, but ∠AOQ is the other angle on the straight line, so it is \\(180\\)° − \\(60\\)° = \\(120\\)°.",
        "remediation": "The compass point stays on the centre and the setting is the distance to the pencil. Equal arcs from both ends of a segment give 60°; wider equal arcs from two marks give a perpendicular or a bisector."
      },
      {
        "misconceptionId": "G6-CONSTRUCT:d4-B",
        "description": "Chose ∠AOQ = \\(90\\)°",
        "rootCause": "Construction Step Misused (Compass Arcs on an Angle) — Took equal arcs for the perpendicular construction, so ∠BOQ became \\(90\\)° and \\(180\\)° − \\(90\\)° = \\(90\\)°, but three equal sides make ∠BOQ = \\(60\\)°.",
        "remediation": "The compass point stays on the centre and the setting is the distance to the pencil. Equal arcs from both ends of a segment give 60°; wider equal arcs from two marks give a perpendicular or a bisector."
      },
      {
        "misconceptionId": "G6-RIGHTASSUME:d4-D",
        "description": "Chose ∠AOQ = \\(30\\)°",
        "rootCause": "Right Angle Taken Where None Is Given (Angle Total) — Treated the straight line as a right angle, \\(90\\)° − \\(60\\)° = \\(30\\)°, but the two angles on line AOB add to \\(180\\)°.",
        "remediation": "Use a right angle only when the figure marks it or the words say perpendicular. A straight line is 180°, two right angles, not one."
      }
    ]
  },
  {
    "itemId": "d5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Angles at a point, on a line, in a triangle and in a quadrilateral",
    "question": "Angles on a straight line: \\(a + 2a + 27\\)° = \\(180\\)°. Find the largest angle.",
    "options": [
      {
        "text": "\\(51\\)°",
        "correct": false,
        "feedback": "Chose \\(51\\)°. Found a, \\(153\\)° ÷ \\(3 = 51\\)°, and stopped before doubling it to get the largest angle \\(2a\\).",
        "misconceptionId": "G6-BISECT:d5-A"
      },
      {
        "text": "\\(153\\)°",
        "correct": false,
        "feedback": "Chose \\(153\\)°. Subtracted \\(27\\)° from \\(180\\)°, \\(180\\)° − \\(27\\)° = \\(153\\)°, and took it as the largest angle without sharing it between a and \\(2a\\).",
        "misconceptionId": "G6-INCOMPLETE:d5-B"
      },
      {
        "text": "\\(102\\)°",
        "correct": true,
        "feedback": "Correct. \\(a + 2a = 3a\\), so \\(3a = 180\\)° − \\(27\\)° = \\(153\\)° and \\(a = 153\\)° ÷ \\(3 = 51\\)°; the largest angle is \\(2a = 2 × 51\\)° = \\(102\\)°."
      },
      {
        "text": "\\(120\\)°",
        "correct": false,
        "feedback": "Chose \\(120\\)°. Ignored the \\(27\\)°, so \\(180\\)° ÷ \\(3 = 60\\)°, then doubled it: \\(2 × 60\\)° = \\(120\\)°, but \\(27\\)° is also on the line.",
        "misconceptionId": "G6-BISECT:d5-D"
      }
    ],
    "backward": "From Chapter 7, solving an equation for a letter; new in this chapter; no Stage 6 source covers a straight line's \\(180\\)°.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-BISECT:d5-A",
        "description": "Chose \\(51\\)°",
        "rootCause": "Bisected Angle Halved or Doubled Wrongly (Angle Bisector) — Found a, \\(153\\)° ÷ \\(3 = 51\\)°, and stopped before doubling it to get the largest angle \\(2a\\).",
        "remediation": "A bisector splits an angle into two equal halves: half = whole ÷ 2, and whole = half × 2. Check which one the question gives and which it asks for."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:d5-B",
        "description": "Chose \\(153\\)°",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Subtracted \\(27\\)° from \\(180\\)°, \\(180\\)° − \\(27\\)° = \\(153\\)°, and took it as the largest angle without sharing it between a and \\(2a\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G6-BISECT:d5-D",
        "description": "Chose \\(120\\)°",
        "rootCause": "Bisected Angle Halved or Doubled Wrongly (Angle Bisector) — Ignored the \\(27\\)°, so \\(180\\)° ÷ \\(3 = 60\\)°, then doubled it: \\(2 × 60\\)° = \\(120\\)°, but \\(27\\)° is also on the line.",
        "remediation": "A bisector splits an angle into two equal halves: half = whole ÷ 2, and whole = half × 2. Check which one the question gives and which it asks for."
      }
    ]
  },
  {
    "itemId": "d6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "Triangle: \\(46\\)°, \\(62\\)°, \\(x = 72\\)°. Opposite \\(x\\) at a crossing, \\(y = 108\\)°; which needs correcting?",
    "options": [
      {
        "text": "\\(y\\): opposite angles are equal, so \\(y = 72\\)°",
        "correct": true,
        "feedback": "Correct. \\(46\\)° + \\(62\\)° = \\(108\\)°, so \\(x = 180\\)° − \\(108\\)° = \\(72\\)° and \\(x\\) is right. \\(y\\) is opposite \\(x\\) where the lines cross, and opposite angles are equal, so \\(y = 72\\)°, not \\(108\\)°."
      },
      {
        "text": "Neither: \\(y\\) and \\(x\\) lie on a straight line, so \\(y = 108\\)°",
        "correct": false,
        "feedback": "Chose Neither: \\(y\\) and \\(x\\) lie on a straight line, so \\(y = 108\\)°. Took \\(y\\) as the neighbour of \\(x\\), which makes \\(180\\)° − \\(72\\)° = \\(108\\)° with it; but \\(y\\) is opposite \\(x\\) where the lines cross, and opposite angles are equal, so \\(y = 72\\)°.",
        "misconceptionId": "G6-OPPOSITE:d6-B"
      },
      {
        "text": "\\(x\\): \\(46\\)° and \\(62\\)° add to give \\(x = 108\\)°",
        "correct": false,
        "feedback": "Chose \\(x\\): \\(46\\)° and \\(62\\)° add to give \\(x = 108\\)°. Added the two given angles, \\(46\\)° + \\(62\\)° = \\(108\\)°, and took the sum as \\(x\\); but the three angles make \\(180\\)°, so \\(x = 180\\)° − \\(108\\)° = \\(72\\)°, as written.",
        "misconceptionId": "G6-ANGLESUM:d6-C"
      },
      {
        "text": "\\(x\\): take \\(62\\)° from \\(180\\)°, so \\(x = 118\\)°",
        "correct": false,
        "feedback": "Chose \\(x\\): take \\(62\\)° from \\(180\\)°, so \\(x = 118\\)°. Took away only \\(62\\)°, \\(180\\)° − \\(62\\)° = \\(118\\)°, leaving \\(46\\)° in; both given angles come off the \\(180\\)°: \\(180\\)° − \\(46\\)° − \\(62\\)° = \\(72\\)°, so \\(x\\) is right.",
        "misconceptionId": "G6-INCOMPLETE:d6-D"
      }
    ],
    "backward": "From Chapter 7, an unknown angle as a letter; the \\(180\\)° angle sum of a triangle is new in this chapter, as the Class VI book does not teach it, so it is declared an extension, not taken from 6Gs6; new in this chapter; no Stage 6 source covers opposite angles.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-OPPOSITE:d6-B",
        "description": "Chose Neither: \\(y\\) and \\(x\\) lie on a straight line, so \\(y = 108\\)°",
        "rootCause": "Opposite and Neighbouring Angles Confused (Crossing Lines) — Took \\(y\\) as the neighbour of \\(x\\), which makes \\(180\\)° − \\(72\\)° = \\(108\\)° with it; but \\(y\\) is opposite \\(x\\) where the lines cross, and opposite angles are equal, so \\(y = 72\\)°.",
        "remediation": "Where two lines cross, opposite angles are equal and neighbouring angles (sharing an arm on a straight line) add to 180°."
      },
      {
        "misconceptionId": "G6-ANGLESUM:d6-C",
        "description": "Chose \\(x\\): \\(46\\)° and \\(62\\)° add to give \\(x = 108\\)°",
        "rootCause": "Angle Total Used Wrongly (Line, Point, Triangle, Quadrilateral) — Added the two given angles, \\(46\\)° + \\(62\\)° = \\(108\\)°, and took the sum as \\(x\\); but the three angles make \\(180\\)°, so \\(x = 180\\)° − \\(108\\)° = \\(72\\)°, as written.",
        "remediation": "Angles on a straight line add to 180°, round a point to 360°, in a triangle to 180° and in a quadrilateral to 360°. Take every given angle off the right total."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:d6-D",
        "description": "Chose \\(x\\): take \\(62\\)° from \\(180\\)°, so \\(x = 118\\)°",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Took away only \\(62\\)°, \\(180\\)° − \\(62\\)° = \\(118\\)°, leaving \\(46\\)° in; both given angles come off the \\(180\\)°: \\(180\\)° − \\(46\\)° − \\(62\\)° = \\(72\\)°, so \\(x\\) is right.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "d7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Points, lines and the language of angles",
    "question": "C and D are above line AOB. Find ∠COD if ∠COA = \\(65\\)°, ∠BOD = \\(40\\)°.",
    "options": [
      {
        "text": "∠COD = \\(105\\)°",
        "correct": false,
        "feedback": "Chose ∠COD = \\(105\\)°. Added the two given angles, \\(65\\)° + \\(40\\)° = \\(105\\)°, and gave the total instead of taking it from the straight line's \\(180\\)°.",
        "misconceptionId": "G6-ANGLESUM:d7-A"
      },
      {
        "text": "∠COD = \\(75\\)°",
        "correct": true,
        "feedback": "Correct. O is the middle letter of both names, so ∠COA sits between OA and OC, ∠BOD between OB and OD, and ∠COD fills the gap. \\(65\\)° + \\(40\\)° = \\(105\\)°, and \\(180\\)° − \\(105\\)° = \\(75\\)°."
      },
      {
        "text": "∠COD = \\(25\\)°",
        "correct": false,
        "feedback": "Chose ∠COD = \\(25\\)°. Subtracted ∠BOD from ∠COA, \\(65\\)° − \\(40\\)° = \\(25\\)°, as if ∠BOD lay inside ∠COA; the two angles sit at opposite ends of the line, so \\(180\\)° − \\(65\\)° − \\(40\\)° = \\(75\\)°.",
        "misconceptionId": "G6-OPPOSITE:d7-C"
      },
      {
        "text": "∠COD = \\(115\\)°",
        "correct": false,
        "feedback": "Chose ∠COD = \\(115\\)°. Took away only ∠COA, \\(180\\)° − \\(65\\)° = \\(115\\)°, which gives ∠COB, the angle with arms OC and OB, not OC and OD.",
        "misconceptionId": "G6-ANGLENAME:d7-D"
      }
    ],
    "backward": "New in this chapter; no Stage 6 source covers the notation ∠ABC or a straight line's \\(180\\)°.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-ANGLESUM:d7-A",
        "description": "Chose ∠COD = \\(105\\)°",
        "rootCause": "Angle Total Used Wrongly (Line, Point, Triangle, Quadrilateral) — Added the two given angles, \\(65\\)° + \\(40\\)° = \\(105\\)°, and gave the total instead of taking it from the straight line's \\(180\\)°.",
        "remediation": "Angles on a straight line add to 180°, round a point to 360°, in a triangle to 180° and in a quadrilateral to 360°. Take every given angle off the right total."
      },
      {
        "misconceptionId": "G6-OPPOSITE:d7-C",
        "description": "Chose ∠COD = \\(25\\)°",
        "rootCause": "Opposite and Neighbouring Angles Confused (Crossing Lines) — Subtracted ∠BOD from ∠COA, \\(65\\)° − \\(40\\)° = \\(25\\)°, as if ∠BOD lay inside ∠COA; the two angles sit at opposite ends of the line, so \\(180\\)° − \\(65\\)° − \\(40\\)° = \\(75\\)°.",
        "remediation": "Where two lines cross, opposite angles are equal and neighbouring angles (sharing an arm on a straight line) add to 180°."
      },
      {
        "misconceptionId": "G6-ANGLENAME:d7-D",
        "description": "Chose ∠COD = \\(115\\)°",
        "rootCause": "Angle Named With the Wrong Vertex (Middle Letter) — Took away only ∠COA, \\(180\\)° − \\(65\\)° = \\(115\\)°, which gives ∠COB, the angle with arms OC and OB, not OC and OD.",
        "remediation": "In ∠ABC the middle letter B is the vertex and BA, BC are the arms. The two arm letters may be swapped, but the vertex always stays in the middle."
      }
    ]
  },
  {
    "itemId": "d8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Intersecting, perpendicular and parallel lines",
    "question": "In the figure, a learner wrote ∠AOD = \\(64\\)° and ∠BOD = \\(116\\)°. Which statement is true?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 275.707 278.238\" width=\"275.707\" height=\"278.238\" role=\"img\" aria-label=\"2 straight lines through the point O, so 4 rays in all, named OA, OC, OB, OD; marked: 64° between the first and second rays. The figure is not drawn to scale.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>2 straight lines through the point O, so 4 rays in all, named OA, OC, OB, OD; marked: 64° between the first and second rays. The figure is not drawn to scale.</title>\n<line class=\"ray\" x1=\"137.854\" y1=\"139.119\" x2=\"215.707\" y2=\"118.258\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"137.854\" y1=\"139.119\" x2=\"153.233\" y2=\"60\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"137.854\" y1=\"139.119\" x2=\"60\" y2=\"159.98\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"137.854\" y1=\"139.119\" x2=\"122.474\" y2=\"218.238\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<text class=\"point-name\" x=\"228.264\" y=\"114.894\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"17\" font-weight=\"bold\" fill=\"#1f2937\">A</text>\n<text class=\"point-name\" x=\"155.713\" y=\"47.239\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"17\" font-weight=\"bold\" fill=\"#1f2937\">C</text>\n<text class=\"point-name\" x=\"47.443\" y=\"163.345\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"17\" font-weight=\"bold\" fill=\"#1f2937\">B</text>\n<text class=\"point-name\" x=\"119.994\" y=\"230.999\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"17\" font-weight=\"bold\" fill=\"#1f2937\">D</text>\n<text class=\"point-name\" x=\"145.84\" y=\"146.567\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"17\" font-weight=\"bold\" fill=\"#1f2937\">O</text>\n<path class=\"angle-arc\" d=\"M 164.223 132.053 A 27.3 27.3 0 0 0 143.063 112.321\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2\"/>\n<text class=\"angle-label\" x=\"169.99\" y=\"104.658\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">64°</text>\n</svg></div>",
    "options": [
      {
        "text": "Only ∠AOD is wrong: it should be \\(116\\)°",
        "correct": false,
        "feedback": "Chose Only ∠AOD is wrong: it should be \\(116\\)°. Accepted ∠BOD = \\(116\\)° by taking opposite angles as summing to \\(180\\)°, \\(180\\)° − \\(64\\)° = \\(116\\)°, but ∠BOD is opposite ∠AOC and so equals it: \\(64\\)°.",
        "misconceptionId": "G6-OPPOSITE:d8-A"
      },
      {
        "text": "Only ∠BOD is wrong: it should be \\(64\\)°",
        "correct": false,
        "feedback": "Chose Only ∠BOD is wrong: it should be \\(64\\)°. Accepted ∠AOD = \\(64\\)° by taking the neighbour of ∠AOC as equal to it, but ∠AOD and ∠AOC fill the straight line CD, so ∠AOD = \\(180\\)° − \\(64\\)° = \\(116\\)°.",
        "misconceptionId": "G6-OPPOSITE:d8-B"
      },
      {
        "text": "Both are right, as the two values add to \\(180\\)°",
        "correct": false,
        "feedback": "Chose Both are right, as the two values add to \\(180\\)°. Checked only that \\(64\\)° + \\(116\\)° = \\(180\\)°, which the swapped pair also gives; ∠AOD = \\(180\\)° − \\(64\\)° = \\(116\\)°, and ∠BOD is opposite ∠AOC, so it is \\(64\\)°.",
        "misconceptionId": "G6-OPPOSITE:d8-C"
      },
      {
        "text": "Both are wrong: ∠AOD = \\(116\\)° and ∠BOD = \\(64\\)°",
        "correct": true,
        "feedback": "Correct. ∠AOD is on the straight line CD with ∠AOC, so ∠AOD = \\(180\\)° − \\(64\\)° = \\(116\\)°. ∠BOD is opposite ∠AOC, so ∠BOD = \\(64\\)°. The learner swapped the two values."
      }
    ],
    "backward": "New in this chapter; no Stage 6 source covers opposite angles or angles on a straight line.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-OPPOSITE:d8-A",
        "description": "Chose Only ∠AOD is wrong: it should be \\(116\\)°",
        "rootCause": "Opposite and Neighbouring Angles Confused (Crossing Lines) — Accepted ∠BOD = \\(116\\)° by taking opposite angles as summing to \\(180\\)°, \\(180\\)° − \\(64\\)° = \\(116\\)°, but ∠BOD is opposite ∠AOC and so equals it: \\(64\\)°.",
        "remediation": "Where two lines cross, opposite angles are equal and neighbouring angles (sharing an arm on a straight line) add to 180°."
      },
      {
        "misconceptionId": "G6-OPPOSITE:d8-B",
        "description": "Chose Only ∠BOD is wrong: it should be \\(64\\)°",
        "rootCause": "Opposite and Neighbouring Angles Confused (Crossing Lines) — Accepted ∠AOD = \\(64\\)° by taking the neighbour of ∠AOC as equal to it, but ∠AOD and ∠AOC fill the straight line CD, so ∠AOD = \\(180\\)° − \\(64\\)° = \\(116\\)°.",
        "remediation": "Where two lines cross, opposite angles are equal and neighbouring angles (sharing an arm on a straight line) add to 180°."
      },
      {
        "misconceptionId": "G6-OPPOSITE:d8-C",
        "description": "Chose Both are right, as the two values add to \\(180\\)°",
        "rootCause": "Opposite and Neighbouring Angles Confused (Crossing Lines) — Checked only that \\(64\\)° + \\(116\\)° = \\(180\\)°, which the swapped pair also gives; ∠AOD = \\(180\\)° − \\(64\\)° = \\(116\\)°, and ∠BOD is opposite ∠AOC, so it is \\(64\\)°.",
        "remediation": "Where two lines cross, opposite angles are equal and neighbouring angles (sharing an arm on a straight line) add to 180°."
      }
    ]
  },
  {
    "itemId": "d9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Measuring and classifying angles",
    "question": "Protractor centre O; ∠AOD = \\(180\\)°. OB reads \\(30\\)°, \\(150\\)°. OC bisects obtuse ∠AOB: find ∠COD.",
    "options": [
      {
        "text": "\\(75\\)°",
        "correct": false,
        "feedback": "Chose \\(75\\)°. Stopped at the half: \\(150\\)° ÷ \\(2 = 75\\)° is ∠AOC, but the question asks for ∠COD, which is \\(180\\)° − \\(75\\)° = \\(105\\)°.",
        "misconceptionId": "G6-WRONGQ:d9-A"
      },
      {
        "text": "\\(30\\)°",
        "correct": false,
        "feedback": "Chose \\(30\\)°. Skipped the bisector, putting OC on OB, and gave ∠BOD instead: \\(180\\)° − \\(150\\)° = \\(30\\)°. OC sits halfway inside the \\(150\\)° angle, so ∠COD also takes in \\(150\\)° ÷ \\(2 = 75\\)°.",
        "misconceptionId": "G6-BISECT:d9-B"
      },
      {
        "text": "\\(165\\)°",
        "correct": false,
        "feedback": "Chose \\(165\\)°. Read the acute scale, so took ∠AOB as \\(30\\)°: then \\(30\\)° ÷ \\(2 = 15\\)° and \\(180\\)° − \\(15\\)° = \\(165\\)°. ∠AOB is obtuse, so it is the \\(150\\)° reading.",
        "misconceptionId": "G6-ANGLETYPE:d9-C"
      },
      {
        "text": "\\(105\\)°",
        "correct": true,
        "feedback": "Correct. O is the centre and ∠AOD = \\(180\\)°, so AOD is the protractor's straight base line. Obtuse ∠AOB is the \\(150\\)° reading, so ∠AOC = \\(150\\)° ÷ \\(2 = 75\\)° and ∠COD = \\(180\\)° − \\(75\\)° = \\(105\\)°."
      }
    ],
    "backward": "6Gs5 from earlier years covers using a protractor to read an angle to the nearest degree; new in this chapter; no Stage 6 source covers a bisector or a straight line's \\(180\\)°.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-WRONGQ:d9-A",
        "description": "Chose \\(75\\)°",
        "rootCause": "Wrong Value Reported — Stopped at the half: \\(150\\)° ÷ \\(2 = 75\\)° is ∠AOC, but the question asks for ∠COD, which is \\(180\\)° − \\(75\\)° = \\(105\\)°.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G6-BISECT:d9-B",
        "description": "Chose \\(30\\)°",
        "rootCause": "Bisected Angle Halved or Doubled Wrongly (Angle Bisector) — Skipped the bisector, putting OC on OB, and gave ∠BOD instead: \\(180\\)° − \\(150\\)° = \\(30\\)°.",
        "remediation": "OC sits halfway inside the \\(150\\)° angle, so ∠COD also takes in \\(150\\)° ÷ \\(2 = 75\\)°."
      },
      {
        "misconceptionId": "G6-ANGLETYPE:d9-C",
        "description": "Chose \\(165\\)°",
        "rootCause": "Angle Type Misjudged (Acute, Obtuse, Reflex) — Read the acute scale, so took ∠AOB as \\(30\\)°: then \\(30\\)° ÷ \\(2 = 15\\)° and \\(180\\)° − \\(15\\)° = \\(165\\)°. ∠AOB is obtuse, so it is the \\(150\\)° reading.",
        "remediation": "Acute is under 90°, right is 90°, obtuse is between 90° and 180°, straight is 180°, reflex is between 180° and 360°, complete is 360°."
      }
    ]
  },
  {
    "itemId": "d10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Constructions and drawing",
    "question": "AB = \\(8\\) cm. Why do \\(3\\) cm arcs from A, B not bisect AB?",
    "options": [
      {
        "text": "The arcs meet \\(3\\) cm from A, not at the mid-point",
        "correct": false,
        "feedback": "Chose The arcs meet \\(3\\) cm from A, not at the mid-point. Read the compass setting as the place where the arcs meet on AB, but \\(3\\) cm + \\(3\\) cm = \\(6\\) cm is less than \\(8\\) cm, so the arcs do not meet at all.",
        "misconceptionId": "G6-CONSTRUCT:d10-A"
      },
      {
        "text": "The setting must be at least \\(2 × 8\\) cm = \\(16\\) cm",
        "correct": false,
        "feedback": "Chose The setting must be at least \\(2 × 8\\) cm = \\(16\\) cm. Doubled AB instead of halving it; any setting more than \\(8\\) cm ÷ \\(2 = 4\\) cm already makes the arcs cross.",
        "misconceptionId": "G6-OPSWAP:d10-B"
      },
      {
        "text": "\\(3\\) cm is less than half of AB, \\(4\\) cm, so the arcs never meet",
        "correct": true,
        "feedback": "Correct. Half of AB is \\(8\\) cm ÷ \\(2 = 4\\) cm. Arcs of \\(3\\) cm from A and B cover only \\(3\\) cm + \\(3\\) cm = \\(6\\) cm of the \\(8\\) cm between them, so they never cross and give no points to join."
      },
      {
        "text": "The setting must equal AB, \\(8\\) cm, for arcs from A and B",
        "correct": false,
        "feedback": "Chose The setting must equal AB, \\(8\\) cm, for arcs from A and B. Carried over the \\(60\\)° rule that the setting equals the segment, but any setting over \\(4\\) cm works; \\(3\\) cm fails because it is under half of AB.",
        "misconceptionId": "G6-CONSTRUCT:d10-D"
      }
    ],
    "backward": "New in this chapter; no Stage 6 source covers compass constructions or a mid-point.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-CONSTRUCT:d10-A",
        "description": "Chose The arcs meet \\(3\\) cm from A, not at the mid-point",
        "rootCause": "Construction Step Misused (Compass Arcs on an Angle) — Read the compass setting as the place where the arcs meet on AB, but \\(3\\) cm + \\(3\\) cm = \\(6\\) cm is less than \\(8\\) cm, so the arcs do not meet at all.",
        "remediation": "The compass point stays on the centre and the setting is the distance to the pencil. Equal arcs from both ends of a segment give 60°; wider equal arcs from two marks give a perpendicular or a bisector."
      },
      {
        "misconceptionId": "G6-OPSWAP:d10-B",
        "description": "Chose The setting must be at least \\(2 × 8\\) cm = \\(16\\) cm",
        "rootCause": "Wrong Operation Substituted — Doubled AB instead of halving it; any setting more than \\(8\\) cm ÷ \\(2 = 4\\) cm already makes the arcs cross.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G6-CONSTRUCT:d10-D",
        "description": "Chose The setting must equal AB, \\(8\\) cm, for arcs from A and B",
        "rootCause": "Construction Step Misused (Compass Arcs on an Angle) — Carried over the \\(60\\)° rule that the setting equals the segment, but any setting over \\(4\\) cm works; \\(3\\) cm fails because it is under half of AB.",
        "remediation": "The compass point stays on the centre and the setting is the distance to the pencil. Equal arcs from both ends of a segment give 60°; wider equal arcs from two marks give a perpendicular or a bisector."
      }
    ]
  },
  {
    "itemId": "d11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Angles at a point, on a line, in a triangle and in a quadrilateral",
    "question": "In triangle ABC, ∠\\(A = 64\\)°, ∠\\(B = 72\\)° and CD bisects ∠C. Find ∠ACD, and why.",
    "options": [
      {
        "text": "The angles of a triangle sum to \\(180\\)°, so ∠C = \\(44\\)° and ∠ACD = \\(22\\)°",
        "correct": true,
        "feedback": "Correct. The angles of a triangle sum to \\(180\\)°, so ∠C = \\(180\\)° − \\(64\\)° − \\(72\\)° = \\(44\\)°; CD bisects ∠C, so ∠ACD = \\(44\\)° ÷ \\(2 = 22\\)°."
      },
      {
        "text": "A bisector halves the angle, so ∠ACD = \\(64\\)° ÷ \\(2 = 32\\)°",
        "correct": false,
        "feedback": "Chose A bisector halves the angle, so ∠ACD = \\(64\\)° ÷ \\(2 = 32\\)°. Halved the given ∠A instead of ∠C, which must first be found from the triangle: \\(180\\)° − \\(64\\)° − \\(72\\)° = \\(44\\)°, so ∠ACD = \\(44\\)° ÷ \\(2 = 22\\)°.",
        "misconceptionId": "G6-BISECT:d11-B"
      },
      {
        "text": "The angles of a triangle sum to \\(360\\)°, so ∠C = \\(224\\)° and ∠ACD = \\(112\\)°",
        "correct": false,
        "feedback": "Chose The angles of a triangle sum to \\(360\\)°, so ∠C = \\(224\\)° and ∠ACD = \\(112\\)°. Used \\(360\\)° for the triangle instead of \\(180\\)°: \\(360\\)° − \\(64\\)° − \\(72\\)° = \\(224\\)°, then \\(224\\)° ÷ \\(2 = 112\\)°; but a triangle's three angles make \\(180\\)°.",
        "misconceptionId": "G6-ANGLESUM:d11-C"
      },
      {
        "text": "The angles of a triangle sum to \\(180\\)°, so ∠ACD = ∠C = \\(44\\)°",
        "correct": false,
        "feedback": "Chose The angles of a triangle sum to \\(180\\)°, so ∠ACD = ∠C = \\(44\\)°. Found ∠C = \\(180\\)° − \\(64\\)° − \\(72\\)° = \\(44\\)° and kept the whole angle, but CD bisects ∠C, so ∠ACD is half of it: \\(44\\)° ÷ \\(2 = 22\\)°.",
        "misconceptionId": "G6-BISECT:d11-D"
      }
    ],
    "backward": "The \\(180\\)° angle sum of a triangle is new in this chapter, as the Class VI book does not teach it, so it is declared an extension, not taken from 6Gs6; bisecting an angle is new in this chapter too.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-BISECT:d11-B",
        "description": "Chose A bisector halves the angle, so ∠ACD = \\(64\\)° ÷ \\(2 = 32\\)°",
        "rootCause": "Bisected Angle Halved or Doubled Wrongly (Angle Bisector) — Halved the given ∠A instead of ∠C, which must first be found from the triangle: \\(180\\)° − \\(64\\)° − \\(72\\)° = \\(44\\)°, so ∠ACD = \\(44\\)° ÷ \\(2 = 22\\)°.",
        "remediation": "A bisector splits an angle into two equal halves: half = whole ÷ 2, and whole = half × 2. Check which one the question gives and which it asks for."
      },
      {
        "misconceptionId": "G6-ANGLESUM:d11-C",
        "description": "Chose The angles of a triangle sum to \\(360\\)°, so ∠C = \\(224\\)° and ∠ACD = \\(112\\)°",
        "rootCause": "Angle Total Used Wrongly (Line, Point, Triangle, Quadrilateral) — Used \\(360\\)° for the triangle instead of \\(180\\)°: \\(360\\)° − \\(64\\)° − \\(72\\)° = \\(224\\)°, then \\(224\\)° ÷ \\(2 = 112\\)°; but a triangle's three angles make \\(180\\)°.",
        "remediation": "Angles on a straight line add to 180°, round a point to 360°, in a triangle to 180° and in a quadrilateral to 360°. Take every given angle off the right total."
      },
      {
        "misconceptionId": "G6-BISECT:d11-D",
        "description": "Chose The angles of a triangle sum to \\(180\\)°, so ∠ACD = ∠C = \\(44\\)°",
        "rootCause": "Bisected Angle Halved or Doubled Wrongly (Angle Bisector) — Found ∠C = \\(180\\)° − \\(64\\)° − \\(72\\)° = \\(44\\)° and kept the whole angle, but CD bisects ∠C, so ∠ACD is half of it: \\(44\\)° ÷ \\(2 = 22\\)°.",
        "remediation": "A bisector splits an angle into two equal halves: half = whole ÷ 2, and whole = half × 2. Check which one the question gives and which it asks for."
      }
    ]
  },
  {
    "itemId": "d12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "\\(x\\) neighbours \\(116\\)° at a crossing. Find \\(d\\) from quadrilateral angles \\(x\\), \\(96\\)°, \\(d\\), \\(d\\).",
    "options": [
      {
        "text": "\\(d = 74\\)°",
        "correct": false,
        "feedback": "Chose \\(d = 74\\)°. Took \\(x\\) equal to \\(116\\)°, as if neighbouring angles were opposite angles: \\(360\\)° − \\(116\\)° − \\(96\\)° = \\(148\\)° and \\(148\\)° ÷ \\(2 = 74\\)°. Neighbours where two lines cross make \\(180\\)°, so \\(x = 180\\)° − \\(116\\)° = \\(64\\)°.",
        "misconceptionId": "G6-OPPOSITE:d12-A"
      },
      {
        "text": "\\(d = 100\\)°",
        "correct": true,
        "feedback": "Correct. \\(x\\) and \\(116\\)° are neighbouring angles where two lines cross, so \\(x = 180\\)° − \\(116\\)° = \\(64\\)°. The quadrilateral's angles total \\(360\\)°, so \\(2d = 360\\)° − \\(64\\)° − \\(96\\)° = \\(200\\)°, and \\(d = 200\\)° ÷ \\(2 = 100\\)°."
      },
      {
        "text": "\\(d = 10\\)°",
        "correct": false,
        "feedback": "Chose \\(d = 10\\)°. Used a triangle's \\(180\\)° as the quadrilateral's total: \\(180\\)° − \\(64\\)° − \\(96\\)° = \\(20\\)° and \\(20\\)° ÷ \\(2 = 10\\)°, but the four angles total \\(360\\)°.",
        "misconceptionId": "G6-ANGLESUM:d12-C"
      },
      {
        "text": "\\(d = 132\\)°",
        "correct": false,
        "feedback": "Chose \\(d = 132\\)°. Left \\(x\\) out of the total: \\(360\\)° − \\(96\\)° = \\(264\\)° and \\(264\\)° ÷ \\(2 = 132\\)°, but \\(x = 64\\)° is one of the four angles.",
        "misconceptionId": "G6-ANGLESUM:d12-D"
      }
    ],
    "backward": "From Chapter 7, an unknown angle as a letter; new in this chapter; no Stage 6 source covers angles where two lines cross or a quadrilateral's \\(360\\)°.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-OPPOSITE:d12-A",
        "description": "Chose \\(d = 74\\)°",
        "rootCause": "Opposite and Neighbouring Angles Confused (Crossing Lines) — Took \\(x\\) equal to \\(116\\)°, as if neighbouring angles were opposite angles: \\(360\\)° − \\(116\\)° − \\(96\\)° = \\(148\\)° and \\(148\\)° ÷ \\(2 = 74\\)°.",
        "remediation": "Neighbours where two lines cross make \\(180\\)°, so \\(x = 180\\)° − \\(116\\)° = \\(64\\)°."
      },
      {
        "misconceptionId": "G6-ANGLESUM:d12-C",
        "description": "Chose \\(d = 10\\)°",
        "rootCause": "Angle Total Used Wrongly (Line, Point, Triangle, Quadrilateral) — Used a triangle's \\(180\\)° as the quadrilateral's total: \\(180\\)° − \\(64\\)° − \\(96\\)° = \\(20\\)° and \\(20\\)° ÷ \\(2 = 10\\)°, but the four angles total \\(360\\)°.",
        "remediation": "Angles on a straight line add to 180°, round a point to 360°, in a triangle to 180° and in a quadrilateral to 360°. Take every given angle off the right total."
      },
      {
        "misconceptionId": "G6-ANGLESUM:d12-D",
        "description": "Chose \\(d = 132\\)°",
        "rootCause": "Angle Total Used Wrongly (Line, Point, Triangle, Quadrilateral) — Left \\(x\\) out of the total: \\(360\\)° − \\(96\\)° = \\(264\\)° and \\(264\\)° ÷ \\(2 = 132\\)°, but \\(x = 64\\)° is one of the four angles.",
        "remediation": "Angles on a straight line add to 180°, round a point to 360°, in a triangle to 180° and in a quadrilateral to 360°. Take every given angle off the right total."
      }
    ]
  },
  {
    "itemId": "d13",
    "order": 13,
    "cluster": "C1",
    "clusterName": "Points, lines and the language of angles",
    "question": "AB = \\(20\\) cm. P is halfway from A to mid-point O. How long is PB?",
    "options": [
      {
        "text": "PB = \\(10\\) cm",
        "correct": false,
        "feedback": "Chose PB = \\(10\\) cm. Subtracted AO instead of AP, \\(20 − 10 = 10\\), which is OB, the part from O to B, not from P to B.",
        "misconceptionId": "G6-WRONGOP:d13-A"
      },
      {
        "text": "PB = \\(5\\) cm",
        "correct": false,
        "feedback": "Chose PB = \\(5\\) cm. Found AP, \\(10 ÷ 2 = 5\\), and gave the short part next to A instead of the part from P to B.",
        "misconceptionId": "G6-WRONGOP:d13-B"
      },
      {
        "text": "PB = \\(15\\) cm",
        "correct": true,
        "feedback": "Correct. AO = \\(20 ÷ 2 = 10\\) cm, then AP = \\(10 ÷ 2 = 5\\) cm, so PB = \\(20 − 5 = 15\\) cm."
      },
      {
        "text": "PB = \\(2.5\\) cm",
        "correct": false,
        "feedback": "Chose PB = \\(2.5\\) cm. Halved three times, \\(20 ÷ 2 = 10\\), \\(10 ÷ 2 = 5\\), \\(5 ÷ 2 = 2.5\\), one halving too many and no subtraction.",
        "misconceptionId": "G6-BISECT:d13-D"
      }
    ],
    "backward": "New in this chapter; no Stage 6 source covers a mid-point; from Chapter 2, subtraction.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-WRONGOP:d13-A",
        "description": "Chose PB = \\(10\\) cm",
        "rootCause": "Wrong Operation Substituted — Subtracted AO instead of AP, \\(20 − 10 = 10\\), which is OB, the part from O to B, not from P to B.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G6-WRONGOP:d13-B",
        "description": "Chose PB = \\(5\\) cm",
        "rootCause": "Wrong Operation Substituted — Found AP, \\(10 ÷ 2 = 5\\), and gave the short part next to A instead of the part from P to B.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G6-BISECT:d13-D",
        "description": "Chose PB = \\(2.5\\) cm",
        "rootCause": "Bisected Angle Halved or Doubled Wrongly (Angle Bisector) — Halved three times, \\(20 ÷ 2 = 10\\), \\(10 ÷ 2 = 5\\), \\(5 ÷ 2 = 2.5\\), one halving too many and no subtraction.",
        "remediation": "A bisector splits an angle into two equal halves: half = whole ÷ 2, and whole = half × 2. Check which one the question gives and which it asks for."
      }
    ]
  },
  {
    "itemId": "d14",
    "order": 14,
    "cluster": "C4",
    "clusterName": "Intersecting, perpendicular and parallel lines",
    "question": "AB, CD cross at O: ∠AOC = \\(3x\\), ∠BOD = \\(x + 52\\)°. Is ∠AOD equal to \\(78\\)°?",
    "options": [
      {
        "text": "Yes, because ∠AOD is opposite ∠AOC",
        "correct": false,
        "feedback": "Chose Yes, because ∠AOD is opposite ∠AOC. Found ∠AOC = \\(3 × 26\\)° = \\(78\\)° and read ∠AOD as the angle opposite it, but ∠BOD is opposite ∠AOC; ∠AOD is on the straight line CD with it.",
        "misconceptionId": "G6-OPPOSITE:d14-A"
      },
      {
        "text": "No: ∠AOD = \\(102\\)°",
        "correct": true,
        "feedback": "Correct. Opposite angles are equal, so \\(3x = x + 52\\)°, \\(2x = 52\\)° and \\(x = 26\\)°. Then ∠AOC = \\(3 × 26\\)° = \\(78\\)°, and ∠AOD is on the straight line CD with it, so ∠AOD = \\(180\\)° − \\(78\\)° = \\(102\\)°, not \\(78\\)°."
      },
      {
        "text": "Yes, because ∠AOD and ∠AOC share the arm OA",
        "correct": false,
        "feedback": "Chose Yes, because ∠AOD and ∠AOC share the arm OA. Took two angles that share an arm as equal, but ∠AOD and ∠AOC lie on the straight line CD, so together they make \\(180\\)°.",
        "misconceptionId": "G6-ANGLENAME:d14-C"
      },
      {
        "text": "No: ∠AOD = \\(84\\)°",
        "correct": false,
        "feedback": "Chose No: ∠AOD = \\(84\\)°. Took the opposite angles as summing to \\(180\\)°: \\(3x + x + 52\\)° = \\(180\\)°, so \\(4x = 128\\)°, \\(x = 32\\)° and ∠AOC = \\(96\\)°, giving ∠AOD = \\(180\\)° − \\(96\\)° = \\(84\\)°.",
        "misconceptionId": "G6-OPPOSITE:d14-D"
      }
    ],
    "backward": "From Chapter 7, solving an equation for a letter; new in this chapter; no Stage 6 source covers opposite angles or angles on a straight line.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-OPPOSITE:d14-A",
        "description": "Chose Yes, because ∠AOD is opposite ∠AOC",
        "rootCause": "Opposite and Neighbouring Angles Confused (Crossing Lines) — Found ∠AOC = \\(3 × 26\\)° = \\(78\\)° and read ∠AOD as the angle opposite it, but ∠BOD is opposite ∠AOC; ∠AOD is on the straight line CD with it.",
        "remediation": "Where two lines cross, opposite angles are equal and neighbouring angles (sharing an arm on a straight line) add to 180°."
      },
      {
        "misconceptionId": "G6-ANGLENAME:d14-C",
        "description": "Chose Yes, because ∠AOD and ∠AOC share the arm OA",
        "rootCause": "Angle Named With the Wrong Vertex (Middle Letter) — Took two angles that share an arm as equal, but ∠AOD and ∠AOC lie on the straight line CD, so together they make \\(180\\)°.",
        "remediation": "In ∠ABC the middle letter B is the vertex and BA, BC are the arms. The two arm letters may be swapped, but the vertex always stays in the middle."
      },
      {
        "misconceptionId": "G6-OPPOSITE:d14-D",
        "description": "Chose No: ∠AOD = \\(84\\)°",
        "rootCause": "Opposite and Neighbouring Angles Confused (Crossing Lines) — Took the opposite angles as summing to \\(180\\)°: \\(3x + x + 52\\)° = \\(180\\)°, so \\(4x = 128\\)°, \\(x = 32\\)° and ∠AOC = \\(96\\)°, giving ∠AOD = \\(180\\)° − \\(96\\)° = \\(84\\)°.",
        "remediation": "Where two lines cross, opposite angles are equal and neighbouring angles (sharing an arm on a straight line) add to 180°."
      }
    ]
  },
  {
    "itemId": "d15",
    "order": 15,
    "cluster": "C2",
    "clusterName": "Measuring and classifying angles",
    "question": "Around O: \\(a + b + 70\\)° = \\(360\\)°. Which pair shows neither need be reflex?",
    "options": [
      {
        "text": "\\(a = 150\\)°, \\(b = 140\\)°",
        "correct": true,
        "feedback": "Correct. \\(150\\)° + \\(140\\)° + \\(70\\)° = \\(360\\)°, and \\(150\\)° and \\(140\\)° are both between \\(90\\)° and \\(180\\)°, so neither is reflex, and a and b need not be reflex."
      },
      {
        "text": "\\(a = 60\\)°, \\(b = 50\\)°",
        "correct": false,
        "feedback": "Chose \\(a = 60\\)°, \\(b = 50\\)°. Used \\(180\\)° as the total around O: \\(60\\)° + \\(50\\)° + \\(70\\)° = \\(180\\)°, but angles around a point make \\(360\\)°.",
        "misconceptionId": "G6-ANGLESUM:d15-B"
      },
      {
        "text": "\\(a = 200\\)°, \\(b = 90\\)°",
        "correct": false,
        "feedback": "Chose \\(a = 200\\)°, \\(b = 90\\)°. Checked only the total, \\(200\\)° + \\(90\\)° + \\(70\\)° = \\(360\\)°, and missed that \\(200\\)° is more than \\(180\\)°, so a is reflex and the pair does not show that neither need be.",
        "misconceptionId": "G6-ANGLETYPE:d15-C"
      },
      {
        "text": "\\(a = 170\\)°, \\(b = 190\\)°",
        "correct": false,
        "feedback": "Chose \\(a = 170\\)°, \\(b = 190\\)°. Left out the \\(70\\)° and made \\(a + b = 360\\)°: \\(170\\)° + \\(190\\)° = \\(360\\)°. The pair must make \\(360\\)° − \\(70\\)° = \\(290\\)°, and \\(190\\)° is reflex anyway.",
        "misconceptionId": "G6-INCOMPLETE:d15-D"
      }
    ],
    "backward": "6Gs6 from earlier years covers calculating angles around a point; new in this chapter; no Stage 6 source covers reflex angles.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-ANGLESUM:d15-B",
        "description": "Chose \\(a = 60\\)°, \\(b = 50\\)°",
        "rootCause": "Angle Total Used Wrongly (Line, Point, Triangle, Quadrilateral) — Used \\(180\\)° as the total around O: \\(60\\)° + \\(50\\)° + \\(70\\)° = \\(180\\)°, but angles around a point make \\(360\\)°.",
        "remediation": "Angles on a straight line add to 180°, round a point to 360°, in a triangle to 180° and in a quadrilateral to 360°. Take every given angle off the right total."
      },
      {
        "misconceptionId": "G6-ANGLETYPE:d15-C",
        "description": "Chose \\(a = 200\\)°, \\(b = 90\\)°",
        "rootCause": "Angle Type Misjudged (Acute, Obtuse, Reflex) — Checked only the total, \\(200\\)° + \\(90\\)° + \\(70\\)° = \\(360\\)°, and missed that \\(200\\)° is more than \\(180\\)°, so a is reflex and the pair does not show that neither need be.",
        "remediation": "Acute is under 90°, right is 90°, obtuse is between 90° and 180°, straight is 180°, reflex is between 180° and 360°, complete is 360°."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:d15-D",
        "description": "Chose \\(a = 170\\)°, \\(b = 190\\)°",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Left out the \\(70\\)° and made \\(a + b = 360\\)°: \\(170\\)° + \\(190\\)° = \\(360\\)°.",
        "remediation": "The pair must make \\(360\\)° − \\(70\\)° = \\(290\\)°, and \\(190\\)° is reflex anyway."
      }
    ]
  },
  {
    "itemId": "d16",
    "order": 16,
    "cluster": "C5",
    "clusterName": "Constructions and drawing",
    "question": "OP = OQ = PQ = OC = \\(5\\) cm, but QC = \\(7\\) cm. Is ∠POC \\(120\\)°, and why?",
    "options": [
      {
        "text": "Yes: triangle OPQ has three equal sides, so \\(60\\)° + \\(60\\)° = \\(120\\)°",
        "correct": false,
        "feedback": "Chose Yes: triangle OPQ has three equal sides, so \\(60\\)° + \\(60\\)° = \\(120\\)°. Checked only triangle OPQ and carried its \\(60\\)° over to ∠QOC, but triangle OQC has QC = \\(7\\) cm against OQ = OC = \\(5\\) cm, so its sides are not all equal.",
        "misconceptionId": "G6-INCOMPLETE:d16-A"
      },
      {
        "text": "No: QC is longer than OQ, so ∠QOC is less than \\(60\\)°",
        "correct": false,
        "feedback": "Chose No: QC is longer than OQ, so ∠QOC is less than \\(60\\)°. Reversed how a side and the angle facing it grow together: a longer QC, with OQ and OC fixed, opens ∠QOC wider.",
        "misconceptionId": "G6-ANGLENAME:d16-B"
      },
      {
        "text": "Yes: a longer side only makes a bigger triangle, whose angles stay \\(60\\)°",
        "correct": false,
        "feedback": "Chose Yes: a longer side only makes a bigger triangle, whose angles stay \\(60\\)°. Read the longer side as an enlargement, but only QC grew while OQ and OC stayed \\(5\\) cm, so triangle OQC is not a bigger copy of OPQ.",
        "misconceptionId": "G6-INCOMPLETE:d16-C"
      },
      {
        "text": "No: QC is longer than OQ, so ∠QOC is more than \\(60\\)°",
        "correct": true,
        "feedback": "Correct. OP = OQ = PQ, so ∠POQ = \\(60\\)°. In triangle OQC, OQ = OC = \\(5\\) cm but QC = \\(7\\) cm, so QC was set wider than OQ and ∠QOC is more than the \\(60\\)° that equal sides give. So ∠POC is not \\(60\\)° + \\(60\\)° = \\(120\\)°."
      }
    ],
    "backward": "New in this chapter; no Stage 6 source covers compass constructions or that a triangle with three equal sides has three equal angles of \\(60\\)°.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-INCOMPLETE:d16-A",
        "description": "Chose Yes: triangle OPQ has three equal sides, so \\(60\\)° + \\(60\\)° = \\(120\\)°",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Checked only triangle OPQ and carried its \\(60\\)° over to ∠QOC, but triangle OQC has QC = \\(7\\) cm against OQ = OC = \\(5\\) cm, so its sides are not all equal.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G6-ANGLENAME:d16-B",
        "description": "Chose No: QC is longer than OQ, so ∠QOC is less than \\(60\\)°",
        "rootCause": "Angle Named With the Wrong Vertex (Middle Letter) — Reversed how a side and the angle facing it grow together: a longer QC, with OQ and OC fixed, opens ∠QOC wider.",
        "remediation": "In ∠ABC the middle letter B is the vertex and BA, BC are the arms. The two arm letters may be swapped, but the vertex always stays in the middle."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:d16-C",
        "description": "Chose Yes: a longer side only makes a bigger triangle, whose angles stay \\(60\\)°",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Read the longer side as an enlargement, but only QC grew while OQ and OC stayed \\(5\\) cm, so triangle OQC is not a bigger copy of OPQ.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "d17",
    "order": 17,
    "cluster": "C3",
    "clusterName": "Angles at a point, on a line, in a triangle and in a quadrilateral",
    "question": "In the figure, AB and CP are straight lines. Find the size of ∠BOP.<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 281.2 260.795\" width=\"281.2\" height=\"260.795\" role=\"img\" aria-label=\"5 rays from the point O, drawn in order round it and named OB, OD, OC, OA, OP; marked: 64° between the first and second rays; x between the second and third rays; x between the third and fourth rays. The figure is not drawn to scale.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>5 rays from the point O, drawn in order round it and named OB, OD, OC, OA, OP; marked: 64° between the first and second rays; x between the second and third rays; x between the third and fourth rays. The figure is not drawn to scale.</title>\n<line class=\"ray\" x1=\"140.6\" y1=\"132.443\" x2=\"221.2\" y2=\"132.443\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"140.6\" y1=\"132.443\" x2=\"175.933\" y2=\"60\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"140.6\" y1=\"132.443\" x2=\"97.889\" y2=\"64.09\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"140.6\" y1=\"132.443\" x2=\"60\" y2=\"132.443\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"140.6\" y1=\"132.443\" x2=\"183.311\" y2=\"200.795\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<text class=\"point-name\" x=\"234.2\" y=\"132.443\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"17\" font-weight=\"bold\" fill=\"#1f2937\">B</text>\n<text class=\"point-name\" x=\"181.632\" y=\"48.316\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"17\" font-weight=\"bold\" fill=\"#1f2937\">D</text>\n<text class=\"point-name\" x=\"91\" y=\"53.065\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"17\" font-weight=\"bold\" fill=\"#1f2937\">C</text>\n<text class=\"point-name\" x=\"47\" y=\"132.443\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"17\" font-weight=\"bold\" fill=\"#1f2937\">A</text>\n<text class=\"point-name\" x=\"190.2\" y=\"211.82\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"17\" font-weight=\"bold\" fill=\"#1f2937\">P</text>\n<text class=\"point-name\" x=\"135.306\" y=\"141.994\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"17\" font-weight=\"bold\" fill=\"#1f2937\">O</text>\n<path class=\"angle-arc\" d=\"M 167.9 132.443 A 27.3 27.3 0 0 0 152.568 107.906\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2\"/>\n<text class=\"angle-label\" x=\"181.437\" y=\"106.925\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">64°</text>\n<path class=\"angle-arc\" d=\"M 152.568 107.906 A 27.3 27.3 0 0 0 126.133 109.291\" fill=\"none\" stroke=\"#051230\" stroke-width=\"2.4\" stroke-dasharray=\"7 4\"/>\n<text class=\"angle-label\" x=\"138.423\" y=\"90.9\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">x</text>\n<path class=\"angle-arc\" d=\"M 126.133 109.291 A 27.3 27.3 0 0 0 113.3 132.443\" fill=\"none\" stroke=\"#051230\" stroke-width=\"2.4\" stroke-dasharray=\"7 4\"/>\n<text class=\"angle-label\" x=\"103.908\" y=\"112.104\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">x</text>\n</svg></div>",
    "options": [
      {
        "text": "∠BOP = \\(58\\)°",
        "correct": true,
        "feedback": "Correct. On line AB, \\(x + x + 64\\)° = \\(180\\)°, so \\(2x = 180\\)° − \\(64\\)° = \\(116\\)° and \\(x = 116\\)° ÷ \\(2 = 58\\)°. ∠BOP is opposite ∠AOC where AB crosses CP, so ∠BOP = \\(58\\)°."
      },
      {
        "text": "∠BOP = \\(122\\)°",
        "correct": false,
        "feedback": "Chose ∠BOP = \\(122\\)°. Treated ∠BOP and ∠AOC as angles on a straight line, \\(180\\)° − \\(58\\)° = \\(122\\)°, but they are opposite angles where AB crosses CP, so they are equal.",
        "misconceptionId": "G6-OPPOSITE:d17-B"
      },
      {
        "text": "∠BOP = \\(26\\)°",
        "correct": false,
        "feedback": "Chose ∠BOP = \\(26\\)°. Shared \\(180\\)° between the two \\(x\\)'s first, \\(180\\)° ÷ \\(2 = 90\\)°, and then took \\(64\\)° from one share: \\(90\\)° − \\(64\\)° = \\(26\\)°; the \\(64\\)° comes off the \\(180\\)° first, leaving \\(180\\)° − \\(64\\)° = \\(116\\)° for \\(2x\\).",
        "misconceptionId": "G6-ORDER:d17-C"
      },
      {
        "text": "∠BOP = \\(64\\)°",
        "correct": false,
        "feedback": "Chose ∠BOP = \\(64\\)°. Took ∠BOP to equal the marked \\(64\\)° because the two angles sit either side of OB and look alike; nothing makes them equal, and ∠BOP is opposite ∠AOC, which is \\(x\\).",
        "misconceptionId": "G6-OPPOSITE:d17-D"
      }
    ],
    "backward": "From Chapter 7, solving an equation for a letter; new in this chapter; no Stage 6 source covers angles on a straight line or opposite angles.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-OPPOSITE:d17-B",
        "description": "Chose ∠BOP = \\(122\\)°",
        "rootCause": "Opposite and Neighbouring Angles Confused (Crossing Lines) — Treated ∠BOP and ∠AOC as angles on a straight line, \\(180\\)° − \\(58\\)° = \\(122\\)°, but they are opposite angles where AB crosses CP, so they are equal.",
        "remediation": "Where two lines cross, opposite angles are equal and neighbouring angles (sharing an arm on a straight line) add to 180°."
      },
      {
        "misconceptionId": "G6-ORDER:d17-C",
        "description": "Chose ∠BOP = \\(26\\)°",
        "rootCause": "Numbers Compared or Ordered Incorrectly — Shared \\(180\\)° between the two \\(x\\)'s first, \\(180\\)° ÷ \\(2 = 90\\)°, and then took \\(64\\)° from one share: \\(90\\)° − \\(64\\)° = \\(26\\)°; the \\(64\\)° comes off the \\(180\\)° first, leaving \\(180\\)° − \\(64\\)° = \\(116\\)° for \\(2x\\).",
        "remediation": "Compare the number of digits first, then the digits place by place from the left."
      },
      {
        "misconceptionId": "G6-OPPOSITE:d17-D",
        "description": "Chose ∠BOP = \\(64\\)°",
        "rootCause": "Opposite and Neighbouring Angles Confused (Crossing Lines) — Took ∠BOP to equal the marked \\(64\\)° because the two angles sit either side of OB and look alike; nothing makes them equal, and ∠BOP is opposite ∠AOC, which is \\(x\\).",
        "remediation": "Where two lines cross, opposite angles are equal and neighbouring angles (sharing an arm on a straight line) add to 180°."
      }
    ]
  },
  {
    "itemId": "d18",
    "order": 18,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "AB and CD cross at O. ∠AOC + ∠COB + ∠BOD = \\(234\\)°. How large is ∠AOC?",
    "options": [
      {
        "text": "∠AOC = \\(126\\)°",
        "correct": false,
        "feedback": "Chose ∠AOC = \\(126\\)°. Stopped at the missing angle ∠AOD: \\(360\\)° − \\(234\\)° = \\(126\\)°, but ∠AOD and ∠AOC sit on the straight line CD, so ∠AOC = \\(180\\)° − \\(126\\)° = \\(54\\)°.",
        "misconceptionId": "G6-ANGLESUM:d18-A"
      },
      {
        "text": "∠AOC = \\(78\\)°",
        "correct": false,
        "feedback": "Chose ∠AOC = \\(78\\)°. Shared the \\(234\\)° equally among the three angles: \\(234\\)° ÷ \\(3 = 78\\)°, but ∠COB is larger than the other two, as \\(54\\)° + \\(126\\)° + \\(54\\)° = \\(234\\)° shows.",
        "misconceptionId": "G6-ANGLESUM:d18-B"
      },
      {
        "text": "∠AOC = \\(27\\)°",
        "correct": false,
        "feedback": "Chose ∠AOC = \\(27\\)°. Took ∠COB alone as the straight line's \\(180\\)° and split the rest between the opposite angles: \\(234\\)° − \\(180\\)° = \\(54\\)° and \\(54\\)° ÷ \\(2 = 27\\)°, but ∠AOC + ∠COB = \\(180\\)°, which leaves ∠BOD = \\(54\\)° and so ∠AOC = \\(54\\)°.",
        "misconceptionId": "G6-OPPOSITE:d18-C"
      },
      {
        "text": "∠AOC = \\(54\\)°",
        "correct": true,
        "feedback": "Correct. Work back from the total: the four angles around O make \\(360\\)°, so ∠AOD = \\(360\\)° − \\(234\\)° = \\(126\\)°. ∠AOC and ∠AOD lie on the straight line CD, so ∠AOC = \\(180\\)° − \\(126\\)° = \\(54\\)°."
      }
    ],
    "backward": "6Gs6 from earlier years covers calculating angles around a point; new in this chapter; no Stage 6 source covers angles on a straight line.",
    "forward": "The \\(360\\)° around a point is used again in Chapter 10, on symmetry and rotation.",
    "misconceptions": [
      {
        "misconceptionId": "G6-ANGLESUM:d18-A",
        "description": "Chose ∠AOC = \\(126\\)°",
        "rootCause": "Angle Total Used Wrongly (Line, Point, Triangle, Quadrilateral) — Stopped at the missing angle ∠AOD: \\(360\\)° − \\(234\\)° = \\(126\\)°, but ∠AOD and ∠AOC sit on the straight line CD, so ∠AOC = \\(180\\)° − \\(126\\)° = \\(54\\)°.",
        "remediation": "Angles on a straight line add to 180°, round a point to 360°, in a triangle to 180° and in a quadrilateral to 360°. Take every given angle off the right total."
      },
      {
        "misconceptionId": "G6-ANGLESUM:d18-B",
        "description": "Chose ∠AOC = \\(78\\)°",
        "rootCause": "Angle Total Used Wrongly (Line, Point, Triangle, Quadrilateral) — Shared the \\(234\\)° equally among the three angles: \\(234\\)° ÷ \\(3 = 78\\)°, but ∠COB is larger than the other two, as \\(54\\)° + \\(126\\)° + \\(54\\)° = \\(234\\)° shows.",
        "remediation": "Angles on a straight line add to 180°, round a point to 360°, in a triangle to 180° and in a quadrilateral to 360°. Take every given angle off the right total."
      },
      {
        "misconceptionId": "G6-OPPOSITE:d18-C",
        "description": "Chose ∠AOC = \\(27\\)°",
        "rootCause": "Opposite and Neighbouring Angles Confused (Crossing Lines) — Took ∠COB alone as the straight line's \\(180\\)° and split the rest between the opposite angles: \\(234\\)° − \\(180\\)° = \\(54\\)° and \\(54\\)° ÷ \\(2 = 27\\)°, but ∠AOC + ∠COB = \\(180\\)°, which leaves ∠BOD = \\(54\\)° and so ∠AOC = \\(54\\)°.",
        "remediation": "Where two lines cross, opposite angles are equal and neighbouring angles (sharing an arm on a straight line) add to 180°."
      }
    ]
  },
  {
    "itemId": "d19",
    "order": 19,
    "cluster": "C1",
    "clusterName": "Points, lines and the language of angles",
    "question": "O halves AB: AO = \\(4x\\) cm, OB = \\(x + 12\\) cm. Find ∠COB if ∠AOC = \\(7x\\)°.",
    "options": [
      {
        "text": "∠COB = \\(28\\)°",
        "correct": false,
        "feedback": "Chose ∠COB = \\(28\\)°. Found ∠AOC, \\(7 × 4 = 28\\)°, and stopped before taking it from the straight line's \\(180\\)°.",
        "misconceptionId": "G6-ANGLESUM:d19-A"
      },
      {
        "text": "∠COB = \\(152\\)°",
        "correct": true,
        "feedback": "Correct. O is the mid-point, so AO = OB: \\(4x = x + 12\\), so \\(3x = 12\\) and \\(x = 4\\). Then ∠AOC = \\(7 × 4 = 28\\)°. O lies on AB, so ∠COB = \\(180\\)° − \\(28\\)° = \\(152\\)°."
      },
      {
        "text": "∠COB = \\(169\\)°",
        "correct": false,
        "feedback": "Chose ∠COB = \\(169\\)°. Read \\(7x\\) as \\(7 + x\\), so took ∠AOC as \\(7 + 4 = 11\\)° and then \\(180\\)° − \\(11\\)° = \\(169\\)°.",
        "misconceptionId": "G6-OTHER:d19-C"
      },
      {
        "text": "∠COB = \\(159\\)°",
        "correct": false,
        "feedback": "Chose ∠COB = \\(159\\)°. Dropped the \\(x\\) from \\(x + 12\\) and solved \\(4x = 12\\), so \\(x = 3\\), ∠AOC = \\(7 × 3 = 21\\)° and \\(180\\)° − \\(21\\)° = \\(159\\)°.",
        "misconceptionId": "G6-OTHER:d19-D"
      }
    ],
    "backward": "From Chapter 7, solving an equation for a letter; new in this chapter; no Stage 6 source covers a mid-point or angles on a straight line.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-ANGLESUM:d19-A",
        "description": "Chose ∠COB = \\(28\\)°",
        "rootCause": "Angle Total Used Wrongly (Line, Point, Triangle, Quadrilateral) — Found ∠AOC, \\(7 × 4 = 28\\)°, and stopped before taking it from the straight line's \\(180\\)°.",
        "remediation": "Angles on a straight line add to 180°, round a point to 360°, in a triangle to 180° and in a quadrilateral to 360°. Take every given angle off the right total."
      },
      {
        "misconceptionId": "G6-OTHER:d19-C",
        "description": "Chose ∠COB = \\(169\\)°",
        "rootCause": "Not Yet Grouped (Grade 6) — Read \\(7x\\) as \\(7 + x\\), so took ∠AOC as \\(7 + 4 = 11\\)° and then \\(180\\)° − \\(11\\)° = \\(169\\)°.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G6-OTHER:d19-D",
        "description": "Chose ∠COB = \\(159\\)°",
        "rootCause": "Not Yet Grouped (Grade 6) — Dropped the \\(x\\) from \\(x + 12\\) and solved \\(4x = 12\\), so \\(x = 3\\), ∠AOC = \\(7 × 3 = 21\\)° and \\(180\\)° − \\(21\\)° = \\(159\\)°.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "d20",
    "order": 20,
    "cluster": "C4",
    "clusterName": "Intersecting, perpendicular and parallel lines",
    "question": "In the figure, lines AB and CD cross at O. Find the size of ∠BOD.<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 278.751 280.807\" width=\"278.751\" height=\"280.807\" role=\"img\" aria-label=\"2 straight lines through the point O, so 4 rays in all, named OA, OC, OB, OD; marked: a between the first and second rays; a + 28° between the last ray and the first. The figure is not drawn to scale.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>2 straight lines through the point O, so 4 rays in all, named OA, OC, OB, OD; marked: a between the first and second rays; a + 28° between the last ray and the first. The figure is not drawn to scale.</title>\n<line class=\"ray\" x1=\"139.376\" y1=\"140.404\" x2=\"218.751\" y2=\"126.408\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"139.376\" y1=\"140.404\" x2=\"144.998\" y2=\"60\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"139.376\" y1=\"140.404\" x2=\"60\" y2=\"154.4\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"139.376\" y1=\"140.404\" x2=\"133.753\" y2=\"220.807\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<text class=\"point-name\" x=\"231.554\" y=\"124.15\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"17\" font-weight=\"bold\" fill=\"#1f2937\">A</text>\n<text class=\"point-name\" x=\"145.905\" y=\"47.032\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"17\" font-weight=\"bold\" fill=\"#1f2937\">C</text>\n<text class=\"point-name\" x=\"47.197\" y=\"156.657\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"17\" font-weight=\"bold\" fill=\"#1f2937\">B</text>\n<text class=\"point-name\" x=\"132.846\" y=\"233.776\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"17\" font-weight=\"bold\" fill=\"#1f2937\">D</text>\n<text class=\"point-name\" x=\"147.491\" y=\"147.711\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"17\" font-weight=\"bold\" fill=\"#1f2937\">O</text>\n<path class=\"angle-arc\" d=\"M 166.261 135.663 A 27.3 27.3 0 0 0 141.28 113.17\" fill=\"none\" stroke=\"#051230\" stroke-width=\"2.4\" stroke-dasharray=\"7 4\"/>\n<text class=\"angle-label\" x=\"167.614\" y=\"109.042\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">a</text>\n<path class=\"angle-arc\" d=\"M 137.471 167.637 A 27.3 27.3 0 0 0 166.261 135.663\" fill=\"none\" stroke=\"#051230\" stroke-width=\"2.4\" stroke-dasharray=\"7 4\"/>\n<text class=\"angle-label\" x=\"181.451\" y=\"178.289\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">a + 28°</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(152\\)°",
        "correct": false,
        "feedback": "Chose \\(152\\)°. Found \\(180\\)° − \\(28\\)° = \\(152\\)°, which is \\(a + a\\), and stopped before halving.",
        "misconceptionId": "G6-BISECT:d20-A"
      },
      {
        "text": "\\(104\\)°",
        "correct": false,
        "feedback": "Chose \\(104\\)°. Gave ∠AOD = \\(76\\)° + \\(28\\)° = \\(104\\)° instead of ∠BOD, the angle opposite ∠AOC.",
        "misconceptionId": "G6-OPPOSITE:d20-B"
      },
      {
        "text": "\\(76\\)°",
        "correct": true,
        "feedback": "Correct. ∠AOC and ∠AOD are on line CD, so \\(a + a + 28\\)° = \\(180\\)°, giving \\(2a = 152\\)° and \\(a = 76\\)°. ∠BOD is opposite ∠AOC, so ∠BOD = \\(76\\)°."
      },
      {
        "text": "\\(62\\)°",
        "correct": false,
        "feedback": "Chose \\(62\\)°. Halved the straight line first, \\(180\\)° ÷ \\(2 = 90\\)°, then took away the \\(28\\)°: \\(90\\)° − \\(28\\)° = \\(62\\)°.",
        "misconceptionId": "G6-BISECT:d20-D"
      }
    ],
    "backward": "From Chapter 7, an unknown angle as a letter; new in this chapter; no Stage 6 source covers angles on a straight line or opposite angles.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-BISECT:d20-A",
        "description": "Chose \\(152\\)°",
        "rootCause": "Bisected Angle Halved or Doubled Wrongly (Angle Bisector) — Found \\(180\\)° − \\(28\\)° = \\(152\\)°, which is \\(a + a\\), and stopped before halving.",
        "remediation": "A bisector splits an angle into two equal halves: half = whole ÷ 2, and whole = half × 2. Check which one the question gives and which it asks for."
      },
      {
        "misconceptionId": "G6-OPPOSITE:d20-B",
        "description": "Chose \\(104\\)°",
        "rootCause": "Opposite and Neighbouring Angles Confused (Crossing Lines) — Gave ∠AOD = \\(76\\)° + \\(28\\)° = \\(104\\)° instead of ∠BOD, the angle opposite ∠AOC.",
        "remediation": "Where two lines cross, opposite angles are equal and neighbouring angles (sharing an arm on a straight line) add to 180°."
      },
      {
        "misconceptionId": "G6-BISECT:d20-D",
        "description": "Chose \\(62\\)°",
        "rootCause": "Bisected Angle Halved or Doubled Wrongly (Angle Bisector) — Halved the straight line first, \\(180\\)° ÷ \\(2 = 90\\)°, then took away the \\(28\\)°: \\(90\\)° − \\(28\\)° = \\(62\\)°.",
        "remediation": "A bisector splits an angle into two equal halves: half = whole ÷ 2, and whole = half × 2. Check which one the question gives and which it asks for."
      }
    ]
  },
  {
    "itemId": "d21",
    "order": 21,
    "cluster": "C2",
    "clusterName": "Measuring and classifying angles",
    "question": "A hand turns \\(35\\)° past a half turn. Which line contains the first mistake? Line \\(1\\): A half turn is \\(180\\)°, so the hand turns \\(180\\)° + \\(35\\)° = \\(215\\)°. Line \\(2\\): \\(215\\)° is more than \\(180\\)°, so the turn is reflex. Line \\(3\\): The turn and the smaller angle back to the start add to \\(180\\)°. Line \\(4\\): So the smaller angle is \\(215\\)° − \\(180\\)° = \\(35\\)°.",
    "options": [
      {
        "text": "Line \\(1\\): A half turn is \\(180\\)°, so the hand turns \\(180\\)° + \\(35\\)° = \\(215\\)°.",
        "correct": false,
        "feedback": "Chose Line \\(1\\): A half turn is \\(180\\)°, so the hand turns \\(180\\)° + \\(35\\)° = \\(215\\)°. Rejected the opening sum, yet a half turn is \\(360\\)° ÷ \\(2 = 180\\)° and \\(180\\)° + \\(35\\)° = \\(215\\)°, so Line \\(1\\) holds.",
        "misconceptionId": "G6-BISECT:d21-A"
      },
      {
        "text": "Line \\(3\\): The turn and the smaller angle back to the start add to \\(180\\)°.",
        "correct": true,
        "feedback": "Correct. The turn and the smaller angle fill a complete turn around the centre, so they add to \\(360\\)°, not \\(180\\)°; the smaller angle is \\(360\\)° − \\(215\\)° = \\(145\\)°. Line \\(3\\) is the first mistake."
      },
      {
        "text": "Line \\(2\\): \\(215\\)° is more than \\(180\\)°, so the turn is reflex.",
        "correct": false,
        "feedback": "Chose Line \\(2\\): \\(215\\)° is more than \\(180\\)°, so the turn is reflex. Called \\(215\\)° obtuse rather than reflex, but \\(215\\)° − \\(180\\)° = \\(35\\)° past a straight angle, so it is reflex and Line \\(2\\) is right.",
        "misconceptionId": "G6-WRONGQ:d21-C"
      },
      {
        "text": "Line \\(4\\): So the smaller angle is \\(215\\)° − \\(180\\)° = \\(35\\)°.",
        "correct": false,
        "feedback": "Chose Line \\(4\\): So the smaller angle is \\(215\\)° − \\(180\\)° = \\(35\\)°. Blamed the line where the wrong \\(35\\)° appears, but the false total came earlier, in Line \\(3\\), and the first mistake is the earliest wrong line.",
        "misconceptionId": "G6-STEP:d21-D"
      }
    ],
    "backward": "6Gs6 from earlier years covers calculating angles around a point; new in this chapter; no Stage 6 source covers turns and reflex angles.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-BISECT:d21-A",
        "description": "Chose Line \\(1\\): A half turn is \\(180\\)°, so the hand turns \\(180\\)° + \\(35\\)° = \\(215\\)°.",
        "rootCause": "Bisected Angle Halved or Doubled Wrongly (Angle Bisector) — Rejected the opening sum, yet a half turn is \\(360\\)° ÷ \\(2 = 180\\)° and \\(180\\)° + \\(35\\)° = \\(215\\)°, so Line \\(1\\) holds.",
        "remediation": "A bisector splits an angle into two equal halves: half = whole ÷ 2, and whole = half × 2. Check which one the question gives and which it asks for."
      },
      {
        "misconceptionId": "G6-WRONGQ:d21-C",
        "description": "Chose Line \\(2\\): \\(215\\)° is more than \\(180\\)°, so the turn is reflex.",
        "rootCause": "Wrong Value Reported — Called \\(215\\)° obtuse rather than reflex, but \\(215\\)° − \\(180\\)° = \\(35\\)° past a straight angle, so it is reflex and Line \\(2\\) is right.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G6-STEP:d21-D",
        "description": "Chose Line \\(4\\): So the smaller angle is \\(215\\)° − \\(180\\)° = \\(35\\)°.",
        "rootCause": "Error Location Misidentified — Blamed the line where the wrong \\(35\\)° appears, but the false total came earlier, in Line \\(3\\), and the first mistake is the earliest wrong line.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      }
    ]
  },
  {
    "itemId": "d22",
    "order": 22,
    "cluster": "C5",
    "clusterName": "Constructions and drawing",
    "question": "Quadrilateral ABCD: ∠\\(A = 85\\)°, ∠\\(B = 100\\)°, ∠C = \\(105\\)°. Find ∠D. Is only one ABCD possible?",
    "options": [
      {
        "text": "∠D = \\(70\\)°; no: the side lengths are still free",
        "correct": true,
        "feedback": "Correct. \\(85\\)° + \\(100\\)° + \\(105\\)° = \\(290\\)° and \\(360\\)° − \\(290\\)° = \\(70\\)°. Four angles set the corners but not one side length, so many quadrilaterals have these angles."
      },
      {
        "text": "∠D = \\(70\\)°; yes: four angles fix the shape",
        "correct": false,
        "feedback": "Chose ∠D = \\(70\\)°; yes: four angles fix the shape. Treated four angles as enough to fix ABCD, but angles give no length: ABCD can be stretched or enlarged and keep all four angles.",
        "misconceptionId": "G6-ANGLESUM:d22-B"
      },
      {
        "text": "∠D = \\(90\\)°; no: the side lengths are still free",
        "correct": false,
        "feedback": "Chose ∠D = \\(90\\)°; no: the side lengths are still free. Shared \\(360\\)° equally, \\(360\\)° ÷ \\(4 = 90\\)°, as if ABCD were a rectangle, but ∠A, ∠B and ∠C are not \\(90\\)°, so ∠D = \\(360\\)° − \\(290\\)° = \\(70\\)°.",
        "misconceptionId": "G6-OTHER:d22-C"
      },
      {
        "text": "∠D = \\(90\\)°; yes: four angles fix the shape",
        "correct": false,
        "feedback": "Chose ∠D = \\(90\\)°; yes: four angles fix the shape. Took ABCD as a rectangle with a right angle at every corner, then took the angles as fixing it; in fact ∠D = \\(70\\)° and the sides stay free.",
        "misconceptionId": "G6-PARPERP:d22-D"
      }
    ],
    "backward": "New in this chapter; no Stage 6 source covers the least information to draw a quadrilateral or a quadrilateral's \\(360\\)°.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-ANGLESUM:d22-B",
        "description": "Chose ∠D = \\(70\\)°; yes: four angles fix the shape",
        "rootCause": "Angle Total Used Wrongly (Line, Point, Triangle, Quadrilateral) — Treated four angles as enough to fix ABCD, but angles give no length: ABCD can be stretched or enlarged and keep all four angles.",
        "remediation": "Angles on a straight line add to 180°, round a point to 360°, in a triangle to 180° and in a quadrilateral to 360°. Take every given angle off the right total."
      },
      {
        "misconceptionId": "G6-OTHER:d22-C",
        "description": "Chose ∠D = \\(90\\)°; no: the side lengths are still free",
        "rootCause": "Not Yet Grouped (Grade 6) — Shared \\(360\\)° equally, \\(360\\)° ÷ \\(4 = 90\\)°, as if ABCD were a rectangle, but ∠A, ∠B and ∠C are not \\(90\\)°, so ∠D = \\(360\\)° − \\(290\\)° = \\(70\\)°.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G6-PARPERP:d22-D",
        "description": "Chose ∠D = \\(90\\)°; yes: four angles fix the shape",
        "rootCause": "Parallel and Perpendicular Lines Confused — Took ABCD as a rectangle with a right angle at every corner, then took the angles as fixing it; in fact ∠D = \\(70\\)° and the sides stay free.",
        "remediation": "Parallel lines never meet, however far they go (AB ∥ CD). Perpendicular lines meet at a right angle (AB ⊥ CD) and make four right angles where they cross."
      }
    ]
  },
  {
    "itemId": "d23",
    "order": 23,
    "cluster": "C3",
    "clusterName": "Angles at a point, on a line, in a triangle and in a quadrilateral",
    "question": "A learner lists quadrilateral angles \\(95\\)°, \\(105\\)°, \\(78\\)°, \\(92\\)°. Which reply is right?",
    "options": [
      {
        "text": "Yes: the four angles total \\(360\\)°",
        "correct": false,
        "feedback": "Chose Yes: the four angles total \\(360\\)°. Added \\(95\\)° and \\(105\\)° and wrote \\(190\\)°, so the four seemed to make \\(360\\)°; in fact \\(95\\)° + \\(105\\)° = \\(200\\)°, so the total passes \\(360\\)°.",
        "misconceptionId": "G6-ANGLESUM:d23-A"
      },
      {
        "text": "No: a quadrilateral's angles total \\(180\\)°, and these total more",
        "correct": false,
        "feedback": "Chose No: a quadrilateral's angles total \\(180\\)°, and these total more. Used the triangle's total for a four-sided shape; the verdict is right but the reason is not, since a quadrilateral's angles sum to \\(360\\)°.",
        "misconceptionId": "G6-ANGLESUM:d23-B"
      },
      {
        "text": "No: they total more than \\(360\\)°",
        "correct": true,
        "feedback": "Correct. \\(95\\)° + \\(105\\)° = \\(200\\)° and \\(200\\)° + \\(78\\)° = \\(278\\)°, so with a quadrilateral's \\(360\\)° the fourth angle can only be \\(360\\)° − \\(278\\)° = \\(82\\)°; \\(92\\)° is \\(10\\)° too many."
      },
      {
        "text": "Yes: each angle is less than \\(180\\)°, so they fit",
        "correct": false,
        "feedback": "Chose Yes: each angle is less than \\(180\\)°, so they fit. Checked each corner on its own and never added them, but the four together must make exactly \\(360\\)°, and they make more.",
        "misconceptionId": "G6-PARTIAL:d23-D"
      }
    ],
    "backward": "New in this chapter; no Stage 6 source covers a quadrilateral's \\(360\\)°.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-ANGLESUM:d23-A",
        "description": "Chose Yes: the four angles total \\(360\\)°",
        "rootCause": "Angle Total Used Wrongly (Line, Point, Triangle, Quadrilateral) — Added \\(95\\)° and \\(105\\)° and wrote \\(190\\)°, so the four seemed to make \\(360\\)°; in fact \\(95\\)° + \\(105\\)° = \\(200\\)°, so the total passes \\(360\\)°.",
        "remediation": "Angles on a straight line add to 180°, round a point to 360°, in a triangle to 180° and in a quadrilateral to 360°. Take every given angle off the right total."
      },
      {
        "misconceptionId": "G6-ANGLESUM:d23-B",
        "description": "Chose No: a quadrilateral's angles total \\(180\\)°, and these total more",
        "rootCause": "Angle Total Used Wrongly (Line, Point, Triangle, Quadrilateral) — Used the triangle's total for a four-sided shape; the verdict is right but the reason is not, since a quadrilateral's angles sum to \\(360\\)°.",
        "remediation": "Angles on a straight line add to 180°, round a point to 360°, in a triangle to 180° and in a quadrilateral to 360°. Take every given angle off the right total."
      },
      {
        "misconceptionId": "G6-PARTIAL:d23-D",
        "description": "Chose Yes: each angle is less than \\(180\\)°, so they fit",
        "rootCause": "Partial Operation Applied (Brackets Not Respected) — Checked each corner on its own and never added them, but the four together must make exactly \\(360\\)°, and they make more.",
        "remediation": "Whatever you do to an expression, do to every term of it: a minus in front of a bracket changes every sign inside."
      }
    ]
  },
  {
    "itemId": "d24",
    "order": 24,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "Rule: two right angles make a quadrilateral's other two equal. Which set breaks it?",
    "options": [
      {
        "text": "\\(90\\)°, \\(90\\)°, \\(90\\)°, \\(90\\)°",
        "correct": false,
        "feedback": "Chose \\(90\\)°, \\(90\\)°, \\(90\\)°, \\(90\\)°. Tested a case that obeys the rule: \\(90\\)° + \\(90\\)° + \\(90\\)° + \\(90\\)° = \\(360\\)° with the other two equal, so it supports the rule instead of breaking it.",
        "misconceptionId": "G6-WRONGOP:d24-A"
      },
      {
        "text": "\\(100\\)°, \\(80\\)°, \\(107\\)°, \\(73\\)°",
        "correct": false,
        "feedback": "Chose \\(100\\)°, \\(80\\)°, \\(107\\)°, \\(73\\)°. Ignored the two right angles the rule starts from: \\(100\\)° + \\(80\\)° + \\(107\\)° + \\(73\\)° = \\(360\\)° is a quadrilateral, but it has no right angle, so the rule says nothing about it.",
        "misconceptionId": "G6-RIGHTASSUME:d24-B"
      },
      {
        "text": "\\(90\\)°, \\(90\\)°, \\(124\\)°, \\(236\\)°",
        "correct": false,
        "feedback": "Chose \\(90\\)°, \\(90\\)°, \\(124\\)°, \\(236\\)°. Subtracted only the \\(124\\)° from \\(360\\)° and forgot the two right angles: \\(360\\)° − \\(124\\)° = \\(236\\)°, so the two right angles are left over and the set totals more than \\(360\\)°: it is no quadrilateral.",
        "misconceptionId": "G6-RIGHTASSUME:d24-C"
      },
      {
        "text": "\\(90\\)°, \\(90\\)°, \\(117\\)°, \\(63\\)°",
        "correct": true,
        "feedback": "Correct. \\(90\\)° + \\(90\\)° + \\(117\\)° + \\(63\\)° = \\(360\\)°, so it is a quadrilateral with two right angles, and its other two angles, \\(117\\)° and \\(63\\)°, are not equal."
      }
    ],
    "backward": "New in this chapter; no Stage 6 source covers a quadrilateral's \\(360\\)°.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-WRONGOP:d24-A",
        "description": "Chose \\(90\\)°, \\(90\\)°, \\(90\\)°, \\(90\\)°",
        "rootCause": "Wrong Operation Substituted — Tested a case that obeys the rule: \\(90\\)° + \\(90\\)° + \\(90\\)° + \\(90\\)° = \\(360\\)° with the other two equal, so it supports the rule instead of breaking it.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G6-RIGHTASSUME:d24-B",
        "description": "Chose \\(100\\)°, \\(80\\)°, \\(107\\)°, \\(73\\)°",
        "rootCause": "Right Angle Taken Where None Is Given (Angle Total) — Ignored the two right angles the rule starts from: \\(100\\)° + \\(80\\)° + \\(107\\)° + \\(73\\)° = \\(360\\)° is a quadrilateral, but it has no right angle, so the rule says nothing about it.",
        "remediation": "Use a right angle only when the figure marks it or the words say perpendicular. A straight line is 180°, two right angles, not one."
      },
      {
        "misconceptionId": "G6-RIGHTASSUME:d24-C",
        "description": "Chose \\(90\\)°, \\(90\\)°, \\(124\\)°, \\(236\\)°",
        "rootCause": "Right Angle Taken Where None Is Given (Angle Total) — Subtracted only the \\(124\\)° from \\(360\\)° and forgot the two right angles: \\(360\\)° − \\(124\\)° = \\(236\\)°, so the two right angles are left over and the set totals more than \\(360\\)°: it is no quadrilateral.",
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
    "question": "PQ = \\(3x\\) cm has mid-point O; OQ = \\(9\\) cm. In the figure, find ∠BOQ.<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 281.2 179.897\" width=\"281.2\" height=\"179.897\" role=\"img\" aria-label=\"3 rays from the point O, drawn in order round it and named OP, OB, OQ; marked: 8x between the first and second rays. The figure is not drawn to scale.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>3 rays from the point O, drawn in order round it and named OP, OB, OQ; marked: 8x between the first and second rays. The figure is not drawn to scale.</title>\n<line class=\"ray\" x1=\"140.6\" y1=\"119.897\" x2=\"221.2\" y2=\"119.897\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"140.6\" y1=\"119.897\" x2=\"194.532\" y2=\"60\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"140.6\" y1=\"119.897\" x2=\"60\" y2=\"119.897\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<text class=\"point-name\" x=\"234.2\" y=\"119.897\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"17\" font-weight=\"bold\" fill=\"#1f2937\">P</text>\n<text class=\"point-name\" x=\"203.231\" y=\"50.339\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"17\" font-weight=\"bold\" fill=\"#1f2937\">B</text>\n<text class=\"point-name\" x=\"47\" y=\"119.897\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"17\" font-weight=\"bold\" fill=\"#1f2937\">Q</text>\n<text class=\"point-name\" x=\"140.6\" y=\"130.817\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"17\" font-weight=\"bold\" fill=\"#1f2937\">O</text>\n<path class=\"angle-arc\" d=\"M 167.9 119.897 A 27.3 27.3 0 0 0 158.867 99.61\" fill=\"none\" stroke=\"#051230\" stroke-width=\"2.4\" stroke-dasharray=\"7 4\"/>\n<text class=\"angle-label\" x=\"182.24\" y=\"101.358\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">8x</text>\n</svg></div>",
    "options": [
      {
        "text": "∠BOQ = \\(156\\)°",
        "correct": false,
        "feedback": "Chose ∠BOQ = \\(156\\)°. Took OQ as the whole of PQ, so \\(3x = 9\\) and \\(x = 3\\); then \\(8 × 3 = 24\\)° and \\(180\\)° − \\(24\\)° = \\(156\\)°.",
        "misconceptionId": "G6-PARTIAL:r1-A"
      },
      {
        "text": "∠BOQ = \\(48\\)°",
        "correct": false,
        "feedback": "Chose ∠BOQ = \\(48\\)°. Gave ∠POB, the marked angle, \\(8 × 6 = 48\\)°, instead of the angle on the other side of OB.",
        "misconceptionId": "G6-WRONGOP:r1-B"
      },
      {
        "text": "∠BOQ = \\(42\\)°",
        "correct": false,
        "feedback": "Chose ∠BOQ = \\(42\\)°. Used a right angle where the straight line PQ belongs: \\(90\\)° − \\(48\\)° = \\(42\\)°, but P, O and Q lie on one line, so ∠BOQ = \\(180\\)° − \\(48\\)° = \\(132\\)°.",
        "misconceptionId": "G6-RIGHTASSUME:r1-C"
      },
      {
        "text": "∠BOQ = \\(132\\)°",
        "correct": true,
        "feedback": "Correct. O is the mid-point, so PQ = \\(9 × 2 = 18\\) cm, and \\(3x = 18\\) gives \\(x = 6\\). Then ∠POB = \\(8 × 6 = 48\\)°. O lies on PQ, so ∠BOQ = \\(180\\)° − \\(48\\)° = \\(132\\)°."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for equal halves at a mid-point giving a letter, then a straight line.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-PARTIAL:r1-A",
        "description": "Chose ∠BOQ = \\(156\\)°",
        "rootCause": "Partial Operation Applied (Brackets Not Respected) — Took OQ as the whole of PQ, so \\(3x = 9\\) and \\(x = 3\\); then \\(8 × 3 = 24\\)° and \\(180\\)° − \\(24\\)° = \\(156\\)°.",
        "remediation": "Whatever you do to an expression, do to every term of it: a minus in front of a bracket changes every sign inside."
      },
      {
        "misconceptionId": "G6-WRONGOP:r1-B",
        "description": "Chose ∠BOQ = \\(48\\)°",
        "rootCause": "Wrong Operation Substituted — Gave ∠POB, the marked angle, \\(8 × 6 = 48\\)°, instead of the angle on the other side of OB.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G6-RIGHTASSUME:r1-C",
        "description": "Chose ∠BOQ = \\(42\\)°",
        "rootCause": "Right Angle Taken Where None Is Given (Angle Total) — Used a right angle where the straight line PQ belongs: \\(90\\)° − \\(48\\)° = \\(42\\)°, but P, O and Q lie on one line, so ∠BOQ = \\(180\\)° − \\(48\\)° = \\(132\\)°.",
        "remediation": "Use a right angle only when the figure marks it or the words say perpendicular. A straight line is 180°, two right angles, not one."
      }
    ]
  },
  {
    "itemId": "r2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Intersecting, perpendicular and parallel lines",
    "question": "In the figure, two straight lines cross at O. Find the size of z.<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 278.751 274.955\" width=\"278.751\" height=\"274.955\" role=\"img\" aria-label=\"2 straight lines through the point O, so 4 rays in all, named OP, OA, OQ, OB; marked: 2y between the first and second rays; y + 36° between the second and third rays; z between the last ray and the first. The figure is not drawn to scale.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>2 straight lines through the point O, so 4 rays in all, named OP, OA, OQ, OB; marked: 2y between the first and second rays; y + 36° between the second and third rays; z between the last ray and the first. The figure is not drawn to scale.</title>\n<line class=\"ray\" x1=\"139.376\" y1=\"137.478\" x2=\"218.751\" y2=\"123.482\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"139.376\" y1=\"137.478\" x2=\"117.159\" y2=\"60\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"139.376\" y1=\"137.478\" x2=\"60\" y2=\"151.474\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"139.376\" y1=\"137.478\" x2=\"161.592\" y2=\"214.955\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<text class=\"point-name\" x=\"231.554\" y=\"121.224\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"17\" font-weight=\"bold\" fill=\"#1f2937\">P</text>\n<text class=\"point-name\" x=\"113.576\" y=\"47.504\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"17\" font-weight=\"bold\" fill=\"#1f2937\">A</text>\n<text class=\"point-name\" x=\"47.197\" y=\"153.731\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"17\" font-weight=\"bold\" fill=\"#1f2937\">Q</text>\n<text class=\"point-name\" x=\"165.175\" y=\"227.452\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"17\" font-weight=\"bold\" fill=\"#1f2937\">B</text>\n<text class=\"point-name\" x=\"133.589\" y=\"146.738\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"17\" font-weight=\"bold\" fill=\"#1f2937\">O</text>\n<path class=\"angle-arc\" d=\"M 166.261 132.737 A 27.3 27.3 0 0 0 131.851 111.235\" fill=\"none\" stroke=\"#051230\" stroke-width=\"2.4\" stroke-dasharray=\"7 4\"/>\n<text class=\"angle-label\" x=\"162.803\" y=\"99.985\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">2y</text>\n<path class=\"angle-arc\" d=\"M 131.851 111.235 A 27.3 27.3 0 0 0 112.49 142.218\" fill=\"none\" stroke=\"#051230\" stroke-width=\"2.4\" stroke-dasharray=\"7 4\"/>\n<text class=\"angle-label\" x=\"89.779\" y=\"106.486\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">y + 36°</text>\n<path class=\"angle-arc\" d=\"M 146.9 163.72 A 27.3 27.3 0 0 0 166.261 132.737\" fill=\"none\" stroke=\"#051230\" stroke-width=\"2.4\" stroke-dasharray=\"7 4\"/>\n<text class=\"angle-label\" x=\"175.035\" y=\"159.76\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">z</text>\n</svg></div>",
    "options": [
      {
        "text": "z = \\(48\\)°",
        "correct": false,
        "feedback": "Chose z = \\(48\\)°. Solved for \\(y\\) and stopped: \\(3y + 36\\)° = \\(180\\)°, so \\(3y = 144\\)° and \\(y = 48\\)°; but z is opposite \\(y + 36\\)°, so z = \\(48\\)° + \\(36\\)° = \\(84\\)°.",
        "misconceptionId": "G6-OPPOSITE:r2-A"
      },
      {
        "text": "z = \\(84\\)°",
        "correct": true,
        "feedback": "Correct. \\(2y\\) and \\(y + 36\\)° are on the straight line PQ, so \\(3y + 36\\)° = \\(180\\)°, \\(3y = 144\\)° and \\(y = 48\\)°. Then \\(y + 36\\)° = \\(84\\)°, and z is opposite it, so z = \\(84\\)°."
      },
      {
        "text": "z = \\(96\\)°",
        "correct": false,
        "feedback": "Chose z = \\(96\\)°. Took z and \\(y + 36\\)° as summing to \\(180\\)°, as if opposite angles made a straight line: \\(180\\)° − \\(84\\)° = \\(96\\)°. Opposite angles are equal, so z = \\(84\\)°.",
        "misconceptionId": "G6-OPPOSITE:r2-C"
      },
      {
        "text": "z = \\(144\\)°",
        "correct": false,
        "feedback": "Chose z = \\(144\\)°. Used \\(360\\)° for the straight line: \\(3y + 36\\)° = \\(360\\)°, so \\(3y = 324\\)°, \\(y = 108\\)° and z = \\(108\\)° + \\(36\\)° = \\(144\\)°.",
        "misconceptionId": "G6-ANGLESUM:r2-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for an unknown letter on a straight line, followed by opposite angles.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-OPPOSITE:r2-A",
        "description": "Chose z = \\(48\\)°",
        "rootCause": "Opposite and Neighbouring Angles Confused (Crossing Lines) — Solved for \\(y\\) and stopped: \\(3y + 36\\)° = \\(180\\)°, so \\(3y = 144\\)° and \\(y = 48\\)°; but z is opposite \\(y + 36\\)°, so z = \\(48\\)° + \\(36\\)° = \\(84\\)°.",
        "remediation": "Where two lines cross, opposite angles are equal and neighbouring angles (sharing an arm on a straight line) add to 180°."
      },
      {
        "misconceptionId": "G6-OPPOSITE:r2-C",
        "description": "Chose z = \\(96\\)°",
        "rootCause": "Opposite and Neighbouring Angles Confused (Crossing Lines) — Took z and \\(y + 36\\)° as summing to \\(180\\)°, as if opposite angles made a straight line: \\(180\\)° − \\(84\\)° = \\(96\\)°.",
        "remediation": "Opposite angles are equal, so z = \\(84\\)°."
      },
      {
        "misconceptionId": "G6-ANGLESUM:r2-D",
        "description": "Chose z = \\(144\\)°",
        "rootCause": "Angle Total Used Wrongly (Line, Point, Triangle, Quadrilateral) — Used \\(360\\)° for the straight line: \\(3y + 36\\)° = \\(360\\)°, so \\(3y = 324\\)°, \\(y = 108\\)° and z = \\(108\\)° + \\(36\\)° = \\(144\\)°.",
        "remediation": "Angles on a straight line add to 180°, round a point to 360°, in a triangle to 180° and in a quadrilateral to 360°. Take every given angle off the right total."
      }
    ]
  },
  {
    "itemId": "r3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Measuring and classifying angles",
    "question": "An hour hand turns from \\(12\\) for \\(8\\) hours. Which line contains the first mistake? Line \\(1\\): Each hour the hand turns \\(360\\)° ÷ \\(12 = 30\\)°. Line \\(2\\): In \\(8\\) hours it turns \\(8 × 30\\)° = \\(240\\)°. Line \\(3\\): \\(240\\)° is more than \\(180\\)° and less than \\(360\\)°, so the turn is reflex. Line \\(4\\): The smaller angle between the hand and \\(12\\) is \\(240\\)° − \\(180\\)° = \\(60\\)°.",
    "options": [
      {
        "text": "Line \\(1\\): Each hour the hand turns \\(360\\)° ÷ \\(12 = 30\\)°.",
        "correct": false,
        "feedback": "Chose Line \\(1\\): Each hour the hand turns \\(360\\)° ÷ \\(12 = 30\\)°. Expected the minute hand's \\(6\\)° a step, but the hour hand takes \\(12\\) hours to go once round, and \\(360\\)° ÷ \\(12 = 30\\)° is right.",
        "misconceptionId": "G6-TURNS:r3-A"
      },
      {
        "text": "Line \\(2\\): In \\(8\\) hours it turns \\(8 × 30\\)° = \\(240\\)°.",
        "correct": false,
        "feedback": "Chose Line \\(2\\): In \\(8\\) hours it turns \\(8 × 30\\)° = \\(240\\)°. Counted anticlockwise from \\(12\\) back to \\(8\\), \\(4 × 30\\)° = \\(120\\)°, but a clock hand turns clockwise through \\(1\\), \\(2\\), \\(3\\) and on to \\(8\\), so \\(240\\)° is right.",
        "misconceptionId": "G6-TURNS:r3-B"
      },
      {
        "text": "Line \\(4\\): The smaller angle between the hand and \\(12\\) is \\(240\\)° − \\(180\\)° = \\(60\\)°.",
        "correct": true,
        "feedback": "Correct. The \\(240\\)° turn and the smaller angle back to \\(12\\) fill a complete turn, so the smaller angle is \\(360\\)° − \\(240\\)° = \\(120\\)°, not \\(60\\)°. Lines \\(1\\) to \\(3\\) are true, so Line \\(4\\) is the first mistake."
      },
      {
        "text": "Line \\(3\\): \\(240\\)° is more than \\(180\\)° and less than \\(360\\)°, so the turn is reflex.",
        "correct": false,
        "feedback": "Chose Line \\(3\\): \\(240\\)° is more than \\(180\\)° and less than \\(360\\)°, so the turn is reflex. Thought \\(240\\)° was too small to be reflex and called it obtuse, but it lies between \\(180\\)° and \\(360\\)°, so Line \\(3\\) holds.",
        "misconceptionId": "G6-ANGLETYPE:r3-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the first mistake in a worked turn past a half turn.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-TURNS:r3-A",
        "description": "Chose Line \\(1\\): Each hour the hand turns \\(360\\)° ÷ \\(12 = 30\\)°.",
        "rootCause": "Turn Given the Wrong Number of Degrees (Angle of a Turn) — Expected the minute hand's \\(6\\)° a step, but the hour hand takes \\(12\\) hours to go once round, and \\(360\\)° ÷ \\(12 = 30\\)° is right.",
        "remediation": "A full turn is 360°, a half turn 180°, a quarter turn 90°, a three-quarter turn 270°. A minute hand turns 6° a minute, an hour hand 30° an hour, clockwise."
      },
      {
        "misconceptionId": "G6-TURNS:r3-B",
        "description": "Chose Line \\(2\\): In \\(8\\) hours it turns \\(8 × 30\\)° = \\(240\\)°.",
        "rootCause": "Turn Given the Wrong Number of Degrees (Angle of a Turn) — Counted anticlockwise from \\(12\\) back to \\(8\\), \\(4 × 30\\)° = \\(120\\)°, but a clock hand turns clockwise through \\(1\\), \\(2\\), \\(3\\) and on to \\(8\\), so \\(240\\)° is right.",
        "remediation": "A full turn is 360°, a half turn 180°, a quarter turn 90°, a three-quarter turn 270°. A minute hand turns 6° a minute, an hour hand 30° an hour, clockwise."
      },
      {
        "misconceptionId": "G6-ANGLETYPE:r3-D",
        "description": "Chose Line \\(3\\): \\(240\\)° is more than \\(180\\)° and less than \\(360\\)°, so the turn is reflex.",
        "rootCause": "Angle Type Misjudged (Acute, Obtuse, Reflex) — Thought \\(240\\)° was too small to be reflex and called it obtuse, but it lies between \\(180\\)° and \\(360\\)°, so Line \\(3\\) holds.",
        "remediation": "Acute is under 90°, right is 90°, obtuse is between 90° and 180°, straight is 180°, reflex is between 180° and 360°, complete is 360°."
      }
    ]
  },
  {
    "itemId": "r4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Constructions and drawing",
    "question": "In the figure, find \\(x\\). Could another quadrilateral have these same four angles?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 286.197 343.014\" width=\"286.197\" height=\"343.014\" role=\"img\" aria-label=\"A quadrilateral ABCD, drawn with its vertices lettered in order; marked: 80° at A; 95° at B; 125° at C; x at D. The figure is not drawn to scale.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A quadrilateral ABCD, drawn with its vertices lettered in order; marked: 80° at A; 95° at B; 125° at C; x at D. The figure is not drawn to scale.</title>\n<line class=\"ray\" x1=\"60\" y1=\"283.014\" x2=\"216\" y2=\"283.014\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"216\" y1=\"283.014\" x2=\"226.197\" y2=\"166.46\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"226.197\" y1=\"166.46\" x2=\"99.323\" y2=\"60\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"99.323\" y1=\"60\" x2=\"60\" y2=\"283.014\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<text class=\"point-name\" x=\"49.577\" y=\"292.805\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"17\" font-weight=\"bold\" fill=\"#1f2937\">A</text>\n<text class=\"point-name\" x=\"224.745\" y=\"294.329\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"17\" font-weight=\"bold\" fill=\"#1f2937\">B</text>\n<text class=\"point-name\" x=\"239.393\" y=\"160.949\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"17\" font-weight=\"bold\" fill=\"#1f2937\">C</text>\n<text class=\"point-name\" x=\"94.365\" y=\"46.587\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"17\" font-weight=\"bold\" fill=\"#1f2937\">D</text>\n<path class=\"angle-arc\" d=\"M 87.3 283.014 A 27.3 27.3 0 0 0 64.741 256.129\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2\"/>\n<text class=\"angle-label\" x=\"96.554\" y=\"252.342\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">80°</text>\n<path class=\"angle-arc\" d=\"M 218.379 255.818 A 27.3 27.3 0 0 0 188.7 283.014\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2\"/>\n<text class=\"angle-label\" x=\"184.2\" y=\"248.311\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">95°</text>\n<path class=\"angle-arc\" d=\"M 205.284 148.912 A 27.3 27.3 0 0 0 223.818 193.656\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2\"/>\n<text class=\"angle-label\" x=\"177.968\" y=\"186.437\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">125°</text>\n<path class=\"angle-arc\" d=\"M 94.583 86.885 A 27.3 27.3 0 0 0 120.236 77.548\" fill=\"none\" stroke=\"#051230\" stroke-width=\"2.4\" stroke-dasharray=\"7 4\"/>\n<text class=\"angle-label\" x=\"113.552\" y=\"99.091\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">x</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(x = 60\\)°; yes: one side can slide parallel to itself, keeping every angle",
        "correct": true,
        "feedback": "Correct. \\(80\\)° + \\(95\\)° + \\(125\\)° = \\(300\\)° and \\(x = 360\\)° − \\(300\\)° = \\(60\\)°. Sliding CD parallel to itself, towards or away from AB, changes BC and AD but keeps all four angles, so many quadrilaterals have them."
      },
      {
        "text": "\\(x = 60\\)°; no: four angles fix the length of every side",
        "correct": false,
        "feedback": "Chose \\(x = 60\\)°; no: four angles fix the length of every side. Took the angles as fixing the sides, but an angle says only how two sides turn, not how long they are; sliding CD parallel to itself gives another quadrilateral with the same angles.",
        "misconceptionId": "G6-PARPERP:r4-B"
      },
      {
        "text": "\\(x = 100\\)°; yes: one side can slide parallel to itself, keeping every angle",
        "correct": false,
        "feedback": "Chose \\(x = 100\\)°; yes: one side can slide parallel to itself, keeping every angle. Paired \\(x\\) with its neighbour ∠A as if they made \\(180\\)°: \\(180\\)° − \\(80\\)° = \\(100\\)°, but the four angles of a quadrilateral make \\(360\\)°, so \\(x = 360\\)° − \\(300\\)° = \\(60\\)°.",
        "misconceptionId": "G6-OPPOSITE:r4-C"
      },
      {
        "text": "\\(x = 95\\)°; no: four angles fix the length of every side",
        "correct": false,
        "feedback": "Chose \\(x = 95\\)°; no: four angles fix the length of every side. Copied ∠B across to \\(x\\), as if facing corners were always equal, but \\(80\\)° + \\(95\\)° + \\(125\\)° = \\(300\\)° leaves \\(360\\)° − \\(300\\)° = \\(60\\)° for \\(x\\); and angles do not fix the sides.",
        "misconceptionId": "G6-OPPOSITE:r4-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the fourth angle of a quadrilateral and whether its angles fix it.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-PARPERP:r4-B",
        "description": "Chose \\(x = 60\\)°; no: four angles fix the length of every side",
        "rootCause": "Parallel and Perpendicular Lines Confused — Took the angles as fixing the sides, but an angle says only how two sides turn, not how long they are; sliding CD parallel to itself gives another quadrilateral with the same angles.",
        "remediation": "Parallel lines never meet, however far they go (AB ∥ CD). Perpendicular lines meet at a right angle (AB ⊥ CD) and make four right angles where they cross."
      },
      {
        "misconceptionId": "G6-OPPOSITE:r4-C",
        "description": "Chose \\(x = 100\\)°; yes: one side can slide parallel to itself, keeping every angle",
        "rootCause": "Opposite and Neighbouring Angles Confused (Crossing Lines) — Paired \\(x\\) with its neighbour ∠A as if they made \\(180\\)°: \\(180\\)° − \\(80\\)° = \\(100\\)°, but the four angles of a quadrilateral make \\(360\\)°, so \\(x = 360\\)° − \\(300\\)° = \\(60\\)°.",
        "remediation": "Where two lines cross, opposite angles are equal and neighbouring angles (sharing an arm on a straight line) add to 180°."
      },
      {
        "misconceptionId": "G6-OPPOSITE:r4-D",
        "description": "Chose \\(x = 95\\)°; no: four angles fix the length of every side",
        "rootCause": "Opposite and Neighbouring Angles Confused (Crossing Lines) — Copied ∠B across to \\(x\\), as if facing corners were always equal, but \\(80\\)° + \\(95\\)° + \\(125\\)° = \\(300\\)° leaves \\(360\\)° − \\(300\\)° = \\(60\\)° for \\(x\\); and angles do not fix the sides.",
        "remediation": "Where two lines cross, opposite angles are equal and neighbouring angles (sharing an arm on a straight line) add to 180°."
      }
    ]
  },
  {
    "itemId": "r5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Angles at a point, on a line, in a triangle and in a quadrilateral",
    "question": "Triangle: \\(x + x + 46\\)° = \\(180\\)°. A learner gets \\(x = 113\\)°. Is the learner right?",
    "options": [
      {
        "text": "No: \\(x = 67\\)°, as \\(46\\)° comes off both sides",
        "correct": true,
        "feedback": "Correct. Taking \\(46\\)° from both sides gives \\(2x = 180\\)° − \\(46\\)° = \\(134\\)°, so \\(x = 134\\)° ÷ \\(2 = 67\\)°, not \\(113\\)°."
      },
      {
        "text": "No: \\(x = 134\\)°, since \\(x\\) appears once",
        "correct": false,
        "feedback": "Chose No: \\(x = 134\\)°, since \\(x\\) appears once. Took \\(46\\)° from \\(180\\)° and stopped, \\(180\\)° − \\(46\\)° = \\(134\\)°, as if \\(x\\) appeared once, but \\(x + x\\) is \\(2x\\), so \\(134\\)° is shared: \\(134\\)° ÷ \\(2 = 67\\)°.",
        "misconceptionId": "G6-OTHER:r5-B"
      },
      {
        "text": "Yes: moving \\(46\\)° across adds it, so \\(x = 113\\)°",
        "correct": false,
        "feedback": "Chose Yes: moving \\(46\\)° across adds it, so \\(x = 113\\)°. Added \\(46\\)° to \\(180\\)° as the learner did, \\(180\\)° + \\(46\\)° = \\(226\\)° and \\(226\\)° ÷ \\(2 = 113\\)°, but taking \\(46\\)° off the left means taking it off \\(180\\)° too: \\(2x = 134\\)° and \\(x = 67\\)°.",
        "misconceptionId": "G6-WRONGOP:r5-C"
      },
      {
        "text": "Yes: a triangle may have one obtuse angle, and \\(113\\)° is obtuse",
        "correct": false,
        "feedback": "Chose Yes: a triangle may have one obtuse angle, and \\(113\\)° is obtuse. Checked one angle only, but \\(x\\) appears twice, so two angles would be \\(113\\)°, and \\(113\\)° + \\(113\\)° = \\(226\\)° is already more than \\(180\\)°.",
        "misconceptionId": "G6-INCOMPLETE:r5-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for testing a learner's angle-sum claim.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-OTHER:r5-B",
        "description": "Chose No: \\(x = 134\\)°, since \\(x\\) appears once",
        "rootCause": "Not Yet Grouped (Grade 6) — Took \\(46\\)° from \\(180\\)° and stopped, \\(180\\)° − \\(46\\)° = \\(134\\)°, as if \\(x\\) appeared once, but \\(x + x\\) is \\(2x\\), so \\(134\\)° is shared: \\(134\\)° ÷ \\(2 = 67\\)°.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G6-WRONGOP:r5-C",
        "description": "Chose Yes: moving \\(46\\)° across adds it, so \\(x = 113\\)°",
        "rootCause": "Wrong Operation Substituted — Added \\(46\\)° to \\(180\\)° as the learner did, \\(180\\)° + \\(46\\)° = \\(226\\)° and \\(226\\)° ÷ \\(2 = 113\\)°, but taking \\(46\\)° off the left means taking it off \\(180\\)° too: \\(2x = 134\\)° and \\(x = 67\\)°.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:r5-D",
        "description": "Chose Yes: a triangle may have one obtuse angle, and \\(113\\)° is obtuse",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Checked one angle only, but \\(x\\) appears twice, so two angles would be \\(113\\)°, and \\(113\\)° + \\(113\\)° = \\(226\\)° is already more than \\(180\\)°.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "r6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "In the figure, claim: \\(x\\) and \\(y\\) are both acute. Which possible values break it?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 276 237\" width=\"276\" height=\"237\" role=\"img\" aria-label=\"A quadrilateral ABCD, drawn with its vertices lettered in order; marked: x at A; a right-angle square at B; a right-angle square at C; y at D. The figure is not drawn to scale.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A quadrilateral ABCD, drawn with its vertices lettered in order; marked: x at A; a right-angle square at B; a right-angle square at C; y at D. The figure is not drawn to scale.</title>\n<line class=\"ray\" x1=\"60\" y1=\"177\" x2=\"216\" y2=\"177\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"216\" y1=\"177\" x2=\"216\" y2=\"60\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"216\" y1=\"60\" x2=\"64.086\" y2=\"60\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"64.086\" y1=\"60\" x2=\"60\" y2=\"177\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<text class=\"point-name\" x=\"48.507\" y=\"185.509\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"17\" font-weight=\"bold\" fill=\"#1f2937\">A</text>\n<text class=\"point-name\" x=\"227.385\" y=\"185.652\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"17\" font-weight=\"bold\" fill=\"#1f2937\">B</text>\n<text class=\"point-name\" x=\"227.385\" y=\"51.348\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"17\" font-weight=\"bold\" fill=\"#1f2937\">C</text>\n<text class=\"point-name\" x=\"52.814\" y=\"51.2\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"17\" font-weight=\"bold\" fill=\"#1f2937\">D</text>\n<path class=\"angle-arc\" d=\"M 87.3 177 A 27.3 27.3 0 0 0 60.953 149.717\" fill=\"none\" stroke=\"#051230\" stroke-width=\"2.4\" stroke-dasharray=\"7 4\"/>\n<text class=\"angle-label\" x=\"90.371\" y=\"147.671\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">x</text>\n<path class=\"right-angle\" d=\"M 216 165.04 L 204.04 165.04 L 204.04 177\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2\"/>\n<path class=\"right-angle\" d=\"M 204.04 60 L 204.04 71.96 L 216 71.96\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2\"/>\n<path class=\"angle-arc\" d=\"M 63.133 87.283 A 27.3 27.3 0 0 0 91.386 60\" fill=\"none\" stroke=\"#051230\" stroke-width=\"2.4\" stroke-dasharray=\"7 4\"/>\n<text class=\"angle-label\" x=\"93.411\" y=\"90.368\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">y</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(x = 80\\)°, \\(y = 70\\)°",
        "correct": false,
        "feedback": "Chose \\(x = 80\\)°, \\(y = 70\\)°. Picked a pair that obeys the claim, with both angles acute, but a case that obeys a claim cannot break it, and \\(80\\)° + \\(70\\)° = \\(150\\)° does not fill the \\(180\\)° the two right angles leave.",
        "misconceptionId": "G6-RIGHTASSUME:r6-A"
      },
      {
        "text": "\\(x = 112\\)°, \\(y = 68\\)°",
        "correct": true,
        "feedback": "Correct. The four angles total \\(360\\)°, so \\(x + y = 360\\)° − \\(90\\)° − \\(90\\)° = \\(180\\)°. \\(112\\)° + \\(68\\)° = \\(180\\)° fits, and \\(112\\)° is obtuse, so the claim fails."
      },
      {
        "text": "\\(x = 120\\)°, \\(y = 80\\)°",
        "correct": false,
        "feedback": "Chose \\(x = 120\\)°, \\(y = 80\\)°. Made \\(x\\) obtuse to break the claim without checking the total: \\(120\\)° + \\(80\\)° = \\(200\\)°, but \\(x + y\\) must be \\(360\\)° − \\(90\\)° − \\(90\\)° = \\(180\\)°.",
        "misconceptionId": "G6-ANGLETYPE:r6-C"
      },
      {
        "text": "\\(x = 130\\)°, \\(y = 140\\)°",
        "correct": false,
        "feedback": "Chose \\(x = 130\\)°, \\(y = 140\\)°. Took away only one right angle: \\(360\\)° − \\(90\\)° = \\(270\\)° and \\(130\\)° + \\(140\\)° = \\(270\\)°, but ∠B and ∠C are both \\(90\\)°, so \\(x + y = 180\\)°.",
        "misconceptionId": "G6-RIGHTASSUME:r6-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for testing a rule about a quadrilateral with two right angles.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-RIGHTASSUME:r6-A",
        "description": "Chose \\(x = 80\\)°, \\(y = 70\\)°",
        "rootCause": "Right Angle Taken Where None Is Given (Angle Total) — Picked a pair that obeys the claim, with both angles acute, but a case that obeys a claim cannot break it, and \\(80\\)° + \\(70\\)° = \\(150\\)° does not fill the \\(180\\)° the two right angles leave.",
        "remediation": "Use a right angle only when the figure marks it or the words say perpendicular. A straight line is 180°, two right angles, not one."
      },
      {
        "misconceptionId": "G6-ANGLETYPE:r6-C",
        "description": "Chose \\(x = 120\\)°, \\(y = 80\\)°",
        "rootCause": "Angle Type Misjudged (Acute, Obtuse, Reflex) — Made \\(x\\) obtuse to break the claim without checking the total: \\(120\\)° + \\(80\\)° = \\(200\\)°, but \\(x + y\\) must be \\(360\\)° − \\(90\\)° − \\(90\\)° = \\(180\\)°.",
        "remediation": "Acute is under 90°, right is 90°, obtuse is between 90° and 180°, straight is 180°, reflex is between 180° and 360°, complete is 360°."
      },
      {
        "misconceptionId": "G6-RIGHTASSUME:r6-D",
        "description": "Chose \\(x = 130\\)°, \\(y = 140\\)°",
        "rootCause": "Right Angle Taken Where None Is Given (Angle Total) — Took away only one right angle: \\(360\\)° − \\(90\\)° = \\(270\\)° and \\(130\\)° + \\(140\\)° = \\(270\\)°, but ∠B and ∠C are both \\(90\\)°, so \\(x + y = 180\\)°.",
        "remediation": "Use a right angle only when the figure marks it or the words say perpendicular. A straight line is 180°, two right angles, not one."
      }
    ]
  },
  {
    "itemId": "r7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Points, lines and the language of angles",
    "question": "O halves rope PQ = \\(12\\) cm, and C halves OQ. How long is PC?",
    "options": [
      {
        "text": "PC = \\(6\\) cm",
        "correct": false,
        "feedback": "Chose PC = \\(6\\) cm. Halved the rope once, PO = \\(12 ÷ 2 = 6\\), and stopped at O, leaving out the stretch OC from O on to C.",
        "misconceptionId": "G6-BISECT:r7-A"
      },
      {
        "text": "PC = \\(8\\) cm",
        "correct": false,
        "feedback": "Chose PC = \\(8\\) cm. Took O and C as cutting the rope into three equal pieces, \\(12 ÷ 3 = 4\\), and counted two pieces, \\(2 × 4 = 8\\); but O cuts the rope in half.",
        "misconceptionId": "G6-CONSTRUCT:r7-B"
      },
      {
        "text": "PC = \\(9\\) cm",
        "correct": true,
        "feedback": "Correct. PO = OQ = \\(12 ÷ 2 = 6\\) cm and CQ = \\(6 ÷ 2 = 3\\) cm, so PC = \\(12 − 3 = 9\\) cm."
      },
      {
        "text": "PC = \\(3\\) cm",
        "correct": false,
        "feedback": "Chose PC = \\(3\\) cm. Halved PO instead of OQ, putting C on the wrong half: PC = \\(6 ÷ 2 = 3\\); C halves OQ, so it lies beyond O from P.",
        "misconceptionId": "G6-BISECT:r7-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for halving a segment twice and then subtracting a part from the whole.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-BISECT:r7-A",
        "description": "Chose PC = \\(6\\) cm",
        "rootCause": "Bisected Angle Halved or Doubled Wrongly (Angle Bisector) — Halved the rope once, PO = \\(12 ÷ 2 = 6\\), and stopped at O, leaving out the stretch OC from O on to C.",
        "remediation": "A bisector splits an angle into two equal halves: half = whole ÷ 2, and whole = half × 2. Check which one the question gives and which it asks for."
      },
      {
        "misconceptionId": "G6-CONSTRUCT:r7-B",
        "description": "Chose PC = \\(8\\) cm",
        "rootCause": "Construction Step Misused (Compass Arcs on an Angle) — Took O and C as cutting the rope into three equal pieces, \\(12 ÷ 3 = 4\\), and counted two pieces, \\(2 × 4 = 8\\); but O cuts the rope in half.",
        "remediation": "The compass point stays on the centre and the setting is the distance to the pencil. Equal arcs from both ends of a segment give 60°; wider equal arcs from two marks give a perpendicular or a bisector."
      },
      {
        "misconceptionId": "G6-BISECT:r7-D",
        "description": "Chose PC = \\(3\\) cm",
        "rootCause": "Bisected Angle Halved or Doubled Wrongly (Angle Bisector) — Halved PO instead of OQ, putting C on the wrong half: PC = \\(6 ÷ 2 = 3\\); C halves OQ, so it lies beyond O from P.",
        "remediation": "A bisector splits an angle into two equal halves: half = whole ÷ 2, and whole = half × 2. Check which one the question gives and which it asks for."
      }
    ]
  },
  {
    "itemId": "r8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Intersecting, perpendicular and parallel lines",
    "question": "In the figure, a learner claims ∠AOQ = ∠QOB = \\(140\\)°. Which reply is right?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 271.478 259.603\" width=\"271.478\" height=\"259.603\" role=\"img\" aria-label=\"2 straight lines through the point O, so 4 rays in all, named OP, OA, OQ, OB; marked: 40° between the first and second rays. The figure is not drawn to scale.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>2 straight lines through the point O, so 4 rays in all, named OP, OA, OQ, OB; marked: 40° between the first and second rays. The figure is not drawn to scale.</title>\n<line class=\"ray\" x1=\"135.739\" y1=\"129.802\" x2=\"211.478\" y2=\"102.235\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"135.739\" y1=\"129.802\" x2=\"176.039\" y2=\"60\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"135.739\" y1=\"129.802\" x2=\"60\" y2=\"157.368\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"135.739\" y1=\"129.802\" x2=\"95.439\" y2=\"199.603\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<text class=\"point-name\" x=\"223.694\" y=\"97.789\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"17\" font-weight=\"bold\" fill=\"#1f2937\">P</text>\n<text class=\"point-name\" x=\"182.539\" y=\"48.742\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"17\" font-weight=\"bold\" fill=\"#1f2937\">A</text>\n<text class=\"point-name\" x=\"47.784\" y=\"161.815\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"17\" font-weight=\"bold\" fill=\"#1f2937\">Q</text>\n<text class=\"point-name\" x=\"88.939\" y=\"210.862\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"17\" font-weight=\"bold\" fill=\"#1f2937\">B</text>\n<text class=\"point-name\" x=\"142.758\" y=\"138.167\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"17\" font-weight=\"bold\" fill=\"#1f2937\">O</text>\n<path class=\"angle-arc\" d=\"M 161.393 120.464 A 27.3 27.3 0 0 0 149.389 106.159\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2\"/>\n<text class=\"angle-label\" x=\"172.293\" y=\"99.13\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">40°</text>\n</svg></div>",
    "options": [
      {
        "text": "Both are right, as ∠AOQ and ∠QOB share the arm OQ",
        "correct": false,
        "feedback": "Chose Both are right, as ∠AOQ and ∠QOB share the arm OQ. Took two angles that share an arm as equal, but ∠AOQ and ∠QOB lie side by side on the straight line AB, so they add to \\(180\\)°: \\(140\\)° + \\(40\\)° = \\(180\\)°.",
        "misconceptionId": "G6-ANGLENAME:r8-A"
      },
      {
        "text": "Only ∠AOQ is wrong: it should be \\(40\\)°, not \\(140\\)°",
        "correct": false,
        "feedback": "Chose Only ∠AOQ is wrong: it should be \\(40\\)°, not \\(140\\)°. Took ∠AOQ as the angle opposite ∠POA because both names hold the letters A and O, but the opposite angle lies between the other two arms, OQ and OB; ∠AOQ shares the arm OA and is \\(180\\)° − \\(40\\)° = \\(140\\)°.",
        "misconceptionId": "G6-ANGLENAME:r8-B"
      },
      {
        "text": "Both are wrong: each should be \\(40\\)°, not \\(140\\)°",
        "correct": false,
        "feedback": "Chose Both are wrong: each should be \\(40\\)°, not \\(140\\)°. Took all four angles at the crossing as equal to the marked \\(40\\)°, but only the opposite angle equals it; each neighbour makes \\(180\\)° with it, so \\(180\\)° − \\(40\\)° = \\(140\\)°.",
        "misconceptionId": "G6-OPPOSITE:r8-C"
      },
      {
        "text": "Only ∠QOB is wrong: it should be \\(40\\)°, not \\(140\\)°",
        "correct": true,
        "feedback": "Correct. ∠AOQ is on the straight line PQ with ∠POA, so ∠AOQ = \\(180\\)° − \\(40\\)° = \\(140\\)°, as claimed. ∠QOB is opposite ∠POA, so ∠QOB = \\(40\\)°, not \\(140\\)°."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for checking a learner's angles where two lines cross.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-ANGLENAME:r8-A",
        "description": "Chose Both are right, as ∠AOQ and ∠QOB share the arm OQ",
        "rootCause": "Angle Named With the Wrong Vertex (Middle Letter) — Took two angles that share an arm as equal, but ∠AOQ and ∠QOB lie side by side on the straight line AB, so they add to \\(180\\)°: \\(140\\)° + \\(40\\)° = \\(180\\)°.",
        "remediation": "In ∠ABC the middle letter B is the vertex and BA, BC are the arms. The two arm letters may be swapped, but the vertex always stays in the middle."
      },
      {
        "misconceptionId": "G6-ANGLENAME:r8-B",
        "description": "Chose Only ∠AOQ is wrong: it should be \\(40\\)°, not \\(140\\)°",
        "rootCause": "Angle Named With the Wrong Vertex (Middle Letter) — Took ∠AOQ as the angle opposite ∠POA because both names hold the letters A and O, but the opposite angle lies between the other two arms, OQ and OB; ∠AOQ shares the arm OA and is \\(180\\)° − \\(40\\)° = \\(140\\)°.",
        "remediation": "In ∠ABC the middle letter B is the vertex and BA, BC are the arms. The two arm letters may be swapped, but the vertex always stays in the middle."
      },
      {
        "misconceptionId": "G6-OPPOSITE:r8-C",
        "description": "Chose Both are wrong: each should be \\(40\\)°, not \\(140\\)°",
        "rootCause": "Opposite and Neighbouring Angles Confused (Crossing Lines) — Took all four angles at the crossing as equal to the marked \\(40\\)°, but only the opposite angle equals it; each neighbour makes \\(180\\)° with it, so \\(180\\)° − \\(40\\)° = \\(140\\)°.",
        "remediation": "Where two lines cross, opposite angles are equal and neighbouring angles (sharing an arm on a straight line) add to 180°."
      }
    ]
  },
  {
    "itemId": "r9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Measuring and classifying angles",
    "question": "Line POQ: ∠POA and obtuse ∠AOQ read \\(50\\)° and \\(130\\)°. OB bisects ∠POA: find ∠BOQ.",
    "options": [
      {
        "text": "\\(155\\)°",
        "correct": true,
        "feedback": "Correct. Obtuse ∠AOQ takes the \\(130\\)° reading, so ∠POA = \\(50\\)°, and \\(50\\)° + \\(130\\)° = \\(180\\)° fits the line POQ. OB bisects ∠POA, so ∠BOA = \\(50\\)° ÷ \\(2 = 25\\)°, and ∠BOQ = \\(25\\)° + \\(130\\)° = \\(155\\)°."
      },
      {
        "text": "\\(105\\)°",
        "correct": false,
        "feedback": "Chose \\(105\\)°. Put OB inside ∠AOQ and took the half away: \\(130\\)° − \\(25\\)° = \\(105\\)°. OB halves ∠POA, which lies on the P side of OA, across from Q on the line POQ, so the half is added on.",
        "misconceptionId": "G6-BISECT:r9-B"
      },
      {
        "text": "\\(115\\)°",
        "correct": false,
        "feedback": "Chose \\(115\\)°. Gave the obtuse \\(130\\)° reading to ∠POA: then \\(130\\)° ÷ \\(2 = 65\\)° and \\(180\\)° − \\(65\\)° = \\(115\\)°. ∠AOQ is the obtuse one, so ∠POA is \\(50\\)°.",
        "misconceptionId": "G6-ANGLETYPE:r9-C"
      },
      {
        "text": "\\(65\\)°",
        "correct": false,
        "feedback": "Chose \\(65\\)°. Bisected obtuse ∠AOQ instead of ∠POA: \\(130\\)° ÷ \\(2 = 65\\)°. OB halves ∠POA, the \\(50\\)° angle, so OB is not inside ∠AOQ.",
        "misconceptionId": "G6-BISECT:r9-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for choosing a protractor reading by its angle type, then a bisector and a straight line.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-BISECT:r9-B",
        "description": "Chose \\(105\\)°",
        "rootCause": "Bisected Angle Halved or Doubled Wrongly (Angle Bisector) — Put OB inside ∠AOQ and took the half away: \\(130\\)° − \\(25\\)° = \\(105\\)°.",
        "remediation": "OB halves ∠POA, which lies on the P side of OA, across from Q on the line POQ, so the half is added on."
      },
      {
        "misconceptionId": "G6-ANGLETYPE:r9-C",
        "description": "Chose \\(115\\)°",
        "rootCause": "Angle Type Misjudged (Acute, Obtuse, Reflex) — Gave the obtuse \\(130\\)° reading to ∠POA: then \\(130\\)° ÷ \\(2 = 65\\)° and \\(180\\)° − \\(65\\)° = \\(115\\)°. ∠AOQ is the obtuse one, so ∠POA is \\(50\\)°.",
        "remediation": "Acute is under 90°, right is 90°, obtuse is between 90° and 180°, straight is 180°, reflex is between 180° and 360°, complete is 360°."
      },
      {
        "misconceptionId": "G6-BISECT:r9-D",
        "description": "Chose \\(65\\)°",
        "rootCause": "Bisected Angle Halved or Doubled Wrongly (Angle Bisector) — Bisected obtuse ∠AOQ instead of ∠POA: \\(130\\)° ÷ \\(2 = 65\\)°.",
        "remediation": "OB halves ∠POA, the \\(50\\)° angle, so OB is not inside ∠AOQ."
      }
    ]
  },
  {
    "itemId": "r10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Constructions and drawing",
    "question": "Ravi makes \\(120\\)° at O. The arc from Q keeps the setting OP, but his arc from P was narrower. Is ∠POC \\(120\\)°, and why?",
    "options": [
      {
        "text": "Yes: OQ and OC both equal OP, so every angle at O is \\(60\\)°",
        "correct": false,
        "feedback": "Chose Yes: OQ and OC both equal OP, so every angle at O is \\(60\\)°. Looked only at the distances from O, but a \\(60\\)° angle at O also needs the third side, PQ or QC, to equal them.",
        "misconceptionId": "G6-INCOMPLETE:r10-A"
      },
      {
        "text": "Yes: the arcs from O and P still cross, so ∠POQ = \\(60\\)°",
        "correct": false,
        "feedback": "Chose Yes: the arcs from O and P still cross, so ∠POQ = \\(60\\)°. Took crossing arcs as enough, but crossing needs only a setting over half of OP; ∠POQ = \\(60\\)° needs PQ = OP exactly.",
        "misconceptionId": "G6-CONSTRUCT:r10-B"
      },
      {
        "text": "No: PQ is shorter than OP, so triangle OPQ has unequal sides",
        "correct": true,
        "feedback": "Correct. The arc from Q keeps OP, so OQ = OC = QC and ∠QOC = \\(60\\)°. But PQ is the narrower setting, shorter than OP = OQ, so triangle OPQ does not have three equal sides and ∠POQ is less than \\(60\\)°. So ∠POC is less than \\(60\\)° + \\(60\\)° = \\(120\\)°."
      },
      {
        "text": "No: the arc from Q must be narrower too, so ∠QOC is not \\(60\\)°",
        "correct": false,
        "feedback": "Chose No: the arc from Q must be narrower too, so ∠QOC is not \\(60\\)°. Matched each arc to the arc before it, but the arc from Q keeps OP, so OQ = OC = QC and ∠QOC = \\(60\\)° is right; the fault is the arc from P.",
        "misconceptionId": "G6-CONSTRUCT:r10-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for checking that every arc of a \\(120\\)° construction keeps one setting.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-INCOMPLETE:r10-A",
        "description": "Chose Yes: OQ and OC both equal OP, so every angle at O is \\(60\\)°",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Looked only at the distances from O, but a \\(60\\)° angle at O also needs the third side, PQ or QC, to equal them.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G6-CONSTRUCT:r10-B",
        "description": "Chose Yes: the arcs from O and P still cross, so ∠POQ = \\(60\\)°",
        "rootCause": "Construction Step Misused (Compass Arcs on an Angle) — Took crossing arcs as enough, but crossing needs only a setting over half of OP; ∠POQ = \\(60\\)° needs PQ = OP exactly.",
        "remediation": "The compass point stays on the centre and the setting is the distance to the pencil. Equal arcs from both ends of a segment give 60°; wider equal arcs from two marks give a perpendicular or a bisector."
      },
      {
        "misconceptionId": "G6-CONSTRUCT:r10-D",
        "description": "Chose No: the arc from Q must be narrower too, so ∠QOC is not \\(60\\)°",
        "rootCause": "Construction Step Misused (Compass Arcs on an Angle) — Matched each arc to the arc before it, but the arc from Q keeps OP, so OQ = OC = QC and ∠QOC = \\(60\\)° is right; the fault is the arc from P.",
        "remediation": "The compass point stays on the centre and the setting is the distance to the pencil. Equal arcs from both ends of a segment give 60°; wider equal arcs from two marks give a perpendicular or a bisector."
      }
    ]
  },
  {
    "itemId": "r11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Angles at a point, on a line, in a triangle and in a quadrilateral",
    "question": "In the figure, three angles meet at O. Find the size of ∠BOC.<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 254.932 279.242\" width=\"254.932\" height=\"279.242\" role=\"img\" aria-label=\"3 rays from the point O, drawn in order round it and named OA, OB, OC; marked: y between the first and second rays; 2y between the second and third rays; 102° between the last ray and the first. The figure is not drawn to scale.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>3 rays from the point O, drawn in order round it and named OA, OB, OC; marked: y between the first and second rays; 2y between the second and third rays; 102° between the last ray and the first. The figure is not drawn to scale.</title>\n<line class=\"ray\" x1=\"114.332\" y1=\"140.404\" x2=\"194.932\" y2=\"140.404\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"114.332\" y1=\"140.404\" x2=\"119.955\" y2=\"60\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"114.332\" y1=\"140.404\" x2=\"97.575\" y2=\"219.242\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<text class=\"point-name\" x=\"207.932\" y=\"140.404\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"17\" font-weight=\"bold\" fill=\"#1f2937\">A</text>\n<text class=\"point-name\" x=\"120.862\" y=\"47.032\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"17\" font-weight=\"bold\" fill=\"#1f2937\">B</text>\n<text class=\"point-name\" x=\"94.872\" y=\"231.958\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"17\" font-weight=\"bold\" fill=\"#1f2937\">C</text>\n<text class=\"point-name\" x=\"103.519\" y=\"138.884\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"17\" font-weight=\"bold\" fill=\"#1f2937\">O</text>\n<path class=\"angle-arc\" d=\"M 141.632 140.404 A 27.3 27.3 0 0 0 116.237 113.17\" fill=\"none\" stroke=\"#051230\" stroke-width=\"2.4\" stroke-dasharray=\"7 4\"/>\n<text class=\"angle-label\" x=\"145.21\" y=\"111.61\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">y</text>\n<path class=\"angle-arc\" d=\"M 116.237 113.17 A 27.3 27.3 0 0 0 108.656 167.107\" fill=\"none\" stroke=\"#051230\" stroke-width=\"2.4\" stroke-dasharray=\"7 4\"/>\n<text class=\"angle-label\" x=\"69.9\" y=\"134.159\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">2y</text>\n<path class=\"angle-arc\" d=\"M 108.656 167.107 A 27.3 27.3 0 0 0 141.632 140.404\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2\"/>\n<text class=\"angle-label\" x=\"145.38\" y=\"178.745\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">102°</text>\n</svg></div>",
    "options": [
      {
        "text": "∠BOC = \\(52\\)°",
        "correct": false,
        "feedback": "Chose ∠BOC = \\(52\\)°. Used \\(180\\)° instead of \\(360\\)° for the angles around O: \\(3y = 180\\)° − \\(102\\)° = \\(78\\)°, \\(y = 78\\)° ÷ \\(3 = 26\\)° and \\(2y = 2 × 26\\)° = \\(52\\)°.",
        "misconceptionId": "G6-ANGLESUM:r11-A"
      },
      {
        "text": "∠BOC = \\(172\\)°",
        "correct": true,
        "feedback": "Correct. \\(y + 2y = 3y\\), so \\(3y = 360\\)° − \\(102\\)° = \\(258\\)°, \\(y = 258\\)° ÷ \\(3 = 86\\)° and ∠BOC = \\(2y = 2 × 86\\)° = \\(172\\)°."
      },
      {
        "text": "∠BOC = \\(129\\)°",
        "correct": false,
        "feedback": "Chose ∠BOC = \\(129\\)°. Shared \\(258\\)° between two equal parts instead of three: \\(360\\)° − \\(102\\)° = \\(258\\)° and \\(258\\)° ÷ \\(2 = 129\\)°, though \\(y + 2y\\) is three lots of \\(y\\).",
        "misconceptionId": "G6-BISECT:r11-C"
      },
      {
        "text": "∠BOC = \\(188\\)°",
        "correct": false,
        "feedback": "Chose ∠BOC = \\(188\\)°. Gave the reflex angle between OB and OC: \\(y = 86\\)°, \\(2y = 172\\)° and \\(360\\)° − \\(172\\)° = \\(188\\)°, but the marked ∠BOC is \\(2y\\), not the angle round the other side.",
        "misconceptionId": "G6-ANGLETYPE:r11-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding an unknown in two angles and then the larger one.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-ANGLESUM:r11-A",
        "description": "Chose ∠BOC = \\(52\\)°",
        "rootCause": "Angle Total Used Wrongly (Line, Point, Triangle, Quadrilateral) — Used \\(180\\)° instead of \\(360\\)° for the angles around O: \\(3y = 180\\)° − \\(102\\)° = \\(78\\)°, \\(y = 78\\)° ÷ \\(3 = 26\\)° and \\(2y = 2 × 26\\)° = \\(52\\)°.",
        "remediation": "Angles on a straight line add to 180°, round a point to 360°, in a triangle to 180° and in a quadrilateral to 360°. Take every given angle off the right total."
      },
      {
        "misconceptionId": "G6-BISECT:r11-C",
        "description": "Chose ∠BOC = \\(129\\)°",
        "rootCause": "Bisected Angle Halved or Doubled Wrongly (Angle Bisector) — Shared \\(258\\)° between two equal parts instead of three: \\(360\\)° − \\(102\\)° = \\(258\\)° and \\(258\\)° ÷ \\(2 = 129\\)°, though \\(y + 2y\\) is three lots of \\(y\\).",
        "remediation": "A bisector splits an angle into two equal halves: half = whole ÷ 2, and whole = half × 2. Check which one the question gives and which it asks for."
      },
      {
        "misconceptionId": "G6-ANGLETYPE:r11-D",
        "description": "Chose ∠BOC = \\(188\\)°",
        "rootCause": "Angle Type Misjudged (Acute, Obtuse, Reflex) — Gave the reflex angle between OB and OC: \\(y = 86\\)°, \\(2y = 172\\)° and \\(360\\)° − \\(172\\)° = \\(188\\)°, but the marked ∠BOC is \\(2y\\), not the angle round the other side.",
        "remediation": "Acute is under 90°, right is 90°, obtuse is between 90° and 180°, straight is 180°, reflex is between 180° and 360°, complete is 360°."
      }
    ]
  },
  {
    "itemId": "r12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "In the figure, \\(a + b + c = 252\\)°. How large is a?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 281.2 259.603\" width=\"281.2\" height=\"259.603\" role=\"img\" aria-label=\"2 straight lines through the point O, so 4 rays in all, named OA, OC, OB, OD; marked: a between the first and second rays; b between the second and third rays; c between the third and fourth rays. The figure is not drawn to scale.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>2 straight lines through the point O, so 4 rays in all, named OA, OC, OB, OD; marked: a between the first and second rays; b between the second and third rays; c between the third and fourth rays. The figure is not drawn to scale.</title>\n<line class=\"ray\" x1=\"140.6\" y1=\"129.802\" x2=\"221.2\" y2=\"129.802\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"140.6\" y1=\"129.802\" x2=\"180.9\" y2=\"60\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"140.6\" y1=\"129.802\" x2=\"60\" y2=\"129.802\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"140.6\" y1=\"129.802\" x2=\"100.3\" y2=\"199.603\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<text class=\"point-name\" x=\"234.2\" y=\"129.802\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"17\" font-weight=\"bold\" fill=\"#1f2937\">A</text>\n<text class=\"point-name\" x=\"187.4\" y=\"48.742\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"17\" font-weight=\"bold\" fill=\"#1f2937\">C</text>\n<text class=\"point-name\" x=\"47\" y=\"129.802\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"17\" font-weight=\"bold\" fill=\"#1f2937\">B</text>\n<text class=\"point-name\" x=\"93.8\" y=\"210.862\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"17\" font-weight=\"bold\" fill=\"#1f2937\">D</text>\n<text class=\"point-name\" x=\"146.06\" y=\"139.259\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"17\" font-weight=\"bold\" fill=\"#1f2937\">O</text>\n<path class=\"angle-arc\" d=\"M 167.9 129.802 A 27.3 27.3 0 0 0 154.25 106.159\" fill=\"none\" stroke=\"#051230\" stroke-width=\"2.4\" stroke-dasharray=\"7 4\"/>\n<text class=\"angle-label\" x=\"176.961\" y=\"108.808\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">a</text>\n<path class=\"angle-arc\" d=\"M 154.25 106.159 A 27.3 27.3 0 0 0 113.3 129.802\" fill=\"none\" stroke=\"#051230\" stroke-width=\"2.4\" stroke-dasharray=\"7 4\"/>\n<text class=\"angle-label\" x=\"119.643\" y=\"93.504\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">b</text>\n<path class=\"angle-arc\" d=\"M 113.3 129.802 A 27.3 27.3 0 0 0 126.95 153.444\" fill=\"none\" stroke=\"#051230\" stroke-width=\"2.4\" stroke-dasharray=\"7 4\"/>\n<text class=\"angle-label\" x=\"104.239\" y=\"150.795\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">c</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(a = 108\\)°",
        "correct": false,
        "feedback": "Chose \\(a = 108\\)°. Stopped at the unmarked angle ∠AOD: \\(360\\)° − \\(252\\)° = \\(108\\)°, but a sits beside ∠AOD on the straight line CD, so \\(a = 180\\)° − \\(108\\)° = \\(72\\)°.",
        "misconceptionId": "G6-ANGLESUM:r12-A"
      },
      {
        "text": "\\(a = 54\\)°",
        "correct": false,
        "feedback": "Chose \\(a = 54\\)°. Halved ∠AOD, as if a and c were its two halves: \\(108\\)° ÷ \\(2 = 54\\)°, but a is not part of ∠AOD; it lies beside it on the straight line CD, so \\(a = 180\\)° − \\(108\\)° = \\(72\\)°.",
        "misconceptionId": "G6-BISECT:r12-B"
      },
      {
        "text": "\\(a = 126\\)°",
        "correct": false,
        "feedback": "Chose \\(a = 126\\)°. Dropped b from the sum, as if the equal pair a and c made all \\(252\\)°: \\(252\\)° ÷ \\(2 = 126\\)°, but b is part of the \\(252\\)° too.",
        "misconceptionId": "G6-PAIRS:r12-C"
      },
      {
        "text": "\\(a = 72\\)°",
        "correct": true,
        "feedback": "Correct. The four angles around O make \\(360\\)°, so the unmarked ∠AOD = \\(360\\)° − \\(252\\)° = \\(108\\)°. a and ∠AOD lie on the straight line CD, so \\(a = 180\\)° − \\(108\\)° = \\(72\\)°."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for working back from three angles at a crossing to one angle.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-ANGLESUM:r12-A",
        "description": "Chose \\(a = 108\\)°",
        "rootCause": "Angle Total Used Wrongly (Line, Point, Triangle, Quadrilateral) — Stopped at the unmarked angle ∠AOD: \\(360\\)° − \\(252\\)° = \\(108\\)°, but a sits beside ∠AOD on the straight line CD, so \\(a = 180\\)° − \\(108\\)° = \\(72\\)°.",
        "remediation": "Angles on a straight line add to 180°, round a point to 360°, in a triangle to 180° and in a quadrilateral to 360°. Take every given angle off the right total."
      },
      {
        "misconceptionId": "G6-BISECT:r12-B",
        "description": "Chose \\(a = 54\\)°",
        "rootCause": "Bisected Angle Halved or Doubled Wrongly (Angle Bisector) — Halved ∠AOD, as if a and c were its two halves: \\(108\\)° ÷ \\(2 = 54\\)°, but a is not part of ∠AOD; it lies beside it on the straight line CD, so \\(a = 180\\)° − \\(108\\)° = \\(72\\)°.",
        "remediation": "A bisector splits an angle into two equal halves: half = whole ÷ 2, and whole = half × 2. Check which one the question gives and which it asks for."
      },
      {
        "misconceptionId": "G6-PAIRS:r12-C",
        "description": "Chose \\(a = 126\\)°",
        "rootCause": "Adding in a Good Order Not Used (Method Choice) — Dropped b from the sum, as if the equal pair a and c made all \\(252\\)°: \\(252\\)° ÷ \\(2 = 126\\)°, but b is part of the \\(252\\)° too.",
        "remediation": "Look for numbers that make 10 or 100 together and add those first; pick the method that suits the numbers."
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
  title: "Lines and Angles — Synthesis",
  subtitle: "Grade 6 · Level 3 · Synthesis",
  description: "Points, lines and the language of angles, measuring and classifying angles, angles at a point, on a line, in a triangle and in a quadrilateral, intersecting, perpendicular and parallel lines, constructions, and synthesis — warm-up, diagnostic, and spaced recheck for synthesis.",
  clusterNames: CLUSTER_NAMES,
  gateReviewHTML: "<p><strong>Warm-up done.</strong> This level joins ideas together: working back to a missing number, finding the first wrong step in a worked solution, and deciding whether a statement is true. Many questions join two ideas, so write your working before you choose. It is untimed. You do not need a calculator, and you may not use one.</p><p>You will meet all six topics, mixed together. Take your time.</p>",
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
