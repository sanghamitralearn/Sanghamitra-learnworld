// Shapes, Symmetry and Transformations — Grade 6, Level 4 (Speed & Strategy).
// Warm-up, diagnostic and spaced recheck items, converted from
// ch10-shapes-symmetry-transformations-level-4.json (v4 text bank) by seed/tools/convertG6Json.js.
// Run with: node seed/mathSeedG6Ch10ShapesSymmetryTransformationsL4.js
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const MathChapter = require('../model/MathChapter');
const MathQuestion = require('../model/MathQuestion');

const GRADE = "grade-6";
const GRADE_LABEL = "Grade 6";
const CHAPTER_SLUG = "ch-10-shapes-symmetry-transformations";
const CHAPTER_NAME = "Shapes, Symmetry and Transformations";
const LEVEL = 4;

const CLUSTER_NAMES = {
  "C1": "Triangles, quadrilaterals, circles and regular polygons",
  "C2": "Symmetry and congruence",
  "C3": "Maps, plans and distance on a grid",
  "C4": "Translation and reflection",
  "C5": "Rotation and enlargement",
  "C6": "Synthesis"
};

const warmupItems = [
  {
    "itemId": "w1",
    "order": 1,
    "cluster": "C1",
    "clusterName": "Triangles, quadrilaterals, circles and regular polygons",
    "tier": "H",
    "question": "An octagon has equal angles and \\(4\\) lines of symmetry. Is it regular, and why?",
    "options": [
      {
        "text": "No: a regular octagon has \\(8\\) lines of symmetry, so its sides are not all equal",
        "correct": true,
        "feedback": "Correct. A regular octagon has \\(8\\) lines of symmetry; this one has only \\(4\\), so it is not regular, and since its angles are equal, its sides are not all equal."
      },
      {
        "text": "Yes: a regular octagon has \\(4\\) lines of symmetry",
        "correct": false,
        "feedback": "Chose Yes: a regular octagon has \\(4\\) lines of symmetry. Counted only the \\(4\\) lines through opposite vertices and missed the \\(4\\) through the midpoints of opposite sides. A regular octagon has \\(8\\).",
        "misconceptionId": "G6-GRIDDIST:w1-B"
      },
      {
        "text": "Yes: all eight of its angles are equal",
        "correct": false,
        "feedback": "Chose Yes: all eight of its angles are equal. Judged regular from the angles alone, but regular needs equal sides too, and \\(4\\) lines of symmetry instead of \\(8\\) show that the sides are not all equal.",
        "misconceptionId": "G6-LINESYM:w1-C"
      },
      {
        "text": "No: a regular octagon has \\(16\\) lines of symmetry",
        "correct": false,
        "feedback": "Chose No: a regular octagon has \\(16\\) lines of symmetry. Counted each line of symmetry twice, once at each of its two ends, which takes the count past the \\(8\\) sides. A regular octagon has \\(8\\) lines, so the verdict is right but the reason is false.",
        "misconceptionId": "G6-LINESYM:w1-D"
      }
    ],
    "retryHint": "Recall how many lines of symmetry a regular polygon with that many sides has, then compare it with the count given.",
    "backward": "New in this chapter; no Stage 6 source covers regular polygons or their lines of symmetry.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-GRIDDIST:w1-B",
        "description": "Chose Yes: a regular octagon has \\(4\\) lines of symmetry",
        "rootCause": "Distance Across an Axis Found by Subtracting (Coordinate Distance) — Counted only the \\(4\\) lines through opposite vertices and missed the \\(4\\) through the midpoints of opposite sides.",
        "remediation": "A regular octagon has \\(8\\)."
      },
      {
        "misconceptionId": "G6-LINESYM:w1-C",
        "description": "Chose Yes: all eight of its angles are equal",
        "rootCause": "Lines of Symmetry Miscounted (Folds That Match) — Judged regular from the angles alone, but regular needs equal sides too, and \\(4\\) lines of symmetry instead of \\(8\\) show that the sides are not all equal.",
        "remediation": "A line of symmetry is a fold that lays one half exactly on the other. Test every fold through the centre: a regular polygon with n sides has n lines; a rectangle has 2; a parallelogram has none."
      },
      {
        "misconceptionId": "G6-LINESYM:w1-D",
        "description": "Chose No: a regular octagon has \\(16\\) lines of symmetry",
        "rootCause": "Lines of Symmetry Miscounted (Folds That Match) — Counted each line of symmetry twice, once at each of its two ends, which takes the count past the \\(8\\) sides.",
        "remediation": "A regular octagon has \\(8\\) lines, so the verdict is right but the reason is false."
      }
    ]
  },
  {
    "itemId": "w2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Translation and reflection",
    "tier": "H",
    "question": "Kite PQXY with P(\\(−6\\), \\(2\\)), Q(\\(−3\\), \\(5\\)), X(\\(2\\), \\(2\\)) is reflected in the \\(x\\)-axis. Which point is Y′?",
    "options": [
      {
        "text": "(\\(−3\\), \\(−1\\))",
        "correct": false,
        "feedback": "Chose (\\(−3\\), \\(−1\\)). Stopped at Y(\\(−3\\), \\(−1\\)), the fourth corner, and did not reflect it. The \\(x\\)-axis mirror changes the sign of \\(y\\): \\(−1\\) becomes \\(1\\).",
        "misconceptionId": "G6-REFLECT:w2-A"
      },
      {
        "text": "(\\(−3\\), \\(1\\))",
        "correct": true,
        "feedback": "Correct. PX is the kite's line of symmetry, so Y is as far below PX as Q is above it: \\(5 − 2 = 3\\) and \\(2 − 3 = −1\\), giving Y(\\(−3\\), \\(−1\\)). In the \\(x\\)-axis \\(y\\) changes sign, so Y′ is (\\(−3\\), \\(1\\))."
      },
      {
        "text": "(\\(3\\), \\(−1\\))",
        "correct": false,
        "feedback": "Chose (\\(3\\), \\(−1\\)). Changed the sign of \\(x\\) for Y(\\(−3\\), \\(−1\\)), the rule for the \\(y\\)-axis. In the \\(x\\)-axis \\(x\\) stays \\(−3\\) and \\(y\\) changes sign.",
        "misconceptionId": "G6-REFLECT:w2-C"
      },
      {
        "text": "(\\(−3\\), \\(−5\\))",
        "correct": false,
        "feedback": "Chose (\\(−3\\), \\(−5\\)). Reflected Q instead of Y: Q(\\(−3\\), \\(5\\)) goes to (\\(−3\\), \\(−5\\)). Y is the mirror image of Q in PX, at (\\(−3\\), \\(−1\\)), and its image is (\\(−3\\), \\(1\\)).",
        "misconceptionId": "G6-REFLECT:w2-D"
      }
    ],
    "retryHint": "Place Y first, using the kite's line of symmetry PX, then reflect Y.",
    "backward": "Earlier in this chapter a kite's line of symmetry was used to place a missing corner before a reflection.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-REFLECT:w2-A",
        "description": "Chose (\\(−3\\), \\(−1\\))",
        "rootCause": "Reflection Rule Misapplied (Mirror Axis and Image Distance) — Stopped at Y(\\(−3\\), \\(−1\\)), the fourth corner, and did not reflect it.",
        "remediation": "The \\(x\\)-axis mirror changes the sign of \\(y\\): \\(−1\\) becomes \\(1\\)."
      },
      {
        "misconceptionId": "G6-REFLECT:w2-C",
        "description": "Chose (\\(3\\), \\(−1\\))",
        "rootCause": "Reflection Rule Misapplied (Mirror Axis and Image Distance) — Changed the sign of \\(x\\) for Y(\\(−3\\), \\(−1\\)), the rule for the \\(y\\)-axis.",
        "remediation": "In the \\(x\\)-axis \\(x\\) stays \\(−3\\) and \\(y\\) changes sign."
      },
      {
        "misconceptionId": "G6-REFLECT:w2-D",
        "description": "Chose (\\(−3\\), \\(−5\\))",
        "rootCause": "Reflection Rule Misapplied (Mirror Axis and Image Distance) — Reflected Q instead of Y: Q(\\(−3\\), \\(5\\)) goes to (\\(−3\\), \\(−5\\)).",
        "remediation": "Y is the mirror image of Q in PX, at (\\(−3\\), \\(−1\\)), and its image is (\\(−3\\), \\(1\\))."
      }
    ]
  },
  {
    "itemId": "w3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Symmetry and congruence",
    "tier": "H",
    "question": "Which symmetry has a quadrilateral with one pair of parallel sides and no equal sides?",
    "options": [
      {
        "text": "\\(1\\) line of symmetry and order \\(1\\)",
        "correct": false,
        "feedback": "Chose \\(1\\) line of symmetry and order \\(1\\). Folded halfway between the two parallel sides as if they matched; the parallel sides have different lengths, so the halves do not fit.",
        "misconceptionId": "G6-CONGRUENT:w3-A"
      },
      {
        "text": "\\(0\\) lines of symmetry and order \\(0\\)",
        "correct": false,
        "feedback": "Chose \\(0\\) lines of symmetry and order \\(0\\). Called no rotational symmetry order \\(0\\); a shape that fits onto itself only after a full turn has order \\(1\\).",
        "misconceptionId": "G6-ORDERROT:w3-B"
      },
      {
        "text": "\\(0\\) lines of symmetry and order \\(1\\)",
        "correct": true,
        "feedback": "Correct. One pair of parallel sides makes it a trapezium; with no equal sides no fold matches its halves, and only a full turn fits it, so it has \\(0\\) lines and order \\(1\\)."
      },
      {
        "text": "\\(0\\) lines of symmetry and order \\(2\\)",
        "correct": false,
        "feedback": "Chose \\(0\\) lines of symmetry and order \\(2\\). Gave the trapezium the half turn of a parallelogram, treating its one pair of parallel sides as two; after a half turn the longer parallel side lies where the shorter one was.",
        "misconceptionId": "G6-ROTATE:w3-D"
      }
    ],
    "retryHint": "Name the quadrilateral from its sides first, then picture folding it and turning it about its centre.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-CONGRUENT:w3-A",
        "description": "Chose \\(1\\) line of symmetry and order \\(1\\)",
        "rootCause": "Congruent and Similar Shapes Confused (Same Size or Only Same Shape) — Folded halfway between the two parallel sides as if they matched; the parallel sides have different lengths, so the halves do not fit.",
        "remediation": "Congruent shapes match side for side and angle for angle, whatever their position. Similar shapes have the same angles but may differ in size. Match vertices in the order the names are written."
      },
      {
        "misconceptionId": "G6-ORDERROT:w3-B",
        "description": "Chose \\(0\\) lines of symmetry and order \\(0\\)",
        "rootCause": "Order of Rotational Symmetry Miscounted (Fits in a Full Turn) — Called no rotational symmetry order \\(0\\); a shape that fits onto itself only after a full turn has order \\(1\\).",
        "remediation": "The order counts how many times a shape fits onto itself in one full turn, including the full turn itself: order = 360° ÷ the smallest turn that fits. A shape that fits only after a full turn has order 1."
      },
      {
        "misconceptionId": "G6-ROTATE:w3-D",
        "description": "Chose \\(0\\) lines of symmetry and order \\(2\\)",
        "rootCause": "Rotation Turned the Wrong Way or About the Wrong Centre — Gave the trapezium the half turn of a parallelogram, treating its one pair of parallel sides as two; after a half turn the longer parallel side lies where the shorter one was.",
        "remediation": "Clockwise follows a clock's hands. About the origin, a quarter turn clockwise sends (x, y) to (y, −x), anticlockwise to (−y, x), and a half turn to (−x, −y). About a vertex, turn the steps from that vertex."
      }
    ]
  },
  {
    "itemId": "w4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Rotation and enlargement",
    "tier": "C",
    "question": "A circle, radius \\(5\\) units, is enlarged by scale factor \\(4\\). Find its new diameter.",
    "options": [
      {
        "text": "\\(20\\) units",
        "correct": false,
        "feedback": "Chose \\(20\\) units. Enlarged the radius, \\(5 × 4 = 20\\), and stopped there; the diameter is twice the radius, \\(20 × 2 = 40\\) units.",
        "misconceptionId": "G6-ENLARGE:w4-A"
      },
      {
        "text": "\\(10\\) units",
        "correct": false,
        "feedback": "Chose \\(10\\) units. Doubled the radius to the diameter, \\(5 × 2 = 10\\), but never enlarged it; scale factor \\(4\\) makes it \\(10 × 4 = 40\\) units.",
        "misconceptionId": "G6-ENLARGE:w4-B"
      },
      {
        "text": "\\(18\\) units",
        "correct": false,
        "feedback": "Chose \\(18\\) units. Added the scale factor to the radius, \\(5 + 4 = 9\\), then doubled it, \\(9 × 2 = 18\\); an enlargement multiplies, so the new radius is \\(20\\) and the diameter \\(40\\) units.",
        "misconceptionId": "G6-ENLARGE:w4-C"
      },
      {
        "text": "\\(40\\) units",
        "correct": true,
        "feedback": "Correct. The new radius is \\(5 × 4 = 20\\) units, and a diameter is twice the radius, \\(20 × 2 = 40\\) units."
      }
    ],
    "retryHint": "Find the distance right across the first circle, then picture the whole circle drawn \\(4\\) times as big.",
    "backward": "New in this chapter; no Stage 6 source covers enlargement.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-ENLARGE:w4-A",
        "description": "Chose \\(20\\) units",
        "rootCause": "Enlargement Done Wrongly (Every Length Multiplied, Angles Kept) — Enlarged the radius, \\(5 × 4 = 20\\), and stopped there; the diameter is twice the radius, \\(20 × 2 = 40\\) units.",
        "remediation": "An enlargement by scale factor k multiplies every length (and every coordinate, from the origin) by k and keeps every angle: the image is similar, not congruent."
      },
      {
        "misconceptionId": "G6-ENLARGE:w4-B",
        "description": "Chose \\(10\\) units",
        "rootCause": "Enlargement Done Wrongly (Every Length Multiplied, Angles Kept) — Doubled the radius to the diameter, \\(5 × 2 = 10\\), but never enlarged it; scale factor \\(4\\) makes it \\(10 × 4 = 40\\) units.",
        "remediation": "An enlargement by scale factor k multiplies every length (and every coordinate, from the origin) by k and keeps every angle: the image is similar, not congruent."
      },
      {
        "misconceptionId": "G6-ENLARGE:w4-C",
        "description": "Chose \\(18\\) units",
        "rootCause": "Enlargement Done Wrongly (Every Length Multiplied, Angles Kept) — Added the scale factor to the radius, \\(5 + 4 = 9\\), then doubled it, \\(9 × 2 = 18\\); an enlargement multiplies, so the new radius is \\(20\\) and the diameter \\(40\\) units.",
        "remediation": "An enlargement by scale factor k multiplies every length (and every coordinate, from the origin) by k and keeps every angle: the image is similar, not congruent."
      }
    ]
  },
  {
    "itemId": "w5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Maps, plans and distance on a grid",
    "tier": "H",
    "question": "Rectangle PQXY: PQ = \\(26\\) m, QX = \\(8\\) m. Find XY on a \\(1 : 200\\) plan.",
    "options": [
      {
        "text": "\\(4\\) cm",
        "correct": false,
        "feedback": "Chose \\(4\\) cm. Matched XY with QX, the side next to it, and found \\(8 ÷ 2 = 4\\); XY is opposite PQ.",
        "misconceptionId": "G6-CONGRUENT:w5-A"
      },
      {
        "text": "\\(17\\) cm",
        "correct": false,
        "feedback": "Chose \\(17\\) cm. Added PQ and QX, \\(26 + 8 = 34\\), and divided by \\(2\\), taking XY to be the two sides together.",
        "misconceptionId": "G6-OTHER:w5-B"
      },
      {
        "text": "\\(26\\) cm",
        "correct": false,
        "feedback": "Chose \\(26\\) cm. Copied PQ's \\(26\\) m as \\(26\\) cm, leaving the \\(1 : 200\\) scale out; a plan line that long is longer than the plan page.",
        "misconceptionId": "G6-MAPSCALE:w5-C"
      },
      {
        "text": "\\(13\\) cm",
        "correct": true,
        "feedback": "Correct. XY is opposite PQ, so XY = \\(26\\) m. \\(1 : 200\\) means \\(1\\) cm represents \\(200\\) cm, which is \\(2\\) m, so XY on the plan is \\(26 ÷ 2 = 13\\) cm."
      }
    ],
    "retryHint": "Find which side XY equals first, then find how many metres \\(1\\) cm stands for before using the scale.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-CONGRUENT:w5-A",
        "description": "Chose \\(4\\) cm",
        "rootCause": "Congruent and Similar Shapes Confused (Same Size or Only Same Shape) — Matched XY with QX, the side next to it, and found \\(8 ÷ 2 = 4\\); XY is opposite PQ.",
        "remediation": "Congruent shapes match side for side and angle for angle, whatever their position. Similar shapes have the same angles but may differ in size. Match vertices in the order the names are written."
      },
      {
        "misconceptionId": "G6-OTHER:w5-B",
        "description": "Chose \\(17\\) cm",
        "rootCause": "Not Yet Grouped (Grade 6) — Added PQ and QX, \\(26 + 8 = 34\\), and divided by \\(2\\), taking XY to be the two sides together.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G6-MAPSCALE:w5-C",
        "description": "Chose \\(26\\) cm",
        "rootCause": "Map or Plan Scale Used the Wrong Way (Scale Ratio) — Copied PQ's \\(26\\) m as \\(26\\) cm, leaving the \\(1 : 200\\) scale out; a plan line that long is longer than the plan page.",
        "remediation": "On a 1 : n scale, real length = map length × n and map length = real length ÷ n; both numbers are in the same unit, so change cm to m (÷ 100) or km (÷ 100 000) at the end."
      }
    ]
  },
  {
    "itemId": "w6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "tier": "C",
    "question": "Enlarge a \\(1 : 2\\) \\(000\\) map by scale factor \\(2\\). What does \\(1\\) cm now represent?",
    "options": [
      {
        "text": "\\(1\\) cm on the copy represents \\(40\\) m",
        "correct": false,
        "feedback": "Chose \\(1\\) cm on the copy represents \\(40\\) m. Multiplied the map's \\(20\\) m by the scale factor, \\(20 × 2 = 40\\), but the copy shows the same ground at twice the size, so each centimetre covers half as much: \\(20 ÷ 2 = 10\\) m.",
        "misconceptionId": "G6-ENLARGE:w6-A"
      },
      {
        "text": "\\(1\\) cm on the copy represents \\(10\\) m",
        "correct": true,
        "feedback": "Correct. On the map \\(1 : 2\\) \\(000\\) means \\(1\\) cm represents \\(20\\) m; the copy doubles every map length, so \\(2\\) cm represent \\(20\\) m and \\(1\\) cm represents \\(20 ÷ 2 = 10\\) m."
      },
      {
        "text": "\\(1\\) cm on the copy represents \\(20\\) m",
        "correct": false,
        "feedback": "Chose \\(1\\) cm on the copy represents \\(20\\) m. Kept the map's own scale for the copy, but every length on the copy is twice as long, so \\(2\\) cm now represent \\(20\\) m and \\(1\\) cm represents \\(10\\) m.",
        "misconceptionId": "G6-MAPSCALE:w6-C"
      },
      {
        "text": "\\(1\\) cm on the copy represents \\(1\\) m",
        "correct": false,
        "feedback": "Chose \\(1\\) cm on the copy represents \\(1\\) m. Took \\(1 : 2\\) \\(000\\) as \\(1\\) cm represents \\(2\\) m, a unit change off by \\(10\\), and halved that: \\(2 ÷ 2 = 1\\), but \\(1\\) cm on the map represents \\(20\\) m.",
        "misconceptionId": "G6-MAPSCALE:w6-D"
      }
    ],
    "retryHint": "Write what \\(1\\) cm on the original map represents in metres first.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-ENLARGE:w6-A",
        "description": "Chose \\(1\\) cm on the copy represents \\(40\\) m",
        "rootCause": "Enlargement Done Wrongly (Every Length Multiplied, Angles Kept) — Multiplied the map's \\(20\\) m by the scale factor, \\(20 × 2 = 40\\), but the copy shows the same ground at twice the size, so each centimetre covers half as much: \\(20 ÷ 2 = 10\\) m.",
        "remediation": "An enlargement by scale factor k multiplies every length (and every coordinate, from the origin) by k and keeps every angle: the image is similar, not congruent."
      },
      {
        "misconceptionId": "G6-MAPSCALE:w6-C",
        "description": "Chose \\(1\\) cm on the copy represents \\(20\\) m",
        "rootCause": "Map or Plan Scale Used the Wrong Way (Scale Ratio) — Kept the map's own scale for the copy, but every length on the copy is twice as long, so \\(2\\) cm now represent \\(20\\) m and \\(1\\) cm represents \\(10\\) m.",
        "remediation": "On a 1 : n scale, real length = map length × n and map length = real length ÷ n; both numbers are in the same unit, so change cm to m (÷ 100) or km (÷ 100 000) at the end."
      },
      {
        "misconceptionId": "G6-MAPSCALE:w6-D",
        "description": "Chose \\(1\\) cm on the copy represents \\(1\\) m",
        "rootCause": "Map or Plan Scale Used the Wrong Way (Scale Ratio) — Took \\(1 : 2\\) \\(000\\) as \\(1\\) cm represents \\(2\\) m, a unit change off by \\(10\\), and halved that: \\(2 ÷ 2 = 1\\), but \\(1\\) cm on the map represents \\(20\\) m.",
        "remediation": "On a 1 : n scale, real length = map length × n and map length = real length ÷ n; both numbers are in the same unit, so change cm to m (÷ 100) or km (÷ 100 000) at the end."
      }
    ]
  },
  {
    "itemId": "w7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Triangles, quadrilaterals, circles and regular polygons",
    "tier": "C",
    "question": "A circle's diameter runs from P(\\(0\\), \\(−6\\)) to Q(\\(0\\), \\(2\\)). What is the radius?",
    "options": [
      {
        "text": "radius = \\(4\\) units",
        "correct": true,
        "feedback": "Correct. P and Q share \\(x = 0\\), so PQ is \\(6 + 2 = 8\\) units across zero; the radius is half the diameter, \\(8 ÷ 2 = 4\\) units."
      },
      {
        "text": "radius = \\(8\\) units",
        "correct": false,
        "feedback": "Chose radius = \\(8\\) units. Found the diameter, \\(6 + 2 = 8\\), and gave it as the radius without halving it. The radius is \\(8 ÷ 2 = 4\\) units.",
        "misconceptionId": "G6-CIRCLE:w7-B"
      },
      {
        "text": "radius = \\(2\\) units",
        "correct": false,
        "feedback": "Chose radius = \\(2\\) units. Took PQ as \\(6 − 2 = 4\\), ignoring that \\(−6\\) lies below zero, then halved \\(4\\) to get \\(2\\). PQ is \\(6 + 2 = 8\\) units, so the radius is \\(4\\) units.",
        "misconceptionId": "G6-INCOMPLETE:w7-C"
      },
      {
        "text": "radius = \\(6\\) units",
        "correct": false,
        "feedback": "Chose radius = \\(6\\) units. Measured from the origin to P and called that the radius, but the centre is halfway between P and Q, not at the origin. The radius is \\(4\\) units.",
        "misconceptionId": "G6-CIRCLE:w7-D"
      }
    ],
    "retryHint": "Count the units from P up to zero and from zero up to Q, then decide which part of the circle PQ is.",
    "backward": "Chapter 2 of this grade for a difference across zero; the parts of a circle are new in this chapter, as no Stage 6 source covers them.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-CIRCLE:w7-B",
        "description": "Chose radius = \\(8\\) units",
        "rootCause": "Circle Parts Confused (Radius, Diameter, Chord) — Found the diameter, \\(6 + 2 = 8\\), and gave it as the radius without halving it.",
        "remediation": "The radius is \\(8 ÷ 2 = 4\\) units."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:w7-C",
        "description": "Chose radius = \\(2\\) units",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Took PQ as \\(6 − 2 = 4\\), ignoring that \\(−6\\) lies below zero, then halved \\(4\\) to get \\(2\\).",
        "remediation": "PQ is \\(6 + 2 = 8\\) units, so the radius is \\(4\\) units."
      },
      {
        "misconceptionId": "G6-CIRCLE:w7-D",
        "description": "Chose radius = \\(6\\) units",
        "rootCause": "Circle Parts Confused (Radius, Diameter, Chord) — Measured from the origin to P and called that the radius, but the centre is halfway between P and Q, not at the origin.",
        "remediation": "The radius is \\(4\\) units."
      }
    ]
  },
  {
    "itemId": "w8",
    "order": 8,
    "cluster": "C2",
    "clusterName": "Symmetry and congruence",
    "tier": "C",
    "question": "Are two triangles with the same three angles always congruent?",
    "options": [
      {
        "text": "Yes: equal angles force equal sides",
        "correct": false,
        "feedback": "Chose Yes: equal angles force equal sides. Took the angles as fixing the lengths, but an enlargement keeps every angle while multiplying every side, so equal angles allow different sizes.",
        "misconceptionId": "G6-ENLARGE:w8-A"
      },
      {
        "text": "No: a triangle reflected in the \\(x\\)-axis has different angles",
        "correct": false,
        "feedback": "Chose No: a triangle reflected in the \\(x\\)-axis has different angles. Gave a false reason: a reflection keeps every angle and length, so a reflected triangle is congruent and does not break the claim.",
        "misconceptionId": "G6-CONGRUENT:w8-B"
      },
      {
        "text": "No: ΔABC and its enlargement by scale factor \\(2\\) have the same angles but longer sides",
        "correct": true,
        "feedback": "Correct. An enlargement by scale factor \\(2\\) keeps every angle of ΔABC and doubles every side, so the two triangles have the same three angles but are not congruent."
      },
      {
        "text": "Yes: a triangle rotated \\(90\\)° keeps its angles and is congruent",
        "correct": false,
        "feedback": "Chose Yes: a triangle rotated \\(90\\)° keeps its angles and is congruent. Accepted the claim from one example that fits it; a single enlargement keeps the angles at a new size and breaks it.",
        "misconceptionId": "G6-ENLARGE:w8-D"
      }
    ],
    "retryHint": "Test the claim on a triangle and on a copy of it made by each transformation you know.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-ENLARGE:w8-A",
        "description": "Chose Yes: equal angles force equal sides",
        "rootCause": "Enlargement Done Wrongly (Every Length Multiplied, Angles Kept) — Took the angles as fixing the lengths, but an enlargement keeps every angle while multiplying every side, so equal angles allow different sizes.",
        "remediation": "An enlargement by scale factor k multiplies every length (and every coordinate, from the origin) by k and keeps every angle: the image is similar, not congruent."
      },
      {
        "misconceptionId": "G6-CONGRUENT:w8-B",
        "description": "Chose No: a triangle reflected in the \\(x\\)-axis has different angles",
        "rootCause": "Congruent and Similar Shapes Confused (Same Size or Only Same Shape) — Gave a false reason: a reflection keeps every angle and length, so a reflected triangle is congruent and does not break the claim.",
        "remediation": "Congruent shapes match side for side and angle for angle, whatever their position. Similar shapes have the same angles but may differ in size. Match vertices in the order the names are written."
      },
      {
        "misconceptionId": "G6-ENLARGE:w8-D",
        "description": "Chose Yes: a triangle rotated \\(90\\)° keeps its angles and is congruent",
        "rootCause": "Enlargement Done Wrongly (Every Length Multiplied, Angles Kept) — Accepted the claim from one example that fits it; a single enlargement keeps the angles at a new size and breaks it.",
        "remediation": "An enlargement by scale factor k multiplies every length (and every coordinate, from the origin) by k and keeps every angle: the image is similar, not congruent."
      }
    ]
  }
];

