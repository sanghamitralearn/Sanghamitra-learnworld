// Angles, Triangles and Constructions — Grade 7, Level 2 (Advanced Core).
// Warm-up, diagnostic and spaced recheck items, converted from
// ch07-angles-triangles-constructions-level-2.json (v4 text bank) by seed/tools/convertG7Json.js.
// Run with: node seed/mathSeedG7Ch7AnglesTrianglesConstructionsL2.js
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const MathChapter = require('../model/MathChapter');
const MathQuestion = require('../model/MathQuestion');

const GRADE = "grade-7";
const GRADE_LABEL = "Grade 7";
const CHAPTER_SLUG = "ch-7-angles-triangles-constructions";
const CHAPTER_NAME = "Angles, Triangles and Constructions";
const LEVEL = 2;

const CLUSTER_NAMES = {
  "C1": "Angle pairs and angles on a line",
  "C2": "Parallel lines and a transversal",
  "C3": "Angles in a triangle",
  "C4": "Sides, altitudes and medians",
  "C5": "Congruent triangles",
  "C6": "Constructions"
};

const warmupItems = [
  {
    "itemId": "w1",
    "order": 1,
    "cluster": "C1",
    "clusterName": "Angle pairs and angles on a line",
    "question": "AB and CD cross at point O. ∠AOC is \\(46^{\\circ}\\). Find ∠BOD.",
    "options": [
      {
        "text": "\\(134^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(134^{\\circ}\\). Subtracted from \\(180\\) \\((180 − 46 = 134)\\), which gives an angle next to ∠AOC on a line; ∠BOD is across the crossing from it, so it equals it, \\(46^{\\circ}\\).",
        "misconceptionId": "G7-OPPOSITE:w1-A"
      },
      {
        "text": "\\(92^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(92^{\\circ}\\). Added ∠AOC to itself \\((46 + 46 = 92)\\) as if the two angles had to make a total; angles across a crossing are equal, so ∠BOD is \\(46^{\\circ}\\).",
        "misconceptionId": "G7-OPPOSITE:w1-B"
      },
      {
        "text": "\\(46^{\\circ}\\)",
        "correct": true,
        "feedback": "Correct. ∠BOD lies across the crossing from ∠AOC, so the two are equal: ∠BOD is \\(46^{\\circ}\\)."
      },
      {
        "text": "\\(44^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(44^{\\circ}\\). Subtracted from \\(90\\) \\((90 − 46 = 44)\\), as for a complement, though the lines are not said to be perpendicular; opposite angles are equal, so ∠BOD is \\(46^{\\circ}\\).",
        "misconceptionId": "G7-OPPOSITE:w1-D"
      }
    ],
    "retryHint": "Sketch the two crossing lines, mark ∠AOC, then find the angle directly across the crossing from it.",
    "backward": "Angles on parallel lines, transversals and intersecting lines, from Stage 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-OPPOSITE:w1-A",
        "description": "Chose \\(134^{\\circ}\\)",
        "rootCause": "Opposite and Neighbouring Angles Confused (Crossing Lines) — Subtracted from \\(180\\) \\((180 − 46 = 134)\\), which gives an angle next to ∠AOC on a line; ∠BOD is across the crossing from it, so it equals it, \\(46^{\\circ}\\).",
        "remediation": "Where two lines cross, opposite angles are equal and neighbouring angles (sharing an arm on a straight line) add to 180°."
      },
      {
        "misconceptionId": "G7-OPPOSITE:w1-B",
        "description": "Chose \\(92^{\\circ}\\)",
        "rootCause": "Opposite and Neighbouring Angles Confused (Crossing Lines) — Added ∠AOC to itself \\((46 + 46 = 92)\\) as if the two angles had to make a total; angles across a crossing are equal, so ∠BOD is \\(46^{\\circ}\\).",
        "remediation": "Where two lines cross, opposite angles are equal and neighbouring angles (sharing an arm on a straight line) add to 180°."
      },
      {
        "misconceptionId": "G7-OPPOSITE:w1-D",
        "description": "Chose \\(44^{\\circ}\\)",
        "rootCause": "Opposite and Neighbouring Angles Confused (Crossing Lines) — Subtracted from \\(90\\) \\((90 − 46 = 44)\\), as for a complement, though the lines are not said to be perpendicular; opposite angles are equal, so ∠BOD is \\(46^{\\circ}\\).",
        "remediation": "Where two lines cross, opposite angles are equal and neighbouring angles (sharing an arm on a straight line) add to 180°."
      }
    ]
  },
  {
    "itemId": "w2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Sides, altitudes and medians",
    "question": "Which set of sticks can make a triangle?",
    "options": [
      {
        "text": "\\(5\\) cm, \\(7\\) cm, \\(10\\) cm",
        "correct": true,
        "feedback": "Correct. The two shorter sticks give \\(5 + 7 = 12\\), which is greater than the longest stick \\(10\\)."
      },
      {
        "text": "\\(4\\) cm, \\(4\\) cm, \\(9\\) cm",
        "correct": false,
        "feedback": "Chose \\(4\\) cm, \\(4\\) cm, \\(9\\) cm. Took two equal sticks as enough without adding them; \\(4 + 4 = 8\\), which is less than \\(9\\).",
        "misconceptionId": "G7-INCOMPLETE:w2-B"
      },
      {
        "text": "\\(3\\) cm, \\(4\\) cm, \\(7\\) cm",
        "correct": false,
        "feedback": "Chose \\(3\\) cm, \\(4\\) cm, \\(7\\) cm. Counted a total equal to the longest stick as enough \\((3 + 4 = 7)\\); the total must be greater than \\(7\\).",
        "misconceptionId": "G7-COUNT:w2-C"
      },
      {
        "text": "\\(2\\) cm, \\(3\\) cm, \\(6\\) cm",
        "correct": false,
        "feedback": "Chose \\(2\\) cm, \\(3\\) cm, \\(6\\) cm. Added the two longer sticks \\((3 + 6 = 9)\\) and compared with \\(2\\) cm; the two shorter sticks give \\(2 + 3 = 5\\), which is less than \\(6\\).",
        "misconceptionId": "G7-COMPARE:w2-D"
      }
    ],
    "retryHint": "Add the two shortest sticks of each set and compare that total with the longest stick.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-INCOMPLETE:w2-B",
        "description": "Chose \\(4\\) cm, \\(4\\) cm, \\(9\\) cm",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Took two equal sticks as enough without adding them; \\(4 + 4 = 8\\), which is less than \\(9\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G7-COUNT:w2-C",
        "description": "Chose \\(3\\) cm, \\(4\\) cm, \\(7\\) cm",
        "rootCause": "Counting Off-By-One — Counted a total equal to the longest stick as enough \\((3 + 4 = 7)\\); the total must be greater than \\(7\\).",
        "remediation": "Count with a small case first and decide whether the end points are included."
      },
      {
        "misconceptionId": "G7-COMPARE:w2-D",
        "description": "Chose \\(2\\) cm, \\(3\\) cm, \\(6\\) cm",
        "rootCause": "Values Not Actually Compared — Added the two longer sticks \\((3 + 6 = 9)\\) and compared with \\(2\\) cm; the two shorter sticks give \\(2 + 3 = 5\\), which is less than \\(6\\).",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
      }
    ]
  },
  {
    "itemId": "w3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Parallel lines and a transversal",
    "question": "Alternate angles on AB ∥ CD are \\(x\\)° and \\(74^{\\circ}\\). Find the value of \\(x\\).",
    "options": [
      {
        "text": "\\(x = 106\\)",
        "correct": false,
        "feedback": "Chose \\(x = 106\\). Took alternate angles as adding to \\(180^{\\circ}\\), so found \\(180 − 74 = 106^{\\circ}\\). Alternate angles are equal, so \\(x = 74\\).",
        "misconceptionId": "G7-PARALLELPAIR:w3-A"
      },
      {
        "text": "\\(x = 16\\)",
        "correct": false,
        "feedback": "Chose \\(x = 16\\). Subtracted from a right angle, \\(90 − 74 = 16^{\\circ}\\), using the complement. Alternate angles are equal, so \\(x = 74\\).",
        "misconceptionId": "G7-RIGHTASSUME:w3-B"
      },
      {
        "text": "\\(x = 148\\)",
        "correct": false,
        "feedback": "Chose \\(x = 148\\). Added the two alternate angles, \\(74 + 74 = 148\\), as if \\(x\\) had to make a total with the given angle. Alternate angles are equal, so \\(x = 74\\).",
        "misconceptionId": "G7-PARALLELPAIR:w3-C"
      },
      {
        "text": "\\(x = 74\\)",
        "correct": true,
        "feedback": "Correct. Alternate angles on parallel lines are equal, so \\(x = 74\\)."
      }
    ],
    "retryHint": "Sketch the transversal, mark both angles, and say for each whether it lies between the lines and on which side of the transversal.",
    "backward": "Angles on parallel lines, transversals and intersecting lines, from Stage 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-PARALLELPAIR:w3-A",
        "description": "Chose \\(x = 106\\)",
        "rootCause": "Angle Pair Misnamed on Parallel Lines (Equal or Adding to 180) — Took alternate angles as adding to \\(180^{\\circ}\\), so found \\(180 − 74 = 106^{\\circ}\\).",
        "remediation": "Alternate angles are equal, so \\(x = 74\\)."
      },
      {
        "misconceptionId": "G7-RIGHTASSUME:w3-B",
        "description": "Chose \\(x = 16\\)",
        "rootCause": "Right Angle Taken Where None Is Given (Angle Total) — Subtracted from a right angle, \\(90 − 74 = 16^{\\circ}\\), using the complement.",
        "remediation": "Alternate angles are equal, so \\(x = 74\\)."
      },
      {
        "misconceptionId": "G7-PARALLELPAIR:w3-C",
        "description": "Chose \\(x = 148\\)",
        "rootCause": "Angle Pair Misnamed on Parallel Lines (Equal or Adding to 180) — Added the two alternate angles, \\(74 + 74 = 148\\), as if \\(x\\) had to make a total with the given angle.",
        "remediation": "Alternate angles are equal, so \\(x = 74\\)."
      }
    ]
  },
  {
    "itemId": "w4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Congruent triangles",
    "question": "triangle TUV ≅ triangle XZY, ∠TUV is \\(52^{\\circ}\\). Which angle is also \\(52^{\\circ}\\)?",
    "options": [
      {
        "text": "∠UVT",
        "correct": false,
        "feedback": "Chose ∠UVT. Named ∠UVT, another angle of the first triangle, but the angle that equals ∠TUV lies in the second triangle, at the vertex that pairs with U.",
        "misconceptionId": "G7-ANGLENAME:w4-A"
      },
      {
        "text": "∠XZY",
        "correct": true,
        "feedback": "Correct. U is second in TUV and Z is second in XZY, so the angle at Z equals the angle at U, and it is also \\(52^{\\circ}\\)."
      },
      {
        "text": "∠ZYX",
        "correct": false,
        "feedback": "Chose ∠ZYX. Read XZY in alphabetical order X, Y, Z and paired U with Y; the statement lists XZY, so U pairs with Z.",
        "misconceptionId": "G7-ANGLENAME:w4-C"
      },
      {
        "text": "∠YXZ",
        "correct": false,
        "feedback": "Chose ∠YXZ. Paired the angle at U with the angle at X, the first letter of XZY, but U is second in TUV, so it pairs with Z, the second letter of XZY.",
        "misconceptionId": "G7-ANGLENAME:w4-D"
      }
    ],
    "retryHint": "Write the two names one under the other, then read off which vertex sits under U.",
    "backward": "Congruent shapes have equal corresponding sides and angles, from Stage 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-ANGLENAME:w4-A",
        "description": "Chose ∠UVT",
        "rootCause": "Angle Named With the Wrong Vertex (Middle Letter) — Named ∠UVT, another angle of the first triangle, but the angle that equals ∠TUV lies in the second triangle, at the vertex that pairs with U.",
        "remediation": "In ∠ABC the middle letter B is the vertex and BA, BC are the arms. The two arm letters may be swapped, but the vertex always stays in the middle."
      },
      {
        "misconceptionId": "G7-ANGLENAME:w4-C",
        "description": "Chose ∠ZYX",
        "rootCause": "Angle Named With the Wrong Vertex (Middle Letter) — Read XZY in alphabetical order X, Y, Z and paired U with Y; the statement lists XZY, so U pairs with Z.",
        "remediation": "In ∠ABC the middle letter B is the vertex and BA, BC are the arms. The two arm letters may be swapped, but the vertex always stays in the middle."
      },
      {
        "misconceptionId": "G7-ANGLENAME:w4-D",
        "description": "Chose ∠YXZ",
        "rootCause": "Angle Named With the Wrong Vertex (Middle Letter) — Paired the angle at U with the angle at X, the first letter of XZY, but U is second in TUV, so it pairs with Z, the second letter of XZY.",
        "remediation": "In ∠ABC the middle letter B is the vertex and BA, BC are the arms. The two arm letters may be swapped, but the vertex always stays in the middle."
      }
    ]
  },
  {
    "itemId": "w5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Angles in a triangle",
    "question": "A triangle has angles \\(15^{\\circ}\\), \\(102^{\\circ}\\) and ☐°.",
    "options": [
      {
        "text": "\\(165^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(165^{\\circ}\\). Subtracted only the \\(15^{\\circ}\\) angle from \\(180^{\\circ}\\) \\((180 − 15 = 165)\\) and never took off the \\(102^{\\circ}\\) angle; both come off: \\(180 − 117 = 63\\).",
        "misconceptionId": "G7-THIRDANGLE:w5-A"
      },
      {
        "text": "\\(117^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(117^{\\circ}\\). Added the two given angles \\((15 + 102 = 117)\\) and stopped; the blank is what is left of \\(180\\): \\(180 − 117 = 63\\).",
        "misconceptionId": "G7-THIRDANGLE:w5-B"
      },
      {
        "text": "\\(78^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(78^{\\circ}\\). Subtracted only the \\(102^{\\circ}\\) angle from \\(180^{\\circ}\\) \\((180 − 102 = 78)\\) and never took off the \\(15^{\\circ}\\) angle; both come off: \\(180 − 117 = 63\\).",
        "misconceptionId": "G7-THIRDANGLE:w5-C"
      },
      {
        "text": "\\(63^{\\circ}\\)",
        "correct": true,
        "feedback": "Correct. Add the two given angles: \\(15 + 102 = 117\\), and the rest of \\(180\\) is \\(180 − 117 = 63\\)."
      }
    ],
    "retryHint": "Add the two angles you are given, then see how far that total is from \\(180^{\\circ}\\).",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-THIRDANGLE:w5-A",
        "description": "Chose \\(165^{\\circ}\\)",
        "rootCause": "Third Angle Not Taken From the Total (Angle Sum) — Subtracted only the \\(15^{\\circ}\\) angle from \\(180^{\\circ}\\) \\((180 − 15 = 165)\\) and never took off the \\(102^{\\circ}\\) angle; both come off: \\(180 − 117 = 63\\).",
        "remediation": "The angles of a triangle add to 180°: add the known angles, then take the total away from 180°."
      },
      {
        "misconceptionId": "G7-THIRDANGLE:w5-B",
        "description": "Chose \\(117^{\\circ}\\)",
        "rootCause": "Third Angle Not Taken From the Total (Angle Sum) — Added the two given angles \\((15 + 102 = 117)\\) and stopped; the blank is what is left of \\(180\\): \\(180 − 117 = 63\\).",
        "remediation": "The angles of a triangle add to 180°: add the known angles, then take the total away from 180°."
      },
      {
        "misconceptionId": "G7-THIRDANGLE:w5-C",
        "description": "Chose \\(78^{\\circ}\\)",
        "rootCause": "Third Angle Not Taken From the Total (Angle Sum) — Subtracted only the \\(102^{\\circ}\\) angle from \\(180^{\\circ}\\) \\((180 − 102 = 78)\\) and never took off the \\(15^{\\circ}\\) angle; both come off: \\(180 − 117 = 63\\).",
        "remediation": "The angles of a triangle add to 180°: add the known angles, then take the total away from 180°."
      }
    ]
  },
  {
    "itemId": "w6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Constructions",
    "question": "Arc about point B cuts both arms at point P and point Q. \\(BP = 5\\) cm. \\(BQ = \\square\\)",
    "options": [
      {
        "text": "\\(BQ = 10\\) cm",
        "correct": false,
        "feedback": "Chose \\(BQ = 10\\) cm. Doubled the length, \\(5 × 2 = 10\\), as if BP and BQ added to a full width; they are two equal radii of one arc, so each is \\(5\\) cm.",
        "misconceptionId": "G7-CONSTRUCT:w6-A"
      },
      {
        "text": "BQ cannot be found without the size of ∠ABC",
        "correct": false,
        "feedback": "Chose BQ cannot be found without the size of ∠ABC. Looked for an angle to measure with; the angle does not matter, because every point of the arc is the same distance from point B.",
        "misconceptionId": "G7-CONSTRUCT:w6-B"
      },
      {
        "text": "\\(BQ = 5\\) cm",
        "correct": true,
        "feedback": "Correct. Both cut points are on one arc about point B, so they are the same distance from point B: \\(BQ = BP = 5\\) cm."
      },
      {
        "text": "BQ is less than \\(5\\) cm, as it is the nearer arm",
        "correct": false,
        "feedback": "Chose BQ is less than \\(5\\) cm, as it is the nearer arm. Judged one arm nearer by eye; points on one arc about point B are all the same distance from it, so no arm is nearer.",
        "misconceptionId": "G7-CONSTRUCT:w6-D"
      }
    ],
    "retryHint": "Ask which point is the centre of the arc, then compare the distances from that centre.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-CONSTRUCT:w6-A",
        "description": "Chose \\(BQ = 10\\) cm",
        "rootCause": "Construction Step Misused (Compass Arcs on an Angle) — Doubled the length, \\(5 × 2 = 10\\), as if BP and BQ added to a full width; they are two equal radii of one arc, so each is \\(5\\) cm.",
        "remediation": "The compass point stays on the centre and the setting is the distance to the pencil. Equal arcs from both ends of a segment give 60°; wider equal arcs from two marks give a perpendicular or a bisector."
      },
      {
        "misconceptionId": "G7-CONSTRUCT:w6-B",
        "description": "Chose BQ cannot be found without the size of ∠ABC",
        "rootCause": "Construction Step Misused (Compass Arcs on an Angle) — Looked for an angle to measure with; the angle does not matter, because every point of the arc is the same distance from point B.",
        "remediation": "The compass point stays on the centre and the setting is the distance to the pencil. Equal arcs from both ends of a segment give 60°; wider equal arcs from two marks give a perpendicular or a bisector."
      },
      {
        "misconceptionId": "G7-CONSTRUCT:w6-D",
        "description": "Chose BQ is less than \\(5\\) cm, as it is the nearer arm",
        "rootCause": "Construction Step Misused (Compass Arcs on an Angle) — Judged one arm nearer by eye; points on one arc about point B are all the same distance from it, so no arm is nearer.",
        "remediation": "The compass point stays on the centre and the setting is the distance to the pencil. Equal arcs from both ends of a segment give 60°; wider equal arcs from two marks give a perpendicular or a bisector."
      }
    ]
  },
  {
    "itemId": "w7",
    "order": 7,
    "cluster": "C2",
    "clusterName": "Parallel lines and a transversal",
    "question": "Fill the blank: corresponding angles on AB ∥ CD are \\(77^{\\circ}\\) and ☐°.",
    "options": [
      {
        "text": "\\(77\\)",
        "correct": true,
        "feedback": "Correct. Corresponding angles on parallel lines are equal, so the blank is \\(77\\)."
      },
      {
        "text": "\\(103\\)",
        "correct": false,
        "feedback": "Chose \\(103\\). Took corresponding angles as co-interior, so found \\(180 − 77 = 103\\). Corresponding angles are equal, so the blank is \\(77\\).",
        "misconceptionId": "G7-PARALLELPAIR:w7-B"
      },
      {
        "text": "\\(13\\)",
        "correct": false,
        "feedback": "Chose \\(13\\). Subtracted from a right angle, \\(90 − 77 = 13\\), using the complement. Corresponding angles on parallel lines are equal, so the blank is \\(77\\).",
        "misconceptionId": "G7-RIGHTASSUME:w7-C"
      },
      {
        "text": "\\(154\\)",
        "correct": false,
        "feedback": "Chose \\(154\\). Doubled the given angle, \\(77 + 77 = 154\\), as if the blank were the total of the pair. Corresponding angles are equal, so the blank is \\(77\\).",
        "misconceptionId": "G7-BISECT:w7-D"
      }
    ],
    "retryHint": "Decide whether the two angles sit in the same position at the two crossings, then choose how they compare.",
    "backward": "Angles on parallel lines, transversals and intersecting lines, from Stage 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-PARALLELPAIR:w7-B",
        "description": "Chose \\(103\\)",
        "rootCause": "Angle Pair Misnamed on Parallel Lines (Equal or Adding to 180) — Took corresponding angles as co-interior, so found \\(180 − 77 = 103\\).",
        "remediation": "Corresponding angles are equal, so the blank is \\(77\\)."
      },
      {
        "misconceptionId": "G7-RIGHTASSUME:w7-C",
        "description": "Chose \\(13\\)",
        "rootCause": "Right Angle Taken Where None Is Given (Angle Total) — Subtracted from a right angle, \\(90 − 77 = 13\\), using the complement.",
        "remediation": "Corresponding angles on parallel lines are equal, so the blank is \\(77\\)."
      },
      {
        "misconceptionId": "G7-BISECT:w7-D",
        "description": "Chose \\(154\\)",
        "rootCause": "Bisected Angle Halved or Doubled Wrongly (Angle Bisector) — Doubled the given angle, \\(77 + 77 = 154\\), as if the blank were the total of the pair.",
        "remediation": "Corresponding angles are equal, so the blank is \\(77\\)."
      }
    ]
  },
  {
    "itemId": "w8",
    "order": 8,
    "cluster": "C5",
    "clusterName": "Congruent triangles",
    "question": "triangle ABC ≅ triangle QPR. Which side has the same length as CA?",
    "options": [
      {
        "text": "CA equals RP",
        "correct": false,
        "feedback": "Chose CA equals RP. Read the letters of QPR in alphabetical order P, Q, R, so C pairs with R and A with P; the statement lists QPR, so A pairs with Q and C with R.",
        "misconceptionId": "G7-ANGLENAME:w8-A"
      },
      {
        "text": "CA equals QR",
        "correct": true,
        "feedback": "Correct. A pairs with Q and C with R, so CA equals RQ, the same side as QR."
      },
      {
        "text": "CA equals PQ",
        "correct": false,
        "feedback": "Chose CA equals PQ. Took the first two letters of QPR as the partner of CA, but CA pairs with the last and first letters, R and Q.",
        "misconceptionId": "G7-ANGLENAME:w8-C"
      },
      {
        "text": "AB equals QR",
        "correct": false,
        "feedback": "Chose AB equals QR. Used AB instead of CA; AB pairs with QP, so QR cannot equal AB, but it does equal CA.",
        "misconceptionId": "G7-WRONGOP:w8-D"
      }
    ],
    "retryHint": "List the letters of ABC above those of QPR, pair them in order, then find the pair for C and A.",
    "backward": "Congruent shapes have equal corresponding sides and angles, from Stage 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-ANGLENAME:w8-A",
        "description": "Chose CA equals RP",
        "rootCause": "Angle Named With the Wrong Vertex (Middle Letter) — Read the letters of QPR in alphabetical order P, Q, R, so C pairs with R and A with P; the statement lists QPR, so A pairs with Q and C with R.",
        "remediation": "In ∠ABC the middle letter B is the vertex and BA, BC are the arms. The two arm letters may be swapped, but the vertex always stays in the middle."
      },
      {
        "misconceptionId": "G7-ANGLENAME:w8-C",
        "description": "Chose CA equals PQ",
        "rootCause": "Angle Named With the Wrong Vertex (Middle Letter) — Took the first two letters of QPR as the partner of CA, but CA pairs with the last and first letters, R and Q.",
        "remediation": "In ∠ABC the middle letter B is the vertex and BA, BC are the arms. The two arm letters may be swapped, but the vertex always stays in the middle."
      },
      {
        "misconceptionId": "G7-WRONGOP:w8-D",
        "description": "Chose AB equals QR",
        "rootCause": "Wrong Operation Substituted — Used AB instead of CA; AB pairs with QP, so QR cannot equal AB, but it does equal CA.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  }
];

