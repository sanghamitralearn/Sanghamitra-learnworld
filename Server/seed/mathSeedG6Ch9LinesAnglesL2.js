// Lines and Angles — Grade 6, Level 2 (Advanced Core).
// Warm-up, diagnostic and spaced recheck items, converted from
// ch09-lines-angles-level-2.json (v4 text bank) by seed/tools/convertG6Json.js.
// Run with: node seed/mathSeedG6Ch9LinesAnglesL2.js
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const MathChapter = require('../model/MathChapter');
const MathQuestion = require('../model/MathQuestion');

const GRADE = "grade-6";
const GRADE_LABEL = "Grade 6";
const CHAPTER_SLUG = "ch-9-lines-angles";
const CHAPTER_NAME = "Lines and Angles";
const LEVEL = 2;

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
    "question": "How many end points does a ray have?",
    "options": [
      {
        "text": "Two end points",
        "correct": false,
        "feedback": "Chose Two end points. Treated the ray as a segment, which stops at both ends; a ray goes on forever one way.",
        "misconceptionId": "G6-RAYLINE:w1-A"
      },
      {
        "text": "No end points",
        "correct": false,
        "feedback": "Chose No end points. Treated the ray as a line, which goes on forever both ways; a ray starts at a point.",
        "misconceptionId": "G6-RAYLINE:w1-B"
      },
      {
        "text": "One end point",
        "correct": true,
        "feedback": "Correct. A ray starts at one point and goes on forever, so it has one end point."
      },
      {
        "text": "Many end points",
        "correct": false,
        "feedback": "Chose Many end points. Counted every point along the ray as an end point, though only its start stops it.",
        "misconceptionId": "G6-RAYLINE:w1-D"
      }
    ],
    "retryHint": "Think about where a ray starts and whether it stops anywhere.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-RAYLINE:w1-A",
        "description": "Chose Two end points",
        "rootCause": "Ray, Line and Segment Confused (End Points of a Shape) — Treated the ray as a segment, which stops at both ends; a ray goes on forever one way.",
        "remediation": "A segment stops at both end points, a ray starts at one point and goes on forever one way, a line goes on forever both ways. A closed curve has no ends."
      },
      {
        "misconceptionId": "G6-RAYLINE:w1-B",
        "description": "Chose No end points",
        "rootCause": "Ray, Line and Segment Confused (End Points of a Shape) — Treated the ray as a line, which goes on forever both ways; a ray starts at a point.",
        "remediation": "A segment stops at both end points, a ray starts at one point and goes on forever one way, a line goes on forever both ways. A closed curve has no ends."
      },
      {
        "misconceptionId": "G6-RAYLINE:w1-D",
        "description": "Chose Many end points",
        "rootCause": "Ray, Line and Segment Confused (End Points of a Shape) — Counted every point along the ray as an end point, though only its start stops it.",
        "remediation": "A segment stops at both end points, a ray starts at one point and goes on forever one way, a line goes on forever both ways. A closed curve has no ends."
      }
    ]
  },
  {
    "itemId": "w2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Intersecting, perpendicular and parallel lines",
    "question": "Two lines cross. \\(a = 64\\)°. Find b, the angle opposite a.",
    "options": [
      {
        "text": "\\(64\\)°",
        "correct": true,
        "feedback": "Correct. Opposite angles are equal, so the angle opposite \\(64\\)° is \\(64\\)°."
      },
      {
        "text": "\\(26\\)°",
        "correct": false,
        "feedback": "Chose \\(26\\)°. Subtracted from a right angle: \\(90\\)° − \\(64\\)° = \\(26\\)°, though crossing lines need not be perpendicular.",
        "misconceptionId": "G6-RIGHTASSUME:w2-B"
      },
      {
        "text": "\\(296\\)°",
        "correct": false,
        "feedback": "Chose \\(296\\)°. Subtracted from a complete turn: \\(360\\)° − \\(64\\)° = \\(296\\)°, which is not an angle between two arms.",
        "misconceptionId": "G6-ANGLENAME:w2-C"
      },
      {
        "text": "\\(116\\)°",
        "correct": false,
        "feedback": "Chose \\(116\\)°. Subtracted from a straight line: \\(180\\)° − \\(64\\)° = \\(116\\)°, which is the angle next to it, not the opposite one.",
        "misconceptionId": "G6-OPPOSITE:w2-D"
      }
    ],
    "retryHint": "Two crossing lines make four angles; find the one that sits across from the \\(64\\)° angle.",
    "backward": "New in this chapter; no Stage 6 source covers opposite angles.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-RIGHTASSUME:w2-B",
        "description": "Chose \\(26\\)°",
        "rootCause": "Right Angle Taken Where None Is Given (Angle Total) — Subtracted from a right angle: \\(90\\)° − \\(64\\)° = \\(26\\)°, though crossing lines need not be perpendicular.",
        "remediation": "Use a right angle only when the figure marks it or the words say perpendicular. A straight line is 180°, two right angles, not one."
      },
      {
        "misconceptionId": "G6-ANGLENAME:w2-C",
        "description": "Chose \\(296\\)°",
        "rootCause": "Angle Named With the Wrong Vertex (Middle Letter) — Subtracted from a complete turn: \\(360\\)° − \\(64\\)° = \\(296\\)°, which is not an angle between two arms.",
        "remediation": "In ∠ABC the middle letter B is the vertex and BA, BC are the arms. The two arm letters may be swapped, but the vertex always stays in the middle."
      },
      {
        "misconceptionId": "G6-OPPOSITE:w2-D",
        "description": "Chose \\(116\\)°",
        "rootCause": "Opposite and Neighbouring Angles Confused (Crossing Lines) — Subtracted from a straight line: \\(180\\)° − \\(64\\)° = \\(116\\)°, which is the angle next to it, not the opposite one.",
        "remediation": "Where two lines cross, opposite angles are equal and neighbouring angles (sharing an arm on a straight line) add to 180°."
      }
    ]
  },
  {
    "itemId": "w3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Measuring and classifying angles",
    "question": "A door opens to \\(150\\)°. What kind of angle is that?",
    "options": [
      {
        "text": "acute",
        "correct": false,
        "feedback": "Chose acute. Took \\(150\\)° for an angle under a right angle, but \\(150\\)° is bigger: \\(150\\)° − \\(90\\)° = \\(60\\)° more than \\(90\\)°.",
        "misconceptionId": "G6-RIGHTASSUME:w3-A"
      },
      {
        "text": "right",
        "correct": false,
        "feedback": "Chose right. Matched \\(150\\)° to a right angle, but a right angle is exactly \\(90\\)°, and \\(150\\)° is a bigger angle.",
        "misconceptionId": "G6-RIGHTASSUME:w3-B"
      },
      {
        "text": "reflex",
        "correct": false,
        "feedback": "Chose reflex. Took \\(150\\)° for an angle past a half turn, but reflex needs more than \\(180\\)°, and \\(180\\)° − \\(150\\)° = \\(30\\)° is still to go.",
        "misconceptionId": "G6-BISECT:w3-C"
      },
      {
        "text": "obtuse",
        "correct": true,
        "feedback": "Correct. \\(150\\)° is more than \\(90\\)° and less than \\(180\\)°, so it is obtuse."
      }
    ],
    "retryHint": "Compare the angle with \\(90\\)° and with \\(180\\)° and see where it fits.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-RIGHTASSUME:w3-A",
        "description": "Chose acute",
        "rootCause": "Right Angle Taken Where None Is Given (Angle Total) — Took \\(150\\)° for an angle under a right angle, but \\(150\\)° is bigger: \\(150\\)° − \\(90\\)° = \\(60\\)° more than \\(90\\)°.",
        "remediation": "Use a right angle only when the figure marks it or the words say perpendicular. A straight line is 180°, two right angles, not one."
      },
      {
        "misconceptionId": "G6-RIGHTASSUME:w3-B",
        "description": "Chose right",
        "rootCause": "Right Angle Taken Where None Is Given (Angle Total) — Matched \\(150\\)° to a right angle, but a right angle is exactly \\(90\\)°, and \\(150\\)° is a bigger angle.",
        "remediation": "Use a right angle only when the figure marks it or the words say perpendicular. A straight line is 180°, two right angles, not one."
      },
      {
        "misconceptionId": "G6-BISECT:w3-C",
        "description": "Chose reflex",
        "rootCause": "Bisected Angle Halved or Doubled Wrongly (Angle Bisector) — Took \\(150\\)° for an angle past a half turn, but reflex needs more than \\(180\\)°, and \\(180\\)° − \\(150\\)° = \\(30\\)° is still to go.",
        "remediation": "A bisector splits an angle into two equal halves: half = whole ÷ 2, and whole = half × 2. Check which one the question gives and which it asks for."
      }
    ]
  },
  {
    "itemId": "w4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Constructions and drawing",
    "question": "Which instrument marks every point \\(6\\) cm from O in one sweep?",
    "options": [
      {
        "text": "A ruler laid through O",
        "correct": false,
        "feedback": "Chose A ruler laid through O. Marked \\(6\\) cm along one straight line, but that finds only one or two points, not every point.",
        "misconceptionId": "G6-INCOMPLETE:w4-A"
      },
      {
        "text": "A compass with its point on O",
        "correct": true,
        "feedback": "Correct. A compass with its point on O and the setting at \\(6\\) cm sweeps out every point \\(6\\) cm from O."
      },
      {
        "text": "A protractor centred on O",
        "correct": false,
        "feedback": "Chose A protractor centred on O. Used the protractor for angles, but it does not hold a fixed distance from O.",
        "misconceptionId": "G6-CONSTRUCT:w4-C"
      },
      {
        "text": "A set square at O",
        "correct": false,
        "feedback": "Chose A set square at O. Placed a straight-edged tool at O, but it cannot sweep round a centre.",
        "misconceptionId": "G6-ROUND:w4-D"
      }
    ],
    "retryHint": "Ask which instrument keeps one fixed distance from a centre as it turns.",
    "backward": "New in this chapter; no Stage 6 source covers compass constructions.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-INCOMPLETE:w4-A",
        "description": "Chose A ruler laid through O",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Marked \\(6\\) cm along one straight line, but that finds only one or two points, not every point.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G6-CONSTRUCT:w4-C",
        "description": "Chose A protractor centred on O",
        "rootCause": "Construction Step Misused (Compass Arcs on an Angle) — Used the protractor for angles, but it does not hold a fixed distance from O.",
        "remediation": "The compass point stays on the centre and the setting is the distance to the pencil. Equal arcs from both ends of a segment give 60°; wider equal arcs from two marks give a perpendicular or a bisector."
      },
      {
        "misconceptionId": "G6-ROUND:w4-D",
        "description": "Chose A set square at O",
        "rootCause": "Rounding or Significant Figures Error — Placed a straight-edged tool at O, but it cannot sweep round a centre.",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      }
    ]
  },
  {
    "itemId": "w5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Angles at a point, on a line, in a triangle and in a quadrilateral",
    "question": "Three angles on a straight line: \\(58\\)° + \\(70\\)° + \\(d = 180\\)°. Find the value of \\(d\\).",
    "options": [
      {
        "text": "\\(d = 128\\)°",
        "correct": false,
        "feedback": "Chose \\(d = 128\\)°. Added the two given angles, \\(58\\)° + \\(70\\)° = \\(128\\)°, and stopped before subtracting from \\(180\\)°.",
        "misconceptionId": "G6-OTHER:w5-A"
      },
      {
        "text": "\\(d = 232\\)°",
        "correct": false,
        "feedback": "Chose \\(d = 232\\)°. Subtracted from \\(360\\)° instead of \\(180\\)°: \\(360\\)° − \\(58\\)° − \\(70\\)° = \\(232\\)°, but a straight line makes \\(180\\)°.",
        "misconceptionId": "G6-ANGLESUM:w5-B"
      },
      {
        "text": "\\(d = 122\\)°",
        "correct": false,
        "feedback": "Chose \\(d = 122\\)°. Subtracted only \\(58\\)° from \\(180\\)°, so \\(180\\)° − \\(58\\)° = \\(122\\)°, and left \\(70\\)° in the answer.",
        "misconceptionId": "G6-INCOMPLETE:w5-C"
      },
      {
        "text": "\\(d = 52\\)°",
        "correct": true,
        "feedback": "Correct. Take both given angles from \\(180\\)°: \\(180\\)° − \\(58\\)° − \\(70\\)° = \\(52\\)°."
      }
    ],
    "retryHint": "Subtract the two given angles from the total, one after the other.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-OTHER:w5-A",
        "description": "Chose \\(d = 128\\)°",
        "rootCause": "Not Yet Grouped (Grade 6) — Added the two given angles, \\(58\\)° + \\(70\\)° = \\(128\\)°, and stopped before subtracting from \\(180\\)°.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G6-ANGLESUM:w5-B",
        "description": "Chose \\(d = 232\\)°",
        "rootCause": "Angle Total Used Wrongly (Line, Point, Triangle, Quadrilateral) — Subtracted from \\(360\\)° instead of \\(180\\)°: \\(360\\)° − \\(58\\)° − \\(70\\)° = \\(232\\)°, but a straight line makes \\(180\\)°.",
        "remediation": "Angles on a straight line add to 180°, round a point to 360°, in a triangle to 180° and in a quadrilateral to 360°. Take every given angle off the right total."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:w5-C",
        "description": "Chose \\(d = 122\\)°",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Subtracted only \\(58\\)° from \\(180\\)°, so \\(180\\)° − \\(58\\)° = \\(122\\)°, and left \\(70\\)° in the answer.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "w6",
    "order": 6,
    "cluster": "C3",
    "clusterName": "Angles at a point, on a line, in a triangle and in a quadrilateral",
    "question": "Around a point: \\(a + b + c = 180\\)°. Which change makes it true?",
    "options": [
      {
        "text": "Change \\(180\\)° to \\(90\\)°",
        "correct": false,
        "feedback": "Chose Change \\(180\\)° to \\(90\\)°. Halved the \\(180\\)° instead of doubling it: \\(180\\)° ÷ \\(2 = 90\\)°, which is only one right angle.",
        "misconceptionId": "G6-OPSWAP:w6-A"
      },
      {
        "text": "It is already true",
        "correct": false,
        "feedback": "Chose It is already true. Used a straight line's total for a full turn: a full turn is two half turns, \\(180\\)° × \\(2 = 360\\)°.",
        "misconceptionId": "G6-BISECT:w6-B"
      },
      {
        "text": "Change \\(180\\)° to \\(360\\)°",
        "correct": true,
        "feedback": "Correct. A full turn is two half turns, so the angles add to \\(180\\)° × \\(2 = 360\\)°."
      },
      {
        "text": "Change \\(180\\)° to \\(270\\)°",
        "correct": false,
        "feedback": "Chose Change \\(180\\)° to \\(270\\)°. Added a right angle to \\(180\\)°: \\(180\\)° + \\(90\\)° = \\(270\\)°, which is three quarters of a turn, not a full turn.",
        "misconceptionId": "G6-RIGHTASSUME:w6-D"
      }
    ],
    "retryHint": "Compare the total with a half turn and with a full turn.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-OPSWAP:w6-A",
        "description": "Chose Change \\(180\\)° to \\(90\\)°",
        "rootCause": "Wrong Operation Substituted — Halved the \\(180\\)° instead of doubling it: \\(180\\)° ÷ \\(2 = 90\\)°, which is only one right angle.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G6-BISECT:w6-B",
        "description": "Chose It is already true",
        "rootCause": "Bisected Angle Halved or Doubled Wrongly (Angle Bisector) — Used a straight line's total for a full turn: a full turn is two half turns, \\(180\\)° × \\(2 = 360\\)°.",
        "remediation": "A bisector splits an angle into two equal halves: half = whole ÷ 2, and whole = half × 2. Check which one the question gives and which it asks for."
      },
      {
        "misconceptionId": "G6-RIGHTASSUME:w6-D",
        "description": "Chose Change \\(180\\)° to \\(270\\)°",
        "rootCause": "Right Angle Taken Where None Is Given (Angle Total) — Added a right angle to \\(180\\)°: \\(180\\)° + \\(90\\)° = \\(270\\)°, which is three quarters of a turn, not a full turn.",
        "remediation": "Use a right angle only when the figure marks it or the words say perpendicular. A straight line is 180°, two right angles, not one."
      }
    ]
  },
  {
    "itemId": "w7",
    "order": 7,
    "cluster": "C2",
    "clusterName": "Measuring and classifying angles",
    "question": "Which angle is nearest to a straight angle?",
    "options": [
      {
        "text": "\\(175\\)°",
        "correct": true,
        "feedback": "Correct. \\(180\\)° − \\(175\\)° = \\(5\\)°, the smallest gap from \\(180\\)°."
      },
      {
        "text": "\\(100\\)°",
        "correct": false,
        "feedback": "Chose \\(100\\)°. Took a straight angle as a right angle and picked the angle nearest \\(90\\)°: \\(100\\)° − \\(90\\)° = \\(10\\)°.",
        "misconceptionId": "G6-RIGHTASSUME:w7-B"
      },
      {
        "text": "\\(215\\)°",
        "correct": false,
        "feedback": "Chose \\(215\\)°. Picked the nearest angle above \\(180\\)° instead of the nearest overall: \\(215\\)° − \\(180\\)° = \\(35\\)°, while \\(180\\)° − \\(175\\)° = \\(5\\)°.",
        "misconceptionId": "G6-ANGLETYPE:w7-C"
      },
      {
        "text": "\\(270\\)°",
        "correct": false,
        "feedback": "Chose \\(270\\)°. Took a straight angle as a three-quarter turn: \\(3 × 90\\)° = \\(270\\)°.",
        "misconceptionId": "G6-TURNS:w7-D"
      }
    ],
    "retryHint": "Find how far each angle is from a half turn, then pick the smallest gap.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-RIGHTASSUME:w7-B",
        "description": "Chose \\(100\\)°",
        "rootCause": "Right Angle Taken Where None Is Given (Angle Total) — Took a straight angle as a right angle and picked the angle nearest \\(90\\)°: \\(100\\)° − \\(90\\)° = \\(10\\)°.",
        "remediation": "Use a right angle only when the figure marks it or the words say perpendicular. A straight line is 180°, two right angles, not one."
      },
      {
        "misconceptionId": "G6-ANGLETYPE:w7-C",
        "description": "Chose \\(215\\)°",
        "rootCause": "Angle Type Misjudged (Acute, Obtuse, Reflex) — Picked the nearest angle above \\(180\\)° instead of the nearest overall: \\(215\\)° − \\(180\\)° = \\(35\\)°, while \\(180\\)° − \\(175\\)° = \\(5\\)°.",
        "remediation": "Acute is under 90°, right is 90°, obtuse is between 90° and 180°, straight is 180°, reflex is between 180° and 360°, complete is 360°."
      },
      {
        "misconceptionId": "G6-TURNS:w7-D",
        "description": "Chose \\(270\\)°",
        "rootCause": "Turn Given the Wrong Number of Degrees (Angle of a Turn) — Took a straight angle as a three-quarter turn: \\(3 × 90\\)° = \\(270\\)°.",
        "remediation": "A full turn is 360°, a half turn 180°, a quarter turn 90°, a three-quarter turn 270°. A minute hand turns 6° a minute, an hour hand 30° an hour, clockwise."
      }
    ]
  },
  {
    "itemId": "w8",
    "order": 8,
    "cluster": "C5",
    "clusterName": "Constructions and drawing",
    "question": "A protractor marks \\(60\\)° at B from BC. What lies along BC?",
    "options": [
      {
        "text": "The curved edge",
        "correct": false,
        "feedback": "Chose The curved edge. Laid the round edge on the line, but the curved edge carries the scale and does not rest on BC.",
        "misconceptionId": "G6-ANGLETYPE:w8-A"
      },
      {
        "text": "The straight base line",
        "correct": true,
        "feedback": "Correct. The base line lies along BC with the centre on B, and \\(60\\)° is then read round the scale from the zero mark."
      },
      {
        "text": "The \\(60\\)° mark",
        "correct": false,
        "feedback": "Chose The \\(60\\)° mark. Put the wanted angle on the line itself, but \\(60\\)° is found round the scale, away from BC.",
        "misconceptionId": "G6-ANGLETYPE:w8-C"
      },
      {
        "text": "The \\(90\\)° mark",
        "correct": false,
        "feedback": "Chose The \\(90\\)° mark. Lined up the right-angle mark with BC, but \\(90\\)° is a mark on the scale and does not lie along the base.",
        "misconceptionId": "G6-ANGLETYPE:w8-D"
      }
    ],
    "retryHint": "Start from the zero mark and decide which edge of the protractor holds it.",
    "backward": "6Gs5 from earlier years covers using a protractor to draw an angle to the nearest degree.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-ANGLETYPE:w8-A",
        "description": "Chose The curved edge",
        "rootCause": "Angle Type Misjudged (Acute, Obtuse, Reflex) — Laid the round edge on the line, but the curved edge carries the scale and does not rest on BC.",
        "remediation": "Acute is under 90°, right is 90°, obtuse is between 90° and 180°, straight is 180°, reflex is between 180° and 360°, complete is 360°."
      },
      {
        "misconceptionId": "G6-ANGLETYPE:w8-C",
        "description": "Chose The \\(60\\)° mark",
        "rootCause": "Angle Type Misjudged (Acute, Obtuse, Reflex) — Put the wanted angle on the line itself, but \\(60\\)° is found round the scale, away from BC.",
        "remediation": "Acute is under 90°, right is 90°, obtuse is between 90° and 180°, straight is 180°, reflex is between 180° and 360°, complete is 360°."
      },
      {
        "misconceptionId": "G6-ANGLETYPE:w8-D",
        "description": "Chose The \\(90\\)° mark",
        "rootCause": "Angle Type Misjudged (Acute, Obtuse, Reflex) — Lined up the right-angle mark with BC, but \\(90\\)° is a mark on the scale and does not lie along the base.",
        "remediation": "Acute is under 90°, right is 90°, obtuse is between 90° and 180°, straight is 180°, reflex is between 180° and 360°, complete is 360°."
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
    "question": "∠AOB and ∠BOC share one arm. Which ray is it?",
    "options": [
      {
        "text": "The ray OA",
        "correct": false,
        "feedback": "Chose The ray OA. Took the first arm of ∠AOB as the shared one, but OA is not an arm of ∠BOC.",
        "misconceptionId": "G6-ANGLENAME:d1-A"
      },
      {
        "text": "The ray OC",
        "correct": false,
        "feedback": "Chose The ray OC. Took the last arm of ∠BOC as the shared one, but OC is not an arm of ∠AOB.",
        "misconceptionId": "G6-ANGLENAME:d1-B"
      },
      {
        "text": "The ray OB",
        "correct": true,
        "feedback": "Correct. Both angles have vertex O, so their arms are OA, OB and OB, OC; the shared arm is the ray OB."
      },
      {
        "text": "The ray BO",
        "correct": false,
        "feedback": "Chose The ray BO. Wrote the shared letter B first, which gives the ray starting at B, not at the vertex O.",
        "misconceptionId": "G6-RAYLINE:d1-D"
      }
    ],
    "backward": "New in this chapter; no Stage 6 source covers the arms of an angle.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-ANGLENAME:d1-A",
        "description": "Chose The ray OA",
        "rootCause": "Angle Named With the Wrong Vertex (Middle Letter) — Took the first arm of ∠AOB as the shared one, but OA is not an arm of ∠BOC.",
        "remediation": "In ∠ABC the middle letter B is the vertex and BA, BC are the arms. The two arm letters may be swapped, but the vertex always stays in the middle."
      },
      {
        "misconceptionId": "G6-ANGLENAME:d1-B",
        "description": "Chose The ray OC",
        "rootCause": "Angle Named With the Wrong Vertex (Middle Letter) — Took the last arm of ∠BOC as the shared one, but OC is not an arm of ∠AOB.",
        "remediation": "In ∠ABC the middle letter B is the vertex and BA, BC are the arms. The two arm letters may be swapped, but the vertex always stays in the middle."
      },
      {
        "misconceptionId": "G6-RAYLINE:d1-D",
        "description": "Chose The ray BO",
        "rootCause": "Ray, Line and Segment Confused (End Points of a Shape) — Wrote the shared letter B first, which gives the ray starting at B, not at the vertex O.",
        "remediation": "A segment stops at both end points, a ray starts at one point and goes on forever one way, a line goes on forever both ways. A closed curve has no ends."
      }
    ]
  },
  {
    "itemId": "d2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Intersecting, perpendicular and parallel lines",
    "question": "In the figure, ∠AOC + ∠BOD = \\(112\\)°. Find the size of ∠AOD.<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 266.097 281.102\" width=\"266.097\" height=\"281.102\" role=\"img\" aria-label=\"2 straight lines through the point O, so 4 rays in all, named OA, OC, OB, OD; no angle is marked. The figure is not drawn to scale.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>2 straight lines through the point O, so 4 rays in all, named OA, OC, OB, OD; no angle is marked. The figure is not drawn to scale.</title>\n<line class=\"ray\" x1=\"133.048\" y1=\"140.551\" x2=\"206.097\" y2=\"106.488\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"133.048\" y1=\"140.551\" x2=\"135.861\" y2=\"60\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"133.048\" y1=\"140.551\" x2=\"60\" y2=\"174.614\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"133.048\" y1=\"140.551\" x2=\"130.236\" y2=\"221.102\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<text class=\"point-name\" x=\"217.879\" y=\"100.994\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"17\" font-weight=\"bold\" fill=\"#1f2937\">A</text>\n<text class=\"point-name\" x=\"136.315\" y=\"47.008\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"17\" font-weight=\"bold\" fill=\"#1f2937\">C</text>\n<text class=\"point-name\" x=\"48.218\" y=\"180.108\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"17\" font-weight=\"bold\" fill=\"#1f2937\">B</text>\n<text class=\"point-name\" x=\"129.782\" y=\"234.094\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"17\" font-weight=\"bold\" fill=\"#1f2937\">D</text>\n<text class=\"point-name\" x=\"142.154\" y=\"146.578\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"17\" font-weight=\"bold\" fill=\"#1f2937\">O</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(56\\)°",
        "correct": false,
        "feedback": "Chose \\(56\\)°. Halved the sum to find ∠AOC: \\(112\\)° ÷ \\(2 = 56\\)°, then stopped before finding ∠AOD.",
        "misconceptionId": "G6-BISECT:d2-A"
      },
      {
        "text": "\\(124\\)°",
        "correct": true,
        "feedback": "Correct. ∠AOC and ∠BOD are opposite, so equal: \\(112\\)° ÷ \\(2 = 56\\)° each. ∠AOD is on a straight line with ∠AOC, so ∠AOD = \\(180\\)° − \\(56\\)° = \\(124\\)°."
      },
      {
        "text": "\\(68\\)°",
        "correct": false,
        "feedback": "Chose \\(68\\)°. Subtracted the given sum from a straight line: \\(180\\)° − \\(112\\)° = \\(68\\)°, though \\(112\\)° is two angles, not one.",
        "misconceptionId": "G6-ANGLESUM:d2-C"
      },
      {
        "text": "\\(34\\)°",
        "correct": false,
        "feedback": "Chose \\(34\\)°. Subtracted the half from a right angle instead of a straight line: \\(112\\)° ÷ \\(2 = 56\\)°, then \\(90\\)° − \\(56\\)° = \\(34\\)°, but ∠AOD sits on a line with ∠AOC.",
        "misconceptionId": "G6-RIGHTASSUME:d2-D"
      }
    ],
    "backward": "New in this chapter; no Stage 6 source covers opposite angles or angles on a straight line.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-BISECT:d2-A",
        "description": "Chose \\(56\\)°",
        "rootCause": "Bisected Angle Halved or Doubled Wrongly (Angle Bisector) — Halved the sum to find ∠AOC: \\(112\\)° ÷ \\(2 = 56\\)°, then stopped before finding ∠AOD.",
        "remediation": "A bisector splits an angle into two equal halves: half = whole ÷ 2, and whole = half × 2. Check which one the question gives and which it asks for."
      },
      {
        "misconceptionId": "G6-ANGLESUM:d2-C",
        "description": "Chose \\(68\\)°",
        "rootCause": "Angle Total Used Wrongly (Line, Point, Triangle, Quadrilateral) — Subtracted the given sum from a straight line: \\(180\\)° − \\(112\\)° = \\(68\\)°, though \\(112\\)° is two angles, not one.",
        "remediation": "Angles on a straight line add to 180°, round a point to 360°, in a triangle to 180° and in a quadrilateral to 360°. Take every given angle off the right total."
      },
      {
        "misconceptionId": "G6-RIGHTASSUME:d2-D",
        "description": "Chose \\(34\\)°",
        "rootCause": "Right Angle Taken Where None Is Given (Angle Total) — Subtracted the half from a right angle instead of a straight line: \\(112\\)° ÷ \\(2 = 56\\)°, then \\(90\\)° − \\(56\\)° = \\(34\\)°, but ∠AOD sits on a line with ∠AOC.",
        "remediation": "Use a right angle only when the figure marks it or the words say perpendicular. A straight line is 180°, two right angles, not one."
      }
    ]
  },
  {
    "itemId": "d3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Measuring and classifying angles",
    "question": "The minute hand of a clock runs for \\(15\\) minutes. Which turn is that?",
    "options": [
      {
        "text": "\\(15\\)° clockwise",
        "correct": false,
        "feedback": "Chose \\(15\\)° clockwise. Treated each minute as \\(1\\)°, so \\(15\\) minutes gave \\(15 × 1\\)° = \\(15\\)°, but a minute is \\(360\\)° ÷ \\(60 = 6\\)°.",
        "misconceptionId": "G6-TURNS:d3-A"
      },
      {
        "text": "\\(90\\)° anticlockwise",
        "correct": false,
        "feedback": "Chose \\(90\\)° anticlockwise. Found \\(15 × 6\\)° = \\(90\\)° but turned the hand the wrong way: a clock hand moves clockwise.",
        "misconceptionId": "G6-TURNS:d3-B"
      },
      {
        "text": "\\(45\\)° clockwise",
        "correct": false,
        "feedback": "Chose \\(45\\)° clockwise. Took the hand's trip once round the clock as a half turn of \\(180\\)°, so a quarter of it gave \\(180\\)° ÷ \\(4 = 45\\)°; once round is a complete turn, \\(360\\)° ÷ \\(4 = 90\\)°.",
        "misconceptionId": "G6-BISECT:d3-C"
      },
      {
        "text": "\\(90\\)° clockwise",
        "correct": true,
        "feedback": "Correct. A minute hand turns \\(360\\)° ÷ \\(60 = 6\\)° a minute, so \\(15\\) minutes is \\(15 × 6\\)° = \\(90\\)°, clockwise."
      }
    ],
    "backward": "New in this chapter; no Stage 6 source covers turns in degrees or clockwise direction.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-TURNS:d3-A",
        "description": "Chose \\(15\\)° clockwise",
        "rootCause": "Turn Given the Wrong Number of Degrees (Angle of a Turn) — Treated each minute as \\(1\\)°, so \\(15\\) minutes gave \\(15 × 1\\)° = \\(15\\)°, but a minute is \\(360\\)° ÷ \\(60 = 6\\)°.",
        "remediation": "A full turn is 360°, a half turn 180°, a quarter turn 90°, a three-quarter turn 270°. A minute hand turns 6° a minute, an hour hand 30° an hour, clockwise."
      },
      {
        "misconceptionId": "G6-TURNS:d3-B",
        "description": "Chose \\(90\\)° anticlockwise",
        "rootCause": "Turn Given the Wrong Number of Degrees (Angle of a Turn) — Found \\(15 × 6\\)° = \\(90\\)° but turned the hand the wrong way: a clock hand moves clockwise.",
        "remediation": "A full turn is 360°, a half turn 180°, a quarter turn 90°, a three-quarter turn 270°. A minute hand turns 6° a minute, an hour hand 30° an hour, clockwise."
      },
      {
        "misconceptionId": "G6-BISECT:d3-C",
        "description": "Chose \\(45\\)° clockwise",
        "rootCause": "Bisected Angle Halved or Doubled Wrongly (Angle Bisector) — Took the hand's trip once round the clock as a half turn of \\(180\\)°, so a quarter of it gave \\(180\\)° ÷ \\(4 = 45\\)°; once round is a complete turn, \\(360\\)° ÷ \\(4 = 90\\)°.",
        "remediation": "A bisector splits an angle into two equal halves: half = whole ÷ 2, and whole = half × 2. Check which one the question gives and which it asks for."
      }
    ]
  },
  {
    "itemId": "d4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Constructions and drawing",
    "question": "From P on AB, arcs cut AB at C, D. What next gives the perpendicular?",
    "options": [
      {
        "text": "Open the compass wider and mark arcs from C and D that cross",
        "correct": true,
        "feedback": "Correct. A wider setting, equal for both arcs, makes arcs from C and D cross above or below AB, and joining that crossing to P gives the perpendicular."
      },
      {
        "text": "Keep the setting and mark arcs from C and D that cross",
        "correct": false,
        "feedback": "Chose Keep the setting and mark arcs from C and D that cross. Kept the compass setting unchanged, but arcs of radius PC from C and D meet only at P and make no new point.",
        "misconceptionId": "G6-CONSTRUCT:d4-B"
      },
      {
        "text": "Rule a line from C to D",
        "correct": false,
        "feedback": "Chose Rule a line from C to D. Joined the two points just made, but C and D lie on AB so that line is AB itself.",
        "misconceptionId": "G6-OTHER:d4-C"
      },
      {
        "text": "Use a protractor to mark \\(90\\)° at P",
        "correct": false,
        "feedback": "Chose Use a protractor to mark \\(90\\)° at P. Used a protractor where a compass is named, but this method makes the right angle by arcs alone.",
        "misconceptionId": "G6-CONSTRUCT:d4-D"
      }
    ],
    "backward": "New in this chapter; no Stage 6 source covers compass constructions.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-CONSTRUCT:d4-B",
        "description": "Chose Keep the setting and mark arcs from C and D that cross",
        "rootCause": "Construction Step Misused (Compass Arcs on an Angle) — Kept the compass setting unchanged, but arcs of radius PC from C and D meet only at P and make no new point.",
        "remediation": "The compass point stays on the centre and the setting is the distance to the pencil. Equal arcs from both ends of a segment give 60°; wider equal arcs from two marks give a perpendicular or a bisector."
      },
      {
        "misconceptionId": "G6-OTHER:d4-C",
        "description": "Chose Rule a line from C to D",
        "rootCause": "Not Yet Grouped (Grade 6) — Joined the two points just made, but C and D lie on AB so that line is AB itself.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G6-CONSTRUCT:d4-D",
        "description": "Chose Use a protractor to mark \\(90\\)° at P",
        "rootCause": "Construction Step Misused (Compass Arcs on an Angle) — Used a protractor where a compass is named, but this method makes the right angle by arcs alone.",
        "remediation": "The compass point stays on the centre and the setting is the distance to the pencil. Equal arcs from both ends of a segment give 60°; wider equal arcs from two marks give a perpendicular or a bisector."
      }
    ]
  },
  {
    "itemId": "d5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Angles at a point, on a line, in a triangle and in a quadrilateral",
    "question": "Four angles meet at O and fill a full turn. Find the size of a.<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 271.766 276.948\" width=\"271.766\" height=\"276.948\" role=\"img\" aria-label=\"4 rays from the point O, drawn in order round it and named OA, OB, OC, OD; marked: 85° between the first and second rays; 67° between the second and third rays; 100° between the third and fourth rays; a between the last ray and the first. The figure is not drawn to scale.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>4 rays from the point O, drawn in order round it and named OA, OB, OC, OD; marked: 85° between the first and second rays; 67° between the second and third rays; 100° between the third and fourth rays; a between the last ray and the first. The figure is not drawn to scale.</title>\n<line class=\"ray\" x1=\"131.166\" y1=\"140.293\" x2=\"211.766\" y2=\"140.293\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"131.166\" y1=\"140.293\" x2=\"138.19\" y2=\"60\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"131.166\" y1=\"140.293\" x2=\"60\" y2=\"102.454\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"131.166\" y1=\"140.293\" x2=\"106.259\" y2=\"216.948\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<text class=\"point-name\" x=\"224.766\" y=\"140.293\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"17\" font-weight=\"bold\" fill=\"#1f2937\">A</text>\n<text class=\"point-name\" x=\"139.323\" y=\"47.049\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"17\" font-weight=\"bold\" fill=\"#1f2937\">B</text>\n<text class=\"point-name\" x=\"48.522\" y=\"96.351\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"17\" font-weight=\"bold\" fill=\"#1f2937\">C</text>\n<text class=\"point-name\" x=\"102.242\" y=\"229.312\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"17\" font-weight=\"bold\" fill=\"#1f2937\">D</text>\n<text class=\"point-name\" x=\"137.584\" y=\"149.128\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"17\" font-weight=\"bold\" fill=\"#1f2937\">O</text>\n<path class=\"angle-arc\" d=\"M 158.466 140.293 A 27.3 27.3 0 0 0 133.545 113.097\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2\"/>\n<text class=\"angle-label\" x=\"166.206\" y=\"108.185\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">85°</text>\n<path class=\"angle-arc\" d=\"M 133.545 113.097 A 27.3 27.3 0 0 0 107.061 127.477\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2\"/>\n<text class=\"angle-label\" x=\"109.556\" y=\"100.493\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">67°</text>\n<path class=\"angle-arc\" d=\"M 107.061 127.477 A 27.3 27.3 0 0 0 122.729 166.257\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2\"/>\n<text class=\"angle-label\" x=\"82.753\" y=\"159.853\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">100°</text>\n<path class=\"angle-arc\" d=\"M 122.729 166.257 A 27.3 27.3 0 0 0 158.466 140.293\" fill=\"none\" stroke=\"#051230\" stroke-width=\"2.4\" stroke-dasharray=\"7 4\"/>\n<text class=\"angle-label\" x=\"155.911\" y=\"174.353\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">a</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(a = 252\\)°",
        "correct": false,
        "feedback": "Chose \\(a = 252\\)°. Added the three given angles, \\(85\\)° + \\(67\\)° + \\(100\\)° = \\(252\\)°, instead of subtracting them from \\(360\\)°.",
        "misconceptionId": "G6-OPSWAP:d5-A"
      },
      {
        "text": "\\(a = 90\\)°",
        "correct": false,
        "feedback": "Chose \\(a = 90\\)°. Divided \\(360\\)° by \\(4\\), \\(360\\)° ÷ \\(4 = 90\\)°, as if all four angles around the point were equal.",
        "misconceptionId": "G6-ANGLESUM:d5-B"
      },
      {
        "text": "\\(a = 108\\)°",
        "correct": true,
        "feedback": "Correct. The angles around a point sum to \\(360\\)°, so \\(a = 360\\)° − \\(85\\)° − \\(67\\)° − \\(100\\)° = \\(108\\)°."
      },
      {
        "text": "\\(a = 208\\)°",
        "correct": false,
        "feedback": "Chose \\(a = 208\\)°. Subtracted only two given angles, \\(360\\)° − \\(85\\)° − \\(67\\)° = \\(208\\)°, and stopped before taking away \\(100\\)°.",
        "misconceptionId": "G6-INCOMPLETE:d5-D"
      }
    ],
    "backward": "6Gs6 from earlier years covers calculating angles around a point.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-OPSWAP:d5-A",
        "description": "Chose \\(a = 252\\)°",
        "rootCause": "Wrong Operation Substituted — Added the three given angles, \\(85\\)° + \\(67\\)° + \\(100\\)° = \\(252\\)°, instead of subtracting them from \\(360\\)°.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G6-ANGLESUM:d5-B",
        "description": "Chose \\(a = 90\\)°",
        "rootCause": "Angle Total Used Wrongly (Line, Point, Triangle, Quadrilateral) — Divided \\(360\\)° by \\(4\\), \\(360\\)° ÷ \\(4 = 90\\)°, as if all four angles around the point were equal.",
        "remediation": "Angles on a straight line add to 180°, round a point to 360°, in a triangle to 180° and in a quadrilateral to 360°. Take every given angle off the right total."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:d5-D",
        "description": "Chose \\(a = 208\\)°",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Subtracted only two given angles, \\(360\\)° − \\(85\\)° − \\(67\\)° = \\(208\\)°, and stopped before taking away \\(100\\)°.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "d6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "Straight line: \\(a + b = 180\\)°. A bisector splits a into \\(41\\)° halves; what is b?",
    "options": [
      {
        "text": "\\(b = 82\\)°",
        "correct": false,
        "feedback": "Chose \\(b = 82\\)°. Doubled \\(41\\)° to get a and stopped: \\(41\\)° × \\(2 = 82\\)°, but that is a, not b.",
        "misconceptionId": "G6-BISECT:d6-A"
      },
      {
        "text": "\\(b = 139\\)°",
        "correct": false,
        "feedback": "Chose \\(b = 139\\)°. Subtracted one half from \\(180\\)° without doubling it first: \\(180\\)° − \\(41\\)° = \\(139\\)°.",
        "misconceptionId": "G6-BISECT:d6-B"
      },
      {
        "text": "\\(b = 41\\)°",
        "correct": false,
        "feedback": "Chose \\(b = 41\\)°. Repeated the given half as b: \\(41\\)° is half of a, and \\(b = 180\\)° − \\(82\\)° = \\(98\\)°.",
        "misconceptionId": "G6-BISECT:d6-C"
      },
      {
        "text": "\\(b = 98\\)°",
        "correct": true,
        "feedback": "Correct. The two halves make a: \\(41\\)° × \\(2 = 82\\)°. On the line \\(b = 180\\)° − \\(82\\)° = \\(98\\)°."
      }
    ],
    "backward": "New in this chapter; no Stage 6 source covers a bisector or a straight line's \\(180\\)°.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-BISECT:d6-A",
        "description": "Chose \\(b = 82\\)°",
        "rootCause": "Bisected Angle Halved or Doubled Wrongly (Angle Bisector) — Doubled \\(41\\)° to get a and stopped: \\(41\\)° × \\(2 = 82\\)°, but that is a, not b.",
        "remediation": "A bisector splits an angle into two equal halves: half = whole ÷ 2, and whole = half × 2. Check which one the question gives and which it asks for."
      },
      {
        "misconceptionId": "G6-BISECT:d6-B",
        "description": "Chose \\(b = 139\\)°",
        "rootCause": "Bisected Angle Halved or Doubled Wrongly (Angle Bisector) — Subtracted one half from \\(180\\)° without doubling it first: \\(180\\)° − \\(41\\)° = \\(139\\)°.",
        "remediation": "A bisector splits an angle into two equal halves: half = whole ÷ 2, and whole = half × 2. Check which one the question gives and which it asks for."
      },
      {
        "misconceptionId": "G6-BISECT:d6-C",
        "description": "Chose \\(b = 41\\)°",
        "rootCause": "Bisected Angle Halved or Doubled Wrongly (Angle Bisector) — Repeated the given half as b: \\(41\\)° is half of a, and \\(b = 180\\)° − \\(82\\)° = \\(98\\)°.",
        "remediation": "A bisector splits an angle into two equal halves: half = whole ÷ 2, and whole = half × 2. Check which one the question gives and which it asks for."
      }
    ]
  },
  {
    "itemId": "d7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Points, lines and the language of angles",
    "question": "O is the mid-point of AB, P of AO. If AB = \\(16\\) cm, find AP.",
    "options": [
      {
        "text": "\\(4\\) cm",
        "correct": true,
        "feedback": "Correct. AO = \\(16 ÷ 2 = 8\\) cm, then AP = \\(8 ÷ 2 = 4\\) cm."
      },
      {
        "text": "\\(12\\) cm",
        "correct": false,
        "feedback": "Chose \\(12\\) cm. Measured from P to B instead of from A to P: \\(16 − 4 = 12\\), the far part.",
        "misconceptionId": "G6-WRONGOP:d7-B"
      },
      {
        "text": "\\(8\\) cm",
        "correct": false,
        "feedback": "Chose \\(8\\) cm. Halved the \\(16\\) cm once, \\(16 ÷ 2 = 8\\), and stopped at AO instead of halving AO again.",
        "misconceptionId": "G6-OPSWAP:d7-C"
      },
      {
        "text": "\\(2\\) cm",
        "correct": false,
        "feedback": "Chose \\(2\\) cm. Halved three times, \\(16 ÷ 2 = 8\\), \\(8 ÷ 2 = 4\\), \\(4 ÷ 2 = 2\\), one halving too many.",
        "misconceptionId": "G6-BISECT:d7-D"
      }
    ],
    "backward": "New in this chapter; no Stage 6 source covers a mid-point.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-WRONGOP:d7-B",
        "description": "Chose \\(12\\) cm",
        "rootCause": "Wrong Operation Substituted — Measured from P to B instead of from A to P: \\(16 − 4 = 12\\), the far part.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G6-OPSWAP:d7-C",
        "description": "Chose \\(8\\) cm",
        "rootCause": "Wrong Operation Substituted — Halved the \\(16\\) cm once, \\(16 ÷ 2 = 8\\), and stopped at AO instead of halving AO again.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G6-BISECT:d7-D",
        "description": "Chose \\(2\\) cm",
        "rootCause": "Bisected Angle Halved or Doubled Wrongly (Angle Bisector) — Halved three times, \\(16 ÷ 2 = 8\\), \\(8 ÷ 2 = 4\\), \\(4 ÷ 2 = 2\\), one halving too many.",
        "remediation": "A bisector splits an angle into two equal halves: half = whole ÷ 2, and whole = half × 2. Check which one the question gives and which it asks for."
      }
    ]
  },
  {
    "itemId": "d8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Intersecting, perpendicular and parallel lines",
    "question": "The figure shows parallel lines with \\(a + b = 148\\)°. Find the size of a.<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 341.056 291.506\" width=\"341.056\" height=\"291.506\" role=\"img\" aria-label=\"Two parallel lines, each marked with a single arrow, are cut by a straight line at P on the upper parallel and Q on the lower; marked: a to the right of P; b to the right of Q. The figure is not drawn to scale.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>Two parallel lines, each marked with a single arrow, are cut by a straight line at P on the upper parallel and Q on the lower; marked: a to the right of P; b to the right of Q. The figure is not drawn to scale.</title>\n<line class=\"ray\" x1=\"109.456\" y1=\"95.053\" x2=\"281.056\" y2=\"95.053\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"60\" y1=\"196.453\" x2=\"231.6\" y2=\"196.453\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"128.704\" y1=\"231.506\" x2=\"212.353\" y2=\"60\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<text class=\"point-name\" x=\"204.679\" y=\"110.133\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"17\" font-weight=\"bold\" fill=\"#1f2937\">P</text>\n<text class=\"point-name\" x=\"155.223\" y=\"211.533\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"17\" font-weight=\"bold\" fill=\"#1f2937\">Q</text>\n<path class=\"par-mark\" d=\"M 188.641 90.92 L 195.256 95.053 L 188.641 99.186\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/>\n<path class=\"par-mark\" d=\"M 139.185 192.32 L 145.8 196.453 L 139.185 200.586\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/>\n<path class=\"angle-arc\" d=\"M 222.556 95.053 A 27.3 27.3 0 0 0 207.224 70.516\" fill=\"none\" stroke=\"#051230\" stroke-width=\"2.4\" stroke-dasharray=\"7 4\"/>\n<text class=\"angle-label\" x=\"230.915\" y=\"72.771\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">a</text>\n<path class=\"angle-arc\" d=\"M 173.1 196.453 A 27.3 27.3 0 0 0 157.768 171.916\" fill=\"none\" stroke=\"#051230\" stroke-width=\"2.4\" stroke-dasharray=\"7 4\"/>\n<text class=\"angle-label\" x=\"181.459\" y=\"174.171\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">b</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(148\\)°",
        "correct": false,
        "feedback": "Chose \\(148\\)°. Gave the sum of both angles as the answer, but \\(a + b = 148\\)° is the total, not a.",
        "misconceptionId": "G6-WRONGQ:d8-A"
      },
      {
        "text": "\\(74\\)°",
        "correct": true,
        "feedback": "Correct. Same-position angles on parallel lines are equal, so \\(2a = 148\\)° and \\(a = 148\\)° ÷ \\(2 = 74\\)°."
      },
      {
        "text": "\\(32\\)°",
        "correct": false,
        "feedback": "Chose \\(32\\)°. Subtracted the sum from a straight line: \\(180\\)° − \\(148\\)° = \\(32\\)°, but a and b are not on one straight line.",
        "misconceptionId": "G6-ANGLESUM:d8-C"
      },
      {
        "text": "\\(106\\)°",
        "correct": false,
        "feedback": "Chose \\(106\\)°. Halved the sum, \\(148\\)° ÷ \\(2 = 74\\)°, then took that from a straight line: \\(180\\)° − \\(74\\)° = \\(106\\)°.",
        "misconceptionId": "G6-BISECT:d8-D"
      }
    ],
    "backward": "New in this chapter; no Stage 6 source covers angles on parallel lines.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-WRONGQ:d8-A",
        "description": "Chose \\(148\\)°",
        "rootCause": "Wrong Value Reported — Gave the sum of both angles as the answer, but \\(a + b = 148\\)° is the total, not a.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G6-ANGLESUM:d8-C",
        "description": "Chose \\(32\\)°",
        "rootCause": "Angle Total Used Wrongly (Line, Point, Triangle, Quadrilateral) — Subtracted the sum from a straight line: \\(180\\)° − \\(148\\)° = \\(32\\)°, but a and b are not on one straight line.",
        "remediation": "Angles on a straight line add to 180°, round a point to 360°, in a triangle to 180° and in a quadrilateral to 360°. Take every given angle off the right total."
      },
      {
        "misconceptionId": "G6-BISECT:d8-D",
        "description": "Chose \\(106\\)°",
        "rootCause": "Bisected Angle Halved or Doubled Wrongly (Angle Bisector) — Halved the sum, \\(148\\)° ÷ \\(2 = 74\\)°, then took that from a straight line: \\(180\\)° − \\(74\\)° = \\(106\\)°.",
        "remediation": "A bisector splits an angle into two equal halves: half = whole ÷ 2, and whole = half × 2. Check which one the question gives and which it asks for."
      }
    ]
  },
  {
    "itemId": "d9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Measuring and classifying angles",
    "question": "The inner scale shows \\(35\\)° and the outer \\(145\\)°. How big is this obtuse angle?",
    "options": [
      {
        "text": "\\(145\\)°",
        "correct": true,
        "feedback": "Correct. An obtuse angle is more than \\(90\\)°, and only the outer reading \\(145\\)° is, so the angle is \\(145\\)°."
      },
      {
        "text": "\\(110\\)°",
        "correct": false,
        "feedback": "Chose \\(110\\)°. Took the angle as the gap between the two scale readings: \\(145\\)° − \\(35\\)° = \\(110\\)°. The two numbers are one arm read on two scales, so the angle is one of them.",
        "misconceptionId": "G6-ANGLETYPE:d9-B"
      },
      {
        "text": "\\(35\\)°",
        "correct": false,
        "feedback": "Chose \\(35\\)°. Read the inner scale, which gives the acute reading: \\(180\\)° − \\(145\\)° = \\(35\\)°, and an obtuse angle is more than \\(90\\)°.",
        "misconceptionId": "G6-ANGLETYPE:d9-C"
      },
      {
        "text": "\\(215\\)°",
        "correct": false,
        "feedback": "Chose \\(215\\)°. Took obtuse to mean more than a straight angle, so added the inner reading to \\(180\\)°: \\(180\\)° + \\(35\\)° = \\(215\\)°.",
        "misconceptionId": "G6-ANGLETYPE:d9-D"
      }
    ],
    "backward": "6Gs5 from earlier years covers using a protractor to read an angle to the nearest degree.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-ANGLETYPE:d9-B",
        "description": "Chose \\(110\\)°",
        "rootCause": "Angle Type Misjudged (Acute, Obtuse, Reflex) — Took the angle as the gap between the two scale readings: \\(145\\)° − \\(35\\)° = \\(110\\)°.",
        "remediation": "The two numbers are one arm read on two scales, so the angle is one of them."
      },
      {
        "misconceptionId": "G6-ANGLETYPE:d9-C",
        "description": "Chose \\(35\\)°",
        "rootCause": "Angle Type Misjudged (Acute, Obtuse, Reflex) — Read the inner scale, which gives the acute reading: \\(180\\)° − \\(145\\)° = \\(35\\)°, and an obtuse angle is more than \\(90\\)°.",
        "remediation": "Acute is under 90°, right is 90°, obtuse is between 90° and 180°, straight is 180°, reflex is between 180° and 360°, complete is 360°."
      },
      {
        "misconceptionId": "G6-ANGLETYPE:d9-D",
        "description": "Chose \\(215\\)°",
        "rootCause": "Angle Type Misjudged (Acute, Obtuse, Reflex) — Took obtuse to mean more than a straight angle, so added the inner reading to \\(180\\)°: \\(180\\)° + \\(35\\)° = \\(215\\)°.",
        "remediation": "Acute is under 90°, right is 90°, obtuse is between 90° and 180°, straight is 180°, reflex is between 180° and 360°, complete is 360°."
      }
    ]
  },
  {
    "itemId": "d10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Constructions and drawing",
    "question": "Arcs of radius OP from O and P cross at Q. What size is ∠POQ?",
    "options": [
      {
        "text": "\\(90\\)°",
        "correct": false,
        "feedback": "Chose \\(90\\)°. Took the perpendicular construction for this one, but equal arcs from the ends of OP make a triangle, not a right angle.",
        "misconceptionId": "G6-CONSTRUCT:d10-A"
      },
      {
        "text": "\\(60\\)°",
        "correct": true,
        "feedback": "Correct. OP = OQ = PQ, so OPQ has three equal angles and each is \\(180\\)° ÷ \\(3 = 60\\)°."
      },
      {
        "text": "\\(30\\)°",
        "correct": false,
        "feedback": "Chose \\(30\\)°. Halved the angle: \\(60\\)° ÷ \\(2 = 30\\)°, but no bisector has been made here.",
        "misconceptionId": "G6-BISECT:d10-C"
      },
      {
        "text": "\\(45\\)°",
        "correct": false,
        "feedback": "Chose \\(45\\)°. Halved a right angle: \\(90\\)° ÷ \\(2 = 45\\)°, but this construction makes no right angle.",
        "misconceptionId": "G6-CONSTRUCT:d10-D"
      }
    ],
    "backward": "New in this chapter; no Stage 6 source covers compass constructions or that a triangle with three equal sides has three equal angles of \\(60\\)°.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-CONSTRUCT:d10-A",
        "description": "Chose \\(90\\)°",
        "rootCause": "Construction Step Misused (Compass Arcs on an Angle) — Took the perpendicular construction for this one, but equal arcs from the ends of OP make a triangle, not a right angle.",
        "remediation": "The compass point stays on the centre and the setting is the distance to the pencil. Equal arcs from both ends of a segment give 60°; wider equal arcs from two marks give a perpendicular or a bisector."
      },
      {
        "misconceptionId": "G6-BISECT:d10-C",
        "description": "Chose \\(30\\)°",
        "rootCause": "Bisected Angle Halved or Doubled Wrongly (Angle Bisector) — Halved the angle: \\(60\\)° ÷ \\(2 = 30\\)°, but no bisector has been made here.",
        "remediation": "A bisector splits an angle into two equal halves: half = whole ÷ 2, and whole = half × 2. Check which one the question gives and which it asks for."
      },
      {
        "misconceptionId": "G6-CONSTRUCT:d10-D",
        "description": "Chose \\(45\\)°",
        "rootCause": "Construction Step Misused (Compass Arcs on an Angle) — Halved a right angle: \\(90\\)° ÷ \\(2 = 45\\)°, but this construction makes no right angle.",
        "remediation": "The compass point stays on the centre and the setting is the distance to the pencil. Equal arcs from both ends of a segment give 60°; wider equal arcs from two marks give a perpendicular or a bisector."
      }
    ]
  },
  {
    "itemId": "d11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Angles at a point, on a line, in a triangle and in a quadrilateral",
    "question": "In quadrilateral ABCD, find \\(d\\).<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 276 234.443\" width=\"276\" height=\"234.443\" role=\"img\" aria-label=\"A quadrilateral ABCD, drawn with its vertices lettered in order; marked: 70° at A; 78° at B; 100° at C; d at D. The figure is not drawn to scale.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A quadrilateral ABCD, drawn with its vertices lettered in order; marked: 70° at A; 78° at B; 100° at C; d at D. The figure is not drawn to scale.</title>\n<line class=\"ray\" x1=\"60\" y1=\"174.443\" x2=\"216\" y2=\"174.443\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"216\" y1=\"174.443\" x2=\"191.674\" y2=\"60\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"191.674\" y1=\"60\" x2=\"100.495\" y2=\"63.184\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"100.495\" y1=\"63.184\" x2=\"60\" y2=\"174.443\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<text class=\"point-name\" x=\"48.218\" y=\"182.547\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"17\" font-weight=\"bold\" fill=\"#1f2937\">A</text>\n<text class=\"point-name\" x=\"227.369\" y=\"183.117\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"17\" font-weight=\"bold\" fill=\"#1f2937\">B</text>\n<text class=\"point-name\" x=\"200.97\" y=\"49.134\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"17\" font-weight=\"bold\" fill=\"#1f2937\">C</text>\n<text class=\"point-name\" x=\"91.859\" y=\"51.786\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"17\" font-weight=\"bold\" fill=\"#1f2937\">D</text>\n<path class=\"angle-arc\" d=\"M 87.3 174.443 A 27.3 27.3 0 0 0 69.337 148.79\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2\"/>\n<text class=\"angle-label\" x=\"99.337\" y=\"146.899\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">70°</text>\n<path class=\"angle-arc\" d=\"M 210.324 147.74 A 27.3 27.3 0 0 0 188.7 174.443\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2\"/>\n<text class=\"angle-label\" x=\"178.863\" y=\"144.37\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">78°</text>\n<path class=\"angle-arc\" d=\"M 164.391 60.953 A 27.3 27.3 0 0 0 197.35 86.703\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2\"/>\n<text class=\"angle-label\" x=\"161.407\" y=\"98.74\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">100°</text>\n<path class=\"angle-arc\" d=\"M 91.158 88.838 A 27.3 27.3 0 0 0 127.778 62.231\" fill=\"none\" stroke=\"#051230\" stroke-width=\"2.4\" stroke-dasharray=\"7 4\"/>\n<text class=\"angle-label\" x=\"125.241\" y=\"97.244\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">d</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(d = 78\\)°",
        "correct": false,
        "feedback": "Chose \\(d = 78\\)°. Gave \\(d\\) the same size as ∠B, as if facing corners of a quadrilateral were equal like opposite angles at crossing lines, but \\(70\\)° + \\(78\\)° + \\(100\\)° + \\(78\\)° = \\(326\\)°, not \\(360\\)°.",
        "misconceptionId": "G6-OPPOSITE:d11-A"
      },
      {
        "text": "\\(d = 80\\)°",
        "correct": false,
        "feedback": "Chose \\(d = 80\\)°. Treated \\(d\\) and the \\(100\\)° at C as angles on a straight line, \\(180\\)° − \\(100\\)° = \\(80\\)°, but they are two corners of the shape, and its four corners make \\(360\\)°.",
        "misconceptionId": "G6-ANGLESUM:d11-B"
      },
      {
        "text": "\\(d = 128\\)°",
        "correct": false,
        "feedback": "Chose \\(d = 128\\)°. Took the smaller digit from the larger in every column of \\(360\\)° − \\(248\\)°: \\(8 − 0 = 8\\), \\(6 − 4 = 2\\) and \\(3 − 2 = 1\\). The ones column needs a borrow, so \\(360\\)° − \\(248\\)° = \\(112\\)°.",
        "misconceptionId": "G6-COMPARE:d11-C"
      },
      {
        "text": "\\(d = 112\\)°",
        "correct": true,
        "feedback": "Correct. The angles of a quadrilateral sum to \\(360\\)°, so \\(d = 360\\)° − \\(70\\)° − \\(78\\)° − \\(100\\)° = \\(112\\)°."
      }
    ],
    "backward": "New in this chapter; no Stage 6 source covers a quadrilateral's \\(360\\)°.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-OPPOSITE:d11-A",
        "description": "Chose \\(d = 78\\)°",
        "rootCause": "Opposite and Neighbouring Angles Confused (Crossing Lines) — Gave \\(d\\) the same size as ∠B, as if facing corners of a quadrilateral were equal like opposite angles at crossing lines, but \\(70\\)° + \\(78\\)° + \\(100\\)° + \\(78\\)° = \\(326\\)°, not \\(360\\)°.",
        "remediation": "Where two lines cross, opposite angles are equal and neighbouring angles (sharing an arm on a straight line) add to 180°."
      },
      {
        "misconceptionId": "G6-ANGLESUM:d11-B",
        "description": "Chose \\(d = 80\\)°",
        "rootCause": "Angle Total Used Wrongly (Line, Point, Triangle, Quadrilateral) — Treated \\(d\\) and the \\(100\\)° at C as angles on a straight line, \\(180\\)° − \\(100\\)° = \\(80\\)°, but they are two corners of the shape, and its four corners make \\(360\\)°.",
        "remediation": "Angles on a straight line add to 180°, round a point to 360°, in a triangle to 180° and in a quadrilateral to 360°. Take every given angle off the right total."
      },
      {
        "misconceptionId": "G6-COMPARE:d11-C",
        "description": "Chose \\(d = 128\\)°",
        "rootCause": "Values Not Actually Compared — Took the smaller digit from the larger in every column of \\(360\\)° − \\(248\\)°: \\(8 − 0 = 8\\), \\(6 − 4 = 2\\) and \\(3 − 2 = 1\\).",
        "remediation": "The ones column needs a borrow, so \\(360\\)° − \\(248\\)° = \\(112\\)°."
      }
    ]
  },
  {
    "itemId": "d12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "AB and CD cross at O. OP bisects ∠AOC. ∠BOD = \\(82\\)°. What size is ∠AOP?",
    "options": [
      {
        "text": "∠AOP = \\(49\\)°",
        "correct": false,
        "feedback": "Chose ∠AOP = \\(49\\)°. Took ∠AOC as the angle next to ∠BOD on a line: \\(180\\)° − \\(82\\)° = \\(98\\)° and \\(98\\)° ÷ \\(2 = 49\\)°, but ∠AOC is opposite ∠BOD, so it is \\(82\\)°.",
        "misconceptionId": "G6-OPPOSITE:d12-A"
      },
      {
        "text": "∠AOP = \\(82\\)°",
        "correct": false,
        "feedback": "Chose ∠AOP = \\(82\\)°. Stopped at ∠AOC, the opposite angle, and did not halve it: OP splits the \\(82\\)° in two, \\(82\\)° ÷ \\(2 = 41\\)°.",
        "misconceptionId": "G6-BISECT:d12-B"
      },
      {
        "text": "∠AOP = \\(41\\)°",
        "correct": true,
        "feedback": "Correct. ∠AOC is opposite ∠BOD, so ∠AOC = \\(82\\)°, and OP halves it: \\(82\\)° ÷ \\(2 = 41\\)°."
      },
      {
        "text": "∠AOP = \\(139\\)°",
        "correct": false,
        "feedback": "Chose ∠AOP = \\(139\\)°. Halved the reflex angle around O outside ∠AOC: \\(360\\)° − \\(82\\)° = \\(278\\)° and \\(278\\)° ÷ \\(2 = 139\\)°, but OP lies inside ∠AOC, so ∠AOP = \\(41\\)°.",
        "misconceptionId": "G6-BISECT:d12-D"
      }
    ],
    "backward": "New in this chapter; no Stage 6 source covers opposite angles or a bisector.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-OPPOSITE:d12-A",
        "description": "Chose ∠AOP = \\(49\\)°",
        "rootCause": "Opposite and Neighbouring Angles Confused (Crossing Lines) — Took ∠AOC as the angle next to ∠BOD on a line: \\(180\\)° − \\(82\\)° = \\(98\\)° and \\(98\\)° ÷ \\(2 = 49\\)°, but ∠AOC is opposite ∠BOD, so it is \\(82\\)°.",
        "remediation": "Where two lines cross, opposite angles are equal and neighbouring angles (sharing an arm on a straight line) add to 180°."
      },
      {
        "misconceptionId": "G6-BISECT:d12-B",
        "description": "Chose ∠AOP = \\(82\\)°",
        "rootCause": "Bisected Angle Halved or Doubled Wrongly (Angle Bisector) — Stopped at ∠AOC, the opposite angle, and did not halve it: OP splits the \\(82\\)° in two, \\(82\\)° ÷ \\(2 = 41\\)°.",
        "remediation": "A bisector splits an angle into two equal halves: half = whole ÷ 2, and whole = half × 2. Check which one the question gives and which it asks for."
      },
      {
        "misconceptionId": "G6-BISECT:d12-D",
        "description": "Chose ∠AOP = \\(139\\)°",
        "rootCause": "Bisected Angle Halved or Doubled Wrongly (Angle Bisector) — Halved the reflex angle around O outside ∠AOC: \\(360\\)° − \\(82\\)° = \\(278\\)° and \\(278\\)° ÷ \\(2 = 139\\)°, but OP lies inside ∠AOC, so ∠AOP = \\(41\\)°.",
        "remediation": "A bisector splits an angle into two equal halves: half = whole ÷ 2, and whole = half × 2. Check which one the question gives and which it asks for."
      }
    ]
  },
  {
    "itemId": "d13",
    "order": 13,
    "cluster": "C1",
    "clusterName": "Points, lines and the language of angles",
    "question": "A curve starts and ends at P and crosses itself once. Which words describe it?",
    "options": [
      {
        "text": "Closed and simple",
        "correct": false,
        "feedback": "Chose Closed and simple. Called the curve simple without checking for the crossing; a curve that crosses itself is not simple.",
        "misconceptionId": "G6-OPPOSITE:d13-A"
      },
      {
        "text": "Open and not simple",
        "correct": false,
        "feedback": "Chose Open and not simple. Counted the crossing as a break in the curve, but it starts and ends at P, so it is closed.",
        "misconceptionId": "G6-OPPOSITE:d13-B"
      },
      {
        "text": "Open and simple",
        "correct": false,
        "feedback": "Chose Open and simple. Ignored both facts in the stem: it ends where it starts, so it is closed, and it crosses itself, so it is not simple.",
        "misconceptionId": "G6-OPPOSITE:d13-C"
      },
      {
        "text": "Closed and not simple",
        "correct": true,
        "feedback": "Correct. It ends where it starts, so it is closed, and it crosses itself, so it is not simple."
      }
    ],
    "backward": "New in this chapter; no Stage 6 source covers open, closed and simple curves.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-OPPOSITE:d13-A",
        "description": "Chose Closed and simple",
        "rootCause": "Opposite and Neighbouring Angles Confused (Crossing Lines) — Called the curve simple without checking for the crossing; a curve that crosses itself is not simple.",
        "remediation": "Where two lines cross, opposite angles are equal and neighbouring angles (sharing an arm on a straight line) add to 180°."
      },
      {
        "misconceptionId": "G6-OPPOSITE:d13-B",
        "description": "Chose Open and not simple",
        "rootCause": "Opposite and Neighbouring Angles Confused (Crossing Lines) — Counted the crossing as a break in the curve, but it starts and ends at P, so it is closed.",
        "remediation": "Where two lines cross, opposite angles are equal and neighbouring angles (sharing an arm on a straight line) add to 180°."
      },
      {
        "misconceptionId": "G6-OPPOSITE:d13-C",
        "description": "Chose Open and simple",
        "rootCause": "Opposite and Neighbouring Angles Confused (Crossing Lines) — Ignored both facts in the stem: it ends where it starts, so it is closed, and it crosses itself, so it is not simple.",
        "remediation": "Where two lines cross, opposite angles are equal and neighbouring angles (sharing an arm on a straight line) add to 180°."
      }
    ]
  },
  {
    "itemId": "d14",
    "order": 14,
    "cluster": "C4",
    "clusterName": "Intersecting, perpendicular and parallel lines",
    "question": "AB ⊥ CD at O. ∠AOP = \\(34\\)° with P inside ∠AOC. Find the size of ∠POC.",
    "options": [
      {
        "text": "\\(146\\)°",
        "correct": false,
        "feedback": "Chose \\(146\\)°. Took the perpendicular lines as a straight line: \\(180\\)° − \\(34\\)° = \\(146\\)°, instead of using the right angle \\(90\\)°.",
        "misconceptionId": "G6-PARPERP:d14-A"
      },
      {
        "text": "\\(124\\)°",
        "correct": false,
        "feedback": "Chose \\(124\\)°. Added the angles: \\(90\\)° + \\(34\\)° = \\(124\\)°, instead of taking \\(34\\)° away from ∠AOC.",
        "misconceptionId": "G6-WRONGOP:d14-B"
      },
      {
        "text": "\\(56\\)°",
        "correct": true,
        "feedback": "Correct. AB ⊥ CD makes ∠AOC = \\(90\\)°, so ∠POC = \\(90\\)° − \\(34\\)° = \\(56\\)°."
      },
      {
        "text": "\\(34\\)°",
        "correct": false,
        "feedback": "Chose \\(34\\)°. Repeated ∠AOP as if ∠POC were equal to it, but \\(34\\)° + \\(34\\)° = \\(68\\)°, not \\(90\\)°.",
        "misconceptionId": "G6-OPPOSITE:d14-D"
      }
    ],
    "backward": "New in this chapter; no Stage 6 source covers perpendicular lines.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-PARPERP:d14-A",
        "description": "Chose \\(146\\)°",
        "rootCause": "Parallel and Perpendicular Lines Confused — Took the perpendicular lines as a straight line: \\(180\\)° − \\(34\\)° = \\(146\\)°, instead of using the right angle \\(90\\)°.",
        "remediation": "Parallel lines never meet, however far they go (AB ∥ CD). Perpendicular lines meet at a right angle (AB ⊥ CD) and make four right angles where they cross."
      },
      {
        "misconceptionId": "G6-WRONGOP:d14-B",
        "description": "Chose \\(124\\)°",
        "rootCause": "Wrong Operation Substituted — Added the angles: \\(90\\)° + \\(34\\)° = \\(124\\)°, instead of taking \\(34\\)° away from ∠AOC.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G6-OPPOSITE:d14-D",
        "description": "Chose \\(34\\)°",
        "rootCause": "Opposite and Neighbouring Angles Confused (Crossing Lines) — Repeated ∠AOP as if ∠POC were equal to it, but \\(34\\)° + \\(34\\)° = \\(68\\)°, not \\(90\\)°.",
        "remediation": "Where two lines cross, opposite angles are equal and neighbouring angles (sharing an arm on a straight line) add to 180°."
      }
    ]
  },
  {
    "itemId": "d15",
    "order": 15,
    "cluster": "C2",
    "clusterName": "Measuring and classifying angles",
    "question": "Which list shows the angles in order, smallest first?",
    "options": [
      {
        "text": "\\(70\\)°, a right angle, \\(140\\)°",
        "correct": true,
        "feedback": "Correct. A right angle is \\(90\\)°, and \\(70\\)° \\(&lt;\\) \\(90\\)° \\(&lt;\\) \\(140\\)°, so smallest first is \\(70\\)°, a right angle, \\(140\\)°."
      },
      {
        "text": "\\(140\\)°, \\(70\\)°, a right angle",
        "correct": false,
        "feedback": "Chose \\(140\\)°, \\(70\\)°, a right angle. Compared only the first digits, \\(1\\), \\(7\\) and \\(9\\), so \\(140\\)° came first; but \\(140\\)° has three digits and is the largest of the three.",
        "misconceptionId": "G6-INCOMPLETE:d15-B"
      },
      {
        "text": "\\(70\\)°, \\(140\\)°, a right angle",
        "correct": false,
        "feedback": "Chose \\(70\\)°, \\(140\\)°, a right angle. Ordered the two angles given in degrees and put the right angle last because it had no number, though a right angle is \\(90\\)°, between \\(70\\)° and \\(140\\)°.",
        "misconceptionId": "G6-RIGHTASSUME:d15-C"
      },
      {
        "text": "\\(140\\)°, a right angle, \\(70\\)°",
        "correct": false,
        "feedback": "Chose \\(140\\)°, a right angle, \\(70\\)°. Ordered largest first instead of smallest first: \\(140\\)° \\(&gt;\\) \\(90\\)° \\(&gt;\\) \\(70\\)°.",
        "misconceptionId": "G6-WRONGOP:d15-D"
      }
    ],
    "backward": "6Gs5 from earlier years covers recognising acute and obtuse angles.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-INCOMPLETE:d15-B",
        "description": "Chose \\(140\\)°, \\(70\\)°, a right angle",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Compared only the first digits, \\(1\\), \\(7\\) and \\(9\\), so \\(140\\)° came first; but \\(140\\)° has three digits and is the largest of the three.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G6-RIGHTASSUME:d15-C",
        "description": "Chose \\(70\\)°, \\(140\\)°, a right angle",
        "rootCause": "Right Angle Taken Where None Is Given (Angle Total) — Ordered the two angles given in degrees and put the right angle last because it had no number, though a right angle is \\(90\\)°, between \\(70\\)° and \\(140\\)°.",
        "remediation": "Use a right angle only when the figure marks it or the words say perpendicular. A straight line is 180°, two right angles, not one."
      },
      {
        "misconceptionId": "G6-WRONGOP:d15-D",
        "description": "Chose \\(140\\)°, a right angle, \\(70\\)°",
        "rootCause": "Wrong Operation Substituted — Ordered largest first instead of smallest first: \\(140\\)° \\(&gt;\\) \\(90\\)° \\(&gt;\\) \\(70\\)°.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "d16",
    "order": 16,
    "cluster": "C5",
    "clusterName": "Constructions and drawing",
    "question": "Why is one setting kept for both arcs of a \\(60\\)° construction?",
    "options": [
      {
        "text": "A fixed setting makes the two arcs cross at a right angle",
        "correct": false,
        "feedback": "Chose A fixed setting makes the two arcs cross at a right angle. Mixed this up with the perpendicular construction, but equal arcs from O and P make a triangle with three equal sides, whose angles are \\(60\\)°, not \\(90\\)°.",
        "misconceptionId": "G6-CONSTRUCT:d16-A"
      },
      {
        "text": "Equal radii give three equal sides, so every angle is \\(60\\)°",
        "correct": true,
        "feedback": "Correct. The first arc, centred on O, cuts the arm at P; the second, centred on P with the same setting, crosses it at Q. So OP, OQ and PQ are equal, and the three equal angles of triangle OPQ are each \\(180\\)° ÷ \\(3 = 60\\)°."
      },
      {
        "text": "The second arc may take any setting; it is only for neatness",
        "correct": false,
        "feedback": "Chose The second arc may take any setting; it is only for neatness. Treated the setting as unimportant, but a new setting for the second arc makes PQ differ from OP and OQ, so ∠POQ is no longer \\(60\\)°.",
        "misconceptionId": "G6-CONSTRUCT:d16-C"
      },
      {
        "text": "A wider setting for both arcs gives a bigger angle",
        "correct": false,
        "feedback": "Chose A wider setting for both arcs gives a bigger angle. Read the setting as the size of the angle, but a wider setting for both arcs only makes a bigger triangle whose three sides are still equal, so ∠POQ stays \\(60\\)°.",
        "misconceptionId": "G6-CONSTRUCT:d16-D"
      }
    ],
    "backward": "New in this chapter; no Stage 6 source covers compass constructions or that a triangle with three equal sides has three equal angles of \\(60\\)°.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-CONSTRUCT:d16-A",
        "description": "Chose A fixed setting makes the two arcs cross at a right angle",
        "rootCause": "Construction Step Misused (Compass Arcs on an Angle) — Mixed this up with the perpendicular construction, but equal arcs from O and P make a triangle with three equal sides, whose angles are \\(60\\)°, not \\(90\\)°.",
        "remediation": "The compass point stays on the centre and the setting is the distance to the pencil. Equal arcs from both ends of a segment give 60°; wider equal arcs from two marks give a perpendicular or a bisector."
      },
      {
        "misconceptionId": "G6-CONSTRUCT:d16-C",
        "description": "Chose The second arc may take any setting; it is only for neatness",
        "rootCause": "Construction Step Misused (Compass Arcs on an Angle) — Treated the setting as unimportant, but a new setting for the second arc makes PQ differ from OP and OQ, so ∠POQ is no longer \\(60\\)°.",
        "remediation": "The compass point stays on the centre and the setting is the distance to the pencil. Equal arcs from both ends of a segment give 60°; wider equal arcs from two marks give a perpendicular or a bisector."
      },
      {
        "misconceptionId": "G6-CONSTRUCT:d16-D",
        "description": "Chose A wider setting for both arcs gives a bigger angle",
        "rootCause": "Construction Step Misused (Compass Arcs on an Angle) — Read the setting as the size of the angle, but a wider setting for both arcs only makes a bigger triangle whose three sides are still equal, so ∠POQ stays \\(60\\)°.",
        "remediation": "The compass point stays on the centre and the setting is the distance to the pencil. Equal arcs from both ends of a segment give 60°; wider equal arcs from two marks give a perpendicular or a bisector."
      }
    ]
  },
  {
    "itemId": "d17",
    "order": 17,
    "cluster": "C3",
    "clusterName": "Angles at a point, on a line, in a triangle and in a quadrilateral",
    "question": "Triangle: two equal angles a and a, third angle \\(44\\)°. Find the size of a.",
    "options": [
      {
        "text": "\\(a = 136\\)°",
        "correct": false,
        "feedback": "Chose \\(a = 136\\)°. Subtracted \\(44\\)° from \\(180\\)°, \\(180\\)° − \\(44\\)° = \\(136\\)°, and stopped before sharing it between the two equal angles.",
        "misconceptionId": "G6-ORDER:d17-A"
      },
      {
        "text": "\\(a = 92\\)°",
        "correct": false,
        "feedback": "Chose \\(a = 92\\)°. Took both equal angles to be \\(44\\)°, so \\(180\\)° − \\(44\\)° − \\(44\\)° = \\(92\\)°, instead of sharing what is left.",
        "misconceptionId": "G6-WRONGOP:d17-B"
      },
      {
        "text": "\\(a = 158\\)°",
        "correct": false,
        "feedback": "Chose \\(a = 158\\)°. Subtracted \\(44\\)° from \\(360\\)° and halved it: \\(360\\)° − \\(44\\)° = \\(316\\)°, and \\(316\\)° ÷ \\(2 = 158\\)°, but a triangle's angles make \\(180\\)°.",
        "misconceptionId": "G6-BISECT:d17-C"
      },
      {
        "text": "\\(a = 68\\)°",
        "correct": true,
        "feedback": "Correct. The two equal angles share \\(180\\)° − \\(44\\)° = \\(136\\)°, so \\(a = 136\\)° ÷ \\(2 = 68\\)°."
      }
    ],
    "backward": "The \\(180\\)° angle sum of a triangle is new in this chapter, as the Class VI book does not teach it, so it is declared an extension, not taken from 6Gs6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-ORDER:d17-A",
        "description": "Chose \\(a = 136\\)°",
        "rootCause": "Numbers Compared or Ordered Incorrectly — Subtracted \\(44\\)° from \\(180\\)°, \\(180\\)° − \\(44\\)° = \\(136\\)°, and stopped before sharing it between the two equal angles.",
        "remediation": "Compare the number of digits first, then the digits place by place from the left."
      },
      {
        "misconceptionId": "G6-WRONGOP:d17-B",
        "description": "Chose \\(a = 92\\)°",
        "rootCause": "Wrong Operation Substituted — Took both equal angles to be \\(44\\)°, so \\(180\\)° − \\(44\\)° − \\(44\\)° = \\(92\\)°, instead of sharing what is left.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G6-BISECT:d17-C",
        "description": "Chose \\(a = 158\\)°",
        "rootCause": "Bisected Angle Halved or Doubled Wrongly (Angle Bisector) — Subtracted \\(44\\)° from \\(360\\)° and halved it: \\(360\\)° − \\(44\\)° = \\(316\\)°, and \\(316\\)° ÷ \\(2 = 158\\)°, but a triangle's angles make \\(180\\)°.",
        "remediation": "A bisector splits an angle into two equal halves: half = whole ÷ 2, and whole = half × 2. Check which one the question gives and which it asks for."
      }
    ]
  },
  {
    "itemId": "d18",
    "order": 18,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "Triangle: its angles total \\(180\\)°. Quadrilateral: its angles total \\(180\\)°. Which claim needs correcting?",
    "options": [
      {
        "text": "Triangle: its total is \\(360\\)°",
        "correct": false,
        "feedback": "Chose Triangle: its total is \\(360\\)°. Doubled the triangle's total: \\(180\\)° × \\(2 = 360\\)°, but a triangle's \\(180\\)° is right and two triangles make \\(180\\)° + \\(180\\)° = \\(360\\)°.",
        "misconceptionId": "G6-BISECT:d18-A"
      },
      {
        "text": "Quadrilateral: its total is \\(360\\)°",
        "correct": true,
        "feedback": "Correct. A quadrilateral splits into two triangles, so its angles total \\(180\\)° + \\(180\\)° = \\(360\\)°; the triangle's \\(180\\)° is right."
      },
      {
        "text": "Both: each total is \\(360\\)°",
        "correct": false,
        "feedback": "Chose Both: each total is \\(360\\)°. Changed both totals to \\(360\\)°, but only the quadrilateral needs it: \\(180\\)° + \\(180\\)° = \\(360\\)°.",
        "misconceptionId": "G6-INCOMPLETE:d18-C"
      },
      {
        "text": "Neither: both totals are right",
        "correct": false,
        "feedback": "Chose Neither: both totals are right. Accepted both claims as written, but a quadrilateral is two triangles: \\(180\\)° × \\(2 = 360\\)°.",
        "misconceptionId": "G6-ANGLESUM:d18-D"
      }
    ],
    "backward": "The \\(180\\)° angle sum of a triangle is new in this chapter (the Class VI book does not teach it), so it is declared an extension; 6Gs6 is cited only for angles around a point; no Stage 6 source covers a quadrilateral's \\(360\\)°.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-BISECT:d18-A",
        "description": "Chose Triangle: its total is \\(360\\)°",
        "rootCause": "Bisected Angle Halved or Doubled Wrongly (Angle Bisector) — Doubled the triangle's total: \\(180\\)° × \\(2 = 360\\)°, but a triangle's \\(180\\)° is right and two triangles make \\(180\\)° + \\(180\\)° = \\(360\\)°.",
        "remediation": "A bisector splits an angle into two equal halves: half = whole ÷ 2, and whole = half × 2. Check which one the question gives and which it asks for."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:d18-C",
        "description": "Chose Both: each total is \\(360\\)°",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Changed both totals to \\(360\\)°, but only the quadrilateral needs it: \\(180\\)° + \\(180\\)° = \\(360\\)°.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G6-ANGLESUM:d18-D",
        "description": "Chose Neither: both totals are right",
        "rootCause": "Angle Total Used Wrongly (Line, Point, Triangle, Quadrilateral) — Accepted both claims as written, but a quadrilateral is two triangles: \\(180\\)° × \\(2 = 360\\)°.",
        "remediation": "Angles on a straight line add to 180°, round a point to 360°, in a triangle to 180° and in a quadrilateral to 360°. Take every given angle off the right total."
      }
    ]
  },
  {
    "itemId": "d19",
    "order": 19,
    "cluster": "C1",
    "clusterName": "Points, lines and the language of angles",
    "question": "Rails AB, CD never meet. Road PQ crosses both at \\(90\\)°. Which is true here?",
    "options": [
      {
        "text": "AB ∥ CD and PQ ⊥ AB",
        "correct": true,
        "feedback": "Correct. Rails that never meet are parallel, AB ∥ CD, and the road crossing at right angles is perpendicular, PQ ⊥ AB."
      },
      {
        "text": "AB ⊥ CD and PQ ∥ AB",
        "correct": false,
        "feedback": "Chose AB ⊥ CD and PQ ∥ AB. Swapped the two words: rails that never meet are parallel, and the road at right angles is perpendicular.",
        "misconceptionId": "G6-PARPERP:d19-B"
      },
      {
        "text": "AB ∥ CD and PQ ∥ AB",
        "correct": false,
        "feedback": "Chose AB ∥ CD and PQ ∥ AB. Called the road parallel to the rails, but a line crossing at right angles is perpendicular, not parallel.",
        "misconceptionId": "G6-PARPERP:d19-C"
      },
      {
        "text": "AB ⊥ CD and PQ ⊥ AB",
        "correct": false,
        "feedback": "Chose AB ⊥ CD and PQ ⊥ AB. Called the rails perpendicular, but lines that never meet are parallel, not at right angles.",
        "misconceptionId": "G6-PARPERP:d19-D"
      }
    ],
    "backward": "New in this chapter; no Stage 6 source covers parallel and perpendicular lines.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-PARPERP:d19-B",
        "description": "Chose AB ⊥ CD and PQ ∥ AB",
        "rootCause": "Parallel and Perpendicular Lines Confused — Swapped the two words: rails that never meet are parallel, and the road at right angles is perpendicular.",
        "remediation": "Parallel lines never meet, however far they go (AB ∥ CD). Perpendicular lines meet at a right angle (AB ⊥ CD) and make four right angles where they cross."
      },
      {
        "misconceptionId": "G6-PARPERP:d19-C",
        "description": "Chose AB ∥ CD and PQ ∥ AB",
        "rootCause": "Parallel and Perpendicular Lines Confused — Called the road parallel to the rails, but a line crossing at right angles is perpendicular, not parallel.",
        "remediation": "Parallel lines never meet, however far they go (AB ∥ CD). Perpendicular lines meet at a right angle (AB ⊥ CD) and make four right angles where they cross."
      },
      {
        "misconceptionId": "G6-PARPERP:d19-D",
        "description": "Chose AB ⊥ CD and PQ ⊥ AB",
        "rootCause": "Parallel and Perpendicular Lines Confused — Called the rails perpendicular, but lines that never meet are parallel, not at right angles.",
        "remediation": "Parallel lines never meet, however far they go (AB ∥ CD). Perpendicular lines meet at a right angle (AB ⊥ CD) and make four right angles where they cross."
      }
    ]
  },
  {
    "itemId": "d20",
    "order": 20,
    "cluster": "C4",
    "clusterName": "Intersecting, perpendicular and parallel lines",
    "question": "\\(a = 64\\)° in the figure, where the lines are parallel. Find the size of c.<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 365.271 284.503\" width=\"365.271\" height=\"284.503\" role=\"img\" aria-label=\"Two parallel lines, each marked with a single arrow, are cut by a straight line at P on the upper parallel and Q on the lower; marked: a to the right of P; b to the right of Q; c above Q. The figure is not drawn to scale.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>Two parallel lines, each marked with a single arrow, are cut by a straight line at P on the upper parallel and Q on the lower; marked: a to the right of P; b to the right of Q; c above Q. The figure is not drawn to scale.</title>\n<line class=\"ray\" x1=\"133.671\" y1=\"91.552\" x2=\"305.271\" y2=\"91.552\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"60\" y1=\"192.952\" x2=\"231.6\" y2=\"192.952\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"122.876\" y1=\"224.503\" x2=\"242.395\" y2=\"60\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<text class=\"point-name\" x=\"227.155\" y=\"106.632\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"17\" font-weight=\"bold\" fill=\"#1f2937\">P</text>\n<text class=\"point-name\" x=\"153.484\" y=\"208.032\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"17\" font-weight=\"bold\" fill=\"#1f2937\">Q</text>\n<path class=\"par-mark\" d=\"M 212.857 87.418 L 219.471 91.552 L 212.857 95.685\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/>\n<path class=\"par-mark\" d=\"M 139.185 188.818 L 145.8 192.952 L 139.185 197.085\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/>\n<path class=\"angle-arc\" d=\"M 246.771 91.552 A 27.3 27.3 0 0 0 235.518 69.465\" fill=\"none\" stroke=\"#051230\" stroke-width=\"2.4\" stroke-dasharray=\"7 4\"/>\n<text class=\"angle-label\" x=\"256.783\" y=\"72.54\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">a</text>\n<path class=\"angle-arc\" d=\"M 173.1 192.952 A 27.3 27.3 0 0 0 161.847 170.865\" fill=\"none\" stroke=\"#051230\" stroke-width=\"2.4\" stroke-dasharray=\"7 4\"/>\n<text class=\"angle-label\" x=\"183.112\" y=\"173.94\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">b</text>\n<path class=\"angle-arc\" d=\"M 161.847 170.865 A 27.3 27.3 0 0 0 118.5 192.952\" fill=\"none\" stroke=\"#051230\" stroke-width=\"2.4\" stroke-dasharray=\"7 4\"/>\n<text class=\"angle-label\" x=\"126.829\" y=\"155.718\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">c</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(90\\)°",
        "correct": false,
        "feedback": "Chose \\(90\\)°. Shared the straight line at Q equally between b and c: \\(180\\)° ÷ \\(2 = 90\\)°, as if c matched b instead of making \\(180\\)° with it.",
        "misconceptionId": "G6-ANGLESUM:d20-A"
      },
      {
        "text": "\\(64\\)°",
        "correct": false,
        "feedback": "Chose \\(64\\)°. Stopped after the first fact: found \\(b = 64\\)° and gave it as c, forgetting \\(b + c = 180\\)°.",
        "misconceptionId": "G6-INCOMPLETE:d20-B"
      },
      {
        "text": "\\(116\\)°",
        "correct": true,
        "feedback": "Correct. Same-position angles are equal, so \\(b = a = 64\\)°. Then \\(c = 180\\)° − \\(64\\)° = \\(116\\)°."
      },
      {
        "text": "\\(26\\)°",
        "correct": false,
        "feedback": "Chose \\(26\\)°. Subtracted from a right angle: \\(90\\)° − \\(64\\)° = \\(26\\)°, instead of from the straight line's \\(180\\)°.",
        "misconceptionId": "G6-RIGHTASSUME:d20-D"
      }
    ],
    "backward": "New in this chapter; no Stage 6 source covers angles on parallel lines or on a straight line.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-ANGLESUM:d20-A",
        "description": "Chose \\(90\\)°",
        "rootCause": "Angle Total Used Wrongly (Line, Point, Triangle, Quadrilateral) — Shared the straight line at Q equally between b and c: \\(180\\)° ÷ \\(2 = 90\\)°, as if c matched b instead of making \\(180\\)° with it.",
        "remediation": "Angles on a straight line add to 180°, round a point to 360°, in a triangle to 180° and in a quadrilateral to 360°. Take every given angle off the right total."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:d20-B",
        "description": "Chose \\(64\\)°",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Stopped after the first fact: found \\(b = 64\\)° and gave it as c, forgetting \\(b + c = 180\\)°.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G6-RIGHTASSUME:d20-D",
        "description": "Chose \\(26\\)°",
        "rootCause": "Right Angle Taken Where None Is Given (Angle Total) — Subtracted from a right angle: \\(90\\)° − \\(64\\)° = \\(26\\)°, instead of from the straight line's \\(180\\)°.",
        "remediation": "Use a right angle only when the figure marks it or the words say perpendicular. A straight line is 180°, two right angles, not one."
      }
    ]
  },
  {
    "itemId": "d21",
    "order": 21,
    "cluster": "C2",
    "clusterName": "Measuring and classifying angles",
    "question": "A straight angle is folded into four equal parts. How big are three parts together?",
    "options": [
      {
        "text": "\\(45\\)°",
        "correct": false,
        "feedback": "Chose \\(45\\)°. Found one part and stopped: \\(180\\)° ÷ \\(4 = 45\\)°, but three parts are needed.",
        "misconceptionId": "G6-BISECT:d21-A"
      },
      {
        "text": "\\(60\\)°",
        "correct": false,
        "feedback": "Chose \\(60\\)°. Divided by the three parts asked about, not the four parts made: \\(180\\)° ÷ \\(3 = 60\\)°.",
        "misconceptionId": "G6-BISECT:d21-B"
      },
      {
        "text": "\\(180\\)°",
        "correct": false,
        "feedback": "Chose \\(180\\)°. Counted all four parts instead of three: \\(4 × 45\\)° = \\(180\\)°.",
        "misconceptionId": "G6-BISECT:d21-C"
      },
      {
        "text": "\\(135\\)°",
        "correct": true,
        "feedback": "Correct. Each part is \\(180\\)° ÷ \\(4 = 45\\)°, so three parts make \\(3 × 45\\)° = \\(135\\)°."
      }
    ],
    "backward": "New in this chapter; no Stage 6 source covers paper folding of angles.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-BISECT:d21-A",
        "description": "Chose \\(45\\)°",
        "rootCause": "Bisected Angle Halved or Doubled Wrongly (Angle Bisector) — Found one part and stopped: \\(180\\)° ÷ \\(4 = 45\\)°, but three parts are needed.",
        "remediation": "A bisector splits an angle into two equal halves: half = whole ÷ 2, and whole = half × 2. Check which one the question gives and which it asks for."
      },
      {
        "misconceptionId": "G6-BISECT:d21-B",
        "description": "Chose \\(60\\)°",
        "rootCause": "Bisected Angle Halved or Doubled Wrongly (Angle Bisector) — Divided by the three parts asked about, not the four parts made: \\(180\\)° ÷ \\(3 = 60\\)°.",
        "remediation": "A bisector splits an angle into two equal halves: half = whole ÷ 2, and whole = half × 2. Check which one the question gives and which it asks for."
      },
      {
        "misconceptionId": "G6-BISECT:d21-C",
        "description": "Chose \\(180\\)°",
        "rootCause": "Bisected Angle Halved or Doubled Wrongly (Angle Bisector) — Counted all four parts instead of three: \\(4 × 45\\)° = \\(180\\)°.",
        "remediation": "A bisector splits an angle into two equal halves: half = whole ÷ 2, and whole = half × 2. Check which one the question gives and which it asks for."
      }
    ]
  },
  {
    "itemId": "d22",
    "order": 22,
    "cluster": "C5",
    "clusterName": "Constructions and drawing",
    "question": "Which facts are enough to make exactly one quadrilateral?",
    "options": [
      {
        "text": "Four sides only",
        "correct": false,
        "feedback": "Chose Four sides only. Counted the four sides as complete, but four hinged sides can lean into many different quadrilaterals.",
        "misconceptionId": "G6-ANGLESUM:d22-A"
      },
      {
        "text": "Four angles only",
        "correct": false,
        "feedback": "Chose Four angles only. Counted the four angles as complete, but four angles leave every side length free, so many different quadrilaterals fit.",
        "misconceptionId": "G6-ANGLESUM:d22-B"
      },
      {
        "text": "Three sides in a row and the two angles between them",
        "correct": true,
        "feedback": "Correct. Three sides in a row and the two angles between them fix every corner, so only one quadrilateral fits."
      },
      {
        "text": "Three sides only",
        "correct": false,
        "feedback": "Chose Three sides only. Used three sides as if they closed a shape, but the fourth side and the angles are still free.",
        "misconceptionId": "G6-REPEAT:d22-D"
      }
    ],
    "backward": "6Gs3 from earlier years covers the sides and angles of a quadrilateral, but no Stage 6 source covers the least information to draw one; new in this chapter.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-ANGLESUM:d22-A",
        "description": "Chose Four sides only",
        "rootCause": "Angle Total Used Wrongly (Line, Point, Triangle, Quadrilateral) — Counted the four sides as complete, but four hinged sides can lean into many different quadrilaterals.",
        "remediation": "Angles on a straight line add to 180°, round a point to 360°, in a triangle to 180° and in a quadrilateral to 360°. Take every given angle off the right total."
      },
      {
        "misconceptionId": "G6-ANGLESUM:d22-B",
        "description": "Chose Four angles only",
        "rootCause": "Angle Total Used Wrongly (Line, Point, Triangle, Quadrilateral) — Counted the four angles as complete, but four angles leave every side length free, so many different quadrilaterals fit.",
        "remediation": "Angles on a straight line add to 180°, round a point to 360°, in a triangle to 180° and in a quadrilateral to 360°. Take every given angle off the right total."
      },
      {
        "misconceptionId": "G6-REPEAT:d22-D",
        "description": "Chose Three sides only",
        "rootCause": "Repeating Pattern Position Miscounted — Used three sides as if they closed a shape, but the fourth side and the angles are still free.",
        "remediation": "Divide the position by the length of the group; the remainder says how far into the next group to count (remainder 0 means the last item)."
      }
    ]
  },
  {
    "itemId": "d23",
    "order": 23,
    "cluster": "C3",
    "clusterName": "Angles at a point, on a line, in a triangle and in a quadrilateral",
    "question": "Two angles on a straight line: a + (\\(a + 24\\)°) = \\(180\\)°. Find the value of a.",
    "options": [
      {
        "text": "\\(a = 78\\)°",
        "correct": true,
        "feedback": "Correct. Take \\(24\\)° from \\(180\\)° to leave \\(156\\)° for the two equal a's, so \\(a = 156\\)° ÷ \\(2 = 78\\)°."
      },
      {
        "text": "\\(a = 156\\)°",
        "correct": false,
        "feedback": "Chose \\(a = 156\\)°. Subtracted \\(24\\)° from \\(180\\)°, \\(180\\)° − \\(24\\)° = \\(156\\)°, and stopped before sharing it between the two a's.",
        "misconceptionId": "G6-ORDER:d23-B"
      },
      {
        "text": "\\(a = 90\\)°",
        "correct": false,
        "feedback": "Chose \\(a = 90\\)°. Halved \\(180\\)° and ignored the extra \\(24\\)°: \\(180\\)° ÷ \\(2 = 90\\)°, but the second angle is \\(a + 24\\)°.",
        "misconceptionId": "G6-BISECT:d23-C"
      },
      {
        "text": "\\(a = 168\\)°",
        "correct": false,
        "feedback": "Chose \\(a = 168\\)°. Subtracted \\(24\\)° from \\(360\\)° and halved it: \\(360\\)° − \\(24\\)° = \\(336\\)°, and \\(336\\)° ÷ \\(2 = 168\\)°, but a straight line makes \\(180\\)°.",
        "misconceptionId": "G6-BISECT:d23-D"
      }
    ],
    "backward": "From Chapter 7, solving an equation for a letter; new in this chapter; no Stage 6 source covers a straight line's \\(180\\)°.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-ORDER:d23-B",
        "description": "Chose \\(a = 156\\)°",
        "rootCause": "Numbers Compared or Ordered Incorrectly — Subtracted \\(24\\)° from \\(180\\)°, \\(180\\)° − \\(24\\)° = \\(156\\)°, and stopped before sharing it between the two a's.",
        "remediation": "Compare the number of digits first, then the digits place by place from the left."
      },
      {
        "misconceptionId": "G6-BISECT:d23-C",
        "description": "Chose \\(a = 90\\)°",
        "rootCause": "Bisected Angle Halved or Doubled Wrongly (Angle Bisector) — Halved \\(180\\)° and ignored the extra \\(24\\)°: \\(180\\)° ÷ \\(2 = 90\\)°, but the second angle is \\(a + 24\\)°.",
        "remediation": "A bisector splits an angle into two equal halves: half = whole ÷ 2, and whole = half × 2. Check which one the question gives and which it asks for."
      },
      {
        "misconceptionId": "G6-BISECT:d23-D",
        "description": "Chose \\(a = 168\\)°",
        "rootCause": "Bisected Angle Halved or Doubled Wrongly (Angle Bisector) — Subtracted \\(24\\)° from \\(360\\)° and halved it: \\(360\\)° − \\(24\\)° = \\(336\\)°, and \\(336\\)° ÷ \\(2 = 168\\)°, but a straight line makes \\(180\\)°.",
        "remediation": "A bisector splits an angle into two equal halves: half = whole ÷ 2, and whole = half × 2. Check which one the question gives and which it asks for."
      }
    ]
  },
  {
    "itemId": "d24",
    "order": 24,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "Straight line: \\(a + b = 180\\)°. Claim: \"\\(a = b\\) always.\" Which reply is correct?",
    "options": [
      {
        "text": "Yes: \\(90\\)° and \\(90\\)° make a straight line",
        "correct": false,
        "feedback": "Chose Yes: \\(90\\)° and \\(90\\)° make a straight line. Tested one pair that works and stopped: \\(90\\)° + \\(90\\)° = \\(180\\)°, but \\(70\\)° + \\(110\\)° = \\(180\\)° is a pair that is not equal.",
        "misconceptionId": "G6-PAIRS:d24-A"
      },
      {
        "text": "No: \\(70\\)° and \\(110\\)° make a straight line",
        "correct": true,
        "feedback": "Correct. \\(70\\)° + \\(110\\)° = \\(180\\)°, so they make a straight line yet are not equal."
      },
      {
        "text": "No: \\(70\\)° and \\(70\\)° make a straight line",
        "correct": false,
        "feedback": "Chose No: \\(70\\)° and \\(70\\)° make a straight line. Added the two \\(70\\)° angles: \\(70\\)° + \\(70\\)° = \\(140\\)°, which is not \\(180\\)°, so they do not make a line.",
        "misconceptionId": "G6-ANGLESUM:d24-C"
      },
      {
        "text": "Yes: they add to \\(180\\)°, so each is \\(90\\)°",
        "correct": false,
        "feedback": "Chose Yes: they add to \\(180\\)°, so each is \\(90\\)°. Divided \\(180\\)° by \\(2\\) as if the two angles must match: \\(180\\)° ÷ \\(2 = 90\\)°, but \\(70\\)° + \\(110\\)° = \\(180\\)° also works.",
        "misconceptionId": "G6-OTHER:d24-D"
      }
    ],
    "backward": "New in this chapter; no Stage 6 source covers a straight line's \\(180\\)°.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-PAIRS:d24-A",
        "description": "Chose Yes: \\(90\\)° and \\(90\\)° make a straight line",
        "rootCause": "Adding in a Good Order Not Used (Method Choice) — Tested one pair that works and stopped: \\(90\\)° + \\(90\\)° = \\(180\\)°, but \\(70\\)° + \\(110\\)° = \\(180\\)° is a pair that is not equal.",
        "remediation": "Look for numbers that make 10 or 100 together and add those first; pick the method that suits the numbers."
      },
      {
        "misconceptionId": "G6-ANGLESUM:d24-C",
        "description": "Chose No: \\(70\\)° and \\(70\\)° make a straight line",
        "rootCause": "Angle Total Used Wrongly (Line, Point, Triangle, Quadrilateral) — Added the two \\(70\\)° angles: \\(70\\)° + \\(70\\)° = \\(140\\)°, which is not \\(180\\)°, so they do not make a line.",
        "remediation": "Angles on a straight line add to 180°, round a point to 360°, in a triangle to 180° and in a quadrilateral to 360°. Take every given angle off the right total."
      },
      {
        "misconceptionId": "G6-OTHER:d24-D",
        "description": "Chose Yes: they add to \\(180\\)°, so each is \\(90\\)°",
        "rootCause": "Not Yet Grouped (Grade 6) — Divided \\(180\\)° by \\(2\\) as if the two angles must match: \\(180\\)° ÷ \\(2 = 90\\)°, but \\(70\\)° + \\(110\\)° = \\(180\\)° also works.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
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
    "question": "Page edge AB meets BC at \\(90\\)° but never meets CD. Which is true here?",
    "options": [
      {
        "text": "AB ∥ CD, and AB, BC are not perpendicular",
        "correct": false,
        "feedback": "Chose AB ∥ CD, and AB, BC are not perpendicular. Took perpendicular lines to need a full crossing like a plus sign, so a corner where AB and BC only meet did not count; meeting at \\(90\\)° is enough.",
        "misconceptionId": "G6-PARPERP:r1-A"
      },
      {
        "text": "AB ∥ CD and AB ⊥ BC",
        "correct": true,
        "feedback": "Correct. AB and CD never meet, so AB ∥ CD; AB and BC meet at \\(90\\)°, so AB ⊥ BC."
      },
      {
        "text": "AB ⊥ CD and AB ∥ BC",
        "correct": false,
        "feedback": "Chose AB ⊥ CD and AB ∥ BC. Swapped the two words, calling the edges that meet at B parallel and the edges that never meet perpendicular.",
        "misconceptionId": "G6-PARPERP:r1-C"
      },
      {
        "text": "AB ⊥ BC, and AB, CD are not parallel",
        "correct": false,
        "feedback": "Chose AB ⊥ BC, and AB, CD are not parallel. Treated the page edges as segments that stop at the corners, and so as unable to be parallel; segments that never meet however far they are extended are parallel too.",
        "misconceptionId": "G6-RAYLINE:r1-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for naming parallel and perpendicular lines by symbol.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-PARPERP:r1-A",
        "description": "Chose AB ∥ CD, and AB, BC are not perpendicular",
        "rootCause": "Parallel and Perpendicular Lines Confused — Took perpendicular lines to need a full crossing like a plus sign, so a corner where AB and BC only meet did not count; meeting at \\(90\\)° is enough.",
        "remediation": "Parallel lines never meet, however far they go (AB ∥ CD). Perpendicular lines meet at a right angle (AB ⊥ CD) and make four right angles where they cross."
      },
      {
        "misconceptionId": "G6-PARPERP:r1-C",
        "description": "Chose AB ⊥ CD and AB ∥ BC",
        "rootCause": "Parallel and Perpendicular Lines Confused — Swapped the two words, calling the edges that meet at B parallel and the edges that never meet perpendicular.",
        "remediation": "Parallel lines never meet, however far they go (AB ∥ CD). Perpendicular lines meet at a right angle (AB ⊥ CD) and make four right angles where they cross."
      },
      {
        "misconceptionId": "G6-RAYLINE:r1-D",
        "description": "Chose AB ⊥ BC, and AB, CD are not parallel",
        "rootCause": "Ray, Line and Segment Confused (End Points of a Shape) — Treated the page edges as segments that stop at the corners, and so as unable to be parallel; segments that never meet however far they are extended are parallel too.",
        "remediation": "A segment stops at both end points, a ray starts at one point and goes on forever one way, a line goes on forever both ways. A closed curve has no ends."
      }
    ]
  },
  {
    "itemId": "r2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Intersecting, perpendicular and parallel lines",
    "question": "The figure shows a road crossing two parallel railway tracks. Find the size of \\(x\\).<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 365.271 295.685\" width=\"365.271\" height=\"295.685\" role=\"img\" aria-label=\"Two parallel lines, each marked with a single arrow, are cut by a straight line at P on the upper parallel and Q on the lower; marked: 54° upper left at P; x lower left at Q. The figure is not drawn to scale.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>Two parallel lines, each marked with a single arrow, are cut by a straight line at P on the upper parallel and Q on the lower; marked: 54° upper left at P; x lower left at Q. The figure is not drawn to scale.</title>\n<line class=\"ray\" x1=\"60\" y1=\"91.552\" x2=\"231.6\" y2=\"91.552\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"133.671\" y1=\"192.952\" x2=\"305.271\" y2=\"192.952\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"242.395\" y1=\"224.503\" x2=\"122.876\" y2=\"60\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<text class=\"point-name\" x=\"138.116\" y=\"106.632\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"17\" font-weight=\"bold\" fill=\"#1f2937\">P</text>\n<text class=\"point-name\" x=\"211.788\" y=\"208.032\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"17\" font-weight=\"bold\" fill=\"#1f2937\">Q</text>\n<path class=\"par-mark\" d=\"M 139.185 87.418 L 145.8 91.552 L 139.185 95.685\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/>\n<path class=\"par-mark\" d=\"M 212.857 188.818 L 219.471 192.952 L 212.857 197.085\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/>\n<path class=\"angle-arc\" d=\"M 129.753 69.465 A 27.3 27.3 0 0 0 118.5 91.552\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2\"/>\n<text class=\"angle-label\" x=\"102.772\" y=\"69.628\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">54°</text>\n<path class=\"angle-arc\" d=\"M 192.171 192.952 A 27.3 27.3 0 0 0 235.518 215.038\" fill=\"none\" stroke=\"#051230\" stroke-width=\"2.4\" stroke-dasharray=\"7 4\"/>\n<text class=\"angle-label\" x=\"200.5\" y=\"230.185\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">x</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(x = 54\\)°",
        "correct": false,
        "feedback": "Chose \\(x = 54\\)°. Stopped after one step: found the angle at the lower track in the same position as \\(54\\)°, then gave it as \\(x\\), though \\(x\\) makes a straight line with it.",
        "misconceptionId": "G6-ANGLESUM:r2-A"
      },
      {
        "text": "\\(x = 134\\)°",
        "correct": false,
        "feedback": "Chose \\(x = 134\\)°. Took the smaller digit from the larger in each column of \\(180\\)° − \\(54\\)°: \\(4 − 0 = 4\\) and \\(8 − 5 = 3\\), giving \\(134\\)°. The ones column needs a borrow, so \\(x = 180\\)° − \\(54\\)° = \\(126\\)°.",
        "misconceptionId": "G6-COMPARE:r2-B"
      },
      {
        "text": "\\(x = 72\\)°",
        "correct": false,
        "feedback": "Chose \\(x = 72\\)°. Subtracted \\(54\\)° twice: \\(180\\)° − \\(54\\)° = \\(126\\)°, then \\(126\\)° − \\(54\\)° = \\(72\\)°, taking the angle in the same position away a second time.",
        "misconceptionId": "G6-DOUBLE:r2-C"
      },
      {
        "text": "\\(x = 126\\)°",
        "correct": true,
        "feedback": "Correct. The angle upper left at Q, above the lower track and left of the road, is in the same position as \\(54\\)°, so it is \\(54\\)°. \\(x\\) is on a straight line with it, so \\(x = 180\\)° − \\(54\\)° = \\(126\\)°."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for a parallel-line fact followed by a straight-line sum.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-ANGLESUM:r2-A",
        "description": "Chose \\(x = 54\\)°",
        "rootCause": "Angle Total Used Wrongly (Line, Point, Triangle, Quadrilateral) — Stopped after one step: found the angle at the lower track in the same position as \\(54\\)°, then gave it as \\(x\\), though \\(x\\) makes a straight line with it.",
        "remediation": "Angles on a straight line add to 180°, round a point to 360°, in a triangle to 180° and in a quadrilateral to 360°. Take every given angle off the right total."
      },
      {
        "misconceptionId": "G6-COMPARE:r2-B",
        "description": "Chose \\(x = 134\\)°",
        "rootCause": "Values Not Actually Compared — Took the smaller digit from the larger in each column of \\(180\\)° − \\(54\\)°: \\(4 − 0 = 4\\) and \\(8 − 5 = 3\\), giving \\(134\\)°.",
        "remediation": "The ones column needs a borrow, so \\(x = 180\\)° − \\(54\\)° = \\(126\\)°."
      },
      {
        "misconceptionId": "G6-DOUBLE:r2-C",
        "description": "Chose \\(x = 72\\)°",
        "rootCause": "Number Counted Twice or Left Out — Subtracted \\(54\\)° twice: \\(180\\)° − \\(54\\)° = \\(126\\)°, then \\(126\\)° − \\(54\\)° = \\(72\\)°, taking the angle in the same position away a second time.",
        "remediation": "Tick each number as you use it, so every number is used exactly once."
      }
    ]
  },
  {
    "itemId": "r3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Measuring and classifying angles",
    "question": "A fan of \\(12\\) equal folds opens to \\(180\\)°. What angle do \\(5\\) folds make?",
    "options": [
      {
        "text": "\\(15\\)°",
        "correct": false,
        "feedback": "Chose \\(15\\)°. Worked out a single fold, \\(180\\)° ÷ \\(12 = 15\\)°, and gave that, though the question asks for \\(5\\) folds together.",
        "misconceptionId": "G6-WRONGQ:r3-A"
      },
      {
        "text": "\\(20\\)°",
        "correct": false,
        "feedback": "Chose \\(20\\)°. Added the \\(5\\) folds on to one fold's size instead of taking \\(5\\) lots of it: \\(15\\)° + \\(5\\)° = \\(20\\)°, but \\(5\\) folds make \\(5 × 15\\)° = \\(75\\)°.",
        "misconceptionId": "G6-BISECT:r3-B"
      },
      {
        "text": "\\(75\\)°",
        "correct": true,
        "feedback": "Correct. Each fold is \\(180\\)° ÷ \\(12 = 15\\)°, so \\(5\\) folds make \\(5 × 15\\)° = \\(75\\)°."
      },
      {
        "text": "\\(105\\)°",
        "correct": false,
        "feedback": "Chose \\(105\\)°. Found the other folds instead of the \\(5\\) asked for: \\(12 − 5 = 7\\) folds, and \\(7 × 15\\)° = \\(105\\)°.",
        "misconceptionId": "G6-BISECT:r3-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for folding a straight angle into equal parts and taking several of them.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-WRONGQ:r3-A",
        "description": "Chose \\(15\\)°",
        "rootCause": "Wrong Value Reported — Worked out a single fold, \\(180\\)° ÷ \\(12 = 15\\)°, and gave that, though the question asks for \\(5\\) folds together.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G6-BISECT:r3-B",
        "description": "Chose \\(20\\)°",
        "rootCause": "Bisected Angle Halved or Doubled Wrongly (Angle Bisector) — Added the \\(5\\) folds on to one fold's size instead of taking \\(5\\) lots of it: \\(15\\)° + \\(5\\)° = \\(20\\)°, but \\(5\\) folds make \\(5 × 15\\)° = \\(75\\)°.",
        "remediation": "A bisector splits an angle into two equal halves: half = whole ÷ 2, and whole = half × 2. Check which one the question gives and which it asks for."
      },
      {
        "misconceptionId": "G6-BISECT:r3-D",
        "description": "Chose \\(105\\)°",
        "rootCause": "Bisected Angle Halved or Doubled Wrongly (Angle Bisector) — Found the other folds instead of the \\(5\\) asked for: \\(12 − 5 = 7\\) folds, and \\(7 × 15\\)° = \\(105\\)°.",
        "remediation": "A bisector splits an angle into two equal halves: half = whole ÷ 2, and whole = half × 2. Check which one the question gives and which it asks for."
      }
    ]
  },
  {
    "itemId": "r4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Constructions and drawing",
    "question": "Quadrilateral ABCD: AB and BC are known. What more makes only one shape possible?",
    "options": [
      {
        "text": "CD, ∠B and ∠C",
        "correct": true,
        "feedback": "Correct. AB, BC and CD are three sides in a row, and ∠B and ∠C are the two angles between them, so A, B, C and D are all fixed and DA only joins D to A."
      },
      {
        "text": "CD and ∠D",
        "correct": false,
        "feedback": "Chose CD and ∠D. Picked an angle at the far end, but ∠D is not between two known sides: with ∠B and ∠C free, the chain AB, BC, CD can still bend at B and at C, so D can sit in many places.",
        "misconceptionId": "G6-ORDER:r4-B"
      },
      {
        "text": "CD and ∠B",
        "correct": false,
        "feedback": "Chose CD and ∠B. Fixed the corner between AB and BC, but nothing fixes the turn at C, so CD can swing round C and D can sit in many places.",
        "misconceptionId": "G6-TURNS:r4-C"
      },
      {
        "text": "∠B and the perimeter",
        "correct": false,
        "feedback": "Chose ∠B and the perimeter. Used a total of the sides in place of the sides, but a fixed total for CD and DA can be shared out in many ways, so D is not fixed.",
        "misconceptionId": "G6-OTHER:r4-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the least information to make one quadrilateral.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-ORDER:r4-B",
        "description": "Chose CD and ∠D",
        "rootCause": "Numbers Compared or Ordered Incorrectly — Picked an angle at the far end, but ∠D is not between two known sides: with ∠B and ∠C free, the chain AB, BC, CD can still bend at B and at C, so D can sit in many places.",
        "remediation": "Compare the number of digits first, then the digits place by place from the left."
      },
      {
        "misconceptionId": "G6-TURNS:r4-C",
        "description": "Chose CD and ∠B",
        "rootCause": "Turn Given the Wrong Number of Degrees (Angle of a Turn) — Fixed the corner between AB and BC, but nothing fixes the turn at C, so CD can swing round C and D can sit in many places.",
        "remediation": "A full turn is 360°, a half turn 180°, a quarter turn 90°, a three-quarter turn 270°. A minute hand turns 6° a minute, an hour hand 30° an hour, clockwise."
      },
      {
        "misconceptionId": "G6-OTHER:r4-D",
        "description": "Chose ∠B and the perimeter",
        "rootCause": "Not Yet Grouped (Grade 6) — Used a total of the sides in place of the sides, but a fixed total for CD and DA can be shared out in many ways, so D is not fixed.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "r5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Angles at a point, on a line, in a triangle and in a quadrilateral",
    "question": "On straight line AOB, ∠BOC = b and ∠AOC = \\(b + 36\\)°. Find the size of ∠BOC.",
    "options": [
      {
        "text": "∠BOC = \\(108\\)°",
        "correct": false,
        "feedback": "Chose ∠BOC = \\(108\\)°. Added \\(36\\)° to \\(180\\)° instead of taking it away: \\(180\\)° + \\(36\\)° = \\(216\\)°, and \\(216\\)° ÷ \\(2 = 108\\)°, which is the larger angle ∠AOC, not ∠BOC.",
        "misconceptionId": "G6-OPSWAP:r5-A"
      },
      {
        "text": "∠BOC = \\(72\\)°",
        "correct": true,
        "feedback": "Correct. \\(b + b + 36\\)° = \\(180\\)°, so \\(2b = 180\\)° − \\(36\\)° = \\(144\\)°, and ∠BOC = \\(b = 144\\)° ÷ \\(2 = 72\\)°."
      },
      {
        "text": "∠BOC = \\(54\\)°",
        "correct": false,
        "feedback": "Chose ∠BOC = \\(54\\)°. Halved \\(180\\)° before dealing with the \\(36\\)°: \\(180\\)° ÷ \\(2 = 90\\)°, then \\(90\\)° − \\(36\\)° = \\(54\\)°; but then ∠AOC = \\(54\\)° + \\(36\\)° = \\(90\\)°, and \\(54\\)° + \\(90\\)° = \\(144\\)°, not \\(180\\)°.",
        "misconceptionId": "G6-BISECT:r5-C"
      },
      {
        "text": "∠BOC = \\(27\\)°",
        "correct": false,
        "feedback": "Chose ∠BOC = \\(27\\)°. Used \\(90\\)° as the total for a straight line, as if AOB were a right angle: \\(90\\)° − \\(36\\)° = \\(54\\)°, and \\(54\\)° ÷ \\(2 = 27\\)°.",
        "misconceptionId": "G6-RIGHTASSUME:r5-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding two angles on a straight line when one is a fixed amount larger.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-OPSWAP:r5-A",
        "description": "Chose ∠BOC = \\(108\\)°",
        "rootCause": "Wrong Operation Substituted — Added \\(36\\)° to \\(180\\)° instead of taking it away: \\(180\\)° + \\(36\\)° = \\(216\\)°, and \\(216\\)° ÷ \\(2 = 108\\)°, which is the larger angle ∠AOC, not ∠BOC.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G6-BISECT:r5-C",
        "description": "Chose ∠BOC = \\(54\\)°",
        "rootCause": "Bisected Angle Halved or Doubled Wrongly (Angle Bisector) — Halved \\(180\\)° before dealing with the \\(36\\)°: \\(180\\)° ÷ \\(2 = 90\\)°, then \\(90\\)° − \\(36\\)° = \\(54\\)°; but then ∠AOC = \\(54\\)° + \\(36\\)° = \\(90\\)°, and \\(54\\)° + \\(90\\)° = \\(144\\)°, not \\(180\\)°.",
        "remediation": "A bisector splits an angle into two equal halves: half = whole ÷ 2, and whole = half × 2. Check which one the question gives and which it asks for."
      },
      {
        "misconceptionId": "G6-RIGHTASSUME:r5-D",
        "description": "Chose ∠BOC = \\(27\\)°",
        "rootCause": "Right Angle Taken Where None Is Given (Angle Total) — Used \\(90\\)° as the total for a straight line, as if AOB were a right angle: \\(90\\)° − \\(36\\)° = \\(54\\)°, and \\(54\\)° ÷ \\(2 = 27\\)°.",
        "remediation": "Use a right angle only when the figure marks it or the words say perpendicular. A straight line is 180°, two right angles, not one."
      }
    ]
  },
  {
    "itemId": "r6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "In the figure, which possible pair of values shows that \\(x\\) need not equal \\(y\\)?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 271.478 278.751\" width=\"271.478\" height=\"278.751\" role=\"img\" aria-label=\"2 straight lines through the point O, so 4 rays in all, named OA, OC, OB, OD; marked: x between the first and second rays; y between the second and third rays. The figure is not drawn to scale.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>2 straight lines through the point O, so 4 rays in all, named OA, OC, OB, OD; marked: x between the first and second rays; y between the second and third rays. The figure is not drawn to scale.</title>\n<line class=\"ray\" x1=\"135.739\" y1=\"139.376\" x2=\"211.478\" y2=\"111.809\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"135.739\" y1=\"139.376\" x2=\"121.743\" y2=\"60\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"135.739\" y1=\"139.376\" x2=\"60\" y2=\"166.942\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"135.739\" y1=\"139.376\" x2=\"149.735\" y2=\"218.751\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<text class=\"point-name\" x=\"223.694\" y=\"107.362\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"17\" font-weight=\"bold\" fill=\"#1f2937\">A</text>\n<text class=\"point-name\" x=\"119.486\" y=\"47.197\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"17\" font-weight=\"bold\" fill=\"#1f2937\">C</text>\n<text class=\"point-name\" x=\"47.784\" y=\"171.389\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"17\" font-weight=\"bold\" fill=\"#1f2937\">B</text>\n<text class=\"point-name\" x=\"151.993\" y=\"231.554\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"17\" font-weight=\"bold\" fill=\"#1f2937\">D</text>\n<text class=\"point-name\" x=\"145.196\" y=\"144.836\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"17\" font-weight=\"bold\" fill=\"#1f2937\">O</text>\n<path class=\"angle-arc\" d=\"M 161.393 130.038 A 27.3 27.3 0 0 0 130.999 112.49\" fill=\"none\" stroke=\"#051230\" stroke-width=\"2.4\" stroke-dasharray=\"7 4\"/>\n<text class=\"angle-label\" x=\"156.696\" y=\"103.078\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">x</text>\n<path class=\"angle-arc\" d=\"M 130.999 112.49 A 27.3 27.3 0 0 0 110.086 148.713\" fill=\"none\" stroke=\"#051230\" stroke-width=\"2.4\" stroke-dasharray=\"7 4\"/>\n<text class=\"angle-label\" x=\"99.378\" y=\"118.382\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">y</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(x = 53\\)°, \\(y = 127\\)°",
        "correct": true,
        "feedback": "Correct. \\(x\\) and \\(y\\) lie on the straight line AB, so \\(x + y = 180\\)°; here \\(53\\)° + \\(127\\)° = \\(180\\)°, and \\(53\\)° is not \\(127\\)°."
      },
      {
        "text": "\\(x = 120\\)°, \\(y = 80\\)°",
        "correct": false,
        "feedback": "Chose \\(x = 120\\)°, \\(y = 80\\)°. Checked only that the two values differ and not that they fit the figure: \\(120\\)° + \\(80\\)° = \\(200\\)°, but \\(x\\) and \\(y\\) sit on the straight line AB, so they total \\(180\\)°.",
        "misconceptionId": "G6-INCOMPLETE:r6-B"
      },
      {
        "text": "\\(x = 90\\)°, \\(y = 90\\)°",
        "correct": false,
        "feedback": "Chose \\(x = 90\\)°, \\(y = 90\\)°. Tested a pair that fits and stopped there: \\(90\\)° + \\(90\\)° = \\(180\\)° on the line AB, but those two are equal, so they show nothing against the claim.",
        "misconceptionId": "G6-COUNTEREX:r6-C"
      },
      {
        "text": "\\(x = 62\\)°, \\(y = 28\\)°",
        "correct": false,
        "feedback": "Chose \\(x = 62\\)°, \\(y = 28\\)°. Made \\(x\\) and \\(y\\) fill a right angle: \\(62\\)° + \\(28\\)° = \\(90\\)°, but angles on the straight line AB total \\(180\\)°, so this pair cannot be \\(x\\) and \\(y\\).",
        "misconceptionId": "G6-RIGHTASSUME:r6-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for testing a claim about every case.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-INCOMPLETE:r6-B",
        "description": "Chose \\(x = 120\\)°, \\(y = 80\\)°",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Checked only that the two values differ and not that they fit the figure: \\(120\\)° + \\(80\\)° = \\(200\\)°, but \\(x\\) and \\(y\\) sit on the straight line AB, so they total \\(180\\)°.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G6-COUNTEREX:r6-C",
        "description": "Chose \\(x = 90\\)°, \\(y = 90\\)°",
        "rootCause": "Claim Accepted Without Checking It — Tested a pair that fits and stopped there: \\(90\\)° + \\(90\\)° = \\(180\\)° on the line AB, but those two are equal, so they show nothing against the claim.",
        "remediation": "To show a claim is wrong, find one number that fits the start of the claim but breaks the end of it."
      },
      {
        "misconceptionId": "G6-RIGHTASSUME:r6-D",
        "description": "Chose \\(x = 62\\)°, \\(y = 28\\)°",
        "rootCause": "Right Angle Taken Where None Is Given (Angle Total) — Made \\(x\\) and \\(y\\) fill a right angle: \\(62\\)° + \\(28\\)° = \\(90\\)°, but angles on the straight line AB total \\(180\\)°, so this pair cannot be \\(x\\) and \\(y\\).",
        "remediation": "Use a right angle only when the figure marks it or the words say perpendicular. A straight line is 180°, two right angles, not one."
      }
    ]
  },
  {
    "itemId": "r7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Points, lines and the language of angles",
    "question": "Straw AB = \\(12\\) cm has mid-point O; D halves OB. How long is DB?",
    "options": [
      {
        "text": "DB = \\(6\\) cm",
        "correct": false,
        "feedback": "Chose DB = \\(6\\) cm. Halved the straw once, \\(12 ÷ 2 = 6\\), and stopped at OB instead of halving OB again.",
        "misconceptionId": "G6-OPSWAP:r7-A"
      },
      {
        "text": "DB = \\(12\\) cm",
        "correct": false,
        "feedback": "Chose DB = \\(12\\) cm. Gave the length of the whole straw AB, though D and B are both on OB, which is only half of it.",
        "misconceptionId": "G6-BISECT:r7-B"
      },
      {
        "text": "DB = \\(4\\) cm",
        "correct": false,
        "feedback": "Chose DB = \\(4\\) cm. Took the two points O and D as cutting the straw into three equal pieces, \\(12 ÷ 3 = 4\\), but O cuts it in half and D halves only OB.",
        "misconceptionId": "G6-CONSTRUCT:r7-C"
      },
      {
        "text": "DB = \\(3\\) cm",
        "correct": true,
        "feedback": "Correct. O is the mid-point, so OB = \\(12 ÷ 2 = 6\\) cm; D halves OB, so DB = \\(6 ÷ 2 = 3\\) cm."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for halving a length twice through two mid-points.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-OPSWAP:r7-A",
        "description": "Chose DB = \\(6\\) cm",
        "rootCause": "Wrong Operation Substituted — Halved the straw once, \\(12 ÷ 2 = 6\\), and stopped at OB instead of halving OB again.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G6-BISECT:r7-B",
        "description": "Chose DB = \\(12\\) cm",
        "rootCause": "Bisected Angle Halved or Doubled Wrongly (Angle Bisector) — Gave the length of the whole straw AB, though D and B are both on OB, which is only half of it.",
        "remediation": "A bisector splits an angle into two equal halves: half = whole ÷ 2, and whole = half × 2. Check which one the question gives and which it asks for."
      },
      {
        "misconceptionId": "G6-CONSTRUCT:r7-C",
        "description": "Chose DB = \\(4\\) cm",
        "rootCause": "Construction Step Misused (Compass Arcs on an Angle) — Took the two points O and D as cutting the straw into three equal pieces, \\(12 ÷ 3 = 4\\), but O cuts it in half and D halves only OB.",
        "remediation": "The compass point stays on the centre and the setting is the distance to the pencil. Equal arcs from both ends of a segment give 60°; wider equal arcs from two marks give a perpendicular or a bisector."
      }
    ]
  },
  {
    "itemId": "r8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Intersecting, perpendicular and parallel lines",
    "question": "Two lines cross. The two obtuse angles total \\(272\\)°. Find an acute angle.",
    "options": [
      {
        "text": "\\(88\\)°",
        "correct": false,
        "feedback": "Chose \\(88\\)°. Subtracted the total from a complete turn, \\(360\\)° − \\(272\\)° = \\(88\\)°, and stopped: \\(88\\)° is both acute angles together, not one of them.",
        "misconceptionId": "G6-TURNS:r8-A"
      },
      {
        "text": "\\(68\\)°",
        "correct": false,
        "feedback": "Chose \\(68\\)°. Divided the total among all four angles: \\(272\\)° ÷ \\(4 = 68\\)°, though \\(272\\)° is the sum of the two obtuse angles only.",
        "misconceptionId": "G6-ANGLETYPE:r8-B"
      },
      {
        "text": "\\(44\\)°",
        "correct": true,
        "feedback": "Correct. The obtuse angles are opposite, so equal: \\(272\\)° ÷ \\(2 = 136\\)° each. An acute angle is on a straight line with one of them, so it is \\(180\\)° − \\(136\\)° = \\(44\\)°."
      },
      {
        "text": "\\(46\\)°",
        "correct": false,
        "feedback": "Chose \\(46\\)°. Subtracted a right angle from one obtuse angle: \\(272\\)° ÷ \\(2 = 136\\)°, then \\(136\\)° − \\(90\\)° = \\(46\\)°, but the acute angle makes \\(180\\)° with it, not \\(90\\)°.",
        "misconceptionId": "G6-RIGHTASSUME:r8-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for halving the sum of two opposite angles, then using a straight line.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-TURNS:r8-A",
        "description": "Chose \\(88\\)°",
        "rootCause": "Turn Given the Wrong Number of Degrees (Angle of a Turn) — Subtracted the total from a complete turn, \\(360\\)° − \\(272\\)° = \\(88\\)°, and stopped: \\(88\\)° is both acute angles together, not one of them.",
        "remediation": "A full turn is 360°, a half turn 180°, a quarter turn 90°, a three-quarter turn 270°. A minute hand turns 6° a minute, an hour hand 30° an hour, clockwise."
      },
      {
        "misconceptionId": "G6-ANGLETYPE:r8-B",
        "description": "Chose \\(68\\)°",
        "rootCause": "Angle Type Misjudged (Acute, Obtuse, Reflex) — Divided the total among all four angles: \\(272\\)° ÷ \\(4 = 68\\)°, though \\(272\\)° is the sum of the two obtuse angles only.",
        "remediation": "Acute is under 90°, right is 90°, obtuse is between 90° and 180°, straight is 180°, reflex is between 180° and 360°, complete is 360°."
      },
      {
        "misconceptionId": "G6-RIGHTASSUME:r8-D",
        "description": "Chose \\(46\\)°",
        "rootCause": "Right Angle Taken Where None Is Given (Angle Total) — Subtracted a right angle from one obtuse angle: \\(272\\)° ÷ \\(2 = 136\\)°, then \\(136\\)° − \\(90\\)° = \\(46\\)°, but the acute angle makes \\(180\\)° with it, not \\(90\\)°.",
        "remediation": "Use a right angle only when the figure marks it or the words say perpendicular. A straight line is 180°, two right angles, not one."
      }
    ]
  },
  {
    "itemId": "r9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Measuring and classifying angles",
    "question": "∠POQ is acute. A protractor shows \\(25\\)° and \\(155\\)°. How big is ∠POQ?",
    "options": [
      {
        "text": "\\(155\\)°",
        "correct": false,
        "feedback": "Chose \\(155\\)°. Read the scale that gives the obtuse reading, but \\(155\\)° − \\(90\\)° = \\(65\\)° more than a right angle, so it cannot be ∠POQ.",
        "misconceptionId": "G6-RIGHTASSUME:r9-A"
      },
      {
        "text": "\\(65\\)°",
        "correct": false,
        "feedback": "Chose \\(65\\)°. Worked out how far the \\(25\\)° reading falls below a right angle, \\(90\\)° − \\(25\\)° = \\(65\\)°, instead of choosing between the two readings.",
        "misconceptionId": "G6-RIGHTASSUME:r9-B"
      },
      {
        "text": "\\(180\\)°",
        "correct": false,
        "feedback": "Chose \\(180\\)°. Added the two readings, \\(25\\)° + \\(155\\)° = \\(180\\)°, as if ∠POQ took in both scales; they are one arm read on two scales.",
        "misconceptionId": "G6-ANGLENAME:r9-C"
      },
      {
        "text": "\\(25\\)°",
        "correct": true,
        "feedback": "Correct. Acute means less than a right angle, under \\(90\\)°, and of \\(25\\)° and \\(155\\)° only \\(25\\)° is, so ∠POQ = \\(25\\)°."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for choosing the protractor reading that fits an obtuse angle.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-RIGHTASSUME:r9-A",
        "description": "Chose \\(155\\)°",
        "rootCause": "Right Angle Taken Where None Is Given (Angle Total) — Read the scale that gives the obtuse reading, but \\(155\\)° − \\(90\\)° = \\(65\\)° more than a right angle, so it cannot be ∠POQ.",
        "remediation": "Use a right angle only when the figure marks it or the words say perpendicular. A straight line is 180°, two right angles, not one."
      },
      {
        "misconceptionId": "G6-RIGHTASSUME:r9-B",
        "description": "Chose \\(65\\)°",
        "rootCause": "Right Angle Taken Where None Is Given (Angle Total) — Worked out how far the \\(25\\)° reading falls below a right angle, \\(90\\)° − \\(25\\)° = \\(65\\)°, instead of choosing between the two readings.",
        "remediation": "Use a right angle only when the figure marks it or the words say perpendicular. A straight line is 180°, two right angles, not one."
      },
      {
        "misconceptionId": "G6-ANGLENAME:r9-C",
        "description": "Chose \\(180\\)°",
        "rootCause": "Angle Named With the Wrong Vertex (Middle Letter) — Added the two readings, \\(25\\)° + \\(155\\)° = \\(180\\)°, as if ∠POQ took in both scales; they are one arm read on two scales.",
        "remediation": "In ∠ABC the middle letter B is the vertex and BA, BC are the arms. The two arm letters may be swapped, but the vertex always stays in the middle."
      }
    ]
  },
  {
    "itemId": "r10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Constructions and drawing",
    "question": "A, P, B lie on CD, with PA = PB. Which arcs give PQ ⊥ CD?",
    "options": [
      {
        "text": "Equal arcs from A and B, narrower than PA, crossing at Q",
        "correct": false,
        "feedback": "Chose Equal arcs from A and B, narrower than PA, crossing at Q. Took any equal setting as enough, but A and B are two lots of PA apart, so two arcs narrower than PA cannot reach each other and never cross.",
        "misconceptionId": "G6-CONSTRUCT:r10-A"
      },
      {
        "text": "Arcs of two different settings from A and B, crossing at Q",
        "correct": false,
        "feedback": "Chose Arcs of two different settings from A and B, crossing at Q. Changed the setting between the two arcs, but unequal arcs cross nearer one of A and B, so Q lies off the line through P that is perpendicular to CD.",
        "misconceptionId": "G6-CONSTRUCT:r10-B"
      },
      {
        "text": "Equal arcs from A and B, wider than PA, crossing at Q",
        "correct": true,
        "feedback": "Correct. Equal arcs from A and B, wider than PA, cross at a point Q equally far from A and B; P is also equally far from A and B, so PQ is perpendicular to CD."
      },
      {
        "text": "Arcs of radius PA from P and from A, crossing at Q",
        "correct": false,
        "feedback": "Chose Arcs of radius PA from P and from A, crossing at Q. Mixed in the \\(60\\)° construction: PA = PQ = AQ gives three equal sides, so ∠QPA = \\(60\\)°, not \\(90\\)°.",
        "misconceptionId": "G6-CONSTRUCT:r10-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the next step of the perpendicular at a point on a line.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-CONSTRUCT:r10-A",
        "description": "Chose Equal arcs from A and B, narrower than PA, crossing at Q",
        "rootCause": "Construction Step Misused (Compass Arcs on an Angle) — Took any equal setting as enough, but A and B are two lots of PA apart, so two arcs narrower than PA cannot reach each other and never cross.",
        "remediation": "The compass point stays on the centre and the setting is the distance to the pencil. Equal arcs from both ends of a segment give 60°; wider equal arcs from two marks give a perpendicular or a bisector."
      },
      {
        "misconceptionId": "G6-CONSTRUCT:r10-B",
        "description": "Chose Arcs of two different settings from A and B, crossing at Q",
        "rootCause": "Construction Step Misused (Compass Arcs on an Angle) — Changed the setting between the two arcs, but unequal arcs cross nearer one of A and B, so Q lies off the line through P that is perpendicular to CD.",
        "remediation": "The compass point stays on the centre and the setting is the distance to the pencil. Equal arcs from both ends of a segment give 60°; wider equal arcs from two marks give a perpendicular or a bisector."
      },
      {
        "misconceptionId": "G6-CONSTRUCT:r10-D",
        "description": "Chose Arcs of radius PA from P and from A, crossing at Q",
        "rootCause": "Construction Step Misused (Compass Arcs on an Angle) — Mixed in the \\(60\\)° construction: PA = PQ = AQ gives three equal sides, so ∠QPA = \\(60\\)°, not \\(90\\)°.",
        "remediation": "The compass point stays on the centre and the setting is the distance to the pencil. Equal arcs from both ends of a segment give 60°; wider equal arcs from two marks give a perpendicular or a bisector."
      }
    ]
  },
  {
    "itemId": "r11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Angles at a point, on a line, in a triangle and in a quadrilateral",
    "question": "Triangle OPQ: ∠O = \\(116\\)°, ∠P = ∠Q. Find the size of ∠Q.",
    "options": [
      {
        "text": "∠Q = \\(58\\)°",
        "correct": false,
        "feedback": "Chose ∠Q = \\(58\\)°. Halved the given angle, \\(116\\)° ÷ \\(2 = 58\\)°, as if ∠O were the amount that ∠P and ∠Q share; but \\(116\\)° + \\(58\\)° + \\(58\\)° = \\(232\\)°, not \\(180\\)°.",
        "misconceptionId": "G6-BISECT:r11-A"
      },
      {
        "text": "∠Q = \\(32\\)°",
        "correct": true,
        "feedback": "Correct. ∠P and ∠Q share \\(180\\)° − \\(116\\)° = \\(64\\)°, so ∠Q = \\(64\\)° ÷ \\(2 = 32\\)°."
      },
      {
        "text": "∠Q = \\(38\\)°",
        "correct": false,
        "feedback": "Chose ∠Q = \\(38\\)°. Took the smaller digit from the larger in the ones column of \\(180\\)° − \\(116\\)°: \\(6 − 0 = 6\\), then \\(8 − 1 = 7\\) and \\(1 − 1 = 0\\), giving \\(76\\)°, and \\(76\\)° ÷ \\(2 = 38\\)°. With the borrow, \\(180\\)° − \\(116\\)° = \\(64\\)° and ∠Q = \\(32\\)°.",
        "misconceptionId": "G6-COMPARE:r11-C"
      },
      {
        "text": "∠Q = \\(64\\)°",
        "correct": false,
        "feedback": "Chose ∠Q = \\(64\\)°. Found what ∠P and ∠Q make together, \\(180\\)° − \\(116\\)° = \\(64\\)°, and gave all of it to ∠Q, leaving nothing for ∠P.",
        "misconceptionId": "G6-OTHER:r11-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding two equal angles of a triangle.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-BISECT:r11-A",
        "description": "Chose ∠Q = \\(58\\)°",
        "rootCause": "Bisected Angle Halved or Doubled Wrongly (Angle Bisector) — Halved the given angle, \\(116\\)° ÷ \\(2 = 58\\)°, as if ∠O were the amount that ∠P and ∠Q share; but \\(116\\)° + \\(58\\)° + \\(58\\)° = \\(232\\)°, not \\(180\\)°.",
        "remediation": "A bisector splits an angle into two equal halves: half = whole ÷ 2, and whole = half × 2. Check which one the question gives and which it asks for."
      },
      {
        "misconceptionId": "G6-COMPARE:r11-C",
        "description": "Chose ∠Q = \\(38\\)°",
        "rootCause": "Values Not Actually Compared — Took the smaller digit from the larger in the ones column of \\(180\\)° − \\(116\\)°: \\(6 − 0 = 6\\), then \\(8 − 1 = 7\\) and \\(1 − 1 = 0\\), giving \\(76\\)°, and \\(76\\)° ÷ \\(2 = 38\\)°.",
        "remediation": "With the borrow, \\(180\\)° − \\(116\\)° = \\(64\\)° and ∠Q = \\(32\\)°."
      },
      {
        "misconceptionId": "G6-OTHER:r11-D",
        "description": "Chose ∠Q = \\(64\\)°",
        "rootCause": "Not Yet Grouped (Grade 6) — Found what ∠P and ∠Q make together, \\(180\\)° − \\(116\\)° = \\(64\\)°, and gave all of it to ∠Q, leaving nothing for ∠P.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "r12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "A learner writes: triangle angles total \\(360\\)°; quadrilateral angles total \\(360\\)°. Which total needs changing?",
    "options": [
      {
        "text": "Triangle: change it to \\(180\\)°",
        "correct": true,
        "feedback": "Correct. The angles of a triangle total \\(180\\)°, not \\(360\\)°; a quadrilateral splits into two triangles, \\(180\\)° + \\(180\\)° = \\(360\\)°, so its total is right."
      },
      {
        "text": "Triangle: change it to \\(270\\)°",
        "correct": false,
        "feedback": "Chose Triangle: change it to \\(270\\)°. Built the triangle's total from three right angles, \\(3 × 90\\)° = \\(270\\)°, but the angles of a triangle total \\(180\\)°.",
        "misconceptionId": "G6-RIGHTASSUME:r12-B"
      },
      {
        "text": "Both: change each to \\(180\\)°",
        "correct": false,
        "feedback": "Chose Both: change each to \\(180\\)°. Gave every shape the straight line's \\(180\\)°, but only the triangle's angles total \\(180\\)°; the quadrilateral's total \\(180\\)° × \\(2 = 360\\)°.",
        "misconceptionId": "G6-INCOMPLETE:r12-C"
      },
      {
        "text": "Quadrilateral: change it to \\(180\\)°",
        "correct": false,
        "feedback": "Chose Quadrilateral: change it to \\(180\\)°. Swapped the two totals, giving the quadrilateral a triangle's \\(180\\)°, but a quadrilateral splits into two triangles, so its angles total \\(180\\)° + \\(180\\)° = \\(360\\)°.",
        "misconceptionId": "G6-ANGLESUM:r12-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for correcting a false angle total for a triangle or a quadrilateral.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-RIGHTASSUME:r12-B",
        "description": "Chose Triangle: change it to \\(270\\)°",
        "rootCause": "Right Angle Taken Where None Is Given (Angle Total) — Built the triangle's total from three right angles, \\(3 × 90\\)° = \\(270\\)°, but the angles of a triangle total \\(180\\)°.",
        "remediation": "Use a right angle only when the figure marks it or the words say perpendicular. A straight line is 180°, two right angles, not one."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:r12-C",
        "description": "Chose Both: change each to \\(180\\)°",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Gave every shape the straight line's \\(180\\)°, but only the triangle's angles total \\(180\\)°; the quadrilateral's total \\(180\\)° × \\(2 = 360\\)°.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G6-ANGLESUM:r12-D",
        "description": "Chose Quadrilateral: change it to \\(180\\)°",
        "rootCause": "Angle Total Used Wrongly (Line, Point, Triangle, Quadrilateral) — Swapped the two totals, giving the quadrilateral a triangle's \\(180\\)°, but a quadrilateral splits into two triangles, so its angles total \\(180\\)° + \\(180\\)° = \\(360\\)°.",
        "remediation": "Angles on a straight line add to 180°, round a point to 360°, in a triangle to 180° and in a quadrilateral to 360°. Take every given angle off the right total."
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
  title: "Lines and Angles — Advanced Core",
  subtitle: "Grade 6 · Level 2 · Advanced Core",
  description: "Points, lines and the language of angles, measuring and classifying angles, angles at a point, on a line, in a triangle and in a quadrilateral, intersecting, perpendicular and parallel lines, constructions, and synthesis — warm-up, diagnostic, and spaced recheck for advanced core.",
  clusterNames: CLUSTER_NAMES,
  gateReviewHTML: "<p><strong>Warm-up done.</strong> This level goes one step further than Level 1: the same six topics, with bigger numbers and more questions that need two steps. It is untimed. Write your working on paper before you choose. You do not need a calculator, and you may not use one.</p><p>You will meet all six topics, mixed together. Take your time.</p>",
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