const diagnosticItems = [
  {
    "itemId": "d1",
    "order": 1,
    "cluster": "C1",
    "clusterName": "Triangles, quadrilaterals, circles and regular polygons",
    "tier": "S",
    "question": "Which of these shapes is a polygon?",
    "options": [
      {
        "text": "a closed shape with \\(4\\) straight sides and \\(1\\) curved side",
        "correct": false,
        "feedback": "Chose a closed shape with \\(4\\) straight sides and \\(1\\) curved side. Counted the \\(4\\) straight sides and let the curved one pass, but every side of a polygon must be straight. One curve rules it out.",
        "misconceptionId": "G6-POLYNAME:d1-A"
      },
      {
        "text": "\\(4\\) straight sides joined end to end, with the two ends not meeting",
        "correct": false,
        "feedback": "Chose \\(4\\) straight sides joined end to end, with the two ends not meeting. Accepted straight sides as enough, but a polygon must also be closed, and here the two ends do not meet.",
        "misconceptionId": "G6-POLYNAME:d1-B"
      },
      {
        "text": "a circle with its centre marked",
        "correct": false,
        "feedback": "Chose a circle with its centre marked. Thought of a circle as a polygon with very many tiny sides, but a circle is one curved line with no straight sides at all.",
        "misconceptionId": "G6-CIRCLE:d1-C"
      },
      {
        "text": "a closed shape with \\(10\\) straight sides of different lengths",
        "correct": true,
        "feedback": "Correct. Its \\(10\\) sides are straight and it is closed, so it is a polygon, a decagon; unequal sides make it irregular, but still a polygon."
      }
    ],
    "backward": "6Gs1, deciding whether a flat shape is a polygon, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-POLYNAME:d1-A",
        "description": "Chose a closed shape with \\(4\\) straight sides and \\(1\\) curved side",
        "rootCause": "Polygon Named by the Wrong Number of Sides — Counted the \\(4\\) straight sides and let the curved one pass, but every side of a polygon must be straight.",
        "remediation": "One curve rules it out."
      },
      {
        "misconceptionId": "G6-POLYNAME:d1-B",
        "description": "Chose \\(4\\) straight sides joined end to end, with the two ends not meeting",
        "rootCause": "Polygon Named by the Wrong Number of Sides — Accepted straight sides as enough, but a polygon must also be closed, and here the two ends do not meet.",
        "remediation": "Tri 3, quad 4, penta 5, hexa 6, hepta 7, octa 8, nona 9, deca 10. A polygon is closed and every side is straight; regular means equal sides AND equal angles."
      },
      {
        "misconceptionId": "G6-CIRCLE:d1-C",
        "description": "Chose a circle with its centre marked",
        "rootCause": "Circle Parts Confused (Radius, Diameter, Chord) — Thought of a circle as a polygon with very many tiny sides, but a circle is one curved line with no straight sides at all.",
        "remediation": "A radius runs from the centre to the circle; a diameter goes right across through the centre and is twice the radius, the longest chord; a chord joins two points on the circle; a tangent touches it at one point."
      }
    ]
  },
  {
    "itemId": "d2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Translation and reflection",
    "tier": "C",
    "question": "A translation takes P(\\(−2\\), \\(7\\)) to Q(\\(5\\), \\(1\\)). Which translation takes Q back to P?",
    "options": [
      {
        "text": "\\(7\\) squares left and \\(6\\) squares up",
        "correct": true,
        "feedback": "Correct. From Q(\\(5\\), \\(1\\)) to P(\\(−2\\), \\(7\\)), \\(x\\) falls by \\(5 + 2 = 7\\), so \\(7\\) squares left, and \\(y\\) rises by \\(7 − 1 = 6\\), so \\(6\\) squares up."
      },
      {
        "text": "\\(6\\) squares left and \\(7\\) squares up",
        "correct": false,
        "feedback": "Chose \\(6\\) squares left and \\(7\\) squares up. Mixed up which amount goes with which direction: across, \\(5\\) back to \\(−2\\) is \\(5 + 2 = 7\\), and up, \\(1\\) to \\(7\\) is \\(7 − 1 = 6\\).",
        "misconceptionId": "G6-TRANSLATE:d2-B"
      },
      {
        "text": "\\(7\\) squares right and \\(6\\) squares down",
        "correct": false,
        "feedback": "Chose \\(7\\) squares right and \\(6\\) squares down. Gave the move from P to Q, which is the forward move. Taking Q back to P reverses both parts: \\(7\\) squares left and \\(6\\) squares up.",
        "misconceptionId": "G6-TRANSLATE:d2-C"
      },
      {
        "text": "\\(7\\) squares left and \\(6\\) squares down",
        "correct": false,
        "feedback": "Chose \\(7\\) squares left and \\(6\\) squares down. Reversed the across part only: going back from Q to P, \\(y\\) rises from \\(1\\) to \\(7\\), so that part is up, not down.",
        "misconceptionId": "G6-TRANSLATE:d2-D"
      }
    ],
    "backward": "New in this chapter; no Stage 6 source covers finding a translation from a point and its image; coordinates from Chapter 8 of this grade.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-TRANSLATE:d2-B",
        "description": "Chose \\(6\\) squares left and \\(7\\) squares up",
        "rootCause": "Translation Moved the Wrong Coordinate or Way — Mixed up which amount goes with which direction: across, \\(5\\) back to \\(−2\\) is \\(5 + 2 = 7\\), and up, \\(1\\) to \\(7\\) is \\(7 − 1 = 6\\).",
        "remediation": "Left and right change x; up and down change y. To find the object from its image, undo the move: go the same distances the opposite way."
      },
      {
        "misconceptionId": "G6-TRANSLATE:d2-C",
        "description": "Chose \\(7\\) squares right and \\(6\\) squares down",
        "rootCause": "Translation Moved the Wrong Coordinate or Way — Gave the move from P to Q, which is the forward move.",
        "remediation": "Taking Q back to P reverses both parts: \\(7\\) squares left and \\(6\\) squares up."
      },
      {
        "misconceptionId": "G6-TRANSLATE:d2-D",
        "description": "Chose \\(7\\) squares left and \\(6\\) squares down",
        "rootCause": "Translation Moved the Wrong Coordinate or Way — Reversed the across part only: going back from Q to P, \\(y\\) rises from \\(1\\) to \\(7\\), so that part is up, not down.",
        "remediation": "Left and right change x; up and down change y. To find the object from its image, undo the move: go the same distances the opposite way."
      }
    ]
  },
  {
    "itemId": "d3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Symmetry and congruence",
    "tier": "T",
    "question": "A rangoli's \\(4\\) matching petals all curl clockwise. How many lines of symmetry?",
    "options": [
      {
        "text": "\\(4\\)",
        "correct": false,
        "feedback": "Chose \\(4\\). Gave each of the \\(4\\) petals a line of its own, counting the turns that fit as folds; a fold through a petal turns its clockwise curl anticlockwise, so the halves do not match.",
        "misconceptionId": "G6-LINESYM:d3-A"
      },
      {
        "text": "\\(0\\)",
        "correct": true,
        "feedback": "Correct. A fold along any line through the centre turns a clockwise curl into an anticlockwise one, so no fold matches the halves: \\(0\\) lines."
      },
      {
        "text": "\\(8\\)",
        "correct": false,
        "feedback": "Chose \\(8\\). Counted a line through each petal and one through each gap, \\(4 + 4 = 8\\), as for a square pattern; the curl spoils every one of those folds.",
        "misconceptionId": "G6-LINESYM:d3-C"
      },
      {
        "text": "\\(2\\)",
        "correct": false,
        "feedback": "Chose \\(2\\). Tried only the upright and the across folds, as for a rectangle, and took both to work; each of them still turns the curls the other way.",
        "misconceptionId": "G6-LINESYM:d3-D"
      }
    ],
    "backward": "New in this chapter; no Stage 6 source covers the line symmetry of patterns.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-LINESYM:d3-A",
        "description": "Chose \\(4\\)",
        "rootCause": "Lines of Symmetry Miscounted (Folds That Match) — Gave each of the \\(4\\) petals a line of its own, counting the turns that fit as folds; a fold through a petal turns its clockwise curl anticlockwise, so the halves do not match.",
        "remediation": "A line of symmetry is a fold that lays one half exactly on the other. Test every fold through the centre: a regular polygon with n sides has n lines; a rectangle has 2; a parallelogram has none."
      },
      {
        "misconceptionId": "G6-LINESYM:d3-C",
        "description": "Chose \\(8\\)",
        "rootCause": "Lines of Symmetry Miscounted (Folds That Match) — Counted a line through each petal and one through each gap, \\(4 + 4 = 8\\), as for a square pattern; the curl spoils every one of those folds.",
        "remediation": "A line of symmetry is a fold that lays one half exactly on the other. Test every fold through the centre: a regular polygon with n sides has n lines; a rectangle has 2; a parallelogram has none."
      },
      {
        "misconceptionId": "G6-LINESYM:d3-D",
        "description": "Chose \\(2\\)",
        "rootCause": "Lines of Symmetry Miscounted (Folds That Match) — Tried only the upright and the across folds, as for a rectangle, and took both to work; each of them still turns the curls the other way.",
        "remediation": "A line of symmetry is a fold that lays one half exactly on the other. Test every fold through the centre: a regular polygon with n sides has n lines; a rectangle has 2; a parallelogram has none."
      }
    ]
  },
  {
    "itemId": "d4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Rotation and enlargement",
    "tier": "C",
    "question": "P(\\(−2\\), \\(6\\)) is given a half turn about the origin. Find the point P′.",
    "options": [
      {
        "text": "(\\(6\\), \\(2\\))",
        "correct": false,
        "feedback": "Chose (\\(6\\), \\(2\\)). Gave P a quarter turn clockwise, \\(90\\)°, instead of a half turn; a half turn is \\(180\\)°, which changes both signs, giving (\\(2\\), \\(−6\\)).",
        "misconceptionId": "G6-ROTATE:d4-A"
      },
      {
        "text": "(\\(−2\\), \\(−6\\))",
        "correct": false,
        "feedback": "Chose (\\(−2\\), \\(−6\\)). Took the half turn as a flip in the \\(x\\)-axis, changing only \\(y\\); a half turn changes \\(x\\) as well, so P′ is (\\(2\\), \\(−6\\)).",
        "misconceptionId": "G6-REFLECT:d4-B"
      },
      {
        "text": "(\\(2\\), \\(−6\\))",
        "correct": true,
        "feedback": "Correct. A half turn is \\(180\\)°, and a \\(180\\)° rotation about O changes the sign of both coordinates: \\(−2\\) becomes \\(2\\) and \\(6\\) becomes \\(−6\\), so P′ is (\\(2\\), \\(−6\\))."
      },
      {
        "text": "(\\(6\\), \\(−2\\))",
        "correct": false,
        "feedback": "Chose (\\(6\\), \\(−2\\)). Switched the order of the coordinates and left their signs alone; a half turn keeps the order and changes both signs, giving (\\(2\\), \\(−6\\)).",
        "misconceptionId": "G6-ORDERROT:d4-D"
      }
    ],
    "backward": "Chapter 9 of this grade, a half turn is \\(180\\)°; rotation on coordinates is new in this chapter.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-ROTATE:d4-A",
        "description": "Chose (\\(6\\), \\(2\\))",
        "rootCause": "Rotation Turned the Wrong Way or About the Wrong Centre — Gave P a quarter turn clockwise, \\(90\\)°, instead of a half turn; a half turn is \\(180\\)°, which changes both signs, giving (\\(2\\), \\(−6\\)).",
        "remediation": "Clockwise follows a clock's hands. About the origin, a quarter turn clockwise sends (x, y) to (y, −x), anticlockwise to (−y, x), and a half turn to (−x, −y). About a vertex, turn the steps from that vertex."
      },
      {
        "misconceptionId": "G6-REFLECT:d4-B",
        "description": "Chose (\\(−2\\), \\(−6\\))",
        "rootCause": "Reflection Rule Misapplied (Mirror Axis and Image Distance) — Took the half turn as a flip in the \\(x\\)-axis, changing only \\(y\\); a half turn changes \\(x\\) as well, so P′ is (\\(2\\), \\(−6\\)).",
        "remediation": "In the x-axis keep x and change the sign of y; in the y-axis change the sign of x and keep y. The image is as far beyond the mirror as the point is in front of it."
      },
      {
        "misconceptionId": "G6-ORDERROT:d4-D",
        "description": "Chose (\\(6\\), \\(−2\\))",
        "rootCause": "Order of Rotational Symmetry Miscounted (Fits in a Full Turn) — Switched the order of the coordinates and left their signs alone; a half turn keeps the order and changes both signs, giving (\\(2\\), \\(−6\\)).",
        "remediation": "The order counts how many times a shape fits onto itself in one full turn, including the full turn itself: order = 360° ÷ the smallest turn that fits. A shape that fits only after a full turn has order 1."
      }
    ]
  },
  {
    "itemId": "d5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Maps, plans and distance on a grid",
    "tier": "C",
    "question": "A map's scale is \\(1 : 25\\) \\(000\\). Which scale means the same?",
    "options": [
      {
        "text": "\\(1\\) cm represents \\(25\\) m",
        "correct": false,
        "feedback": "Chose \\(1\\) cm represents \\(25\\) m. Divided by a thousand instead of by \\(100\\) when changing the centimetres into metres, which gives \\(25\\) m.",
        "misconceptionId": "G6-MAPSCALE:d5-A"
      },
      {
        "text": "\\(1\\) cm represents \\(250\\) m",
        "correct": true,
        "feedback": "Correct. Both numbers of \\(1 : 25\\) \\(000\\) are centimetres. Dropping two zeros (÷ \\(100\\)) changes the centimetres into metres, so \\(1\\) cm represents \\(250\\) m."
      },
      {
        "text": "\\(1\\) cm represents \\(25\\) km",
        "correct": false,
        "feedback": "Chose \\(1\\) cm represents \\(25\\) km. Read the second number of \\(1 : 25\\) \\(000\\) as metres, not centimetres, then dropped three zeros to make kilometres.",
        "misconceptionId": "G6-MAPSCALE:d5-C"
      },
      {
        "text": "\\(1\\) cm represents \\(250\\) cm",
        "correct": false,
        "feedback": "Chose \\(1\\) cm represents \\(250\\) cm. Dropped two zeros correctly but kept the unit as centimetres, although that \\(250\\) counts metres.",
        "misconceptionId": "G6-MAPSCALE:d5-D"
      }
    ],
    "backward": "Cm, m and km are from Chapter 1 of this grade; writing a scale three ways is new in this chapter.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-MAPSCALE:d5-A",
        "description": "Chose \\(1\\) cm represents \\(25\\) m",
        "rootCause": "Map or Plan Scale Used the Wrong Way (Scale Ratio) — Divided by a thousand instead of by \\(100\\) when changing the centimetres into metres, which gives \\(25\\) m.",
        "remediation": "On a 1 : n scale, real length = map length × n and map length = real length ÷ n; both numbers are in the same unit, so change cm to m (÷ 100) or km (÷ 100 000) at the end."
      },
      {
        "misconceptionId": "G6-MAPSCALE:d5-C",
        "description": "Chose \\(1\\) cm represents \\(25\\) km",
        "rootCause": "Map or Plan Scale Used the Wrong Way (Scale Ratio) — Read the second number of \\(1 : 25\\) \\(000\\) as metres, not centimetres, then dropped three zeros to make kilometres.",
        "remediation": "On a 1 : n scale, real length = map length × n and map length = real length ÷ n; both numbers are in the same unit, so change cm to m (÷ 100) or km (÷ 100 000) at the end."
      },
      {
        "misconceptionId": "G6-MAPSCALE:d5-D",
        "description": "Chose \\(1\\) cm represents \\(250\\) cm",
        "rootCause": "Map or Plan Scale Used the Wrong Way (Scale Ratio) — Dropped two zeros correctly but kept the unit as centimetres, although that \\(250\\) counts metres.",
        "remediation": "On a 1 : n scale, real length = map length × n and map length = real length ÷ n; both numbers are in the same unit, so change cm to m (÷ 100) or km (÷ 100 000) at the end."
      }
    ]
  },
  {
    "itemId": "d6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "tier": "H",
    "question": "ΔABC, rotated \\(90\\)° anticlockwise about the origin, is the marked ΔA′B′C′. Find the point B.<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 404 404\" width=\"404\" height=\"404\" role=\"img\" aria-label=\"A coordinate grid with x from −6 to 6 and y from −6 to 6; point A′ at (−1, 1); point B′ at (−2, 3); point C′ at (−4, 1); segment A′B′ is drawn; segment B′C′ is drawn; segment C′A′ is drawn.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with x from −6 to 6 and y from −6 to 6; point A′ at (−1, 1); point B′ at (−2, 3); point C′ at (−4, 1); segment A′B′ is drawn; segment B′C′ is drawn; segment C′A′ is drawn.</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"34\" x2=\"118\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"34\" x2=\"146\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"34\" x2=\"174\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"34\" x2=\"202\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"230\" y1=\"34\" x2=\"230\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"258\" y1=\"34\" x2=\"258\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"286\" y1=\"34\" x2=\"286\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"314\" y1=\"34\" x2=\"314\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"342\" y1=\"34\" x2=\"342\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"370\" y1=\"34\" x2=\"370\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"370\" x2=\"370\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"342\" x2=\"370\" y2=\"342\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"314\" x2=\"370\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"286\" x2=\"370\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"258\" x2=\"370\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"230\" x2=\"370\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"202\" x2=\"370\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"174\" x2=\"370\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"146\" x2=\"370\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"370\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"370\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"370\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"370\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"202\" x2=\"382\" y2=\"202\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"388,202 379,197 379,207\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"202\" y1=\"380\" x2=\"202\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"202,16 197,25 207,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"386\" y=\"222\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">x</text>\n<text class=\"axis-name\" x=\"212\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">y</text>\n<text class=\"xt\" x=\"34\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−6</text>\n<text class=\"xt\" x=\"62\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−5</text>\n<text class=\"xt\" x=\"90\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−4</text>\n<text class=\"xt\" x=\"118\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−3</text>\n<text class=\"xt\" x=\"146\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"xt\" x=\"174\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"xt\" x=\"230\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"258\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"286\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"xt\" x=\"314\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"xt\" x=\"342\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"xt\" x=\"370\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"yt\" x=\"197\" y=\"374\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−6</text>\n<text class=\"yt\" x=\"197\" y=\"346\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−5</text>\n<text class=\"yt\" x=\"197\" y=\"318\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−4</text>\n<text class=\"yt\" x=\"197\" y=\"290\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−3</text>\n<text class=\"yt\" x=\"197\" y=\"262\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"yt\" x=\"197\" y=\"234\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"yt\" x=\"197\" y=\"178\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"yt\" x=\"197\" y=\"150\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"197\" y=\"122\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"yt\" x=\"197\" y=\"94\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"197\" y=\"66\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"yt\" x=\"197\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"origin\" x=\"197\" y=\"217\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<line class=\"segment\" x1=\"174\" y1=\"174\" x2=\"146\" y2=\"118\" stroke=\"#1f2937\" stroke-width=\"2.5\"/>\n<line class=\"segment\" x1=\"146\" y1=\"118\" x2=\"90\" y2=\"174\" stroke=\"#1f2937\" stroke-width=\"2.5\"/>\n<line class=\"segment\" x1=\"90\" y1=\"174\" x2=\"174\" y2=\"174\" stroke=\"#1f2937\" stroke-width=\"2.5\"/>\n<circle class=\"pt\" id=\"pt-A′\" cx=\"174\" cy=\"174\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"181\" y=\"192\" text-anchor=\"start\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">A′</text>\n<circle class=\"pt\" id=\"pt-B′\" cx=\"146\" cy=\"118\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"146\" y=\"107\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">B′</text>\n<circle class=\"pt\" id=\"pt-C′\" cx=\"90\" cy=\"174\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"83\" y=\"192\" text-anchor=\"end\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">C′</text>\n</svg></div>",
    "options": [
      {
        "text": "(\\(−3\\), \\(−2\\))",
        "correct": false,
        "feedback": "Chose (\\(−3\\), \\(−2\\)). Rotated B′ a further \\(90\\)° anticlockwise, the same way as the original turn, instead of turning it back: (\\(−2\\), \\(3\\)) goes to (\\(−3\\), \\(−2\\)), which moves B′ on rather than undoing the rotation.",
        "misconceptionId": "G6-WRONGQ:d6-A"
      },
      {
        "text": "(\\(2\\), \\(−3\\))",
        "correct": false,
        "feedback": "Chose (\\(2\\), \\(−3\\)). Changed the sign of both coordinates of B′, which undoes a \\(180\\)° rotation; undoing a \\(90\\)° rotation swaps the coordinates as well, giving (\\(3\\), \\(2\\)).",
        "misconceptionId": "G6-ROTATE:d6-B"
      },
      {
        "text": "(\\(3\\), \\(−2\\))",
        "correct": false,
        "feedback": "Chose (\\(3\\), \\(−2\\)). Swapped the coordinates of B′ and stopped: (\\(−2\\), \\(3\\)) becomes (\\(3\\), \\(−2\\)), but undoing the rotation also changes the sign of the second coordinate, giving (\\(3\\), \\(2\\)).",
        "misconceptionId": "G6-ROTATE:d6-C"
      },
      {
        "text": "(\\(3\\), \\(2\\))",
        "correct": true,
        "feedback": "Correct. To undo a \\(90\\)° anticlockwise rotation, rotate \\(90\\)° clockwise, which sends (\\(x\\), \\(y\\)) to (\\(y\\), \\(−x\\)): B′ at (\\(−2\\), \\(3\\)) goes to (\\(3\\), \\(2\\)). Check: a \\(90\\)° anticlockwise rotation about the origin takes (\\(3\\), \\(2\\)) to (\\(−2\\), \\(3\\))."
      }
    ],
    "backward": "Chapter 9 of this grade, clockwise and anticlockwise turns through \\(90\\)°; a rotation about the origin on coordinates is new in this chapter.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-WRONGQ:d6-A",
        "description": "Chose (\\(−3\\), \\(−2\\))",
        "rootCause": "Wrong Value Reported — Rotated B′ a further \\(90\\)° anticlockwise, the same way as the original turn, instead of turning it back: (\\(−2\\), \\(3\\)) goes to (\\(−3\\), \\(−2\\)), which moves B′ on rather than undoing the rotation.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G6-ROTATE:d6-B",
        "description": "Chose (\\(2\\), \\(−3\\))",
        "rootCause": "Rotation Turned the Wrong Way or About the Wrong Centre — Changed the sign of both coordinates of B′, which undoes a \\(180\\)° rotation; undoing a \\(90\\)° rotation swaps the coordinates as well, giving (\\(3\\), \\(2\\)).",
        "remediation": "Clockwise follows a clock's hands. About the origin, a quarter turn clockwise sends (x, y) to (y, −x), anticlockwise to (−y, x), and a half turn to (−x, −y). About a vertex, turn the steps from that vertex."
      },
      {
        "misconceptionId": "G6-ROTATE:d6-C",
        "description": "Chose (\\(3\\), \\(−2\\))",
        "rootCause": "Rotation Turned the Wrong Way or About the Wrong Centre — Swapped the coordinates of B′ and stopped: (\\(−2\\), \\(3\\)) becomes (\\(3\\), \\(−2\\)), but undoing the rotation also changes the sign of the second coordinate, giving (\\(3\\), \\(2\\)).",
        "remediation": "Clockwise follows a clock's hands. About the origin, a quarter turn clockwise sends (x, y) to (y, −x), anticlockwise to (−y, x), and a half turn to (−x, −y). About a vertex, turn the steps from that vertex."
      }
    ]
  },
  {
    "itemId": "d7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Triangles, quadrilaterals, circles and regular polygons",
    "tier": "S",
    "question": "How many sides, angles and vertices does ΔABC have altogether?",
    "options": [
      {
        "text": "\\(9\\)",
        "correct": true,
        "feedback": "Correct. ΔABC has \\(3\\) sides, \\(3\\) angles and \\(3\\) vertices: \\(3 + 3 + 3 = 9\\)."
      },
      {
        "text": "\\(6\\)",
        "correct": false,
        "feedback": "Chose \\(6\\). Added the \\(3\\) sides and the \\(3\\) vertices, \\(3 + 3 = 6\\), and left the \\(3\\) angles out of the count. With the angles, \\(3 + 3 + 3 = 9\\).",
        "misconceptionId": "G6-POLYNAME:d7-B"
      },
      {
        "text": "\\(12\\)",
        "correct": false,
        "feedback": "Chose \\(12\\). Counted two vertices at the ends of each side, \\(3 × 2 = 6\\), so each vertex was counted twice, and \\(6 + 3 + 3 = 12\\). Each vertex is shared by two sides, so there are \\(3\\), and the total is \\(9\\).",
        "misconceptionId": "G6-POLYNAME:d7-C"
      },
      {
        "text": "\\(3\\)",
        "correct": false,
        "feedback": "Chose \\(3\\). Gave \\(3\\) because a triangle has \\(3\\) of each part, so counted one kind of part only. The three kinds together make \\(3 + 3 + 3 = 9\\).",
        "misconceptionId": "G6-COUNT:d7-D"
      }
    ],
    "backward": "New in this chapter; no Stage 6 source covers naming the parts of ΔABC.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-POLYNAME:d7-B",
        "description": "Chose \\(6\\)",
        "rootCause": "Polygon Named by the Wrong Number of Sides — Added the \\(3\\) sides and the \\(3\\) vertices, \\(3 + 3 = 6\\), and left the \\(3\\) angles out of the count.",
        "remediation": "With the angles, \\(3 + 3 + 3 = 9\\)."
      },
      {
        "misconceptionId": "G6-POLYNAME:d7-C",
        "description": "Chose \\(12\\)",
        "rootCause": "Polygon Named by the Wrong Number of Sides — Counted two vertices at the ends of each side, \\(3 × 2 = 6\\), so each vertex was counted twice, and \\(6 + 3 + 3 = 12\\).",
        "remediation": "Each vertex is shared by two sides, so there are \\(3\\), and the total is \\(9\\)."
      },
      {
        "misconceptionId": "G6-COUNT:d7-D",
        "description": "Chose \\(3\\)",
        "rootCause": "Counting Off-By-One — Gave \\(3\\) because a triangle has \\(3\\) of each part, so counted one kind of part only.",
        "remediation": "The three kinds together make \\(3 + 3 + 3 = 9\\)."
      }
    ]
  },
  {
    "itemId": "d8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Translation and reflection",
    "tier": "C",
    "question": "P(\\(5\\), \\(−2\\)) is translated \\(8\\) squares left and \\(6\\) squares up. Which point is P′?",
    "options": [
      {
        "text": "(\\(−3\\), \\(−2\\))",
        "correct": false,
        "feedback": "Chose (\\(−3\\), \\(−2\\)). Moved P \\(8\\) squares left, \\(5 − 8 = −3\\), and then left \\(y\\) at \\(−2\\). The \\(6\\) squares up change \\(y\\) as well: \\(−2 + 6 = 4\\).",
        "misconceptionId": "G6-TRANSLATE:d8-A"
      },
      {
        "text": "(\\(−1\\), \\(6\\))",
        "correct": false,
        "feedback": "Chose (\\(−1\\), \\(6\\)). Swapped the amounts, going \\(6\\) left and \\(8\\) up: \\(5 − 6 = −1\\) and \\(−2 + 8 = 6\\). The move is \\(8\\) left and \\(6\\) up.",
        "misconceptionId": "G6-SWAP:d8-B"
      },
      {
        "text": "(\\(−3\\), \\(4\\))",
        "correct": true,
        "feedback": "Correct. Left \\(8\\) gives \\(5 − 8 = −3\\), and up \\(6\\) gives \\(−2 + 6 = 4\\), so P′ is (\\(−3\\), \\(4\\))."
      },
      {
        "text": "(\\(−3\\), \\(−8\\))",
        "correct": false,
        "feedback": "Chose (\\(−3\\), \\(−8\\)). Took the \\(6\\) squares down instead of up: \\(−2 − 6 = −8\\). Up makes \\(y\\) larger: \\(−2 + 6 = 4\\).",
        "misconceptionId": "G6-TRANSLATE:d8-D"
      }
    ],
    "backward": "6Gp2, predicting where a polygon will be after one reflection, one translation or a \\(90\\)° rotation about a vertex, from earlier years, extended here to coordinates; crossing zero from Chapter 2.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-TRANSLATE:d8-A",
        "description": "Chose (\\(−3\\), \\(−2\\))",
        "rootCause": "Translation Moved the Wrong Coordinate or Way — Moved P \\(8\\) squares left, \\(5 − 8 = −3\\), and then left \\(y\\) at \\(−2\\).",
        "remediation": "The \\(6\\) squares up change \\(y\\) as well: \\(−2 + 6 = 4\\)."
      },
      {
        "misconceptionId": "G6-SWAP:d8-B",
        "description": "Chose (\\(−1\\), \\(6\\))",
        "rootCause": "Values Swapped (Order Confused) — Swapped the amounts, going \\(6\\) left and \\(8\\) up: \\(5 − 6 = −1\\) and \\(−2 + 8 = 6\\).",
        "remediation": "The move is \\(8\\) left and \\(6\\) up."
      },
      {
        "misconceptionId": "G6-TRANSLATE:d8-D",
        "description": "Chose (\\(−3\\), \\(−8\\))",
        "rootCause": "Translation Moved the Wrong Coordinate or Way — Took the \\(6\\) squares down instead of up: \\(−2 − 6 = −8\\).",
        "remediation": "Up makes \\(y\\) larger: \\(−2 + 6 = 4\\)."
      }
    ]
  },
  {
    "itemId": "d9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Symmetry and congruence",
    "tier": "C",
    "question": "A mirror line of square ABCD halves AB and CD. Which corner is A's image?",
    "options": [
      {
        "text": "corner A",
        "correct": false,
        "feedback": "Chose corner A. Took the mirror line to be the diagonal AC, which passes through A and leaves it in place; this mirror line passes through the middle of AB, not through A.",
        "misconceptionId": "G6-LINESYM:d9-A"
      },
      {
        "text": "corner B",
        "correct": true,
        "feedback": "Correct. The mirror line crosses AB at its midpoint at right angles, so folding along it puts A on B, and D on C."
      },
      {
        "text": "corner C",
        "correct": false,
        "feedback": "Chose corner C. Sent A to the opposite corner, as a half turn about the centre of the square does; a fold along this line keeps A on side AB, so A lands on B.",
        "misconceptionId": "G6-LINESYM:d9-C"
      },
      {
        "text": "corner D",
        "correct": false,
        "feedback": "Chose corner D. Used the other midpoint mirror line, the one joining the midpoints of AD and BC, which sends A to D; this line joins the midpoints of AB and CD.",
        "misconceptionId": "G6-LINESYM:d9-D"
      }
    ],
    "backward": "New in this chapter; no Stage 6 source covers the mirror image of a corner in a mirror line of a shape.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-LINESYM:d9-A",
        "description": "Chose corner A",
        "rootCause": "Lines of Symmetry Miscounted (Folds That Match) — Took the mirror line to be the diagonal AC, which passes through A and leaves it in place; this mirror line passes through the middle of AB, not through A.",
        "remediation": "A line of symmetry is a fold that lays one half exactly on the other. Test every fold through the centre: a regular polygon with n sides has n lines; a rectangle has 2; a parallelogram has none."
      },
      {
        "misconceptionId": "G6-LINESYM:d9-C",
        "description": "Chose corner C",
        "rootCause": "Lines of Symmetry Miscounted (Folds That Match) — Sent A to the opposite corner, as a half turn about the centre of the square does; a fold along this line keeps A on side AB, so A lands on B.",
        "remediation": "A line of symmetry is a fold that lays one half exactly on the other. Test every fold through the centre: a regular polygon with n sides has n lines; a rectangle has 2; a parallelogram has none."
      },
      {
        "misconceptionId": "G6-LINESYM:d9-D",
        "description": "Chose corner D",
        "rootCause": "Lines of Symmetry Miscounted (Folds That Match) — Used the other midpoint mirror line, the one joining the midpoints of AD and BC, which sends A to D; this line joins the midpoints of AB and CD.",
        "remediation": "A line of symmetry is a fold that lays one half exactly on the other. Test every fold through the centre: a regular polygon with n sides has n lines; a rectangle has 2; a parallelogram has none."
      }
    ]
  },
  {
    "itemId": "d10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Rotation and enlargement",
    "tier": "T",
    "question": "Find N′ when rectangle OLMN, L(\\(5\\), \\(0\\)), M(\\(5\\), \\(2\\)), N(\\(0\\), \\(2\\)), is rotated \\(90\\)° anticlockwise about the origin.",
    "options": [
      {
        "text": "(\\(−2\\), \\(0\\))",
        "correct": true,
        "feedback": "Correct. N is \\(2\\) units up from O, on the \\(y\\)-axis; a quarter turn anticlockwise takes up to left, so N′ is \\(2\\) units left of O, on the \\(x\\)-axis: (\\(−2\\), \\(0\\))."
      },
      {
        "text": "(\\(0\\), \\(−2\\))",
        "correct": false,
        "feedback": "Chose (\\(0\\), \\(−2\\)). Changed only the sign of \\(y\\), which reflects N in the \\(x\\)-axis and keeps it on the \\(y\\)-axis; a quarter turn moves N off the \\(y\\)-axis onto the \\(x\\)-axis, at (\\(−2\\), \\(0\\)).",
        "misconceptionId": "G6-REFLECT:d10-B"
      },
      {
        "text": "(\\(2\\), \\(0\\))",
        "correct": false,
        "feedback": "Chose (\\(2\\), \\(0\\)). Swapped the coordinates of N and changed no sign, which here sends N the clockwise way, from up to right; anticlockwise takes up to left, so N′ is (\\(−2\\), \\(0\\)).",
        "misconceptionId": "G6-ROTATE:d10-C"
      },
      {
        "text": "(\\(0\\), \\(2\\))",
        "correct": false,
        "feedback": "Chose (\\(0\\), \\(2\\)). Left N where it was, as if a point on an axis stayed fixed like a point on a mirror line; a rotation about O keeps only O fixed, so N turns a quarter turn to (\\(−2\\), \\(0\\)).",
        "misconceptionId": "G6-LINESYM:d10-D"
      }
    ],
    "backward": "Chapter 9 of this grade, a quarter turn is \\(90\\)° and anticlockwise is against a clock's hands; rotation on coordinates is new in this chapter.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-REFLECT:d10-B",
        "description": "Chose (\\(0\\), \\(−2\\))",
        "rootCause": "Reflection Rule Misapplied (Mirror Axis and Image Distance) — Changed only the sign of \\(y\\), which reflects N in the \\(x\\)-axis and keeps it on the \\(y\\)-axis; a quarter turn moves N off the \\(y\\)-axis onto the \\(x\\)-axis, at (\\(−2\\), \\(0\\)).",
        "remediation": "In the x-axis keep x and change the sign of y; in the y-axis change the sign of x and keep y. The image is as far beyond the mirror as the point is in front of it."
      },
      {
        "misconceptionId": "G6-ROTATE:d10-C",
        "description": "Chose (\\(2\\), \\(0\\))",
        "rootCause": "Rotation Turned the Wrong Way or About the Wrong Centre — Swapped the coordinates of N and changed no sign, which here sends N the clockwise way, from up to right; anticlockwise takes up to left, so N′ is (\\(−2\\), \\(0\\)).",
        "remediation": "Clockwise follows a clock's hands. About the origin, a quarter turn clockwise sends (x, y) to (y, −x), anticlockwise to (−y, x), and a half turn to (−x, −y). About a vertex, turn the steps from that vertex."
      },
      {
        "misconceptionId": "G6-LINESYM:d10-D",
        "description": "Chose (\\(0\\), \\(2\\))",
        "rootCause": "Lines of Symmetry Miscounted (Folds That Match) — Left N where it was, as if a point on an axis stayed fixed like a point on a mirror line; a rotation about O keeps only O fixed, so N turns a quarter turn to (\\(−2\\), \\(0\\)).",
        "remediation": "A line of symmetry is a fold that lays one half exactly on the other. Test every fold through the centre: a regular polygon with n sides has n lines; a rectangle has 2; a parallelogram has none."
      }
    ]
  },
  {
    "itemId": "d11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Maps, plans and distance on a grid",
    "tier": "H",
    "question": "A road on a \\(1 : 50\\) \\(000\\) map is \\(14\\) cm. How many km is it?",
    "options": [
      {
        "text": "\\(12\\) km",
        "correct": false,
        "feedback": "Chose \\(12\\) km. Found that \\(2\\) cm represent \\(1\\) km, then took the \\(2\\) away once, \\(14 − 2 = 12\\), instead of finding how many lots of \\(2\\) cm make \\(14\\) cm.",
        "misconceptionId": "G6-MAPSCALE:d11-A"
      },
      {
        "text": "\\(28\\) km",
        "correct": false,
        "feedback": "Chose \\(28\\) km. Multiplied \\(14 × 2 = 28\\), using the \\(2\\) cm for each km the wrong way round, as if each centimetre were \\(2\\) km.",
        "misconceptionId": "G6-MAPSCALE:d11-B"
      },
      {
        "text": "\\(70\\) km",
        "correct": false,
        "feedback": "Chose \\(70\\) km. Found \\(14\\) lots of \\(500\\) m but changed the metres into km by dropping two zeros instead of three, which gives \\(70\\).",
        "misconceptionId": "G6-MAPSCALE:d11-C"
      },
      {
        "text": "\\(7\\) km",
        "correct": true,
        "feedback": "Correct. \\(1 : 50\\) \\(000\\) means \\(1\\) cm represents \\(500\\) m, so \\(2\\) cm represent \\(1\\) km. Then \\(14\\) cm represent \\(14 ÷ 2 = 7\\) km."
      }
    ],
    "backward": "Cm, m and km are from Chapter 1 of this grade; a scale is a ratio, from Chapter 6 of this grade.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-MAPSCALE:d11-A",
        "description": "Chose \\(12\\) km",
        "rootCause": "Map or Plan Scale Used the Wrong Way (Scale Ratio) — Found that \\(2\\) cm represent \\(1\\) km, then took the \\(2\\) away once, \\(14 − 2 = 12\\), instead of finding how many lots of \\(2\\) cm make \\(14\\) cm.",
        "remediation": "On a 1 : n scale, real length = map length × n and map length = real length ÷ n; both numbers are in the same unit, so change cm to m (÷ 100) or km (÷ 100 000) at the end."
      },
      {
        "misconceptionId": "G6-MAPSCALE:d11-B",
        "description": "Chose \\(28\\) km",
        "rootCause": "Map or Plan Scale Used the Wrong Way (Scale Ratio) — Multiplied \\(14 × 2 = 28\\), using the \\(2\\) cm for each km the wrong way round, as if each centimetre were \\(2\\) km.",
        "remediation": "On a 1 : n scale, real length = map length × n and map length = real length ÷ n; both numbers are in the same unit, so change cm to m (÷ 100) or km (÷ 100 000) at the end."
      },
      {
        "misconceptionId": "G6-MAPSCALE:d11-C",
        "description": "Chose \\(70\\) km",
        "rootCause": "Map or Plan Scale Used the Wrong Way (Scale Ratio) — Found \\(14\\) lots of \\(500\\) m but changed the metres into km by dropping two zeros instead of three, which gives \\(70\\).",
        "remediation": "On a 1 : n scale, real length = map length × n and map length = real length ÷ n; both numbers are in the same unit, so change cm to m (÷ 100) or km (÷ 100 000) at the end."
      }
    ]
  },
  {
    "itemId": "d12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "tier": "H",
    "question": "A(\\(−3\\), \\(2\\)) and B(\\(4\\), \\(2\\)) are reflected in the \\(y\\)-axis. True or false: A′B′ is \\(7\\) units.",
    "options": [
      {
        "text": "False: A′B′ = \\(1\\) unit, because \\(4 − 3 = 1\\)",
        "correct": false,
        "feedback": "Chose False: A′B′ = \\(1\\) unit, because \\(4 − 3 = 1\\). Subtracted the sizes of the two \\(x\\)-coordinates, but A′ and B′ lie on opposite sides of the \\(y\\)-axis, so the distance is \\(3 + 4 = 7\\) units and the claim is true.",
        "misconceptionId": "G6-REFLECT:d12-A"
      },
      {
        "text": "False: A′B′ = \\(14\\) units, twice the length AB",
        "correct": false,
        "feedback": "Chose False: A′B′ = \\(14\\) units, twice the length AB. Doubled AB as if A′B′ were the gap between a point and its own image; A′B′ joins two images, and a reflection keeps that length: \\(3 + 4 = 7\\) units.",
        "misconceptionId": "G6-REFLECT:d12-B"
      },
      {
        "text": "True: B′ is (\\(−4\\), \\(2\\)) and A′ is (\\(3\\), \\(2\\)), and \\(4 + 3 = 7\\)",
        "correct": true,
        "feedback": "Correct. Reflecting in the \\(y\\)-axis changes the sign of \\(x\\), so A′ is (\\(3\\), \\(2\\)) and B′ is (\\(−4\\), \\(2\\)); they share \\(y = 2\\), and across the \\(y\\)-axis \\(3 + 4 = 7\\) units. A reflection keeps lengths, so A′B′ = AB."
      },
      {
        "text": "True: A′ and B′ are both \\(2\\) units above the \\(x\\)-axis",
        "correct": false,
        "feedback": "Chose True: A′ and B′ are both \\(2\\) units above the \\(x\\)-axis. Checked only that the images are level, which shows A′B′ is horizontal but not how long it is; the claim is true because \\(3 + 4 = 7\\) units.",
        "misconceptionId": "G6-REFLECT:d12-D"
      }
    ],
    "backward": "6Gp2, predicting where a polygon will be after one reflection, one translation or a \\(90\\)° rotation about a vertex, from earlier years, extended here to coordinates; the distance across the axis uses the negative coordinates of Chapter 2.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-REFLECT:d12-A",
        "description": "Chose False: A′B′ = \\(1\\) unit, because \\(4 − 3 = 1\\)",
        "rootCause": "Reflection Rule Misapplied (Mirror Axis and Image Distance) — Subtracted the sizes of the two \\(x\\)-coordinates, but A′ and B′ lie on opposite sides of the \\(y\\)-axis, so the distance is \\(3 + 4 = 7\\) units and the claim is true.",
        "remediation": "In the x-axis keep x and change the sign of y; in the y-axis change the sign of x and keep y. The image is as far beyond the mirror as the point is in front of it."
      },
      {
        "misconceptionId": "G6-REFLECT:d12-B",
        "description": "Chose False: A′B′ = \\(14\\) units, twice the length AB",
        "rootCause": "Reflection Rule Misapplied (Mirror Axis and Image Distance) — Doubled AB as if A′B′ were the gap between a point and its own image; A′B′ joins two images, and a reflection keeps that length: \\(3 + 4 = 7\\) units.",
        "remediation": "In the x-axis keep x and change the sign of y; in the y-axis change the sign of x and keep y. The image is as far beyond the mirror as the point is in front of it."
      },
      {
        "misconceptionId": "G6-REFLECT:d12-D",
        "description": "Chose True: A′ and B′ are both \\(2\\) units above the \\(x\\)-axis",
        "rootCause": "Reflection Rule Misapplied (Mirror Axis and Image Distance) — Checked only that the images are level, which shows A′B′ is horizontal but not how long it is; the claim is true because \\(3 + 4 = 7\\) units.",
        "remediation": "In the x-axis keep x and change the sign of y; in the y-axis change the sign of x and keep y. The image is as far beyond the mirror as the point is in front of it."
      }
    ]
  },
  {
    "itemId": "d13",
    "order": 13,
    "cluster": "C1",
    "clusterName": "Triangles, quadrilaterals, circles and regular polygons",
    "tier": "T",
    "question": "Circle Q's radius equals circle P's diameter, \\(10\\) cm. What is circle Q's diameter?",
    "options": [
      {
        "text": "\\(10\\) cm",
        "correct": false,
        "feedback": "Chose \\(10\\) cm. Gave the \\(10\\) cm as circle Q's diameter, but \\(10\\) cm is circle P's diameter and circle Q's radius. Circle Q's diameter is \\(2 × 10 = 20\\) cm.",
        "misconceptionId": "G6-CIRCLE:d13-A"
      },
      {
        "text": "\\(5\\) cm",
        "correct": false,
        "feedback": "Chose \\(5\\) cm. Halved the \\(10\\) cm, \\(10 ÷ 2 = 5\\), as if finding a radius from a diameter, but \\(10\\) cm is already circle Q's radius. Doubling it gives \\(20\\) cm.",
        "misconceptionId": "G6-CIRCLE:d13-B"
      },
      {
        "text": "\\(20\\) cm",
        "correct": true,
        "feedback": "Correct. Circle Q's radius is \\(10\\) cm, the same as circle P's diameter, so circle Q's diameter is \\(2 × 10 = 20\\) cm."
      },
      {
        "text": "\\(40\\) cm",
        "correct": false,
        "feedback": "Chose \\(40\\) cm. Doubled twice, \\(2 × 10 = 20\\) and \\(2 × 20 = 40\\), turning circle P's diameter into circle Q's diameter and then doubling again. One doubling is enough: \\(20\\) cm.",
        "misconceptionId": "G6-CIRCLE:d13-D"
      }
    ],
    "backward": "New in this chapter; no Stage 6 source covers the radius and diameter of a circle.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-CIRCLE:d13-A",
        "description": "Chose \\(10\\) cm",
        "rootCause": "Circle Parts Confused (Radius, Diameter, Chord) — Gave the \\(10\\) cm as circle Q's diameter, but \\(10\\) cm is circle P's diameter and circle Q's radius.",
        "remediation": "Circle Q's diameter is \\(2 × 10 = 20\\) cm."
      },
      {
        "misconceptionId": "G6-CIRCLE:d13-B",
        "description": "Chose \\(5\\) cm",
        "rootCause": "Circle Parts Confused (Radius, Diameter, Chord) — Halved the \\(10\\) cm, \\(10 ÷ 2 = 5\\), as if finding a radius from a diameter, but \\(10\\) cm is already circle Q's radius.",
        "remediation": "Doubling it gives \\(20\\) cm."
      },
      {
        "misconceptionId": "G6-CIRCLE:d13-D",
        "description": "Chose \\(40\\) cm",
        "rootCause": "Circle Parts Confused (Radius, Diameter, Chord) — Doubled twice, \\(2 × 10 = 20\\) and \\(2 × 20 = 40\\), turning circle P's diameter into circle Q's diameter and then doubling again.",
        "remediation": "One doubling is enough: \\(20\\) cm."
      }
    ]
  },
  {
    "itemId": "d14",
    "order": 14,
    "cluster": "C4",
    "clusterName": "Translation and reflection",
    "tier": "T",
    "question": "L(\\(−7\\), \\(0\\)) is reflected in the \\(x\\)-axis. Which point is L′?",
    "options": [
      {
        "text": "(\\(−7\\), \\(0\\))",
        "correct": true,
        "feedback": "Correct. The \\(x\\)-axis keeps \\(x\\) and changes the sign of \\(y\\), but \\(y\\) is \\(0\\), so nothing changes: L lies on the mirror line and L′ is (\\(−7\\), \\(0\\))."
      },
      {
        "text": "(\\(0\\), \\(−7\\))",
        "correct": false,
        "feedback": "Chose (\\(0\\), \\(−7\\)). Swapped the coordinates of L, moving it onto the \\(y\\)-axis. A reflection in the \\(x\\)-axis keeps \\(x = −7\\).",
        "misconceptionId": "G6-REFLECT:d14-B"
      },
      {
        "text": "(\\(7\\), \\(0\\))",
        "correct": false,
        "feedback": "Chose (\\(7\\), \\(0\\)). Changed the sign of \\(x\\), treating the \\(x\\)-axis as if it were the \\(y\\)-axis: \\(−7\\) becomes \\(7\\). The \\(x\\)-axis mirror changes only \\(y\\), and \\(y\\) is \\(0\\).",
        "misconceptionId": "G6-REFLECT:d14-C"
      },
      {
        "text": "(\\(0\\), \\(7\\))",
        "correct": false,
        "feedback": "Chose (\\(0\\), \\(7\\)). Turned L a quarter turn clockwise about O, which carries it up onto the \\(y\\)-axis. A reflection does not turn a point; it only changes the sign of \\(y\\).",
        "misconceptionId": "G6-REFLECT:d14-D"
      }
    ],
    "backward": "New in this chapter; no Stage 6 source covers a reflection in an axis written with signs; coordinates from Chapter 8 of this grade.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-REFLECT:d14-B",
        "description": "Chose (\\(0\\), \\(−7\\))",
        "rootCause": "Reflection Rule Misapplied (Mirror Axis and Image Distance) — Swapped the coordinates of L, moving it onto the \\(y\\)-axis.",
        "remediation": "A reflection in the \\(x\\)-axis keeps \\(x = −7\\)."
      },
      {
        "misconceptionId": "G6-REFLECT:d14-C",
        "description": "Chose (\\(7\\), \\(0\\))",
        "rootCause": "Reflection Rule Misapplied (Mirror Axis and Image Distance) — Changed the sign of \\(x\\), treating the \\(x\\)-axis as if it were the \\(y\\)-axis: \\(−7\\) becomes \\(7\\).",
        "remediation": "The \\(x\\)-axis mirror changes only \\(y\\), and \\(y\\) is \\(0\\)."
      },
      {
        "misconceptionId": "G6-REFLECT:d14-D",
        "description": "Chose (\\(0\\), \\(7\\))",
        "rootCause": "Reflection Rule Misapplied (Mirror Axis and Image Distance) — Turned L a quarter turn clockwise about O, which carries it up onto the \\(y\\)-axis.",
        "remediation": "A reflection does not turn a point; it only changes the sign of \\(y\\)."
      }
    ]
  },
  {
    "itemId": "d15",
    "order": 15,
    "cluster": "C2",
    "clusterName": "Symmetry and congruence",
    "tier": "C",
    "question": "How many lines of symmetry of a regular heptagon pass through a corner?",
    "options": [
      {
        "text": "\\(1\\)",
        "correct": false,
        "feedback": "Chose \\(1\\). Counted only the upright line through the top corner and stopped; every corner of a regular heptagon has a line of its own.",
        "misconceptionId": "G6-LINESYM:d15-A"
      },
      {
        "text": "\\(3\\)",
        "correct": false,
        "feedback": "Chose \\(3\\). Used the pattern of a regular hexagon, whose \\(6\\) lines split \\(6 ÷ 2 = 3\\) through corners and \\(3\\) through side midpoints; with \\(7\\) sides that split cannot happen.",
        "misconceptionId": "G6-POLYNAME:d15-B"
      },
      {
        "text": "\\(4\\)",
        "correct": false,
        "feedback": "Chose \\(4\\). Rounded half of the \\(7\\) lines up to \\(4\\), as if about half pass through corners; each of the \\(7\\) lines runs from a corner to the midpoint of the opposite side.",
        "misconceptionId": "G6-POLYNAME:d15-C"
      },
      {
        "text": "\\(7\\)",
        "correct": true,
        "feedback": "Correct. A regular heptagon has \\(7\\) lines of symmetry, and with an odd number of sides each one runs from a corner to the midpoint of the opposite side, so all \\(7\\) pass through a corner."
      }
    ],
    "backward": "New in this chapter; no Stage 6 source covers the lines of symmetry of a regular polygon.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-LINESYM:d15-A",
        "description": "Chose \\(1\\)",
        "rootCause": "Lines of Symmetry Miscounted (Folds That Match) — Counted only the upright line through the top corner and stopped; every corner of a regular heptagon has a line of its own.",
        "remediation": "A line of symmetry is a fold that lays one half exactly on the other. Test every fold through the centre: a regular polygon with n sides has n lines; a rectangle has 2; a parallelogram has none."
      },
      {
        "misconceptionId": "G6-POLYNAME:d15-B",
        "description": "Chose \\(3\\)",
        "rootCause": "Polygon Named by the Wrong Number of Sides — Used the pattern of a regular hexagon, whose \\(6\\) lines split \\(6 ÷ 2 = 3\\) through corners and \\(3\\) through side midpoints; with \\(7\\) sides that split cannot happen.",
        "remediation": "Tri 3, quad 4, penta 5, hexa 6, hepta 7, octa 8, nona 9, deca 10. A polygon is closed and every side is straight; regular means equal sides AND equal angles."
      },
      {
        "misconceptionId": "G6-POLYNAME:d15-C",
        "description": "Chose \\(4\\)",
        "rootCause": "Polygon Named by the Wrong Number of Sides — Rounded half of the \\(7\\) lines up to \\(4\\), as if about half pass through corners; each of the \\(7\\) lines runs from a corner to the midpoint of the opposite side.",
        "remediation": "Tri 3, quad 4, penta 5, hexa 6, hepta 7, octa 8, nona 9, deca 10. A polygon is closed and every side is straight; regular means equal sides AND equal angles."
      }
    ]
  },
  {
    "itemId": "d16",
    "order": 16,
    "cluster": "C5",
    "clusterName": "Rotation and enlargement",
    "tier": "S",
    "question": "Find P′Q′ when square PQXY, of side \\(8\\) units, is enlarged by scale factor \\(4\\).",
    "options": [
      {
        "text": "\\(12\\) units",
        "correct": false,
        "feedback": "Chose \\(12\\) units. Added the scale factor to the side, \\(8 + 4 = 12\\); an enlargement multiplies each length, \\(8 × 4 = 32\\).",
        "misconceptionId": "G6-ENLARGE:d16-A"
      },
      {
        "text": "\\(32\\) units",
        "correct": true,
        "feedback": "Correct. Every length is multiplied by \\(4\\): \\(8 × 4 = 32\\), so P′Q′ = \\(32\\) units."
      },
      {
        "text": "\\(2\\) units",
        "correct": false,
        "feedback": "Chose \\(2\\) units. Divided by the scale factor, \\(8 ÷ 4 = 2\\), reading it the wrong way round; scale factor \\(4\\) makes the image bigger, \\(8 × 4 = 32\\) units.",
        "misconceptionId": "G6-ENLARGE:d16-C"
      },
      {
        "text": "\\(8\\) units",
        "correct": false,
        "feedback": "Chose \\(8\\) units. Kept the side the same, taking the image as congruent to PQXY; scale factor \\(4\\) makes P′Q′ four times as long, \\(32\\) units.",
        "misconceptionId": "G6-ENLARGE:d16-D"
      }
    ],
    "backward": "New in this chapter; no Stage 6 source covers enlargement.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-ENLARGE:d16-A",
        "description": "Chose \\(12\\) units",
        "rootCause": "Enlargement Done Wrongly (Every Length Multiplied, Angles Kept) — Added the scale factor to the side, \\(8 + 4 = 12\\); an enlargement multiplies each length, \\(8 × 4 = 32\\).",
        "remediation": "An enlargement by scale factor k multiplies every length (and every coordinate, from the origin) by k and keeps every angle: the image is similar, not congruent."
      },
      {
        "misconceptionId": "G6-ENLARGE:d16-C",
        "description": "Chose \\(2\\) units",
        "rootCause": "Enlargement Done Wrongly (Every Length Multiplied, Angles Kept) — Divided by the scale factor, \\(8 ÷ 4 = 2\\), reading it the wrong way round; scale factor \\(4\\) makes the image bigger, \\(8 × 4 = 32\\) units.",
        "remediation": "An enlargement by scale factor k multiplies every length (and every coordinate, from the origin) by k and keeps every angle: the image is similar, not congruent."
      },
      {
        "misconceptionId": "G6-ENLARGE:d16-D",
        "description": "Chose \\(8\\) units",
        "rootCause": "Enlargement Done Wrongly (Every Length Multiplied, Angles Kept) — Kept the side the same, taking the image as congruent to PQXY; scale factor \\(4\\) makes P′Q′ four times as long, \\(32\\) units.",
        "remediation": "An enlargement by scale factor k multiplies every length (and every coordinate, from the origin) by k and keeps every angle: the image is similar, not congruent."
      }
    ]
  },
  {
    "itemId": "d17",
    "order": 17,
    "cluster": "C3",
    "clusterName": "Maps, plans and distance on a grid",
    "tier": "H",
    "question": "Plan scale \\(1\\) to \\(200\\); real path \\(18\\) m. Which line contains the first mistake? Line \\(1\\): \\(1\\) to \\(200\\) means \\(1\\) cm represents \\(200\\) cm. Line \\(2\\): \\(200\\) cm is \\(2\\) m, so \\(1\\) cm represents \\(2\\) m. Line \\(3\\): So the plan length is \\(18 × 2 = 36\\) cm. Line \\(4\\): The path is \\(36\\) cm long on the plan.",
    "options": [
      {
        "text": "Line \\(3\\) \\((18 × 2)\\)",
        "correct": true,
        "feedback": "Correct. A real length becomes a plan length by dividing by the scale, not multiplying: \\(18 ÷ 2 = 9\\) cm. Line \\(3\\) multiplied, reading the scale the wrong way round."
      },
      {
        "text": "Line \\(2\\) (\\(200\\) cm is \\(2\\) m)",
        "correct": false,
        "feedback": "Chose Line \\(2\\) (\\(200\\) cm is \\(2\\) m). Rejected the change of unit, yet \\(200 ÷ 100 = 2\\), so \\(200\\) cm is \\(2\\) m and Line \\(2\\) holds.",
        "misconceptionId": "G6-OTHER:d17-B"
      },
      {
        "text": "Line \\(1\\) (\\(1\\) cm represents \\(200\\) cm)",
        "correct": false,
        "feedback": "Chose Line \\(1\\) (\\(1\\) cm represents \\(200\\) cm). Doubted that both numbers of \\(1\\) to \\(200\\) are in one unit, but a scale written with to compares like with like, so Line \\(1\\) is right.",
        "misconceptionId": "G6-MAPSCALE:d17-C"
      },
      {
        "text": "Line \\(4\\) (\\(36\\) cm on the plan)",
        "correct": false,
        "feedback": "Chose Line \\(4\\) (\\(36\\) cm on the plan). Blamed the final sentence, which only repeats the \\(36\\) cm from Line \\(3\\); the wrong method came one line earlier.",
        "misconceptionId": "G6-INCOMPLETE:d17-D"
      }
    ],
    "backward": "A scale is a ratio, from Chapter 6 of this grade; cm and m are from Chapter 1 of this grade.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-OTHER:d17-B",
        "description": "Chose Line \\(2\\) (\\(200\\) cm is \\(2\\) m)",
        "rootCause": "Not Yet Grouped (Grade 6) — Rejected the change of unit, yet \\(200 ÷ 100 = 2\\), so \\(200\\) cm is \\(2\\) m and Line \\(2\\) holds.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G6-MAPSCALE:d17-C",
        "description": "Chose Line \\(1\\) (\\(1\\) cm represents \\(200\\) cm)",
        "rootCause": "Map or Plan Scale Used the Wrong Way (Scale Ratio) — Doubted that both numbers of \\(1\\) to \\(200\\) are in one unit, but a scale written with to compares like with like, so Line \\(1\\) is right.",
        "remediation": "On a 1 : n scale, real length = map length × n and map length = real length ÷ n; both numbers are in the same unit, so change cm to m (÷ 100) or km (÷ 100 000) at the end."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:d17-D",
        "description": "Chose Line \\(4\\) (\\(36\\) cm on the plan)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Blamed the final sentence, which only repeats the \\(36\\) cm from Line \\(3\\); the wrong method came one line earlier.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "d18",
    "order": 18,
    "cluster": "C4",
    "clusterName": "Translation and reflection",
    "tier": "H",
    "question": "P(\\(−5\\), b), with b positive, is reflected in the \\(x\\)-axis. PP′ = \\(4\\) units; find P.",
    "options": [
      {
        "text": "P(\\(−5\\), \\(4\\))",
        "correct": false,
        "feedback": "Chose P(\\(−5\\), \\(4\\)). Took PP′ as the height of P above the mirror line and put \\(4\\) as b, but P′ is as far below the \\(x\\)-axis as P is above it, so b is half of \\(4\\): \\(4 ÷ 2 = 2\\).",
        "misconceptionId": "G6-LINESYM:d18-A"
      },
      {
        "text": "P(\\(−5\\), \\(−2\\))",
        "correct": false,
        "feedback": "Chose P(\\(−5\\), \\(−2\\)). Found \\(b = 2\\) and gave the point below the axis, but (\\(−5\\), \\(−2\\)) is P′; b is positive, so P is above the \\(x\\)-axis at (\\(−5\\), \\(2\\)).",
        "misconceptionId": "G6-REFLECT:d18-B"
      },
      {
        "text": "P(\\(−5\\), \\(2\\))",
        "correct": true,
        "feedback": "Correct. Reflecting in the \\(x\\)-axis keeps \\(x = −5\\) and changes the sign of \\(y\\), so P is b units above the axis and P′ is b units below it; PP′ is two equal parts, so \\(b = 4 ÷ 2 = 2\\) and P is (\\(−5\\), \\(2\\)). Check: P′ is (\\(−5\\), \\(−2\\)), and \\(2 + 2 = 4\\) units."
      },
      {
        "text": "P(\\(−5\\), \\(8\\))",
        "correct": false,
        "feedback": "Chose P(\\(−5\\), \\(8\\)). Doubled \\(4\\) instead of halving it, \\(4 × 2 = 8\\), as if P were \\(4\\) units from the axis on each side of it; P and P′ are each half of PP′ from the axis: \\(4 ÷ 2 = 2\\).",
        "misconceptionId": "G6-OPSWAP:d18-D"
      }
    ],
    "backward": "Chapter 2 of this grade, a negative coordinate; a reflection in an axis is new in this chapter.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-LINESYM:d18-A",
        "description": "Chose P(\\(−5\\), \\(4\\))",
        "rootCause": "Lines of Symmetry Miscounted (Folds That Match) — Took PP′ as the height of P above the mirror line and put \\(4\\) as b, but P′ is as far below the \\(x\\)-axis as P is above it, so b is half of \\(4\\): \\(4 ÷ 2 = 2\\).",
        "remediation": "A line of symmetry is a fold that lays one half exactly on the other. Test every fold through the centre: a regular polygon with n sides has n lines; a rectangle has 2; a parallelogram has none."
      },
      {
        "misconceptionId": "G6-REFLECT:d18-B",
        "description": "Chose P(\\(−5\\), \\(−2\\))",
        "rootCause": "Reflection Rule Misapplied (Mirror Axis and Image Distance) — Found \\(b = 2\\) and gave the point below the axis, but (\\(−5\\), \\(−2\\)) is P′; b is positive, so P is above the \\(x\\)-axis at (\\(−5\\), \\(2\\)).",
        "remediation": "In the x-axis keep x and change the sign of y; in the y-axis change the sign of x and keep y. The image is as far beyond the mirror as the point is in front of it."
      },
      {
        "misconceptionId": "G6-OPSWAP:d18-D",
        "description": "Chose P(\\(−5\\), \\(8\\))",
        "rootCause": "Wrong Operation Substituted — Doubled \\(4\\) instead of halving it, \\(4 × 2 = 8\\), as if P were \\(4\\) units from the axis on each side of it; P and P′ are each half of PP′ from the axis: \\(4 ÷ 2 = 2\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "d19",
    "order": 19,
    "cluster": "C2",
    "clusterName": "Symmetry and congruence",
    "tier": "H",
    "question": "Which straight cut splits a \\(6\\) cm by \\(4\\) cm rectangle into two congruent pieces?",
    "options": [
      {
        "text": "a cut joining the midpoints of two neighbouring sides",
        "correct": false,
        "feedback": "Chose a cut joining the midpoints of two neighbouring sides. Joined two midpoints as if any such cut halves the rectangle; it cuts off a small corner triangle and leaves a pentagon, so the pieces differ.",
        "misconceptionId": "G6-CONGRUENT:d19-A"
      },
      {
        "text": "a cut parallel to the \\(4\\) cm sides, \\(2\\) cm from one end",
        "correct": false,
        "feedback": "Chose a cut parallel to the \\(4\\) cm sides, \\(2\\) cm from one end. Matched the \\(4\\) cm side that both pieces share and stopped; the pieces are \\(2\\) cm by \\(4\\) cm and \\(4\\) cm by \\(4\\) cm, since \\(6 − 2 = 4\\), so they differ in size.",
        "misconceptionId": "G6-CONGRUENT:d19-B"
      },
      {
        "text": "a cut from a corner to the midpoint of the opposite \\(6\\) cm side",
        "correct": false,
        "feedback": "Chose a cut from a corner to the midpoint of the opposite \\(6\\) cm side. Cut through the middle of a side, which halves that side but not the rectangle; the pieces are a triangle and a quadrilateral, and shapes with different numbers of sides cannot be congruent.",
        "misconceptionId": "G6-CONGRUENT:d19-C"
      },
      {
        "text": "a cut along a diagonal",
        "correct": true,
        "feedback": "Correct. A diagonal cuts the rectangle into two triangles, each with a \\(6\\) cm side and a \\(4\\) cm side meeting at a right angle; a half turn about the centre puts one exactly on the other, so they are congruent, though the diagonal is not a mirror line."
      }
    ],
    "backward": "New in this chapter; no Stage 6 source covers congruent shapes.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-CONGRUENT:d19-A",
        "description": "Chose a cut joining the midpoints of two neighbouring sides",
        "rootCause": "Congruent and Similar Shapes Confused (Same Size or Only Same Shape) — Joined two midpoints as if any such cut halves the rectangle; it cuts off a small corner triangle and leaves a pentagon, so the pieces differ.",
        "remediation": "Congruent shapes match side for side and angle for angle, whatever their position. Similar shapes have the same angles but may differ in size. Match vertices in the order the names are written."
      },
      {
        "misconceptionId": "G6-CONGRUENT:d19-B",
        "description": "Chose a cut parallel to the \\(4\\) cm sides, \\(2\\) cm from one end",
        "rootCause": "Congruent and Similar Shapes Confused (Same Size or Only Same Shape) — Matched the \\(4\\) cm side that both pieces share and stopped; the pieces are \\(2\\) cm by \\(4\\) cm and \\(4\\) cm by \\(4\\) cm, since \\(6 − 2 = 4\\), so they differ in size.",
        "remediation": "Congruent shapes match side for side and angle for angle, whatever their position. Similar shapes have the same angles but may differ in size. Match vertices in the order the names are written."
      },
      {
        "misconceptionId": "G6-CONGRUENT:d19-C",
        "description": "Chose a cut from a corner to the midpoint of the opposite \\(6\\) cm side",
        "rootCause": "Congruent and Similar Shapes Confused (Same Size or Only Same Shape) — Cut through the middle of a side, which halves that side but not the rectangle; the pieces are a triangle and a quadrilateral, and shapes with different numbers of sides cannot be congruent.",
        "remediation": "Congruent shapes match side for side and angle for angle, whatever their position. Similar shapes have the same angles but may differ in size. Match vertices in the order the names are written."
      }
    ]
  },
  {
    "itemId": "d20",
    "order": 20,
    "cluster": "C5",
    "clusterName": "Rotation and enlargement",
    "tier": "H",
    "question": "In the figure, rectangle ABCD is rotated \\(90\\)° clockwise about A. Find the point C′.<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 348 320\" width=\"348\" height=\"320\" role=\"img\" aria-label=\"A coordinate grid with x from −6 to 4 and y from −4 to 5; point A at (−4, 1); point B at (−1, 1); point C at (−1, 3); point D at (−4, 3); segment AB is drawn; segment BC is drawn; segment CD is drawn; segment DA is drawn.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with x from −6 to 4 and y from −4 to 5; point A at (−4, 1); point B at (−1, 1); point C at (−1, 3); point D at (−4, 3); segment AB is drawn; segment BC is drawn; segment CD is drawn; segment DA is drawn.</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"34\" x2=\"118\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"34\" x2=\"146\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"34\" x2=\"174\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"34\" x2=\"202\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"230\" y1=\"34\" x2=\"230\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"258\" y1=\"34\" x2=\"258\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"286\" y1=\"34\" x2=\"286\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"314\" y1=\"34\" x2=\"314\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"286\" x2=\"314\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"258\" x2=\"314\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"230\" x2=\"314\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"202\" x2=\"314\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"174\" x2=\"314\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"146\" x2=\"314\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"314\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"314\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"314\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"314\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"174\" x2=\"326\" y2=\"174\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"332,174 323,169 323,179\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"202\" y1=\"296\" x2=\"202\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"202,16 197,25 207,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"330\" y=\"194\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">x</text>\n<text class=\"axis-name\" x=\"212\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">y</text>\n<text class=\"xt\" x=\"34\" y=\"189\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−6</text>\n<text class=\"xt\" x=\"62\" y=\"189\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−5</text>\n<text class=\"xt\" x=\"90\" y=\"189\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−4</text>\n<text class=\"xt\" x=\"118\" y=\"189\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−3</text>\n<text class=\"xt\" x=\"146\" y=\"189\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"xt\" x=\"174\" y=\"189\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"xt\" x=\"230\" y=\"189\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"258\" y=\"189\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"286\" y=\"189\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"xt\" x=\"314\" y=\"189\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"197\" y=\"290\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−4</text>\n<text class=\"yt\" x=\"197\" y=\"262\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−3</text>\n<text class=\"yt\" x=\"197\" y=\"234\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"yt\" x=\"197\" y=\"206\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"yt\" x=\"197\" y=\"150\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"yt\" x=\"197\" y=\"122\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"197\" y=\"94\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"yt\" x=\"197\" y=\"66\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"197\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"origin\" x=\"197\" y=\"189\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<line class=\"segment\" x1=\"90\" y1=\"146\" x2=\"174\" y2=\"146\" stroke=\"#1f2937\" stroke-width=\"2.5\"/>\n<line class=\"segment\" x1=\"174\" y1=\"146\" x2=\"174\" y2=\"90\" stroke=\"#1f2937\" stroke-width=\"2.5\"/>\n<line class=\"segment\" x1=\"174\" y1=\"90\" x2=\"90\" y2=\"90\" stroke=\"#1f2937\" stroke-width=\"2.5\"/>\n<line class=\"segment\" x1=\"90\" y1=\"90\" x2=\"90\" y2=\"146\" stroke=\"#1f2937\" stroke-width=\"2.5\"/>\n<circle class=\"pt\" id=\"pt-A\" cx=\"90\" cy=\"146\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"97\" y=\"138\" text-anchor=\"start\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">A</text>\n<circle class=\"pt\" id=\"pt-B\" cx=\"174\" cy=\"146\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"181\" y=\"138\" text-anchor=\"start\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">B</text>\n<circle class=\"pt\" id=\"pt-C\" cx=\"174\" cy=\"90\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"181\" y=\"82\" text-anchor=\"start\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">C</text>\n<circle class=\"pt\" id=\"pt-D\" cx=\"90\" cy=\"90\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"97\" y=\"82\" text-anchor=\"start\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">D</text>\n</svg></div>",
    "options": [
      {
        "text": "(\\(3\\), \\(1\\))",
        "correct": false,
        "feedback": "Chose (\\(3\\), \\(1\\)). Rotated C about the origin, which sends C(\\(−1\\), \\(3\\)) to (\\(3\\), \\(1\\)); the centre is A(\\(−4\\), \\(1\\)), and A stays fixed.",
        "misconceptionId": "G6-ROTATE:d20-A"
      },
      {
        "text": "(\\(−2\\), \\(−2\\))",
        "correct": true,
        "feedback": "Correct. From A to C is \\(3\\) units right and \\(2\\) units up; a quarter turn clockwise makes that \\(2\\) units right and \\(3\\) units down, so C′ is at \\(−4 + 2 = −2\\) and \\(1 − 3 = −2\\), which is (\\(−2\\), \\(−2\\))."
      },
      {
        "text": "(\\(−1\\), \\(−1\\))",
        "correct": false,
        "feedback": "Chose (\\(−1\\), \\(−1\\)). Flipped only the up step, so \\(3\\) right and \\(2\\) up became \\(3\\) right and \\(2\\) down, a reflection and not a turn; a quarter turn also swaps the two steps, giving (\\(−2\\), \\(−2\\)).",
        "misconceptionId": "G6-REFLECT:d20-C"
      },
      {
        "text": "(\\(−2\\), \\(4\\))",
        "correct": false,
        "feedback": "Chose (\\(−2\\), \\(4\\)). Swapped the two steps to \\(2\\) right and \\(3\\) up without turning their directions; clockwise sends up to right and right to down, giving \\(2\\) right and \\(3\\) down, (\\(−2\\), \\(−2\\)).",
        "misconceptionId": "G6-ROTATE:d20-D"
      }
    ],
    "backward": "6Gp2, predicting where a polygon will be after one reflection, one translation or a \\(90\\)° rotation about a vertex, from earlier years, extended here to coordinates.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-ROTATE:d20-A",
        "description": "Chose (\\(3\\), \\(1\\))",
        "rootCause": "Rotation Turned the Wrong Way or About the Wrong Centre — Rotated C about the origin, which sends C(\\(−1\\), \\(3\\)) to (\\(3\\), \\(1\\)); the centre is A(\\(−4\\), \\(1\\)), and A stays fixed.",
        "remediation": "Clockwise follows a clock's hands. About the origin, a quarter turn clockwise sends (x, y) to (y, −x), anticlockwise to (−y, x), and a half turn to (−x, −y). About a vertex, turn the steps from that vertex."
      },
      {
        "misconceptionId": "G6-REFLECT:d20-C",
        "description": "Chose (\\(−1\\), \\(−1\\))",
        "rootCause": "Reflection Rule Misapplied (Mirror Axis and Image Distance) — Flipped only the up step, so \\(3\\) right and \\(2\\) up became \\(3\\) right and \\(2\\) down, a reflection and not a turn; a quarter turn also swaps the two steps, giving (\\(−2\\), \\(−2\\)).",
        "remediation": "In the x-axis keep x and change the sign of y; in the y-axis change the sign of x and keep y. The image is as far beyond the mirror as the point is in front of it."
      },
      {
        "misconceptionId": "G6-ROTATE:d20-D",
        "description": "Chose (\\(−2\\), \\(4\\))",
        "rootCause": "Rotation Turned the Wrong Way or About the Wrong Centre — Swapped the two steps to \\(2\\) right and \\(3\\) up without turning their directions; clockwise sends up to right and right to down, giving \\(2\\) right and \\(3\\) down, (\\(−2\\), \\(−2\\)).",
        "remediation": "Clockwise follows a clock's hands. About the origin, a quarter turn clockwise sends (x, y) to (y, −x), anticlockwise to (−y, x), and a half turn to (−x, −y). About a vertex, turn the steps from that vertex."
      }
    ]
  }
];