const diagnosticItems = [
  {
    "itemId": "d1",
    "order": 1,
    "cluster": "C1",
    "clusterName": "Angle pairs and angles on a line",
    "question": "The outer rays form a line. Find the angle marked \\(x\\).<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 281.2 180.83\" width=\"281.2\" height=\"180.83\" role=\"img\" aria-label=\"4 rays from one point, drawn in order round the point; marked: 47° between the first and second rays; 84° between the second and third rays; x between the third and fourth rays. The figure is not drawn to scale.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>4 rays from one point, drawn in order round the point; marked: 47° between the first and second rays; 84° between the second and third rays; x between the third and fourth rays. The figure is not drawn to scale.</title>\n<line class=\"ray\" x1=\"140.6\" y1=\"120.83\" x2=\"221.2\" y2=\"120.83\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"140.6\" y1=\"120.83\" x2=\"195.569\" y2=\"61.882\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"140.6\" y1=\"120.83\" x2=\"87.722\" y2=\"60\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"140.6\" y1=\"120.83\" x2=\"60\" y2=\"120.83\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<path class=\"angle-arc\" d=\"M 167.9 120.83 A 27.3 27.3 0 0 0 159.219 100.864\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2\"/>\n<text class=\"angle-label\" x=\"184.915\" y=\"101.561\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">47°</text>\n<path class=\"angle-arc\" d=\"M 159.219 100.864 A 27.3 27.3 0 0 0 122.69 100.226\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2\"/>\n<text class=\"angle-label\" x=\"141.326\" y=\"79.236\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">84°</text>\n<path class=\"angle-arc\" d=\"M 122.69 100.226 A 27.3 27.3 0 0 0 113.3 120.83\" fill=\"none\" stroke=\"#051230\" stroke-width=\"2.4\" stroke-dasharray=\"7 4\"/>\n<text class=\"angle-label\" x=\"102.593\" y=\"103.509\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">x</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(133^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(133^{\\circ}\\). Took only the \\(47^{\\circ}\\) angle from the straight angle \\((180 − 47 = 133)\\) and left out the \\(84^{\\circ}\\) angle; both marked angles must go, \\(133 − 84 = 49\\).",
        "misconceptionId": "G7-ANGLETYPE:d1-A"
      },
      {
        "text": "\\(131^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(131^{\\circ}\\). Added the two marked angles \\((47 + 84 = 131)\\) and stopped; the angle marked \\(x\\) is what remains of the straight angle, \\(180 − 131 = 49\\).",
        "misconceptionId": "G7-ANGLETYPE:d1-B"
      },
      {
        "text": "\\(49^{\\circ}\\)",
        "correct": true,
        "feedback": "Correct. The three angles make a straight angle of \\(180^{\\circ}\\): \\(47 + 84 = 131\\), and \\(180 − 131 = 49^{\\circ}\\)."
      },
      {
        "text": "\\(53^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(53^{\\circ}\\). Took \\(47\\) from \\(180\\) \\((180 − 47 = 133)\\), then took only the \\(80\\) of \\(84\\) \\((133 − 80 = 53)\\) and left out the \\(4\\); the full \\(84\\) must go, \\(133 − 84 = 49\\).",
        "misconceptionId": "G7-INCOMPLETE:d1-D"
      }
    ],
    "backward": "No Stage 7 source covers angles that fill a straight line; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-ANGLETYPE:d1-A",
        "description": "Chose \\(133^{\\circ}\\)",
        "rootCause": "Angle Type Misjudged (Acute, Obtuse, Reflex) — Took only the \\(47^{\\circ}\\) angle from the straight angle \\((180 − 47 = 133)\\) and left out the \\(84^{\\circ}\\) angle; both marked angles must go, \\(133 − 84 = 49\\).",
        "remediation": "Acute is under 90°, right is 90°, obtuse is between 90° and 180°, straight is 180°, reflex is between 180° and 360°, complete is 360°."
      },
      {
        "misconceptionId": "G7-ANGLETYPE:d1-B",
        "description": "Chose \\(131^{\\circ}\\)",
        "rootCause": "Angle Type Misjudged (Acute, Obtuse, Reflex) — Added the two marked angles \\((47 + 84 = 131)\\) and stopped; the angle marked \\(x\\) is what remains of the straight angle, \\(180 − 131 = 49\\).",
        "remediation": "Acute is under 90°, right is 90°, obtuse is between 90° and 180°, straight is 180°, reflex is between 180° and 360°, complete is 360°."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:d1-D",
        "description": "Chose \\(53^{\\circ}\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Took \\(47\\) from \\(180\\) \\((180 − 47 = 133)\\), then took only the \\(80\\) of \\(84\\) \\((133 − 80 = 53)\\) and left out the \\(4\\); the full \\(84\\) must go, \\(133 − 84 = 49\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "d2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Sides, altitudes and medians",
    "question": "Two sides are \\(4\\) cm and \\(9\\) cm. The third side lies between which lengths?",
    "options": [
      {
        "text": "between \\(4\\) cm and \\(9\\) cm",
        "correct": false,
        "feedback": "Chose between \\(4\\) cm and \\(9\\) cm. Used the two given sides as the limits; the limits are their difference, \\(9 − 4 = 5\\), and their sum, \\(9 + 4 = 13\\).",
        "misconceptionId": "G7-TRIINEQ:d2-A"
      },
      {
        "text": "between \\(5\\) cm and \\(13\\) cm",
        "correct": true,
        "feedback": "Correct. The third side must be longer than the difference, \\(9 − 4 = 5\\), and shorter than the sum, \\(9 + 4 = 13\\)."
      },
      {
        "text": "between \\(0\\) cm and \\(13\\) cm",
        "correct": false,
        "feedback": "Chose between \\(0\\) cm and \\(13\\) cm. Used the sum \\((9 + 4 = 13)\\) as the top limit but started from \\(0\\) cm; the lower limit is the difference \\(9 − 4 = 5\\), because a shorter side cannot reach across.",
        "misconceptionId": "G7-TRIINEQ:d2-C"
      },
      {
        "text": "between \\(5\\) cm and \\(36\\) cm",
        "correct": false,
        "feedback": "Chose between \\(5\\) cm and \\(36\\) cm. Multiplied the two given sides \\((4 × 9 = 36)\\) for the top limit; the top limit is their sum, \\(4 + 9 = 13\\).",
        "misconceptionId": "G7-ORDER:d2-D"
      }
    ],
    "backward": "Extended here beyond Stage 8: the range of the third side.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-TRIINEQ:d2-A",
        "description": "Chose between \\(4\\) cm and \\(9\\) cm",
        "rootCause": "Triangle Side Rule Misapplied (Two Shorter Sides Must Total More) — Used the two given sides as the limits; the limits are their difference, \\(9 − 4 = 5\\), and their sum, \\(9 + 4 = 13\\).",
        "remediation": "Three lengths make a triangle only if the two shorter ones add to more than the longest. The third side lies between the difference and the sum of the other two."
      },
      {
        "misconceptionId": "G7-TRIINEQ:d2-C",
        "description": "Chose between \\(0\\) cm and \\(13\\) cm",
        "rootCause": "Triangle Side Rule Misapplied (Two Shorter Sides Must Total More) — Used the sum \\((9 + 4 = 13)\\) as the top limit but started from \\(0\\) cm; the lower limit is the difference \\(9 − 4 = 5\\), because a shorter side cannot reach across.",
        "remediation": "Three lengths make a triangle only if the two shorter ones add to more than the longest. The third side lies between the difference and the sum of the other two."
      },
      {
        "misconceptionId": "G7-ORDER:d2-D",
        "description": "Chose between \\(5\\) cm and \\(36\\) cm",
        "rootCause": "Numbers Compared or Ordered Incorrectly — Multiplied the two given sides \\((4 × 9 = 36)\\) for the top limit; the top limit is their sum, \\(4 + 9 = 13\\).",
        "remediation": "Compare the number of digits first, then the digits place by place from the left."
      }
    ]
  },
  {
    "itemId": "d3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Parallel lines and a transversal",
    "question": "AB ∥ CD. Find the angle marked \\(x\\).<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 302.719 253.767\" width=\"302.719\" height=\"253.767\" role=\"img\" aria-label=\"Two parallel lines, each marked with a single arrow, are cut by a straight line at P on the upper parallel and Q on the lower; marked: 79° upper left at P; x upper right at Q. The figure is not drawn to scale.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>Two parallel lines, each marked with a single arrow, are cut by a straight line at P on the upper parallel and Q on the lower; marked: 79° upper left at P; x upper right at Q. The figure is not drawn to scale.</title>\n<line class=\"ray\" x1=\"71.119\" y1=\"98.283\" x2=\"242.719\" y2=\"98.283\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"60\" y1=\"155.483\" x2=\"231.6\" y2=\"155.483\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"138.358\" y1=\"193.767\" x2=\"164.36\" y2=\"60\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<path class=\"par-mark\" d=\"M 150.304 94.15 L 156.919 98.283 L 150.304 102.417\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/>\n<path class=\"par-mark\" d=\"M 139.185 151.35 L 145.8 155.483 L 139.185 159.617\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/>\n<path class=\"angle-arc\" d=\"M 184.219 98.283 A 27.3 27.3 0 0 0 162.128 71.485\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2\"/>\n<text class=\"angle-label\" x=\"193.765\" y=\"67.909\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">79°</text>\n<path class=\"angle-arc\" d=\"M 151.009 128.685 A 27.3 27.3 0 0 0 118.5 155.483\" fill=\"none\" stroke=\"#051230\" stroke-width=\"2.4\" stroke-dasharray=\"7 4\"/>\n<text class=\"angle-label\" x=\"118.977\" y=\"122.944\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">x</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(169^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(169^{\\circ}\\). Added a right angle to the given angle, \\(79 + 90 = 169^{\\circ}\\), instead of subtracting from \\(180^{\\circ}\\). The angle opposite \\(79^{\\circ}\\) is \\(79^{\\circ}\\) and is co-interior with \\(x\\), so \\(x = 180 − 79 = 101^{\\circ}\\).",
        "misconceptionId": "G7-OPSWAP:d3-A"
      },
      {
        "text": "\\(79^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(79^{\\circ}\\). Stopped after the vertically opposite step: the angle opposite \\(79^{\\circ}\\) is \\(79^{\\circ}\\), but that is not \\(x\\). \\(x\\) is co-interior with it, so \\(x = 180 − 79 = 101^{\\circ}\\).",
        "misconceptionId": "G7-OPPOSITE:d3-B"
      },
      {
        "text": "\\(11^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(11^{\\circ}\\). Subtracted from a right angle, \\(90 − 79 = 11^{\\circ}\\), instead of from \\(180^{\\circ}\\). Co-interior angles add to \\(180^{\\circ}\\), so \\(x = 180 − 79 = 101^{\\circ}\\).",
        "misconceptionId": "G7-RIGHTASSUME:d3-C"
      },
      {
        "text": "\\(101^{\\circ}\\)",
        "correct": true,
        "feedback": "Correct. The angle opposite \\(79^{\\circ}\\) is \\(79^{\\circ}\\), and it is co-interior with \\(x\\), so \\(x = 180 − 79 = 101^{\\circ}\\)."
      }
    ],
    "backward": "Angles on parallel lines, transversals and intersecting lines, from Stage 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-OPSWAP:d3-A",
        "description": "Chose \\(169^{\\circ}\\)",
        "rootCause": "Wrong Operation Substituted — Added a right angle to the given angle, \\(79 + 90 = 169^{\\circ}\\), instead of subtracting from \\(180^{\\circ}\\).",
        "remediation": "The angle opposite \\(79^{\\circ}\\) is \\(79^{\\circ}\\) and is co-interior with \\(x\\), so \\(x = 180 − 79 = 101^{\\circ}\\)."
      },
      {
        "misconceptionId": "G7-OPPOSITE:d3-B",
        "description": "Chose \\(79^{\\circ}\\)",
        "rootCause": "Opposite and Neighbouring Angles Confused (Crossing Lines) — Stopped after the vertically opposite step: the angle opposite \\(79^{\\circ}\\) is \\(79^{\\circ}\\), but that is not \\(x\\).",
        "remediation": "\\(x\\) is co-interior with it, so \\(x = 180 − 79 = 101^{\\circ}\\)."
      },
      {
        "misconceptionId": "G7-RIGHTASSUME:d3-C",
        "description": "Chose \\(11^{\\circ}\\)",
        "rootCause": "Right Angle Taken Where None Is Given (Angle Total) — Subtracted from a right angle, \\(90 − 79 = 11^{\\circ}\\), instead of from \\(180^{\\circ}\\).",
        "remediation": "Co-interior angles add to \\(180^{\\circ}\\), so \\(x = 180 − 79 = 101^{\\circ}\\)."
      }
    ]
  },
  {
    "itemId": "d4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Congruent triangles",
    "question": "Which statement proves triangle ABC ≅ triangle PQR?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 458.311 271.859\" width=\"458.311\" height=\"271.859\" role=\"img\" aria-label=\"Two triangles side by side, the first on the left: triangle ABC; AB each marked with one tick; BC each marked with two ticks; the angles at B each marked with one small arc; the second on the right: triangle PQR; PQ each marked with one tick; QR each marked with two ticks; the angles at Q each marked with one small arc.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>Two triangles side by side, the first on the left: triangle ABC; AB each marked with one tick; BC each marked with two ticks; the angles at B each marked with one small arc; the second on the right: triangle PQR; PQ each marked with one tick; QR each marked with two ticks; the angles at Q each marked with one small arc.</title>\n<polygon class=\"tri\" data-names=\"ABC\" points=\"76.866,193.389 167.866,193.389 180.866,77.113\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<polygon class=\"tri\" data-names=\"PQR\" points=\"379.613,147.889 300.804,193.389 231.408,99.191\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<line class=\"tick\" x1=\"122.366\" y1=\"189.229\" x2=\"122.366\" y2=\"197.549\" stroke=\"#4b3317\" stroke-width=\"2\"/>\n<line class=\"tick\" x1=\"169.943\" y1=\"137.372\" x2=\"178.211\" y2=\"138.297\" stroke=\"#4b3317\" stroke-width=\"2\"/>\n<line class=\"tick\" x1=\"170.52\" y1=\"132.205\" x2=\"178.789\" y2=\"133.129\" stroke=\"#4b3317\" stroke-width=\"2\"/>\n<line class=\"tick\" x1=\"342.289\" y1=\"174.241\" x2=\"338.129\" y2=\"167.036\" stroke=\"#4b3317\" stroke-width=\"2\"/>\n<line class=\"tick\" x1=\"264.299\" y1=\"150.85\" x2=\"270.998\" y2=\"145.916\" stroke=\"#4b3317\" stroke-width=\"2\"/>\n<line class=\"tick\" x1=\"261.215\" y1=\"146.664\" x2=\"267.914\" y2=\"141.729\" stroke=\"#4b3317\" stroke-width=\"2\"/>\n<path class=\"eq-arc\" d=\"M 169.657 177.368 A 16.12 16.12 0 0 0 151.746 193.389\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2\"/>\n<path class=\"eq-arc\" d=\"M 314.765 185.329 A 16.12 16.12 0 0 0 291.243 180.41\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2\"/>\n<text class=\"vertex\" x=\"65.7\" y=\"200.046\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\">A</text>\n<text class=\"vertex\" x=\"175.108\" y=\"204.184\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\">B</text>\n<text class=\"vertex\" x=\"186.708\" y=\"65.5\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\">C</text>\n<text class=\"vertex\" x=\"392.611\" y=\"148.072\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\">P</text>\n<text class=\"vertex\" x=\"299.931\" y=\"206.359\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\">Q</text>\n<text class=\"vertex\" x=\"220.542\" y=\"92.055\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\">R</text>\n</svg></div>",
    "options": [
      {
        "text": "SAS: AB equals PQ, BC equals QR and ∠ABC equals ∠PQR",
        "correct": true,
        "feedback": "Correct. AB equals PQ and BC equals QR are two marked sides, and the arc at B is the angle between them, so SAS proves it."
      },
      {
        "text": "SAS: AB equals PQ, AC equals PR and ∠ABC equals ∠PQR",
        "correct": false,
        "feedback": "Chose SAS: AB equals PQ, AC equals PR and ∠ABC equals ∠PQR. Used AC equals PR, which is not marked, and read ∠ABC as between AB and AC; the equal angle at B lies between AB and BC.",
        "misconceptionId": "G7-ORDER:d4-B"
      },
      {
        "text": "ASA: ∠ABC equals ∠PQR, AB equals PQ and ∠BAC equals ∠QPR",
        "correct": false,
        "feedback": "Chose ASA: ∠ABC equals ∠PQR, AB equals PQ and ∠BAC equals ∠QPR. Treated ∠BAC equals ∠QPR as marked and read the arc as ASA, but only the angle at B is marked equal, so ASA is not shown.",
        "misconceptionId": "G7-CONGRUENCE:d4-C"
      },
      {
        "text": "SSS: AB equals PQ, BC equals QR and AC equals PR",
        "correct": false,
        "feedback": "Chose SSS: AB equals PQ, BC equals QR and AC equals PR. Counted the arc as a third equal side and took SSS, but only AB and BC are marked equal; the arc marks an angle.",
        "misconceptionId": "G7-CONGRUENCE:d4-D"
      }
    ],
    "backward": "Extended here beyond Stage 8: choosing the criterion from marks on two triangles.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-ORDER:d4-B",
        "description": "Chose SAS: AB equals PQ, AC equals PR and ∠ABC equals ∠PQR",
        "rootCause": "Numbers Compared or Ordered Incorrectly — Used AC equals PR, which is not marked, and read ∠ABC as between AB and AC; the equal angle at B lies between AB and BC.",
        "remediation": "Compare the number of digits first, then the digits place by place from the left."
      },
      {
        "misconceptionId": "G7-CONGRUENCE:d4-C",
        "description": "Chose ASA: ∠ABC equals ∠PQR, AB equals PQ and ∠BAC equals ∠QPR",
        "rootCause": "Congruence Condition Misread (SSS, SAS, ASA, RHS Shape) — Treated ∠BAC equals ∠QPR as marked and read the arc as ASA, but only the angle at B is marked equal, so ASA is not shown.",
        "remediation": "SSS: three sides; SAS: two sides and the angle between them; ASA: two angles and the side between them; RHS: right angle, hypotenuse and a side. SSA and AAA do not prove congruence."
      },
      {
        "misconceptionId": "G7-CONGRUENCE:d4-D",
        "description": "Chose SSS: AB equals PQ, BC equals QR and AC equals PR",
        "rootCause": "Congruence Condition Misread (SSS, SAS, ASA, RHS Shape) — Counted the arc as a third equal side and took SSS, but only AB and BC are marked equal; the arc marks an angle.",
        "remediation": "SSS: three sides; SAS: two sides and the angle between them; ASA: two angles and the side between them; RHS: right angle, hypotenuse and a side. SSA and AAA do not prove congruence."
      }
    ]
  },
  {
    "itemId": "d5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Angles in a triangle",
    "question": "Find the angle marked \\(x\\).<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 308.573 306.924\" width=\"308.573\" height=\"306.924\" role=\"img\" aria-label=\"A triangle ABC; angles marked: 84° at A; x at B; AB and CA each marked with one tick. The figure is not drawn to scale.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A triangle ABC; angles marked: 84° at A; x at B; AB and CA each marked with one tick. The figure is not drawn to scale.</title>\n<polygon class=\"tri\" data-names=\"ABC\" points=\"75.361,232.725 231.361,232.725 91.667,77.58\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<line class=\"tick\" x1=\"153.361\" y1=\"228.565\" x2=\"153.361\" y2=\"236.885\" stroke=\"#4b3317\" stroke-width=\"2\"/>\n<line class=\"tick\" x1=\"87.651\" y1=\"155.588\" x2=\"79.377\" y2=\"154.718\" stroke=\"#4b3317\" stroke-width=\"2\"/>\n<path class=\"angle-arc\" d=\"M 102.661 232.725 A 27.3 27.3 0 0 0 78.215 205.575\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2\"/>\n<text class=\"angle-label\" x=\"110.71\" y=\"200.897\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">84°</text>\n<path class=\"angle-arc\" d=\"M 213.094 212.438 A 27.3 27.3 0 0 0 204.061 232.725\" fill=\"none\" stroke=\"#051230\" stroke-width=\"2.4\" stroke-dasharray=\"7 4\"/>\n<text class=\"angle-label\" x=\"193.226\" y=\"215.746\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">x</text>\n<text class=\"vertex\" x=\"65.7\" y=\"241.424\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\">A</text>\n<text class=\"vertex\" x=\"242.873\" y=\"238.765\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\">B</text>\n<text class=\"vertex\" x=\"86.864\" y=\"65.5\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\">C</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(96^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(96^{\\circ}\\). Subtracted the apex from \\(180^{\\circ}\\) \\((180 − 84 = 96)\\) and gave that as one base angle; the \\(96^{\\circ}\\) is shared by the two equal base angles, and \\(96 ÷ 2 = 48\\).",
        "misconceptionId": "G7-THIRDANGLE:d5-A"
      },
      {
        "text": "\\(42^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(42^{\\circ}\\). Halved the apex angle \\((84 ÷ 2 = 42)\\) instead of halving what is left after the apex; \\((180 − 84) ÷ 2 = 48\\).",
        "misconceptionId": "G7-OPSWAP:d5-B"
      },
      {
        "text": "\\(48^{\\circ}\\)",
        "correct": true,
        "feedback": "Correct. The ticks show AB equals AC, so the base angles are equal: \\(180 − 84 = 96\\) and \\(96 ÷ 2 = 48\\)."
      },
      {
        "text": "\\(60^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(60^{\\circ}\\). Treated the triangle as equilateral and shared \\(180^{\\circ}\\) three ways \\((180 ÷ 3 = 60)\\); the ticks only make two sides equal, so the base angles share \\(180 − 84 = 96\\): \\(96 ÷ 2 = 48\\).",
        "misconceptionId": "G7-THIRDANGLE:d5-D"
      }
    ],
    "backward": "No Stage 7 source covers the base angles of an isosceles triangle; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-THIRDANGLE:d5-A",
        "description": "Chose \\(96^{\\circ}\\)",
        "rootCause": "Third Angle Not Taken From the Total (Angle Sum) — Subtracted the apex from \\(180^{\\circ}\\) \\((180 − 84 = 96)\\) and gave that as one base angle; the \\(96^{\\circ}\\) is shared by the two equal base angles, and \\(96 ÷ 2 = 48\\).",
        "remediation": "The angles of a triangle add to 180°: add the known angles, then take the total away from 180°."
      },
      {
        "misconceptionId": "G7-OPSWAP:d5-B",
        "description": "Chose \\(42^{\\circ}\\)",
        "rootCause": "Wrong Operation Substituted — Halved the apex angle \\((84 ÷ 2 = 42)\\) instead of halving what is left after the apex; \\((180 − 84) ÷ 2 = 48\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G7-THIRDANGLE:d5-D",
        "description": "Chose \\(60^{\\circ}\\)",
        "rootCause": "Third Angle Not Taken From the Total (Angle Sum) — Treated the triangle as equilateral and shared \\(180^{\\circ}\\) three ways \\((180 ÷ 3 = 60)\\); the ticks only make two sides equal, so the base angles share \\(180 − 84 = 96\\): \\(96 ÷ 2 = 48\\).",
        "remediation": "The angles of a triangle add to 180°: add the known angles, then take the total away from 180°."
      }
    ]
  },
  {
    "itemId": "d6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Constructions",
    "question": "Which order builds triangle ABC: \\(AB = 6\\) cm, \\(BC = 8\\) cm, \\(CA = 9\\) cm?",
    "options": [
      {
        "text": "Draw \\(AB = 6\\) cm; arc \\(8\\) cm about point A; arc \\(9\\) cm about point B; join the crossing point",
        "correct": false,
        "feedback": "Chose Draw \\(AB = 6\\) cm; arc \\(8\\) cm about point A; arc \\(9\\) cm about point B; join the crossing point. Swapped the centres, so the arcs give \\(AC = 8\\) cm and \\(BC = 9\\) cm; \\(BC = 8\\) cm needs its arc about point B and \\(CA = 9\\) cm its arc about point A.",
        "misconceptionId": "G7-CONSTRUCT:d6-A"
      },
      {
        "text": "Draw \\(AB = 6\\) cm; arc \\(8\\) cm and arc \\(9\\) cm both about point B; join the crossing point",
        "correct": false,
        "feedback": "Chose Draw \\(AB = 6\\) cm; arc \\(8\\) cm and arc \\(9\\) cm both about point B; join the crossing point. Put both arcs about one centre; arcs of different widths about one point never cross, so no point C is found.",
        "misconceptionId": "G7-CONSTRUCT:d6-B"
      },
      {
        "text": "Draw \\(AB = 6\\) cm; arc \\(8\\) cm about point B; join its end to point A",
        "correct": false,
        "feedback": "Chose Draw \\(AB = 6\\) cm; arc \\(8\\) cm about point B; join its end to point A. Picked any point on the \\(8\\) cm arc and skipped the arc for \\(CA = 9\\) cm; point C must be \\(9\\) cm from point A as well.",
        "misconceptionId": "G7-CONSTRUCT:d6-C"
      },
      {
        "text": "Draw \\(AB = 6\\) cm; arc \\(8\\) cm about point B; arc \\(9\\) cm about point A; join the crossing point",
        "correct": true,
        "feedback": "Correct. After \\(AB = 6\\) cm, point C is \\(8\\) cm from point B and \\(9\\) cm from point A, so the two arcs cross at point C."
      }
    ],
    "backward": "Extended here beyond Stage 8: ordering the steps of an SSS construction.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-CONSTRUCT:d6-A",
        "description": "Chose Draw \\(AB = 6\\) cm; arc \\(8\\) cm about point A; arc \\(9\\) cm about point B; join the crossing point",
        "rootCause": "Construction Step Misused (Compass Arcs on an Angle) — Swapped the centres, so the arcs give \\(AC = 8\\) cm and \\(BC = 9\\) cm; \\(BC = 8\\) cm needs its arc about point B and \\(CA = 9\\) cm its arc about point A.",
        "remediation": "The compass point stays on the centre and the setting is the distance to the pencil. Equal arcs from both ends of a segment give 60°; wider equal arcs from two marks give a perpendicular or a bisector."
      },
      {
        "misconceptionId": "G7-CONSTRUCT:d6-B",
        "description": "Chose Draw \\(AB = 6\\) cm; arc \\(8\\) cm and arc \\(9\\) cm both about point B; join the crossing point",
        "rootCause": "Construction Step Misused (Compass Arcs on an Angle) — Put both arcs about one centre; arcs of different widths about one point never cross, so no point C is found.",
        "remediation": "The compass point stays on the centre and the setting is the distance to the pencil. Equal arcs from both ends of a segment give 60°; wider equal arcs from two marks give a perpendicular or a bisector."
      },
      {
        "misconceptionId": "G7-CONSTRUCT:d6-C",
        "description": "Chose Draw \\(AB = 6\\) cm; arc \\(8\\) cm about point B; join its end to point A",
        "rootCause": "Construction Step Misused (Compass Arcs on an Angle) — Picked any point on the \\(8\\) cm arc and skipped the arc for \\(CA = 9\\) cm; point C must be \\(9\\) cm from point A as well.",
        "remediation": "The compass point stays on the centre and the setting is the distance to the pencil. Equal arcs from both ends of a segment give 60°; wider equal arcs from two marks give a perpendicular or a bisector."
      }
    ]
  },
  {
    "itemId": "d7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Angle pairs and angles on a line",
    "question": "\\((2x + 10)\\)° and \\((3x − 20)\\)° lie on a straight line. Find the value of \\(x\\).",
    "options": [
      {
        "text": "\\(x = 38\\)",
        "correct": true,
        "feedback": "Correct. The angles add to \\(180^{\\circ}\\): \\(2x + 10 + 3x − 20 = 180\\), so \\(5x − 10 = 180\\), \\(5x = 190\\) and \\(x = 38\\); the angles are \\(86^{\\circ}\\) and \\(94^{\\circ}\\)."
      },
      {
        "text": "\\(x = 20\\)",
        "correct": false,
        "feedback": "Chose \\(x = 20\\). Made the angles add to \\(90^{\\circ}\\) (\\(5x − 10 = 90\\), so \\(5x = 100\\)) instead of \\(180^{\\circ}\\), as if they were complements; angles on a line add to \\(180^{\\circ}\\), so \\(5x − 10 = 180\\) and \\(x = 38\\).",
        "misconceptionId": "G7-COMPSUPP:d7-B"
      },
      {
        "text": "\\(x = 36\\)",
        "correct": false,
        "feedback": "Chose \\(x = 36\\). Added \\(2x + 3x = 5x\\) and dropped the constants \\(10\\) and \\(−20\\), so \\(5x = 180\\) and \\(x = 36\\); the constants add to \\(10 − 20 = −10\\), so \\(5x − 10 = 180\\), \\(5x = 190\\) and \\(x = 38\\).",
        "misconceptionId": "G7-CONSTDROP:d7-C"
      },
      {
        "text": "\\(x = 30\\)",
        "correct": false,
        "feedback": "Chose \\(x = 30\\). Set the two angles equal (\\(2x + 10 = 3x − 20\\), so \\(x = 30\\)), as if a straight line were cut into equal parts; on a line they add to \\(180^{\\circ}\\), so \\(5x − 10 = 180\\) and \\(x = 38\\).",
        "misconceptionId": "G7-BISECT:d7-D"
      }
    ],
    "backward": "No Stage 7 source covers forming an equation from angles on a line; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-COMPSUPP:d7-B",
        "description": "Chose \\(x = 20\\)",
        "rootCause": "Complementary and Supplementary Angles Confused — Made the angles add to \\(90^{\\circ}\\) (\\(5x − 10 = 90\\), so \\(5x = 100\\)) instead of \\(180^{\\circ}\\), as if they were complements; angles on a line add to \\(180^{\\circ}\\), so \\(5x − 10 = 180\\) and \\(x = 38\\).",
        "remediation": "Complementary angles add to 90°; supplementary angles (and angles on a straight line) add to 180°."
      },
      {
        "misconceptionId": "G7-CONSTDROP:d7-C",
        "description": "Chose \\(x = 36\\)",
        "rootCause": "Terms Ignored When Collecting (Constants Dropped) — Added \\(2x + 3x = 5x\\) and dropped the constants \\(10\\) and \\(−20\\), so \\(5x = 180\\) and \\(x = 36\\); the constants add to \\(10 − 20 = −10\\), so \\(5x − 10 = 180\\), \\(5x = 190\\) and \\(x = 38\\).",
        "remediation": "Collect the x terms and the number terms separately; then undo each operation, dividing at the end."
      },
      {
        "misconceptionId": "G7-BISECT:d7-D",
        "description": "Chose \\(x = 30\\)",
        "rootCause": "Bisected Angle Halved or Doubled Wrongly (Angle Bisector) — Set the two angles equal (\\(2x + 10 = 3x − 20\\), so \\(x = 30\\)), as if a straight line were cut into equal parts; on a line they add to \\(180^{\\circ}\\), so \\(5x − 10 = 180\\) and \\(x = 38\\).",
        "remediation": "A bisector splits an angle into two equal halves: half = whole ÷ 2, and whole = half × 2. Check which one the question gives and which it asks for."
      }
    ]
  },
  {
    "itemId": "d8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Sides, altitudes and medians",
    "question": "Where does the altitude from point A meet line BC?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 350.68 263.176\" width=\"350.68\" height=\"263.176\" role=\"img\" aria-label=\"A triangle ABC; angles marked: 110° at B.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A triangle ABC; angles marked: 110° at B.</title>\n<polygon class=\"tri\" data-names=\"ABC\" points=\"78.072,188.503 234.072,188.503 275.575,74.474\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<path class=\"angle-arc\" d=\"M 243.409 162.849 A 27.3 27.3 0 0 0 206.772 188.503\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2\"/>\n<text class=\"angle-label\" x=\"206.189\" y=\"148.681\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">110°</text>\n<text class=\"vertex\" x=\"65.7\" y=\"192.494\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\">A</text>\n<text class=\"vertex\" x=\"243.283\" y=\"197.676\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\">B</text>\n<text class=\"vertex\" x=\"284.98\" y=\"65.5\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\">C</text>\n</svg></div>",
    "options": [
      {
        "text": "between B and C, on line BC",
        "correct": false,
        "feedback": "Chose between B and C, on line BC. Assumed an altitude always lands inside the side; \\(\\angle ABC = 110^{\\circ}\\) is more than \\(90^{\\circ}\\), so the perpendicular from A falls outside, beyond B.",
        "misconceptionId": "G7-ALTMED:d8-A"
      },
      {
        "text": "beyond B, on line BC",
        "correct": true,
        "feedback": "Correct. \\(\\angle ABC = 110^{\\circ}\\) is more than \\(90^{\\circ}\\), so the perpendicular from A cannot reach BC between B and C and meets line BC beyond B."
      },
      {
        "text": "at B",
        "correct": false,
        "feedback": "Chose at B. Took the side AB itself as the altitude; AB makes \\(110^{\\circ}\\) with BC, not \\(90^{\\circ}\\), so it is not perpendicular and the foot lies beyond B.",
        "misconceptionId": "G7-ALTMED:d8-C"
      },
      {
        "text": "at the midpoint of BC",
        "correct": false,
        "feedback": "Chose at the midpoint of BC. Sent the line to the midpoint, which is where a median lands; an altitude must be perpendicular to BC, and here that puts the foot beyond B.",
        "misconceptionId": "G7-ALTMED:d8-D"
      }
    ],
    "backward": "Extended here beyond Stage 8: the altitude of an obtuse triangle.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-ALTMED:d8-A",
        "description": "Chose between B and C, on line BC",
        "rootCause": "Altitude, Median and Side Confused (Lines in a Triangle Geometry) — Assumed an altitude always lands inside the side; \\(\\angle ABC = 110^{\\circ}\\) is more than \\(90^{\\circ}\\), so the perpendicular from A falls outside, beyond B.",
        "remediation": "An altitude meets the opposite side at 90°; a median goes to the midpoint of the opposite side."
      },
      {
        "misconceptionId": "G7-ALTMED:d8-C",
        "description": "Chose at B",
        "rootCause": "Altitude, Median and Side Confused (Lines in a Triangle Geometry) — Took the side AB itself as the altitude; AB makes \\(110^{\\circ}\\) with BC, not \\(90^{\\circ}\\), so it is not perpendicular and the foot lies beyond B.",
        "remediation": "An altitude meets the opposite side at 90°; a median goes to the midpoint of the opposite side."
      },
      {
        "misconceptionId": "G7-ALTMED:d8-D",
        "description": "Chose at the midpoint of BC",
        "rootCause": "Altitude, Median and Side Confused (Lines in a Triangle Geometry) — Sent the line to the midpoint, which is where a median lands; an altitude must be perpendicular to BC, and here that puts the foot beyond B.",
        "remediation": "An altitude meets the opposite side at 90°; a median goes to the midpoint of the opposite side."
      }
    ]
  },
  {
    "itemId": "d9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Parallel lines and a transversal",
    "question": "AB ∥ CD. Corresponding angles are \\((4x − 8)\\)° and \\(84^{\\circ}\\). Find the value of \\(x\\).",
    "options": [
      {
        "text": "\\(x = 23\\)",
        "correct": true,
        "feedback": "Correct. Corresponding angles are equal: \\(4x − 8 = 84\\), so \\(4x = 92\\) and \\(x = 23\\)."
      },
      {
        "text": "\\(x = 21\\)",
        "correct": false,
        "feedback": "Chose \\(x = 21\\). Dropped the \\(−8\\) and solved \\(4x = 84\\), so \\(x = 84 ÷ 4 = 21\\). The angles are equal: \\(4x − 8 = 84\\), so \\(4x = 92\\) and \\(x = 23\\).",
        "misconceptionId": "G7-CONSTDROP:d9-B"
      },
      {
        "text": "\\(x = 19\\)",
        "correct": false,
        "feedback": "Chose \\(x = 19\\). Subtracted \\(8\\) instead of adding it, \\(4x = 84 − 8 = 76\\), so \\(x = 19\\). Adding \\(8\\) to both sides gives \\(4x = 92\\) and \\(x = 23\\).",
        "misconceptionId": "G7-OPSWAP:d9-C"
      },
      {
        "text": "\\(x = 26\\)",
        "correct": false,
        "feedback": "Chose \\(x = 26\\). Took the pair as co-interior and added them to \\(180^{\\circ}\\): \\(4x − 8 + 84 = 180\\), so \\(4x = 104\\) and \\(x = 26\\). Corresponding angles are equal, so \\(4x − 8 = 84\\) and \\(x = 23\\).",
        "misconceptionId": "G7-PARALLELPAIR:d9-D"
      }
    ],
    "backward": "No Stage 7 source covers an equation in \\(x\\) from corresponding angles; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-CONSTDROP:d9-B",
        "description": "Chose \\(x = 21\\)",
        "rootCause": "Terms Ignored When Collecting (Constants Dropped) — Dropped the \\(−8\\) and solved \\(4x = 84\\), so \\(x = 84 ÷ 4 = 21\\).",
        "remediation": "The angles are equal: \\(4x − 8 = 84\\), so \\(4x = 92\\) and \\(x = 23\\)."
      },
      {
        "misconceptionId": "G7-OPSWAP:d9-C",
        "description": "Chose \\(x = 19\\)",
        "rootCause": "Wrong Operation Substituted — Subtracted \\(8\\) instead of adding it, \\(4x = 84 − 8 = 76\\), so \\(x = 19\\).",
        "remediation": "Adding \\(8\\) to both sides gives \\(4x = 92\\) and \\(x = 23\\)."
      },
      {
        "misconceptionId": "G7-PARALLELPAIR:d9-D",
        "description": "Chose \\(x = 26\\)",
        "rootCause": "Angle Pair Misnamed on Parallel Lines (Equal or Adding to 180) — Took the pair as co-interior and added them to \\(180^{\\circ}\\): \\(4x − 8 + 84 = 180\\), so \\(4x = 104\\) and \\(x = 26\\).",
        "remediation": "Corresponding angles are equal, so \\(4x − 8 = 84\\) and \\(x = 23\\)."
      }
    ]
  },
  {
    "itemId": "d10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Congruent triangles",
    "question": "Why do these marks not prove triangle ABC ≅ triangle PQR?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420.243 291.776\" width=\"420.243\" height=\"291.776\" role=\"img\" aria-label=\"Two triangles side by side, the first on the left: triangle ABC; BC each marked with one tick; CA each marked with two ticks; the angles at A each marked with one small arc; the second on the right: triangle PQR; QR each marked with one tick; RP each marked with two ticks; the angles at P each marked with one small arc.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>Two triangles side by side, the first on the left: triangle ABC; BC each marked with one tick; CA each marked with two ticks; the angles at A each marked with one small arc; the second on the right: triangle PQR; QR each marked with one tick; RP each marked with two ticks; the angles at P each marked with one small arc.</title>\n<polygon class=\"tri\" data-names=\"ABC\" points=\"76.001,213.306 173.501,213.306 154.001,78.206\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<polygon class=\"tri\" data-names=\"PQR\" points=\"226.712,193.297 281.684,213.306 346.215,93.023\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<line class=\"tick\" x1=\"159.634\" y1=\"146.35\" x2=\"167.869\" y2=\"145.161\" stroke=\"#4b3317\" stroke-width=\"2\"/>\n<line class=\"tick\" x1=\"119.904\" y1=\"145.584\" x2=\"112.699\" y2=\"141.424\" stroke=\"#4b3317\" stroke-width=\"2\"/>\n<line class=\"tick\" x1=\"117.304\" y1=\"150.087\" x2=\"110.099\" y2=\"145.927\" stroke=\"#4b3317\" stroke-width=\"2\"/>\n<line class=\"tick\" x1=\"310.283\" y1=\"151.197\" x2=\"317.615\" y2=\"155.131\" stroke=\"#4b3317\" stroke-width=\"2\"/>\n<line class=\"tick\" x1=\"291.129\" y1=\"144.675\" x2=\"285.781\" y2=\"138.302\" stroke=\"#4b3317\" stroke-width=\"2\"/>\n<line class=\"tick\" x1=\"287.146\" y1=\"148.018\" x2=\"281.798\" y2=\"141.644\" stroke=\"#4b3317\" stroke-width=\"2\"/>\n<path class=\"eq-arc\" d=\"M 92.121 213.306 A 16.12 16.12 0 0 0 84.061 199.345\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2\"/>\n<path class=\"eq-arc\" d=\"M 241.86 198.811 A 16.12 16.12 0 0 0 239.06 182.936\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2\"/>\n<text class=\"vertex\" x=\"65.7\" y=\"221.236\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\">A</text>\n<text class=\"vertex\" x=\"182.012\" y=\"223.133\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\">B</text>\n<text class=\"vertex\" x=\"156.752\" y=\"65.5\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\">C</text>\n<text class=\"vertex\" x=\"214.902\" y=\"198.731\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\">P</text>\n<text class=\"vertex\" x=\"280.8\" y=\"226.276\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\">Q</text>\n<text class=\"vertex\" x=\"354.543\" y=\"83.041\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\">R</text>\n</svg></div>",
    "options": [
      {
        "text": "Two sides and an angle never prove congruence",
        "correct": false,
        "feedback": "Chose Two sides and an angle never prove congruence. Said two sides and an angle never prove congruence, but SAS does when the angle lies between the sides; here it does not, so these marks fail.",
        "misconceptionId": "G7-CONGRUENCE:d10-A"
      },
      {
        "text": "The angle ∠BAC is not between the equal sides BC and CA",
        "correct": true,
        "feedback": "Correct. The equal sides are BC and CA, and ∠BAC sits at A between AB and AC, not between them; this is SSA, so SAS cannot be used."
      },
      {
        "text": "Only RHS uses an angle, and ∠BAC is not a right angle",
        "correct": false,
        "feedback": "Chose Only RHS uses an angle, and ∠BAC is not a right angle. Thought the only test with an angle is RHS and asked for \\(90^{\\circ}\\), but SAS also uses an angle, between two equal sides.",
        "misconceptionId": "G7-CONGRUENCE:d10-C"
      },
      {
        "text": "All three angles must be marked, because AAA is the test",
        "correct": false,
        "feedback": "Chose All three angles must be marked, because AAA is the test. Took AAA as a test needing all three angles, but AAA is not a criterion; equal angles alone do not fix the sides.",
        "misconceptionId": "G7-CONGRUENCE:d10-D"
      }
    ],
    "backward": "Extended here beyond Stage 8: seeing why SSA does not prove congruence.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-CONGRUENCE:d10-A",
        "description": "Chose Two sides and an angle never prove congruence",
        "rootCause": "Congruence Condition Misread (SSS, SAS, ASA, RHS Shape) — Said two sides and an angle never prove congruence, but SAS does when the angle lies between the sides; here it does not, so these marks fail.",
        "remediation": "SSS: three sides; SAS: two sides and the angle between them; ASA: two angles and the side between them; RHS: right angle, hypotenuse and a side. SSA and AAA do not prove congruence."
      },
      {
        "misconceptionId": "G7-CONGRUENCE:d10-C",
        "description": "Chose Only RHS uses an angle, and ∠BAC is not a right angle",
        "rootCause": "Congruence Condition Misread (SSS, SAS, ASA, RHS Shape) — Thought the only test with an angle is RHS and asked for \\(90^{\\circ}\\), but SAS also uses an angle, between two equal sides.",
        "remediation": "SSS: three sides; SAS: two sides and the angle between them; ASA: two angles and the side between them; RHS: right angle, hypotenuse and a side. SSA and AAA do not prove congruence."
      },
      {
        "misconceptionId": "G7-CONGRUENCE:d10-D",
        "description": "Chose All three angles must be marked, because AAA is the test",
        "rootCause": "Congruence Condition Misread (SSS, SAS, ASA, RHS Shape) — Took AAA as a test needing all three angles, but AAA is not a criterion; equal angles alone do not fix the sides.",
        "remediation": "SSS: three sides; SAS: two sides and the angle between them; ASA: two angles and the side between them; RHS: right angle, hypotenuse and a side. SSA and AAA do not prove congruence."
      }
    ]
  },
  {
    "itemId": "d11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Angles in a triangle",
    "question": "Triangle ABC: ∠BAC is \\(58^{\\circ}\\), ∠ABC is \\(53^{\\circ}\\), BC produced to D. Find ∠ACD.",
    "options": [
      {
        "text": "\\(69^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(69^{\\circ}\\). Found ∠ACB inside the triangle \\((180 − 58 − 53 = 69)\\), the angle next to ∠ACD on the line; ∠ACD is outside, and \\(180 − 69 = 111\\).",
        "misconceptionId": "G7-ANGLESUM:d11-A"
      },
      {
        "text": "\\(58^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(58^{\\circ}\\). Took the exterior angle ∠ACD as equal to ∠BAC, one of the two opposite interior angles; it equals both added together, \\(58 + 53 = 111\\).",
        "misconceptionId": "G7-OPPOSITE:d11-B"
      },
      {
        "text": "\\(122^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(122^{\\circ}\\). Subtracted ∠BAC from \\(180^{\\circ}\\) \\((180 − 58 = 122)\\) as if ∠ACD and ∠BAC lay on a straight line; ∠ACD pairs with ∠ACB there, and equals the two opposite angles added: \\(58 + 53 = 111\\).",
        "misconceptionId": "G7-OPPOSITE:d11-C"
      },
      {
        "text": "\\(111^{\\circ}\\)",
        "correct": true,
        "feedback": "Correct. ∠ACD is an exterior angle, so it equals the sum of the two opposite interior angles: \\(58 + 53 = 111\\)."
      }
    ],
    "backward": "No Stage 7 source covers an exterior angle as the sum of two interior angles; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-ANGLESUM:d11-A",
        "description": "Chose \\(69^{\\circ}\\)",
        "rootCause": "Angle Total Used Wrongly (Line, Point, Triangle, Quadrilateral) — Found ∠ACB inside the triangle \\((180 − 58 − 53 = 69)\\), the angle next to ∠ACD on the line; ∠ACD is outside, and \\(180 − 69 = 111\\).",
        "remediation": "Angles on a straight line add to 180°, round a point to 360°, in a triangle to 180° and in a quadrilateral to 360°. Take every given angle off the right total."
      },
      {
        "misconceptionId": "G7-OPPOSITE:d11-B",
        "description": "Chose \\(58^{\\circ}\\)",
        "rootCause": "Opposite and Neighbouring Angles Confused (Crossing Lines) — Took the exterior angle ∠ACD as equal to ∠BAC, one of the two opposite interior angles; it equals both added together, \\(58 + 53 = 111\\).",
        "remediation": "Where two lines cross, opposite angles are equal and neighbouring angles (sharing an arm on a straight line) add to 180°."
      },
      {
        "misconceptionId": "G7-OPPOSITE:d11-C",
        "description": "Chose \\(122^{\\circ}\\)",
        "rootCause": "Opposite and Neighbouring Angles Confused (Crossing Lines) — Subtracted ∠BAC from \\(180^{\\circ}\\) \\((180 − 58 = 122)\\) as if ∠ACD and ∠BAC lay on a straight line; ∠ACD pairs with ∠ACB there, and equals the two opposite angles added: \\(58 + 53 = 111\\).",
        "remediation": "Where two lines cross, opposite angles are equal and neighbouring angles (sharing an arm on a straight line) add to 180°."
      }
    ]
  },
  {
    "itemId": "d12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Constructions",
    "question": "Right angle at point B, hypotenuse \\(AC = 10\\) cm, \\(AB = 6\\) cm. Which order builds it?",
    "options": [
      {
        "text": "Draw \\(AB = 6\\) cm; right angle at point B; arc \\(10\\) cm about point B cuts it at point C",
        "correct": false,
        "feedback": "Chose Draw \\(AB = 6\\) cm; right angle at point B; arc \\(10\\) cm about point B cuts it at point C. Swung the hypotenuse arc from the right-angle vertex; the hypotenuse AC is opposite point B, so its arc is about point A.",
        "misconceptionId": "G7-CONSTRUCT:d12-A"
      },
      {
        "text": "Draw \\(AC = 10\\) cm; arc \\(6\\) cm about point A; join, with no right angle",
        "correct": false,
        "feedback": "Chose Draw \\(AC = 10\\) cm; arc \\(6\\) cm about point A; join, with no right angle. Left out the right angle; the point on the \\(6\\) cm arc is then free to slide, and RHS needs the right angle at point B.",
        "misconceptionId": "G7-CONGRUENCE:d12-B"
      },
      {
        "text": "Draw \\(AB = 6\\) cm; right angle at point B; arc \\(10\\) cm about point A cuts it at point C",
        "correct": true,
        "feedback": "Correct. Draw \\(AB = 6\\) cm, raise the right angle at point B, and cut it with an arc of the hypotenuse \\(10\\) cm about point A."
      },
      {
        "text": "Draw \\(AB = 6\\) cm; right angle at point A; arc \\(10\\) cm about point B cuts it at point C",
        "correct": false,
        "feedback": "Chose Draw \\(AB = 6\\) cm; right angle at point A; arc \\(10\\) cm about point B cuts it at point C. Put the right angle at point A, the end of the drawn side; the right angle is at point B, so it is drawn at point B.",
        "misconceptionId": "G7-RIGHTASSUME:d12-D"
      }
    ],
    "backward": "Extended here beyond Stage 8: ordering the steps of an RHS construction.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-CONSTRUCT:d12-A",
        "description": "Chose Draw \\(AB = 6\\) cm; right angle at point B; arc \\(10\\) cm about point B cuts it at point C",
        "rootCause": "Construction Step Misused (Compass Arcs on an Angle) — Swung the hypotenuse arc from the right-angle vertex; the hypotenuse AC is opposite point B, so its arc is about point A.",
        "remediation": "The compass point stays on the centre and the setting is the distance to the pencil. Equal arcs from both ends of a segment give 60°; wider equal arcs from two marks give a perpendicular or a bisector."
      },
      {
        "misconceptionId": "G7-CONGRUENCE:d12-B",
        "description": "Chose Draw \\(AC = 10\\) cm; arc \\(6\\) cm about point A; join, with no right angle",
        "rootCause": "Congruence Condition Misread (SSS, SAS, ASA, RHS Shape) — Left out the right angle; the point on the \\(6\\) cm arc is then free to slide, and RHS needs the right angle at point B.",
        "remediation": "SSS: three sides; SAS: two sides and the angle between them; ASA: two angles and the side between them; RHS: right angle, hypotenuse and a side. SSA and AAA do not prove congruence."
      },
      {
        "misconceptionId": "G7-RIGHTASSUME:d12-D",
        "description": "Chose Draw \\(AB = 6\\) cm; right angle at point A; arc \\(10\\) cm about point B cuts it at point C",
        "rootCause": "Right Angle Taken Where None Is Given (Angle Total) — Put the right angle at point A, the end of the drawn side; the right angle is at point B, so it is drawn at point B.",
        "remediation": "Use a right angle only when the figure marks it or the words say perpendicular. A straight line is 180°, two right angles, not one."
      }
    ]
  },
  {
    "itemId": "d13",
    "order": 13,
    "cluster": "C1",
    "clusterName": "Angle pairs and angles on a line",
    "question": "AB and CD cross at point O. ∠AOC is \\(37^{\\circ}\\). Find \\(\\angle AOD − \\angle BOD\\).",
    "options": [
      {
        "text": "\\(143^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(143^{\\circ}\\). Found ∠AOD as \\(180 − 37 = 143\\) and stopped there; the question asks how much bigger it is than ∠BOD, which equals ∠AOC at \\(37^{\\circ}\\), so \\(143 − 37 = 106\\).",
        "misconceptionId": "G7-WRONGQ:d13-A"
      },
      {
        "text": "\\(16^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(16^{\\circ}\\). Used \\(90\\) instead of \\(180\\) for line CD, so ∠AOD is \\(90 − 37 = 53\\) and the difference \\(53 − 37 = 16\\); ∠AOC and ∠AOD lie on line CD and add to \\(180^{\\circ}\\), so ∠AOD is \\(143\\).",
        "misconceptionId": "G7-WRONGOP:d13-B"
      },
      {
        "text": "\\(113^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(113^{\\circ}\\). Took only the \\(30\\) of \\(37\\) from \\(143\\) \\((143 − 30 = 113)\\) and left out the \\(7\\); the full \\(37\\) must go, \\(113 − 7 = 106\\).",
        "misconceptionId": "G7-INCOMPLETE:d13-C"
      },
      {
        "text": "\\(106^{\\circ}\\)",
        "correct": true,
        "feedback": "Correct. ∠AOD is \\(180 − 37 = 143^{\\circ}\\) on line CD, and ∠BOD equals ∠AOC, which is \\(37^{\\circ}\\), because they are vertically opposite, so \\(143 − 37 = 106^{\\circ}\\)."
      }
    ],
    "backward": "Angles on parallel lines, transversals and intersecting lines, from Stage 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-WRONGQ:d13-A",
        "description": "Chose \\(143^{\\circ}\\)",
        "rootCause": "Wrong Value Reported — Found ∠AOD as \\(180 − 37 = 143\\) and stopped there; the question asks how much bigger it is than ∠BOD, which equals ∠AOC at \\(37^{\\circ}\\), so \\(143 − 37 = 106\\).",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G7-WRONGOP:d13-B",
        "description": "Chose \\(16^{\\circ}\\)",
        "rootCause": "Wrong Operation Substituted — Used \\(90\\) instead of \\(180\\) for line CD, so ∠AOD is \\(90 − 37 = 53\\) and the difference \\(53 − 37 = 16\\); ∠AOC and ∠AOD lie on line CD and add to \\(180^{\\circ}\\), so ∠AOD is \\(143\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:d13-C",
        "description": "Chose \\(113^{\\circ}\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Took only the \\(30\\) of \\(37\\) from \\(143\\) \\((143 − 30 = 113)\\) and left out the \\(7\\); the full \\(37\\) must go, \\(113 − 7 = 106\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "d14",
    "order": 14,
    "cluster": "C4",
    "clusterName": "Sides, altitudes and medians",
    "question": "AD is a median and \\(BD = 16\\) cm. Find the value of \\(x\\).<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 259.965 269.86\" width=\"259.965\" height=\"269.86\" role=\"img\" aria-label=\"A triangle ABC; sides labelled: BC is (2x + 4) cm; a dashed line from A to D on the opposite side, with one tick on each half of that side. The figure is not drawn to scale.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A triangle ABC; sides labelled: BC is (2x + 4) cm; a dashed line from A to D on the opposite side, with one tick on each half of that side. The figure is not drawn to scale.</title>\n<polygon class=\"tri\" data-names=\"ABC\" points=\"77.053,194.131 174.553,194.131 71.203,77.278\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<line class=\"cevian\" x1=\"77.053\" y1=\"194.131\" x2=\"122.878\" y2=\"135.705\" stroke=\"#bb7125\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<line class=\"mid-tick\" x1=\"145.6\" y1=\"167.674\" x2=\"151.832\" y2=\"162.162\" stroke=\"#4b3317\" stroke-width=\"2\"/>\n<line class=\"mid-tick\" x1=\"93.925\" y1=\"109.247\" x2=\"100.157\" y2=\"103.735\" stroke=\"#4b3317\" stroke-width=\"2\"/>\n<text class=\"side-label\" x=\"159.195\" y=\"103.585\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">(2x + 4) cm</text>\n<text class=\"vertex\" x=\"130.901\" y=\"125.475\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\">D</text>\n<text class=\"vertex\" x=\"69.03\" y=\"204.36\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\">A</text>\n<text class=\"vertex\" x=\"185.79\" y=\"200.669\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\">B</text>\n<text class=\"vertex\" x=\"65.7\" y=\"65.5\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\">C</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(x = 6\\)",
        "correct": false,
        "feedback": "Chose \\(x = 6\\). Set BC equal to BD (\\(2x + 4 = 16\\), so \\(2x = 12\\)) and ignored that D is the midpoint; \\(BC = 2 × 16 = 32\\), so \\(2x + 4 = 32\\).",
        "misconceptionId": "G7-ALTMED:d14-A"
      },
      {
        "text": "\\(x = 16\\)",
        "correct": false,
        "feedback": "Chose \\(x = 16\\). Left out the \\(4\\) and solved \\(2x = 32\\) \\((x = 16)\\); the equation is \\(2x + 4 = 32\\), so \\(2x = 32 − 4 = 28\\) and \\(x = 14\\).",
        "misconceptionId": "G7-INCOMPLETE:d14-B"
      },
      {
        "text": "\\(x = 14\\)",
        "correct": true,
        "feedback": "Correct. D is the midpoint, so \\(BC = 2 × 16 = 32\\); then \\(2x + 4 = 32\\), \\(2x = 28\\) and \\(x = 14\\)."
      },
      {
        "text": "\\(x = 18\\)",
        "correct": false,
        "feedback": "Chose \\(x = 18\\). Added the \\(4\\) to \\(32\\) instead of taking it away (\\(2x = 36\\), \\(x = 18\\)); from \\(2x + 4 = 32\\) take \\(4\\) from both sides, so \\(2x = 28\\) and \\(x = 14\\).",
        "misconceptionId": "G7-OPSWAP:d14-D"
      }
    ],
    "backward": "Extended here beyond Stage 8: the median and an equation in \\(x\\).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-ALTMED:d14-A",
        "description": "Chose \\(x = 6\\)",
        "rootCause": "Altitude, Median and Side Confused (Lines in a Triangle Geometry) — Set BC equal to BD (\\(2x + 4 = 16\\), so \\(2x = 12\\)) and ignored that D is the midpoint; \\(BC = 2 × 16 = 32\\), so \\(2x + 4 = 32\\).",
        "remediation": "An altitude meets the opposite side at 90°; a median goes to the midpoint of the opposite side."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:d14-B",
        "description": "Chose \\(x = 16\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Left out the \\(4\\) and solved \\(2x = 32\\) \\((x = 16)\\); the equation is \\(2x + 4 = 32\\), so \\(2x = 32 − 4 = 28\\) and \\(x = 14\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G7-OPSWAP:d14-D",
        "description": "Chose \\(x = 18\\)",
        "rootCause": "Wrong Operation Substituted — Added the \\(4\\) to \\(32\\) instead of taking it away (\\(2x = 36\\), \\(x = 18\\)); from \\(2x + 4 = 32\\) take \\(4\\) from both sides, so \\(2x = 28\\) and \\(x = 14\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "d15",
    "order": 15,
    "cluster": "C2",
    "clusterName": "Parallel lines and a transversal",
    "question": "AB ∥ CD. Co-interior angles are \\((x + 40)\\)° and \\((4x − 20)\\)°. Find the value of \\(x\\).",
    "options": [
      {
        "text": "\\(x = 32\\)",
        "correct": true,
        "feedback": "Correct. Co-interior angles add to \\(180^{\\circ}\\): \\((x + 40) + (4x − 20) = 5x + 20 = 180\\), so \\(5x = 160\\) and \\(x = 32\\)."
      },
      {
        "text": "\\(x = 24\\)",
        "correct": false,
        "feedback": "Chose \\(x = 24\\). Added the \\(20\\) instead of subtracting it: \\(x + 40 + 4x + 20 = 180\\) gives \\(5x = 120\\), so \\(x = 24\\). The sum is \\(x + 40 + 4x − 20 = 5x + 20 = 180\\), so \\(5x = 160\\) and \\(x = 32\\).",
        "misconceptionId": "G7-OPSWAP:d15-B"
      },
      {
        "text": "\\(x = 36\\)",
        "correct": false,
        "feedback": "Chose \\(x = 36\\). Left out the constants and solved \\(5x = 180\\), so \\(x = 36\\). Keeping them, \\(x + 40 + 4x − 20 = 5x + 20 = 180\\), so \\(5x = 160\\) and \\(x = 32\\).",
        "misconceptionId": "G7-CONSTDROP:d15-C"
      },
      {
        "text": "\\(x = 20\\)",
        "correct": false,
        "feedback": "Chose \\(x = 20\\). Took co-interior angles as equal: \\(x + 40 = 4x − 20\\), so \\(3x = 60\\) and \\(x = 20\\). Co-interior angles add to \\(180^{\\circ}\\), so \\(5x + 20 = 180\\) and \\(x = 32\\).",
        "misconceptionId": "G7-PARALLELPAIR:d15-D"
      }
    ],
    "backward": "No Stage 7 source covers an equation in \\(x\\) from co-interior angles; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-OPSWAP:d15-B",
        "description": "Chose \\(x = 24\\)",
        "rootCause": "Wrong Operation Substituted — Added the \\(20\\) instead of subtracting it: \\(x + 40 + 4x + 20 = 180\\) gives \\(5x = 120\\), so \\(x = 24\\).",
        "remediation": "The sum is \\(x + 40 + 4x − 20 = 5x + 20 = 180\\), so \\(5x = 160\\) and \\(x = 32\\)."
      },
      {
        "misconceptionId": "G7-CONSTDROP:d15-C",
        "description": "Chose \\(x = 36\\)",
        "rootCause": "Terms Ignored When Collecting (Constants Dropped) — Left out the constants and solved \\(5x = 180\\), so \\(x = 36\\).",
        "remediation": "Keeping them, \\(x + 40 + 4x − 20 = 5x + 20 = 180\\), so \\(5x = 160\\) and \\(x = 32\\)."
      },
      {
        "misconceptionId": "G7-PARALLELPAIR:d15-D",
        "description": "Chose \\(x = 20\\)",
        "rootCause": "Angle Pair Misnamed on Parallel Lines (Equal or Adding to 180) — Took co-interior angles as equal: \\(x + 40 = 4x − 20\\), so \\(3x = 60\\) and \\(x = 20\\).",
        "remediation": "Co-interior angles add to \\(180^{\\circ}\\), so \\(5x + 20 = 180\\) and \\(x = 32\\)."
      }
    ]
  },
  {
    "itemId": "d16",
    "order": 16,
    "cluster": "C5",
    "clusterName": "Congruent triangles",
    "question": "triangle ABC ≅ triangle PQR, BC is \\((x + 8)\\) cm and QR is \\((2x − 9)\\) cm. Find BC.",
    "options": [
      {
        "text": "\\(9\\) cm",
        "correct": false,
        "feedback": "Chose \\(9\\) cm. Moved \\(8\\) across the equals sign without changing its sign: \\(x = 2x − 9 + 8\\) gives \\(x = 1\\), and then BC is \\(1 + 8\\), which is \\(9\\).",
        "misconceptionId": "G7-INCOMPLETE:d16-A"
      },
      {
        "text": "\\(25\\) cm",
        "correct": true,
        "feedback": "Correct. B pairs with Q and C with R, so BC equals QR: \\(x + 8 = 2x − 9\\), so \\(x = 17\\) and BC is \\(17 + 8\\), which is \\(25\\) cm."
      },
      {
        "text": "\\(50\\) cm",
        "correct": false,
        "feedback": "Chose \\(50\\) cm. Added the two lengths BC and QR, \\(25 + 25 = 50\\), but they are the same length, so BC is one of them.",
        "misconceptionId": "G7-OTHER:d16-C"
      },
      {
        "text": "\\(17\\) cm",
        "correct": false,
        "feedback": "Chose \\(17\\) cm. Solved \\(x + 8 = 2x − 9\\) correctly as \\(x = 17\\) and stopped, giving the value of \\(x\\); BC is \\(17 + 8\\), which is \\(25\\) cm, not \\(17\\) cm.",
        "misconceptionId": "G7-XNOTANGLE:d16-D"
      }
    ],
    "backward": "Congruent shapes have equal corresponding sides and angles, from Stage 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-INCOMPLETE:d16-A",
        "description": "Chose \\(9\\) cm",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Moved \\(8\\) across the equals sign without changing its sign: \\(x = 2x − 9 + 8\\) gives \\(x = 1\\), and then BC is \\(1 + 8\\), which is \\(9\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G7-OTHER:d16-C",
        "description": "Chose \\(50\\) cm",
        "rootCause": "Not Yet Grouped (Grade 7) — Added the two lengths BC and QR, \\(25 + 25 = 50\\), but they are the same length, so BC is one of them.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G7-XNOTANGLE:d16-D",
        "description": "Chose \\(17\\) cm",
        "rootCause": "Wrong Value Reported (Solved for x Only) — Solved \\(x + 8 = 2x − 9\\) correctly as \\(x = 17\\) and stopped, giving the value of \\(x\\); BC is \\(17 + 8\\), which is \\(25\\) cm, not \\(17\\) cm.",
        "remediation": "After solving for x, put x back into the expression the question asks about."
      }
    ]
  },
  {
    "itemId": "d17",
    "order": 17,
    "cluster": "C3",
    "clusterName": "Angles in a triangle",
    "question": "Triangle ABC is equilateral. D is on BC and ∠DAC is \\(24^{\\circ}\\). Find ∠ADB.",
    "options": [
      {
        "text": "\\(36^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(36^{\\circ}\\). Subtracted \\(24\\) from the \\(60^{\\circ}\\) angle of the equilateral triangle \\((60 − 24 = 36)\\) and found ∠BAD; ∠ADB is the angle at D, and \\(24 + 60 = 84\\).",
        "misconceptionId": "G7-ANGLESUM:d17-A"
      },
      {
        "text": "\\(156^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(156^{\\circ}\\). Subtracted \\(24\\) from \\(180^{\\circ}\\) \\((180 − 24 = 156)\\) and ignored the \\(60^{\\circ}\\) angle at C; both come off: \\(180 − 24 − 60 = 96\\) is ∠ADC, and ∠ADB is \\(180 − 96 = 84\\).",
        "misconceptionId": "G7-THIRDANGLE:d17-B"
      },
      {
        "text": "\\(96^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(96^{\\circ}\\). Found ∠ADC inside triangle ADC \\((180 − 24 − 60 = 96)\\); ∠ADB is the other angle at D on the line BC, and \\(180 − 96 = 84\\).",
        "misconceptionId": "G7-ANGLESUM:d17-C"
      },
      {
        "text": "\\(84^{\\circ}\\)",
        "correct": true,
        "feedback": "Correct. Each angle of the equilateral triangle is \\(60^{\\circ}\\), so ∠ACD is \\(60^{\\circ}\\), and ∠ADB is exterior to triangle ADC: \\(24 + 60 = 84\\)."
      }
    ],
    "backward": "No Stage 7 source covers an equilateral triangle with an exterior angle; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-ANGLESUM:d17-A",
        "description": "Chose \\(36^{\\circ}\\)",
        "rootCause": "Angle Total Used Wrongly (Line, Point, Triangle, Quadrilateral) — Subtracted \\(24\\) from the \\(60^{\\circ}\\) angle of the equilateral triangle \\((60 − 24 = 36)\\) and found ∠BAD; ∠ADB is the angle at D, and \\(24 + 60 = 84\\).",
        "remediation": "Angles on a straight line add to 180°, round a point to 360°, in a triangle to 180° and in a quadrilateral to 360°. Take every given angle off the right total."
      },
      {
        "misconceptionId": "G7-THIRDANGLE:d17-B",
        "description": "Chose \\(156^{\\circ}\\)",
        "rootCause": "Third Angle Not Taken From the Total (Angle Sum) — Subtracted \\(24\\) from \\(180^{\\circ}\\) \\((180 − 24 = 156)\\) and ignored the \\(60^{\\circ}\\) angle at C; both come off: \\(180 − 24 − 60 = 96\\) is ∠ADC, and ∠ADB is \\(180 − 96 = 84\\).",
        "remediation": "The angles of a triangle add to 180°: add the known angles, then take the total away from 180°."
      },
      {
        "misconceptionId": "G7-ANGLESUM:d17-C",
        "description": "Chose \\(96^{\\circ}\\)",
        "rootCause": "Angle Total Used Wrongly (Line, Point, Triangle, Quadrilateral) — Found ∠ADC inside triangle ADC \\((180 − 24 − 60 = 96)\\); ∠ADB is the other angle at D on the line BC, and \\(180 − 96 = 84\\).",
        "remediation": "Angles on a straight line add to 180°, round a point to 360°, in a triangle to 180° and in a quadrilateral to 360°. Take every given angle off the right total."
      }
    ]
  },
  {
    "itemId": "d18",
    "order": 18,
    "cluster": "C6",
    "clusterName": "Constructions",
    "question": "Which steps give the perpendicular bisector of \\(AB = 14\\) cm?",
    "options": [
      {
        "text": "Arcs of \\(5\\) cm from both ends; join the two crossing points",
        "correct": false,
        "feedback": "Chose Arcs of \\(5\\) cm from both ends; join the two crossing points. Took a width below half of AB, \\(14 ÷ 2 = 7\\), and \\(5\\) is less than \\(7\\), so the arcs never meet.",
        "misconceptionId": "G7-CONSTRUCT:d18-A"
      },
      {
        "text": "Arcs of \\(9\\) cm from both ends; join the two crossing points",
        "correct": true,
        "feedback": "Correct. Equal arcs of \\(9\\) cm, which is more than half of \\(14\\) cm, cross twice; the line through the two crossing points is the perpendicular bisector."
      },
      {
        "text": "Arcs of \\(9\\) cm from both ends; join one crossing point to point A",
        "correct": false,
        "feedback": "Chose Arcs of \\(9\\) cm from both ends; join one crossing point to point A. Joined a crossing point to an end of AB; that line does not cut AB at right angles, and the two crossing points must be joined.",
        "misconceptionId": "G7-CONSTRUCT:d18-C"
      },
      {
        "text": "Arcs of \\(9\\) cm and \\(5\\) cm from the two ends; join the crossing points",
        "correct": false,
        "feedback": "Chose Arcs of \\(9\\) cm and \\(5\\) cm from the two ends; join the crossing points. Used unequal widths; the crossing points are then not equally far from both ends, so the line is not the bisector.",
        "misconceptionId": "G7-CONSTRUCT:d18-D"
      }
    ],
    "backward": "No Stage 7 source covers the compass construction of a perpendicular bisector; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-CONSTRUCT:d18-A",
        "description": "Chose Arcs of \\(5\\) cm from both ends; join the two crossing points",
        "rootCause": "Construction Step Misused (Compass Arcs on an Angle) — Took a width below half of AB, \\(14 ÷ 2 = 7\\), and \\(5\\) is less than \\(7\\), so the arcs never meet.",
        "remediation": "The compass point stays on the centre and the setting is the distance to the pencil. Equal arcs from both ends of a segment give 60°; wider equal arcs from two marks give a perpendicular or a bisector."
      },
      {
        "misconceptionId": "G7-CONSTRUCT:d18-C",
        "description": "Chose Arcs of \\(9\\) cm from both ends; join one crossing point to point A",
        "rootCause": "Construction Step Misused (Compass Arcs on an Angle) — Joined a crossing point to an end of AB; that line does not cut AB at right angles, and the two crossing points must be joined.",
        "remediation": "The compass point stays on the centre and the setting is the distance to the pencil. Equal arcs from both ends of a segment give 60°; wider equal arcs from two marks give a perpendicular or a bisector."
      },
      {
        "misconceptionId": "G7-CONSTRUCT:d18-D",
        "description": "Chose Arcs of \\(9\\) cm and \\(5\\) cm from the two ends; join the crossing points",
        "rootCause": "Construction Step Misused (Compass Arcs on an Angle) — Used unequal widths; the crossing points are then not equally far from both ends, so the line is not the bisector.",
        "remediation": "The compass point stays on the centre and the setting is the distance to the pencil. Equal arcs from both ends of a segment give 60°; wider equal arcs from two marks give a perpendicular or a bisector."
      }
    ]
  },
  {
    "itemId": "d19",
    "order": 19,
    "cluster": "C1",
    "clusterName": "Angle pairs and angles on a line",
    "question": "AB, CD cross at O. ∠AOC is \\((3x + 10)\\)°, ∠AOD is \\((2x + 20)\\)°. First wrong step? Step 1: ∠AOC and ∠AOD add to \\(180^{\\circ}\\), as they lie on line CD. Step 2: \\(3x + 2x = 180\\), so \\(5x = 180\\). Step 3: \\(x = 36\\).",
    "options": [
      {
        "text": "Step 2: \\(3x + 2x = 180\\), so \\(5x = 180\\)",
        "correct": true,
        "feedback": "Correct. Step 2 drops the constants: \\((3x + 10) + (2x + 20) = 5x + 30\\), so \\(5x + 30 = 180\\), \\(5x = 150\\) and \\(x = 30\\)."
      },
      {
        "text": "Step 1: ∠AOC and ∠AOD add to \\(180^{\\circ}\\), as they lie on line CD",
        "correct": false,
        "feedback": "Chose Step 1: ∠AOC and ∠AOD add to \\(180^{\\circ}\\), as they lie on line CD. Believed neighbouring angles at a crossing add to \\(90^{\\circ}\\), like complements; angles on a straight line add to \\(180^{\\circ}\\), so Step 1 is right.",
        "misconceptionId": "G7-STEP:d19-B"
      },
      {
        "text": "Step 3: \\(x = 36\\)",
        "correct": false,
        "feedback": "Chose Step 3: \\(x = 36\\). Thought solving \\(5x = 180\\) meant multiplying, \\(5 × 180 = 900\\), so \\(36\\) looked wrong; the inverse of multiplying by \\(5\\) is dividing, and \\(180 ÷ 5 = 36\\), so Step 3 follows from Step 2.",
        "misconceptionId": "G7-STEP:d19-C"
      },
      {
        "text": "No step is wrong",
        "correct": false,
        "feedback": "Chose No step is wrong. Saw that \\(180 ÷ 5 = 36\\) is a whole number and did not check Step 2 against the stem; the constants \\(10\\) and \\(20\\) were left out, so the working should read \\(5x + 30 = 180\\).",
        "misconceptionId": "G7-STEP:d19-D"
      }
    ],
    "backward": "No Stage 7 source covers spotting the first wrong step in an angle chase; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-STEP:d19-B",
        "description": "Chose Step 1: ∠AOC and ∠AOD add to \\(180^{\\circ}\\), as they lie on line CD",
        "rootCause": "Error Location Misidentified — Believed neighbouring angles at a crossing add to \\(90^{\\circ}\\), like complements; angles on a straight line add to \\(180^{\\circ}\\), so Step 1 is right.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G7-STEP:d19-C",
        "description": "Chose Step 3: \\(x = 36\\)",
        "rootCause": "Error Location Misidentified — Thought solving \\(5x = 180\\) meant multiplying, \\(5 × 180 = 900\\), so \\(36\\) looked wrong; the inverse of multiplying by \\(5\\) is dividing, and \\(180 ÷ 5 = 36\\), so Step 3 follows from Step 2.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G7-STEP:d19-D",
        "description": "Chose No step is wrong",
        "rootCause": "Error Location Misidentified — Saw that \\(180 ÷ 5 = 36\\) is a whole number and did not check Step 2 against the stem; the constants \\(10\\) and \\(20\\) were left out, so the working should read \\(5x + 30 = 180\\).",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      }
    ]
  },
  {
    "itemId": "d20",
    "order": 20,
    "cluster": "C4",
    "clusterName": "Sides, altitudes and medians",
    "question": "\\(BC = 12\\) cm. AD is an altitude of the isosceles triangle. Find DC.<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 283.152 288.272\" width=\"283.152\" height=\"288.272\" role=\"img\" aria-label=\"A triangle ABC; sides labelled: AB is 10 cm; AB and CA each marked with one tick; a dashed line from A to D on the opposite side, with a right-angle square where it meets that side.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A triangle ABC; sides labelled: AB is 10 cm; AB and CA each marked with one tick; a dashed line from A to D on the opposite side, with a right-angle square where it meets that side.</title>\n<polygon class=\"tri\" data-names=\"ABC\" points=\"76.1,202.972 206.1,202.972 112.5,78.172\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<line class=\"cevian\" x1=\"76.1\" y1=\"202.972\" x2=\"159.3\" y2=\"140.572\" stroke=\"#bb7125\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<line class=\"tick\" x1=\"141.1\" y1=\"198.812\" x2=\"141.1\" y2=\"207.132\" stroke=\"#4b3317\" stroke-width=\"2\"/>\n<line class=\"tick\" x1=\"98.294\" y1=\"141.736\" x2=\"90.306\" y2=\"139.407\" stroke=\"#4b3317\" stroke-width=\"2\"/>\n<path class=\"right-angle\" d=\"M 152.124 131.004 L 142.556 138.18 L 149.732 147.748\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2\"/>\n<text class=\"side-label\" x=\"141.1\" y=\"222.772\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">10 cm</text>\n<text class=\"vertex\" x=\"169.7\" y=\"132.772\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\">D</text>\n<text class=\"vertex\" x=\"65.7\" y=\"210.772\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\">A</text>\n<text class=\"vertex\" x=\"217.452\" y=\"209.307\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\">B</text>\n<text class=\"vertex\" x=\"109.596\" y=\"65.5\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\">C</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(12\\) cm",
        "correct": false,
        "feedback": "Chose \\(12\\) cm. Took DC as the whole base \\(BC = 12\\) cm; the foot D lies part way along BC, so DC is only a part of it.",
        "misconceptionId": "G7-INCOMPLETE:d20-A"
      },
      {
        "text": "\\(5\\) cm",
        "correct": false,
        "feedback": "Chose \\(5\\) cm. Halved the equal side AB \\((10 ÷ 2 = 5)\\) instead of halving the base; DC is half of BC, \\(12 ÷ 2 = 6\\).",
        "misconceptionId": "G7-OPSWAP:d20-B"
      },
      {
        "text": "\\(6\\) cm",
        "correct": true,
        "feedback": "Correct. \\(AB = CA\\), so the altitude from A meets BC at its midpoint, and \\(DC = 12 ÷ 2 = 6\\) cm."
      },
      {
        "text": "\\(4\\) cm",
        "correct": false,
        "feedback": "Chose \\(4\\) cm. Divided BC into thirds \\((12 ÷ 3 = 4)\\), as if the foot were a third of the way along; the foot is the midpoint, so \\(DC = 12 ÷ 2 = 6\\).",
        "misconceptionId": "G7-BISECT:d20-D"
      }
    ],
    "backward": "Extended here beyond Stage 8: the altitude of an isosceles triangle.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-INCOMPLETE:d20-A",
        "description": "Chose \\(12\\) cm",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Took DC as the whole base \\(BC = 12\\) cm; the foot D lies part way along BC, so DC is only a part of it.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G7-OPSWAP:d20-B",
        "description": "Chose \\(5\\) cm",
        "rootCause": "Wrong Operation Substituted — Halved the equal side AB \\((10 ÷ 2 = 5)\\) instead of halving the base; DC is half of BC, \\(12 ÷ 2 = 6\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G7-BISECT:d20-D",
        "description": "Chose \\(4\\) cm",
        "rootCause": "Bisected Angle Halved or Doubled Wrongly (Angle Bisector) — Divided BC into thirds \\((12 ÷ 3 = 4)\\), as if the foot were a third of the way along; the foot is the midpoint, so \\(DC = 12 ÷ 2 = 6\\).",
        "remediation": "A bisector splits an angle into two equal halves: half = whole ÷ 2, and whole = half × 2. Check which one the question gives and which it asks for."
      }
    ]
  },
  {
    "itemId": "d21",
    "order": 21,
    "cluster": "C2",
    "clusterName": "Parallel lines and a transversal",
    "question": "Are the two lines parallel, and why?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 314.71 259.004\" width=\"314.71\" height=\"259.004\" role=\"img\" aria-label=\"Two straight lines, with no mark on either saying whether they are parallel, are cut by a straight line at P on the first and Q on the second; marked: 112° upper right at P; 68° upper left at Q. The figure is not drawn to scale.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>Two straight lines, with no mark on either saying whether they are parallel, are cut by a straight line at P on the first and Q on the second; marked: 112° upper right at P; 68° upper left at Q. The figure is not drawn to scale.</title>\n<line class=\"ray\" x1=\"83.11\" y1=\"105.644\" x2=\"254.71\" y2=\"105.644\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"60\" y1=\"162.844\" x2=\"231.6\" y2=\"162.844\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"131.19\" y1=\"199.004\" x2=\"183.52\" y2=\"69.483\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<path class=\"angle-arc\" d=\"M 179.137 80.331 A 27.3 27.3 0 0 0 141.61 105.644\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2\"/>\n<text class=\"angle-label\" x=\"141.833\" y=\"65.5\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">112°</text>\n<path class=\"angle-arc\" d=\"M 173.1 162.844 A 27.3 27.3 0 0 0 156.027 137.531\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2\"/>\n<text class=\"angle-label\" x=\"185.652\" y=\"135.963\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">68°</text>\n</svg></div>",
    "options": [
      {
        "text": "No: \\(112^{\\circ}\\) and \\(68^{\\circ}\\) do not add to \\(360^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose No: \\(112^{\\circ}\\) and \\(68^{\\circ}\\) do not add to \\(360^{\\circ}\\). Tested the sum against \\(360^{\\circ}\\) instead of \\(180^{\\circ}\\). Co-interior angles on parallel lines add to \\(180^{\\circ}\\), and \\(112 + 68 = 180^{\\circ}\\), so the lines are parallel.",
        "misconceptionId": "G7-WRONGOP:d21-A"
      },
      {
        "text": "Yes: \\(112^{\\circ}\\) and \\(68^{\\circ}\\) are alternate angles, adding to \\(180^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose Yes: \\(112^{\\circ}\\) and \\(68^{\\circ}\\) are alternate angles, adding to \\(180^{\\circ}\\). Named the pair alternate and then used the co-interior sum; alternate angles are equal, and \\(112^{\\circ}\\) and \\(68^{\\circ}\\) are not an alternate pair. The angle opposite \\(112^{\\circ}\\) is co-interior with \\(68^{\\circ}\\), and \\(112 + 68 = 180^{\\circ}\\), so the lines are parallel.",
        "misconceptionId": "G7-PARALLELPAIR:d21-B"
      },
      {
        "text": "No: \\(112^{\\circ}\\) and \\(68^{\\circ}\\) are corresponding angles but unequal",
        "correct": false,
        "feedback": "Chose No: \\(112^{\\circ}\\) and \\(68^{\\circ}\\) are corresponding angles but unequal. Took the pair as corresponding and expected them equal; they are not corresponding, since the angle opposite \\(112^{\\circ}\\) is co-interior with \\(68^{\\circ}\\), and \\(112 + 68 = 180^{\\circ}\\) shows the lines are parallel.",
        "misconceptionId": "G7-PARALLELPAIR:d21-C"
      },
      {
        "text": "Yes: the angle opposite \\(112^{\\circ}\\) and \\(68^{\\circ}\\) are co-interior, adding to \\(180^{\\circ}\\)",
        "correct": true,
        "feedback": "Correct. The angle opposite \\(112^{\\circ}\\) is also \\(112^{\\circ}\\) and is co-interior with \\(68^{\\circ}\\); \\(112 + 68 = 180^{\\circ}\\), so the lines are parallel."
      }
    ],
    "backward": "No Stage 7 source covers testing whether lines are parallel from two angles; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-WRONGOP:d21-A",
        "description": "Chose No: \\(112^{\\circ}\\) and \\(68^{\\circ}\\) do not add to \\(360^{\\circ}\\)",
        "rootCause": "Wrong Operation Substituted — Tested the sum against \\(360^{\\circ}\\) instead of \\(180^{\\circ}\\).",
        "remediation": "Co-interior angles on parallel lines add to \\(180^{\\circ}\\), and \\(112 + 68 = 180^{\\circ}\\), so the lines are parallel."
      },
      {
        "misconceptionId": "G7-PARALLELPAIR:d21-B",
        "description": "Chose Yes: \\(112^{\\circ}\\) and \\(68^{\\circ}\\) are alternate angles, adding to \\(180^{\\circ}\\)",
        "rootCause": "Angle Pair Misnamed on Parallel Lines (Equal or Adding to 180) — Named the pair alternate and then used the co-interior sum; alternate angles are equal, and \\(112^{\\circ}\\) and \\(68^{\\circ}\\) are not an alternate pair.",
        "remediation": "The angle opposite \\(112^{\\circ}\\) is co-interior with \\(68^{\\circ}\\), and \\(112 + 68 = 180^{\\circ}\\), so the lines are parallel."
      },
      {
        "misconceptionId": "G7-PARALLELPAIR:d21-C",
        "description": "Chose No: \\(112^{\\circ}\\) and \\(68^{\\circ}\\) are corresponding angles but unequal",
        "rootCause": "Angle Pair Misnamed on Parallel Lines (Equal or Adding to 180) — Took the pair as corresponding and expected them equal; they are not corresponding, since the angle opposite \\(112^{\\circ}\\) is co-interior with \\(68^{\\circ}\\), and \\(112 + 68 = 180^{\\circ}\\) shows the lines are parallel.",
        "remediation": "On parallel lines, alternate and corresponding angles are equal; co-interior angles add to 180°."
      }
    ]
  },
  {
    "itemId": "d22",
    "order": 22,
    "cluster": "C5",
    "clusterName": "Congruent triangles",
    "question": "Which criterion proves triangle ABC ≅ triangle PQR?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 377.344 311.617\" width=\"377.344\" height=\"311.617\" role=\"img\" aria-label=\"Two triangles side by side, the first on the left: triangle ABC; angles marked: a right-angle square at B; AB each marked with one tick; CA each marked with two ticks; the second on the right: triangle PQR; angles marked: a right-angle square at Q; PQ each marked with one tick; RP each marked with two ticks.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>Two triangles side by side, the first on the left: triangle ABC; angles marked: a right-angle square at B; AB each marked with one tick; CA each marked with two ticks; the second on the right: triangle PQR; angles marked: a right-angle square at Q; PQ each marked with one tick; RP each marked with two ticks.</title>\n<polygon class=\"tri\" data-names=\"ABC\" points=\"76.517,234.006 170.117,234.006 170.117,109.206\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<polygon class=\"tri\" data-names=\"PQR\" points=\"222.617,234.006 299.289,180.319 227.707,78.089\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<line class=\"tick\" x1=\"123.317\" y1=\"229.846\" x2=\"123.317\" y2=\"238.166\" stroke=\"#4b3317\" stroke-width=\"2\"/>\n<line class=\"tick\" x1=\"128.205\" y1=\"172.022\" x2=\"121.549\" y2=\"167.03\" stroke=\"#4b3317\" stroke-width=\"2\"/>\n<line class=\"tick\" x1=\"125.085\" y1=\"176.182\" x2=\"118.429\" y2=\"171.19\" stroke=\"#4b3317\" stroke-width=\"2\"/>\n<line class=\"tick\" x1=\"258.567\" y1=\"203.755\" x2=\"263.339\" y2=\"210.57\" stroke=\"#4b3317\" stroke-width=\"2\"/>\n<line class=\"tick\" x1=\"229.404\" y1=\"153.585\" x2=\"221.089\" y2=\"153.313\" stroke=\"#4b3317\" stroke-width=\"2\"/>\n<line class=\"tick\" x1=\"229.235\" y1=\"158.782\" x2=\"220.919\" y2=\"158.51\" stroke=\"#4b3317\" stroke-width=\"2\"/>\n<path class=\"right-angle\" d=\"M 170.117 222.046 L 158.157 222.046 L 158.157 234.006\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2\"/>\n<path class=\"right-angle\" d=\"M 292.429 170.522 L 282.632 177.382 L 289.492 187.179\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2\"/>\n<text class=\"vertex\" x=\"65.7\" y=\"241.217\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\">A</text>\n<text class=\"vertex\" x=\"177.917\" y=\"244.406\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\">B</text>\n<text class=\"vertex\" x=\"174.681\" y=\"97.034\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\">C</text>\n<text class=\"vertex\" x=\"217.892\" y=\"246.117\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\">P</text>\n<text class=\"vertex\" x=\"311.644\" y=\"184.365\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\">Q</text>\n<text class=\"vertex\" x=\"224.464\" y=\"65.5\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\">R</text>\n</svg></div>",
    "options": [
      {
        "text": "SSS: AB equals PQ, BC equals QR and AC equals PR",
        "correct": false,
        "feedback": "Chose SSS: AB equals PQ, BC equals QR and AC equals PR. Assumed BC equals QR because the triangles look alike, but BC and QR are not marked, so SSS is not shown.",
        "misconceptionId": "G7-CONGRUENCE:d22-A"
      },
      {
        "text": "SAS: AB equals PQ, AC equals PR and ∠ABC equals ∠PQR",
        "correct": false,
        "feedback": "Chose SAS: AB equals PQ, AC equals PR and ∠ABC equals ∠PQR. Read the right angle as the angle between AB and AC and used SAS, but ∠ABC lies between AB and BC, so SAS is not shown.",
        "misconceptionId": "G7-CONGRUENCE:d22-B"
      },
      {
        "text": "RHS: ∠ABC and ∠PQR are \\(90^{\\circ}\\), AC equals PR and AB equals PQ",
        "correct": true,
        "feedback": "Correct. Each triangle has a right angle at B, the sides AC and PR opposite it are equal, and AB equals PQ, so RHS proves it."
      },
      {
        "text": "ASA: ∠ABC equals ∠PQR, AB equals PQ and ∠BAC equals ∠QPR",
        "correct": false,
        "feedback": "Chose ASA: ∠ABC equals ∠PQR, AB equals PQ and ∠BAC equals ∠QPR. Treated ∠BAC equals ∠QPR as given and used ASA, but only the right angles are marked, so ASA is not shown.",
        "misconceptionId": "G7-CONGRUENCE:d22-D"
      }
    ],
    "backward": "Extended here beyond Stage 8: choosing the criterion from marks on two right-angled triangles.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-CONGRUENCE:d22-A",
        "description": "Chose SSS: AB equals PQ, BC equals QR and AC equals PR",
        "rootCause": "Congruence Condition Misread (SSS, SAS, ASA, RHS Shape) — Assumed BC equals QR because the triangles look alike, but BC and QR are not marked, so SSS is not shown.",
        "remediation": "SSS: three sides; SAS: two sides and the angle between them; ASA: two angles and the side between them; RHS: right angle, hypotenuse and a side. SSA and AAA do not prove congruence."
      },
      {
        "misconceptionId": "G7-CONGRUENCE:d22-B",
        "description": "Chose SAS: AB equals PQ, AC equals PR and ∠ABC equals ∠PQR",
        "rootCause": "Congruence Condition Misread (SSS, SAS, ASA, RHS Shape) — Read the right angle as the angle between AB and AC and used SAS, but ∠ABC lies between AB and BC, so SAS is not shown.",
        "remediation": "SSS: three sides; SAS: two sides and the angle between them; ASA: two angles and the side between them; RHS: right angle, hypotenuse and a side. SSA and AAA do not prove congruence."
      },
      {
        "misconceptionId": "G7-CONGRUENCE:d22-D",
        "description": "Chose ASA: ∠ABC equals ∠PQR, AB equals PQ and ∠BAC equals ∠QPR",
        "rootCause": "Congruence Condition Misread (SSS, SAS, ASA, RHS Shape) — Treated ∠BAC equals ∠QPR as given and used ASA, but only the right angles are marked, so ASA is not shown.",
        "remediation": "SSS: three sides; SAS: two sides and the angle between them; ASA: two angles and the side between them; RHS: right angle, hypotenuse and a side. SSA and AAA do not prove congruence."
      }
    ]
  },
  {
    "itemId": "d23",
    "order": 23,
    "cluster": "C3",
    "clusterName": "Angles in a triangle",
    "question": "Triangle ABC: BC produced to D, ∠ACD is \\(117^{\\circ}\\), ∠ABC is \\(45^{\\circ}\\). Find ∠BAC.",
    "options": [
      {
        "text": "\\(72^{\\circ}\\)",
        "correct": true,
        "feedback": "Correct. ∠ACD is exterior, so it is the sum of ∠BAC and ∠ABC, and ∠BAC is \\(117 − 45 = 72^{\\circ}\\)."
      },
      {
        "text": "\\(45^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(45^{\\circ}\\). Assumed ∠BAC equals ∠ABC (both \\(45^{\\circ}\\)) as in an isosceles triangle; the question gives no equal sides, and ∠BAC is \\(117 − 45 = 72\\).",
        "misconceptionId": "G7-CONSTRUCT:d23-B"
      },
      {
        "text": "\\(162^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(162^{\\circ}\\). Added ∠ACD and ∠ABC \\((117 + 45 = 162)\\); the exterior angle is the sum of the two opposite angles, so the missing one is the difference, \\(117 − 45 = 72\\).",
        "misconceptionId": "G7-OPPOSITE:d23-C"
      },
      {
        "text": "\\(63^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(63^{\\circ}\\). Subtracted ∠ACD from \\(180^{\\circ}\\) \\((180 − 117 = 63)\\) and gave ∠ACB, the angle next to ∠ACD inside the triangle; ∠BAC is \\(117 − 45 = 72\\).",
        "misconceptionId": "G7-XNOTANGLE:d23-D"
      }
    ],
    "backward": "No Stage 7 source covers working back from an exterior angle to an interior angle; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-CONSTRUCT:d23-B",
        "description": "Chose \\(45^{\\circ}\\)",
        "rootCause": "Construction Step Misused (Compass Arcs on an Angle) — Assumed ∠BAC equals ∠ABC (both \\(45^{\\circ}\\)) as in an isosceles triangle; the question gives no equal sides, and ∠BAC is \\(117 − 45 = 72\\).",
        "remediation": "The compass point stays on the centre and the setting is the distance to the pencil. Equal arcs from both ends of a segment give 60°; wider equal arcs from two marks give a perpendicular or a bisector."
      },
      {
        "misconceptionId": "G7-OPPOSITE:d23-C",
        "description": "Chose \\(162^{\\circ}\\)",
        "rootCause": "Opposite and Neighbouring Angles Confused (Crossing Lines) — Added ∠ACD and ∠ABC \\((117 + 45 = 162)\\); the exterior angle is the sum of the two opposite angles, so the missing one is the difference, \\(117 − 45 = 72\\).",
        "remediation": "Where two lines cross, opposite angles are equal and neighbouring angles (sharing an arm on a straight line) add to 180°."
      },
      {
        "misconceptionId": "G7-XNOTANGLE:d23-D",
        "description": "Chose \\(63^{\\circ}\\)",
        "rootCause": "Wrong Value Reported (Solved for x Only) — Subtracted ∠ACD from \\(180^{\\circ}\\) \\((180 − 117 = 63)\\) and gave ∠ACB, the angle next to ∠ACD inside the triangle; ∠BAC is \\(117 − 45 = 72\\).",
        "remediation": "After solving for x, put x back into the expression the question asks about."
      }
    ]
  },
  {
    "itemId": "d24",
    "order": 24,
    "cluster": "C6",
    "clusterName": "Constructions",
    "question": "Which order bisects ∠ABC?",
    "options": [
      {
        "text": "Arc about point B cutting both arms; equal arcs from point A and point C; join point B to where they cross",
        "correct": false,
        "feedback": "Chose Arc about point B cutting both arms; equal arcs from point A and point C; join point B to where they cross. Used the ends of the arms as centres instead of the two cut points; the equal distances are measured from the cut points.",
        "misconceptionId": "G7-ANGLENAME:d24-A"
      },
      {
        "text": "Arc about point B cutting both arms; equal arcs from the two cut points; join point B to where they cross",
        "correct": true,
        "feedback": "Correct. Equal arcs from the two cut points cross at a point equally far from both arms, and the line from point B through it bisects ∠ABC."
      },
      {
        "text": "Arc about point B cutting both arms; one arc from one cut point; join point B to the end of that arc",
        "correct": false,
        "feedback": "Chose Arc about point B cutting both arms; one arc from one cut point; join point B to the end of that arc. Drew only one arc; a crossing point needs equal arcs from both cut points.",
        "misconceptionId": "G7-CONSTRUCT:d24-C"
      },
      {
        "text": "Arc about point B cutting both arms; equal arcs from the two cut points; join point A to where they cross",
        "correct": false,
        "feedback": "Chose Arc about point B cutting both arms; equal arcs from the two cut points; join point A to where they cross. Joined from point A, the end of an arm; the bisector starts at the vertex, point B.",
        "misconceptionId": "G7-ANGLENAME:d24-D"
      }
    ],
    "backward": "No Stage 7 source covers the order of an angle bisector construction; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-ANGLENAME:d24-A",
        "description": "Chose Arc about point B cutting both arms; equal arcs from point A and point C; join point B to where they cross",
        "rootCause": "Angle Named With the Wrong Vertex (Middle Letter) — Used the ends of the arms as centres instead of the two cut points; the equal distances are measured from the cut points.",
        "remediation": "In ∠ABC the middle letter B is the vertex and BA, BC are the arms. The two arm letters may be swapped, but the vertex always stays in the middle."
      },
      {
        "misconceptionId": "G7-CONSTRUCT:d24-C",
        "description": "Chose Arc about point B cutting both arms; one arc from one cut point; join point B to the end of that arc",
        "rootCause": "Construction Step Misused (Compass Arcs on an Angle) — Drew only one arc; a crossing point needs equal arcs from both cut points.",
        "remediation": "The compass point stays on the centre and the setting is the distance to the pencil. Equal arcs from both ends of a segment give 60°; wider equal arcs from two marks give a perpendicular or a bisector."
      },
      {
        "misconceptionId": "G7-ANGLENAME:d24-D",
        "description": "Chose Arc about point B cutting both arms; equal arcs from the two cut points; join point A to where they cross",
        "rootCause": "Angle Named With the Wrong Vertex (Middle Letter) — Joined from point A, the end of an arm; the bisector starts at the vertex, point B.",
        "remediation": "In ∠ABC the middle letter B is the vertex and BA, BC are the arms. The two arm letters may be swapped, but the vertex always stays in the middle."
      }
    ]
  }
];

