// Shapes, Symmetry and Transformations — Grade 6, Level 3 (Synthesis).
// Warm-up, diagnostic and spaced recheck items, converted from
// ch10-shapes-symmetry-transformations-level-3.json (v4 text bank) by seed/tools/convertG6Json.js.
// Run with: node seed/mathSeedG6Ch10ShapesSymmetryTransformationsL3.js
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const MathChapter = require('../model/MathChapter');
const MathQuestion = require('../model/MathQuestion');

const GRADE = "grade-6";
const GRADE_LABEL = "Grade 6";
const CHAPTER_SLUG = "ch-10-shapes-symmetry-transformations";
const CHAPTER_NAME = "Shapes, Symmetry and Transformations";
const LEVEL = 3;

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
    "question": "A door is a rectangle. Is the rectangle a regular polygon, and why?",
    "options": [
      {
        "text": "Yes: all four of its angles are equal",
        "correct": false,
        "feedback": "Chose Yes: all four of its angles are equal. Took equal angles alone as the test, but regular needs equal sides as well, and a door is taller than it is wide. It is not regular.",
        "misconceptionId": "G6-POLYNAME:w1-A"
      },
      {
        "text": "Yes: its opposite sides are equal and parallel",
        "correct": false,
        "feedback": "Chose Yes: its opposite sides are equal and parallel. Used equal opposite sides as the test, but regular needs every side equal, not just the opposite pairs. It is not regular.",
        "misconceptionId": "G6-GRIDDIST:w1-B"
      },
      {
        "text": "No: its angles are equal, but its sides need not be",
        "correct": true,
        "feedback": "Correct. A rectangle has four equal angles of \\(90\\)°, but its sides need not be equal, and a door is taller than it is wide, so it is not regular."
      },
      {
        "text": "No: a regular polygon cannot have a right angle",
        "correct": false,
        "feedback": "Chose No: a regular polygon cannot have a right angle. Kept the right verdict with a false reason: a square is regular and has four right angles. The rectangle fails because its sides need not be equal.",
        "misconceptionId": "G6-POLYNAME:w1-D"
      }
    ],
    "retryHint": "List the two things a polygon needs to be regular, then test the door's sides and its angles one at a time.",
    "backward": "New in this chapter; no Stage 6 source covers regular polygons beyond naming them.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-POLYNAME:w1-A",
        "description": "Chose Yes: all four of its angles are equal",
        "rootCause": "Polygon Named by the Wrong Number of Sides — Took equal angles alone as the test, but regular needs equal sides as well, and a door is taller than it is wide.",
        "remediation": "It is not regular."
      },
      {
        "misconceptionId": "G6-GRIDDIST:w1-B",
        "description": "Chose Yes: its opposite sides are equal and parallel",
        "rootCause": "Distance Across an Axis Found by Subtracting (Coordinate Distance) — Used equal opposite sides as the test, but regular needs every side equal, not just the opposite pairs.",
        "remediation": "It is not regular."
      },
      {
        "misconceptionId": "G6-POLYNAME:w1-D",
        "description": "Chose No: a regular polygon cannot have a right angle",
        "rootCause": "Polygon Named by the Wrong Number of Sides — Kept the right verdict with a false reason: a square is regular and has four right angles.",
        "remediation": "The rectangle fails because its sides need not be equal."
      }
    ]
  },
  {
    "itemId": "w2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Translation and reflection",
    "question": "Q is reflected in the \\(y\\)-axis. Q sits \\(6\\) squares left of (\\(9\\), \\(7\\)); find Q′.",
    "options": [
      {
        "text": "(\\(3\\), \\(−7\\))",
        "correct": false,
        "feedback": "Chose (\\(3\\), \\(−7\\)). Changed the sign of \\(y\\) after finding Q(\\(3\\), \\(7\\)), which is the rule for the \\(x\\)-axis. In the \\(y\\)-axis the sign of \\(x\\) changes.",
        "misconceptionId": "G6-REFLECT:w2-A"
      },
      {
        "text": "(\\(−9\\), \\(7\\))",
        "correct": false,
        "feedback": "Chose (\\(−9\\), \\(7\\)). Reflected (\\(9\\), \\(7\\)) itself and skipped the \\(6\\) squares left. Q is at \\(9 − 6 = 3\\) across, so Q is (\\(3\\), \\(7\\)).",
        "misconceptionId": "G6-REFLECT:w2-B"
      },
      {
        "text": "(\\(−3\\), \\(−7\\))",
        "correct": false,
        "feedback": "Chose (\\(−3\\), \\(−7\\)). Changed both signs of Q(\\(3\\), \\(7\\)), a half turn about O. Only the sign of \\(x\\) changes in the \\(y\\)-axis.",
        "misconceptionId": "G6-ROTATE:w2-C"
      },
      {
        "text": "(\\(−3\\), \\(7\\))",
        "correct": true,
        "feedback": "Correct. Q is at \\(9 − 6 = 3\\) across, so Q is (\\(3\\), \\(7\\)). The \\(y\\)-axis changes the sign of \\(x\\), so Q′ is (\\(−3\\), \\(7\\))."
      }
    ],
    "retryHint": "Find the coordinates of Q first, then decide which coordinate the \\(y\\)-axis mirror changes.",
    "backward": "Coordinates from Chapter 8 of this grade; new in this chapter; no Stage 6 source covers a reflection in an axis written with signs.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-REFLECT:w2-A",
        "description": "Chose (\\(3\\), \\(−7\\))",
        "rootCause": "Reflection Rule Misapplied (Mirror Axis and Image Distance) — Changed the sign of \\(y\\) after finding Q(\\(3\\), \\(7\\)), which is the rule for the \\(x\\)-axis.",
        "remediation": "In the \\(y\\)-axis the sign of \\(x\\) changes."
      },
      {
        "misconceptionId": "G6-REFLECT:w2-B",
        "description": "Chose (\\(−9\\), \\(7\\))",
        "rootCause": "Reflection Rule Misapplied (Mirror Axis and Image Distance) — Reflected (\\(9\\), \\(7\\)) itself and skipped the \\(6\\) squares left.",
        "remediation": "Q is at \\(9 − 6 = 3\\) across, so Q is (\\(3\\), \\(7\\))."
      },
      {
        "misconceptionId": "G6-ROTATE:w2-C",
        "description": "Chose (\\(−3\\), \\(−7\\))",
        "rootCause": "Rotation Turned the Wrong Way or About the Wrong Centre — Changed both signs of Q(\\(3\\), \\(7\\)), a half turn about O.",
        "remediation": "Only the sign of \\(x\\) changes in the \\(y\\)-axis."
      }
    ]
  },
  {
    "itemId": "w3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Symmetry and congruence",
    "question": "Which line is a mirror line of a rhombus that is not a square?",
    "options": [
      {
        "text": "one of its diagonals",
        "correct": true,
        "feedback": "Correct. Folding a rhombus along a diagonal puts each pair of equal sides on each other, so each diagonal is a mirror line."
      },
      {
        "text": "the line joining the midpoints of two opposite sides",
        "correct": false,
        "feedback": "Chose the line joining the midpoints of two opposite sides. Gave the rhombus the mirror lines of a rectangle; folded there, the slanting sides of a rhombus land crossed, not on each other.",
        "misconceptionId": "G6-LINESYM:w3-B"
      },
      {
        "text": "one of its sides",
        "correct": false,
        "feedback": "Chose one of its sides. Used an edge of the rhombus as the fold; a mirror line has to pass through the shape so that one half lands on the other.",
        "misconceptionId": "G6-LINESYM:w3-C"
      },
      {
        "text": "the line joining the midpoints of two neighbouring sides",
        "correct": false,
        "feedback": "Chose the line joining the midpoints of two neighbouring sides. Cut off one corner with the fold; that small corner triangle cannot cover the rest of the rhombus.",
        "misconceptionId": "G6-CONGRUENT:w3-D"
      }
    ],
    "retryHint": "Picture folding the rhombus along each line in turn, and ask whether every edge would land exactly on another edge.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-LINESYM:w3-B",
        "description": "Chose the line joining the midpoints of two opposite sides",
        "rootCause": "Lines of Symmetry Miscounted (Folds That Match) — Gave the rhombus the mirror lines of a rectangle; folded there, the slanting sides of a rhombus land crossed, not on each other.",
        "remediation": "A line of symmetry is a fold that lays one half exactly on the other. Test every fold through the centre: a regular polygon with n sides has n lines; a rectangle has 2; a parallelogram has none."
      },
      {
        "misconceptionId": "G6-LINESYM:w3-C",
        "description": "Chose one of its sides",
        "rootCause": "Lines of Symmetry Miscounted (Folds That Match) — Used an edge of the rhombus as the fold; a mirror line has to pass through the shape so that one half lands on the other.",
        "remediation": "A line of symmetry is a fold that lays one half exactly on the other. Test every fold through the centre: a regular polygon with n sides has n lines; a rectangle has 2; a parallelogram has none."
      },
      {
        "misconceptionId": "G6-CONGRUENT:w3-D",
        "description": "Chose the line joining the midpoints of two neighbouring sides",
        "rootCause": "Congruent and Similar Shapes Confused (Same Size or Only Same Shape) — Cut off one corner with the fold; that small corner triangle cannot cover the rest of the rhombus.",
        "remediation": "Congruent shapes match side for side and angle for angle, whatever their position. Similar shapes have the same angles but may differ in size. Match vertices in the order the names are written."
      }
    ]
  },
  {
    "itemId": "w4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Rotation and enlargement",
    "question": "Find X′Y′ when triangle XYZ, with XY = \\(9\\) units, is enlarged by scale factor \\(4\\).",
    "options": [
      {
        "text": "\\(13\\) units",
        "correct": false,
        "feedback": "Chose \\(13\\) units. Added the scale factor to the length, \\(9 + 4 = 13\\); each length of the image is \\(4\\) times as long, \\(9 × 4 = 36\\).",
        "misconceptionId": "G6-ENLARGE:w4-A"
      },
      {
        "text": "\\(36\\) units",
        "correct": true,
        "feedback": "Correct. Scale factor \\(4\\) makes every length \\(4\\) times as long: \\(9 × 4 = 36\\), so X′Y′ = \\(36\\) units."
      },
      {
        "text": "\\(9\\) units",
        "correct": false,
        "feedback": "Chose \\(9\\) units. Kept XY the same length, as a rotation would; an enlargement by scale factor \\(4\\) makes it \\(9 × 4 = 36\\) units.",
        "misconceptionId": "G6-ENLARGE:w4-C"
      },
      {
        "text": "\\(45\\) units",
        "correct": false,
        "feedback": "Chose \\(45\\) units. Added four lots of \\(9\\) on to the \\(9\\) already there, \\(9 + 36 = 45\\), which is scale factor \\(5\\); the image side is \\(9 × 4 = 36\\) units.",
        "misconceptionId": "G6-ENLARGE:w4-D"
      }
    ],
    "retryHint": "Picture the triangle drawn \\(4\\) times as big and ask how long that side becomes.",
    "backward": "New in this chapter; no Stage 6 source covers enlargement.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-ENLARGE:w4-A",
        "description": "Chose \\(13\\) units",
        "rootCause": "Enlargement Done Wrongly (Every Length Multiplied, Angles Kept) — Added the scale factor to the length, \\(9 + 4 = 13\\); each length of the image is \\(4\\) times as long, \\(9 × 4 = 36\\).",
        "remediation": "An enlargement by scale factor k multiplies every length (and every coordinate, from the origin) by k and keeps every angle: the image is similar, not congruent."
      },
      {
        "misconceptionId": "G6-ENLARGE:w4-C",
        "description": "Chose \\(9\\) units",
        "rootCause": "Enlargement Done Wrongly (Every Length Multiplied, Angles Kept) — Kept XY the same length, as a rotation would; an enlargement by scale factor \\(4\\) makes it \\(9 × 4 = 36\\) units.",
        "remediation": "An enlargement by scale factor k multiplies every length (and every coordinate, from the origin) by k and keeps every angle: the image is similar, not congruent."
      },
      {
        "misconceptionId": "G6-ENLARGE:w4-D",
        "description": "Chose \\(45\\) units",
        "rootCause": "Enlargement Done Wrongly (Every Length Multiplied, Angles Kept) — Added four lots of \\(9\\) on to the \\(9\\) already there, \\(9 + 36 = 45\\), which is scale factor \\(5\\); the image side is \\(9 × 4 = 36\\) units.",
        "remediation": "An enlargement by scale factor k multiplies every length (and every coordinate, from the origin) by k and keeps every angle: the image is similar, not congruent."
      }
    ]
  },
  {
    "itemId": "w5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Maps, plans and distance on a grid",
    "question": "A map's scale is \\(1 : 25\\) \\(000\\). What real length is \\(3\\) cm?",
    "options": [
      {
        "text": "\\(75\\) m",
        "correct": false,
        "feedback": "Chose \\(75\\) m. Dropped three zeros instead of two, taking \\(1\\) cm as \\(25\\) m, so \\(3\\) cm became \\(75\\) m.",
        "misconceptionId": "G6-MAPSCALE:w5-A"
      },
      {
        "text": "\\(250\\) m",
        "correct": false,
        "feedback": "Chose \\(250\\) m. Gave the \\(250\\) m for a single centimetre and did not count it \\(3\\) times.",
        "misconceptionId": "G6-WRONGOP:w5-B"
      },
      {
        "text": "\\(750\\) m",
        "correct": true,
        "feedback": "Correct. \\(1 : 25\\) \\(000\\) means \\(1\\) cm represents \\(250\\) m, so \\(3\\) cm represents \\(3 × 250 = 750\\) m."
      },
      {
        "text": "\\(253\\) m",
        "correct": false,
        "feedback": "Chose \\(253\\) m. Added \\(3 + 250 = 253\\) instead of multiplying the \\(250\\) m by \\(3\\).",
        "misconceptionId": "G6-OPSWAP:w5-D"
      }
    ],
    "retryHint": "First find the real length for \\(1\\) cm in metres, then use the map length.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-MAPSCALE:w5-A",
        "description": "Chose \\(75\\) m",
        "rootCause": "Map or Plan Scale Used the Wrong Way (Scale Ratio) — Dropped three zeros instead of two, taking \\(1\\) cm as \\(25\\) m, so \\(3\\) cm became \\(75\\) m.",
        "remediation": "On a 1 : n scale, real length = map length × n and map length = real length ÷ n; both numbers are in the same unit, so change cm to m (÷ 100) or km (÷ 100 000) at the end."
      },
      {
        "misconceptionId": "G6-WRONGOP:w5-B",
        "description": "Chose \\(250\\) m",
        "rootCause": "Wrong Operation Substituted — Gave the \\(250\\) m for a single centimetre and did not count it \\(3\\) times.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G6-OPSWAP:w5-D",
        "description": "Chose \\(253\\) m",
        "rootCause": "Wrong Operation Substituted — Added \\(3 + 250 = 253\\) instead of multiplying the \\(250\\) m by \\(3\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "w6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "True or false: Y(\\(3\\), \\(−2\\)) reflected in the \\(y\\)-axis is \\(6\\) units from Y.",
    "options": [
      {
        "text": "True: Y and Y′ are both \\(2\\) units below the \\(x\\)-axis",
        "correct": false,
        "feedback": "Chose True: Y and Y′ are both \\(2\\) units below the \\(x\\)-axis. Checked only that Y and Y′ are level, which says nothing about how far apart they are; the claim is true because \\(3 + 3 = 6\\) units.",
        "misconceptionId": "G6-INCOMPLETE:w6-A"
      },
      {
        "text": "False: Y′ is (\\(3\\), \\(2\\)), \\(4\\) units from Y",
        "correct": false,
        "feedback": "Chose False: Y′ is (\\(3\\), \\(2\\)), \\(4\\) units from Y. Changed the sign of \\(y\\), which is the \\(x\\)-axis reflection; the \\(y\\)-axis changes the sign of \\(x\\), so Y′ is (\\(−3\\), \\(−2\\)), \\(3 + 3 = 6\\) units from Y.",
        "misconceptionId": "G6-REFLECT:w6-B"
      },
      {
        "text": "False: Y′ is (\\(−3\\), \\(2\\)), so Y and Y′ share no coordinate",
        "correct": false,
        "feedback": "Chose False: Y′ is (\\(−3\\), \\(2\\)), so Y and Y′ share no coordinate. Changed both signs, which is a half turn about the origin, not a reflection; reflecting in the \\(y\\)-axis keeps \\(y = −2\\).",
        "misconceptionId": "G6-REFLECT:w6-C"
      },
      {
        "text": "True: Y′ is (\\(−3\\), \\(−2\\)), \\(6\\) units from Y",
        "correct": true,
        "feedback": "Correct. Reflecting in the \\(y\\)-axis changes the sign of \\(x\\), so Y′ is (\\(−3\\), \\(−2\\)); Y and Y′ share \\(y = −2\\), and across the \\(y\\)-axis \\(3 + 3 = 6\\) units."
      }
    ],
    "retryHint": "Find Y′ first, and count the squares from Y to Y′ after that.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-INCOMPLETE:w6-A",
        "description": "Chose True: Y and Y′ are both \\(2\\) units below the \\(x\\)-axis",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Checked only that Y and Y′ are level, which says nothing about how far apart they are; the claim is true because \\(3 + 3 = 6\\) units.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G6-REFLECT:w6-B",
        "description": "Chose False: Y′ is (\\(3\\), \\(2\\)), \\(4\\) units from Y",
        "rootCause": "Reflection Rule Misapplied (Mirror Axis and Image Distance) — Changed the sign of \\(y\\), which is the \\(x\\)-axis reflection; the \\(y\\)-axis changes the sign of \\(x\\), so Y′ is (\\(−3\\), \\(−2\\)), \\(3 + 3 = 6\\) units from Y.",
        "remediation": "In the x-axis keep x and change the sign of y; in the y-axis change the sign of x and keep y. The image is as far beyond the mirror as the point is in front of it."
      },
      {
        "misconceptionId": "G6-REFLECT:w6-C",
        "description": "Chose False: Y′ is (\\(−3\\), \\(2\\)), so Y and Y′ share no coordinate",
        "rootCause": "Reflection Rule Misapplied (Mirror Axis and Image Distance) — Changed both signs, which is a half turn about the origin, not a reflection; reflecting in the \\(y\\)-axis keeps \\(y = −2\\).",
        "remediation": "In the x-axis keep x and change the sign of y; in the y-axis change the sign of x and keep y. The image is as far beyond the mirror as the point is in front of it."
      }
    ]
  },
  {
    "itemId": "w7",
    "order": 7,
    "cluster": "C3",
    "clusterName": "Maps, plans and distance on a grid",
    "question": "P and Q are \\(7\\) and \\(2\\) squares below O. How far apart are they?",
    "options": [
      {
        "text": "\\(5\\) units",
        "correct": true,
        "feedback": "Correct. P is (\\(0\\), \\(−7\\)) and Q is (\\(0\\), \\(−2\\)), both on the \\(y\\)-axis below O, so the gap is \\(7 − 2 = 5\\)."
      },
      {
        "text": "\\(6\\) units",
        "correct": false,
        "feedback": "Chose \\(6\\) units. Counted the \\(6\\) grid lines from P to Q instead of the \\(5\\) gaps.",
        "misconceptionId": "G6-GRIDDIST:w7-B"
      },
      {
        "text": "\\(7\\) units",
        "correct": false,
        "feedback": "Chose \\(7\\) units. Gave P's distance from O and left Q out of the count.",
        "misconceptionId": "G6-GRIDDIST:w7-C"
      },
      {
        "text": "\\(9\\) units",
        "correct": false,
        "feedback": "Chose \\(9\\) units. Added \\(7 + 2 = 9\\), as if P and Q were on opposite sides of O.",
        "misconceptionId": "G6-GRIDDIST:w7-D"
      }
    ],
    "retryHint": "Write each point as a pair first, then count the squares between them.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-GRIDDIST:w7-B",
        "description": "Chose \\(6\\) units",
        "rootCause": "Distance Across an Axis Found by Subtracting (Coordinate Distance) — Counted the \\(6\\) grid lines from P to Q instead of the \\(5\\) gaps.",
        "remediation": "When two points with one coordinate in common lie on opposite sides of an axis, add their distances from it; count the gaps, not the grid lines."
      },
      {
        "misconceptionId": "G6-GRIDDIST:w7-C",
        "description": "Chose \\(7\\) units",
        "rootCause": "Distance Across an Axis Found by Subtracting (Coordinate Distance) — Gave P's distance from O and left Q out of the count.",
        "remediation": "When two points with one coordinate in common lie on opposite sides of an axis, add their distances from it; count the gaps, not the grid lines."
      },
      {
        "misconceptionId": "G6-GRIDDIST:w7-D",
        "description": "Chose \\(9\\) units",
        "rootCause": "Distance Across an Axis Found by Subtracting (Coordinate Distance) — Added \\(7 + 2 = 9\\), as if P and Q were on opposite sides of O.",
        "remediation": "When two points with one coordinate in common lie on opposite sides of an axis, add their distances from it; count the gaps, not the grid lines."
      }
    ]
  },
  {
    "itemId": "w8",
    "order": 8,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "ΔXYZ is rotated \\(180\\)° about the origin. XY = \\(5\\) units. Which describes ΔX′Y′Z′?",
    "options": [
      {
        "text": "similar, with X′Y′ = \\(10\\) units",
        "correct": false,
        "feedback": "Chose similar, with X′Y′ = \\(10\\) units. Doubled the length because \\(180\\)° is two \\(90\\)° turns: \\(5 × 2 = 10\\), but a rotation keeps every length, so X′Y′ = \\(5\\) units and the image is congruent.",
        "misconceptionId": "G6-CONGRUENT:w8-A"
      },
      {
        "text": "congruent, with X′Y′ = \\(5\\) units",
        "correct": true,
        "feedback": "Correct. A \\(180\\)° rotation moves the triangle without stretching it, so every length stays: X′Y′ = \\(5\\) units, and ΔX′Y′Z′ is congruent to ΔXYZ."
      },
      {
        "text": "not congruent, with X′Y′ = \\(5\\) units",
        "correct": false,
        "feedback": "Chose not congruent, with X′Y′ = \\(5\\) units. Kept the length but called the upside-down triangle a different shape; congruent means the same shape and size, whichever way it faces.",
        "misconceptionId": "G6-ENLARGE:w8-C"
      },
      {
        "text": "congruent, with X′Y′ = \\(−5\\) units",
        "correct": false,
        "feedback": "Chose congruent, with X′Y′ = \\(−5\\) units. Changed the sign of the length along with the coordinates, but a length is never negative: X′Y′ = \\(5\\) units.",
        "misconceptionId": "G6-SIGN:w8-D"
      }
    ],
    "retryHint": "Compare the length of one side before and after the move.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-CONGRUENT:w8-A",
        "description": "Chose similar, with X′Y′ = \\(10\\) units",
        "rootCause": "Congruent and Similar Shapes Confused (Same Size or Only Same Shape) — Doubled the length because \\(180\\)° is two \\(90\\)° turns: \\(5 × 2 = 10\\), but a rotation keeps every length, so X′Y′ = \\(5\\) units and the image is congruent.",
        "remediation": "Congruent shapes match side for side and angle for angle, whatever their position. Similar shapes have the same angles but may differ in size. Match vertices in the order the names are written."
      },
      {
        "misconceptionId": "G6-ENLARGE:w8-C",
        "description": "Chose not congruent, with X′Y′ = \\(5\\) units",
        "rootCause": "Enlargement Done Wrongly (Every Length Multiplied, Angles Kept) — Kept the length but called the upside-down triangle a different shape; congruent means the same shape and size, whichever way it faces.",
        "remediation": "An enlargement by scale factor k multiplies every length (and every coordinate, from the origin) by k and keeps every angle: the image is similar, not congruent."
      },
      {
        "misconceptionId": "G6-SIGN:w8-D",
        "description": "Chose congruent, with X′Y′ = \\(−5\\) units",
        "rootCause": "Sign Error (Negative Numbers) — Changed the sign of the length along with the coordinates, but a length is never negative: X′Y′ = \\(5\\) units.",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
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
    "question": "A hexagon has equal sides and \\(2\\) lines of symmetry. Is it regular, and why?",
    "options": [
      {
        "text": "Yes: all six of its sides are equal",
        "correct": false,
        "feedback": "Chose Yes: all six of its sides are equal. Judged regular from the sides alone and set the \\(2\\) lines of symmetry aside, but a regular hexagon also needs six equal angles, and it would then have \\(6\\) lines of symmetry.",
        "misconceptionId": "G6-LINESYM:d1-A"
      },
      {
        "text": "No: a regular hexagon has \\(6\\) lines of symmetry, so its angles are not all equal",
        "correct": true,
        "feedback": "Correct. A regular hexagon has \\(6\\) lines of symmetry, \\(3\\) through opposite vertices and \\(3\\) through the midpoints of opposite sides. This hexagon has only \\(2\\), so it is not regular; as its sides are equal, its angles are not all equal."
      },
      {
        "text": "No: a regular hexagon has \\(3\\) lines of symmetry, not \\(2\\)",
        "correct": false,
        "feedback": "Chose No: a regular hexagon has \\(3\\) lines of symmetry, not \\(2\\). Counted only the lines through opposite vertices, \\(3\\) of them, and missed the \\(3\\) through the midpoints of opposite sides. The verdict is right, but a regular hexagon has \\(6\\).",
        "misconceptionId": "G6-GRIDDIST:d1-C"
      },
      {
        "text": "Yes: a regular hexagon has \\(2\\) lines of symmetry",
        "correct": false,
        "feedback": "Chose Yes: a regular hexagon has \\(2\\) lines of symmetry. Gave the hexagon the \\(2\\) lines of symmetry of a rectangle, but a regular hexagon folds onto itself along \\(6\\) different lines, so one with only \\(2\\) is not regular.",
        "misconceptionId": "G6-LINESYM:d1-D"
      }
    ],
    "backward": "New in this chapter; no Stage 6 source covers regular polygons or their lines of symmetry.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-LINESYM:d1-A",
        "description": "Chose Yes: all six of its sides are equal",
        "rootCause": "Lines of Symmetry Miscounted (Folds That Match) — Judged regular from the sides alone and set the \\(2\\) lines of symmetry aside, but a regular hexagon also needs six equal angles, and it would then have \\(6\\) lines of symmetry.",
        "remediation": "A line of symmetry is a fold that lays one half exactly on the other. Test every fold through the centre: a regular polygon with n sides has n lines; a rectangle has 2; a parallelogram has none."
      },
      {
        "misconceptionId": "G6-GRIDDIST:d1-C",
        "description": "Chose No: a regular hexagon has \\(3\\) lines of symmetry, not \\(2\\)",
        "rootCause": "Distance Across an Axis Found by Subtracting (Coordinate Distance) — Counted only the lines through opposite vertices, \\(3\\) of them, and missed the \\(3\\) through the midpoints of opposite sides.",
        "remediation": "The verdict is right, but a regular hexagon has \\(6\\)."
      },
      {
        "misconceptionId": "G6-LINESYM:d1-D",
        "description": "Chose Yes: a regular hexagon has \\(2\\) lines of symmetry",
        "rootCause": "Lines of Symmetry Miscounted (Folds That Match) — Gave the hexagon the \\(2\\) lines of symmetry of a rectangle, but a regular hexagon folds onto itself along \\(6\\) different lines, so one with only \\(2\\) is not regular.",
        "remediation": "A line of symmetry is a fold that lays one half exactly on the other. Test every fold through the centre: a regular polygon with n sides has n lines; a rectangle has 2; a parallelogram has none."
      }
    ]
  },
  {
    "itemId": "d2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Translation and reflection",
    "question": "A translation takes A(\\(−4\\), \\(1\\)) to A′(\\(2\\), \\(−3\\)) and B to B′(\\(−1\\), \\(5\\)). Which point is B?",
    "options": [
      {
        "text": "(\\(−7\\), \\(9\\))",
        "correct": true,
        "feedback": "Correct. From A to A′, \\(x\\) goes from \\(−4\\) to \\(2\\), which is \\(4 + 2 = 6\\) right, and \\(y\\) from \\(1\\) to \\(−3\\), which is \\(1 + 3 = 4\\) down. Undo it from B′: \\(−1 − 6 = −7\\) and \\(5 + 4 = 9\\), so B is (\\(−7\\), \\(9\\))."
      },
      {
        "text": "(\\(−7\\), \\(5\\))",
        "correct": false,
        "feedback": "Chose (\\(−7\\), \\(5\\)). Undid the \\(6\\) squares right, \\(−1 − 6 = −7\\), but kept \\(y\\) at \\(5\\). The \\(4\\) squares down must be undone as well: \\(5 + 4 = 9\\).",
        "misconceptionId": "G6-TRANSLATE:d2-B"
      },
      {
        "text": "(\\(5\\), \\(1\\))",
        "correct": false,
        "feedback": "Chose (\\(5\\), \\(1\\)). Added the move to B′ instead of undoing it: \\(−1 + 6 = 5\\) and \\(5 − 4 = 1\\). B′ is the image, so go back \\(6\\) left and \\(4\\) up.",
        "misconceptionId": "G6-TRANSLATE:d2-C"
      },
      {
        "text": "(\\(1\\), \\(9\\))",
        "correct": false,
        "feedback": "Chose (\\(1\\), \\(9\\)). Read A(\\(−4\\), \\(1\\)) as (\\(4\\), \\(1\\)), so the move came out as \\(2\\) left and \\(4\\) down. From \\(−4\\) to \\(2\\) is \\(4 + 2 = 6\\) squares right, so B is \\(6\\) squares left of B′.",
        "misconceptionId": "G6-TRANSLATE:d2-D"
      }
    ],
    "backward": "New in this chapter; no Stage 6 source covers finding a translation or working back from an image; coordinates from Chapter 8 of this grade and adding across zero from Chapter 2.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-TRANSLATE:d2-B",
        "description": "Chose (\\(−7\\), \\(5\\))",
        "rootCause": "Translation Moved the Wrong Coordinate or Way — Undid the \\(6\\) squares right, \\(−1 − 6 = −7\\), but kept \\(y\\) at \\(5\\).",
        "remediation": "The \\(4\\) squares down must be undone as well: \\(5 + 4 = 9\\)."
      },
      {
        "misconceptionId": "G6-TRANSLATE:d2-C",
        "description": "Chose (\\(5\\), \\(1\\))",
        "rootCause": "Translation Moved the Wrong Coordinate or Way — Added the move to B′ instead of undoing it: \\(−1 + 6 = 5\\) and \\(5 − 4 = 1\\).",
        "remediation": "B′ is the image, so go back \\(6\\) left and \\(4\\) up."
      },
      {
        "misconceptionId": "G6-TRANSLATE:d2-D",
        "description": "Chose (\\(1\\), \\(9\\))",
        "rootCause": "Translation Moved the Wrong Coordinate or Way — Read A(\\(−4\\), \\(1\\)) as (\\(4\\), \\(1\\)), so the move came out as \\(2\\) left and \\(4\\) down.",
        "remediation": "From \\(−4\\) to \\(2\\) is \\(4 + 2 = 6\\) squares right, so B is \\(6\\) squares left of B′."
      }
    ]
  },
  {
    "itemId": "d3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Symmetry and congruence",
    "question": "An equilateral triangle sits on a same-sized square. Which symmetry does the shape have?",
    "options": [
      {
        "text": "\\(3\\) lines of symmetry and order \\(3\\)",
        "correct": false,
        "feedback": "Chose \\(3\\) lines of symmetry and order \\(3\\). Gave the whole shape the equilateral triangle's own symmetry, as if the square below changed nothing; a fold through either lower corner of the triangle cuts the square unevenly, so only the upright fold works.",
        "misconceptionId": "G6-CONGRUENT:d3-A"
      },
      {
        "text": "\\(5\\) lines of symmetry and order \\(5\\)",
        "correct": false,
        "feedback": "Chose \\(5\\) lines of symmetry and order \\(5\\). Took a shape with \\(5\\) equal sides to be a regular pentagon; its corners are not all equal, \\(60\\)° at the top and \\(90\\)° at the bottom, so it is not regular and has only the upright fold.",
        "misconceptionId": "G6-LINESYM:d3-B"
      },
      {
        "text": "\\(0\\) lines of symmetry and order \\(1\\)",
        "correct": false,
        "feedback": "Chose \\(0\\) lines of symmetry and order \\(1\\). Decided that a shape with an odd number of sides cannot fold in half; the upright fold through the top corner and the middle of the bottom side puts each half on the other.",
        "misconceptionId": "G6-LINESYM:d3-C"
      },
      {
        "text": "\\(1\\) line of symmetry and order \\(1\\)",
        "correct": true,
        "feedback": "Correct. The shape has \\(5\\) equal sides, but its corners are not all equal: the top corner is \\(60\\)° and the two bottom corners are right angles, so it is not a regular pentagon. Only the upright fold through the top corner and the middle of the bottom side matches its halves, and only a full turn fits it, so it has \\(1\\) line and order \\(1\\)."
      }
    ],
    "backward": "6Gs1, from earlier years, covers naming a five-sided shape a pentagon; regular polygons and symmetry are new in this chapter.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-CONGRUENT:d3-A",
        "description": "Chose \\(3\\) lines of symmetry and order \\(3\\)",
        "rootCause": "Congruent and Similar Shapes Confused (Same Size or Only Same Shape) — Gave the whole shape the equilateral triangle's own symmetry, as if the square below changed nothing; a fold through either lower corner of the triangle cuts the square unevenly, so only the upright fold works.",
        "remediation": "Congruent shapes match side for side and angle for angle, whatever their position. Similar shapes have the same angles but may differ in size. Match vertices in the order the names are written."
      },
      {
        "misconceptionId": "G6-LINESYM:d3-B",
        "description": "Chose \\(5\\) lines of symmetry and order \\(5\\)",
        "rootCause": "Lines of Symmetry Miscounted (Folds That Match) — Took a shape with \\(5\\) equal sides to be a regular pentagon; its corners are not all equal, \\(60\\)° at the top and \\(90\\)° at the bottom, so it is not regular and has only the upright fold.",
        "remediation": "A line of symmetry is a fold that lays one half exactly on the other. Test every fold through the centre: a regular polygon with n sides has n lines; a rectangle has 2; a parallelogram has none."
      },
      {
        "misconceptionId": "G6-LINESYM:d3-C",
        "description": "Chose \\(0\\) lines of symmetry and order \\(1\\)",
        "rootCause": "Lines of Symmetry Miscounted (Folds That Match) — Decided that a shape with an odd number of sides cannot fold in half; the upright fold through the top corner and the middle of the bottom side puts each half on the other.",
        "remediation": "A line of symmetry is a fold that lays one half exactly on the other. Test every fold through the centre: a regular polygon with n sides has n lines; a rectangle has 2; a parallelogram has none."
      }
    ]
  },
  {
    "itemId": "d4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Rotation and enlargement",
    "question": "AB, with A(\\(2\\), \\(1\\)) and B(\\(6\\), \\(1\\)), is rotated \\(90\\)° anticlockwise about A. Find B′ and AB′.",
    "options": [
      {
        "text": "B′(\\(2\\), \\(−3\\)), AB′ = \\(4\\) units",
        "correct": false,
        "feedback": "Chose B′(\\(2\\), \\(−3\\)), AB′ = \\(4\\) units. Turned AB clockwise, so the \\(4\\) units right became \\(4\\) units down; anticlockwise sends right to up, so B′ is (\\(2\\), \\(5\\)).",
        "misconceptionId": "G6-ROTATE:d4-A"
      },
      {
        "text": "B′(\\(−1\\), \\(6\\)), AB′ = \\(4\\) units",
        "correct": false,
        "feedback": "Chose B′(\\(−1\\), \\(6\\)), AB′ = \\(4\\) units. Rotated B about the origin instead of about A; the centre is the vertex A(\\(2\\), \\(1\\)), which stays fixed, so B′ is (\\(2\\), \\(5\\)).",
        "misconceptionId": "G6-ROTATE:d4-B"
      },
      {
        "text": "B′(\\(2\\), \\(5\\)), AB′ = \\(4\\) units",
        "correct": true,
        "feedback": "Correct. B is \\(6 − 2 = 4\\) units right of A; a quarter turn anticlockwise points that side up, so B′ is \\(4\\) units above A: \\(1 + 4 = 5\\), giving B′(\\(2\\), \\(5\\)), and AB′ = \\(4\\) units, because a rotation keeps lengths."
      },
      {
        "text": "B′(\\(2\\), \\(5\\)), AB′ = \\(5\\) units",
        "correct": false,
        "feedback": "Chose B′(\\(2\\), \\(5\\)), AB′ = \\(5\\) units. Read AB′ as the distance of B′ from the \\(x\\)-axis; AB′ runs from A(\\(2\\), \\(1\\)) to B′(\\(2\\), \\(5\\)), so it is \\(5 − 1 = 4\\) units.",
        "misconceptionId": "G6-REFLECT:d4-D"
      }
    ],
    "backward": "6Gp2, predicting where a polygon will be after one reflection, one translation or a \\(90\\)° rotation about a vertex, from earlier years, extended here to coordinates; the distance between points with the same \\(x\\) is from earlier in this chapter.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-ROTATE:d4-A",
        "description": "Chose B′(\\(2\\), \\(−3\\)), AB′ = \\(4\\) units",
        "rootCause": "Rotation Turned the Wrong Way or About the Wrong Centre — Turned AB clockwise, so the \\(4\\) units right became \\(4\\) units down; anticlockwise sends right to up, so B′ is (\\(2\\), \\(5\\)).",
        "remediation": "Clockwise follows a clock's hands. About the origin, a quarter turn clockwise sends (x, y) to (y, −x), anticlockwise to (−y, x), and a half turn to (−x, −y). About a vertex, turn the steps from that vertex."
      },
      {
        "misconceptionId": "G6-ROTATE:d4-B",
        "description": "Chose B′(\\(−1\\), \\(6\\)), AB′ = \\(4\\) units",
        "rootCause": "Rotation Turned the Wrong Way or About the Wrong Centre — Rotated B about the origin instead of about A; the centre is the vertex A(\\(2\\), \\(1\\)), which stays fixed, so B′ is (\\(2\\), \\(5\\)).",
        "remediation": "Clockwise follows a clock's hands. About the origin, a quarter turn clockwise sends (x, y) to (y, −x), anticlockwise to (−y, x), and a half turn to (−x, −y). About a vertex, turn the steps from that vertex."
      },
      {
        "misconceptionId": "G6-REFLECT:d4-D",
        "description": "Chose B′(\\(2\\), \\(5\\)), AB′ = \\(5\\) units",
        "rootCause": "Reflection Rule Misapplied (Mirror Axis and Image Distance) — Read AB′ as the distance of B′ from the \\(x\\)-axis; AB′ runs from A(\\(2\\), \\(1\\)) to B′(\\(2\\), \\(5\\)), so it is \\(5 − 1 = 4\\) units.",
        "remediation": "In the x-axis keep x and change the sign of y; in the y-axis change the sign of x and keep y. The image is as far beyond the mirror as the point is in front of it."
      }
    ]
  },
  {
    "itemId": "d5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Maps, plans and distance on a grid",
    "question": "Plan scale \\(1\\) to \\(400\\). A pond's diameter is \\(5\\) cm. Find its real radius.",
    "options": [
      {
        "text": "\\(20\\) m",
        "correct": false,
        "feedback": "Chose \\(20\\) m. Scaled the diameter correctly, \\(5 × 4 = 20\\), but gave the diameter where the radius was asked.",
        "misconceptionId": "G6-CIRCLE:d5-A"
      },
      {
        "text": "\\(40\\) m",
        "correct": false,
        "feedback": "Chose \\(40\\) m. Doubled the \\(20\\) m diameter instead of halving it, taking the radius to be twice the diameter.",
        "misconceptionId": "G6-OPSWAP:d5-B"
      },
      {
        "text": "\\(10\\) m",
        "correct": true,
        "feedback": "Correct. \\(1\\) to \\(400\\) means \\(1\\) cm represents \\(400\\) cm, which is \\(4\\) m. The real diameter is \\(5 × 4 = 20\\) m, and the radius is half of it: \\(20 ÷ 2 = 10\\) m."
      },
      {
        "text": "\\(100\\) m",
        "correct": false,
        "feedback": "Chose \\(100\\) m. Changed \\(400\\) cm into \\(40\\) m, dividing by \\(10\\) instead of \\(100\\), so the diameter became \\(5 × 40 = 200\\) m and its half \\(100\\) m.",
        "misconceptionId": "G6-CIRCLE:d5-D"
      }
    ],
    "backward": "A scale is a ratio, from Chapter 6 of this grade; cm and m are from Chapter 1 of this grade; radius and diameter are new in this chapter.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-CIRCLE:d5-A",
        "description": "Chose \\(20\\) m",
        "rootCause": "Circle Parts Confused (Radius, Diameter, Chord) — Scaled the diameter correctly, \\(5 × 4 = 20\\), but gave the diameter where the radius was asked.",
        "remediation": "A radius runs from the centre to the circle; a diameter goes right across through the centre and is twice the radius, the longest chord; a chord joins two points on the circle; a tangent touches it at one point."
      },
      {
        "misconceptionId": "G6-OPSWAP:d5-B",
        "description": "Chose \\(40\\) m",
        "rootCause": "Wrong Operation Substituted — Doubled the \\(20\\) m diameter instead of halving it, taking the radius to be twice the diameter.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G6-CIRCLE:d5-D",
        "description": "Chose \\(100\\) m",
        "rootCause": "Circle Parts Confused (Radius, Diameter, Chord) — Changed \\(400\\) cm into \\(40\\) m, dividing by \\(10\\) instead of \\(100\\), so the diameter became \\(5 × 40 = 200\\) m and its half \\(100\\) m.",
        "remediation": "A radius runs from the centre to the circle; a diameter goes right across through the centre and is twice the radius, the longest chord; a chord joins two points on the circle; a tangent touches it at one point."
      }
    ]
  },
  {
    "itemId": "d6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "A \\(1 : 5\\) \\(000\\) map is enlarged by scale factor \\(2\\). On the copy, a road is \\(6\\) cm. How long is the real road?",
    "options": [
      {
        "text": "the road is \\(150\\) m long",
        "correct": true,
        "feedback": "Correct. \\(1 : 5\\) \\(000\\) means \\(1\\) cm on the map represents \\(50\\) m. The copy doubles every map length, so the road is \\(6 ÷ 2 = 3\\) cm on the map, and \\(3 × 50 = 150\\) m."
      },
      {
        "text": "the road is \\(300\\) m long",
        "correct": false,
        "feedback": "Chose the road is \\(300\\) m long. Used the \\(6\\) cm on the copy as a length on the map: \\(6 × 50 = 300\\), but the copy doubles every map length, so the road is \\(6 ÷ 2 = 3\\) cm on the map and \\(3 × 50 = 150\\) m.",
        "misconceptionId": "G6-MAPSCALE:d6-B"
      },
      {
        "text": "the road is \\(600\\) m long",
        "correct": false,
        "feedback": "Chose the road is \\(600\\) m long. Applied the scale factor as a second scale, multiplying instead of undoing it: \\(6 × 2 = 12\\) and \\(12 × 50 = 600\\), but the copy is already the enlarged map, so divide: \\(6 ÷ 2 = 3\\) cm.",
        "misconceptionId": "G6-OPSWAP:d6-C"
      },
      {
        "text": "the road is \\(15\\) m long",
        "correct": false,
        "feedback": "Chose the road is \\(15\\) m long. Took \\(1 : 5\\) \\(000\\) as \\(1\\) cm represents \\(5\\) m, a unit change off by \\(10\\): \\(3 × 5 = 15\\), but \\(1\\) cm represents \\(50\\) m, so the road is \\(3 × 50 = 150\\) m.",
        "misconceptionId": "G6-MAPSCALE:d6-D"
      }
    ],
    "backward": "Chapter 6 of this grade, a scale is a ratio, and Chapter 1, centimetres and metres; undoing an enlargement is new in this chapter.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-MAPSCALE:d6-B",
        "description": "Chose the road is \\(300\\) m long",
        "rootCause": "Map or Plan Scale Used the Wrong Way (Scale Ratio) — Used the \\(6\\) cm on the copy as a length on the map: \\(6 × 50 = 300\\), but the copy doubles every map length, so the road is \\(6 ÷ 2 = 3\\) cm on the map and \\(3 × 50 = 150\\) m.",
        "remediation": "On a 1 : n scale, real length = map length × n and map length = real length ÷ n; both numbers are in the same unit, so change cm to m (÷ 100) or km (÷ 100 000) at the end."
      },
      {
        "misconceptionId": "G6-OPSWAP:d6-C",
        "description": "Chose the road is \\(600\\) m long",
        "rootCause": "Wrong Operation Substituted — Applied the scale factor as a second scale, multiplying instead of undoing it: \\(6 × 2 = 12\\) and \\(12 × 50 = 600\\), but the copy is already the enlarged map, so divide: \\(6 ÷ 2 = 3\\) cm.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G6-MAPSCALE:d6-D",
        "description": "Chose the road is \\(15\\) m long",
        "rootCause": "Map or Plan Scale Used the Wrong Way (Scale Ratio) — Took \\(1 : 5\\) \\(000\\) as \\(1\\) cm represents \\(5\\) m, a unit change off by \\(10\\): \\(3 × 5 = 15\\), but \\(1\\) cm represents \\(50\\) m, so the road is \\(3 × 50 = 150\\) m.",
        "remediation": "On a 1 : n scale, real length = map length × n and map length = real length ÷ n; both numbers are in the same unit, so change cm to m (÷ 100) or km (÷ 100 000) at the end."
      }
    ]
  },
  {
    "itemId": "d7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Triangles, quadrilaterals, circles and regular polygons",
    "question": "Chord AB runs from A(\\(−3\\), \\(0\\)) to B(\\(7\\), \\(0\\)) through a circle's centre. What is the radius?",
    "options": [
      {
        "text": "radius = \\(10\\) units",
        "correct": false,
        "feedback": "Chose radius = \\(10\\) units. Found the length of AB, \\(3 + 7 = 10\\), and stopped there, giving the diameter as the radius. A chord through the centre is a diameter, so the radius is \\(10 ÷ 2 = 5\\) units.",
        "misconceptionId": "G6-GRIDDIST:d7-A"
      },
      {
        "text": "radius = \\(5\\) units",
        "correct": true,
        "feedback": "Correct. AB passes through the centre, so it is a diameter. Its length is \\(3 + 7 = 10\\) units, counting across zero, so the radius is \\(10 ÷ 2 = 5\\) units."
      },
      {
        "text": "radius = \\(7\\) units",
        "correct": false,
        "feedback": "Chose radius = \\(7\\) units. Took the centre to be the origin and measured from there to B, but AB is not split equally at the origin: \\(3\\) units lie on one side and \\(7\\) on the other. The centre is halfway along AB, so the radius is \\(10 ÷ 2 = 5\\) units.",
        "misconceptionId": "G6-CIRCLE:d7-C"
      },
      {
        "text": "radius = \\(2\\) units",
        "correct": false,
        "feedback": "Chose radius = \\(2\\) units. Worked out \\(7 − 3 = 4\\) for AB, dropping the minus sign of \\(−3\\), then halved \\(4\\) to get \\(2\\). From \\(−3\\) to \\(7\\) is \\(3 + 7 = 10\\) units, so the radius is \\(5\\) units.",
        "misconceptionId": "G6-SIGN:d7-D"
      }
    ],
    "backward": "Chapter 2 of this grade for a difference across zero and Chapter 8 for the coordinates; the parts of a circle are new in this chapter, as no Stage 6 source covers them.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-GRIDDIST:d7-A",
        "description": "Chose radius = \\(10\\) units",
        "rootCause": "Distance Across an Axis Found by Subtracting (Coordinate Distance) — Found the length of AB, \\(3 + 7 = 10\\), and stopped there, giving the diameter as the radius.",
        "remediation": "A chord through the centre is a diameter, so the radius is \\(10 ÷ 2 = 5\\) units."
      },
      {
        "misconceptionId": "G6-CIRCLE:d7-C",
        "description": "Chose radius = \\(7\\) units",
        "rootCause": "Circle Parts Confused (Radius, Diameter, Chord) — Took the centre to be the origin and measured from there to B, but AB is not split equally at the origin: \\(3\\) units lie on one side and \\(7\\) on the other.",
        "remediation": "The centre is halfway along AB, so the radius is \\(10 ÷ 2 = 5\\) units."
      },
      {
        "misconceptionId": "G6-SIGN:d7-D",
        "description": "Chose radius = \\(2\\) units",
        "rootCause": "Sign Error (Negative Numbers) — Worked out \\(7 − 3 = 4\\) for AB, dropping the minus sign of \\(−3\\), then halved \\(4\\) to get \\(2\\).",
        "remediation": "From \\(−3\\) to \\(7\\) is \\(3 + 7 = 10\\) units, so the radius is \\(5\\) units."
      }
    ]
  },
  {
    "itemId": "d8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Translation and reflection",
    "question": "In the figure, kite ABCD (D not drawn) is reflected in the \\(y\\)-axis. Find D′.<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 404 348\" width=\"404\" height=\"348\" role=\"img\" aria-label=\"A coordinate grid with x from −6 to 6 and y from −5 to 5; point A at (−3, 4); point B at (−1, 1); point C at (−3, −4); segment AB is drawn; segment BC is drawn; a broken straight line labelled line of symmetry passes through (−3, 4) and (−3, −4).\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with x from −6 to 6 and y from −5 to 5; point A at (−3, 4); point B at (−1, 1); point C at (−3, −4); segment AB is drawn; segment BC is drawn; a broken straight line labelled line of symmetry passes through (−3, 4) and (−3, −4).</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"34\" x2=\"118\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"34\" x2=\"146\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"34\" x2=\"174\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"34\" x2=\"202\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"230\" y1=\"34\" x2=\"230\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"258\" y1=\"34\" x2=\"258\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"286\" y1=\"34\" x2=\"286\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"314\" y1=\"34\" x2=\"314\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"342\" y1=\"34\" x2=\"342\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"370\" y1=\"34\" x2=\"370\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"314\" x2=\"370\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"286\" x2=\"370\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"258\" x2=\"370\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"230\" x2=\"370\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"202\" x2=\"370\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"174\" x2=\"370\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"146\" x2=\"370\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"370\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"370\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"370\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"370\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"174\" x2=\"382\" y2=\"174\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"388,174 379,169 379,179\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"202\" y1=\"324\" x2=\"202\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"202,16 197,25 207,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"386\" y=\"194\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">x</text>\n<text class=\"axis-name\" x=\"212\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">y</text>\n<text class=\"xt\" x=\"34\" y=\"189\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−6</text>\n<text class=\"xt\" x=\"62\" y=\"189\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−5</text>\n<text class=\"xt\" x=\"90\" y=\"189\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−4</text>\n<text class=\"xt\" x=\"118\" y=\"189\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−3</text>\n<text class=\"xt\" x=\"146\" y=\"189\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"xt\" x=\"174\" y=\"189\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"xt\" x=\"230\" y=\"189\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"258\" y=\"189\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"286\" y=\"189\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"xt\" x=\"314\" y=\"189\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"xt\" x=\"342\" y=\"189\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"xt\" x=\"370\" y=\"189\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"yt\" x=\"197\" y=\"318\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−5</text>\n<text class=\"yt\" x=\"197\" y=\"290\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−4</text>\n<text class=\"yt\" x=\"197\" y=\"262\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−3</text>\n<text class=\"yt\" x=\"197\" y=\"234\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"yt\" x=\"197\" y=\"206\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"yt\" x=\"197\" y=\"150\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"yt\" x=\"197\" y=\"122\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"197\" y=\"94\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"yt\" x=\"197\" y=\"66\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"197\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"origin\" x=\"197\" y=\"189\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<line class=\"line\" x1=\"118\" y1=\"314\" x2=\"118\" y2=\"34\" stroke=\"#1d4ed8\" stroke-width=\"2.5\" stroke-dasharray=\"9 6\"/>\n<text class=\"line-label\" x=\"124\" y=\"308\" text-anchor=\"start\" font-size=\"14\" font-weight=\"bold\" fill=\"#1d4ed8\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">line of symmetry</text>\n<line class=\"segment\" x1=\"118\" y1=\"62\" x2=\"174\" y2=\"146\" stroke=\"#1f2937\" stroke-width=\"2.5\"/>\n<line class=\"segment\" x1=\"174\" y1=\"146\" x2=\"118\" y2=\"286\" stroke=\"#1f2937\" stroke-width=\"2.5\"/>\n<circle class=\"pt\" id=\"pt-A\" cx=\"118\" cy=\"62\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"125\" y=\"54\" text-anchor=\"start\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">A</text>\n<circle class=\"pt\" id=\"pt-B\" cx=\"174\" cy=\"146\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"181\" y=\"138\" text-anchor=\"start\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">B</text>\n<circle class=\"pt\" id=\"pt-C\" cx=\"118\" cy=\"286\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"125\" y=\"278\" text-anchor=\"start\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">C</text>\n</svg></div>",
    "options": [
      {
        "text": "(\\(−5\\), \\(−1\\))",
        "correct": false,
        "feedback": "Chose (\\(−5\\), \\(−1\\)). Changed the sign of \\(y\\) for D(\\(−5\\), \\(1\\)), as in a reflection in the \\(x\\)-axis. The \\(y\\)-axis mirror changes \\(x\\): \\(−5\\) becomes \\(5\\).",
        "misconceptionId": "G6-REFLECT:d8-A"
      },
      {
        "text": "(\\(1\\), \\(1\\))",
        "correct": false,
        "feedback": "Chose (\\(1\\), \\(1\\)). Reflected B(\\(−1\\), \\(1\\)) instead of D, so this is B′. D is the corner opposite B, its mirror image in AC, at (\\(−5\\), \\(1\\)).",
        "misconceptionId": "G6-REFLECT:d8-B"
      },
      {
        "text": "(\\(5\\), \\(−1\\))",
        "correct": false,
        "feedback": "Chose (\\(5\\), \\(−1\\)). Flipped both signs of D(\\(−5\\), \\(1\\)), which turns it a half turn about O. A reflection in the \\(y\\)-axis keeps \\(y = 1\\).",
        "misconceptionId": "G6-ROTATE:d8-C"
      },
      {
        "text": "(\\(5\\), \\(1\\))",
        "correct": true,
        "feedback": "Correct. The broken line through A and C is the kite's line of symmetry, and D is not drawn. B(\\(−1\\), \\(1\\)) is \\(2\\) squares right of AC, so D is \\(2\\) squares left of it: \\(−3 − 2 = −5\\), giving D(\\(−5\\), \\(1\\)). In the \\(y\\)-axis \\(x\\) changes sign, so D′ is (\\(5\\), \\(1\\))."
      }
    ],
    "backward": "6Gp2, predicting where a polygon will be after one reflection, one translation or a \\(90\\)° rotation about a vertex, from earlier years, extended here to coordinates; the line of symmetry of a kite is new in this chapter.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-REFLECT:d8-A",
        "description": "Chose (\\(−5\\), \\(−1\\))",
        "rootCause": "Reflection Rule Misapplied (Mirror Axis and Image Distance) — Changed the sign of \\(y\\) for D(\\(−5\\), \\(1\\)), as in a reflection in the \\(x\\)-axis.",
        "remediation": "The \\(y\\)-axis mirror changes \\(x\\): \\(−5\\) becomes \\(5\\)."
      },
      {
        "misconceptionId": "G6-REFLECT:d8-B",
        "description": "Chose (\\(1\\), \\(1\\))",
        "rootCause": "Reflection Rule Misapplied (Mirror Axis and Image Distance) — Reflected B(\\(−1\\), \\(1\\)) instead of D, so this is B′.",
        "remediation": "D is the corner opposite B, its mirror image in AC, at (\\(−5\\), \\(1\\))."
      },
      {
        "misconceptionId": "G6-ROTATE:d8-C",
        "description": "Chose (\\(5\\), \\(−1\\))",
        "rootCause": "Rotation Turned the Wrong Way or About the Wrong Centre — Flipped both signs of D(\\(−5\\), \\(1\\)), which turns it a half turn about O.",
        "remediation": "A reflection in the \\(y\\)-axis keeps \\(y = 1\\)."
      }
    ]
  },
  {
    "itemId": "d9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Symmetry and congruence",
    "question": "ABCD, A(\\(1\\), \\(1\\)), B(\\(5\\), \\(1\\)), C(\\(3\\), \\(4\\)), D(\\(1\\), \\(4\\)), is reflected in the \\(y\\)-axis. Name the \\(3\\)-unit image side.",
    "options": [
      {
        "text": "A′B′",
        "correct": false,
        "feedback": "Chose A′B′. Took the mirror to reverse the order of the letters, swapping B and D, and so named the image of AD as A′B′; each vertex goes to its own image, D to D′, and A′B′ = \\(5 − 1 = 4\\) units.",
        "misconceptionId": "G6-ORDERROT:d9-A"
      },
      {
        "text": "B′C′",
        "correct": false,
        "feedback": "Chose B′C′. Took the slanting side B′C′ to be as long as its upright rise, \\(4 − 1 = 3\\); B′C′ also runs \\(5 − 3 = 2\\) units across, so it is longer than \\(3\\) units.",
        "misconceptionId": "G6-LINESYM:d9-B"
      },
      {
        "text": "C′D′",
        "correct": false,
        "feedback": "Chose C′D′. Counted C′D′ from the \\(y\\)-axis, reading C′(\\(−3\\), \\(4\\)) as \\(3\\) units along instead of finding the distance between C′ and D′; D′ is at (\\(−1\\), \\(4\\)), so C′D′ = \\(3 − 1 = 2\\) units.",
        "misconceptionId": "G6-REFLECT:d9-C"
      },
      {
        "text": "A′D′",
        "correct": true,
        "feedback": "Correct. AD = \\(4 − 1 = 3\\) units, and the reflection sends A to A′ and D to D′ with the image congruent to ABCD, so A′D′ = \\(3\\) units; the image points A′(\\(−1\\), \\(1\\)) and D′(\\(−1\\), \\(4\\)) give \\(4 − 1 = 3\\) as well."
      }
    ],
    "backward": "6Gp2, predicting where a polygon will be after one reflection, one translation or a \\(90\\)° rotation about a vertex, from earlier years, extended here to coordinates; Chapter 8 of this grade for the coordinates; matching sides of congruent shapes is new in this chapter.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-ORDERROT:d9-A",
        "description": "Chose A′B′",
        "rootCause": "Order of Rotational Symmetry Miscounted (Fits in a Full Turn) — Took the mirror to reverse the order of the letters, swapping B and D, and so named the image of AD as A′B′; each vertex goes to its own image, D to D′, and A′B′ = \\(5 − 1 = 4\\) units.",
        "remediation": "The order counts how many times a shape fits onto itself in one full turn, including the full turn itself: order = 360° ÷ the smallest turn that fits. A shape that fits only after a full turn has order 1."
      },
      {
        "misconceptionId": "G6-LINESYM:d9-B",
        "description": "Chose B′C′",
        "rootCause": "Lines of Symmetry Miscounted (Folds That Match) — Took the slanting side B′C′ to be as long as its upright rise, \\(4 − 1 = 3\\); B′C′ also runs \\(5 − 3 = 2\\) units across, so it is longer than \\(3\\) units.",
        "remediation": "A line of symmetry is a fold that lays one half exactly on the other. Test every fold through the centre: a regular polygon with n sides has n lines; a rectangle has 2; a parallelogram has none."
      },
      {
        "misconceptionId": "G6-REFLECT:d9-C",
        "description": "Chose C′D′",
        "rootCause": "Reflection Rule Misapplied (Mirror Axis and Image Distance) — Counted C′D′ from the \\(y\\)-axis, reading C′(\\(−3\\), \\(4\\)) as \\(3\\) units along instead of finding the distance between C′ and D′; D′ is at (\\(−1\\), \\(4\\)), so C′D′ = \\(3 − 1 = 2\\) units.",
        "remediation": "In the x-axis keep x and change the sign of y; in the y-axis change the sign of x and keep y. The image is as far beyond the mirror as the point is in front of it."
      }
    ]
  },
  {
    "itemId": "d10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Rotation and enlargement",
    "question": "A circle \\(14\\) units across is enlarged by scale factor \\(3\\). Find its new radius.",
    "options": [
      {
        "text": "\\(42\\) units",
        "correct": false,
        "feedback": "Chose \\(42\\) units. Multiplied the distance across, \\(14 × 3 = 42\\), which gives the new diameter, not the radius; the radius is half of it, \\(42 ÷ 2 = 21\\) units.",
        "misconceptionId": "G6-GRIDDIST:d10-A"
      },
      {
        "text": "\\(7\\) units",
        "correct": false,
        "feedback": "Chose \\(7\\) units. Halved the distance across, \\(14 ÷ 2 = 7\\), but left the radius the same size, as if the image were congruent; scale factor \\(3\\) makes it \\(7 × 3 = 21\\) units.",
        "misconceptionId": "G6-ENLARGE:d10-B"
      },
      {
        "text": "\\(21\\) units",
        "correct": true,
        "feedback": "Correct. The distance across a circle through its centre is the diameter, \\(14\\) units, so the radius is \\(14 ÷ 2 = 7\\) units; an enlargement multiplies every length by \\(3\\), so the new radius is \\(7 × 3 = 21\\) units."
      },
      {
        "text": "\\(10\\) units",
        "correct": false,
        "feedback": "Chose \\(10\\) units. Halved \\(14\\) to get \\(7\\) and then added the scale factor, \\(7 + 3 = 10\\); an enlargement multiplies each length, \\(7 × 3 = 21\\) units.",
        "misconceptionId": "G6-ENLARGE:d10-D"
      }
    ],
    "backward": "New in this chapter; no Stage 6 source covers enlargement, and the radius as half the diameter is from earlier in this chapter.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-GRIDDIST:d10-A",
        "description": "Chose \\(42\\) units",
        "rootCause": "Distance Across an Axis Found by Subtracting (Coordinate Distance) — Multiplied the distance across, \\(14 × 3 = 42\\), which gives the new diameter, not the radius; the radius is half of it, \\(42 ÷ 2 = 21\\) units.",
        "remediation": "When two points with one coordinate in common lie on opposite sides of an axis, add their distances from it; count the gaps, not the grid lines."
      },
      {
        "misconceptionId": "G6-ENLARGE:d10-B",
        "description": "Chose \\(7\\) units",
        "rootCause": "Enlargement Done Wrongly (Every Length Multiplied, Angles Kept) — Halved the distance across, \\(14 ÷ 2 = 7\\), but left the radius the same size, as if the image were congruent; scale factor \\(3\\) makes it \\(7 × 3 = 21\\) units.",
        "remediation": "An enlargement by scale factor k multiplies every length (and every coordinate, from the origin) by k and keeps every angle: the image is similar, not congruent."
      },
      {
        "misconceptionId": "G6-ENLARGE:d10-D",
        "description": "Chose \\(10\\) units",
        "rootCause": "Enlargement Done Wrongly (Every Length Multiplied, Angles Kept) — Halved \\(14\\) to get \\(7\\) and then added the scale factor, \\(7 + 3 = 10\\); an enlargement multiplies each length, \\(7 × 3 = 21\\) units.",
        "remediation": "An enlargement by scale factor k multiplies every length (and every coordinate, from the origin) by k and keeps every angle: the image is similar, not congruent."
      }
    ]
  },
  {
    "itemId": "d11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Maps, plans and distance on a grid",
    "question": "Ravi finds the distance from (\\(−6\\), \\(2\\)) to (\\(5\\), \\(2\\)). Which line contains the first mistake? Line \\(1\\): Both points have \\(y = 2\\), so the distance runs across. Line \\(2\\): From \\(−6\\) to \\(0\\) is \\(7\\) units. Line \\(3\\): From \\(0\\) to \\(5\\) is \\(5\\) units. Line \\(4\\): So the distance is \\(7 + 5 = 12\\) units.",
    "options": [
      {
        "text": "Line \\(2\\) (from \\(−6\\) to \\(0\\))",
        "correct": true,
        "feedback": "Correct. From \\(−6\\) to \\(0\\) there are \\(6\\) gaps, so it is \\(6\\) units; Line \\(2\\) counted the \\(7\\) grid lines instead. The distance is \\(6 + 5 = 11\\) units."
      },
      {
        "text": "Line \\(1\\) (both have \\(y = 2\\))",
        "correct": false,
        "feedback": "Chose Line \\(1\\) (both have \\(y = 2\\)). Thought matching \\(y\\)-values put the points on top of each other, but equal \\(y\\)-coordinates place both points on one horizontal line, so Line \\(1\\) is right.",
        "misconceptionId": "G6-CONGRUENT:d11-B"
      },
      {
        "text": "Line \\(3\\) (from \\(0\\) to \\(5\\))",
        "correct": false,
        "feedback": "Chose Line \\(3\\) (from \\(0\\) to \\(5\\)). Doubted the second count, but \\(5 − 0 = 5\\), so \\(0\\) to \\(5\\) is \\(5\\) units and Line \\(3\\) holds.",
        "misconceptionId": "G6-MULTIPLES:d11-C"
      },
      {
        "text": "Line \\(4\\) (the total, \\(12\\) units)",
        "correct": false,
        "feedback": "Chose Line \\(4\\) (the total, \\(12\\) units). Blamed the sum, but \\(7 + 5 = 12\\) is added correctly; the \\(7\\) that made it wrong came from an earlier line.",
        "misconceptionId": "G6-OTHER:d11-D"
      }
    ],
    "backward": "A difference across zero is from Chapter 2 of this grade; coordinates are from Chapter 8 of this grade.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-CONGRUENT:d11-B",
        "description": "Chose Line \\(1\\) (both have \\(y = 2\\))",
        "rootCause": "Congruent and Similar Shapes Confused (Same Size or Only Same Shape) — Thought matching \\(y\\)-values put the points on top of each other, but equal \\(y\\)-coordinates place both points on one horizontal line, so Line \\(1\\) is right.",
        "remediation": "Congruent shapes match side for side and angle for angle, whatever their position. Similar shapes have the same angles but may differ in size. Match vertices in the order the names are written."
      },
      {
        "misconceptionId": "G6-MULTIPLES:d11-C",
        "description": "Chose Line \\(3\\) (from \\(0\\) to \\(5\\))",
        "rootCause": "Multiple Missed When Counting in a Table — Doubted the second count, but \\(5 − 0 = 5\\), so \\(0\\) to \\(5\\) is \\(5\\) units and Line \\(3\\) holds.",
        "remediation": "Count in the table from the start (8, 16, 24 …) and check the number is actually said."
      },
      {
        "misconceptionId": "G6-OTHER:d11-D",
        "description": "Chose Line \\(4\\) (the total, \\(12\\) units)",
        "rootCause": "Not Yet Grouped (Grade 6) — Blamed the sum, but \\(7 + 5 = 12\\) is added correctly; the \\(7\\) that made it wrong came from an earlier line.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "d12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "Are two shapes with the same order of rotational symmetry always congruent?",
    "options": [
      {
        "text": "Yes: a square and its image after a quarter turn both have order \\(4\\) and match",
        "correct": false,
        "feedback": "Chose Yes: a square and its image after a quarter turn both have order \\(4\\) and match. Accepted the claim from one pair that fits it; an enlargement of the square keeps order \\(4\\) but changes the size, which breaks it.",
        "misconceptionId": "G6-ENLARGE:d12-A"
      },
      {
        "text": "No: a square and its enlargement by scale factor \\(2\\) both have order \\(4\\) but differ in size",
        "correct": true,
        "feedback": "Correct. A square has order \\(4\\), and an enlargement keeps every angle and the shape, so its image is a square of order \\(4\\) too; but every side is \\(2\\) times as long, so the two are not congruent, and one such pair answers no."
      },
      {
        "text": "No: a rhombus and a square both have order \\(4\\) but are different shapes",
        "correct": false,
        "feedback": "Chose No: a rhombus and a square both have order \\(4\\) but are different shapes. Gave the rhombus the order of a square, but a rhombus that is not a square matches itself only after a half turn: order \\(2\\), so it does not test the claim.",
        "misconceptionId": "G6-ORDERROT:d12-C"
      },
      {
        "text": "Yes: the same order means the same lines of symmetry, so the shapes match",
        "correct": false,
        "feedback": "Chose Yes: the same order means the same lines of symmetry, so the shapes match. Took the order as the number of lines of symmetry and matching symmetry as matching size; neither holds, and a square with its enlargement shares order \\(4\\) at two sizes.",
        "misconceptionId": "G6-ENLARGE:d12-D"
      }
    ],
    "backward": "New in this chapter; no Stage 6 source covers rotational symmetry, congruence or enlargement.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-ENLARGE:d12-A",
        "description": "Chose Yes: a square and its image after a quarter turn both have order \\(4\\) and match",
        "rootCause": "Enlargement Done Wrongly (Every Length Multiplied, Angles Kept) — Accepted the claim from one pair that fits it; an enlargement of the square keeps order \\(4\\) but changes the size, which breaks it.",
        "remediation": "An enlargement by scale factor k multiplies every length (and every coordinate, from the origin) by k and keeps every angle: the image is similar, not congruent."
      },
      {
        "misconceptionId": "G6-ORDERROT:d12-C",
        "description": "Chose No: a rhombus and a square both have order \\(4\\) but are different shapes",
        "rootCause": "Order of Rotational Symmetry Miscounted (Fits in a Full Turn) — Gave the rhombus the order of a square, but a rhombus that is not a square matches itself only after a half turn: order \\(2\\), so it does not test the claim.",
        "remediation": "The order counts how many times a shape fits onto itself in one full turn, including the full turn itself: order = 360° ÷ the smallest turn that fits. A shape that fits only after a full turn has order 1."
      },
      {
        "misconceptionId": "G6-ENLARGE:d12-D",
        "description": "Chose Yes: the same order means the same lines of symmetry, so the shapes match",
        "rootCause": "Enlargement Done Wrongly (Every Length Multiplied, Angles Kept) — Took the order as the number of lines of symmetry and matching symmetry as matching size; neither holds, and a square with its enlargement shares order \\(4\\) at two sizes.",
        "remediation": "An enlargement by scale factor k multiplies every length (and every coordinate, from the origin) by k and keeps every angle: the image is similar, not congruent."
      }
    ]
  },
  {
    "itemId": "d13",
    "order": 13,
    "cluster": "C1",
    "clusterName": "Triangles, quadrilaterals, circles and regular polygons",
    "question": "ABCD has four equal sides and no right angle. Which line contains the first mistake? Line \\(1\\): Four equal sides means each pair of opposite sides is equal. Line \\(2\\): So both pairs of opposite sides of ABCD are parallel. Line \\(3\\): Two pairs of parallel sides make ABCD a trapezium. Line \\(4\\): So ABCD is a trapezium with four equal sides.",
    "options": [
      {
        "text": "Line \\(1\\) (opposite sides equal)",
        "correct": false,
        "feedback": "Chose Line \\(1\\) (opposite sides equal). Doubted that four equal sides make each opposite pair equal, but when all four sides match, any two of them do. Line \\(1\\) is right.",
        "misconceptionId": "G6-WRONGOP:d13-A"
      },
      {
        "text": "Line \\(2\\) (opposite sides parallel)",
        "correct": false,
        "feedback": "Chose Line \\(2\\) (opposite sides parallel). Expected equal sides to say nothing about parallel sides, but a quadrilateral whose opposite sides are equal in pairs has both pairs parallel. Line \\(2\\) is right.",
        "misconceptionId": "G6-GRIDDIST:d13-B"
      },
      {
        "text": "Line \\(3\\) (named a trapezium)",
        "correct": true,
        "feedback": "Correct. A trapezium has exactly one pair of parallel sides; two pairs, with four equal sides and no right angle, make ABCD a rhombus. Line \\(3\\) is the first wrong line."
      },
      {
        "text": "Line \\(4\\) (the final name)",
        "correct": false,
        "feedback": "Chose Line \\(4\\) (the final name). Spotted the wrong name in the last line and blamed it there, but Line \\(4\\) only repeats the name that Line \\(3\\) first gave. The first mistake is in Line \\(3\\).",
        "misconceptionId": "G6-INCOMPLETE:d13-D"
      }
    ],
    "backward": "6Gs3, classifying quadrilaterals by parallel sides and equal sides, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-WRONGOP:d13-A",
        "description": "Chose Line \\(1\\) (opposite sides equal)",
        "rootCause": "Wrong Operation Substituted — Doubted that four equal sides make each opposite pair equal, but when all four sides match, any two of them do.",
        "remediation": "Line \\(1\\) is right."
      },
      {
        "misconceptionId": "G6-GRIDDIST:d13-B",
        "description": "Chose Line \\(2\\) (opposite sides parallel)",
        "rootCause": "Distance Across an Axis Found by Subtracting (Coordinate Distance) — Expected equal sides to say nothing about parallel sides, but a quadrilateral whose opposite sides are equal in pairs has both pairs parallel.",
        "remediation": "Line \\(2\\) is right."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:d13-D",
        "description": "Chose Line \\(4\\) (the final name)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Spotted the wrong name in the last line and blamed it there, but Line \\(4\\) only repeats the name that Line \\(3\\) first gave.",
        "remediation": "The first mistake is in Line \\(3\\)."
      }
    ]
  },
  {
    "itemId": "d14",
    "order": 14,
    "cluster": "C4",
    "clusterName": "Translation and reflection",
    "question": "ΔABC: A(\\(1\\), \\(2\\)), B(\\(4\\), \\(2\\)), C(\\(1\\), \\(6\\)), reflected in the \\(x\\)-axis. Which line contains the first mistake? Line \\(1\\): In the \\(x\\)-axis, each \\(y\\)-coordinate changes sign. Line \\(2\\): A′ is (\\(1\\), \\(−2\\)) and B′ is (\\(4\\), \\(−2\\)). Line \\(3\\): C′ is (\\(−1\\), \\(6\\)). Line \\(4\\): A′B′C′ is congruent to ABC.",
    "options": [
      {
        "text": "Line \\(1\\): In the \\(x\\)-axis, each \\(y\\)-coordinate changes sign.",
        "correct": false,
        "feedback": "Chose Line \\(1\\): In the \\(x\\)-axis, each \\(y\\)-coordinate changes sign. Doubted the rule itself, taking the \\(x\\)-axis to change \\(x\\). Line \\(1\\) is right: the \\(x\\)-axis is the mirror, so points flip up and down and \\(y\\) changes sign.",
        "misconceptionId": "G6-REFLECT:d14-A"
      },
      {
        "text": "Line \\(3\\): C′ is (\\(−1\\), \\(6\\)).",
        "correct": true,
        "feedback": "Correct. Line \\(3\\) changes the sign of \\(x\\) instead of \\(y\\): C(\\(1\\), \\(6\\)) reflects to C′(\\(1\\), \\(−6\\)). Lines \\(1\\) and \\(2\\) are right, so Line \\(3\\) is the first mistake."
      },
      {
        "text": "Line \\(2\\): A′ is (\\(1\\), \\(−2\\)) and B′ is (\\(4\\), \\(−2\\)).",
        "correct": false,
        "feedback": "Chose Line \\(2\\): A′ is (\\(1\\), \\(−2\\)) and B′ is (\\(4\\), \\(−2\\)). Judged the minus signs in Line \\(2\\) wrong, but A(\\(1\\), \\(2\\)) and B(\\(4\\), \\(2\\)) are above the mirror, so their images are below it, at (\\(1\\), \\(−2\\)) and (\\(4\\), \\(−2\\)).",
        "misconceptionId": "G6-REFLECT:d14-C"
      },
      {
        "text": "Line \\(4\\): A′B′C′ is congruent to ABC.",
        "correct": false,
        "feedback": "Chose Line \\(4\\): A′B′C′ is congruent to ABC. Rejected Line \\(4\\) because a flipped triangle faces the other way. A reflection keeps every side and angle, so the image is congruent; the first wrong line comes earlier, in Line \\(3\\).",
        "misconceptionId": "G6-CONGRUENT:d14-D"
      }
    ],
    "backward": "New in this chapter; no Stage 6 source covers a reflection written with signs or the congruence of an image and its object.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-REFLECT:d14-A",
        "description": "Chose Line \\(1\\): In the \\(x\\)-axis, each \\(y\\)-coordinate changes sign.",
        "rootCause": "Reflection Rule Misapplied (Mirror Axis and Image Distance) — Doubted the rule itself, taking the \\(x\\)-axis to change \\(x\\).",
        "remediation": "Line \\(1\\) is right: the \\(x\\)-axis is the mirror, so points flip up and down and \\(y\\) changes sign."
      },
      {
        "misconceptionId": "G6-REFLECT:d14-C",
        "description": "Chose Line \\(2\\): A′ is (\\(1\\), \\(−2\\)) and B′ is (\\(4\\), \\(−2\\)).",
        "rootCause": "Reflection Rule Misapplied (Mirror Axis and Image Distance) — Judged the minus signs in Line \\(2\\) wrong, but A(\\(1\\), \\(2\\)) and B(\\(4\\), \\(2\\)) are above the mirror, so their images are below it, at (\\(1\\), \\(−2\\)) and (\\(4\\), \\(−2\\)).",
        "remediation": "In the x-axis keep x and change the sign of y; in the y-axis change the sign of x and keep y. The image is as far beyond the mirror as the point is in front of it."
      },
      {
        "misconceptionId": "G6-CONGRUENT:d14-D",
        "description": "Chose Line \\(4\\): A′B′C′ is congruent to ABC.",
        "rootCause": "Congruent and Similar Shapes Confused (Same Size or Only Same Shape) — Rejected Line \\(4\\) because a flipped triangle faces the other way.",
        "remediation": "A reflection keeps every side and angle, so the image is congruent; the first wrong line comes earlier, in Line \\(3\\)."
      }
    ]
  },
  {
    "itemId": "d15",
    "order": 15,
    "cluster": "C2",
    "clusterName": "Symmetry and congruence",
    "question": "Badge: a circle with two radii at \\(90\\)°. How many mirror lines has the badge?",
    "options": [
      {
        "text": "\\(1\\)",
        "correct": true,
        "feedback": "Correct. The circle alone has many lines of symmetry, but a fold of the badge must also lay the radii on the radii. Folding along the line through the centre halfway between them, at \\(90\\)° ÷ \\(2 = 45\\)° to each, puts one radius on the other, and no other fold does, so the badge has \\(1\\) line."
      },
      {
        "text": "\\(4\\)",
        "correct": false,
        "feedback": "Chose \\(4\\). Took the two radii as two diameters crossing at the centre, a badge with \\(4\\) lines; each radius stops at the centre, so only one fold swaps the two radii.",
        "misconceptionId": "G6-LINESYM:d15-B"
      },
      {
        "text": "\\(2\\)",
        "correct": false,
        "feedback": "Chose \\(2\\). Counted a fold along each radius; folding along one radius sends the other to the opposite side of the circle, where no radius is drawn.",
        "misconceptionId": "G6-LINESYM:d15-C"
      },
      {
        "text": "\\(0\\)",
        "correct": false,
        "feedback": "Chose \\(0\\). Decided that the two radii spoil every fold of the badge; the fold halfway between them, through the centre, lays one radius exactly on the other.",
        "misconceptionId": "G6-LINESYM:d15-D"
      }
    ],
    "backward": "New in this chapter; no Stage 6 source covers the parts of a circle or lines of symmetry; Chapter 9 of this grade for the right angle, \\(90\\)°.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-LINESYM:d15-B",
        "description": "Chose \\(4\\)",
        "rootCause": "Lines of Symmetry Miscounted (Folds That Match) — Took the two radii as two diameters crossing at the centre, a badge with \\(4\\) lines; each radius stops at the centre, so only one fold swaps the two radii.",
        "remediation": "A line of symmetry is a fold that lays one half exactly on the other. Test every fold through the centre: a regular polygon with n sides has n lines; a rectangle has 2; a parallelogram has none."
      },
      {
        "misconceptionId": "G6-LINESYM:d15-C",
        "description": "Chose \\(2\\)",
        "rootCause": "Lines of Symmetry Miscounted (Folds That Match) — Counted a fold along each radius; folding along one radius sends the other to the opposite side of the circle, where no radius is drawn.",
        "remediation": "A line of symmetry is a fold that lays one half exactly on the other. Test every fold through the centre: a regular polygon with n sides has n lines; a rectangle has 2; a parallelogram has none."
      },
      {
        "misconceptionId": "G6-LINESYM:d15-D",
        "description": "Chose \\(0\\)",
        "rootCause": "Lines of Symmetry Miscounted (Folds That Match) — Decided that the two radii spoil every fold of the badge; the fold halfway between them, through the centre, lays one radius exactly on the other.",
        "remediation": "A line of symmetry is a fold that lays one half exactly on the other. Test every fold through the centre: a regular polygon with n sides has n lines; a rectangle has 2; a parallelogram has none."
      }
    ]
  },
  {
    "itemId": "d16",
    "order": 16,
    "cluster": "C5",
    "clusterName": "Rotation and enlargement",
    "question": "P(\\(4\\), \\(−2\\)) is rotated \\(90\\)° anticlockwise about the origin. Which line contains the first mistake? Line \\(1\\): P is \\(4\\) units right and \\(2\\) units down from O. Line \\(2\\): Turning \\(90\\)° anticlockwise, the \\(4\\) units right become \\(4\\) units up. Line \\(3\\): The \\(2\\) units down become \\(2\\) units left. Line \\(4\\): So P′ is \\(2\\) units left and \\(4\\) units up, at (\\(−2\\), \\(4\\)).",
    "options": [
      {
        "text": "Line \\(1\\), where P is",
        "correct": false,
        "feedback": "Chose Line \\(1\\), where P is. Read the first coordinate as up or down, so expected P to be \\(4\\) units down and \\(2\\) units right; but \\(x\\) comes first, so P(\\(4\\), \\(−2\\)) is \\(4\\) units right and \\(2\\) units down, as Line \\(1\\) says.",
        "misconceptionId": "G6-COORDORDER:d16-A"
      },
      {
        "text": "Line \\(2\\), the \\(4\\) units right",
        "correct": false,
        "feedback": "Chose Line \\(2\\), the \\(4\\) units right. Took anticlockwise as turning right into down, which is the clockwise way; turning against a clock's hands takes right to up, so Line \\(2\\) is right.",
        "misconceptionId": "G6-ROTATE:d16-B"
      },
      {
        "text": "Line \\(4\\), the pair for P′",
        "correct": false,
        "feedback": "Chose Line \\(4\\), the pair for P′. Checked only the final pair against the answer (\\(2\\), \\(4\\)), so Line \\(4\\) looked wrong; but Line \\(4\\) follows correctly from Line \\(3\\), and the first mistake is earlier.",
        "misconceptionId": "G6-STEP:d16-C"
      },
      {
        "text": "Line \\(3\\), the \\(2\\) units down",
        "correct": true,
        "feedback": "Correct. A quarter turn anticlockwise takes down to right, so the \\(2\\) units down become \\(2\\) units right, not left, and P′ is (\\(2\\), \\(4\\)). Line \\(4\\) follows correctly from the wrong Line \\(3\\)."
      }
    ],
    "backward": "Chapter 9 of this grade, a quarter turn is \\(90\\)° and anticlockwise is against a clock's hands; rotation on coordinates is new in this chapter.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-COORDORDER:d16-A",
        "description": "Chose Line \\(1\\), where P is",
        "rootCause": "Coordinates Written in the Wrong Order (x and y) — Read the first coordinate as up or down, so expected P to be \\(4\\) units down and \\(2\\) units right; but \\(x\\) comes first, so P(\\(4\\), \\(−2\\)) is \\(4\\) units right and \\(2\\) units down, as Line \\(1\\) says.",
        "remediation": "A pair is (x, y): across first, then up. Positive x is right of the vertical axis, positive y is above the horizontal axis; quadrants are numbered anticlockwise from the top right."
      },
      {
        "misconceptionId": "G6-ROTATE:d16-B",
        "description": "Chose Line \\(2\\), the \\(4\\) units right",
        "rootCause": "Rotation Turned the Wrong Way or About the Wrong Centre — Took anticlockwise as turning right into down, which is the clockwise way; turning against a clock's hands takes right to up, so Line \\(2\\) is right.",
        "remediation": "Clockwise follows a clock's hands. About the origin, a quarter turn clockwise sends (x, y) to (y, −x), anticlockwise to (−y, x), and a half turn to (−x, −y). About a vertex, turn the steps from that vertex."
      },
      {
        "misconceptionId": "G6-STEP:d16-C",
        "description": "Chose Line \\(4\\), the pair for P′",
        "rootCause": "Error Location Misidentified — Checked only the final pair against the answer (\\(2\\), \\(4\\)), so Line \\(4\\) looked wrong; but Line \\(4\\) follows correctly from Line \\(3\\), and the first mistake is earlier.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      }
    ]
  },
  {
    "itemId": "d17",
    "order": 17,
    "cluster": "C3",
    "clusterName": "Maps, plans and distance on a grid",
    "question": "Courtyard ABCD is a rectangle with AB = \\(14\\) m and BC = \\(6\\) m. On a \\(1\\) to \\(200\\) plan, how long is CD?",
    "options": [
      {
        "text": "\\(7\\) cm",
        "correct": true,
        "feedback": "Correct. Opposite sides of a rectangle are equal, so CD = AB = \\(14\\) m. \\(1\\) to \\(200\\) means \\(1\\) cm represents \\(200\\) cm, which is \\(2\\) m, so CD on the plan is \\(14 ÷ 2 = 7\\) cm."
      },
      {
        "text": "\\(14\\) cm",
        "correct": false,
        "feedback": "Chose \\(14\\) cm. Copied AB's \\(14\\) m as \\(14\\) cm, leaving the \\(1\\) to \\(200\\) scale out of the working.",
        "misconceptionId": "G6-MAPSCALE:d17-B"
      },
      {
        "text": "\\(3\\) cm",
        "correct": false,
        "feedback": "Chose \\(3\\) cm. Matched CD with BC, the side next to it, and found \\(6 ÷ 2 = 3\\); CD is opposite AB, not BC.",
        "misconceptionId": "G6-CONGRUENT:d17-C"
      },
      {
        "text": "\\(10\\) cm",
        "correct": false,
        "feedback": "Chose \\(10\\) cm. Added AB and BC, \\(14 + 6 = 20\\), and divided by \\(2\\), taking CD to be the two sides together.",
        "misconceptionId": "G6-OTHER:d17-D"
      }
    ],
    "backward": "A scale is a ratio, from Chapter 6 of this grade; cm and m are from Chapter 1 of this grade.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-MAPSCALE:d17-B",
        "description": "Chose \\(14\\) cm",
        "rootCause": "Map or Plan Scale Used the Wrong Way (Scale Ratio) — Copied AB's \\(14\\) m as \\(14\\) cm, leaving the \\(1\\) to \\(200\\) scale out of the working.",
        "remediation": "On a 1 : n scale, real length = map length × n and map length = real length ÷ n; both numbers are in the same unit, so change cm to m (÷ 100) or km (÷ 100 000) at the end."
      },
      {
        "misconceptionId": "G6-CONGRUENT:d17-C",
        "description": "Chose \\(3\\) cm",
        "rootCause": "Congruent and Similar Shapes Confused (Same Size or Only Same Shape) — Matched CD with BC, the side next to it, and found \\(6 ÷ 2 = 3\\); CD is opposite AB, not BC.",
        "remediation": "Congruent shapes match side for side and angle for angle, whatever their position. Similar shapes have the same angles but may differ in size. Match vertices in the order the names are written."
      },
      {
        "misconceptionId": "G6-OTHER:d17-D",
        "description": "Chose \\(10\\) cm",
        "rootCause": "Not Yet Grouped (Grade 6) — Added AB and BC, \\(14 + 6 = 20\\), and divided by \\(2\\), taking CD to be the two sides together.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "d18",
    "order": 18,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "In the figure, ABCD is reflected in the \\(x\\)-axis. What symmetry does A′B′C′D′ have?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 292 292\" width=\"292\" height=\"292\" role=\"img\" aria-label=\"A coordinate grid with x from −1 to 7 and y from −4 to 4; point A at (1, 1); point B at (5, 1); point C at (6, 3); point D at (2, 3); segment AB is drawn; segment BC is drawn; segment CD is drawn; segment DA is drawn.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with x from −1 to 7 and y from −4 to 4; point A at (1, 1); point B at (5, 1); point C at (6, 3); point D at (2, 3); segment AB is drawn; segment BC is drawn; segment CD is drawn; segment DA is drawn.</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"34\" x2=\"118\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"34\" x2=\"146\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"34\" x2=\"174\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"34\" x2=\"202\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"230\" y1=\"34\" x2=\"230\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"258\" y1=\"34\" x2=\"258\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"258\" x2=\"258\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"230\" x2=\"258\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"202\" x2=\"258\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"174\" x2=\"258\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"146\" x2=\"258\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"258\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"258\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"258\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"258\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"146\" x2=\"270\" y2=\"146\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"276,146 267,141 267,151\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"62\" y1=\"268\" x2=\"62\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"62,16 57,25 67,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"274\" y=\"166\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">x</text>\n<text class=\"axis-name\" x=\"72\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">y</text>\n<text class=\"xt\" x=\"34\" y=\"161\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"xt\" x=\"90\" y=\"161\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"118\" y=\"161\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"146\" y=\"161\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"xt\" x=\"174\" y=\"161\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"xt\" x=\"202\" y=\"161\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"xt\" x=\"230\" y=\"161\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"xt\" x=\"258\" y=\"161\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"yt\" x=\"57\" y=\"262\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−4</text>\n<text class=\"yt\" x=\"57\" y=\"234\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−3</text>\n<text class=\"yt\" x=\"57\" y=\"206\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"yt\" x=\"57\" y=\"178\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"yt\" x=\"57\" y=\"122\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"yt\" x=\"57\" y=\"94\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"57\" y=\"66\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"yt\" x=\"57\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"origin\" x=\"57\" y=\"161\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<line class=\"segment\" x1=\"90\" y1=\"118\" x2=\"202\" y2=\"118\" stroke=\"#1f2937\" stroke-width=\"2.5\"/>\n<line class=\"segment\" x1=\"202\" y1=\"118\" x2=\"230\" y2=\"62\" stroke=\"#1f2937\" stroke-width=\"2.5\"/>\n<line class=\"segment\" x1=\"230\" y1=\"62\" x2=\"118\" y2=\"62\" stroke=\"#1f2937\" stroke-width=\"2.5\"/>\n<line class=\"segment\" x1=\"118\" y1=\"62\" x2=\"90\" y2=\"118\" stroke=\"#1f2937\" stroke-width=\"2.5\"/>\n<circle class=\"pt\" id=\"pt-A\" cx=\"90\" cy=\"118\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"83\" y=\"136\" text-anchor=\"end\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">A</text>\n<circle class=\"pt\" id=\"pt-B\" cx=\"202\" cy=\"118\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"209\" y=\"136\" text-anchor=\"start\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">B</text>\n<circle class=\"pt\" id=\"pt-C\" cx=\"230\" cy=\"62\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"237\" y=\"54\" text-anchor=\"start\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">C</text>\n<circle class=\"pt\" id=\"pt-D\" cx=\"118\" cy=\"62\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"111\" y=\"54\" text-anchor=\"end\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">D</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(2\\) lines of symmetry, order \\(2\\)",
        "correct": false,
        "feedback": "Chose \\(2\\) lines of symmetry, order \\(2\\). Gave the parallelogram the symmetry of a rectangle, but it leans over, so a fold along either midline or either diagonal does not match: it has \\(0\\) lines of symmetry.",
        "misconceptionId": "G6-LINESYM:d18-A"
      },
      {
        "text": "\\(0\\) lines of symmetry, order \\(0\\)",
        "correct": false,
        "feedback": "Chose \\(0\\) lines of symmetry, order \\(0\\). Gave the number of lines of symmetry as the order, but every shape matches itself after a full turn, so an order is at least \\(1\\); the parallelogram matches itself after a half turn, so its order is \\(2\\).",
        "misconceptionId": "G6-ORDERROT:d18-B"
      },
      {
        "text": "\\(0\\) lines of symmetry, order \\(4\\)",
        "correct": false,
        "feedback": "Chose \\(0\\) lines of symmetry, order \\(4\\). Took the order as the number of vertices, as if the shape were a square; a parallelogram that is not a square matches itself only after a half turn, so its order is \\(2\\).",
        "misconceptionId": "G6-ORDERROT:d18-C"
      },
      {
        "text": "\\(0\\) lines of symmetry, order \\(2\\)",
        "correct": true,
        "feedback": "Correct. AB and DC are both level, with \\(5 − 1 = 4\\) and \\(6 − 2 = 4\\), so ABCD is a parallelogram that is not a rectangle or a rhombus. A reflection keeps lengths and angles, so A′B′C′D′ is the same parallelogram flipped over: no line of symmetry, and it matches itself after a half turn, order \\(2\\)."
      }
    ],
    "backward": "6Gs3, the properties of quadrilaterals, from earlier years, names the parallelogram from its parallel sides; its symmetry and a reflection on coordinates are new in this chapter.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-LINESYM:d18-A",
        "description": "Chose \\(2\\) lines of symmetry, order \\(2\\)",
        "rootCause": "Lines of Symmetry Miscounted (Folds That Match) — Gave the parallelogram the symmetry of a rectangle, but it leans over, so a fold along either midline or either diagonal does not match: it has \\(0\\) lines of symmetry.",
        "remediation": "A line of symmetry is a fold that lays one half exactly on the other. Test every fold through the centre: a regular polygon with n sides has n lines; a rectangle has 2; a parallelogram has none."
      },
      {
        "misconceptionId": "G6-ORDERROT:d18-B",
        "description": "Chose \\(0\\) lines of symmetry, order \\(0\\)",
        "rootCause": "Order of Rotational Symmetry Miscounted (Fits in a Full Turn) — Gave the number of lines of symmetry as the order, but every shape matches itself after a full turn, so an order is at least \\(1\\); the parallelogram matches itself after a half turn, so its order is \\(2\\).",
        "remediation": "The order counts how many times a shape fits onto itself in one full turn, including the full turn itself: order = 360° ÷ the smallest turn that fits. A shape that fits only after a full turn has order 1."
      },
      {
        "misconceptionId": "G6-ORDERROT:d18-C",
        "description": "Chose \\(0\\) lines of symmetry, order \\(4\\)",
        "rootCause": "Order of Rotational Symmetry Miscounted (Fits in a Full Turn) — Took the order as the number of vertices, as if the shape were a square; a parallelogram that is not a square matches itself only after a half turn, so its order is \\(2\\).",
        "remediation": "The order counts how many times a shape fits onto itself in one full turn, including the full turn itself: order = 360° ÷ the smallest turn that fits. A shape that fits only after a full turn has order 1."
      }
    ]
  },
  {
    "itemId": "d19",
    "order": 19,
    "cluster": "C1",
    "clusterName": "Triangles, quadrilaterals, circles and regular polygons",
    "question": "A line touches a circle, centre O, only at point P. Which statement is true?",
    "options": [
      {
        "text": "It is a tangent, and P lies in the interior of the circle",
        "correct": false,
        "feedback": "Chose It is a tangent, and P lies in the interior of the circle. Placed P inside because the line comes in to meet the circle there, but P is on the circumference, the boundary of the circle. A point on the boundary is not in the interior.",
        "misconceptionId": "G6-CIRCLE:d19-A"
      },
      {
        "text": "It meets radius OP at \\(90\\)°, and line OP is a mirror line for the circle and the line",
        "correct": true,
        "feedback": "Correct. A line that touches a circle at one point only is a tangent, and a tangent meets the radius OP at \\(90\\)°. Line OP passes through O, so a fold along it lays the circle on itself, and the tangent, at \\(90\\)° to the fold, lands on itself too: OP is a mirror line for both."
      },
      {
        "text": "It is a chord, as it meets the circumference at P",
        "correct": false,
        "feedback": "Chose It is a chord, as it meets the circumference at P. Called any line that meets the circle a chord, but a chord crosses the circle and has both ends on it; this line touches it at P alone, so it is a tangent.",
        "misconceptionId": "G6-CIRCLE:d19-C"
      },
      {
        "text": "It is a tangent, and it is a line of symmetry of the circle",
        "correct": false,
        "feedback": "Chose It is a tangent, and it is a line of symmetry of the circle. Took the touching line as a fold line, the way a diameter folds a circle, but a fold along a line outside the circle cannot lay the circle on itself. Only lines through O do that.",
        "misconceptionId": "G6-LINESYM:d19-D"
      }
    ],
    "backward": "Chapter 9 of this grade for \\(90\\)°; tangents and lines of symmetry are new in this chapter, as no Stage 6 source covers them.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-CIRCLE:d19-A",
        "description": "Chose It is a tangent, and P lies in the interior of the circle",
        "rootCause": "Circle Parts Confused (Radius, Diameter, Chord) — Placed P inside because the line comes in to meet the circle there, but P is on the circumference, the boundary of the circle.",
        "remediation": "A point on the boundary is not in the interior."
      },
      {
        "misconceptionId": "G6-CIRCLE:d19-C",
        "description": "Chose It is a chord, as it meets the circumference at P",
        "rootCause": "Circle Parts Confused (Radius, Diameter, Chord) — Called any line that meets the circle a chord, but a chord crosses the circle and has both ends on it; this line touches it at P alone, so it is a tangent.",
        "remediation": "A radius runs from the centre to the circle; a diameter goes right across through the centre and is twice the radius, the longest chord; a chord joins two points on the circle; a tangent touches it at one point."
      },
      {
        "misconceptionId": "G6-LINESYM:d19-D",
        "description": "Chose It is a tangent, and it is a line of symmetry of the circle",
        "rootCause": "Lines of Symmetry Miscounted (Folds That Match) — Took the touching line as a fold line, the way a diameter folds a circle, but a fold along a line outside the circle cannot lay the circle on itself.",
        "remediation": "Only lines through O do that."
      }
    ]
  },
  {
    "itemId": "d20",
    "order": 20,
    "cluster": "C4",
    "clusterName": "Translation and reflection",
    "question": "A(\\(−2\\), \\(3\\)), B(\\(4\\), \\(3\\)), C(\\(1\\), \\(7\\)) are translated down until A′ meets the \\(x\\)-axis. Which point is C′?",
    "options": [
      {
        "text": "(\\(1\\), \\(0\\))",
        "correct": false,
        "feedback": "Chose (\\(1\\), \\(0\\)). Put C on the \\(x\\)-axis as well, moving it \\(7\\) squares down. A translation moves every vertex the same amount, and A needs only \\(3\\): \\(7 − 3 = 4\\).",
        "misconceptionId": "G6-REFLECT:d20-A"
      },
      {
        "text": "(\\(1\\), \\(5\\))",
        "correct": false,
        "feedback": "Chose (\\(1\\), \\(5\\)). Measured A's distance to the \\(x\\)-axis by its \\(x\\)-coordinate, \\(2\\), and moved C down \\(2\\): \\(7 − 2 = 5\\). A(\\(−2\\), \\(3\\)) is \\(3\\) units above (\\(−2\\), \\(0\\)), so the move is \\(3\\) down.",
        "misconceptionId": "G6-REFLECT:d20-B"
      },
      {
        "text": "(\\(1\\), \\(4\\))",
        "correct": true,
        "feedback": "Correct. A(\\(−2\\), \\(3\\)) is \\(3\\) units from (\\(−2\\), \\(0\\)) on the \\(x\\)-axis, so the move is \\(3\\) squares down. Every vertex moves the same: \\(7 − 3 = 4\\), so C′ is (\\(1\\), \\(4\\))."
      },
      {
        "text": "(\\(−2\\), \\(7\\))",
        "correct": false,
        "feedback": "Chose (\\(−2\\), \\(7\\)). Shifted C \\(3\\) squares to the left, not down: \\(1 − 3 = −2\\). The move is down, so \\(x\\) stays \\(1\\) and \\(y\\) drops: \\(7 − 3 = 4\\).",
        "misconceptionId": "G6-SQUARE:d20-D"
      }
    ],
    "backward": "6Gp2, predicting where a polygon will be after one reflection, one translation or a \\(90\\)° rotation about a vertex, from earlier years, extended here to coordinates.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-REFLECT:d20-A",
        "description": "Chose (\\(1\\), \\(0\\))",
        "rootCause": "Reflection Rule Misapplied (Mirror Axis and Image Distance) — Put C on the \\(x\\)-axis as well, moving it \\(7\\) squares down.",
        "remediation": "A translation moves every vertex the same amount, and A needs only \\(3\\): \\(7 − 3 = 4\\)."
      },
      {
        "misconceptionId": "G6-REFLECT:d20-B",
        "description": "Chose (\\(1\\), \\(5\\))",
        "rootCause": "Reflection Rule Misapplied (Mirror Axis and Image Distance) — Measured A's distance to the \\(x\\)-axis by its \\(x\\)-coordinate, \\(2\\), and moved C down \\(2\\): \\(7 − 2 = 5\\).",
        "remediation": "A(\\(−2\\), \\(3\\)) is \\(3\\) units above (\\(−2\\), \\(0\\)), so the move is \\(3\\) down."
      },
      {
        "misconceptionId": "G6-SQUARE:d20-D",
        "description": "Chose (\\(−2\\), \\(7\\))",
        "rootCause": "Square Number Confused — Shifted C \\(3\\) squares to the left, not down: \\(1 − 3 = −2\\).",
        "remediation": "The move is down, so \\(x\\) stays \\(1\\) and \\(y\\) drops: \\(7 − 3 = 4\\)."
      }
    ]
  },
  {
    "itemId": "d21",
    "order": 21,
    "cluster": "C2",
    "clusterName": "Symmetry and congruence",
    "question": "Rectangle ABCD has A(\\(1\\), \\(1\\)), B(\\(5\\), \\(1\\)), C(\\(5\\), \\(3\\)) and D(\\(1\\), \\(3\\)). Which rectangle is congruent to it?",
    "options": [
      {
        "text": "a rectangle \\(5\\) units by \\(3\\) units",
        "correct": false,
        "feedback": "Chose a rectangle \\(5\\) units by \\(3\\) units. Read the lengths from the origin, taking B's \\(x\\)-coordinate \\(5\\) and C's \\(y\\)-coordinate \\(3\\), instead of the distances between the points: AB = \\(5 − 1 = 4\\) and BC = \\(3 − 1 = 2\\).",
        "misconceptionId": "G6-GRIDDIST:d21-A"
      },
      {
        "text": "a rectangle \\(2\\) units by \\(4\\) units",
        "correct": true,
        "feedback": "Correct. AB = \\(5 − 1 = 4\\) units and BC = \\(3 − 1 = 2\\) units, and a rectangle \\(2\\) units by \\(4\\) units is the same rectangle turned, so it is congruent."
      },
      {
        "text": "a rectangle \\(8\\) units by \\(4\\) units",
        "correct": false,
        "feedback": "Chose a rectangle \\(8\\) units by \\(4\\) units. Picked the rectangle of the same shape at twice the size, \\(4 × 2 = 8\\) and \\(2 × 2 = 4\\); an enlargement is similar, not congruent.",
        "misconceptionId": "G6-ENLARGE:d21-C"
      },
      {
        "text": "a rectangle \\(6\\) units by \\(2\\) units",
        "correct": false,
        "feedback": "Chose a rectangle \\(6\\) units by \\(2\\) units. Added the \\(x\\)-coordinates instead of subtracting them, \\(5 + 1 = 6\\), though BC = \\(3 − 1 = 2\\) was found correctly; AB = \\(5 − 1 = 4\\).",
        "misconceptionId": "G6-OPSWAP:d21-D"
      }
    ],
    "backward": "Chapter 8 of this grade for reading the coordinates; the distance between two points and congruence are new in this chapter.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-GRIDDIST:d21-A",
        "description": "Chose a rectangle \\(5\\) units by \\(3\\) units",
        "rootCause": "Distance Across an Axis Found by Subtracting (Coordinate Distance) — Read the lengths from the origin, taking B's \\(x\\)-coordinate \\(5\\) and C's \\(y\\)-coordinate \\(3\\), instead of the distances between the points: AB = \\(5 − 1 = 4\\) and BC = \\(3 − 1 = 2\\).",
        "remediation": "When two points with one coordinate in common lie on opposite sides of an axis, add their distances from it; count the gaps, not the grid lines."
      },
      {
        "misconceptionId": "G6-ENLARGE:d21-C",
        "description": "Chose a rectangle \\(8\\) units by \\(4\\) units",
        "rootCause": "Enlargement Done Wrongly (Every Length Multiplied, Angles Kept) — Picked the rectangle of the same shape at twice the size, \\(4 × 2 = 8\\) and \\(2 × 2 = 4\\); an enlargement is similar, not congruent.",
        "remediation": "An enlargement by scale factor k multiplies every length (and every coordinate, from the origin) by k and keeps every angle: the image is similar, not congruent."
      },
      {
        "misconceptionId": "G6-OPSWAP:d21-D",
        "description": "Chose a rectangle \\(6\\) units by \\(2\\) units",
        "rootCause": "Wrong Operation Substituted — Added the \\(x\\)-coordinates instead of subtracting them, \\(5 + 1 = 6\\), though BC = \\(3 − 1 = 2\\) was found correctly; AB = \\(5 − 1 = 4\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "d22",
    "order": 22,
    "cluster": "C5",
    "clusterName": "Rotation and enlargement",
    "question": "Find P′Q′ when P(\\(−3\\), \\(2\\)) and Q(\\(2\\), \\(2\\)) are enlarged by scale factor \\(3\\) from the origin.",
    "options": [
      {
        "text": "P′Q′ = \\(15\\) units",
        "correct": true,
        "feedback": "Correct. P′ is (\\(−9\\), \\(6\\)), since \\(−3 × 3 = −9\\) and \\(2 × 3 = 6\\), and Q′ is (\\(6\\), \\(6\\)); they share \\(y = 6\\) and lie either side of the \\(y\\)-axis, so P′Q′ = \\(9 + 6 = 15\\) units."
      },
      {
        "text": "P′Q′ = \\(5\\) units",
        "correct": false,
        "feedback": "Chose P′Q′ = \\(5\\) units. Found PQ = \\(3 + 2 = 5\\) and kept it, as if the image were congruent; enlarging by scale factor \\(3\\) makes P′Q′ three times as long, \\(5 × 3 = 15\\).",
        "misconceptionId": "G6-ENLARGE:d22-B"
      },
      {
        "text": "P′Q′ = \\(3\\) units",
        "correct": false,
        "feedback": "Chose P′Q′ = \\(3\\) units. Found P′(\\(−9\\), \\(6\\)) and Q′(\\(6\\), \\(6\\)) and subtracted the sizes, \\(9 − 6 = 3\\); the points are on opposite sides of the \\(y\\)-axis, so the distance is \\(9 + 6 = 15\\).",
        "misconceptionId": "G6-REFLECT:d22-C"
      },
      {
        "text": "P′Q′ = \\(9\\) units",
        "correct": false,
        "feedback": "Chose P′Q′ = \\(9\\) units. Measured only from the \\(y\\)-axis out to P′, \\(9\\) units, as if the distance started at the origin; the distance runs between P′ and Q′, across the \\(y\\)-axis, \\(9 + 6 = 15\\) units.",
        "misconceptionId": "G6-REFLECT:d22-D"
      }
    ],
    "backward": "New in this chapter; no Stage 6 source covers enlargement, and the distance across zero is from earlier in this chapter.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-ENLARGE:d22-B",
        "description": "Chose P′Q′ = \\(5\\) units",
        "rootCause": "Enlargement Done Wrongly (Every Length Multiplied, Angles Kept) — Found PQ = \\(3 + 2 = 5\\) and kept it, as if the image were congruent; enlarging by scale factor \\(3\\) makes P′Q′ three times as long, \\(5 × 3 = 15\\).",
        "remediation": "An enlargement by scale factor k multiplies every length (and every coordinate, from the origin) by k and keeps every angle: the image is similar, not congruent."
      },
      {
        "misconceptionId": "G6-REFLECT:d22-C",
        "description": "Chose P′Q′ = \\(3\\) units",
        "rootCause": "Reflection Rule Misapplied (Mirror Axis and Image Distance) — Found P′(\\(−9\\), \\(6\\)) and Q′(\\(6\\), \\(6\\)) and subtracted the sizes, \\(9 − 6 = 3\\); the points are on opposite sides of the \\(y\\)-axis, so the distance is \\(9 + 6 = 15\\).",
        "remediation": "In the x-axis keep x and change the sign of y; in the y-axis change the sign of x and keep y. The image is as far beyond the mirror as the point is in front of it."
      },
      {
        "misconceptionId": "G6-REFLECT:d22-D",
        "description": "Chose P′Q′ = \\(9\\) units",
        "rootCause": "Reflection Rule Misapplied (Mirror Axis and Image Distance) — Measured only from the \\(y\\)-axis out to P′, \\(9\\) units, as if the distance started at the origin; the distance runs between P′ and Q′, across the \\(y\\)-axis, \\(9 + 6 = 15\\) units.",
        "remediation": "In the x-axis keep x and change the sign of y; in the y-axis change the sign of x and keep y. The image is as far beyond the mirror as the point is in front of it."
      }
    ]
  },
  {
    "itemId": "d23",
    "order": 23,
    "cluster": "C3",
    "clusterName": "Maps, plans and distance on a grid",
    "question": "In the figure, P is translated \\(3\\) squares right. How far is P′ from Q?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 404 404\" width=\"404\" height=\"404\" role=\"img\" aria-label=\"A coordinate grid with x from −6 to 6 and y from −6 to 6; point P is plotted at a grid point, for its coordinates to be read from the picture; point Q is plotted at a grid point, for its coordinates to be read from the picture.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with x from −6 to 6 and y from −6 to 6; point P is plotted at a grid point, for its coordinates to be read from the picture; point Q is plotted at a grid point, for its coordinates to be read from the picture.</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"34\" x2=\"118\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"34\" x2=\"146\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"34\" x2=\"174\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"34\" x2=\"202\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"230\" y1=\"34\" x2=\"230\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"258\" y1=\"34\" x2=\"258\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"286\" y1=\"34\" x2=\"286\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"314\" y1=\"34\" x2=\"314\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"342\" y1=\"34\" x2=\"342\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"370\" y1=\"34\" x2=\"370\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"370\" x2=\"370\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"342\" x2=\"370\" y2=\"342\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"314\" x2=\"370\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"286\" x2=\"370\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"258\" x2=\"370\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"230\" x2=\"370\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"202\" x2=\"370\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"174\" x2=\"370\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"146\" x2=\"370\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"370\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"370\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"370\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"370\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"202\" x2=\"382\" y2=\"202\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"388,202 379,197 379,207\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"202\" y1=\"380\" x2=\"202\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"202,16 197,25 207,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"386\" y=\"222\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">x</text>\n<text class=\"axis-name\" x=\"212\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">y</text>\n<text class=\"xt\" x=\"34\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−6</text>\n<text class=\"xt\" x=\"62\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−5</text>\n<text class=\"xt\" x=\"90\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−4</text>\n<text class=\"xt\" x=\"118\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−3</text>\n<text class=\"xt\" x=\"146\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"xt\" x=\"174\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"xt\" x=\"230\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"258\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"286\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"xt\" x=\"314\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"xt\" x=\"342\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"xt\" x=\"370\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"yt\" x=\"197\" y=\"374\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−6</text>\n<text class=\"yt\" x=\"197\" y=\"346\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−5</text>\n<text class=\"yt\" x=\"197\" y=\"318\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−4</text>\n<text class=\"yt\" x=\"197\" y=\"290\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−3</text>\n<text class=\"yt\" x=\"197\" y=\"262\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"yt\" x=\"197\" y=\"234\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"yt\" x=\"197\" y=\"178\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"yt\" x=\"197\" y=\"150\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"197\" y=\"122\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"yt\" x=\"197\" y=\"94\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"197\" y=\"66\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"yt\" x=\"197\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"origin\" x=\"197\" y=\"217\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<circle class=\"pt\" id=\"pt-P\" cx=\"62\" cy=\"286\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"69\" y=\"278\" text-anchor=\"start\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">P</text>\n<circle class=\"pt\" id=\"pt-Q\" cx=\"370\" cy=\"286\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"377\" y=\"278\" text-anchor=\"start\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">Q</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(4\\) units",
        "correct": false,
        "feedback": "Chose \\(4\\) units. Found P′ at (\\(−2\\), \\(−3\\)) but subtracted the sizes, \\(6 − 2 = 4\\), as if P′ and Q were on the same side of the \\(y\\)-axis.",
        "misconceptionId": "G6-REFLECT:d23-A"
      },
      {
        "text": "\\(14\\) units",
        "correct": false,
        "feedback": "Chose \\(14\\) units. Moved P \\(3\\) squares left instead of right, to (\\(−8\\), \\(−3\\)), and then counted \\(8 + 6 = 14\\) across to Q.",
        "misconceptionId": "G6-TRANSLATE:d23-B"
      },
      {
        "text": "\\(8\\) units",
        "correct": true,
        "feedback": "Correct. P is (\\(−5\\), \\(−3\\)) and Q is (\\(6\\), \\(−3\\)). Moving \\(3\\) squares right adds \\(3\\) to \\(x\\): \\(−5 + 3 = −2\\), so P′ is (\\(−2\\), \\(−3\\)). From \\(−2\\) to \\(0\\) is \\(2\\) units and from \\(0\\) to \\(6\\) is \\(6\\) more: \\(2 + 6 = 8\\) units."
      },
      {
        "text": "\\(11\\) units",
        "correct": false,
        "feedback": "Chose \\(11\\) units. Measured from P itself, \\(5 + 6 = 11\\), and left the translation out, though the question asks about P′.",
        "misconceptionId": "G6-WRONGQ:d23-D"
      }
    ],
    "backward": "A difference across zero is from Chapter 2 of this grade; coordinates are from Chapter 8 of this grade.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-REFLECT:d23-A",
        "description": "Chose \\(4\\) units",
        "rootCause": "Reflection Rule Misapplied (Mirror Axis and Image Distance) — Found P′ at (\\(−2\\), \\(−3\\)) but subtracted the sizes, \\(6 − 2 = 4\\), as if P′ and Q were on the same side of the \\(y\\)-axis.",
        "remediation": "In the x-axis keep x and change the sign of y; in the y-axis change the sign of x and keep y. The image is as far beyond the mirror as the point is in front of it."
      },
      {
        "misconceptionId": "G6-TRANSLATE:d23-B",
        "description": "Chose \\(14\\) units",
        "rootCause": "Translation Moved the Wrong Coordinate or Way — Moved P \\(3\\) squares left instead of right, to (\\(−8\\), \\(−3\\)), and then counted \\(8 + 6 = 14\\) across to Q.",
        "remediation": "Left and right change x; up and down change y. To find the object from its image, undo the move: go the same distances the opposite way."
      },
      {
        "misconceptionId": "G6-WRONGQ:d23-D",
        "description": "Chose \\(11\\) units",
        "rootCause": "Wrong Value Reported — Measured from P itself, \\(5 + 6 = 11\\), and left the translation out, though the question asks about P′.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      }
    ]
  },
  {
    "itemId": "d24",
    "order": 24,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "P(\\(3\\), \\(−4\\)) is reflected in the \\(x\\)-axis. Find PP′. Which line contains the first mistake? Line \\(1\\): Reflecting in the \\(x\\)-axis keeps \\(x\\) and changes the sign of \\(y\\). Line \\(2\\): So P′ is (\\(3\\), \\(4\\)). Line \\(3\\): PP′ = \\(4 − 4 = 0\\) units. Line \\(4\\): So P and P′ are \\(0\\) units apart.",
    "options": [
      {
        "text": "Line \\(1\\): Reflecting in the \\(x\\)-axis keeps \\(x\\) and changes the sign of \\(y\\)",
        "correct": false,
        "feedback": "Chose Line \\(1\\): Reflecting in the \\(x\\)-axis keeps \\(x\\) and changes the sign of \\(y\\). Expected the \\(x\\)-axis to change \\(x\\), which is the \\(y\\)-axis rule; a reflection in the \\(x\\)-axis keeps \\(x = 3\\) and turns \\(−4\\) into \\(4\\), so Line \\(1\\) is right.",
        "misconceptionId": "G6-REFLECT:d24-A"
      },
      {
        "text": "Line \\(2\\): So P′ is (\\(3\\), \\(4\\))",
        "correct": false,
        "feedback": "Chose Line \\(2\\): So P′ is (\\(3\\), \\(4\\)). Expected both coordinates to change, giving (\\(−3\\), \\(4\\)), but that is a half turn about the origin; one reflection in the \\(x\\)-axis changes only \\(y\\), so (\\(3\\), \\(4\\)) is right.",
        "misconceptionId": "G6-REFLECT:d24-B"
      },
      {
        "text": "Line \\(4\\): So P and P′ are \\(0\\) units apart",
        "correct": false,
        "feedback": "Chose Line \\(4\\): So P and P′ are \\(0\\) units apart. Blamed the last line for the impossible answer, but Line \\(4\\) only repeats what Line \\(3\\) gave; the first wrong line is the one that made the \\(0\\).",
        "misconceptionId": "G6-INCOMPLETE:d24-C"
      },
      {
        "text": "Line \\(3\\): PP′ = \\(4 − 4 = 0\\) units",
        "correct": true,
        "feedback": "Correct. P is \\(4\\) units below the \\(x\\)-axis and P′ is \\(4\\) units above it, so the distance across the axis is \\(4 + 4 = 8\\) units; Line \\(3\\) subtracted the two sizes instead, and Lines \\(1\\) and \\(2\\) are right."
      }
    ],
    "backward": "The distance across the \\(x\\)-axis uses the negative coordinates of Chapter 2 of this grade; a reflection in an axis is new in this chapter.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-REFLECT:d24-A",
        "description": "Chose Line \\(1\\): Reflecting in the \\(x\\)-axis keeps \\(x\\) and changes the sign of \\(y\\)",
        "rootCause": "Reflection Rule Misapplied (Mirror Axis and Image Distance) — Expected the \\(x\\)-axis to change \\(x\\), which is the \\(y\\)-axis rule; a reflection in the \\(x\\)-axis keeps \\(x = 3\\) and turns \\(−4\\) into \\(4\\), so Line \\(1\\) is right.",
        "remediation": "In the x-axis keep x and change the sign of y; in the y-axis change the sign of x and keep y. The image is as far beyond the mirror as the point is in front of it."
      },
      {
        "misconceptionId": "G6-REFLECT:d24-B",
        "description": "Chose Line \\(2\\): So P′ is (\\(3\\), \\(4\\))",
        "rootCause": "Reflection Rule Misapplied (Mirror Axis and Image Distance) — Expected both coordinates to change, giving (\\(−3\\), \\(4\\)), but that is a half turn about the origin; one reflection in the \\(x\\)-axis changes only \\(y\\), so (\\(3\\), \\(4\\)) is right.",
        "remediation": "In the x-axis keep x and change the sign of y; in the y-axis change the sign of x and keep y. The image is as far beyond the mirror as the point is in front of it."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:d24-C",
        "description": "Chose Line \\(4\\): So P and P′ are \\(0\\) units apart",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Blamed the last line for the impossible answer, but Line \\(4\\) only repeats what Line \\(3\\) gave; the first wrong line is the one that made the \\(0\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  }
];