const recheckItems = [
  {
    "itemId": "r1",
    "order": 1,
    "cluster": "C2",
    "clusterName": "Symmetry and congruence",
    "question": "A fan's \\(3\\) matching curved blades give it order \\(3\\). How many lines of symmetry?",
    "options": [
      {
        "text": "\\(3\\) lines of symmetry",
        "correct": false,
        "feedback": "Chose \\(3\\) lines of symmetry. Gave the order of rotational symmetry, \\(3\\), as the number of lines; each turn of \\(360\\)° ÷ \\(3 = 120\\)° fits, but a fold is not a turn, and every fold flips the curve of the blades.",
        "misconceptionId": "G6-ORDERROT:r1-A"
      },
      {
        "text": "\\(1\\) line of symmetry",
        "correct": false,
        "feedback": "Chose \\(1\\) line of symmetry. Tried one upright fold through the top blade, as for a letter, and took it to work; the fold turns that blade's curve the other way, so the halves do not match.",
        "misconceptionId": "G6-LINESYM:r1-B"
      },
      {
        "text": "\\(0\\) lines of symmetry",
        "correct": true,
        "feedback": "Correct. A fold along any line through the centre flips each blade's curve the other way, so no fold matches the halves: \\(0\\) lines, even though the order is \\(3\\)."
      },
      {
        "text": "\\(6\\) lines of symmetry",
        "correct": false,
        "feedback": "Chose \\(6\\) lines of symmetry. Counted a fold through each blade and one through each gap, \\(3 + 3 = 6\\), as for a pattern with straight blades; the curve spoils every one of those folds.",
        "misconceptionId": "G6-LINESYM:r1-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the lines of symmetry of a rangoli with curling petals.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-ORDERROT:r1-A",
        "description": "Chose \\(3\\) lines of symmetry",
        "rootCause": "Order of Rotational Symmetry Miscounted (Fits in a Full Turn) — Gave the order of rotational symmetry, \\(3\\), as the number of lines; each turn of \\(360\\)° ÷ \\(3 = 120\\)° fits, but a fold is not a turn, and every fold flips the curve of the blades.",
        "remediation": "The order counts how many times a shape fits onto itself in one full turn, including the full turn itself: order = 360° ÷ the smallest turn that fits. A shape that fits only after a full turn has order 1."
      },
      {
        "misconceptionId": "G6-LINESYM:r1-B",
        "description": "Chose \\(1\\) line of symmetry",
        "rootCause": "Lines of Symmetry Miscounted (Folds That Match) — Tried one upright fold through the top blade, as for a letter, and took it to work; the fold turns that blade's curve the other way, so the halves do not match.",
        "remediation": "A line of symmetry is a fold that lays one half exactly on the other. Test every fold through the centre: a regular polygon with n sides has n lines; a rectangle has 2; a parallelogram has none."
      },
      {
        "misconceptionId": "G6-LINESYM:r1-D",
        "description": "Chose \\(6\\) lines of symmetry",
        "rootCause": "Lines of Symmetry Miscounted (Folds That Match) — Counted a fold through each blade and one through each gap, \\(3 + 3 = 6\\), as for a pattern with straight blades; the curve spoils every one of those folds.",
        "remediation": "A line of symmetry is a fold that lays one half exactly on the other. Test every fold through the centre: a regular polygon with n sides has n lines; a rectangle has 2; a parallelogram has none."
      }
    ]
  },
  {
    "itemId": "r2",
    "order": 2,
    "cluster": "C5",
    "clusterName": "Rotation and enlargement",
    "question": "Which of L(\\(0\\), \\(5\\)), M(\\(5\\), \\(0\\)), N(\\(0\\), \\(−5\\)), Q(\\(−5\\), \\(0\\)), rotated \\(90\\)° clockwise about the origin, lands on (\\(−5\\), \\(0\\))?",
    "options": [
      {
        "text": "point L",
        "correct": false,
        "feedback": "Chose point L. Turned the points anticlockwise, against a clock's hands, which sends L(\\(0\\), \\(5\\)) to (\\(−5\\), \\(0\\)); clockwise takes up to right, so L lands on (\\(5\\), \\(0\\)).",
        "misconceptionId": "G6-ROTATE:r2-A"
      },
      {
        "text": "point M",
        "correct": false,
        "feedback": "Chose point M. Gave the points a half turn, \\(180\\)°, which sends M(\\(5\\), \\(0\\)) to (\\(−5\\), \\(0\\)); a \\(90\\)° turn stops a quarter of the way round, so M lands on (\\(0\\), \\(−5\\)).",
        "misconceptionId": "G6-ROTATE:r2-B"
      },
      {
        "text": "point Q",
        "correct": false,
        "feedback": "Chose point Q. Picked the point that is already at (\\(−5\\), \\(0\\)) before the turn, as if it stayed put; a rotation about O moves Q too, to (\\(0\\), \\(5\\)), and only N lands on (\\(−5\\), \\(0\\)).",
        "misconceptionId": "G6-ROTATE:r2-C"
      },
      {
        "text": "point N",
        "correct": true,
        "feedback": "Correct. A quarter turn clockwise takes down to left, so N(\\(0\\), \\(−5\\)), \\(5\\) units below O, lands \\(5\\) units left of O, on (\\(−5\\), \\(0\\)). L lands on (\\(5\\), \\(0\\)), M on (\\(0\\), \\(−5\\)) and Q on (\\(0\\), \\(5\\))."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for a point on an axis rotated \\(90\\)° about the origin.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-ROTATE:r2-A",
        "description": "Chose point L",
        "rootCause": "Rotation Turned the Wrong Way or About the Wrong Centre — Turned the points anticlockwise, against a clock's hands, which sends L(\\(0\\), \\(5\\)) to (\\(−5\\), \\(0\\)); clockwise takes up to right, so L lands on (\\(5\\), \\(0\\)).",
        "remediation": "Clockwise follows a clock's hands. About the origin, a quarter turn clockwise sends (x, y) to (y, −x), anticlockwise to (−y, x), and a half turn to (−x, −y). About a vertex, turn the steps from that vertex."
      },
      {
        "misconceptionId": "G6-ROTATE:r2-B",
        "description": "Chose point M",
        "rootCause": "Rotation Turned the Wrong Way or About the Wrong Centre — Gave the points a half turn, \\(180\\)°, which sends M(\\(5\\), \\(0\\)) to (\\(−5\\), \\(0\\)); a \\(90\\)° turn stops a quarter of the way round, so M lands on (\\(0\\), \\(−5\\)).",
        "remediation": "Clockwise follows a clock's hands. About the origin, a quarter turn clockwise sends (x, y) to (y, −x), anticlockwise to (−y, x), and a half turn to (−x, −y). About a vertex, turn the steps from that vertex."
      },
      {
        "misconceptionId": "G6-ROTATE:r2-C",
        "description": "Chose point Q",
        "rootCause": "Rotation Turned the Wrong Way or About the Wrong Centre — Picked the point that is already at (\\(−5\\), \\(0\\)) before the turn, as if it stayed put; a rotation about O moves Q too, to (\\(0\\), \\(5\\)), and only N lands on (\\(−5\\), \\(0\\)).",
        "remediation": "Clockwise follows a clock's hands. About the origin, a quarter turn clockwise sends (x, y) to (y, −x), anticlockwise to (−y, x), and a half turn to (−x, −y). About a vertex, turn the steps from that vertex."
      }
    ]
  },
  {
    "itemId": "r3",
    "order": 3,
    "cluster": "C1",
    "clusterName": "Triangles, quadrilaterals, circles and regular polygons",
    "question": "A round cake fits exactly in a \\(16\\) cm square box. What is its radius?",
    "options": [
      {
        "text": "\\(8\\) cm",
        "correct": true,
        "feedback": "Correct. The cake just fits, so it touches two opposite sides of the box and its diameter equals the side, \\(16\\) cm; the radius is half of that, \\(16 ÷ 2 = 8\\) cm."
      },
      {
        "text": "\\(32\\) cm",
        "correct": false,
        "feedback": "Chose \\(32\\) cm. Doubled the side, \\(2 × 16 = 32\\), as if turning a radius into a diameter, when the \\(16\\) cm is already the width of the cake and must be halved. The radius is \\(8\\) cm.",
        "misconceptionId": "G6-CIRCLE:r3-B"
      },
      {
        "text": "\\(16\\) cm",
        "correct": false,
        "feedback": "Chose \\(16\\) cm. Took the side of the box as the radius of the cake, but the cake touches two opposite sides, so \\(16\\) cm runs right across it: that is the diameter. The radius is \\(16 ÷ 2 = 8\\) cm.",
        "misconceptionId": "G6-GRIDDIST:r3-C"
      },
      {
        "text": "\\(64\\) cm",
        "correct": false,
        "feedback": "Chose \\(64\\) cm. Added all four sides of the box, \\(4 × 16 = 64\\), and took the distance round the box for the size of the cake. Only the width across matters: the radius is \\(16 ÷ 2 = 8\\) cm.",
        "misconceptionId": "G6-GRIDDIST:r3-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for moving between a circle's radius and diameter when another length plays the part of one of them.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-CIRCLE:r3-B",
        "description": "Chose \\(32\\) cm",
        "rootCause": "Circle Parts Confused (Radius, Diameter, Chord) — Doubled the side, \\(2 × 16 = 32\\), as if turning a radius into a diameter, when the \\(16\\) cm is already the width of the cake and must be halved.",
        "remediation": "The radius is \\(8\\) cm."
      },
      {
        "misconceptionId": "G6-GRIDDIST:r3-C",
        "description": "Chose \\(16\\) cm",
        "rootCause": "Distance Across an Axis Found by Subtracting (Coordinate Distance) — Took the side of the box as the radius of the cake, but the cake touches two opposite sides, so \\(16\\) cm runs right across it: that is the diameter.",
        "remediation": "The radius is \\(16 ÷ 2 = 8\\) cm."
      },
      {
        "misconceptionId": "G6-GRIDDIST:r3-D",
        "description": "Chose \\(64\\) cm",
        "rootCause": "Distance Across an Axis Found by Subtracting (Coordinate Distance) — Added all four sides of the box, \\(4 × 16 = 64\\), and took the distance round the box for the size of the cake.",
        "remediation": "Only the width across matters: the radius is \\(16 ÷ 2 = 8\\) cm."
      }
    ]
  },
  {
    "itemId": "r4",
    "order": 4,
    "cluster": "C4",
    "clusterName": "Translation and reflection",
    "question": "ΔLMN has L(\\(0\\), \\(4\\)), M(\\(2\\), \\(1\\)), N(\\(5\\), \\(0\\)). It is reflected in the \\(y\\)-axis. Which vertex stays put?",
    "options": [
      {
        "text": "vertex N only",
        "correct": false,
        "feedback": "Chose vertex N only. Took the \\(x\\)-axis as the mirror, where N(\\(5\\), \\(0\\)) sits. In the \\(y\\)-axis N goes to N′(\\(−5\\), \\(0\\)), \\(10\\) squares away.",
        "misconceptionId": "G6-REFLECT:r4-A"
      },
      {
        "text": "vertex L only",
        "correct": true,
        "feedback": "Correct. In the \\(y\\)-axis each \\(x\\) changes sign and \\(y\\) stays. L has \\(x = 0\\), so L′ is (\\(0\\), \\(4\\)), the same point; M′ is (\\(−2\\), \\(1\\)) and N′ is (\\(−5\\), \\(0\\)), so they move."
      },
      {
        "text": "all three vertices",
        "correct": false,
        "feedback": "Chose all three vertices. Took the congruent image to be the same triangle in the same place. The image has the same sides and angles, but M goes to M′(\\(−2\\), \\(1\\)).",
        "misconceptionId": "G6-CONGRUENT:r4-C"
      },
      {
        "text": "no vertex",
        "correct": false,
        "feedback": "Chose no vertex. Expected every vertex of a reflected shape to move. A point on the mirror line is its own image, and L(\\(0\\), \\(4\\)) lies on the \\(y\\)-axis.",
        "misconceptionId": "G6-REFLECT:r4-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for reflecting a point that lies on the mirror line.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-REFLECT:r4-A",
        "description": "Chose vertex N only",
        "rootCause": "Reflection Rule Misapplied (Mirror Axis and Image Distance) — Took the \\(x\\)-axis as the mirror, where N(\\(5\\), \\(0\\)) sits.",
        "remediation": "In the \\(y\\)-axis N goes to N′(\\(−5\\), \\(0\\)), \\(10\\) squares away."
      },
      {
        "misconceptionId": "G6-CONGRUENT:r4-C",
        "description": "Chose all three vertices",
        "rootCause": "Congruent and Similar Shapes Confused (Same Size or Only Same Shape) — Took the congruent image to be the same triangle in the same place.",
        "remediation": "The image has the same sides and angles, but M goes to M′(\\(−2\\), \\(1\\))."
      },
      {
        "misconceptionId": "G6-REFLECT:r4-D",
        "description": "Chose no vertex",
        "rootCause": "Reflection Rule Misapplied (Mirror Axis and Image Distance) — Expected every vertex of a reflected shape to move.",
        "remediation": "A point on the mirror line is its own image, and L(\\(0\\), \\(4\\)) lies on the \\(y\\)-axis."
      }
    ]
  },
  {
    "itemId": "r5",
    "order": 5,
    "cluster": "C5",
    "clusterName": "Rotation and enlargement",
    "question": "Find Y if ΔXYZ, rotated \\(90\\)° clockwise about the origin, gives X′(\\(−2\\), \\(−3\\)), Y′(\\(−6\\), \\(−3\\)), Z′(\\(−6\\), \\(−1\\)).",
    "options": [
      {
        "text": "(\\(3\\), \\(−2\\))",
        "correct": false,
        "feedback": "Chose (\\(3\\), \\(−2\\)). Undid the turn for X′(\\(−2\\), \\(−3\\)) instead of Y′; X started at (\\(3\\), \\(−2\\)), but Y′ is at (\\(−6\\), \\(−3\\)), and turning it back gives (\\(3\\), \\(−6\\)).",
        "misconceptionId": "G6-ROTATE:r5-A"
      },
      {
        "text": "(\\(−6\\), \\(3\\))",
        "correct": false,
        "feedback": "Chose (\\(−6\\), \\(3\\)). Wrote the coordinates of Y with \\(y\\) first: undoing the turn gives \\(3\\) across and \\(−6\\) up, and a point is written across first, so Y is (\\(3\\), \\(−6\\)).",
        "misconceptionId": "G6-ROTATE:r5-B"
      },
      {
        "text": "(\\(6\\), \\(−3\\))",
        "correct": false,
        "feedback": "Chose (\\(6\\), \\(−3\\)). Treated the quarter turn as a reflection in the \\(y\\)-axis and changed only the sign of \\(x\\), \\(−6\\) to \\(6\\); a \\(90\\)° rotation also swaps the coordinates, so undoing it gives (\\(3\\), \\(−6\\)).",
        "misconceptionId": "G6-REFLECT:r5-C"
      },
      {
        "text": "(\\(3\\), \\(−6\\))",
        "correct": true,
        "feedback": "Correct. To undo a \\(90\\)° clockwise rotation, rotate \\(90\\)° anticlockwise, which sends (\\(x\\), \\(y\\)) to (\\(−y\\), \\(x\\)): Y′ at (\\(−6\\), \\(−3\\)) goes to (\\(3\\), \\(−6\\)). Check: a \\(90\\)° clockwise rotation about the origin takes (\\(3\\), \\(−6\\)) to (\\(−6\\), \\(−3\\))."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for working back from a rotated image to its object.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-ROTATE:r5-A",
        "description": "Chose (\\(3\\), \\(−2\\))",
        "rootCause": "Rotation Turned the Wrong Way or About the Wrong Centre — Undid the turn for X′(\\(−2\\), \\(−3\\)) instead of Y′; X started at (\\(3\\), \\(−2\\)), but Y′ is at (\\(−6\\), \\(−3\\)), and turning it back gives (\\(3\\), \\(−6\\)).",
        "remediation": "Clockwise follows a clock's hands. About the origin, a quarter turn clockwise sends (x, y) to (y, −x), anticlockwise to (−y, x), and a half turn to (−x, −y). About a vertex, turn the steps from that vertex."
      },
      {
        "misconceptionId": "G6-ROTATE:r5-B",
        "description": "Chose (\\(−6\\), \\(3\\))",
        "rootCause": "Rotation Turned the Wrong Way or About the Wrong Centre — Wrote the coordinates of Y with \\(y\\) first: undoing the turn gives \\(3\\) across and \\(−6\\) up, and a point is written across first, so Y is (\\(3\\), \\(−6\\)).",
        "remediation": "Clockwise follows a clock's hands. About the origin, a quarter turn clockwise sends (x, y) to (y, −x), anticlockwise to (−y, x), and a half turn to (−x, −y). About a vertex, turn the steps from that vertex."
      },
      {
        "misconceptionId": "G6-REFLECT:r5-C",
        "description": "Chose (\\(6\\), \\(−3\\))",
        "rootCause": "Reflection Rule Misapplied (Mirror Axis and Image Distance) — Treated the quarter turn as a reflection in the \\(y\\)-axis and changed only the sign of \\(x\\), \\(−6\\) to \\(6\\); a \\(90\\)° rotation also swaps the coordinates, so undoing it gives (\\(3\\), \\(−6\\)).",
        "remediation": "In the x-axis keep x and change the sign of y; in the y-axis change the sign of x and keep y. The image is as far beyond the mirror as the point is in front of it."
      }
    ]
  },
  {
    "itemId": "r6",
    "order": 6,
    "cluster": "C3",
    "clusterName": "Maps, plans and distance on a grid",
    "question": "A \\(3\\) km lake is on a \\(1 : 20\\) \\(000\\) map. What is its map length?",
    "options": [
      {
        "text": "\\(5\\) cm",
        "correct": false,
        "feedback": "Chose \\(5\\) cm. Found that \\(1\\) km is \\(5\\) cm on the map and stopped there, leaving out that the lake is \\(3\\) km long.",
        "misconceptionId": "G6-MAPSCALE:r6-A"
      },
      {
        "text": "\\(15\\) cm",
        "correct": true,
        "feedback": "Correct. \\(1 : 20\\) \\(000\\) means \\(1\\) cm represents \\(200\\) m. Five lots of \\(200\\) m make \\(1\\) km, so \\(1\\) km is \\(5\\) cm, and \\(3\\) km is \\(3 × 5 = 15\\) cm."
      },
      {
        "text": "\\(8\\) cm",
        "correct": false,
        "feedback": "Chose \\(8\\) cm. Added \\(3 + 5 = 8\\), putting the \\(3\\) km onto the \\(5\\) cm for \\(1\\) km instead of multiplying.",
        "misconceptionId": "G6-OPSWAP:r6-C"
      },
      {
        "text": "\\(150\\) cm",
        "correct": false,
        "feedback": "Chose \\(150\\) cm. Dropped three zeros from the scale, taking \\(1\\) cm as \\(20\\) m, so \\(1\\) km became \\(50\\) cm and \\(3\\) km became \\(3 × 50 = 150\\) cm, longer than the map itself.",
        "misconceptionId": "G6-MAPSCALE:r6-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for a map scale with a change of unit between cm, m and km.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-MAPSCALE:r6-A",
        "description": "Chose \\(5\\) cm",
        "rootCause": "Map or Plan Scale Used the Wrong Way (Scale Ratio) — Found that \\(1\\) km is \\(5\\) cm on the map and stopped there, leaving out that the lake is \\(3\\) km long.",
        "remediation": "On a 1 : n scale, real length = map length × n and map length = real length ÷ n; both numbers are in the same unit, so change cm to m (÷ 100) or km (÷ 100 000) at the end."
      },
      {
        "misconceptionId": "G6-OPSWAP:r6-C",
        "description": "Chose \\(8\\) cm",
        "rootCause": "Wrong Operation Substituted — Added \\(3 + 5 = 8\\), putting the \\(3\\) km onto the \\(5\\) cm for \\(1\\) km instead of multiplying.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G6-MAPSCALE:r6-D",
        "description": "Chose \\(150\\) cm",
        "rootCause": "Map or Plan Scale Used the Wrong Way (Scale Ratio) — Dropped three zeros from the scale, taking \\(1\\) cm as \\(20\\) m, so \\(1\\) km became \\(50\\) cm and \\(3\\) km became \\(3 × 50 = 150\\) cm, longer than the map itself.",
        "remediation": "On a 1 : n scale, real length = map length × n and map length = real length ÷ n; both numbers are in the same unit, so change cm to m (÷ 100) or km (÷ 100 000) at the end."
      }
    ]
  },
  {
    "itemId": "r7",
    "order": 7,
    "cluster": "C3",
    "clusterName": "Maps, plans and distance on a grid",
    "question": "Map scale \\(1 : 40\\) \\(000\\); a road is \\(5\\) cm. Which line contains the first mistake? Line \\(1\\): Both numbers in \\(1 : 40\\) \\(000\\) are centimetres. Line \\(2\\): So \\(1\\) cm represents \\(40\\) m. Line \\(3\\): So \\(5\\) cm represents \\(5 × 40 = 200\\) m. Line \\(4\\): The real road is \\(200\\) m long.",
    "options": [
      {
        "text": "Line \\(2\\) (\\(1\\) cm represents \\(40\\) m)",
        "correct": true,
        "feedback": "Correct. Changing centimetres into metres drops two zeros, so \\(1\\) cm represents \\(400\\) m, not \\(40\\) m; Line \\(2\\) dropped three. The road is \\(5 × 400\\) m, which is \\(2\\) km."
      },
      {
        "text": "Line \\(1\\) (both numbers in cm)",
        "correct": false,
        "feedback": "Chose Line \\(1\\) (both numbers in cm). Expected the colon scale to mix cm with km, as a written-out scale does, but the two numbers of a ratio scale share one unit.",
        "misconceptionId": "G6-MAPSCALE:r7-B"
      },
      {
        "text": "Line \\(3\\) \\((5 × 40)\\)",
        "correct": false,
        "feedback": "Chose Line \\(3\\) \\((5 × 40)\\). Checked the product and called it wrong, yet \\(5 × 40 = 200\\) is true; Line \\(3\\) only carries forward the \\(40\\) m from the line before.",
        "misconceptionId": "G6-INCOMPLETE:r7-C"
      },
      {
        "text": "Line \\(4\\) (a \\(200\\) m road)",
        "correct": false,
        "feedback": "Chose Line \\(4\\) (a \\(200\\) m road). Judged \\(200\\) m too short for a road and blamed the answer line, but that line just restates Line \\(3\\); the error is higher up.",
        "misconceptionId": "G6-OTHER:r7-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the first wrong line in a worked scale.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-MAPSCALE:r7-B",
        "description": "Chose Line \\(1\\) (both numbers in cm)",
        "rootCause": "Map or Plan Scale Used the Wrong Way (Scale Ratio) — Expected the colon scale to mix cm with km, as a written-out scale does, but the two numbers of a ratio scale share one unit.",
        "remediation": "On a 1 : n scale, real length = map length × n and map length = real length ÷ n; both numbers are in the same unit, so change cm to m (÷ 100) or km (÷ 100 000) at the end."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:r7-C",
        "description": "Chose Line \\(3\\) \\((5 × 40)\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Checked the product and called it wrong, yet \\(5 × 40 = 200\\) is true; Line \\(3\\) only carries forward the \\(40\\) m from the line before.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G6-OTHER:r7-D",
        "description": "Chose Line \\(4\\) (a \\(200\\) m road)",
        "rootCause": "Not Yet Grouped (Grade 6) — Judged \\(200\\) m too short for a road and blamed the answer line, but that line just restates Line \\(3\\); the error is higher up.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "r8",
    "order": 8,
    "cluster": "C5",
    "clusterName": "Rotation and enlargement",
    "question": "Q(a, \\(0\\)), a positive, is rotated \\(180\\)° about the origin. QQ′ = \\(6\\) units; find Q.",
    "options": [
      {
        "text": "Q(\\(6\\), \\(0\\))",
        "correct": false,
        "feedback": "Chose Q(\\(6\\), \\(0\\)). Measured QQ′ from the centre O, as if \\(6\\) units were the gap from O to Q, but Q′ is as far again on the other side of O, so a is half of \\(6\\): \\(6 ÷ 2 = 3\\).",
        "misconceptionId": "G6-REFLECT:r8-A"
      },
      {
        "text": "Q(\\(0\\), \\(3\\))",
        "correct": false,
        "feedback": "Chose Q(\\(0\\), \\(3\\)). Put the \\(3\\) in the \\(y\\)-coordinate, swapping \\(x\\) and \\(y\\), but Q(a, \\(0\\)) has its unknown first and \\(0\\) second, so Q is (\\(3\\), \\(0\\)), on the \\(x\\)-axis.",
        "misconceptionId": "G6-REFLECT:r8-B"
      },
      {
        "text": "Q(\\(3\\), \\(0\\))",
        "correct": true,
        "feedback": "Correct. A \\(180\\)° rotation about the origin changes both signs, so Q′ is (−a, \\(0\\)); Q and Q′ are each a units from O along the \\(x\\)-axis, so \\(a = 6 ÷ 2 = 3\\) and Q is (\\(3\\), \\(0\\)). Check: \\(3 + 3 = 6\\) units."
      },
      {
        "text": "Q(\\(−3\\), \\(0\\))",
        "correct": false,
        "feedback": "Chose Q(\\(−3\\), \\(0\\)). Found a distance of \\(3\\) from O and gave the image: (\\(−3\\), \\(0\\)) is Q′, and a is positive, so Q is (\\(3\\), \\(0\\)).",
        "misconceptionId": "G6-REFLECT:r8-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for working back from the distance between a point and its image.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-REFLECT:r8-A",
        "description": "Chose Q(\\(6\\), \\(0\\))",
        "rootCause": "Reflection Rule Misapplied (Mirror Axis and Image Distance) — Measured QQ′ from the centre O, as if \\(6\\) units were the gap from O to Q, but Q′ is as far again on the other side of O, so a is half of \\(6\\): \\(6 ÷ 2 = 3\\).",
        "remediation": "In the x-axis keep x and change the sign of y; in the y-axis change the sign of x and keep y. The image is as far beyond the mirror as the point is in front of it."
      },
      {
        "misconceptionId": "G6-REFLECT:r8-B",
        "description": "Chose Q(\\(0\\), \\(3\\))",
        "rootCause": "Reflection Rule Misapplied (Mirror Axis and Image Distance) — Put the \\(3\\) in the \\(y\\)-coordinate, swapping \\(x\\) and \\(y\\), but Q(a, \\(0\\)) has its unknown first and \\(0\\) second, so Q is (\\(3\\), \\(0\\)), on the \\(x\\)-axis.",
        "remediation": "In the x-axis keep x and change the sign of y; in the y-axis change the sign of x and keep y. The image is as far beyond the mirror as the point is in front of it."
      },
      {
        "misconceptionId": "G6-REFLECT:r8-D",
        "description": "Chose Q(\\(−3\\), \\(0\\))",
        "rootCause": "Reflection Rule Misapplied (Mirror Axis and Image Distance) — Found a distance of \\(3\\) from O and gave the image: (\\(−3\\), \\(0\\)) is Q′, and a is positive, so Q is (\\(3\\), \\(0\\)).",
        "remediation": "In the x-axis keep x and change the sign of y; in the y-axis change the sign of x and keep y. The image is as far beyond the mirror as the point is in front of it."
      }
    ]
  },
  {
    "itemId": "r9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Symmetry and congruence",
    "question": "Parallelogram ABCD, not a rectangle or rhombus, is cut along BD. Are the pieces congruent?",
    "options": [
      {
        "text": "No: BD is not a mirror line, so the pieces cannot match",
        "correct": false,
        "feedback": "Chose No: BD is not a mirror line, so the pieces cannot match. Took a cut that is not a mirror line to give pieces that cannot match; a half turn about the middle of BD swaps the two triangles, so they are congruent.",
        "misconceptionId": "G6-CONGRUENT:r9-A"
      },
      {
        "text": "Yes: a half turn about the middle of BD puts one piece on the other",
        "correct": true,
        "feedback": "Correct. The pieces are triangles ABD and CDB; opposite sides of a parallelogram are equal, AB = CD and AD = CB, BD is shared, and a half turn about the middle of BD puts one piece on the other, so they are congruent."
      },
      {
        "text": "No: side AB of one piece is not equal to side BC of the other",
        "correct": false,
        "feedback": "Chose No: side AB of one piece is not equal to side BC of the other. Matched AB with BC, the side next to it, instead of with CD, the side opposite it; in a parallelogram AB = CD and AD = CB, and BD is shared, so the pieces match side for side.",
        "misconceptionId": "G6-CONGRUENT:r9-C"
      },
      {
        "text": "Yes: BD is a mirror line of the parallelogram",
        "correct": false,
        "feedback": "Chose Yes: BD is a mirror line of the parallelogram. Gave the parallelogram a mirror line along its diagonal, as a rhombus has; folded along BD, A does not land on C, though the pieces still match after a half turn.",
        "misconceptionId": "G6-CONGRUENT:r9-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the cut that splits a rectangle into two congruent pieces.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-CONGRUENT:r9-A",
        "description": "Chose No: BD is not a mirror line, so the pieces cannot match",
        "rootCause": "Congruent and Similar Shapes Confused (Same Size or Only Same Shape) — Took a cut that is not a mirror line to give pieces that cannot match; a half turn about the middle of BD swaps the two triangles, so they are congruent.",
        "remediation": "Congruent shapes match side for side and angle for angle, whatever their position. Similar shapes have the same angles but may differ in size. Match vertices in the order the names are written."
      },
      {
        "misconceptionId": "G6-CONGRUENT:r9-C",
        "description": "Chose No: side AB of one piece is not equal to side BC of the other",
        "rootCause": "Congruent and Similar Shapes Confused (Same Size or Only Same Shape) — Matched AB with BC, the side next to it, instead of with CD, the side opposite it; in a parallelogram AB = CD and AD = CB, and BD is shared, so the pieces match side for side.",
        "remediation": "Congruent shapes match side for side and angle for angle, whatever their position. Similar shapes have the same angles but may differ in size. Match vertices in the order the names are written."
      },
      {
        "misconceptionId": "G6-CONGRUENT:r9-D",
        "description": "Chose Yes: BD is a mirror line of the parallelogram",
        "rootCause": "Congruent and Similar Shapes Confused (Same Size or Only Same Shape) — Gave the parallelogram a mirror line along its diagonal, as a rhombus has; folded along BD, A does not land on C, though the pieces still match after a half turn.",
        "remediation": "Congruent shapes match side for side and angle for angle, whatever their position. Similar shapes have the same angles but may differ in size. Match vertices in the order the names are written."
      }
    ]
  },
  {
    "itemId": "r10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Rotation and enlargement",
    "question": "ΔLMN, with L(\\(−4\\), \\(−1\\)), M(\\(−1\\), \\(−1\\)), N(\\(−1\\), \\(−3\\)), is rotated \\(90\\)° anticlockwise about L. Find the point N′.",
    "options": [
      {
        "text": "(\\(−6\\), \\(−4\\))",
        "correct": false,
        "feedback": "Chose (\\(−6\\), \\(−4\\)). Turned the side LN clockwise, so \\(3\\) right and \\(2\\) down became \\(2\\) left and \\(3\\) down; anticlockwise gives \\(2\\) right and \\(3\\) up, so N′ is (\\(−2\\), \\(2\\)).",
        "misconceptionId": "G6-ROTATE:r10-A"
      },
      {
        "text": "(\\(−7\\), \\(1\\))",
        "correct": false,
        "feedback": "Chose (\\(−7\\), \\(1\\)). Turned LN through \\(180\\)°, to \\(3\\) left and \\(2\\) up, instead of \\(90\\)°; a quarter turn anticlockwise gives \\(2\\) right and \\(3\\) up, so N′ is (\\(−2\\), \\(2\\)).",
        "misconceptionId": "G6-ROTATE:r10-B"
      },
      {
        "text": "(\\(−2\\), \\(2\\))",
        "correct": true,
        "feedback": "Correct. From L to N is \\(3\\) units right and \\(2\\) units down; a quarter turn anticlockwise makes that \\(2\\) units right and \\(3\\) units up, so N′ is at \\(−4 + 2 = −2\\) and \\(−1 + 3 = 2\\), which is (\\(−2\\), \\(2\\))."
      },
      {
        "text": "(\\(−4\\), \\(2\\))",
        "correct": false,
        "feedback": "Chose (\\(−4\\), \\(2\\)). Rotated vertex M instead of N; M is \\(3\\) units right of L, which turns to \\(3\\) units up, (\\(−4\\), \\(2\\)), but N′ is (\\(−2\\), \\(2\\)).",
        "misconceptionId": "G6-ROTATE:r10-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for a rectangle rotated \\(90\\)° about a vertex.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-ROTATE:r10-A",
        "description": "Chose (\\(−6\\), \\(−4\\))",
        "rootCause": "Rotation Turned the Wrong Way or About the Wrong Centre — Turned the side LN clockwise, so \\(3\\) right and \\(2\\) down became \\(2\\) left and \\(3\\) down; anticlockwise gives \\(2\\) right and \\(3\\) up, so N′ is (\\(−2\\), \\(2\\)).",
        "remediation": "Clockwise follows a clock's hands. About the origin, a quarter turn clockwise sends (x, y) to (y, −x), anticlockwise to (−y, x), and a half turn to (−x, −y). About a vertex, turn the steps from that vertex."
      },
      {
        "misconceptionId": "G6-ROTATE:r10-B",
        "description": "Chose (\\(−7\\), \\(1\\))",
        "rootCause": "Rotation Turned the Wrong Way or About the Wrong Centre — Turned LN through \\(180\\)°, to \\(3\\) left and \\(2\\) up, instead of \\(90\\)°; a quarter turn anticlockwise gives \\(2\\) right and \\(3\\) up, so N′ is (\\(−2\\), \\(2\\)).",
        "remediation": "Clockwise follows a clock's hands. About the origin, a quarter turn clockwise sends (x, y) to (y, −x), anticlockwise to (−y, x), and a half turn to (−x, −y). About a vertex, turn the steps from that vertex."
      },
      {
        "misconceptionId": "G6-ROTATE:r10-D",
        "description": "Chose (\\(−4\\), \\(2\\))",
        "rootCause": "Rotation Turned the Wrong Way or About the Wrong Centre — Rotated vertex M instead of N; M is \\(3\\) units right of L, which turns to \\(3\\) units up, (\\(−4\\), \\(2\\)), but N′ is (\\(−2\\), \\(2\\)).",
        "remediation": "Clockwise follows a clock's hands. About the origin, a quarter turn clockwise sends (x, y) to (y, −x), anticlockwise to (−y, x), and a half turn to (−x, −y). About a vertex, turn the steps from that vertex."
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
  title: "Shapes, Symmetry and Transformations — Speed & Strategy",
  subtitle: "Grade 6 · Level 4 · Speed & Strategy · Olympiad Simulation",
  description: "A 24-minute timed diagnostic mixing Speed, Core, Hard and Trap items across every shapes, symmetry and transformations cluster.",
  clusterNames: CLUSTER_NAMES,
  gateReviewHTML: "<p><strong>Warm-up done.</strong> The first 16 diagnostic questions are timed: you have 24 minutes for them. Some are quick; others take two or three steps, so plan your time. Some look routine but hide a common pitfall: read each question carefully before you answer. You will also meet working back from an image to the shape it came from; finding the first mistake in a worked solution; and deciding whether a statement is true. The last 4 diagnostic questions are challenge questions and are not timed. The re-check questions after the diagnostic are not timed either. If a question is eating your time, make your best choice and move on. Some questions show a coordinate grid: read it carefully; it is drawn exactly.</p><p>You will meet all six topics, mixed together. The clock starts when you continue, and it stops after question 16.</p>",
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