const recheckItems = [
  {
    "itemId": "r1",
    "order": 1,
    "cluster": "C1",
    "clusterName": "Angle pairs and angles on a line",
    "question": "PQ and RS cross at T. ∠PTR is \\((4x + 5)\\)°, ∠PTS is \\((x + 30)\\)°. First wrong step? Step 1: ∠PTR and ∠PTS add to \\(180^{\\circ}\\), as they lie on line RS. Step 2: \\(4x + 5 + x + 30 = 180\\), so \\(5x − 25 = 180\\). Step 3: \\(5x = 205\\), so \\(x = 41\\).",
    "options": [
      {
        "text": "Step 1: ∠PTR and ∠PTS add to \\(180^{\\circ}\\), as they lie on line RS",
        "correct": false,
        "feedback": "Chose Step 1: ∠PTR and ∠PTS add to \\(180^{\\circ}\\), as they lie on line RS. Treated angles at a crossing as equal, so a sum of \\(180^{\\circ}\\) looked wrong; but these two are neighbours on line RS, not opposite each other, and neighbours on a line add to \\(180^{\\circ}\\).",
        "misconceptionId": "G7-OPPOSITE:r1-A"
      },
      {
        "text": "Step 2: \\(4x + 5 + x + 30 = 180\\), so \\(5x − 25 = 180\\)",
        "correct": true,
        "feedback": "Correct. Step 2 subtracts the \\(30\\) \\((5 − 30 = −25)\\) instead of adding it: \\(4x + 5 + x + 30 = 5x + 35\\), so \\(5x + 35 = 180\\), \\(5x = 145\\) and \\(x = 29\\)."
      },
      {
        "text": "Step 3: \\(5x = 205\\), so \\(x = 41\\)",
        "correct": false,
        "feedback": "Chose Step 3: \\(5x = 205\\), so \\(x = 41\\). Thought moving the \\(−25\\) across leaves it as \\(−25\\), so \\(5x = 180 − 25 = 155\\) looked right; moving it changes the sign, so \\(5x = 180 + 25 = 205\\) and Step 3 follows from Step 2.",
        "misconceptionId": "G7-STEP:r1-C"
      },
      {
        "text": "No step is wrong",
        "correct": false,
        "feedback": "Chose No step is wrong. Checked that \\(4x + x = 5x\\) and that \\(205 ÷ 5 = 41\\) is whole, and passed Step 2 without adding the constants \\(5\\) and \\(30\\); they give \\(35\\), not \\(−25\\), so the working should read \\(5x + 35 = 180\\).",
        "misconceptionId": "G7-STEP:r1-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the first wrong step in an angle chase.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-OPPOSITE:r1-A",
        "description": "Chose Step 1: ∠PTR and ∠PTS add to \\(180^{\\circ}\\), as they lie on line RS",
        "rootCause": "Opposite and Neighbouring Angles Confused (Crossing Lines) — Treated angles at a crossing as equal, so a sum of \\(180^{\\circ}\\) looked wrong; but these two are neighbours on line RS, not opposite each other, and neighbours on a line add to \\(180^{\\circ}\\).",
        "remediation": "Where two lines cross, opposite angles are equal and neighbouring angles (sharing an arm on a straight line) add to 180°."
      },
      {
        "misconceptionId": "G7-STEP:r1-C",
        "description": "Chose Step 3: \\(5x = 205\\), so \\(x = 41\\)",
        "rootCause": "Error Location Misidentified — Thought moving the \\(−25\\) across leaves it as \\(−25\\), so \\(5x = 180 − 25 = 155\\) looked right; moving it changes the sign, so \\(5x = 180 + 25 = 205\\) and Step 3 follows from Step 2.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G7-STEP:r1-D",
        "description": "Chose No step is wrong",
        "rootCause": "Error Location Misidentified — Checked that \\(4x + x = 5x\\) and that \\(205 ÷ 5 = 41\\) is whole, and passed Step 2 without adding the constants \\(5\\) and \\(30\\); they give \\(35\\), not \\(−25\\), so the working should read \\(5x + 35 = 180\\).",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      }
    ]
  },
  {
    "itemId": "r2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Sides, altitudes and medians",
    "question": "\\(BC = 24\\) cm. Roof truss: post AD is perpendicular to BC. Find BD.<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 299.172 217.403\" width=\"299.172\" height=\"217.403\" role=\"img\" aria-label=\"A triangle ABC; sides labelled: AB is 13 cm; AB and CA each marked with one tick; a dashed line from A to D on the opposite side, with a right-angle square where it meets that side.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A triangle ABC; sides labelled: AB is 13 cm; AB and CA each marked with one tick; a dashed line from A to D on the opposite side, with a right-angle square where it meets that side.</title>\n<polygon class=\"tri\" data-names=\"ABC\" points=\"136.398,132.103 220.898,132.103 76.898,72.103\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<line class=\"cevian\" x1=\"136.398\" y1=\"132.103\" x2=\"148.898\" y2=\"102.103\" stroke=\"#bb7125\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<line class=\"tick\" x1=\"178.648\" y1=\"127.943\" x2=\"178.648\" y2=\"136.263\" stroke=\"#4b3317\" stroke-width=\"2\"/>\n<line class=\"tick\" x1=\"109.602\" y1=\"99.174\" x2=\"103.694\" y2=\"105.033\" stroke=\"#4b3317\" stroke-width=\"2\"/>\n<path class=\"right-angle\" d=\"M 137.858 97.503 L 133.258 108.543 L 144.298 113.143\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2\"/>\n<text class=\"side-label\" x=\"178.648\" y=\"151.903\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">13 cm</text>\n<text class=\"vertex\" x=\"153.898\" y=\"90.103\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\">D</text>\n<text class=\"vertex\" x=\"131.398\" y=\"144.103\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\">A</text>\n<text class=\"vertex\" x=\"233.472\" y=\"135.405\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\">B</text>\n<text class=\"vertex\" x=\"65.7\" y=\"65.5\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\">C</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(8\\) cm",
        "correct": false,
        "feedback": "Chose \\(8\\) cm. Shared the beam BC into three equal parts \\((24 ÷ 3 = 8)\\), as if the post stood a third of the way along; the post stands at the midpoint, so \\(BD = 24 ÷ 2 = 12\\).",
        "misconceptionId": "G7-CONSTRUCT:r2-A"
      },
      {
        "text": "\\(13\\) cm",
        "correct": false,
        "feedback": "Chose \\(13\\) cm. Took BD as the length of the sloping side \\(AB = 13\\) cm; BD is part of the beam BC, and it is half of BC, \\(24 ÷ 2 = 12\\).",
        "misconceptionId": "G7-BISECT:r2-B"
      },
      {
        "text": "\\(48\\) cm",
        "correct": false,
        "feedback": "Chose \\(48\\) cm. Doubled the beam \\((24 × 2 = 48)\\) instead of halving it; BD is half of BC, \\(24 ÷ 2 = 12\\).",
        "misconceptionId": "G7-OPSWAP:r2-C"
      },
      {
        "text": "\\(12\\) cm",
        "correct": true,
        "feedback": "Correct. \\(AB = CA\\), so the perpendicular post meets BC at its midpoint, and \\(BD = 24 ÷ 2 = 12\\) cm."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the altitude of an isosceles triangle.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-CONSTRUCT:r2-A",
        "description": "Chose \\(8\\) cm",
        "rootCause": "Construction Step Misused (Compass Arcs on an Angle) — Shared the beam BC into three equal parts \\((24 ÷ 3 = 8)\\), as if the post stood a third of the way along; the post stands at the midpoint, so \\(BD = 24 ÷ 2 = 12\\).",
        "remediation": "The compass point stays on the centre and the setting is the distance to the pencil. Equal arcs from both ends of a segment give 60°; wider equal arcs from two marks give a perpendicular or a bisector."
      },
      {
        "misconceptionId": "G7-BISECT:r2-B",
        "description": "Chose \\(13\\) cm",
        "rootCause": "Bisected Angle Halved or Doubled Wrongly (Angle Bisector) — Took BD as the length of the sloping side \\(AB = 13\\) cm; BD is part of the beam BC, and it is half of BC, \\(24 ÷ 2 = 12\\).",
        "remediation": "A bisector splits an angle into two equal halves: half = whole ÷ 2, and whole = half × 2. Check which one the question gives and which it asks for."
      },
      {
        "misconceptionId": "G7-OPSWAP:r2-C",
        "description": "Chose \\(48\\) cm",
        "rootCause": "Wrong Operation Substituted — Doubled the beam \\((24 × 2 = 48)\\) instead of halving it; BD is half of BC, \\(24 ÷ 2 = 12\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "r3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Parallel lines and a transversal",
    "question": "A plank crosses two rails, marked \\(64^{\\circ}\\) and \\(116^{\\circ}\\). Are the rails parallel, and why?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 319.498 247.306\" width=\"319.498\" height=\"247.306\" role=\"img\" aria-label=\"Two straight lines, with no mark on either saying whether they are parallel, are cut by a straight line at P on the first and Q on the second; marked: 64° upper left at P; 116° upper right at Q. The figure is not drawn to scale.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>Two straight lines, with no mark on either saying whether they are parallel, are cut by a straight line at P on the first and Q on the second; marked: 64° upper left at P; 116° upper right at Q. The figure is not drawn to scale.</title>\n<line class=\"ray\" x1=\"87.898\" y1=\"95.053\" x2=\"259.498\" y2=\"95.053\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"60\" y1=\"152.253\" x2=\"231.6\" y2=\"152.253\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"128.704\" y1=\"187.306\" x2=\"190.795\" y2=\"60\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<path class=\"angle-arc\" d=\"M 200.998 95.053 A 27.3 27.3 0 0 0 185.666 70.516\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2\"/>\n<text class=\"angle-label\" x=\"214.536\" y=\"69.535\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">64°</text>\n<path class=\"angle-arc\" d=\"M 157.768 127.716 A 27.3 27.3 0 0 0 118.5 152.253\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2\"/>\n<text class=\"angle-label\" x=\"120.35\" y=\"111.525\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">116°</text>\n</svg></div>",
    "options": [
      {
        "text": "No: co-interior angles should be equal, and \\(64^{\\circ}\\) ≠ \\(116^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose No: co-interior angles should be equal, and \\(64^{\\circ}\\) ≠ \\(116^{\\circ}\\). Compared \\(64^{\\circ}\\) with \\(116^{\\circ}\\) expecting a co-interior pair to be equal, so \\(64\\) ≠ \\(116\\) looked like a failure; co-interior angles on parallel lines add to \\(180^{\\circ}\\). The angle opposite \\(64^{\\circ}\\) is co-interior with \\(116^{\\circ}\\), and \\(64 + 116 = 180^{\\circ}\\), so the rails are parallel.",
        "misconceptionId": "G7-PARALLELPAIR:r3-A"
      },
      {
        "text": "No: \\(64^{\\circ}\\) and \\(116^{\\circ}\\) are a linear pair, so the sum proves nothing",
        "correct": false,
        "feedback": "Chose No: \\(64^{\\circ}\\) and \\(116^{\\circ}\\) are a linear pair, so the sum proves nothing. Added \\(64 + 116 = 180^{\\circ}\\) and read it as a straight-line pair, which tells nothing about the lines; these two angles sit at different crossings. The angle opposite \\(64^{\\circ}\\) is co-interior with \\(116^{\\circ}\\), and that sum of \\(180^{\\circ}\\) shows the rails are parallel.",
        "misconceptionId": "G7-OPPOSITE:r3-B"
      },
      {
        "text": "Yes: the angle opposite \\(64^{\\circ}\\) is co-interior with \\(116^{\\circ}\\), and \\(64 + 116 = 180^{\\circ}\\)",
        "correct": true,
        "feedback": "Correct. The angle opposite \\(64^{\\circ}\\) is also \\(64^{\\circ}\\) and is co-interior with \\(116^{\\circ}\\); \\(64 + 116 = 180^{\\circ}\\), so the rails are parallel."
      },
      {
        "text": "Yes: \\(64^{\\circ}\\) and \\(116^{\\circ}\\) are corresponding angles, adding to \\(180^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose Yes: \\(64^{\\circ}\\) and \\(116^{\\circ}\\) are corresponding angles, adding to \\(180^{\\circ}\\). Matched \\(64^{\\circ}\\) and \\(116^{\\circ}\\) as a corresponding pair and used the sum \\(180^{\\circ}\\); corresponding angles on parallel lines are equal, and these two are not a corresponding pair. The angle opposite \\(64^{\\circ}\\) is co-interior with \\(116^{\\circ}\\), and \\(64 + 116 = 180^{\\circ}\\) shows the rails are parallel.",
        "misconceptionId": "G7-PARALLELPAIR:r3-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for testing whether lines are parallel from two angles.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-PARALLELPAIR:r3-A",
        "description": "Chose No: co-interior angles should be equal, and \\(64^{\\circ}\\) ≠ \\(116^{\\circ}\\)",
        "rootCause": "Angle Pair Misnamed on Parallel Lines (Equal or Adding to 180) — Compared \\(64^{\\circ}\\) with \\(116^{\\circ}\\) expecting a co-interior pair to be equal, so \\(64\\) ≠ \\(116\\) looked like a failure; co-interior angles on parallel lines add to \\(180^{\\circ}\\).",
        "remediation": "The angle opposite \\(64^{\\circ}\\) is co-interior with \\(116^{\\circ}\\), and \\(64 + 116 = 180^{\\circ}\\), so the rails are parallel."
      },
      {
        "misconceptionId": "G7-OPPOSITE:r3-B",
        "description": "Chose No: \\(64^{\\circ}\\) and \\(116^{\\circ}\\) are a linear pair, so the sum proves nothing",
        "rootCause": "Opposite and Neighbouring Angles Confused (Crossing Lines) — Added \\(64 + 116 = 180^{\\circ}\\) and read it as a straight-line pair, which tells nothing about the lines; these two angles sit at different crossings.",
        "remediation": "The angle opposite \\(64^{\\circ}\\) is co-interior with \\(116^{\\circ}\\), and that sum of \\(180^{\\circ}\\) shows the rails are parallel."
      },
      {
        "misconceptionId": "G7-PARALLELPAIR:r3-D",
        "description": "Chose Yes: \\(64^{\\circ}\\) and \\(116^{\\circ}\\) are corresponding angles, adding to \\(180^{\\circ}\\)",
        "rootCause": "Angle Pair Misnamed on Parallel Lines (Equal or Adding to 180) — Matched \\(64^{\\circ}\\) and \\(116^{\\circ}\\) as a corresponding pair and used the sum \\(180^{\\circ}\\); corresponding angles on parallel lines are equal, and these two are not a corresponding pair.",
        "remediation": "The angle opposite \\(64^{\\circ}\\) is co-interior with \\(116^{\\circ}\\), and \\(64 + 116 = 180^{\\circ}\\) shows the rails are parallel."
      }
    ]
  },
  {
    "itemId": "r4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Congruent triangles",
    "question": "Name the criterion that gives triangle KLM ≅ triangle STU.<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 403.921 299.727\" width=\"403.921\" height=\"299.727\" role=\"img\" aria-label=\"Two triangles side by side, the first on the left: triangle KLM; angles marked: a right-angle square at L; MK each marked with one tick; LM each marked with two ticks; the second on the right: triangle STU; angles marked: a right-angle square at T; US each marked with one tick; TU each marked with two ticks.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>Two triangles side by side, the first on the left: triangle KLM; angles marked: a right-angle square at L; MK each marked with one tick; LM each marked with two ticks; the second on the right: triangle STU; angles marked: a right-angle square at T; US each marked with one tick; TU each marked with two ticks.</title>\n<polygon class=\"tri\" data-names=\"KLM\" points=\"74.022,222.227 134.022,222.227 134.022,78.227\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<polygon class=\"tri\" data-names=\"STU\" points=\"315.116,138.133 325.535,197.221 183.722,222.227\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<line class=\"tick\" x1=\"107.862\" y1=\"151.827\" x2=\"100.182\" y2=\"148.627\" stroke=\"#4b3317\" stroke-width=\"2\"/>\n<line class=\"tick\" x1=\"129.862\" y1=\"152.827\" x2=\"138.182\" y2=\"152.827\" stroke=\"#4b3317\" stroke-width=\"2\"/>\n<line class=\"tick\" x1=\"129.862\" y1=\"147.627\" x2=\"138.182\" y2=\"147.627\" stroke=\"#4b3317\" stroke-width=\"2\"/>\n<line class=\"tick\" x1=\"247.177\" y1=\"176.676\" x2=\"251.662\" y2=\"183.684\" stroke=\"#4b3317\" stroke-width=\"2\"/>\n<line class=\"tick\" x1=\"257.911\" y1=\"213.369\" x2=\"256.467\" y2=\"205.176\" stroke=\"#4b3317\" stroke-width=\"2\"/>\n<line class=\"tick\" x1=\"252.79\" y1=\"214.272\" x2=\"251.346\" y2=\"206.079\" stroke=\"#4b3317\" stroke-width=\"2\"/>\n<path class=\"right-angle\" d=\"M 134.022 210.267 L 122.062 210.267 L 122.062 222.227\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2\"/>\n<path class=\"right-angle\" d=\"M 323.458 185.443 L 311.68 187.52 L 313.756 199.298\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2\"/>\n<text class=\"vertex\" x=\"65.7\" y=\"232.214\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\">K</text>\n<text class=\"vertex\" x=\"139.022\" y=\"234.227\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\">L</text>\n<text class=\"vertex\" x=\"136.674\" y=\"65.5\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\">M</text>\n<text class=\"vertex\" x=\"323.506\" y=\"128.203\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\">S</text>\n<text class=\"vertex\" x=\"338.221\" y=\"200.062\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\">T</text>\n<text class=\"vertex\" x=\"171.649\" y=\"227.048\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\">U</text>\n</svg></div>",
    "options": [
      {
        "text": "RHS: ∠KLM and ∠STU are \\(90^{\\circ}\\), KM equals SU and LM equals TU",
        "correct": true,
        "feedback": "Correct. Right angles at L and T, hypotenuses KM and SU equal, and a leg LM equals TU: that is RHS."
      },
      {
        "text": "AAA: ∠KLM equals ∠STU, ∠LKM equals ∠TSU and ∠KML equals ∠TUS",
        "correct": false,
        "feedback": "Chose AAA: ∠KLM equals ∠STU, ∠LKM equals ∠TSU and ∠KML equals ∠TUS. Called equal angles a criterion, but only the right angles are marked, and AAA never fixes the side lengths anyway.",
        "misconceptionId": "G7-CONGRUENCE:r4-B"
      },
      {
        "text": "RHS: ∠KLM and ∠STU are \\(90^{\\circ}\\) and LM equals TU",
        "correct": false,
        "feedback": "Chose RHS: ∠KLM and ∠STU are \\(90^{\\circ}\\) and LM equals TU. Left out the hypotenuse and used the right angle with one leg, but RHS needs the hypotenuse too, and a right angle with one leg is not enough.",
        "misconceptionId": "G7-CONGRUENCE:r4-C"
      },
      {
        "text": "SAS: LM equals TU, KM equals SU and ∠KLM equals ∠STU",
        "correct": false,
        "feedback": "Chose SAS: LM equals TU, KM equals SU and ∠KLM equals ∠STU. Read ∠KLM as between LM and KM and used SAS, but the angle at L lies between KL and LM, so SAS is not shown.",
        "misconceptionId": "G7-CONGRUENCE:r4-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for choosing the criterion for right-angled triangles.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-CONGRUENCE:r4-B",
        "description": "Chose AAA: ∠KLM equals ∠STU, ∠LKM equals ∠TSU and ∠KML equals ∠TUS",
        "rootCause": "Congruence Condition Misread (SSS, SAS, ASA, RHS Shape) — Called equal angles a criterion, but only the right angles are marked, and AAA never fixes the side lengths anyway.",
        "remediation": "SSS: three sides; SAS: two sides and the angle between them; ASA: two angles and the side between them; RHS: right angle, hypotenuse and a side. SSA and AAA do not prove congruence."
      },
      {
        "misconceptionId": "G7-CONGRUENCE:r4-C",
        "description": "Chose RHS: ∠KLM and ∠STU are \\(90^{\\circ}\\) and LM equals TU",
        "rootCause": "Congruence Condition Misread (SSS, SAS, ASA, RHS Shape) — Left out the hypotenuse and used the right angle with one leg, but RHS needs the hypotenuse too, and a right angle with one leg is not enough.",
        "remediation": "SSS: three sides; SAS: two sides and the angle between them; ASA: two angles and the side between them; RHS: right angle, hypotenuse and a side. SSA and AAA do not prove congruence."
      },
      {
        "misconceptionId": "G7-CONGRUENCE:r4-D",
        "description": "Chose SAS: LM equals TU, KM equals SU and ∠KLM equals ∠STU",
        "rootCause": "Congruence Condition Misread (SSS, SAS, ASA, RHS Shape) — Read ∠KLM as between LM and KM and used SAS, but the angle at L lies between KL and LM, so SAS is not shown.",
        "remediation": "SSS: three sides; SAS: two sides and the angle between them; ASA: two angles and the side between them; RHS: right angle, hypotenuse and a side. SSA and AAA do not prove congruence."
      }
    ]
  },
  {
    "itemId": "r5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Angles in a triangle",
    "question": "Triangle PQR: exterior angle at R is \\(126^{\\circ}\\), ∠PQR is \\(60^{\\circ}\\). Find ∠QPR.",
    "options": [
      {
        "text": "\\(54^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(54^{\\circ}\\). Subtracted the exterior angle from \\(180^{\\circ}\\) \\((180 − 126 = 54)\\) and gave the inside angle at R; ∠QPR is \\(126 − 60 = 66\\).",
        "misconceptionId": "G7-EXTANGLE:r5-A"
      },
      {
        "text": "\\(66^{\\circ}\\)",
        "correct": true,
        "feedback": "Correct. The exterior angle at R is the sum of ∠QPR and ∠PQR, so ∠QPR is \\(126 − 60 = 66^{\\circ}\\)."
      },
      {
        "text": "\\(126^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(126^{\\circ}\\). Took ∠QPR as equal to the exterior angle, treating it as equal to one opposite angle; it equals both added, so ∠QPR is \\(126 − 60 = 66\\).",
        "misconceptionId": "G7-OPPOSITE:r5-C"
      },
      {
        "text": "\\(114^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(114^{\\circ}\\). Added ∠PQR to the inside angle at R \\((60 + 54 = 114)\\) instead of subtracting ∠PQR from the exterior angle; \\(126 − 60 = 66\\).",
        "misconceptionId": "G7-OPSWAP:r5-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for working back from an exterior angle to an interior angle.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-EXTANGLE:r5-A",
        "description": "Chose \\(54^{\\circ}\\)",
        "rootCause": "Exterior Angle Rule Misused (Triangle Angle) — Subtracted the exterior angle from \\(180^{\\circ}\\) \\((180 − 126 = 54)\\) and gave the inside angle at R; ∠QPR is \\(126 − 60 = 66\\).",
        "remediation": "An exterior angle of a triangle equals the sum of the two opposite interior angles."
      },
      {
        "misconceptionId": "G7-OPPOSITE:r5-C",
        "description": "Chose \\(126^{\\circ}\\)",
        "rootCause": "Opposite and Neighbouring Angles Confused (Crossing Lines) — Took ∠QPR as equal to the exterior angle, treating it as equal to one opposite angle; it equals both added, so ∠QPR is \\(126 − 60 = 66\\).",
        "remediation": "Where two lines cross, opposite angles are equal and neighbouring angles (sharing an arm on a straight line) add to 180°."
      },
      {
        "misconceptionId": "G7-OPSWAP:r5-D",
        "description": "Chose \\(114^{\\circ}\\)",
        "rootCause": "Wrong Operation Substituted — Added ∠PQR to the inside angle at R \\((60 + 54 = 114)\\) instead of subtracting ∠PQR from the exterior angle; \\(126 − 60 = 66\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "r6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Constructions",
    "question": "A signboard corner ∠PQR must be halved. Which steps?",
    "options": [
      {
        "text": "Arc about point Q cutting both arms; equal arcs from the two cut points; join point Q to where they cross",
        "correct": true,
        "feedback": "Correct. Equal arcs from the two cut points meet equally far from both arms, and the line from point Q through that crossing point halves ∠PQR."
      },
      {
        "text": "Arc about point Q cutting both arms; unequal arcs from the two cut points; join point Q to where they cross",
        "correct": false,
        "feedback": "Chose Arc about point Q cutting both arms; unequal arcs from the two cut points; join point Q to where they cross. Swung arcs of different widths; the crossing point is then not equally far from the two cut points, so the line does not halve the angle.",
        "misconceptionId": "G7-CONSTRUCT:r6-B"
      },
      {
        "text": "Arc about point Q cutting both arms; equal arcs from the two cut points; join point P to where they cross",
        "correct": false,
        "feedback": "Chose Arc about point Q cutting both arms; equal arcs from the two cut points; join point P to where they cross. Joined from point P, the end of an arm; the bisector starts at the vertex, point Q.",
        "misconceptionId": "G7-ANGLENAME:r6-C"
      },
      {
        "text": "Arc about point P cutting both arms; equal arcs from the two cut points; join point Q to where they cross",
        "correct": false,
        "feedback": "Chose Arc about point P cutting both arms; equal arcs from the two cut points; join point Q to where they cross. Put the first arc's centre at point P, the end of an arm; the first arc must be about the vertex, point Q.",
        "misconceptionId": "G7-CONSTRUCT:r6-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the order of an angle bisector construction.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-CONSTRUCT:r6-B",
        "description": "Chose Arc about point Q cutting both arms; unequal arcs from the two cut points; join point Q to where they cross",
        "rootCause": "Construction Step Misused (Compass Arcs on an Angle) — Swung arcs of different widths; the crossing point is then not equally far from the two cut points, so the line does not halve the angle.",
        "remediation": "The compass point stays on the centre and the setting is the distance to the pencil. Equal arcs from both ends of a segment give 60°; wider equal arcs from two marks give a perpendicular or a bisector."
      },
      {
        "misconceptionId": "G7-ANGLENAME:r6-C",
        "description": "Chose Arc about point Q cutting both arms; equal arcs from the two cut points; join point P to where they cross",
        "rootCause": "Angle Named With the Wrong Vertex (Middle Letter) — Joined from point P, the end of an arm; the bisector starts at the vertex, point Q.",
        "remediation": "In ∠ABC the middle letter B is the vertex and BA, BC are the arms. The two arm letters may be swapped, but the vertex always stays in the middle."
      },
      {
        "misconceptionId": "G7-CONSTRUCT:r6-D",
        "description": "Chose Arc about point P cutting both arms; equal arcs from the two cut points; join point Q to where they cross",
        "rootCause": "Construction Step Misused (Compass Arcs on an Angle) — Put the first arc's centre at point P, the end of an arm; the first arc must be about the vertex, point Q.",
        "remediation": "The compass point stays on the centre and the setting is the distance to the pencil. Equal arcs from both ends of a segment give 60°; wider equal arcs from two marks give a perpendicular or a bisector."
      }
    ]
  },
  {
    "itemId": "r7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Angle pairs and angles on a line",
    "question": "\\((3x + 25)\\)° and \\((2x − 15)\\)° form a linear pair. Find the value of \\(x\\).",
    "options": [
      {
        "text": "\\(x = 28\\)",
        "correct": false,
        "feedback": "Chose \\(x = 28\\). Treated the \\(−15\\) as a positive \\(15\\), so \\(3x + 25 + 2x + 15 = 5x + 40 = 180\\) and \\(5x = 140\\); the constants combine as \\(25 − 15 = 10\\), so \\(5x + 10 = 180\\) and \\(x = 34\\).",
        "misconceptionId": "G7-CONSTDROP:r7-A"
      },
      {
        "text": "\\(x = 38\\)",
        "correct": false,
        "feedback": "Chose \\(x = 38\\). Carried the \\(10\\) across with its sign unchanged, so \\(5x = 180 + 10 = 190\\) and \\(x = 38\\); subtracting \\(10\\) from both sides gives \\(5x = 180 − 10 = 170\\) and \\(x = 34\\).",
        "misconceptionId": "G7-SIGN:r7-B"
      },
      {
        "text": "\\(x = 36\\)",
        "correct": false,
        "feedback": "Chose \\(x = 36\\). Added \\(3x + 2x = 5x\\) and dropped the constants \\(25\\) and \\(−15\\), so \\(5x = 180\\) and \\(x = 36\\); the constants add to \\(25 − 15 = 10\\), so \\(5x + 10 = 180\\) and \\(x = 34\\).",
        "misconceptionId": "G7-CONSTDROP:r7-C"
      },
      {
        "text": "\\(x = 34\\)",
        "correct": true,
        "feedback": "Correct. A linear pair adds to \\(180^{\\circ}\\): \\(3x + 25 + 2x − 15 = 180\\), so \\(5x + 10 = 180\\), \\(5x = 170\\) and \\(x = 34\\); the angles are \\(127^{\\circ}\\) and \\(53^{\\circ}\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for forming and solving an equation from angles on a line.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-CONSTDROP:r7-A",
        "description": "Chose \\(x = 28\\)",
        "rootCause": "Terms Ignored When Collecting (Constants Dropped) — Treated the \\(−15\\) as a positive \\(15\\), so \\(3x + 25 + 2x + 15 = 5x + 40 = 180\\) and \\(5x = 140\\); the constants combine as \\(25 − 15 = 10\\), so \\(5x + 10 = 180\\) and \\(x = 34\\).",
        "remediation": "Collect the x terms and the number terms separately; then undo each operation, dividing at the end."
      },
      {
        "misconceptionId": "G7-SIGN:r7-B",
        "description": "Chose \\(x = 38\\)",
        "rootCause": "Sign Error (Negative Numbers) — Carried the \\(10\\) across with its sign unchanged, so \\(5x = 180 + 10 = 190\\) and \\(x = 38\\); subtracting \\(10\\) from both sides gives \\(5x = 180 − 10 = 170\\) and \\(x = 34\\).",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G7-CONSTDROP:r7-C",
        "description": "Chose \\(x = 36\\)",
        "rootCause": "Terms Ignored When Collecting (Constants Dropped) — Added \\(3x + 2x = 5x\\) and dropped the constants \\(25\\) and \\(−15\\), so \\(5x = 180\\) and \\(x = 36\\); the constants add to \\(25 − 15 = 10\\), so \\(5x + 10 = 180\\) and \\(x = 34\\).",
        "remediation": "Collect the x terms and the number terms separately; then undo each operation, dividing at the end."
      }
    ]
  },
  {
    "itemId": "r8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Sides, altitudes and medians",
    "question": "Where does the altitude from point B meet line AC?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 313.064 183.477\" width=\"313.064\" height=\"183.477\" role=\"img\" aria-label=\"A triangle ABC; angles marked: 125° at C.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A triangle ABC; angles marked: 125° at C.</title>\n<polygon class=\"tri\" data-names=\"ABC\" points=\"78.498,113.711 234.498,113.711 131.853,76.352\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<path class=\"angle-arc\" d=\"M 109.49 92.01 A 27.3 27.3 0 0 0 157.507 85.689\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2\"/>\n<text class=\"angle-label\" x=\"137.333\" y=\"117.977\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">125°</text>\n<text class=\"vertex\" x=\"65.7\" y=\"115.995\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\">A</text>\n<text class=\"vertex\" x=\"247.364\" y=\"115.57\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\">B</text>\n<text class=\"vertex\" x=\"124.695\" y=\"65.5\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\">C</text>\n</svg></div>",
    "options": [
      {
        "text": "beyond A, on line AC",
        "correct": false,
        "feedback": "Chose beyond A, on line AC. Pushed the foot out at the wrong end; the obtuse angle \\(\\angle ACB = 125^{\\circ}\\) sits at C, so the perpendicular from B meets line AC beyond C.",
        "misconceptionId": "G7-ANGLETYPE:r8-A"
      },
      {
        "text": "beyond C, on line BC",
        "correct": false,
        "feedback": "Chose beyond C, on line BC. Dropped the perpendicular from A onto BC instead of from B onto AC; the question asks for the altitude from B, which meets line AC.",
        "misconceptionId": "G7-WRONGQ:r8-B"
      },
      {
        "text": "beyond C, on line AC",
        "correct": true,
        "feedback": "Correct. \\(\\angle ACB = 125^{\\circ}\\) is more than \\(90^{\\circ}\\), so the perpendicular from B cannot land between A and C and meets line AC beyond C."
      },
      {
        "text": "at the midpoint of AC",
        "correct": false,
        "feedback": "Chose at the midpoint of AC. Sent the line to the midpoint, which is where a median lands; an altitude must be perpendicular to AC, which here puts the foot beyond C.",
        "misconceptionId": "G7-ALTMED:r8-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the altitude of an obtuse triangle.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-ANGLETYPE:r8-A",
        "description": "Chose beyond A, on line AC",
        "rootCause": "Angle Type Misjudged (Acute, Obtuse, Reflex) — Pushed the foot out at the wrong end; the obtuse angle \\(\\angle ACB = 125^{\\circ}\\) sits at C, so the perpendicular from B meets line AC beyond C.",
        "remediation": "Acute is under 90°, right is 90°, obtuse is between 90° and 180°, straight is 180°, reflex is between 180° and 360°, complete is 360°."
      },
      {
        "misconceptionId": "G7-WRONGQ:r8-B",
        "description": "Chose beyond C, on line BC",
        "rootCause": "Wrong Value Reported — Dropped the perpendicular from A onto BC instead of from B onto AC; the question asks for the altitude from B, which meets line AC.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G7-ALTMED:r8-D",
        "description": "Chose at the midpoint of AC",
        "rootCause": "Altitude, Median and Side Confused (Lines in a Triangle Geometry) — Sent the line to the midpoint, which is where a median lands; an altitude must be perpendicular to AC, which here puts the foot beyond C.",
        "remediation": "An altitude meets the opposite side at 90°; a median goes to the midpoint of the opposite side."
      }
    ]
  },
  {
    "itemId": "r9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Parallel lines and a transversal",
    "question": "The angle \\((5x − 10)\\)° corresponds to \\(80^{\\circ}\\) on AB ∥ CD. Find the value of \\(x\\).",
    "options": [
      {
        "text": "\\(x = 16\\)",
        "correct": false,
        "feedback": "Chose \\(x = 16\\). Dropped the \\(−10\\) and solved \\(5x = 80\\), so \\(x = 80 ÷ 5 = 16\\). Corresponding angles are equal: \\(5x − 10 = 80\\), so \\(5x = 90\\) and \\(x = 18\\).",
        "misconceptionId": "G7-CONSTDROP:r9-A"
      },
      {
        "text": "\\(x = 6\\)",
        "correct": false,
        "feedback": "Chose \\(x = 6\\). Divided \\(80\\) by \\(5\\) first to get \\(16\\) and then took off \\(10\\), so \\(x = 16 − 10 = 6\\). Corresponding angles are equal: \\(5x − 10 = 80\\), so \\(5x = 90\\) and \\(x = 18\\).",
        "misconceptionId": "G7-PARALLELPAIR:r9-B"
      },
      {
        "text": "\\(x = 90\\)",
        "correct": false,
        "feedback": "Chose \\(x = 90\\). Added \\(10\\) to \\(80\\) and stopped at \\(5x = 90\\), skipping the division by \\(5\\). Dividing \\(90\\) by \\(5\\) gives \\(x = 18\\).",
        "misconceptionId": "G7-CONSTDROP:r9-C"
      },
      {
        "text": "\\(x = 18\\)",
        "correct": true,
        "feedback": "Correct. Corresponding angles are equal: \\(5x − 10 = 80\\), so \\(5x = 90\\) and \\(x = 18\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for an equation in \\(x\\) from angles on parallel lines.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-CONSTDROP:r9-A",
        "description": "Chose \\(x = 16\\)",
        "rootCause": "Terms Ignored When Collecting (Constants Dropped) — Dropped the \\(−10\\) and solved \\(5x = 80\\), so \\(x = 80 ÷ 5 = 16\\).",
        "remediation": "Corresponding angles are equal: \\(5x − 10 = 80\\), so \\(5x = 90\\) and \\(x = 18\\)."
      },
      {
        "misconceptionId": "G7-PARALLELPAIR:r9-B",
        "description": "Chose \\(x = 6\\)",
        "rootCause": "Angle Pair Misnamed on Parallel Lines (Equal or Adding to 180) — Divided \\(80\\) by \\(5\\) first to get \\(16\\) and then took off \\(10\\), so \\(x = 16 − 10 = 6\\).",
        "remediation": "Corresponding angles are equal: \\(5x − 10 = 80\\), so \\(5x = 90\\) and \\(x = 18\\)."
      },
      {
        "misconceptionId": "G7-CONSTDROP:r9-C",
        "description": "Chose \\(x = 90\\)",
        "rootCause": "Terms Ignored When Collecting (Constants Dropped) — Added \\(10\\) to \\(80\\) and stopped at \\(5x = 90\\), skipping the division by \\(5\\).",
        "remediation": "Dividing \\(90\\) by \\(5\\) gives \\(x = 18\\)."
      }
    ]
  },
  {
    "itemId": "r10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Congruent triangles",
    "question": "Do the marks prove triangle KLM ≅ triangle XYZ?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 510.024 254.873\" width=\"510.024\" height=\"254.873\" role=\"img\" aria-label=\"Two triangles side by side, the first on the left: triangle KLM; KL each marked with one tick; LM each marked with two ticks; the angles at K each marked with one small arc; the second on the right: triangle XYZ; XY each marked with one tick; YZ each marked with two ticks; the angles at X each marked with one small arc.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>Two triangles side by side, the first on the left: triangle KLM; KL each marked with one tick; LM each marked with two ticks; the angles at K each marked with one small arc; the second on the right: triangle XYZ; XY each marked with one tick; YZ each marked with two ticks; the angles at X each marked with one small arc.</title>\n<polygon class=\"tri\" data-names=\"KLM\" points=\"77.703,181.731 233.703,181.731 170.147,78.375\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<polygon class=\"tri\" data-names=\"XYZ\" points=\"431.549,115.802 290.165,181.731 367.817,88.501\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<line class=\"tick\" x1=\"155.703\" y1=\"177.571\" x2=\"155.703\" y2=\"185.891\" stroke=\"#4b3317\" stroke-width=\"2\"/>\n<line class=\"tick\" x1=\"199.743\" y1=\"134.447\" x2=\"206.831\" y2=\"130.089\" stroke=\"#4b3317\" stroke-width=\"2\"/>\n<line class=\"tick\" x1=\"197.019\" y1=\"130.017\" x2=\"204.107\" y2=\"125.659\" stroke=\"#4b3317\" stroke-width=\"2\"/>\n<line class=\"tick\" x1=\"362.615\" y1=\"152.537\" x2=\"359.099\" y2=\"144.996\" stroke=\"#4b3317\" stroke-width=\"2\"/>\n<line class=\"tick\" x1=\"324.13\" y1=\"134.451\" x2=\"330.523\" y2=\"139.776\" stroke=\"#4b3317\" stroke-width=\"2\"/>\n<line class=\"tick\" x1=\"327.458\" y1=\"130.456\" x2=\"333.851\" y2=\"135.78\" stroke=\"#4b3317\" stroke-width=\"2\"/>\n<path class=\"eq-arc\" d=\"M 93.823 181.731 A 16.12 16.12 0 0 0 88.449 169.716\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2\"/>\n<path class=\"eq-arc\" d=\"M 416.731 109.455 A 16.12 16.12 0 0 0 416.939 122.615\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2\"/>\n<text class=\"vertex\" x=\"65.7\" y=\"186.724\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\">K</text>\n<text class=\"vertex\" x=\"245.465\" y=\"187.268\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\">L</text>\n<text class=\"vertex\" x=\"171.947\" y=\"65.5\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\">M</text>\n<text class=\"vertex\" x=\"444.324\" y=\"113.397\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\">X</text>\n<text class=\"vertex\" x=\"279.648\" y=\"189.373\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\">Y</text>\n<text class=\"vertex\" x=\"369.309\" y=\"75.586\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\">Z</text>\n</svg></div>",
    "options": [
      {
        "text": "Yes: two sides and an angle are equal",
        "correct": false,
        "feedback": "Chose Yes: two sides and an angle are equal. Counted two equal sides and an angle as enough, without checking where the angle sits; SAS needs the angle between the two sides, and here it is not.",
        "misconceptionId": "G7-CONGRUENCE:r10-A"
      },
      {
        "text": "No: only SSS works, and it needs all three sides marked",
        "correct": false,
        "feedback": "Chose No: only SSS works, and it needs all three sides marked. Thought SSS is the only criterion; but SAS, ASA and RHS also prove congruence, and these marks fail because the angle is not between the equal sides.",
        "misconceptionId": "G7-CONGRUENCE:r10-B"
      },
      {
        "text": "No: ∠LKM is not between the equal sides KL and LM",
        "correct": true,
        "feedback": "Correct. The equal sides are KL and LM, and ∠LKM sits at K between KL and KM, not between them; this is SSA, so SAS cannot be used."
      },
      {
        "text": "Yes: SAS, because ∠LKM touches the equal side KL",
        "correct": false,
        "feedback": "Chose Yes: SAS, because ∠LKM touches the equal side KL. Took an angle touching one equal side as the included angle; the included angle must lie between both equal sides, KL and LM, and ∠LKM lies between KL and KM.",
        "misconceptionId": "G7-CONSTRUCT:r10-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for seeing why SSA does not prove congruence.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-CONGRUENCE:r10-A",
        "description": "Chose Yes: two sides and an angle are equal",
        "rootCause": "Congruence Condition Misread (SSS, SAS, ASA, RHS Shape) — Counted two equal sides and an angle as enough, without checking where the angle sits; SAS needs the angle between the two sides, and here it is not.",
        "remediation": "SSS: three sides; SAS: two sides and the angle between them; ASA: two angles and the side between them; RHS: right angle, hypotenuse and a side. SSA and AAA do not prove congruence."
      },
      {
        "misconceptionId": "G7-CONGRUENCE:r10-B",
        "description": "Chose No: only SSS works, and it needs all three sides marked",
        "rootCause": "Congruence Condition Misread (SSS, SAS, ASA, RHS Shape) — Thought SSS is the only criterion; but SAS, ASA and RHS also prove congruence, and these marks fail because the angle is not between the equal sides.",
        "remediation": "SSS: three sides; SAS: two sides and the angle between them; ASA: two angles and the side between them; RHS: right angle, hypotenuse and a side. SSA and AAA do not prove congruence."
      },
      {
        "misconceptionId": "G7-CONSTRUCT:r10-D",
        "description": "Chose Yes: SAS, because ∠LKM touches the equal side KL",
        "rootCause": "Construction Step Misused (Compass Arcs on an Angle) — Took an angle touching one equal side as the included angle; the included angle must lie between both equal sides, KL and LM, and ∠LKM lies between KL and KM.",
        "remediation": "The compass point stays on the centre and the setting is the distance to the pencil. Equal arcs from both ends of a segment give 60°; wider equal arcs from two marks give a perpendicular or a bisector."
      }
    ]
  },
  {
    "itemId": "r11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Angles in a triangle",
    "question": "Triangle KLM: ∠KLM is \\(53^{\\circ}\\), ∠LMK is \\(73^{\\circ}\\), LK produced to N. Find ∠MKN.",
    "options": [
      {
        "text": "\\(54^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(54^{\\circ}\\). Found ∠MKL inside the triangle \\((180 − 53 − 73 = 54)\\), the angle beside ∠MKN on line LN; ∠MKN is outside, and \\(180 − 54 = 126\\).",
        "misconceptionId": "G7-ANGLESUM:r11-A"
      },
      {
        "text": "\\(126^{\\circ}\\)",
        "correct": true,
        "feedback": "Correct. ∠MKN is exterior to the triangle, so it equals the two opposite angles added: \\(53 + 73 = 126\\)."
      },
      {
        "text": "\\(20^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(20^{\\circ}\\). Subtracted the smaller given angle from the larger \\((73 − 53 = 20)\\) instead of adding them; an exterior angle is the sum, \\(53 + 73 = 126\\).",
        "misconceptionId": "G7-OPSWAP:r11-C"
      },
      {
        "text": "\\(107^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(107^{\\circ}\\). Added the inside angle ∠MKL \\((54^{\\circ})\\) to ∠KLM \\((53^{\\circ})\\) instead of using both opposite angles; \\(54 + 53 = 107\\), but ∠MKN is \\(53 + 73 = 126\\).",
        "misconceptionId": "G7-OPPOSITE:r11-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for an exterior angle as the sum of two interior angles.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-ANGLESUM:r11-A",
        "description": "Chose \\(54^{\\circ}\\)",
        "rootCause": "Angle Total Used Wrongly (Line, Point, Triangle, Quadrilateral) — Found ∠MKL inside the triangle \\((180 − 53 − 73 = 54)\\), the angle beside ∠MKN on line LN; ∠MKN is outside, and \\(180 − 54 = 126\\).",
        "remediation": "Angles on a straight line add to 180°, round a point to 360°, in a triangle to 180° and in a quadrilateral to 360°. Take every given angle off the right total."
      },
      {
        "misconceptionId": "G7-OPSWAP:r11-C",
        "description": "Chose \\(20^{\\circ}\\)",
        "rootCause": "Wrong Operation Substituted — Subtracted the smaller given angle from the larger \\((73 − 53 = 20)\\) instead of adding them; an exterior angle is the sum, \\(53 + 73 = 126\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G7-OPPOSITE:r11-D",
        "description": "Chose \\(107^{\\circ}\\)",
        "rootCause": "Opposite and Neighbouring Angles Confused (Crossing Lines) — Added the inside angle ∠MKL \\((54^{\\circ})\\) to ∠KLM \\((53^{\\circ})\\) instead of using both opposite angles; \\(54 + 53 = 107\\), but ∠MKN is \\(53 + 73 = 126\\).",
        "remediation": "Where two lines cross, opposite angles are equal and neighbouring angles (sharing an arm on a straight line) add to 180°."
      }
    ]
  },
  {
    "itemId": "r12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Constructions",
    "question": "Right angle at point M, hypotenuse \\(KL = 13\\) cm, \\(KM = 5\\) cm. Which order builds it?",
    "options": [
      {
        "text": "Draw \\(KM = 5\\) cm; right angle at point M; arc \\(13\\) cm about point K cuts it at point L",
        "correct": true,
        "feedback": "Correct. Draw \\(KM = 5\\) cm, raise the right angle at point M, and cut it with an arc of the hypotenuse \\(13\\) cm about point K."
      },
      {
        "text": "Draw \\(KM = 5\\) cm; right angle at point M; arc \\(18\\) cm about point K cuts it at point L",
        "correct": false,
        "feedback": "Chose Draw \\(KM = 5\\) cm; right angle at point M; arc \\(18\\) cm about point K cuts it at point L. Added the side to the hypotenuse, \\(13 + 5 = 18\\), to get the arc width; the arc width is the hypotenuse alone, \\(13\\) cm.",
        "misconceptionId": "G7-CONSTRUCT:r12-B"
      },
      {
        "text": "Draw \\(KM = 5\\) cm; right angle at point K; arc \\(13\\) cm about point M cuts it at point L",
        "correct": false,
        "feedback": "Chose Draw \\(KM = 5\\) cm; right angle at point K; arc \\(13\\) cm about point M cuts it at point L. Raised the right angle at the wrong end of KM; the right angle is at point M, so it is raised at point M and the arc is swung from point K.",
        "misconceptionId": "G7-CONSTRUCT:r12-C"
      },
      {
        "text": "Draw \\(KM = 5\\) cm; right angle at point M; arc \\(8\\) cm about point K cuts it at point L",
        "correct": false,
        "feedback": "Chose Draw \\(KM = 5\\) cm; right angle at point M; arc \\(8\\) cm about point K cuts it at point L. Subtracted the side from the hypotenuse, \\(13 − 5 = 8\\), to get the arc width; the arc width is the hypotenuse itself, \\(13\\) cm.",
        "misconceptionId": "G7-CONSTRUCT:r12-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for ordering the steps of an RHS construction.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-CONSTRUCT:r12-B",
        "description": "Chose Draw \\(KM = 5\\) cm; right angle at point M; arc \\(18\\) cm about point K cuts it at point L",
        "rootCause": "Construction Step Misused (Compass Arcs on an Angle) — Added the side to the hypotenuse, \\(13 + 5 = 18\\), to get the arc width; the arc width is the hypotenuse alone, \\(13\\) cm.",
        "remediation": "The compass point stays on the centre and the setting is the distance to the pencil. Equal arcs from both ends of a segment give 60°; wider equal arcs from two marks give a perpendicular or a bisector."
      },
      {
        "misconceptionId": "G7-CONSTRUCT:r12-C",
        "description": "Chose Draw \\(KM = 5\\) cm; right angle at point K; arc \\(13\\) cm about point M cuts it at point L",
        "rootCause": "Construction Step Misused (Compass Arcs on an Angle) — Raised the right angle at the wrong end of KM; the right angle is at point M, so it is raised at point M and the arc is swung from point K.",
        "remediation": "The compass point stays on the centre and the setting is the distance to the pencil. Equal arcs from both ends of a segment give 60°; wider equal arcs from two marks give a perpendicular or a bisector."
      },
      {
        "misconceptionId": "G7-CONSTRUCT:r12-D",
        "description": "Chose Draw \\(KM = 5\\) cm; right angle at point M; arc \\(8\\) cm about point K cuts it at point L",
        "rootCause": "Construction Step Misused (Compass Arcs on an Angle) — Subtracted the side from the hypotenuse, \\(13 − 5 = 8\\), to get the arc width; the arc width is the hypotenuse itself, \\(13\\) cm.",
        "remediation": "The compass point stays on the centre and the setting is the distance to the pencil. Equal arcs from both ends of a segment give 60°; wider equal arcs from two marks give a perpendicular or a bisector."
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
  title: "Angles, Triangles and Constructions — Advanced Core",
  subtitle: "Grade 7 · Level 2 · Advanced Core",
  description: "Angle pairs and angles on a line, parallel lines and a transversal, angles in a triangle, sides, altitudes and medians, congruent triangles, and constructions — warm-up, diagnostic, and spaced recheck for advanced core.",
  clusterNames: CLUSTER_NAMES,
  gateReviewHTML: "<p><strong>Warm-up done.</strong> This level goes one step further than Level 1: the same six topics, with larger numbers and questions that take two steps. It is untimed. Write your working on paper before you choose. In this chapter points and lines are named with capital letters, an angle is written with three letters or the sign ∠ and its size in degrees, a length is written in centimetres, and the letter x stands for a number. Some questions show a picture of lines, angles or triangles. A picture marked as not drawn to scale must not be measured. Multiplication between numbers is written × and division ÷.</p><p>You will meet all six topics, mixed together. Take your time.</p>",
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