const recheckItems = [
  {
    "itemId": "r1",
    "order": 1,
    "cluster": "C1",
    "clusterName": "Triangles, quadrilaterals, circles and regular polygons",
    "question": "A closed shape: \\(7\\) equal straight sides, unequal angles. Which line contains the first mistake? Line \\(1\\): It is closed and its sides are straight, so it is a polygon. Line \\(2\\): All \\(7\\) sides are equal, so it is a regular polygon. Line \\(3\\): A polygon with \\(7\\) sides is a heptagon. Line \\(4\\): So the shape is a regular heptagon.",
    "options": [
      {
        "text": "Line \\(1\\) (it is a polygon)",
        "correct": false,
        "feedback": "Chose Line \\(1\\) (it is a polygon). Expected a polygon to need equal angles, and the angles here differ, but any closed shape made of straight sides is a polygon. Line \\(1\\) is right.",
        "misconceptionId": "G6-POLYNAME:r1-A"
      },
      {
        "text": "Line \\(4\\) (a regular heptagon)",
        "correct": false,
        "feedback": "Chose Line \\(4\\) (a regular heptagon). Found the false word regular in the conclusion and marked that line, yet the claim was first made in Line \\(2\\) and Line \\(4\\) only carries it on. Line \\(2\\) holds the first mistake.",
        "misconceptionId": "G6-POLYNAME:r1-B"
      },
      {
        "text": "Line \\(3\\) (it is a heptagon)",
        "correct": false,
        "feedback": "Chose Line \\(3\\) (it is a heptagon). Named a \\(7\\)-sided polygon one side off, as a hexagon, and so judged the name heptagon wrong, but hepta means seven. Line \\(3\\) is right.",
        "misconceptionId": "G6-POLYNAME:r1-C"
      },
      {
        "text": "Line \\(2\\) (it is regular)",
        "correct": true,
        "feedback": "Correct. Regular needs equal sides AND equal angles; these angles are unequal, so equal sides alone do not make the shape regular. Line \\(2\\) is the first wrong line, and the shape is an irregular heptagon."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the first wrong line in a worked naming of a quadrilateral.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-POLYNAME:r1-A",
        "description": "Chose Line \\(1\\) (it is a polygon)",
        "rootCause": "Polygon Named by the Wrong Number of Sides — Expected a polygon to need equal angles, and the angles here differ, but any closed shape made of straight sides is a polygon.",
        "remediation": "Line \\(1\\) is right."
      },
      {
        "misconceptionId": "G6-POLYNAME:r1-B",
        "description": "Chose Line \\(4\\) (a regular heptagon)",
        "rootCause": "Polygon Named by the Wrong Number of Sides — Found the false word regular in the conclusion and marked that line, yet the claim was first made in Line \\(2\\) and Line \\(4\\) only carries it on.",
        "remediation": "Line \\(2\\) holds the first mistake."
      },
      {
        "misconceptionId": "G6-POLYNAME:r1-C",
        "description": "Chose Line \\(3\\) (it is a heptagon)",
        "rootCause": "Polygon Named by the Wrong Number of Sides — Named a \\(7\\)-sided polygon one side off, as a hexagon, and so judged the name heptagon wrong, but hepta means seven.",
        "remediation": "Line \\(3\\) is right."
      }
    ]
  },
  {
    "itemId": "r2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Translation and reflection",
    "question": "ΔPQX: P(\\(−5\\), \\(1\\)), Q(\\(−2\\), \\(1\\)), X(\\(−2\\), \\(4\\)), reflected in the \\(y\\)-axis. Which line contains the first mistake? Line \\(1\\): In the \\(y\\)-axis, each \\(x\\)-coordinate changes sign. Line \\(2\\): P′ is (\\(5\\), \\(1\\)) and Q′ is (\\(−2\\), \\(1\\)). Line \\(3\\): X′ is (\\(2\\), \\(4\\)). Line \\(4\\): P′Q′ is \\(3\\) units long, the same as PQ.",
    "options": [
      {
        "text": "Line \\(1\\): In the \\(y\\)-axis, each \\(x\\)-coordinate changes sign.",
        "correct": false,
        "feedback": "Chose Line \\(1\\): In the \\(y\\)-axis, each \\(x\\)-coordinate changes sign. Expected the \\(y\\)-axis to change the \\(y\\)-coordinate, going by its name. Line \\(1\\) is right: the \\(y\\)-axis is an upright mirror, so points flip left and right and \\(x\\) changes sign.",
        "misconceptionId": "G6-REFLECT:r2-A"
      },
      {
        "text": "Line \\(2\\): P′ is (\\(5\\), \\(1\\)) and Q′ is (\\(−2\\), \\(1\\)).",
        "correct": true,
        "feedback": "Correct. Line \\(2\\) changes the sign of P's \\(x\\) but copies Q unchanged: Q(\\(−2\\), \\(1\\)) reflects to Q′(\\(2\\), \\(1\\)), not (\\(−2\\), \\(1\\)). Line \\(1\\) is right, so Line \\(2\\) is the first mistake."
      },
      {
        "text": "Line \\(3\\): X′ is (\\(2\\), \\(4\\)).",
        "correct": false,
        "feedback": "Chose Line \\(3\\): X′ is (\\(2\\), \\(4\\)). Checked Line \\(3\\) against the Q′ of Line \\(2\\): X is straight above Q, so X′ should be straight above Q′, and (\\(2\\), \\(4\\)) is not. The clash is real, but X(\\(−2\\), \\(4\\)) does reflect to (\\(2\\), \\(4\\)); the fault is in Line \\(2\\).",
        "misconceptionId": "G6-REFLECT:r2-C"
      },
      {
        "text": "Line \\(4\\): P′Q′ is \\(3\\) units long, the same as PQ.",
        "correct": false,
        "feedback": "Chose Line \\(4\\): P′Q′ is \\(3\\) units long, the same as PQ. Measured P′Q′ from the points in Line \\(2\\), \\(5 + 2 = 7\\) units, and blamed Line \\(4\\). With the true Q′(\\(2\\), \\(1\\)), P′Q′ is \\(5 − 2 = 3\\) units, the same as PQ; the first mistake is in Line \\(2\\).",
        "misconceptionId": "G6-STEP:r2-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the first wrong line in a worked reflection.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-REFLECT:r2-A",
        "description": "Chose Line \\(1\\): In the \\(y\\)-axis, each \\(x\\)-coordinate changes sign.",
        "rootCause": "Reflection Rule Misapplied (Mirror Axis and Image Distance) — Expected the \\(y\\)-axis to change the \\(y\\)-coordinate, going by its name.",
        "remediation": "Line \\(1\\) is right: the \\(y\\)-axis is an upright mirror, so points flip left and right and \\(x\\) changes sign."
      },
      {
        "misconceptionId": "G6-REFLECT:r2-C",
        "description": "Chose Line \\(3\\): X′ is (\\(2\\), \\(4\\)).",
        "rootCause": "Reflection Rule Misapplied (Mirror Axis and Image Distance) — Checked Line \\(3\\) against the Q′ of Line \\(2\\): X is straight above Q, so X′ should be straight above Q′, and (\\(2\\), \\(4\\)) is not.",
        "remediation": "The clash is real, but X(\\(−2\\), \\(4\\)) does reflect to (\\(2\\), \\(4\\)); the fault is in Line \\(2\\)."
      },
      {
        "misconceptionId": "G6-STEP:r2-D",
        "description": "Chose Line \\(4\\): P′Q′ is \\(3\\) units long, the same as PQ.",
        "rootCause": "Error Location Misidentified — Measured P′Q′ from the points in Line \\(2\\), \\(5 + 2 = 7\\) units, and blamed Line \\(4\\).",
        "remediation": "With the true Q′(\\(2\\), \\(1\\)), P′Q′ is \\(5 − 2 = 3\\) units, the same as PQ; the first mistake is in Line \\(2\\)."
      }
    ]
  },
  {
    "itemId": "r3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Symmetry and congruence",
    "question": "ΔABC has A(\\(−2\\), \\(0\\)), B(\\(2\\), \\(0\\)), C(\\(−2\\), \\(3\\)); ΔLMN has L(\\(0\\), \\(1\\)), M(\\(0\\), \\(5\\)), N(\\(3\\), \\(1\\)). Are the triangles congruent?",
    "options": [
      {
        "text": "No: AB is \\(0\\) units long but LM is \\(4\\) units long",
        "correct": false,
        "feedback": "Chose No: AB is \\(0\\) units long but LM is \\(4\\) units long. Dropped the minus sign of A's \\(x\\)-coordinate and subtracted \\(2 − 2 = 0\\); across zero AB = \\(2 + 2 = 4\\) units, the same as LM.",
        "misconceptionId": "G6-GRIDDIST:r3-A"
      },
      {
        "text": "Yes: both are triangles with a right angle",
        "correct": false,
        "feedback": "Chose Yes: both are triangles with a right angle. Matched the right angle only; a triangle with sides of \\(6\\) units and \\(8\\) units at a right angle also has one, and it is not congruent to ABC.",
        "misconceptionId": "G6-CONGRUENT:r3-B"
      },
      {
        "text": "Yes: each has a \\(4\\)-unit side and a \\(3\\)-unit side meeting at a right angle",
        "correct": true,
        "feedback": "Correct. AB = \\(2 + 2 = 4\\) units across zero and AC = \\(3 − 0 = 3\\) units, meeting at a right angle at A; LM = \\(5 − 1 = 4\\) units and LN = \\(3 − 0 = 3\\) units, meeting at a right angle at L, so the triangles are congruent."
      },
      {
        "text": "No: LMN is turned a different way from ABC",
        "correct": false,
        "feedback": "Chose No: LMN is turned a different way from ABC. Took a turned copy to be a different shape; congruence ignores position and direction, and both triangles have a \\(4\\)-unit side and a \\(3\\)-unit side at a right angle.",
        "misconceptionId": "G6-ROTATE:r3-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the rectangle congruent to rectangle ABCD.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-GRIDDIST:r3-A",
        "description": "Chose No: AB is \\(0\\) units long but LM is \\(4\\) units long",
        "rootCause": "Distance Across an Axis Found by Subtracting (Coordinate Distance) — Dropped the minus sign of A's \\(x\\)-coordinate and subtracted \\(2 − 2 = 0\\); across zero AB = \\(2 + 2 = 4\\) units, the same as LM.",
        "remediation": "When two points with one coordinate in common lie on opposite sides of an axis, add their distances from it; count the gaps, not the grid lines."
      },
      {
        "misconceptionId": "G6-CONGRUENT:r3-B",
        "description": "Chose Yes: both are triangles with a right angle",
        "rootCause": "Congruent and Similar Shapes Confused (Same Size or Only Same Shape) — Matched the right angle only; a triangle with sides of \\(6\\) units and \\(8\\) units at a right angle also has one, and it is not congruent to ABC.",
        "remediation": "Congruent shapes match side for side and angle for angle, whatever their position. Similar shapes have the same angles but may differ in size. Match vertices in the order the names are written."
      },
      {
        "misconceptionId": "G6-ROTATE:r3-D",
        "description": "Chose No: LMN is turned a different way from ABC",
        "rootCause": "Rotation Turned the Wrong Way or About the Wrong Centre — Took a turned copy to be a different shape; congruence ignores position and direction, and both triangles have a \\(4\\)-unit side and a \\(3\\)-unit side at a right angle.",
        "remediation": "Clockwise follows a clock's hands. About the origin, a quarter turn clockwise sends (x, y) to (y, −x), anticlockwise to (−y, x), and a half turn to (−x, −y). About a vertex, turn the steps from that vertex."
      }
    ]
  },
  {
    "itemId": "r4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Rotation and enlargement",
    "question": "ΔABC is rotated \\(90\\)° clockwise about the origin. Which line contains the first mistake? Line \\(1\\): A(\\(1\\), \\(3\\)) goes to A′(\\(3\\), \\(−1\\)). Line \\(2\\): B(\\(4\\), \\(3\\)) goes to B′(\\(−3\\), \\(4\\)). Line \\(3\\): C(\\(4\\), \\(1\\)) goes to C′(\\(1\\), \\(−4\\)). Line \\(4\\): A rotation keeps lengths, so A′B′ = AB = \\(3\\) units.",
    "options": [
      {
        "text": "Line \\(2\\), B′",
        "correct": true,
        "feedback": "Correct. A quarter turn clockwise takes B(\\(4\\), \\(3\\)), \\(4\\) units right and \\(3\\) units up, to \\(4\\) units down and \\(3\\) units right, so B′ is (\\(3\\), \\(−4\\)); Line \\(2\\) swapped the coordinates but changed the sign of the wrong one, which is the anticlockwise turn. Lines \\(3\\) and \\(4\\) are right."
      },
      {
        "text": "Line \\(1\\), A′",
        "correct": false,
        "feedback": "Chose Line \\(1\\), A′. Took the quarter turn for a half turn and expected A′(\\(−1\\), \\(−3\\)); a \\(90\\)° clockwise turn swaps the coordinates and makes the new \\(y\\) the opposite of \\(1\\), so A′(\\(3\\), \\(−1\\)) is right.",
        "misconceptionId": "G6-ROTATE:r4-B"
      },
      {
        "text": "Line \\(3\\), C′",
        "correct": false,
        "feedback": "Chose Line \\(3\\), C′. Accepted B′(\\(−3\\), \\(4\\)) and expected C′ to share its \\(x\\)-coordinate, because B and C share \\(x = 4\\); but C(\\(4\\), \\(1\\)) turns clockwise to C′(\\(1\\), \\(−4\\)), so Line \\(3\\) is right and the fault is in Line \\(2\\).",
        "misconceptionId": "G6-ROTATE:r4-C"
      },
      {
        "text": "Line \\(4\\), A′B′",
        "correct": false,
        "feedback": "Chose Line \\(4\\), A′B′. Checked Line \\(4\\) against the faulty B′(\\(−3\\), \\(4\\)), which is not level with A′(\\(3\\), \\(−1\\)), so A′B′ = \\(3\\) units looked wrong; but a rotation does keep lengths, and the first mistake is Line \\(2\\).",
        "misconceptionId": "G6-STEP:r4-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the first mistake in a worked \\(90\\)° rotation.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-ROTATE:r4-B",
        "description": "Chose Line \\(1\\), A′",
        "rootCause": "Rotation Turned the Wrong Way or About the Wrong Centre — Took the quarter turn for a half turn and expected A′(\\(−1\\), \\(−3\\)); a \\(90\\)° clockwise turn swaps the coordinates and makes the new \\(y\\) the opposite of \\(1\\), so A′(\\(3\\), \\(−1\\)) is right.",
        "remediation": "Clockwise follows a clock's hands. About the origin, a quarter turn clockwise sends (x, y) to (y, −x), anticlockwise to (−y, x), and a half turn to (−x, −y). About a vertex, turn the steps from that vertex."
      },
      {
        "misconceptionId": "G6-ROTATE:r4-C",
        "description": "Chose Line \\(3\\), C′",
        "rootCause": "Rotation Turned the Wrong Way or About the Wrong Centre — Accepted B′(\\(−3\\), \\(4\\)) and expected C′ to share its \\(x\\)-coordinate, because B and C share \\(x = 4\\); but C(\\(4\\), \\(1\\)) turns clockwise to C′(\\(1\\), \\(−4\\)), so Line \\(3\\) is right and the fault is in Line \\(2\\).",
        "remediation": "Clockwise follows a clock's hands. About the origin, a quarter turn clockwise sends (x, y) to (y, −x), anticlockwise to (−y, x), and a half turn to (−x, −y). About a vertex, turn the steps from that vertex."
      },
      {
        "misconceptionId": "G6-STEP:r4-D",
        "description": "Chose Line \\(4\\), A′B′",
        "rootCause": "Error Location Misidentified — Checked Line \\(4\\) against the faulty B′(\\(−3\\), \\(4\\)), which is not level with A′(\\(3\\), \\(−1\\)), so A′B′ = \\(3\\) units looked wrong; but a rotation does keep lengths, and the first mistake is Line \\(2\\).",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      }
    ]
  },
  {
    "itemId": "r5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Maps, plans and distance on a grid",
    "question": "Well at (\\(3\\), \\(−4\\)), tower at (\\(3\\), \\(7\\)). Which line contains the first mistake? Line \\(1\\): Both have \\(x = 3\\), so the distance runs up and down. Line \\(2\\): The well is \\(4\\) units below the \\(x\\)-axis. Line \\(3\\): The tower is \\(7\\) units above it, so the gap is \\(7 − 4 = 3\\) units. Line \\(4\\): So the well and the tower are \\(3\\) units apart.",
    "options": [
      {
        "text": "Line \\(3\\) \\((7 − 4)\\)",
        "correct": true,
        "feedback": "Correct. The \\(x\\)-axis lies between the well and the tower, so the two parts add: \\(4 + 7 = 11\\) units. Line \\(3\\) subtracted the sizes instead."
      },
      {
        "text": "Line \\(2\\) (\\(4\\) units below)",
        "correct": false,
        "feedback": "Chose Line \\(2\\) (\\(4\\) units below). Read \\(−4\\) as \\(4\\) units above the axis, but a negative \\(y\\)-coordinate lies below the \\(x\\)-axis, so Line \\(2\\) is right.",
        "misconceptionId": "G6-REFLECT:r5-B"
      },
      {
        "text": "Line \\(1\\) (up and down)",
        "correct": false,
        "feedback": "Chose Line \\(1\\) (up and down). Expected a shared \\(y\\) for every distance, but a shared \\(x\\)-coordinate puts both points on one vertical line, so measuring up and down is right.",
        "misconceptionId": "G6-GRIDDIST:r5-C"
      },
      {
        "text": "Line \\(4\\) (\\(3\\) units apart)",
        "correct": false,
        "feedback": "Chose Line \\(4\\) (\\(3\\) units apart). Picked the final line because its answer looked too small, but it only repeats Line \\(3\\); the subtraction that caused it sits one line higher.",
        "misconceptionId": "G6-INCOMPLETE:r5-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the first wrong line in a worked distance across zero.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-REFLECT:r5-B",
        "description": "Chose Line \\(2\\) (\\(4\\) units below)",
        "rootCause": "Reflection Rule Misapplied (Mirror Axis and Image Distance) — Read \\(−4\\) as \\(4\\) units above the axis, but a negative \\(y\\)-coordinate lies below the \\(x\\)-axis, so Line \\(2\\) is right.",
        "remediation": "In the x-axis keep x and change the sign of y; in the y-axis change the sign of x and keep y. The image is as far beyond the mirror as the point is in front of it."
      },
      {
        "misconceptionId": "G6-GRIDDIST:r5-C",
        "description": "Chose Line \\(1\\) (up and down)",
        "rootCause": "Distance Across an Axis Found by Subtracting (Coordinate Distance) — Expected a shared \\(y\\) for every distance, but a shared \\(x\\)-coordinate puts both points on one vertical line, so measuring up and down is right.",
        "remediation": "When two points with one coordinate in common lie on opposite sides of an axis, add their distances from it; count the gaps, not the grid lines."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:r5-D",
        "description": "Chose Line \\(4\\) (\\(3\\) units apart)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Picked the final line because its answer looked too small, but it only repeats Line \\(3\\); the subtraction that caused it sits one line higher.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "r6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "Q(\\(−5\\), \\(2\\)) is reflected in the \\(y\\)-axis. Find QQ′. Which line contains the first mistake? Line \\(1\\): Reflecting in the \\(y\\)-axis keeps \\(x\\) and changes the sign of \\(y\\). Line \\(2\\): So Q′ is (\\(−5\\), \\(−2\\)). Line \\(3\\): Q and Q′ share \\(x = −5\\). Line \\(4\\): QQ′ = \\(2 + 2 = 4\\) units.",
    "options": [
      {
        "text": "Line \\(2\\): So Q′ is (\\(−5\\), \\(−2\\))",
        "correct": false,
        "feedback": "Chose Line \\(2\\): So Q′ is (\\(−5\\), \\(−2\\)). Blamed the line where the wrong point first appears, but Line \\(2\\) applies the rule of Line \\(1\\) exactly; the mistake is the rule itself, so it comes first, in Line \\(1\\).",
        "misconceptionId": "G6-RULE:r6-A"
      },
      {
        "text": "Line \\(1\\): Reflecting in the \\(y\\)-axis keeps \\(x\\) and changes the sign of \\(y\\)",
        "correct": true,
        "feedback": "Correct. Line \\(1\\) states the \\(x\\)-axis rule: reflecting in the \\(y\\)-axis keeps \\(y\\) and changes the sign of \\(x\\), so Q′ is (\\(5\\), \\(2\\)) and QQ′ = \\(5 + 5 = 10\\) units. Lines \\(2\\) to \\(4\\) follow from the wrong rule, so Line \\(1\\) is the first mistake."
      },
      {
        "text": "Line \\(3\\): Q and Q′ share \\(x = −5\\)",
        "correct": false,
        "feedback": "Chose Line \\(3\\): Q and Q′ share \\(x = −5\\). Checked Line \\(3\\) against the true image (\\(5\\), \\(2\\)), which shares \\(y = 2\\), instead of against Line \\(2\\); given Q′ at (\\(−5\\), \\(−2\\)), sharing \\(x = −5\\) is right.",
        "misconceptionId": "G6-WRONGOP:r6-C"
      },
      {
        "text": "Line \\(4\\): QQ′ = \\(2 + 2 = 4\\) units",
        "correct": false,
        "feedback": "Chose Line \\(4\\): QQ′ = \\(2 + 2 = 4\\) units. Subtracted the two sizes, expecting \\(2 − 2 = 0\\), and so marked the sum wrong; Q is \\(2\\) units above the \\(x\\)-axis and (\\(−5\\), \\(−2\\)) is \\(2\\) below it, so \\(2 + 2 = 4\\) follows from Line \\(2\\).",
        "misconceptionId": "G6-REFLECT:r6-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the first wrong line in a reflection followed by a distance.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-RULE:r6-A",
        "description": "Chose Line \\(2\\): So Q′ is (\\(−5\\), \\(−2\\))",
        "rootCause": "Sequence Rule Misread — Blamed the line where the wrong point first appears, but Line \\(2\\) applies the rule of Line \\(1\\) exactly; the mistake is the rule itself, so it comes first, in Line \\(1\\).",
        "remediation": "Check the gaps between terms: equal gaps mean add or subtract the same number; growing or shrinking gaps may mean multiply or divide."
      },
      {
        "misconceptionId": "G6-WRONGOP:r6-C",
        "description": "Chose Line \\(3\\): Q and Q′ share \\(x = −5\\)",
        "rootCause": "Wrong Operation Substituted — Checked Line \\(3\\) against the true image (\\(5\\), \\(2\\)), which shares \\(y = 2\\), instead of against Line \\(2\\); given Q′ at (\\(−5\\), \\(−2\\)), sharing \\(x = −5\\) is right.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G6-REFLECT:r6-D",
        "description": "Chose Line \\(4\\): QQ′ = \\(2 + 2 = 4\\) units",
        "rootCause": "Reflection Rule Misapplied (Mirror Axis and Image Distance) — Subtracted the two sizes, expecting \\(2 − 2 = 0\\), and so marked the sum wrong; Q is \\(2\\) units above the \\(x\\)-axis and (\\(−5\\), \\(−2\\)) is \\(2\\) below it, so \\(2 + 2 = 4\\) follows from Line \\(2\\).",
        "remediation": "In the x-axis keep x and change the sign of y; in the y-axis change the sign of x and keep y. The image is as far beyond the mirror as the point is in front of it."
      }
    ]
  },
  {
    "itemId": "r7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Triangles, quadrilaterals, circles and regular polygons",
    "question": "A bangle, centre O, stands upright on the floor at P. Which one is true?",
    "options": [
      {
        "text": "The floor touches the bangle along an arc, not at one point",
        "correct": false,
        "feedback": "Chose The floor touches the bangle along an arc, not at one point. Pictured the bangle pressing flat against the floor over a short stretch, but a straight edge cannot bend to follow the curve. The floor touches the circle at P alone, so it is a tangent.",
        "misconceptionId": "G6-CIRCLE:r7-A"
      },
      {
        "text": "OP is a diameter of the bangle, at \\(90\\)° to the floor",
        "correct": false,
        "feedback": "Chose OP is a diameter of the bangle, at \\(90\\)° to the floor. Called OP a diameter, but OP runs only from the centre to the bangle, which makes it a radius; a diameter goes right across through O.",
        "misconceptionId": "G6-CIRCLE:r7-B"
      },
      {
        "text": "OP is at \\(90\\)° to the floor, and line OP is a line of symmetry of the bangle",
        "correct": true,
        "feedback": "Correct. The floor touches the bangle at P only, so it is a tangent, and a tangent meets the radius OP at \\(90\\)°. Line OP passes through the centre O, and every line through the centre of a circle is a line of symmetry."
      },
      {
        "text": "OP is at \\(90\\)° to the floor, and the bangle has only \\(2\\) lines of symmetry",
        "correct": false,
        "feedback": "Chose OP is at \\(90\\)° to the floor, and the bangle has only \\(2\\) lines of symmetry. Gave the bangle the \\(2\\) lines of symmetry of a rectangle, one upright and one level, but a circle folds onto itself along every line through its centre, so it has far more than \\(2\\).",
        "misconceptionId": "G6-LINESYM:r7-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for linking a tangent at \\(90\\)° to the radius with a line of symmetry through the centre.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-CIRCLE:r7-A",
        "description": "Chose The floor touches the bangle along an arc, not at one point",
        "rootCause": "Circle Parts Confused (Radius, Diameter, Chord) — Pictured the bangle pressing flat against the floor over a short stretch, but a straight edge cannot bend to follow the curve.",
        "remediation": "The floor touches the circle at P alone, so it is a tangent."
      },
      {
        "misconceptionId": "G6-CIRCLE:r7-B",
        "description": "Chose OP is a diameter of the bangle, at \\(90\\)° to the floor",
        "rootCause": "Circle Parts Confused (Radius, Diameter, Chord) — Called OP a diameter, but OP runs only from the centre to the bangle, which makes it a radius; a diameter goes right across through O.",
        "remediation": "A radius runs from the centre to the circle; a diameter goes right across through the centre and is twice the radius, the longest chord; a chord joins two points on the circle; a tangent touches it at one point."
      },
      {
        "misconceptionId": "G6-LINESYM:r7-D",
        "description": "Chose OP is at \\(90\\)° to the floor, and the bangle has only \\(2\\) lines of symmetry",
        "rootCause": "Lines of Symmetry Miscounted (Folds That Match) — Gave the bangle the \\(2\\) lines of symmetry of a rectangle, one upright and one level, but a circle folds onto itself along every line through its centre, so it has far more than \\(2\\).",
        "remediation": "A line of symmetry is a fold that lays one half exactly on the other. Test every fold through the centre: a regular polygon with n sides has n lines; a rectangle has 2; a parallelogram has none."
      }
    ]
  },
  {
    "itemId": "r8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Translation and reflection",
    "question": "A block stamp is translated across a sari. Its corner L(\\(−3\\), \\(−2\\)) moves to L′(\\(1\\), \\(5\\)), and corner M to M′(\\(5\\), \\(4\\)). Which point is M?",
    "options": [
      {
        "text": "(\\(−2\\), \\(0\\))",
        "correct": false,
        "feedback": "Chose (\\(−2\\), \\(0\\)). Swapped the two parts of the move, undoing \\(7\\) across and \\(4\\) up: \\(5 − 7 = −2\\) and \\(4 − 4 = 0\\). From L to L′ the stamp goes \\(4\\) right and \\(7\\) up.",
        "misconceptionId": "G6-TRANSLATE:r8-A"
      },
      {
        "text": "(\\(9\\), \\(−3\\))",
        "correct": false,
        "feedback": "Chose (\\(9\\), \\(−3\\)). Pushed M′ \\(4\\) more squares right instead of back left: \\(5 + 4 = 9\\). The up part was undone correctly, but the right part must be undone too: \\(5 − 4 = 1\\).",
        "misconceptionId": "G6-TRANSLATE:r8-B"
      },
      {
        "text": "(\\(1\\), \\(4\\))",
        "correct": false,
        "feedback": "Chose (\\(1\\), \\(4\\)). Undid only the across part, \\(5 − 4 = 1\\), and left \\(y\\) at \\(4\\). The \\(7\\) squares up must also be undone: \\(4 − 7 = −3\\).",
        "misconceptionId": "G6-TRANSLATE:r8-C"
      },
      {
        "text": "(\\(1\\), \\(−3\\))",
        "correct": true,
        "feedback": "Correct. From L to L′, \\(x\\) goes from \\(−3\\) to \\(1\\), which is \\(3 + 1 = 4\\) right, and \\(y\\) from \\(−2\\) to \\(5\\), which is \\(2 + 5 = 7\\) up. Undo it from M′: \\(5 − 4 = 1\\) and \\(4 − 7 = −3\\), so M is (\\(1\\), \\(−3\\))."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for working back from an image to its object after finding the translation.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-TRANSLATE:r8-A",
        "description": "Chose (\\(−2\\), \\(0\\))",
        "rootCause": "Translation Moved the Wrong Coordinate or Way — Swapped the two parts of the move, undoing \\(7\\) across and \\(4\\) up: \\(5 − 7 = −2\\) and \\(4 − 4 = 0\\).",
        "remediation": "From L to L′ the stamp goes \\(4\\) right and \\(7\\) up."
      },
      {
        "misconceptionId": "G6-TRANSLATE:r8-B",
        "description": "Chose (\\(9\\), \\(−3\\))",
        "rootCause": "Translation Moved the Wrong Coordinate or Way — Pushed M′ \\(4\\) more squares right instead of back left: \\(5 + 4 = 9\\).",
        "remediation": "The up part was undone correctly, but the right part must be undone too: \\(5 − 4 = 1\\)."
      },
      {
        "misconceptionId": "G6-TRANSLATE:r8-C",
        "description": "Chose (\\(1\\), \\(4\\))",
        "rootCause": "Translation Moved the Wrong Coordinate or Way — Undid only the across part, \\(5 − 4 = 1\\), and left \\(y\\) at \\(4\\).",
        "remediation": "The \\(7\\) squares up must also be undone: \\(4 − 7 = −3\\)."
      }
    ]
  },
  {
    "itemId": "r9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Symmetry and congruence",
    "question": "ΔLMN, L(\\(1\\), \\(1\\)), M(\\(4\\), \\(1\\)), N(\\(4\\), \\(5\\)), is rotated \\(180\\)° about the origin. How long is M′N′?",
    "options": [
      {
        "text": "M′N′ = \\(4\\) units",
        "correct": true,
        "feedback": "Correct. MN = \\(5 − 1 = 4\\) units, and the half turn sends M to M′ and N to N′ with the image congruent to ΔLMN, so M′N′ = \\(4\\) units; the image points M′(\\(−4\\), \\(−1\\)) and N′(\\(−4\\), \\(−5\\)) give \\(5 − 1 = 4\\) as well."
      },
      {
        "text": "M′N′ = \\(3\\) units",
        "correct": false,
        "feedback": "Chose M′N′ = \\(3\\) units. Moved each vertex on one letter under the half turn and treated M′N′ as the image of LM, \\(4 − 1 = 3\\); each vertex goes to its own image, so M′N′ is the image of MN.",
        "misconceptionId": "G6-REFLECT:r9-B"
      },
      {
        "text": "M′N′ = \\(6\\) units",
        "correct": false,
        "feedback": "Chose M′N′ = \\(6\\) units. Added \\(5 + 1 = 6\\) as if M′ and N′ lay on opposite sides of the \\(x\\)-axis; M′(\\(−4\\), \\(−1\\)) and N′(\\(−4\\), \\(−5\\)) are both below it, so M′N′ = \\(5 − 1 = 4\\) units.",
        "misconceptionId": "G6-REFLECT:r9-C"
      },
      {
        "text": "M′N′ = \\(5\\) units",
        "correct": false,
        "feedback": "Chose M′N′ = \\(5\\) units. Read N′(\\(−4\\), \\(−5\\)) as \\(5\\) units below the \\(x\\)-axis and gave that as the length; the length is the distance between M′ and N′, \\(5 − 1 = 4\\) units.",
        "misconceptionId": "G6-REFLECT:r9-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the side of a reflected quadrilateral that is \\(3\\) units long.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-REFLECT:r9-B",
        "description": "Chose M′N′ = \\(3\\) units",
        "rootCause": "Reflection Rule Misapplied (Mirror Axis and Image Distance) — Moved each vertex on one letter under the half turn and treated M′N′ as the image of LM, \\(4 − 1 = 3\\); each vertex goes to its own image, so M′N′ is the image of MN.",
        "remediation": "In the x-axis keep x and change the sign of y; in the y-axis change the sign of x and keep y. The image is as far beyond the mirror as the point is in front of it."
      },
      {
        "misconceptionId": "G6-REFLECT:r9-C",
        "description": "Chose M′N′ = \\(6\\) units",
        "rootCause": "Reflection Rule Misapplied (Mirror Axis and Image Distance) — Added \\(5 + 1 = 6\\) as if M′ and N′ lay on opposite sides of the \\(x\\)-axis; M′(\\(−4\\), \\(−1\\)) and N′(\\(−4\\), \\(−5\\)) are both below it, so M′N′ = \\(5 − 1 = 4\\) units.",
        "remediation": "In the x-axis keep x and change the sign of y; in the y-axis change the sign of x and keep y. The image is as far beyond the mirror as the point is in front of it."
      },
      {
        "misconceptionId": "G6-REFLECT:r9-D",
        "description": "Chose M′N′ = \\(5\\) units",
        "rootCause": "Reflection Rule Misapplied (Mirror Axis and Image Distance) — Read N′(\\(−4\\), \\(−5\\)) as \\(5\\) units below the \\(x\\)-axis and gave that as the length; the length is the distance between M′ and N′, \\(5 − 1 = 4\\) units.",
        "remediation": "In the x-axis keep x and change the sign of y; in the y-axis change the sign of x and keep y. The image is as far beyond the mirror as the point is in front of it."
      }
    ]
  },
  {
    "itemId": "r10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Rotation and enlargement",
    "question": "In the figure, ΔLMN is rotated \\(90\\)° clockwise about L. Find the point N′.<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 320 376\" width=\"320\" height=\"376\" role=\"img\" aria-label=\"A coordinate grid with x from −3 to 6 and y from −6 to 5; point L at (2, 1); point M at (2, 4); point N at (5, 1); segment LM is drawn; segment MN is drawn; segment NL is drawn.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with x from −3 to 6 and y from −6 to 5; point L at (2, 1); point M at (2, 4); point N at (5, 1); segment LM is drawn; segment MN is drawn; segment NL is drawn.</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"342\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"342\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"342\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"34\" x2=\"118\" y2=\"342\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"34\" x2=\"146\" y2=\"342\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"34\" x2=\"174\" y2=\"342\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"34\" x2=\"202\" y2=\"342\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"230\" y1=\"34\" x2=\"230\" y2=\"342\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"258\" y1=\"34\" x2=\"258\" y2=\"342\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"286\" y1=\"34\" x2=\"286\" y2=\"342\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"342\" x2=\"286\" y2=\"342\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"314\" x2=\"286\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"286\" x2=\"286\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"258\" x2=\"286\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"230\" x2=\"286\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"202\" x2=\"286\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"174\" x2=\"286\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"146\" x2=\"286\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"286\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"286\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"286\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"286\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"174\" x2=\"298\" y2=\"174\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"304,174 295,169 295,179\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"118\" y1=\"352\" x2=\"118\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"118,16 113,25 123,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"302\" y=\"194\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">x</text>\n<text class=\"axis-name\" x=\"128\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">y</text>\n<text class=\"xt\" x=\"34\" y=\"189\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−3</text>\n<text class=\"xt\" x=\"62\" y=\"189\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"xt\" x=\"90\" y=\"189\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"xt\" x=\"146\" y=\"189\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"174\" y=\"189\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"202\" y=\"189\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"xt\" x=\"230\" y=\"189\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"xt\" x=\"258\" y=\"189\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"xt\" x=\"286\" y=\"189\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"yt\" x=\"113\" y=\"346\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−6</text>\n<text class=\"yt\" x=\"113\" y=\"318\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−5</text>\n<text class=\"yt\" x=\"113\" y=\"290\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−4</text>\n<text class=\"yt\" x=\"113\" y=\"262\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−3</text>\n<text class=\"yt\" x=\"113\" y=\"234\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"yt\" x=\"113\" y=\"206\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"yt\" x=\"113\" y=\"150\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"yt\" x=\"113\" y=\"122\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"113\" y=\"94\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"yt\" x=\"113\" y=\"66\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"113\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"origin\" x=\"113\" y=\"189\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<line class=\"segment\" x1=\"174\" y1=\"146\" x2=\"174\" y2=\"62\" stroke=\"#1f2937\" stroke-width=\"2.5\"/>\n<line class=\"segment\" x1=\"174\" y1=\"62\" x2=\"258\" y2=\"146\" stroke=\"#1f2937\" stroke-width=\"2.5\"/>\n<line class=\"segment\" x1=\"258\" y1=\"146\" x2=\"174\" y2=\"146\" stroke=\"#1f2937\" stroke-width=\"2.5\"/>\n<circle class=\"pt\" id=\"pt-L\" cx=\"174\" cy=\"146\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"181\" y=\"138\" text-anchor=\"start\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">L</text>\n<circle class=\"pt\" id=\"pt-M\" cx=\"174\" cy=\"62\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"181\" y=\"54\" text-anchor=\"start\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">M</text>\n<circle class=\"pt\" id=\"pt-N\" cx=\"258\" cy=\"146\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"265\" y=\"138\" text-anchor=\"start\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">N</text>\n</svg></div>",
    "options": [
      {
        "text": "N′(\\(−1\\), \\(1\\))",
        "correct": false,
        "feedback": "Chose N′(\\(−1\\), \\(1\\)). Turned the side LN through \\(180\\)°, so the \\(3\\) units right became \\(3\\) units left; a quarter turn clockwise takes right to down, so N′ is \\(3\\) units below L, at (\\(2\\), \\(−2\\)).",
        "misconceptionId": "G6-ROTATE:r10-A"
      },
      {
        "text": "N′(\\(0\\), \\(−3\\))",
        "correct": false,
        "feedback": "Chose N′(\\(0\\), \\(−3\\)). Turned the side LN correctly to \\(3\\) units down but counted from O instead of from L; the centre L(\\(2\\), \\(1\\)) stays fixed, and \\(1 − 3 = −2\\) gives N′(\\(2\\), \\(−2\\)).",
        "misconceptionId": "G6-ROTATE:r10-B"
      },
      {
        "text": "N′(\\(2\\), \\(−2\\))",
        "correct": true,
        "feedback": "Correct. N is \\(5 − 2 = 3\\) units right of L; a quarter turn clockwise points that side down, so N′ is \\(3\\) units below L: \\(1 − 3 = −2\\), giving N′(\\(2\\), \\(−2\\))."
      },
      {
        "text": "N′(\\(1\\), \\(−5\\))",
        "correct": false,
        "feedback": "Chose N′(\\(1\\), \\(−5\\)). Rotated N about the origin, not about L; that sends N(\\(5\\), \\(1\\)) to (\\(1\\), \\(−5\\)), but the turn is about L(\\(2\\), \\(1\\)), which stays where it is.",
        "misconceptionId": "G6-ROTATE:r10-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for a side rotated \\(90\\)° about a vertex.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-ROTATE:r10-A",
        "description": "Chose N′(\\(−1\\), \\(1\\))",
        "rootCause": "Rotation Turned the Wrong Way or About the Wrong Centre — Turned the side LN through \\(180\\)°, so the \\(3\\) units right became \\(3\\) units left; a quarter turn clockwise takes right to down, so N′ is \\(3\\) units below L, at (\\(2\\), \\(−2\\)).",
        "remediation": "Clockwise follows a clock's hands. About the origin, a quarter turn clockwise sends (x, y) to (y, −x), anticlockwise to (−y, x), and a half turn to (−x, −y). About a vertex, turn the steps from that vertex."
      },
      {
        "misconceptionId": "G6-ROTATE:r10-B",
        "description": "Chose N′(\\(0\\), \\(−3\\))",
        "rootCause": "Rotation Turned the Wrong Way or About the Wrong Centre — Turned the side LN correctly to \\(3\\) units down but counted from O instead of from L; the centre L(\\(2\\), \\(1\\)) stays fixed, and \\(1 − 3 = −2\\) gives N′(\\(2\\), \\(−2\\)).",
        "remediation": "Clockwise follows a clock's hands. About the origin, a quarter turn clockwise sends (x, y) to (y, −x), anticlockwise to (−y, x), and a half turn to (−x, −y). About a vertex, turn the steps from that vertex."
      },
      {
        "misconceptionId": "G6-ROTATE:r10-D",
        "description": "Chose N′(\\(1\\), \\(−5\\))",
        "rootCause": "Rotation Turned the Wrong Way or About the Wrong Centre — Rotated N about the origin, not about L; that sends N(\\(5\\), \\(1\\)) to (\\(1\\), \\(−5\\)), but the turn is about L(\\(2\\), \\(1\\)), which stays where it is.",
        "remediation": "Clockwise follows a clock's hands. About the origin, a quarter turn clockwise sends (x, y) to (y, −x), anticlockwise to (−y, x), and a half turn to (−x, −y). About a vertex, turn the steps from that vertex."
      }
    ]
  },
  {
    "itemId": "r11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Maps, plans and distance on a grid",
    "question": "At \\(1\\) to \\(300\\), find the plan radius of a round track \\(30\\) m across.",
    "options": [
      {
        "text": "\\(10\\) cm",
        "correct": false,
        "feedback": "Chose \\(10\\) cm. Scaled the \\(30\\) m correctly to \\(30 ÷ 3 = 10\\) cm, but that is the diameter on the plan, and the radius was asked.",
        "misconceptionId": "G6-MAPSCALE:r11-A"
      },
      {
        "text": "\\(5\\) cm",
        "correct": true,
        "feedback": "Correct. \\(1\\) to \\(300\\) means \\(1\\) cm represents \\(300\\) cm, which is \\(3\\) m. The track is \\(30\\) m across, so on the plan it is \\(30 ÷ 3 = 10\\) cm across, and the radius is half of that: \\(10 ÷ 2 = 5\\) cm."
      },
      {
        "text": "\\(15\\) cm",
        "correct": false,
        "feedback": "Chose \\(15\\) cm. Halved the real \\(30\\) m to \\(15\\) m and wrote it as \\(15\\) cm, leaving the \\(1\\) to \\(300\\) scale out of the working.",
        "misconceptionId": "G6-MAPSCALE:r11-C"
      },
      {
        "text": "\\(3\\) cm",
        "correct": false,
        "feedback": "Chose \\(3\\) cm. Gave the \\(3\\) m that one centimetre stands for as the answer, stopping before the \\(30\\) m track was used.",
        "misconceptionId": "G6-INCOMPLETE:r11-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the real radius of a round pond on a plan.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-MAPSCALE:r11-A",
        "description": "Chose \\(10\\) cm",
        "rootCause": "Map or Plan Scale Used the Wrong Way (Scale Ratio) — Scaled the \\(30\\) m correctly to \\(30 ÷ 3 = 10\\) cm, but that is the diameter on the plan, and the radius was asked.",
        "remediation": "On a 1 : n scale, real length = map length × n and map length = real length ÷ n; both numbers are in the same unit, so change cm to m (÷ 100) or km (÷ 100 000) at the end."
      },
      {
        "misconceptionId": "G6-MAPSCALE:r11-C",
        "description": "Chose \\(15\\) cm",
        "rootCause": "Map or Plan Scale Used the Wrong Way (Scale Ratio) — Halved the real \\(30\\) m to \\(15\\) m and wrote it as \\(15\\) cm, leaving the \\(1\\) to \\(300\\) scale out of the working.",
        "remediation": "On a 1 : n scale, real length = map length × n and map length = real length ÷ n; both numbers are in the same unit, so change cm to m (÷ 100) or km (÷ 100 000) at the end."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:r11-D",
        "description": "Chose \\(3\\) cm",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Gave the \\(3\\) m that one centimetre stands for as the answer, stopping before the \\(30\\) m track was used.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "r12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "L(\\(1\\), \\(1\\)), M(\\(5\\), \\(1\\)), N(\\(5\\), \\(3\\)), Q(\\(1\\), \\(3\\)) are rotated \\(180\\)° about the origin. What symmetry does L′M′N′Q′ have?",
    "options": [
      {
        "text": "\\(4\\) lines of symmetry, order \\(4\\)",
        "correct": false,
        "feedback": "Chose \\(4\\) lines of symmetry, order \\(4\\). Gave the rectangle the symmetry of a square, but its sides are \\(4\\) units and \\(2\\) units, so a fold along a diagonal does not match and a quarter turn does not either.",
        "misconceptionId": "G6-LINESYM:r12-A"
      },
      {
        "text": "\\(2\\) lines of symmetry, order \\(4\\)",
        "correct": false,
        "feedback": "Chose \\(2\\) lines of symmetry, order \\(4\\). Took the order as the number of vertices; a rectangle that is not a square matches itself only after a half turn, so its order is \\(2\\).",
        "misconceptionId": "G6-ORDERROT:r12-B"
      },
      {
        "text": "\\(4\\) lines of symmetry, order \\(2\\)",
        "correct": false,
        "feedback": "Chose \\(4\\) lines of symmetry, order \\(2\\). Counted the \\(2\\) diagonals as mirror lines as well, but folding a \\(4\\) by \\(2\\) rectangle along a diagonal does not match the corners, so it has only \\(2\\) lines of symmetry.",
        "misconceptionId": "G6-LINESYM:r12-C"
      },
      {
        "text": "\\(2\\) lines of symmetry, order \\(2\\)",
        "correct": true,
        "feedback": "Correct. LM = \\(5 − 1 = 4\\) units and MN = \\(3 − 1 = 2\\) units, with right angles, so LMNQ is a rectangle that is not a square; a \\(180\\)° rotation keeps lengths and angles, so L′M′N′Q′ is the same rectangle: \\(2\\) lines of symmetry, through the midpoints of opposite sides, and order \\(2\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the symmetry of a quadrilateral's image.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-LINESYM:r12-A",
        "description": "Chose \\(4\\) lines of symmetry, order \\(4\\)",
        "rootCause": "Lines of Symmetry Miscounted (Folds That Match) — Gave the rectangle the symmetry of a square, but its sides are \\(4\\) units and \\(2\\) units, so a fold along a diagonal does not match and a quarter turn does not either.",
        "remediation": "A line of symmetry is a fold that lays one half exactly on the other. Test every fold through the centre: a regular polygon with n sides has n lines; a rectangle has 2; a parallelogram has none."
      },
      {
        "misconceptionId": "G6-ORDERROT:r12-B",
        "description": "Chose \\(2\\) lines of symmetry, order \\(4\\)",
        "rootCause": "Order of Rotational Symmetry Miscounted (Fits in a Full Turn) — Took the order as the number of vertices; a rectangle that is not a square matches itself only after a half turn, so its order is \\(2\\).",
        "remediation": "The order counts how many times a shape fits onto itself in one full turn, including the full turn itself: order = 360° ÷ the smallest turn that fits. A shape that fits only after a full turn has order 1."
      },
      {
        "misconceptionId": "G6-LINESYM:r12-C",
        "description": "Chose \\(4\\) lines of symmetry, order \\(2\\)",
        "rootCause": "Lines of Symmetry Miscounted (Folds That Match) — Counted the \\(2\\) diagonals as mirror lines as well, but folding a \\(4\\) by \\(2\\) rectangle along a diagonal does not match the corners, so it has only \\(2\\) lines of symmetry.",
        "remediation": "A line of symmetry is a fold that lays one half exactly on the other. Test every fold through the centre: a regular polygon with n sides has n lines; a rectangle has 2; a parallelogram has none."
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
  title: "Shapes, Symmetry and Transformations — Synthesis",
  subtitle: "Grade 6 · Level 3 · Synthesis",
  description: "Triangles, quadrilaterals, circles and regular polygons, symmetry and congruence, maps, plans and distance on a grid, translation and reflection, rotation and enlargement, and synthesis — warm-up, diagnostic, and spaced recheck for synthesis.",
  clusterNames: CLUSTER_NAMES,
  gateReviewHTML: "<p><strong>Warm-up done.</strong> This level joins ideas together, including working back from an image to the shape it came from; finding the first mistake in a worked solution; and deciding whether a claim holds in every case. Many questions join two ideas, so write your working before you choose. It is untimed. You do not need a calculator, and you may not use one. Some questions show a coordinate grid: read it carefully; it is drawn exactly.</p><p>You will meet all six topics, mixed together. Take your time.</p>",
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
