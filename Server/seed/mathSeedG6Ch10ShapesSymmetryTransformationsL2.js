// Shapes, Symmetry and Transformations — Grade 6, Level 2 (Advanced Core).
// Warm-up, diagnostic and spaced recheck items, converted from
// ch10-shapes-symmetry-transformations-level-2.json (v4 text bank) by seed/tools/convertG6Json.js.
// Run with: node seed/mathSeedG6Ch10ShapesSymmetryTransformationsL2.js
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const MathChapter = require('../model/MathChapter');
const MathQuestion = require('../model/MathQuestion');

const GRADE = "grade-6";
const GRADE_LABEL = "Grade 6";
const CHAPTER_SLUG = "ch-10-shapes-symmetry-transformations";
const CHAPTER_NAME = "Shapes, Symmetry and Transformations";
const LEVEL = 2;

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
    "question": "A road sign has \\(8\\) straight sides. What is its shape called?",
    "options": [
      {
        "text": "a heptagon",
        "correct": false,
        "feedback": "Chose a heptagon. Named the sign one side short: a heptagon has \\(7\\) sides, and this sign has \\(8\\). It is an octagon.",
        "misconceptionId": "G6-POLYNAME:w1-A"
      },
      {
        "text": "a hexagon",
        "correct": false,
        "feedback": "Chose a hexagon. Used the six-sided name met most often, on tiles and honeycombs, for any many-sided sign, but hexa means six. It is an octagon.",
        "misconceptionId": "G6-POLYNAME:w1-B"
      },
      {
        "text": "an octagon",
        "correct": true,
        "feedback": "Correct. Octa means eight, so a closed shape with \\(8\\) straight sides is an octagon."
      },
      {
        "text": "a nonagon",
        "correct": false,
        "feedback": "Chose a nonagon. Gave the sign one side too many by naming the \\(9\\)-sided polygon, though the sign has \\(8\\) sides. It is an octagon.",
        "misconceptionId": "G6-POLYNAME:w1-D"
      }
    ],
    "retryHint": "Count the sides once more, then match the count to the start of each name.",
    "backward": "6Gs1, naming a polygon by its number of sides, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-POLYNAME:w1-A",
        "description": "Chose a heptagon",
        "rootCause": "Polygon Named by the Wrong Number of Sides — Named the sign one side short: a heptagon has \\(7\\) sides, and this sign has \\(8\\).",
        "remediation": "It is an octagon."
      },
      {
        "misconceptionId": "G6-POLYNAME:w1-B",
        "description": "Chose a hexagon",
        "rootCause": "Polygon Named by the Wrong Number of Sides — Used the six-sided name met most often, on tiles and honeycombs, for any many-sided sign, but hexa means six.",
        "remediation": "It is an octagon."
      },
      {
        "misconceptionId": "G6-POLYNAME:w1-D",
        "description": "Chose a nonagon",
        "rootCause": "Polygon Named by the Wrong Number of Sides — Gave the sign one side too many by naming the \\(9\\)-sided polygon, though the sign has \\(8\\) sides.",
        "remediation": "It is an octagon."
      }
    ]
  },
  {
    "itemId": "w2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Translation and reflection",
    "question": "Q(\\(−7\\), \\(−2\\)) is translated \\(6\\) squares up. Which point is Q′?",
    "options": [
      {
        "text": "(\\(−7\\), \\(4\\))",
        "correct": true,
        "feedback": "Correct. An up move changes only \\(y\\): \\(−2 + 6 = 4\\), and \\(x\\) stays \\(−7\\), so Q′ is (\\(−7\\), \\(4\\))."
      },
      {
        "text": "(\\(−1\\), \\(−2\\))",
        "correct": false,
        "feedback": "Chose (\\(−1\\), \\(−2\\)). Added the \\(6\\) to the \\(x\\)-coordinate, moving Q right: \\(−7 + 6 = −1\\). An up move changes \\(y\\) only.",
        "misconceptionId": "G6-TRANSLATE:w2-B"
      },
      {
        "text": "(\\(−7\\), \\(−8\\))",
        "correct": false,
        "feedback": "Chose (\\(−7\\), \\(−8\\)). Moved Q \\(6\\) squares down instead of up: \\(−2 − 6 = −8\\). Moving up makes \\(y\\) bigger: \\(−2 + 6 = 4\\).",
        "misconceptionId": "G6-TRANSLATE:w2-C"
      },
      {
        "text": "(\\(4\\), \\(−7\\))",
        "correct": false,
        "feedback": "Chose (\\(4\\), \\(−7\\)). Wrote Q′ with its \\(y\\)-coordinate first: Q′ is (\\(−7\\), \\(4\\)), so \\(4\\) belongs in second place.",
        "misconceptionId": "G6-OTHER:w2-D"
      }
    ],
    "retryHint": "Decide which coordinate an up move changes, then count up from \\(−2\\).",
    "backward": "Ordered pairs from Chapter 8 of this grade; adding across zero from Chapter 2.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-TRANSLATE:w2-B",
        "description": "Chose (\\(−1\\), \\(−2\\))",
        "rootCause": "Translation Moved the Wrong Coordinate or Way — Added the \\(6\\) to the \\(x\\)-coordinate, moving Q right: \\(−7 + 6 = −1\\).",
        "remediation": "An up move changes \\(y\\) only."
      },
      {
        "misconceptionId": "G6-TRANSLATE:w2-C",
        "description": "Chose (\\(−7\\), \\(−8\\))",
        "rootCause": "Translation Moved the Wrong Coordinate or Way — Moved Q \\(6\\) squares down instead of up: \\(−2 − 6 = −8\\).",
        "remediation": "Moving up makes \\(y\\) bigger: \\(−2 + 6 = 4\\)."
      },
      {
        "misconceptionId": "G6-OTHER:w2-D",
        "description": "Chose (\\(4\\), \\(−7\\))",
        "rootCause": "Not Yet Grouped (Grade 6) — Wrote Q′ with its \\(y\\)-coordinate first: Q′ is (\\(−7\\), \\(4\\)), so \\(4\\) belongs in second place.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "w3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Symmetry and congruence",
    "question": "A road sign is a regular octagon. How many lines of symmetry does it have?",
    "options": [
      {
        "text": "\\(4\\)",
        "correct": false,
        "feedback": "Chose \\(4\\). Counted only the folds that join opposite corners, \\(8 ÷ 2 = 4\\), and missed the \\(4\\) folds that join the midpoints of opposite sides.",
        "misconceptionId": "G6-LINESYM:w3-A"
      },
      {
        "text": "\\(16\\)",
        "correct": false,
        "feedback": "Chose \\(16\\). Gave each corner and each side midpoint a line of its own, \\(8 + 8 = 16\\), more lines than an octagon can have; every line passes through two of these points, so there are \\(16 ÷ 2 = 8\\).",
        "misconceptionId": "G6-POLYNAME:w3-B"
      },
      {
        "text": "\\(1\\)",
        "correct": false,
        "feedback": "Chose \\(1\\). Tested only the upright fold, as for a letter, and stopped; the octagon folds onto itself in \\(7\\) more ways.",
        "misconceptionId": "G6-LINESYM:w3-C"
      },
      {
        "text": "\\(8\\)",
        "correct": true,
        "feedback": "Correct. A regular octagon has \\(4\\) lines through opposite corners and \\(4\\) through the midpoints of opposite sides: \\(4 + 4 = 8\\)."
      }
    ],
    "retryHint": "Try the folds that join two opposite corners, then the folds that join the middles of two opposite sides, and count every fold that works.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-LINESYM:w3-A",
        "description": "Chose \\(4\\)",
        "rootCause": "Lines of Symmetry Miscounted (Folds That Match) — Counted only the folds that join opposite corners, \\(8 ÷ 2 = 4\\), and missed the \\(4\\) folds that join the midpoints of opposite sides.",
        "remediation": "A line of symmetry is a fold that lays one half exactly on the other. Test every fold through the centre: a regular polygon with n sides has n lines; a rectangle has 2; a parallelogram has none."
      },
      {
        "misconceptionId": "G6-POLYNAME:w3-B",
        "description": "Chose \\(16\\)",
        "rootCause": "Polygon Named by the Wrong Number of Sides — Gave each corner and each side midpoint a line of its own, \\(8 + 8 = 16\\), more lines than an octagon can have; every line passes through two of these points, so there are \\(16 ÷ 2 = 8\\).",
        "remediation": "Tri 3, quad 4, penta 5, hexa 6, hepta 7, octa 8, nona 9, deca 10. A polygon is closed and every side is straight; regular means equal sides AND equal angles."
      },
      {
        "misconceptionId": "G6-LINESYM:w3-C",
        "description": "Chose \\(1\\)",
        "rootCause": "Lines of Symmetry Miscounted (Folds That Match) — Tested only the upright fold, as for a letter, and stopped; the octagon folds onto itself in \\(7\\) more ways.",
        "remediation": "A line of symmetry is a fold that lays one half exactly on the other. Test every fold through the centre: a regular polygon with n sides has n lines; a rectangle has 2; a parallelogram has none."
      }
    ]
  },
  {
    "itemId": "w4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Rotation and enlargement",
    "question": "Q(\\(2\\), \\(−7\\)) is rotated \\(180\\)° about the origin. Where does Q land?",
    "options": [
      {
        "text": "(\\(2\\), \\(7\\))",
        "correct": false,
        "feedback": "Chose (\\(2\\), \\(7\\)). Turned the \\(y\\)-coordinate positive and left \\(x\\) alone, a reflection in the \\(x\\)-axis; the half turn also changes \\(x\\), so Q lands at (\\(−2\\), \\(7\\)).",
        "misconceptionId": "G6-REFLECT:w4-A"
      },
      {
        "text": "(\\(−2\\), \\(7\\))",
        "correct": true,
        "feedback": "Correct. A half turn about O sends \\(2\\) units right to \\(2\\) units left and \\(7\\) units down to \\(7\\) units up, so Q lands at (\\(−2\\), \\(7\\))."
      },
      {
        "text": "(\\(−2\\), \\(−7\\))",
        "correct": false,
        "feedback": "Chose (\\(−2\\), \\(−7\\)). Changed only the \\(x\\)-coordinate's sign, a reflection in the \\(y\\)-axis; \\(180\\)° about O changes both, giving (\\(−2\\), \\(7\\)).",
        "misconceptionId": "G6-REFLECT:w4-C"
      },
      {
        "text": "(\\(−7\\), \\(−2\\))",
        "correct": false,
        "feedback": "Chose (\\(−7\\), \\(−2\\)). Swapped the coordinates as for a \\(90\\)° clockwise turn; \\(180\\)° needs no swap, only both signs changed, giving (\\(−2\\), \\(7\\)).",
        "misconceptionId": "G6-ROTATE:w4-D"
      }
    ],
    "retryHint": "Picture the line from Q to O and carry it on the same distance beyond O.",
    "backward": "Chapter 9 of this grade, a half turn is \\(180\\)°; rotation on coordinates is new in this chapter.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-REFLECT:w4-A",
        "description": "Chose (\\(2\\), \\(7\\))",
        "rootCause": "Reflection Rule Misapplied (Mirror Axis and Image Distance) — Turned the \\(y\\)-coordinate positive and left \\(x\\) alone, a reflection in the \\(x\\)-axis; the half turn also changes \\(x\\), so Q lands at (\\(−2\\), \\(7\\)).",
        "remediation": "In the x-axis keep x and change the sign of y; in the y-axis change the sign of x and keep y. The image is as far beyond the mirror as the point is in front of it."
      },
      {
        "misconceptionId": "G6-REFLECT:w4-C",
        "description": "Chose (\\(−2\\), \\(−7\\))",
        "rootCause": "Reflection Rule Misapplied (Mirror Axis and Image Distance) — Changed only the \\(x\\)-coordinate's sign, a reflection in the \\(y\\)-axis; \\(180\\)° about O changes both, giving (\\(−2\\), \\(7\\)).",
        "remediation": "In the x-axis keep x and change the sign of y; in the y-axis change the sign of x and keep y. The image is as far beyond the mirror as the point is in front of it."
      },
      {
        "misconceptionId": "G6-ROTATE:w4-D",
        "description": "Chose (\\(−7\\), \\(−2\\))",
        "rootCause": "Rotation Turned the Wrong Way or About the Wrong Centre — Swapped the coordinates as for a \\(90\\)° clockwise turn; \\(180\\)° needs no swap, only both signs changed, giving (\\(−2\\), \\(7\\)).",
        "remediation": "Clockwise follows a clock's hands. About the origin, a quarter turn clockwise sends (x, y) to (y, −x), anticlockwise to (−y, x), and a half turn to (−x, −y). About a vertex, turn the steps from that vertex."
      }
    ]
  },
  {
    "itemId": "w5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Maps, plans and distance on a grid",
    "question": "Find the distance between (\\(−9\\), \\(−1\\)) and (\\(−6\\), \\(−1\\)).",
    "options": [
      {
        "text": "\\(1\\) unit",
        "correct": false,
        "feedback": "Chose \\(1\\) unit. Took the shared \\(y\\)-coordinate, \\(−1\\), as the distance and dropped its minus sign.",
        "misconceptionId": "G6-GRIDDIST:w5-A"
      },
      {
        "text": "\\(4\\) units",
        "correct": false,
        "feedback": "Chose \\(4\\) units. Counted the \\(4\\) grid lines from \\(x = −9\\) to \\(x = −6\\) instead of the \\(3\\) gaps.",
        "misconceptionId": "G6-GRIDDIST:w5-B"
      },
      {
        "text": "\\(15\\) units",
        "correct": false,
        "feedback": "Chose \\(15\\) units. Added the sizes, \\(9 + 6 = 15\\), as if the two points sat on opposite sides of zero.",
        "misconceptionId": "G6-GRIDDIST:w5-C"
      },
      {
        "text": "\\(3\\) units",
        "correct": true,
        "feedback": "Correct. Both points have \\(y = −1\\), and from \\(−9\\) to \\(−6\\) is \\(3\\) squares to the right: \\(9 − 6 = 3\\)."
      }
    ],
    "retryHint": "Mark both \\(x\\)-coordinates on a number line and count the steps from one to the other.",
    "backward": "Negative numbers on a number line are from Chapter 2 of this grade.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-GRIDDIST:w5-A",
        "description": "Chose \\(1\\) unit",
        "rootCause": "Distance Across an Axis Found by Subtracting (Coordinate Distance) — Took the shared \\(y\\)-coordinate, \\(−1\\), as the distance and dropped its minus sign.",
        "remediation": "When two points with one coordinate in common lie on opposite sides of an axis, add their distances from it; count the gaps, not the grid lines."
      },
      {
        "misconceptionId": "G6-GRIDDIST:w5-B",
        "description": "Chose \\(4\\) units",
        "rootCause": "Distance Across an Axis Found by Subtracting (Coordinate Distance) — Counted the \\(4\\) grid lines from \\(x = −9\\) to \\(x = −6\\) instead of the \\(3\\) gaps.",
        "remediation": "When two points with one coordinate in common lie on opposite sides of an axis, add their distances from it; count the gaps, not the grid lines."
      },
      {
        "misconceptionId": "G6-GRIDDIST:w5-C",
        "description": "Chose \\(15\\) units",
        "rootCause": "Distance Across an Axis Found by Subtracting (Coordinate Distance) — Added the sizes, \\(9 + 6 = 15\\), as if the two points sat on opposite sides of zero.",
        "remediation": "When two points with one coordinate in common lie on opposite sides of an axis, add their distances from it; count the gaps, not the grid lines."
      }
    ]
  },
  {
    "itemId": "w6",
    "order": 6,
    "cluster": "C2",
    "clusterName": "Symmetry and congruence",
    "question": "Square PQXY is rotated \\(90\\)° clockwise about the origin. Is the image congruent to PQXY?",
    "options": [
      {
        "text": "No: the turned square points a different way",
        "correct": false,
        "feedback": "Chose No: the turned square points a different way. Took a change of direction for a change of shape, but congruent means the same shape and size, wherever the image faces.",
        "misconceptionId": "G6-CONGRUENT:w6-A"
      },
      {
        "text": "No: only a translation keeps a shape congruent",
        "correct": false,
        "feedback": "Chose No: only a translation keeps a shape congruent. Kept congruence for slides alone, but reflections and rotations keep every length and angle too; only an enlargement changes the size.",
        "misconceptionId": "G6-ENLARGE:w6-B"
      },
      {
        "text": "Yes: a rotation keeps every length and every angle",
        "correct": true,
        "feedback": "Correct. A rotation moves the square without stretching it, so every side and every angle of the image equals the matching side and angle of PQXY."
      },
      {
        "text": "Yes: but only because a square has order \\(4\\)",
        "correct": false,
        "feedback": "Chose Yes: but only because a square has order \\(4\\). Tied the answer to the square's symmetry, but any shape rotated about any point stays congruent, whatever its order.",
        "misconceptionId": "G6-CONGRUENT:w6-D"
      }
    ],
    "retryHint": "Compare one side and one angle of PQXY with the matching side and angle of its image.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-CONGRUENT:w6-A",
        "description": "Chose No: the turned square points a different way",
        "rootCause": "Congruent and Similar Shapes Confused (Same Size or Only Same Shape) — Took a change of direction for a change of shape, but congruent means the same shape and size, wherever the image faces.",
        "remediation": "Congruent shapes match side for side and angle for angle, whatever their position. Similar shapes have the same angles but may differ in size. Match vertices in the order the names are written."
      },
      {
        "misconceptionId": "G6-ENLARGE:w6-B",
        "description": "Chose No: only a translation keeps a shape congruent",
        "rootCause": "Enlargement Done Wrongly (Every Length Multiplied, Angles Kept) — Kept congruence for slides alone, but reflections and rotations keep every length and angle too; only an enlargement changes the size.",
        "remediation": "An enlargement by scale factor k multiplies every length (and every coordinate, from the origin) by k and keeps every angle: the image is similar, not congruent."
      },
      {
        "misconceptionId": "G6-CONGRUENT:w6-D",
        "description": "Chose Yes: but only because a square has order \\(4\\)",
        "rootCause": "Congruent and Similar Shapes Confused (Same Size or Only Same Shape) — Tied the answer to the square's symmetry, but any shape rotated about any point stays congruent, whatever its order.",
        "remediation": "Congruent shapes match side for side and angle for angle, whatever their position. Similar shapes have the same angles but may differ in size. Match vertices in the order the names are written."
      }
    ]
  },
  {
    "itemId": "w7",
    "order": 7,
    "cluster": "C2",
    "clusterName": "Symmetry and congruence",
    "question": "Which of these letters has no line of symmetry?",
    "options": [
      {
        "text": "the letter Z",
        "correct": true,
        "feedback": "Correct. Every fold of the letter Z leaves its slanting stroke facing the wrong way, so it has no line of symmetry; it fits itself only after a half turn."
      },
      {
        "text": "the letter B",
        "correct": false,
        "feedback": "Chose the letter B. Tried only an upright fold of the letter B and missed the fold across its middle, which puts the top loop on the bottom loop.",
        "misconceptionId": "G6-LINESYM:w7-B"
      },
      {
        "text": "the letter O",
        "correct": false,
        "feedback": "Chose the letter O. Took a curved letter to have no straight edge to fold along; the letter O folds onto itself both upright and across.",
        "misconceptionId": "G6-LINESYM:w7-C"
      },
      {
        "text": "the letter M",
        "correct": false,
        "feedback": "Chose the letter M. Missed the upright fold down the middle of the letter M, which puts one slanting stroke exactly on the other.",
        "misconceptionId": "G6-LINESYM:w7-D"
      }
    ],
    "retryHint": "For each letter, picture folding it upright and then across, and check whether the two halves would lie exactly on top of each other.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-LINESYM:w7-B",
        "description": "Chose the letter B",
        "rootCause": "Lines of Symmetry Miscounted (Folds That Match) — Tried only an upright fold of the letter B and missed the fold across its middle, which puts the top loop on the bottom loop.",
        "remediation": "A line of symmetry is a fold that lays one half exactly on the other. Test every fold through the centre: a regular polygon with n sides has n lines; a rectangle has 2; a parallelogram has none."
      },
      {
        "misconceptionId": "G6-LINESYM:w7-C",
        "description": "Chose the letter O",
        "rootCause": "Lines of Symmetry Miscounted (Folds That Match) — Took a curved letter to have no straight edge to fold along; the letter O folds onto itself both upright and across.",
        "remediation": "A line of symmetry is a fold that lays one half exactly on the other. Test every fold through the centre: a regular polygon with n sides has n lines; a rectangle has 2; a parallelogram has none."
      },
      {
        "misconceptionId": "G6-LINESYM:w7-D",
        "description": "Chose the letter M",
        "rootCause": "Lines of Symmetry Miscounted (Folds That Match) — Missed the upright fold down the middle of the letter M, which puts one slanting stroke exactly on the other.",
        "remediation": "A line of symmetry is a fold that lays one half exactly on the other. Test every fold through the centre: a regular polygon with n sides has n lines; a rectangle has 2; a parallelogram has none."
      }
    ]
  },
  {
    "itemId": "w8",
    "order": 8,
    "cluster": "C5",
    "clusterName": "Rotation and enlargement",
    "question": "A wheel makes a half turn about its centre. Which statement is true?",
    "options": [
      {
        "text": "It turns \\(180\\)°, but only clockwise",
        "correct": false,
        "feedback": "Chose It turns \\(180\\)°, but only clockwise. Treated a half turn like a quarter turn, where the direction matters; \\(180\\)° either way round ends at the same place.",
        "misconceptionId": "G6-ROTATE:w8-A"
      },
      {
        "text": "It turns \\(180\\)°, and either direction gives the same turn",
        "correct": true,
        "feedback": "Correct. A full turn is \\(360\\)°, so a half turn is \\(360\\)° ÷ \\(2 = 180\\)°; going \\(180\\)° clockwise or \\(180\\)° anticlockwise ends in the same place."
      },
      {
        "text": "It turns \\(90\\)°, in either direction",
        "correct": false,
        "feedback": "Chose It turns \\(90\\)°, in either direction. Took a half turn as a quarter turn of \\(90\\)°; half of a full turn is \\(360\\)° ÷ \\(2 = 180\\)°.",
        "misconceptionId": "G6-ROTATE:w8-C"
      },
      {
        "text": "It turns \\(50\\)°, in either direction",
        "correct": false,
        "feedback": "Chose It turns \\(50\\)°, in either direction. Took half as \\(50\\), as in half of \\(100\\); a turn is measured out of \\(360\\)°, and half of it is \\(180\\)°.",
        "misconceptionId": "G6-ROTATE:w8-D"
      }
    ],
    "retryHint": "Start from how many degrees make one full turn of the wheel.",
    "backward": "Chapter 9 of this grade, a half turn is \\(180\\)°.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-ROTATE:w8-A",
        "description": "Chose It turns \\(180\\)°, but only clockwise",
        "rootCause": "Rotation Turned the Wrong Way or About the Wrong Centre — Treated a half turn like a quarter turn, where the direction matters; \\(180\\)° either way round ends at the same place.",
        "remediation": "Clockwise follows a clock's hands. About the origin, a quarter turn clockwise sends (x, y) to (y, −x), anticlockwise to (−y, x), and a half turn to (−x, −y). About a vertex, turn the steps from that vertex."
      },
      {
        "misconceptionId": "G6-ROTATE:w8-C",
        "description": "Chose It turns \\(90\\)°, in either direction",
        "rootCause": "Rotation Turned the Wrong Way or About the Wrong Centre — Took a half turn as a quarter turn of \\(90\\)°; half of a full turn is \\(360\\)° ÷ \\(2 = 180\\)°.",
        "remediation": "Clockwise follows a clock's hands. About the origin, a quarter turn clockwise sends (x, y) to (y, −x), anticlockwise to (−y, x), and a half turn to (−x, −y). About a vertex, turn the steps from that vertex."
      },
      {
        "misconceptionId": "G6-ROTATE:w8-D",
        "description": "Chose It turns \\(50\\)°, in either direction",
        "rootCause": "Rotation Turned the Wrong Way or About the Wrong Centre — Took half as \\(50\\), as in half of \\(100\\); a turn is measured out of \\(360\\)°, and half of it is \\(180\\)°.",
        "remediation": "Clockwise follows a clock's hands. About the origin, a quarter turn clockwise sends (x, y) to (y, −x), anticlockwise to (−y, x), and a half turn to (−x, −y). About a vertex, turn the steps from that vertex."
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
    "question": "Is a rhombus a regular polygon, and why?",
    "options": [
      {
        "text": "Yes: all four of its sides are equal",
        "correct": false,
        "feedback": "Chose Yes: all four of its sides are equal. Took equal sides alone as the test for regular, but a regular polygon needs equal angles as well. A rhombus is not regular.",
        "misconceptionId": "G6-POLYNAME:d1-A"
      },
      {
        "text": "Yes: both pairs of its opposite sides are parallel",
        "correct": false,
        "feedback": "Chose Yes: both pairs of its opposite sides are parallel. Used parallel sides as the test for regular, but parallel sides say nothing about equal sides or equal angles. A rhombus is not regular.",
        "misconceptionId": "G6-POLYNAME:d1-B"
      },
      {
        "text": "No: its sides are equal, but its angles need not be",
        "correct": true,
        "feedback": "Correct. Regular means all sides equal AND all angles equal; a rhombus has four equal sides, but its angles need not be equal, so a rhombus is not regular."
      },
      {
        "text": "No: its sides are not all the same length",
        "correct": false,
        "feedback": "Chose No: its sides are not all the same length. Gave the rhombus the unequal sides of a parallelogram; the verdict is right, but the reason is false, since a rhombus has four equal sides.",
        "misconceptionId": "G6-QUADNAME:d1-D"
      }
    ],
    "backward": "New in this chapter; no Stage 6 source covers regular polygons beyond naming them.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-POLYNAME:d1-A",
        "description": "Chose Yes: all four of its sides are equal",
        "rootCause": "Polygon Named by the Wrong Number of Sides — Took equal sides alone as the test for regular, but a regular polygon needs equal angles as well.",
        "remediation": "A rhombus is not regular."
      },
      {
        "misconceptionId": "G6-POLYNAME:d1-B",
        "description": "Chose Yes: both pairs of its opposite sides are parallel",
        "rootCause": "Polygon Named by the Wrong Number of Sides — Used parallel sides as the test for regular, but parallel sides say nothing about equal sides or equal angles.",
        "remediation": "A rhombus is not regular."
      },
      {
        "misconceptionId": "G6-QUADNAME:d1-D",
        "description": "Chose No: its sides are not all the same length",
        "rootCause": "Quadrilateral Named From the Wrong Property (Parallel and Equal Sides) — Gave the rhombus the unequal sides of a parallelogram; the verdict is right, but the reason is false, since a rhombus has four equal sides.",
        "remediation": "Trapezium: exactly one pair of parallel sides. Parallelogram: two pairs. Rhombus: four equal sides. Rectangle: four right angles. Square: both. Kite: two pairs of equal sides next to each other."
      }
    ]
  },
  {
    "itemId": "d2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Translation and reflection",
    "question": "P is reflected in the \\(x\\)-axis. P sits \\(4\\) squares above (\\(5\\), \\(1\\)); find P′.",
    "options": [
      {
        "text": "(\\(−5\\), \\(5\\))",
        "correct": false,
        "feedback": "Chose (\\(−5\\), \\(5\\)). Changed the sign of \\(x\\) after finding P(\\(5\\), \\(5\\)), the rule for the \\(y\\)-axis. The \\(x\\)-axis mirror keeps \\(x = 5\\) and makes \\(y = −5\\).",
        "misconceptionId": "G6-REFLECT:d2-A"
      },
      {
        "text": "(\\(5\\), \\(−5\\))",
        "correct": true,
        "feedback": "Correct. First P: \\(1 + 4 = 5\\), so P is (\\(5\\), \\(5\\)). The \\(x\\)-axis keeps \\(x\\) and changes the sign of \\(y\\), so P′ is (\\(5\\), \\(−5\\))."
      },
      {
        "text": "(\\(5\\), \\(−1\\))",
        "correct": false,
        "feedback": "Chose (\\(5\\), \\(−1\\)). Reflected (\\(5\\), \\(1\\)) itself and left out the \\(4\\) squares up. P is \\(4\\) squares above it, \\(1 + 4 = 5\\), so P is (\\(5\\), \\(5\\)) before reflecting.",
        "misconceptionId": "G6-REFLECT:d2-C"
      },
      {
        "text": "(\\(−5\\), \\(−5\\))",
        "correct": false,
        "feedback": "Chose (\\(−5\\), \\(−5\\)). Changed both signs of P(\\(5\\), \\(5\\)), which is a half turn about O. In the \\(x\\)-axis only the \\(y\\)-coordinate changes sign.",
        "misconceptionId": "G6-ROTATE:d2-D"
      }
    ],
    "backward": "New in this chapter; no Stage 6 source covers a reflection in an axis written with signs; coordinates from Chapter 8 of this grade.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-REFLECT:d2-A",
        "description": "Chose (\\(−5\\), \\(5\\))",
        "rootCause": "Reflection Rule Misapplied (Mirror Axis and Image Distance) — Changed the sign of \\(x\\) after finding P(\\(5\\), \\(5\\)), the rule for the \\(y\\)-axis.",
        "remediation": "The \\(x\\)-axis mirror keeps \\(x = 5\\) and makes \\(y = −5\\)."
      },
      {
        "misconceptionId": "G6-REFLECT:d2-C",
        "description": "Chose (\\(5\\), \\(−1\\))",
        "rootCause": "Reflection Rule Misapplied (Mirror Axis and Image Distance) — Reflected (\\(5\\), \\(1\\)) itself and left out the \\(4\\) squares up.",
        "remediation": "P is \\(4\\) squares above it, \\(1 + 4 = 5\\), so P is (\\(5\\), \\(5\\)) before reflecting."
      },
      {
        "misconceptionId": "G6-ROTATE:d2-D",
        "description": "Chose (\\(−5\\), \\(−5\\))",
        "rootCause": "Rotation Turned the Wrong Way or About the Wrong Centre — Changed both signs of P(\\(5\\), \\(5\\)), which is a half turn about O.",
        "remediation": "In the \\(x\\)-axis only the \\(y\\)-coordinate changes sign."
      }
    ]
  },
  {
    "itemId": "d3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Symmetry and congruence",
    "question": "Which line is a mirror line of every rectangle?",
    "options": [
      {
        "text": "a diagonal",
        "correct": false,
        "feedback": "Chose a diagonal. Took a rectangle's diagonal as a mirror line; folded along it, one half lands crooked over the other unless the rectangle is a square.",
        "misconceptionId": "G6-LINESYM:d3-A"
      },
      {
        "text": "the line from a corner to the midpoint of a longer side",
        "correct": false,
        "feedback": "Chose the line from a corner to the midpoint of a longer side. Took a line through the middle of one side to halve the shape; folded there, a triangle lands on part of the rest, and the two parts differ in shape.",
        "misconceptionId": "G6-LINESYM:d3-B"
      },
      {
        "text": "the line joining the midpoints of two neighbouring sides",
        "correct": false,
        "feedback": "Chose the line joining the midpoints of two neighbouring sides. Joined two sides that meet at a corner; folding there only lays a small corner triangle on the rest, and the two parts differ.",
        "misconceptionId": "G6-LINESYM:d3-C"
      },
      {
        "text": "the line joining the midpoints of two opposite sides",
        "correct": true,
        "feedback": "Correct. Folding along the line through the midpoints of two opposite sides puts each half exactly on the other, in every rectangle."
      }
    ],
    "backward": "New in this chapter; no Stage 6 source covers mirror lines.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-LINESYM:d3-A",
        "description": "Chose a diagonal",
        "rootCause": "Lines of Symmetry Miscounted (Folds That Match) — Took a rectangle's diagonal as a mirror line; folded along it, one half lands crooked over the other unless the rectangle is a square.",
        "remediation": "A line of symmetry is a fold that lays one half exactly on the other. Test every fold through the centre: a regular polygon with n sides has n lines; a rectangle has 2; a parallelogram has none."
      },
      {
        "misconceptionId": "G6-LINESYM:d3-B",
        "description": "Chose the line from a corner to the midpoint of a longer side",
        "rootCause": "Lines of Symmetry Miscounted (Folds That Match) — Took a line through the middle of one side to halve the shape; folded there, a triangle lands on part of the rest, and the two parts differ in shape.",
        "remediation": "A line of symmetry is a fold that lays one half exactly on the other. Test every fold through the centre: a regular polygon with n sides has n lines; a rectangle has 2; a parallelogram has none."
      },
      {
        "misconceptionId": "G6-LINESYM:d3-C",
        "description": "Chose the line joining the midpoints of two neighbouring sides",
        "rootCause": "Lines of Symmetry Miscounted (Folds That Match) — Joined two sides that meet at a corner; folding there only lays a small corner triangle on the rest, and the two parts differ.",
        "remediation": "A line of symmetry is a fold that lays one half exactly on the other. Test every fold through the centre: a regular polygon with n sides has n lines; a rectangle has 2; a parallelogram has none."
      }
    ]
  },
  {
    "itemId": "d4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Rotation and enlargement",
    "question": "In the figure, ΔABC is rotated \\(90\\)° clockwise about the origin. Find the point B′.<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 404 404\" width=\"404\" height=\"404\" role=\"img\" aria-label=\"A coordinate grid with x from −6 to 6 and y from −6 to 6; point A at (1, 1); point B at (5, −2); point C at (1, −2); segment AB is drawn; segment BC is drawn; segment CA is drawn.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with x from −6 to 6 and y from −6 to 6; point A at (1, 1); point B at (5, −2); point C at (1, −2); segment AB is drawn; segment BC is drawn; segment CA is drawn.</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"34\" x2=\"118\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"34\" x2=\"146\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"34\" x2=\"174\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"34\" x2=\"202\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"230\" y1=\"34\" x2=\"230\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"258\" y1=\"34\" x2=\"258\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"286\" y1=\"34\" x2=\"286\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"314\" y1=\"34\" x2=\"314\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"342\" y1=\"34\" x2=\"342\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"370\" y1=\"34\" x2=\"370\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"370\" x2=\"370\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"342\" x2=\"370\" y2=\"342\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"314\" x2=\"370\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"286\" x2=\"370\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"258\" x2=\"370\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"230\" x2=\"370\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"202\" x2=\"370\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"174\" x2=\"370\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"146\" x2=\"370\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"370\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"370\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"370\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"370\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"202\" x2=\"382\" y2=\"202\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"388,202 379,197 379,207\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"202\" y1=\"380\" x2=\"202\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"202,16 197,25 207,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"386\" y=\"222\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">x</text>\n<text class=\"axis-name\" x=\"212\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">y</text>\n<text class=\"xt\" x=\"34\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−6</text>\n<text class=\"xt\" x=\"62\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−5</text>\n<text class=\"xt\" x=\"90\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−4</text>\n<text class=\"xt\" x=\"118\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−3</text>\n<text class=\"xt\" x=\"146\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"xt\" x=\"174\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"xt\" x=\"230\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"258\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"286\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"xt\" x=\"314\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"xt\" x=\"342\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"xt\" x=\"370\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"yt\" x=\"197\" y=\"374\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−6</text>\n<text class=\"yt\" x=\"197\" y=\"346\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−5</text>\n<text class=\"yt\" x=\"197\" y=\"318\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−4</text>\n<text class=\"yt\" x=\"197\" y=\"290\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−3</text>\n<text class=\"yt\" x=\"197\" y=\"262\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"yt\" x=\"197\" y=\"234\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"yt\" x=\"197\" y=\"178\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"yt\" x=\"197\" y=\"150\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"197\" y=\"122\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"yt\" x=\"197\" y=\"94\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"197\" y=\"66\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"yt\" x=\"197\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"origin\" x=\"197\" y=\"217\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<line class=\"segment\" x1=\"230\" y1=\"174\" x2=\"342\" y2=\"258\" stroke=\"#1f2937\" stroke-width=\"2.5\"/>\n<line class=\"segment\" x1=\"342\" y1=\"258\" x2=\"230\" y2=\"258\" stroke=\"#1f2937\" stroke-width=\"2.5\"/>\n<line class=\"segment\" x1=\"230\" y1=\"258\" x2=\"230\" y2=\"174\" stroke=\"#1f2937\" stroke-width=\"2.5\"/>\n<circle class=\"pt\" id=\"pt-A\" cx=\"230\" cy=\"174\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"237\" y=\"166\" text-anchor=\"start\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">A</text>\n<circle class=\"pt\" id=\"pt-B\" cx=\"342\" cy=\"258\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"349\" y=\"250\" text-anchor=\"start\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">B</text>\n<circle class=\"pt\" id=\"pt-C\" cx=\"230\" cy=\"258\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"237\" y=\"250\" text-anchor=\"start\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">C</text>\n</svg></div>",
    "options": [
      {
        "text": "(\\(−2\\), \\(−5\\))",
        "correct": true,
        "feedback": "Correct. B is at (\\(5\\), \\(−2\\)), \\(5\\) units right and \\(2\\) units down; a quarter turn clockwise takes right to down and down to left, so B′ is \\(2\\) units left and \\(5\\) units down, (\\(−2\\), \\(−5\\))."
      },
      {
        "text": "(\\(−2\\), \\(−1\\))",
        "correct": false,
        "feedback": "Chose (\\(−2\\), \\(−1\\)). Turned vertex C(\\(1\\), \\(−2\\)) instead of B; C′ is (\\(−2\\), \\(−1\\)), but B is the vertex at (\\(5\\), \\(−2\\)), and B′ is (\\(−2\\), \\(−5\\)).",
        "misconceptionId": "G6-ROTATE:d4-B"
      },
      {
        "text": "(\\(−5\\), \\(2\\))",
        "correct": false,
        "feedback": "Chose (\\(−5\\), \\(2\\)). Changed both signs, which is a half turn of \\(180\\)°; a quarter turn clockwise also swaps the coordinates, giving (\\(−2\\), \\(−5\\)).",
        "misconceptionId": "G6-ROTATE:d4-C"
      },
      {
        "text": "(\\(2\\), \\(5\\))",
        "correct": false,
        "feedback": "Chose (\\(2\\), \\(5\\)). Rotated B anticlockwise instead of clockwise; turning the way a clock's hands go sends B(\\(5\\), \\(−2\\)) to (\\(−2\\), \\(−5\\)).",
        "misconceptionId": "G6-ROTATE:d4-D"
      }
    ],
    "backward": "Chapter 9 of this grade, a quarter turn is \\(90\\)° and clockwise is the way a clock's hands move; rotation on coordinates is new in this chapter.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-ROTATE:d4-B",
        "description": "Chose (\\(−2\\), \\(−1\\))",
        "rootCause": "Rotation Turned the Wrong Way or About the Wrong Centre — Turned vertex C(\\(1\\), \\(−2\\)) instead of B; C′ is (\\(−2\\), \\(−1\\)), but B is the vertex at (\\(5\\), \\(−2\\)), and B′ is (\\(−2\\), \\(−5\\)).",
        "remediation": "Clockwise follows a clock's hands. About the origin, a quarter turn clockwise sends (x, y) to (y, −x), anticlockwise to (−y, x), and a half turn to (−x, −y). About a vertex, turn the steps from that vertex."
      },
      {
        "misconceptionId": "G6-ROTATE:d4-C",
        "description": "Chose (\\(−5\\), \\(2\\))",
        "rootCause": "Rotation Turned the Wrong Way or About the Wrong Centre — Changed both signs, which is a half turn of \\(180\\)°; a quarter turn clockwise also swaps the coordinates, giving (\\(−2\\), \\(−5\\)).",
        "remediation": "Clockwise follows a clock's hands. About the origin, a quarter turn clockwise sends (x, y) to (y, −x), anticlockwise to (−y, x), and a half turn to (−x, −y). About a vertex, turn the steps from that vertex."
      },
      {
        "misconceptionId": "G6-ROTATE:d4-D",
        "description": "Chose (\\(2\\), \\(5\\))",
        "rootCause": "Rotation Turned the Wrong Way or About the Wrong Centre — Rotated B anticlockwise instead of clockwise; turning the way a clock's hands go sends B(\\(5\\), \\(−2\\)) to (\\(−2\\), \\(−5\\)).",
        "remediation": "Clockwise follows a clock's hands. About the origin, a quarter turn clockwise sends (x, y) to (y, −x), anticlockwise to (−y, x), and a half turn to (−x, −y). About a vertex, turn the steps from that vertex."
      }
    ]
  },
  {
    "itemId": "d5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Maps, plans and distance on a grid",
    "question": "\\(1\\) cm represents \\(2\\) km. What map length shows \\(10\\) km plus \\(8\\) km?",
    "options": [
      {
        "text": "\\(5\\) cm",
        "correct": false,
        "feedback": "Chose \\(5\\) cm. Divided only the first part, \\(10 ÷ 2 = 5\\), and left out the \\(8\\) km that comes after it.",
        "misconceptionId": "G6-MAPSCALE:d5-A"
      },
      {
        "text": "\\(13\\) cm",
        "correct": false,
        "feedback": "Chose \\(13\\) cm. Scaled the first part, \\(10 ÷ 2 = 5\\), but added the next \\(8\\) km as \\(8\\) cm: \\(5 + 8 = 13\\).",
        "misconceptionId": "G6-MAPSCALE:d5-B"
      },
      {
        "text": "\\(9\\) cm",
        "correct": true,
        "feedback": "Correct. The whole length is \\(10 + 8 = 18\\) km, and each centimetre stands for \\(2\\) km, so the map length is \\(18 ÷ 2 = 9\\) cm."
      },
      {
        "text": "\\(18\\) cm",
        "correct": false,
        "feedback": "Chose \\(18\\) cm. Added the parts, \\(10 + 8 = 18\\), then wrote the \\(18\\) km as \\(18\\) cm, leaving the scale out of the working.",
        "misconceptionId": "G6-MAPSCALE:d5-D"
      }
    ],
    "backward": "A scale is a ratio, from Chapter 6 of this grade; changing a real length into a map length is new in this chapter.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-MAPSCALE:d5-A",
        "description": "Chose \\(5\\) cm",
        "rootCause": "Map or Plan Scale Used the Wrong Way (Scale Ratio) — Divided only the first part, \\(10 ÷ 2 = 5\\), and left out the \\(8\\) km that comes after it.",
        "remediation": "On a 1 : n scale, real length = map length × n and map length = real length ÷ n; both numbers are in the same unit, so change cm to m (÷ 100) or km (÷ 100 000) at the end."
      },
      {
        "misconceptionId": "G6-MAPSCALE:d5-B",
        "description": "Chose \\(13\\) cm",
        "rootCause": "Map or Plan Scale Used the Wrong Way (Scale Ratio) — Scaled the first part, \\(10 ÷ 2 = 5\\), but added the next \\(8\\) km as \\(8\\) cm: \\(5 + 8 = 13\\).",
        "remediation": "On a 1 : n scale, real length = map length × n and map length = real length ÷ n; both numbers are in the same unit, so change cm to m (÷ 100) or km (÷ 100 000) at the end."
      },
      {
        "misconceptionId": "G6-MAPSCALE:d5-D",
        "description": "Chose \\(18\\) cm",
        "rootCause": "Map or Plan Scale Used the Wrong Way (Scale Ratio) — Added the parts, \\(10 + 8 = 18\\), then wrote the \\(18\\) km as \\(18\\) cm, leaving the scale out of the working.",
        "remediation": "On a 1 : n scale, real length = map length × n and map length = real length ÷ n; both numbers are in the same unit, so change cm to m (÷ 100) or km (÷ 100 000) at the end."
      }
    ]
  },
  {
    "itemId": "d6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "Every length on a \\(1\\) to \\(20\\) plan is doubled. Find the new scale.",
    "options": [
      {
        "text": "new scale \\(1\\) to \\(40\\)",
        "correct": false,
        "feedback": "Chose new scale \\(1\\) to \\(40\\). Multiplied the scale number by \\(2\\), \\(20 × 2 = 40\\), as if it were a length on the plan; the real lengths do not grow, so the plan lengths double and the scale number halves.",
        "misconceptionId": "G6-MAPSCALE:d6-A"
      },
      {
        "text": "new scale \\(1\\) to \\(22\\)",
        "correct": false,
        "feedback": "Chose new scale \\(1\\) to \\(22\\). Added \\(2\\) to the scale number: \\(20 + 2 = 22\\), but doubling multiplies the plan lengths by \\(2\\), so the scale becomes \\(20 ÷ 2 = 10\\).",
        "misconceptionId": "G6-MAPSCALE:d6-B"
      },
      {
        "text": "new scale \\(1\\) to \\(20\\)",
        "correct": false,
        "feedback": "Chose new scale \\(1\\) to \\(20\\). Kept the old scale, treating the doubled copy as the same plan, but every plan length is now twice as long for the same real length, so \\(1\\) cm represents \\(20 ÷ 2 = 10\\) cm.",
        "misconceptionId": "G6-MAPSCALE:d6-C"
      },
      {
        "text": "new scale \\(1\\) to \\(10\\)",
        "correct": true,
        "feedback": "Correct. Doubling every plan length is an enlargement by scale factor \\(2\\); the real lengths stay the same, so \\(2\\) cm on the new plan represents \\(20\\) cm, and \\(1\\) cm represents \\(20 ÷ 2 = 10\\) cm: \\(1\\) to \\(10\\)."
      }
    ],
    "backward": "Chapter 6 of this grade, a scale is a ratio; enlarging a plan is new in this chapter.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-MAPSCALE:d6-A",
        "description": "Chose new scale \\(1\\) to \\(40\\)",
        "rootCause": "Map or Plan Scale Used the Wrong Way (Scale Ratio) — Multiplied the scale number by \\(2\\), \\(20 × 2 = 40\\), as if it were a length on the plan; the real lengths do not grow, so the plan lengths double and the scale number halves.",
        "remediation": "On a 1 : n scale, real length = map length × n and map length = real length ÷ n; both numbers are in the same unit, so change cm to m (÷ 100) or km (÷ 100 000) at the end."
      },
      {
        "misconceptionId": "G6-MAPSCALE:d6-B",
        "description": "Chose new scale \\(1\\) to \\(22\\)",
        "rootCause": "Map or Plan Scale Used the Wrong Way (Scale Ratio) — Added \\(2\\) to the scale number: \\(20 + 2 = 22\\), but doubling multiplies the plan lengths by \\(2\\), so the scale becomes \\(20 ÷ 2 = 10\\).",
        "remediation": "On a 1 : n scale, real length = map length × n and map length = real length ÷ n; both numbers are in the same unit, so change cm to m (÷ 100) or km (÷ 100 000) at the end."
      },
      {
        "misconceptionId": "G6-MAPSCALE:d6-C",
        "description": "Chose new scale \\(1\\) to \\(20\\)",
        "rootCause": "Map or Plan Scale Used the Wrong Way (Scale Ratio) — Kept the old scale, treating the doubled copy as the same plan, but every plan length is now twice as long for the same real length, so \\(1\\) cm represents \\(20 ÷ 2 = 10\\) cm.",
        "remediation": "On a 1 : n scale, real length = map length × n and map length = real length ÷ n; both numbers are in the same unit, so change cm to m (÷ 100) or km (÷ 100 000) at the end."
      }
    ]
  },
  {
    "itemId": "d7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Triangles, quadrilaterals, circles and regular polygons",
    "question": "A circle has radius \\(6\\) cm. How long is its longest chord?",
    "options": [
      {
        "text": "\\(12\\) cm",
        "correct": true,
        "feedback": "Correct. The longest chord passes through the centre, so it is a diameter: \\(2 × 6 = 12\\) cm."
      },
      {
        "text": "\\(3\\) cm",
        "correct": false,
        "feedback": "Chose \\(3\\) cm. Halved the \\(6\\) cm as if it were the diameter, \\(6 ÷ 2 = 3\\), when \\(6\\) cm is the radius and must be doubled. The longest chord is \\(12\\) cm.",
        "misconceptionId": "G6-CIRCLE:d7-B"
      },
      {
        "text": "\\(6\\) cm",
        "correct": false,
        "feedback": "Chose \\(6\\) cm. Gave the radius, the longest line from the centre, as the longest chord, but a chord runs from one point on the circle to another. The longest chord is a diameter, \\(12\\) cm.",
        "misconceptionId": "G6-CIRCLE:d7-C"
      },
      {
        "text": "\\(24\\) cm",
        "correct": false,
        "feedback": "Chose \\(24\\) cm. Doubled twice, \\(2 × 6 = 12\\) and then \\(2 × 12 = 24\\), treating the diameter as a radius to double again. The longest chord is the diameter, \\(12\\) cm.",
        "misconceptionId": "G6-CIRCLE:d7-D"
      }
    ],
    "backward": "New in this chapter; no Stage 6 source covers chords and diameters.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-CIRCLE:d7-B",
        "description": "Chose \\(3\\) cm",
        "rootCause": "Circle Parts Confused (Radius, Diameter, Chord) — Halved the \\(6\\) cm as if it were the diameter, \\(6 ÷ 2 = 3\\), when \\(6\\) cm is the radius and must be doubled.",
        "remediation": "The longest chord is \\(12\\) cm."
      },
      {
        "misconceptionId": "G6-CIRCLE:d7-C",
        "description": "Chose \\(6\\) cm",
        "rootCause": "Circle Parts Confused (Radius, Diameter, Chord) — Gave the radius, the longest line from the centre, as the longest chord, but a chord runs from one point on the circle to another.",
        "remediation": "The longest chord is a diameter, \\(12\\) cm."
      },
      {
        "misconceptionId": "G6-CIRCLE:d7-D",
        "description": "Chose \\(24\\) cm",
        "rootCause": "Circle Parts Confused (Radius, Diameter, Chord) — Doubled twice, \\(2 × 6 = 12\\) and then \\(2 × 12 = 24\\), treating the diameter as a radius to double again.",
        "remediation": "The longest chord is the diameter, \\(12\\) cm."
      }
    ]
  },
  {
    "itemId": "d8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Translation and reflection",
    "question": "In the figure, after ΔABC is translated \\(4\\) squares left and \\(3\\) up, find B′.<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 376 292\" width=\"376\" height=\"292\" role=\"img\" aria-label=\"A coordinate grid with x from −2 to 9 and y from −5 to 3; point A at (2, −2); point B at (5, −4); point C at (6, −1); segment AB is drawn; segment BC is drawn; segment CA is drawn.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with x from −2 to 9 and y from −5 to 3; point A at (2, −2); point B at (5, −4); point C at (6, −1); segment AB is drawn; segment BC is drawn; segment CA is drawn.</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"34\" x2=\"118\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"34\" x2=\"146\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"34\" x2=\"174\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"34\" x2=\"202\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"230\" y1=\"34\" x2=\"230\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"258\" y1=\"34\" x2=\"258\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"286\" y1=\"34\" x2=\"286\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"314\" y1=\"34\" x2=\"314\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"342\" y1=\"34\" x2=\"342\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"258\" x2=\"342\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"230\" x2=\"342\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"202\" x2=\"342\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"174\" x2=\"342\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"146\" x2=\"342\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"342\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"342\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"342\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"342\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"118\" x2=\"354\" y2=\"118\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"360,118 351,113 351,123\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"90\" y1=\"268\" x2=\"90\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"90,16 85,25 95,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"358\" y=\"138\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">x</text>\n<text class=\"axis-name\" x=\"100\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">y</text>\n<text class=\"xt\" x=\"34\" y=\"133\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"xt\" x=\"62\" y=\"133\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"xt\" x=\"118\" y=\"133\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"146\" y=\"133\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"174\" y=\"133\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"xt\" x=\"202\" y=\"133\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"xt\" x=\"230\" y=\"133\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"xt\" x=\"258\" y=\"133\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"xt\" x=\"286\" y=\"133\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"xt\" x=\"314\" y=\"133\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"xt\" x=\"342\" y=\"133\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">9</text>\n<text class=\"yt\" x=\"85\" y=\"262\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−5</text>\n<text class=\"yt\" x=\"85\" y=\"234\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−4</text>\n<text class=\"yt\" x=\"85\" y=\"206\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−3</text>\n<text class=\"yt\" x=\"85\" y=\"178\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"yt\" x=\"85\" y=\"150\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"yt\" x=\"85\" y=\"94\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"yt\" x=\"85\" y=\"66\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"85\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"origin\" x=\"85\" y=\"133\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<line class=\"segment\" x1=\"146\" y1=\"174\" x2=\"230\" y2=\"230\" stroke=\"#1f2937\" stroke-width=\"2.5\"/>\n<line class=\"segment\" x1=\"230\" y1=\"230\" x2=\"258\" y2=\"146\" stroke=\"#1f2937\" stroke-width=\"2.5\"/>\n<line class=\"segment\" x1=\"258\" y1=\"146\" x2=\"146\" y2=\"174\" stroke=\"#1f2937\" stroke-width=\"2.5\"/>\n<circle class=\"pt\" id=\"pt-A\" cx=\"146\" cy=\"174\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"153\" y=\"166\" text-anchor=\"start\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">A</text>\n<circle class=\"pt\" id=\"pt-B\" cx=\"230\" cy=\"230\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"237\" y=\"222\" text-anchor=\"start\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">B</text>\n<circle class=\"pt\" id=\"pt-C\" cx=\"258\" cy=\"146\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"265\" y=\"138\" text-anchor=\"start\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">C</text>\n</svg></div>",
    "options": [
      {
        "text": "(\\(1\\), \\(−4\\))",
        "correct": false,
        "feedback": "Chose (\\(1\\), \\(−4\\)). Moved B \\(4\\) squares left but not up: \\(5 − 4 = 1\\), and \\(y\\) stayed \\(−4\\). The \\(3\\) up gives \\(−4 + 3 = −1\\).",
        "misconceptionId": "G6-TRANSLATE:d8-A"
      },
      {
        "text": "(\\(1\\), \\(−1\\))",
        "correct": true,
        "feedback": "Correct. B is at (\\(5\\), \\(−4\\)). Left \\(4\\) gives \\(5 − 4 = 1\\), and up \\(3\\) gives \\(−4 + 3 = −1\\), so B′ is (\\(1\\), \\(−1\\))."
      },
      {
        "text": "(\\(9\\), \\(−1\\))",
        "correct": false,
        "feedback": "Chose (\\(9\\), \\(−1\\)). Went \\(4\\) squares right from B, the wrong way: \\(5 + 4 = 9\\). Left makes \\(x\\) smaller: \\(5 − 4 = 1\\).",
        "misconceptionId": "G6-TRANSLATE:d8-C"
      },
      {
        "text": "(\\(2\\), \\(0\\))",
        "correct": false,
        "feedback": "Chose (\\(2\\), \\(0\\)). Swapped the two amounts, moving B \\(3\\) left and \\(4\\) up: \\(5 − 3 = 2\\) and \\(−4 + 4 = 0\\). The move is \\(4\\) left and \\(3\\) up.",
        "misconceptionId": "G6-SWAP:d8-D"
      }
    ],
    "backward": "6Gp2, predicting where a polygon will be after one reflection, one translation or a \\(90\\)° rotation about a vertex, from earlier years, extended here to coordinates.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-TRANSLATE:d8-A",
        "description": "Chose (\\(1\\), \\(−4\\))",
        "rootCause": "Translation Moved the Wrong Coordinate or Way — Moved B \\(4\\) squares left but not up: \\(5 − 4 = 1\\), and \\(y\\) stayed \\(−4\\).",
        "remediation": "The \\(3\\) up gives \\(−4 + 3 = −1\\)."
      },
      {
        "misconceptionId": "G6-TRANSLATE:d8-C",
        "description": "Chose (\\(9\\), \\(−1\\))",
        "rootCause": "Translation Moved the Wrong Coordinate or Way — Went \\(4\\) squares right from B, the wrong way: \\(5 + 4 = 9\\).",
        "remediation": "Left makes \\(x\\) smaller: \\(5 − 4 = 1\\)."
      },
      {
        "misconceptionId": "G6-SWAP:d8-D",
        "description": "Chose (\\(2\\), \\(0\\))",
        "rootCause": "Values Swapped (Order Confused) — Swapped the two amounts, moving B \\(3\\) left and \\(4\\) up: \\(5 − 3 = 2\\) and \\(−4 + 4 = 0\\).",
        "remediation": "The move is \\(4\\) left and \\(3\\) up."
      }
    ]
  },
  {
    "itemId": "d9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Symmetry and congruence",
    "question": "Which capital letter has rotational symmetry but no line of symmetry?",
    "options": [
      {
        "text": "the letter N",
        "correct": true,
        "feedback": "Correct. A half turn fits the letter N onto itself, so it has rotational symmetry of order \\(2\\), and no fold makes its halves match, so it has no line of symmetry."
      },
      {
        "text": "the letter X",
        "correct": false,
        "feedback": "Chose the letter X. Saw that the letter X fits itself after a half turn and missed its \\(2\\) lines of symmetry, upright and across.",
        "misconceptionId": "G6-ORDERROT:d9-B"
      },
      {
        "text": "the letter E",
        "correct": false,
        "feedback": "Chose the letter E. Swapped the two kinds of symmetry: the letter E has a line across its middle but fits itself only after a full turn, order \\(1\\).",
        "misconceptionId": "G6-ORDERROT:d9-C"
      },
      {
        "text": "the letter L",
        "correct": false,
        "feedback": "Chose the letter L. Checked the folds correctly but took a half turn of the letter L to look the same; turned, its short stroke sits at the top pointing left, so it has neither kind.",
        "misconceptionId": "G6-LINESYM:d9-D"
      }
    ],
    "backward": "New in this chapter; no Stage 6 source covers rotational symmetry.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-ORDERROT:d9-B",
        "description": "Chose the letter X",
        "rootCause": "Order of Rotational Symmetry Miscounted (Fits in a Full Turn) — Saw that the letter X fits itself after a half turn and missed its \\(2\\) lines of symmetry, upright and across.",
        "remediation": "The order counts how many times a shape fits onto itself in one full turn, including the full turn itself: order = 360° ÷ the smallest turn that fits. A shape that fits only after a full turn has order 1."
      },
      {
        "misconceptionId": "G6-ORDERROT:d9-C",
        "description": "Chose the letter E",
        "rootCause": "Order of Rotational Symmetry Miscounted (Fits in a Full Turn) — Swapped the two kinds of symmetry: the letter E has a line across its middle but fits itself only after a full turn, order \\(1\\).",
        "remediation": "The order counts how many times a shape fits onto itself in one full turn, including the full turn itself: order = 360° ÷ the smallest turn that fits. A shape that fits only after a full turn has order 1."
      },
      {
        "misconceptionId": "G6-LINESYM:d9-D",
        "description": "Chose the letter L",
        "rootCause": "Lines of Symmetry Miscounted (Folds That Match) — Checked the folds correctly but took a half turn of the letter L to look the same; turned, its short stroke sits at the top pointing left, so it has neither kind.",
        "remediation": "A line of symmetry is a fold that lays one half exactly on the other. Test every fold through the centre: a regular polygon with n sides has n lines; a rectangle has 2; a parallelogram has none."
      }
    ]
  },
  {
    "itemId": "d10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Rotation and enlargement",
    "question": "ΔABC, AB = \\(8\\) units, ∠\\(A = 50\\)°, is enlarged by scale factor \\(3\\). Find A′B′, ∠A′.",
    "options": [
      {
        "text": "A′B′ = \\(11\\) units, ∠A′ = \\(50\\)°",
        "correct": false,
        "feedback": "Chose A′B′ = \\(11\\) units, ∠A′ = \\(50\\)°. Added the scale factor to the length, \\(8 + 3 = 11\\); an enlargement multiplies every length, and \\(8 × 3 = 24\\).",
        "misconceptionId": "G6-ENLARGE:d10-A"
      },
      {
        "text": "A′B′ = \\(24\\) units, ∠A′ = \\(50\\)°",
        "correct": true,
        "feedback": "Correct. Every length is multiplied by the scale factor, \\(8 × 3 = 24\\), and every angle stays the same, so A′B′ = \\(24\\) units and ∠A′ = \\(50\\)°: the image is similar to ΔABC."
      },
      {
        "text": "A′B′ = \\(24\\) units, ∠A′ = \\(150\\)°",
        "correct": false,
        "feedback": "Chose A′B′ = \\(24\\) units, ∠A′ = \\(150\\)°. Multiplied the angle by \\(3\\) as well, \\(50\\)° × \\(3 = 150\\)°; an enlargement makes the triangle bigger but keeps every angle, so ∠A′ is still \\(50\\)°.",
        "misconceptionId": "G6-ENLARGE:d10-C"
      },
      {
        "text": "A′B′ = \\(8\\) units, ∠A′ = \\(50\\)°",
        "correct": false,
        "feedback": "Chose A′B′ = \\(8\\) units, ∠A′ = \\(50\\)°. Kept the length unchanged as if the image were congruent to ΔABC; an enlargement by \\(3\\) makes each side \\(3\\) times as long, \\(24\\) units.",
        "misconceptionId": "G6-ENLARGE:d10-D"
      }
    ],
    "backward": "New in this chapter; no Stage 6 source covers enlargement or the word similar.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-ENLARGE:d10-A",
        "description": "Chose A′B′ = \\(11\\) units, ∠A′ = \\(50\\)°",
        "rootCause": "Enlargement Done Wrongly (Every Length Multiplied, Angles Kept) — Added the scale factor to the length, \\(8 + 3 = 11\\); an enlargement multiplies every length, and \\(8 × 3 = 24\\).",
        "remediation": "An enlargement by scale factor k multiplies every length (and every coordinate, from the origin) by k and keeps every angle: the image is similar, not congruent."
      },
      {
        "misconceptionId": "G6-ENLARGE:d10-C",
        "description": "Chose A′B′ = \\(24\\) units, ∠A′ = \\(150\\)°",
        "rootCause": "Enlargement Done Wrongly (Every Length Multiplied, Angles Kept) — Multiplied the angle by \\(3\\) as well, \\(50\\)° × \\(3 = 150\\)°; an enlargement makes the triangle bigger but keeps every angle, so ∠A′ is still \\(50\\)°.",
        "remediation": "An enlargement by scale factor k multiplies every length (and every coordinate, from the origin) by k and keeps every angle: the image is similar, not congruent."
      },
      {
        "misconceptionId": "G6-ENLARGE:d10-D",
        "description": "Chose A′B′ = \\(8\\) units, ∠A′ = \\(50\\)°",
        "rootCause": "Enlargement Done Wrongly (Every Length Multiplied, Angles Kept) — Kept the length unchanged as if the image were congruent to ΔABC; an enlargement by \\(3\\) makes each side \\(3\\) times as long, \\(24\\) units.",
        "remediation": "An enlargement by scale factor k multiplies every length (and every coordinate, from the origin) by k and keeps every angle: the image is similar, not congruent."
      }
    ]
  },
  {
    "itemId": "d11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Maps, plans and distance on a grid",
    "question": "Village map: shop at (\\(−8\\), \\(−2\\)), school at (\\(5\\), \\(−2\\)). How far apart are they?",
    "options": [
      {
        "text": "\\(3\\) units",
        "correct": false,
        "feedback": "Chose \\(3\\) units. Subtracted the sizes, \\(8 − 5 = 3\\), as if the shop and the school were on the same side of the \\(y\\)-axis.",
        "misconceptionId": "G6-REFLECT:d11-A"
      },
      {
        "text": "\\(8\\) units",
        "correct": false,
        "feedback": "Chose \\(8\\) units. Counted from the shop only as far as the \\(y\\)-axis and stopped there, leaving out the \\(5\\) units on the school's side.",
        "misconceptionId": "G6-REFLECT:d11-B"
      },
      {
        "text": "\\(12\\) units",
        "correct": false,
        "feedback": "Chose \\(12\\) units. Skipped zero while counting along, treating the jump from \\(−1\\) to \\(1\\) as one step instead of two.",
        "misconceptionId": "G6-COUNT:d11-C"
      },
      {
        "text": "\\(13\\) units",
        "correct": true,
        "feedback": "Correct. Both places have \\(y = −2\\). From \\(−8\\) to \\(0\\) is \\(8\\) units and from \\(0\\) to \\(5\\) is \\(5\\) more: \\(8 + 5 = 13\\)."
      }
    ],
    "backward": "A difference across zero is from Chapter 2 of this grade; coordinates are from Chapter 8 of this grade.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-REFLECT:d11-A",
        "description": "Chose \\(3\\) units",
        "rootCause": "Reflection Rule Misapplied (Mirror Axis and Image Distance) — Subtracted the sizes, \\(8 − 5 = 3\\), as if the shop and the school were on the same side of the \\(y\\)-axis.",
        "remediation": "In the x-axis keep x and change the sign of y; in the y-axis change the sign of x and keep y. The image is as far beyond the mirror as the point is in front of it."
      },
      {
        "misconceptionId": "G6-REFLECT:d11-B",
        "description": "Chose \\(8\\) units",
        "rootCause": "Reflection Rule Misapplied (Mirror Axis and Image Distance) — Counted from the shop only as far as the \\(y\\)-axis and stopped there, leaving out the \\(5\\) units on the school's side.",
        "remediation": "In the x-axis keep x and change the sign of y; in the y-axis change the sign of x and keep y. The image is as far beyond the mirror as the point is in front of it."
      },
      {
        "misconceptionId": "G6-COUNT:d11-C",
        "description": "Chose \\(12\\) units",
        "rootCause": "Counting Off-By-One — Skipped zero while counting along, treating the jump from \\(−1\\) to \\(1\\) as one step instead of two.",
        "remediation": "Count with a small case first and decide whether the end points are included."
      }
    ]
  },
  {
    "itemId": "d12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "True or false: when Q(\\(−5\\), \\(4\\)) is reflected in the \\(x\\)-axis, QQ′ = \\(4\\) units.",
    "options": [
      {
        "text": "False: Q′ is (\\(5\\), \\(4\\)), \\(10\\) units from Q",
        "correct": false,
        "feedback": "Chose False: Q′ is (\\(5\\), \\(4\\)), \\(10\\) units from Q. Changed the sign of \\(x\\), which is the \\(y\\)-axis reflection; the \\(x\\)-axis changes the sign of \\(y\\), so Q′ is (\\(−5\\), \\(−4\\)) and QQ′ = \\(4 + 4 = 8\\) units.",
        "misconceptionId": "G6-REFLECT:d12-A"
      },
      {
        "text": "True: Q′ is (\\(−5\\), \\(−4\\)), \\(4\\) units below the \\(x\\)-axis",
        "correct": false,
        "feedback": "Chose True: Q′ is (\\(−5\\), \\(−4\\)), \\(4\\) units below the \\(x\\)-axis. Measured Q′ to the mirror line instead of to Q: Q is \\(4\\) units above the axis as well, so QQ′ = \\(4 + 4 = 8\\) units.",
        "misconceptionId": "G6-LINESYM:d12-B"
      },
      {
        "text": "False: Q′ is (\\(−5\\), \\(−4\\)), \\(8\\) units from Q",
        "correct": true,
        "feedback": "Correct. Reflecting in the \\(x\\)-axis keeps \\(x\\) and changes the sign of \\(y\\), so Q′ is (\\(−5\\), \\(−4\\)); Q and Q′ share \\(x = −5\\), and across the axis \\(4 + 4 = 8\\) units, so the claim is false and the distance is \\(8\\) units."
      },
      {
        "text": "True: Q′ is (\\(−5\\), \\(0\\)), \\(4\\) units from Q",
        "correct": false,
        "feedback": "Chose True: Q′ is (\\(−5\\), \\(0\\)), \\(4\\) units from Q. Moved Q onto the mirror line instead of across it: the image is as far below the \\(x\\)-axis as Q is above it, so Q′ is (\\(−5\\), \\(−4\\)), \\(8\\) units from Q.",
        "misconceptionId": "G6-LINESYM:d12-D"
      }
    ],
    "backward": "6Gp2, predicting where a polygon will be after one reflection, one translation or a \\(90\\)° rotation about a vertex, from earlier years, extended here to coordinates.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-REFLECT:d12-A",
        "description": "Chose False: Q′ is (\\(5\\), \\(4\\)), \\(10\\) units from Q",
        "rootCause": "Reflection Rule Misapplied (Mirror Axis and Image Distance) — Changed the sign of \\(x\\), which is the \\(y\\)-axis reflection; the \\(x\\)-axis changes the sign of \\(y\\), so Q′ is (\\(−5\\), \\(−4\\)) and QQ′ = \\(4 + 4 = 8\\) units.",
        "remediation": "In the x-axis keep x and change the sign of y; in the y-axis change the sign of x and keep y. The image is as far beyond the mirror as the point is in front of it."
      },
      {
        "misconceptionId": "G6-LINESYM:d12-B",
        "description": "Chose True: Q′ is (\\(−5\\), \\(−4\\)), \\(4\\) units below the \\(x\\)-axis",
        "rootCause": "Lines of Symmetry Miscounted (Folds That Match) — Measured Q′ to the mirror line instead of to Q: Q is \\(4\\) units above the axis as well, so QQ′ = \\(4 + 4 = 8\\) units.",
        "remediation": "A line of symmetry is a fold that lays one half exactly on the other. Test every fold through the centre: a regular polygon with n sides has n lines; a rectangle has 2; a parallelogram has none."
      },
      {
        "misconceptionId": "G6-LINESYM:d12-D",
        "description": "Chose True: Q′ is (\\(−5\\), \\(0\\)), \\(4\\) units from Q",
        "rootCause": "Lines of Symmetry Miscounted (Folds That Match) — Moved Q onto the mirror line instead of across it: the image is as far below the \\(x\\)-axis as Q is above it, so Q′ is (\\(−5\\), \\(−4\\)), \\(8\\) units from Q.",
        "remediation": "A line of symmetry is a fold that lays one half exactly on the other. Test every fold through the centre: a regular polygon with n sides has n lines; a rectangle has 2; a parallelogram has none."
      }
    ]
  },
  {
    "itemId": "d13",
    "order": 13,
    "cluster": "C1",
    "clusterName": "Triangles, quadrilaterals, circles and regular polygons",
    "question": "Which statement about quadrilaterals is always true?",
    "options": [
      {
        "text": "Every rectangle is a square",
        "correct": false,
        "feedback": "Chose Every rectangle is a square. Turned the true statement round: every square is a rectangle, but a rectangle with a long side and a short side is not a square.",
        "misconceptionId": "G6-ROTATE:d13-A"
      },
      {
        "text": "A trapezium has two pairs of parallel sides",
        "correct": false,
        "feedback": "Chose A trapezium has two pairs of parallel sides. Gave the trapezium the two pairs of a parallelogram, but a trapezium has exactly one pair of parallel sides.",
        "misconceptionId": "G6-QUADNAME:d13-B"
      },
      {
        "text": "A square is not a rhombus",
        "correct": false,
        "feedback": "Chose A square is not a rhombus. Left the square out of the rhombus family because of its right angles, but a rhombus needs only four equal sides, and a square has them.",
        "misconceptionId": "G6-QUADNAME:d13-C"
      },
      {
        "text": "Every square is a rectangle",
        "correct": true,
        "feedback": "Correct. A square has four right angles and its opposite sides parallel and equal, which is all a rectangle needs, so every square is a rectangle."
      }
    ],
    "backward": "6Gs3, classifying quadrilaterals by sides and angles, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-ROTATE:d13-A",
        "description": "Chose Every rectangle is a square",
        "rootCause": "Rotation Turned the Wrong Way or About the Wrong Centre — Turned the true statement round: every square is a rectangle, but a rectangle with a long side and a short side is not a square.",
        "remediation": "Clockwise follows a clock's hands. About the origin, a quarter turn clockwise sends (x, y) to (y, −x), anticlockwise to (−y, x), and a half turn to (−x, −y). About a vertex, turn the steps from that vertex."
      },
      {
        "misconceptionId": "G6-QUADNAME:d13-B",
        "description": "Chose A trapezium has two pairs of parallel sides",
        "rootCause": "Quadrilateral Named From the Wrong Property (Parallel and Equal Sides) — Gave the trapezium the two pairs of a parallelogram, but a trapezium has exactly one pair of parallel sides.",
        "remediation": "Trapezium: exactly one pair of parallel sides. Parallelogram: two pairs. Rhombus: four equal sides. Rectangle: four right angles. Square: both. Kite: two pairs of equal sides next to each other."
      },
      {
        "misconceptionId": "G6-QUADNAME:d13-C",
        "description": "Chose A square is not a rhombus",
        "rootCause": "Quadrilateral Named From the Wrong Property (Parallel and Equal Sides) — Left the square out of the rhombus family because of its right angles, but a rhombus needs only four equal sides, and a square has them.",
        "remediation": "Trapezium: exactly one pair of parallel sides. Parallelogram: two pairs. Rhombus: four equal sides. Rectangle: four right angles. Square: both. Kite: two pairs of equal sides next to each other."
      }
    ]
  },
  {
    "itemId": "d14",
    "order": 14,
    "cluster": "C4",
    "clusterName": "Translation and reflection",
    "question": "In the figure, ΔABC is reflected in the \\(y\\)-axis. Which point is C′?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 516 376\" width=\"516\" height=\"376\" role=\"img\" aria-label=\"A coordinate grid with x from −8 to 8 and y from −7 to 4; point A at (2, −2); point B at (3, −6); point C at (7, −3); segment AB is drawn; segment BC is drawn; segment CA is drawn.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with x from −8 to 8 and y from −7 to 4; point A at (2, −2); point B at (3, −6); point C at (7, −3); segment AB is drawn; segment BC is drawn; segment CA is drawn.</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"342\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"342\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"342\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"34\" x2=\"118\" y2=\"342\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"34\" x2=\"146\" y2=\"342\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"34\" x2=\"174\" y2=\"342\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"34\" x2=\"202\" y2=\"342\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"230\" y1=\"34\" x2=\"230\" y2=\"342\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"258\" y1=\"34\" x2=\"258\" y2=\"342\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"286\" y1=\"34\" x2=\"286\" y2=\"342\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"314\" y1=\"34\" x2=\"314\" y2=\"342\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"342\" y1=\"34\" x2=\"342\" y2=\"342\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"370\" y1=\"34\" x2=\"370\" y2=\"342\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"398\" y1=\"34\" x2=\"398\" y2=\"342\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"426\" y1=\"34\" x2=\"426\" y2=\"342\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"454\" y1=\"34\" x2=\"454\" y2=\"342\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"482\" y1=\"34\" x2=\"482\" y2=\"342\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"342\" x2=\"482\" y2=\"342\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"314\" x2=\"482\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"286\" x2=\"482\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"258\" x2=\"482\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"230\" x2=\"482\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"202\" x2=\"482\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"174\" x2=\"482\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"146\" x2=\"482\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"482\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"482\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"482\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"482\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"146\" x2=\"494\" y2=\"146\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"500,146 491,141 491,151\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"258\" y1=\"352\" x2=\"258\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"258,16 253,25 263,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"498\" y=\"166\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">x</text>\n<text class=\"axis-name\" x=\"268\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">y</text>\n<text class=\"xt\" x=\"34\" y=\"161\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−8</text>\n<text class=\"xt\" x=\"62\" y=\"161\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−7</text>\n<text class=\"xt\" x=\"90\" y=\"161\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−6</text>\n<text class=\"xt\" x=\"118\" y=\"161\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−5</text>\n<text class=\"xt\" x=\"146\" y=\"161\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−4</text>\n<text class=\"xt\" x=\"174\" y=\"161\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−3</text>\n<text class=\"xt\" x=\"202\" y=\"161\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"xt\" x=\"230\" y=\"161\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"xt\" x=\"286\" y=\"161\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"314\" y=\"161\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"342\" y=\"161\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"xt\" x=\"370\" y=\"161\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"xt\" x=\"398\" y=\"161\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"xt\" x=\"426\" y=\"161\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"xt\" x=\"454\" y=\"161\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"xt\" x=\"482\" y=\"161\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"yt\" x=\"253\" y=\"346\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−7</text>\n<text class=\"yt\" x=\"253\" y=\"318\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−6</text>\n<text class=\"yt\" x=\"253\" y=\"290\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−5</text>\n<text class=\"yt\" x=\"253\" y=\"262\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−4</text>\n<text class=\"yt\" x=\"253\" y=\"234\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−3</text>\n<text class=\"yt\" x=\"253\" y=\"206\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"yt\" x=\"253\" y=\"178\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"yt\" x=\"253\" y=\"122\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"yt\" x=\"253\" y=\"94\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"253\" y=\"66\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"yt\" x=\"253\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"origin\" x=\"253\" y=\"161\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<line class=\"segment\" x1=\"314\" y1=\"202\" x2=\"342\" y2=\"314\" stroke=\"#1f2937\" stroke-width=\"2.5\"/>\n<line class=\"segment\" x1=\"342\" y1=\"314\" x2=\"454\" y2=\"230\" stroke=\"#1f2937\" stroke-width=\"2.5\"/>\n<line class=\"segment\" x1=\"454\" y1=\"230\" x2=\"314\" y2=\"202\" stroke=\"#1f2937\" stroke-width=\"2.5\"/>\n<circle class=\"pt\" id=\"pt-A\" cx=\"314\" cy=\"202\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"321\" y=\"194\" text-anchor=\"start\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">A</text>\n<circle class=\"pt\" id=\"pt-B\" cx=\"342\" cy=\"314\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"342\" y=\"336\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">B</text>\n<circle class=\"pt\" id=\"pt-C\" cx=\"454\" cy=\"230\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"461\" y=\"222\" text-anchor=\"start\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">C</text>\n</svg></div>",
    "options": [
      {
        "text": "(\\(7\\), \\(3\\))",
        "correct": false,
        "feedback": "Chose (\\(7\\), \\(3\\)). Reflected C in the \\(x\\)-axis instead, changing the sign of \\(y\\). In the \\(y\\)-axis, \\(x\\) changes sign: \\(7\\) becomes \\(−7\\), and \\(y\\) stays \\(−3\\).",
        "misconceptionId": "G6-REFLECT:d14-A"
      },
      {
        "text": "(\\(−7\\), \\(3\\))",
        "correct": false,
        "feedback": "Chose (\\(−7\\), \\(3\\)). Switched the signs of both coordinates of C(\\(7\\), \\(−3\\)), a half turn about O rather than a reflection. Only \\(x\\) changes sign in the \\(y\\)-axis.",
        "misconceptionId": "G6-WRONGQ:d14-B"
      },
      {
        "text": "(\\(−7\\), \\(−3\\))",
        "correct": true,
        "feedback": "Correct. C is at (\\(7\\), \\(−3\\)). In the \\(y\\)-axis \\(x\\) changes sign and \\(y\\) stays, so C′ is (\\(−7\\), \\(−3\\)). Triangle A′B′C′ is congruent to ABC."
      },
      {
        "text": "(\\(−2\\), \\(−2\\))",
        "correct": false,
        "feedback": "Chose (\\(−2\\), \\(−2\\)). Picked the right-hand corner of the image, because C is the right-hand corner of ABC. The reflection flips the triangle, so that corner is A′, the image of A(\\(2\\), \\(−2\\)); C′ is at the far left.",
        "misconceptionId": "G6-REFLECT:d14-D"
      }
    ],
    "backward": "6Gp2, predicting where a polygon will be after one reflection, one translation or a \\(90\\)° rotation about a vertex, from earlier years, extended here to coordinates.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-REFLECT:d14-A",
        "description": "Chose (\\(7\\), \\(3\\))",
        "rootCause": "Reflection Rule Misapplied (Mirror Axis and Image Distance) — Reflected C in the \\(x\\)-axis instead, changing the sign of \\(y\\).",
        "remediation": "In the \\(y\\)-axis, \\(x\\) changes sign: \\(7\\) becomes \\(−7\\), and \\(y\\) stays \\(−3\\)."
      },
      {
        "misconceptionId": "G6-WRONGQ:d14-B",
        "description": "Chose (\\(−7\\), \\(3\\))",
        "rootCause": "Wrong Value Reported — Switched the signs of both coordinates of C(\\(7\\), \\(−3\\)), a half turn about O rather than a reflection.",
        "remediation": "Only \\(x\\) changes sign in the \\(y\\)-axis."
      },
      {
        "misconceptionId": "G6-REFLECT:d14-D",
        "description": "Chose (\\(−2\\), \\(−2\\))",
        "rootCause": "Reflection Rule Misapplied (Mirror Axis and Image Distance) — Picked the right-hand corner of the image, because C is the right-hand corner of ABC.",
        "remediation": "The reflection flips the triangle, so that corner is A′, the image of A(\\(2\\), \\(−2\\)); C′ is at the far left."
      }
    ]
  },
  {
    "itemId": "d15",
    "order": 15,
    "cluster": "C2",
    "clusterName": "Symmetry and congruence",
    "question": "Which pair of shapes must be congruent?",
    "options": [
      {
        "text": "a \\(3\\) cm by \\(5\\) cm rectangle and a \\(5\\) cm by \\(3\\) cm rectangle",
        "correct": true,
        "feedback": "Correct. Both have sides of \\(3\\) cm and \\(5\\) cm and four right angles; one is the other after a quarter turn, so they have the same shape and the same size."
      },
      {
        "text": "a \\(3\\) cm by \\(5\\) cm rectangle and a \\(6\\) cm by \\(10\\) cm rectangle",
        "correct": false,
        "feedback": "Chose a \\(3\\) cm by \\(5\\) cm rectangle and a \\(6\\) cm by \\(10\\) cm rectangle. Called a same-shape, different-size pair congruent; each side is doubled, \\(3 × 2 = 6\\) and \\(5 × 2 = 10\\), so the second is an enlargement, similar but not congruent.",
        "misconceptionId": "G6-ENLARGE:d15-B"
      },
      {
        "text": "a \\(4\\) cm square and a rhombus with \\(4\\) cm sides",
        "correct": false,
        "feedback": "Chose a \\(4\\) cm square and a rhombus with \\(4\\) cm sides. Matched the sides but not the angles; a rhombus with no right angle is a different shape from the square, so the pair need not be congruent.",
        "misconceptionId": "G6-CONGRUENT:d15-C"
      },
      {
        "text": "a \\(2\\) cm by \\(6\\) cm rectangle and a \\(3\\) cm by \\(5\\) cm rectangle",
        "correct": false,
        "feedback": "Chose a \\(2\\) cm by \\(6\\) cm rectangle and a \\(3\\) cm by \\(5\\) cm rectangle. Added the sides and matched the totals, \\(2 + 6 = 8\\) and \\(3 + 5 = 8\\); congruent shapes need equal sides one by one, and \\(2\\) cm is not \\(3\\) cm.",
        "misconceptionId": "G6-CONGRUENT:d15-D"
      }
    ],
    "backward": "New in this chapter; no Stage 6 source covers deciding whether two shapes are congruent.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-ENLARGE:d15-B",
        "description": "Chose a \\(3\\) cm by \\(5\\) cm rectangle and a \\(6\\) cm by \\(10\\) cm rectangle",
        "rootCause": "Enlargement Done Wrongly (Every Length Multiplied, Angles Kept) — Called a same-shape, different-size pair congruent; each side is doubled, \\(3 × 2 = 6\\) and \\(5 × 2 = 10\\), so the second is an enlargement, similar but not congruent.",
        "remediation": "An enlargement by scale factor k multiplies every length (and every coordinate, from the origin) by k and keeps every angle: the image is similar, not congruent."
      },
      {
        "misconceptionId": "G6-CONGRUENT:d15-C",
        "description": "Chose a \\(4\\) cm square and a rhombus with \\(4\\) cm sides",
        "rootCause": "Congruent and Similar Shapes Confused (Same Size or Only Same Shape) — Matched the sides but not the angles; a rhombus with no right angle is a different shape from the square, so the pair need not be congruent.",
        "remediation": "Congruent shapes match side for side and angle for angle, whatever their position. Similar shapes have the same angles but may differ in size. Match vertices in the order the names are written."
      },
      {
        "misconceptionId": "G6-CONGRUENT:d15-D",
        "description": "Chose a \\(2\\) cm by \\(6\\) cm rectangle and a \\(3\\) cm by \\(5\\) cm rectangle",
        "rootCause": "Congruent and Similar Shapes Confused (Same Size or Only Same Shape) — Added the sides and matched the totals, \\(2 + 6 = 8\\) and \\(3 + 5 = 8\\); congruent shapes need equal sides one by one, and \\(2\\) cm is not \\(3\\) cm.",
        "remediation": "Congruent shapes match side for side and angle for angle, whatever their position. Similar shapes have the same angles but may differ in size. Match vertices in the order the names are written."
      }
    ]
  },
  {
    "itemId": "d16",
    "order": 16,
    "cluster": "C5",
    "clusterName": "Rotation and enlargement",
    "question": "In the figure, ΔXYZ is rotated \\(180\\)° about the origin. Find the point Y′.<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 460 460\" width=\"460\" height=\"460\" role=\"img\" aria-label=\"A coordinate grid with x from −7 to 7 and y from −7 to 7; point X at (2, −2); point Y at (6, −2); point Z at (6, 1); segment XY is drawn; segment YZ is drawn; segment ZX is drawn.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with x from −7 to 7 and y from −7 to 7; point X at (2, −2); point Y at (6, −2); point Z at (6, 1); segment XY is drawn; segment YZ is drawn; segment ZX is drawn.</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"34\" x2=\"118\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"34\" x2=\"146\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"34\" x2=\"174\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"34\" x2=\"202\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"230\" y1=\"34\" x2=\"230\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"258\" y1=\"34\" x2=\"258\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"286\" y1=\"34\" x2=\"286\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"314\" y1=\"34\" x2=\"314\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"342\" y1=\"34\" x2=\"342\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"370\" y1=\"34\" x2=\"370\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"398\" y1=\"34\" x2=\"398\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"426\" y1=\"34\" x2=\"426\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"426\" x2=\"426\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"398\" x2=\"426\" y2=\"398\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"370\" x2=\"426\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"342\" x2=\"426\" y2=\"342\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"314\" x2=\"426\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"286\" x2=\"426\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"258\" x2=\"426\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"230\" x2=\"426\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"202\" x2=\"426\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"174\" x2=\"426\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"146\" x2=\"426\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"426\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"426\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"426\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"426\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"230\" x2=\"438\" y2=\"230\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"444,230 435,225 435,235\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"230\" y1=\"436\" x2=\"230\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"230,16 225,25 235,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"442\" y=\"250\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">x</text>\n<text class=\"axis-name\" x=\"240\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">y</text>\n<text class=\"xt\" x=\"34\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−7</text>\n<text class=\"xt\" x=\"62\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−6</text>\n<text class=\"xt\" x=\"90\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−5</text>\n<text class=\"xt\" x=\"118\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−4</text>\n<text class=\"xt\" x=\"146\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−3</text>\n<text class=\"xt\" x=\"174\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"xt\" x=\"202\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"xt\" x=\"258\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"286\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"314\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"xt\" x=\"342\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"xt\" x=\"370\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"xt\" x=\"398\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"xt\" x=\"426\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"yt\" x=\"225\" y=\"430\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−7</text>\n<text class=\"yt\" x=\"225\" y=\"402\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−6</text>\n<text class=\"yt\" x=\"225\" y=\"374\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−5</text>\n<text class=\"yt\" x=\"225\" y=\"346\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−4</text>\n<text class=\"yt\" x=\"225\" y=\"318\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−3</text>\n<text class=\"yt\" x=\"225\" y=\"290\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"yt\" x=\"225\" y=\"262\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"yt\" x=\"225\" y=\"206\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"yt\" x=\"225\" y=\"178\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"225\" y=\"150\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"yt\" x=\"225\" y=\"122\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"225\" y=\"94\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"yt\" x=\"225\" y=\"66\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"yt\" x=\"225\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"origin\" x=\"225\" y=\"245\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<line class=\"segment\" x1=\"286\" y1=\"286\" x2=\"398\" y2=\"286\" stroke=\"#1f2937\" stroke-width=\"2.5\"/>\n<line class=\"segment\" x1=\"398\" y1=\"286\" x2=\"398\" y2=\"202\" stroke=\"#1f2937\" stroke-width=\"2.5\"/>\n<line class=\"segment\" x1=\"398\" y1=\"202\" x2=\"286\" y2=\"286\" stroke=\"#1f2937\" stroke-width=\"2.5\"/>\n<circle class=\"pt\" id=\"pt-X\" cx=\"286\" cy=\"286\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"277\" y=\"291\" text-anchor=\"end\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">X</text>\n<circle class=\"pt\" id=\"pt-Y\" cx=\"398\" cy=\"286\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"405\" y=\"278\" text-anchor=\"start\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">Y</text>\n<circle class=\"pt\" id=\"pt-Z\" cx=\"398\" cy=\"202\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"405\" y=\"194\" text-anchor=\"start\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">Z</text>\n</svg></div>",
    "options": [
      {
        "text": "(\\(−2\\), \\(2\\))",
        "correct": false,
        "feedback": "Chose (\\(−2\\), \\(2\\)). Gave the half turn to vertex X(\\(2\\), \\(−2\\)) instead of Y; X′ is (\\(−2\\), \\(2\\)), but Y is at (\\(6\\), \\(−2\\)), so Y′ is (\\(−6\\), \\(2\\)).",
        "misconceptionId": "G6-ROTATE:d16-A"
      },
      {
        "text": "(\\(−6\\), \\(2\\))",
        "correct": true,
        "feedback": "Correct. Y is at (\\(6\\), \\(−2\\)); a half turn about O changes the sign of both coordinates, so Y′ is (\\(−6\\), \\(2\\))."
      },
      {
        "text": "(\\(−2\\), \\(6\\))",
        "correct": false,
        "feedback": "Chose (\\(−2\\), \\(6\\)). Wrote the two coordinates of Y in the other order and kept their signs; a \\(180\\)° turn keeps the order and changes both signs, giving (\\(−6\\), \\(2\\)).",
        "misconceptionId": "G6-ORDERROT:d16-C"
      },
      {
        "text": "(\\(2\\), \\(6\\))",
        "correct": false,
        "feedback": "Chose (\\(2\\), \\(6\\)). Gave Y a quarter turn anticlockwise, \\(90\\)° instead of \\(180\\)°; a half turn is two quarter turns, and it sends Y to (\\(−6\\), \\(2\\)).",
        "misconceptionId": "G6-ROTATE:d16-D"
      }
    ],
    "backward": "Chapter 9 of this grade, a half turn is \\(180\\)°; rotation on coordinates is new in this chapter.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-ROTATE:d16-A",
        "description": "Chose (\\(−2\\), \\(2\\))",
        "rootCause": "Rotation Turned the Wrong Way or About the Wrong Centre — Gave the half turn to vertex X(\\(2\\), \\(−2\\)) instead of Y; X′ is (\\(−2\\), \\(2\\)), but Y is at (\\(6\\), \\(−2\\)), so Y′ is (\\(−6\\), \\(2\\)).",
        "remediation": "Clockwise follows a clock's hands. About the origin, a quarter turn clockwise sends (x, y) to (y, −x), anticlockwise to (−y, x), and a half turn to (−x, −y). About a vertex, turn the steps from that vertex."
      },
      {
        "misconceptionId": "G6-ORDERROT:d16-C",
        "description": "Chose (\\(−2\\), \\(6\\))",
        "rootCause": "Order of Rotational Symmetry Miscounted (Fits in a Full Turn) — Wrote the two coordinates of Y in the other order and kept their signs; a \\(180\\)° turn keeps the order and changes both signs, giving (\\(−6\\), \\(2\\)).",
        "remediation": "The order counts how many times a shape fits onto itself in one full turn, including the full turn itself: order = 360° ÷ the smallest turn that fits. A shape that fits only after a full turn has order 1."
      },
      {
        "misconceptionId": "G6-ROTATE:d16-D",
        "description": "Chose (\\(2\\), \\(6\\))",
        "rootCause": "Rotation Turned the Wrong Way or About the Wrong Centre — Gave Y a quarter turn anticlockwise, \\(90\\)° instead of \\(180\\)°; a half turn is two quarter turns, and it sends Y to (\\(−6\\), \\(2\\)).",
        "remediation": "Clockwise follows a clock's hands. About the origin, a quarter turn clockwise sends (x, y) to (y, −x), anticlockwise to (−y, x), and a half turn to (−x, −y). About a vertex, turn the steps from that vertex."
      }
    ]
  },
  {
    "itemId": "d17",
    "order": 17,
    "cluster": "C3",
    "clusterName": "Maps, plans and distance on a grid",
    "question": "Garden plan: \\(1\\) to \\(200\\). What real length is \\(8\\) cm, in metres?",
    "options": [
      {
        "text": "\\(2\\) m",
        "correct": false,
        "feedback": "Chose \\(2\\) m. Gave the \\(2\\) m that a single centimetre represents and stopped before using the \\(8\\) cm.",
        "misconceptionId": "G6-MAPSCALE:d17-A"
      },
      {
        "text": "\\(160\\) m",
        "correct": false,
        "feedback": "Chose \\(160\\) m. Changed \\(200\\) cm into \\(20\\) m, dividing by \\(10\\) instead of \\(100\\), so \\(8\\) cm became \\(8 × 20 = 160\\) m.",
        "misconceptionId": "G6-WRONGOP:d17-B"
      },
      {
        "text": "\\(10\\) m",
        "correct": false,
        "feedback": "Chose \\(10\\) m. Added \\(8 + 2 = 10\\), putting the \\(2\\) m for \\(1\\) cm onto the \\(8\\) instead of multiplying.",
        "misconceptionId": "G6-OPSWAP:d17-C"
      },
      {
        "text": "\\(16\\) m",
        "correct": true,
        "feedback": "Correct. \\(1\\) to \\(200\\) means \\(1\\) cm represents \\(200\\) cm, which is \\(2\\) m. So \\(8\\) cm represents \\(8 × 2 = 16\\) m."
      }
    ],
    "backward": "Cm and m are from Chapter 1 of this grade; a scale is a ratio, from Chapter 6 of this grade.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-MAPSCALE:d17-A",
        "description": "Chose \\(2\\) m",
        "rootCause": "Map or Plan Scale Used the Wrong Way (Scale Ratio) — Gave the \\(2\\) m that a single centimetre represents and stopped before using the \\(8\\) cm.",
        "remediation": "On a 1 : n scale, real length = map length × n and map length = real length ÷ n; both numbers are in the same unit, so change cm to m (÷ 100) or km (÷ 100 000) at the end."
      },
      {
        "misconceptionId": "G6-WRONGOP:d17-B",
        "description": "Chose \\(160\\) m",
        "rootCause": "Wrong Operation Substituted — Changed \\(200\\) cm into \\(20\\) m, dividing by \\(10\\) instead of \\(100\\), so \\(8\\) cm became \\(8 × 20 = 160\\) m.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G6-OPSWAP:d17-C",
        "description": "Chose \\(10\\) m",
        "rootCause": "Wrong Operation Substituted — Added \\(8 + 2 = 10\\), putting the \\(2\\) m for \\(1\\) cm onto the \\(8\\) instead of multiplying.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "d18",
    "order": 18,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "Which point B is translated \\(4\\) squares right and \\(3\\) down to the marked B′(\\(3\\), \\(−1\\))?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 516 404\" width=\"516\" height=\"404\" role=\"img\" aria-label=\"A coordinate grid with x from −8 to 8 and y from −6 to 6; point A′ at (0, −1); point B′ at (3, −1); point C′ at (0, −4); segment A′B′ is drawn; segment B′C′ is drawn; segment C′A′ is drawn.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with x from −8 to 8 and y from −6 to 6; point A′ at (0, −1); point B′ at (3, −1); point C′ at (0, −4); segment A′B′ is drawn; segment B′C′ is drawn; segment C′A′ is drawn.</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"34\" x2=\"118\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"34\" x2=\"146\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"34\" x2=\"174\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"34\" x2=\"202\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"230\" y1=\"34\" x2=\"230\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"258\" y1=\"34\" x2=\"258\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"286\" y1=\"34\" x2=\"286\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"314\" y1=\"34\" x2=\"314\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"342\" y1=\"34\" x2=\"342\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"370\" y1=\"34\" x2=\"370\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"398\" y1=\"34\" x2=\"398\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"426\" y1=\"34\" x2=\"426\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"454\" y1=\"34\" x2=\"454\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"482\" y1=\"34\" x2=\"482\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"370\" x2=\"482\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"342\" x2=\"482\" y2=\"342\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"314\" x2=\"482\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"286\" x2=\"482\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"258\" x2=\"482\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"230\" x2=\"482\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"202\" x2=\"482\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"174\" x2=\"482\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"146\" x2=\"482\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"482\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"482\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"482\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"482\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"202\" x2=\"494\" y2=\"202\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"500,202 491,197 491,207\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"258\" y1=\"380\" x2=\"258\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"258,16 253,25 263,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"498\" y=\"222\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">x</text>\n<text class=\"axis-name\" x=\"268\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">y</text>\n<text class=\"xt\" x=\"34\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−8</text>\n<text class=\"xt\" x=\"62\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−7</text>\n<text class=\"xt\" x=\"90\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−6</text>\n<text class=\"xt\" x=\"118\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−5</text>\n<text class=\"xt\" x=\"146\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−4</text>\n<text class=\"xt\" x=\"174\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−3</text>\n<text class=\"xt\" x=\"202\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"xt\" x=\"230\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"xt\" x=\"286\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"314\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"342\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"xt\" x=\"370\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"xt\" x=\"398\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"xt\" x=\"426\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"xt\" x=\"454\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"xt\" x=\"482\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"yt\" x=\"253\" y=\"374\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−6</text>\n<text class=\"yt\" x=\"253\" y=\"346\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−5</text>\n<text class=\"yt\" x=\"253\" y=\"318\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−4</text>\n<text class=\"yt\" x=\"253\" y=\"290\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−3</text>\n<text class=\"yt\" x=\"253\" y=\"262\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"yt\" x=\"253\" y=\"234\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"yt\" x=\"253\" y=\"178\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"yt\" x=\"253\" y=\"150\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"253\" y=\"122\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"yt\" x=\"253\" y=\"94\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"253\" y=\"66\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"yt\" x=\"253\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"origin\" x=\"253\" y=\"217\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<line class=\"segment\" x1=\"258\" y1=\"230\" x2=\"342\" y2=\"230\" stroke=\"#1f2937\" stroke-width=\"2.5\"/>\n<line class=\"segment\" x1=\"342\" y1=\"230\" x2=\"258\" y2=\"314\" stroke=\"#1f2937\" stroke-width=\"2.5\"/>\n<line class=\"segment\" x1=\"258\" y1=\"314\" x2=\"258\" y2=\"230\" stroke=\"#1f2937\" stroke-width=\"2.5\"/>\n<circle class=\"pt\" id=\"pt-A′\" cx=\"258\" cy=\"230\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"251\" y=\"248\" text-anchor=\"end\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">A′</text>\n<circle class=\"pt\" id=\"pt-B′\" cx=\"342\" cy=\"230\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"351\" y=\"235\" text-anchor=\"start\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">B′</text>\n<circle class=\"pt\" id=\"pt-C′\" cx=\"258\" cy=\"314\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"251\" y=\"332\" text-anchor=\"end\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">C′</text>\n</svg></div>",
    "options": [
      {
        "text": "(\\(7\\), \\(−4\\))",
        "correct": false,
        "feedback": "Chose (\\(7\\), \\(−4\\)). Applied the translation again to B′ instead of undoing it: \\(3 + 4 = 7\\) and \\(−1 − 3 = −4\\) is where B′ would go next, not where B started.",
        "misconceptionId": "G6-TRANSLATE:d18-A"
      },
      {
        "text": "(\\(−1\\), \\(2\\))",
        "correct": true,
        "feedback": "Correct. Undo the move: from B′ at (\\(3\\), \\(−1\\)) go \\(4\\) squares left and \\(3\\) squares up, so \\(3 − 4 = −1\\) and \\(−1 + 3 = 2\\), giving B at (\\(−1\\), \\(2\\))."
      },
      {
        "text": "(\\(−1\\), \\(−1\\))",
        "correct": false,
        "feedback": "Chose (\\(−1\\), \\(−1\\)). Undid the \\(4\\) squares right and left the \\(y\\)-coordinate as it was: \\(3 − 4 = −1\\), but the \\(3\\) squares down must be undone too, so \\(−1 + 3 = 2\\).",
        "misconceptionId": "G6-TRANSLATE:d18-C"
      },
      {
        "text": "(\\(0\\), \\(3\\))",
        "correct": false,
        "feedback": "Chose (\\(0\\), \\(3\\)). Swapped the two numbers of the move, going \\(3\\) squares left and \\(4\\) squares up: \\(3 − 3 = 0\\) and \\(−1 + 4 = 3\\), but the move was \\(4\\) across and \\(3\\) down, so B is at (\\(−1\\), \\(2\\)).",
        "misconceptionId": "G6-TRANSLATE:d18-D"
      }
    ],
    "backward": "6Gp2, predicting where a polygon will be after one reflection, one translation or a \\(90\\)° rotation about a vertex, from earlier years, extended here to coordinates.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-TRANSLATE:d18-A",
        "description": "Chose (\\(7\\), \\(−4\\))",
        "rootCause": "Translation Moved the Wrong Coordinate or Way — Applied the translation again to B′ instead of undoing it: \\(3 + 4 = 7\\) and \\(−1 − 3 = −4\\) is where B′ would go next, not where B started.",
        "remediation": "Left and right change x; up and down change y. To find the object from its image, undo the move: go the same distances the opposite way."
      },
      {
        "misconceptionId": "G6-TRANSLATE:d18-C",
        "description": "Chose (\\(−1\\), \\(−1\\))",
        "rootCause": "Translation Moved the Wrong Coordinate or Way — Undid the \\(4\\) squares right and left the \\(y\\)-coordinate as it was: \\(3 − 4 = −1\\), but the \\(3\\) squares down must be undone too, so \\(−1 + 3 = 2\\).",
        "remediation": "Left and right change x; up and down change y. To find the object from its image, undo the move: go the same distances the opposite way."
      },
      {
        "misconceptionId": "G6-TRANSLATE:d18-D",
        "description": "Chose (\\(0\\), \\(3\\))",
        "rootCause": "Translation Moved the Wrong Coordinate or Way — Swapped the two numbers of the move, going \\(3\\) squares left and \\(4\\) squares up: \\(3 − 3 = 0\\) and \\(−1 + 4 = 3\\), but the move was \\(4\\) across and \\(3\\) down, so B is at (\\(−1\\), \\(2\\)).",
        "remediation": "Left and right change x; up and down change y. To find the object from its image, undo the move: go the same distances the opposite way."
      }
    ]
  },
  {
    "itemId": "d19",
    "order": 19,
    "cluster": "C1",
    "clusterName": "Triangles, quadrilaterals, circles and regular polygons",
    "question": "Which quadrilateral has sides AB = BC = \\(5\\) cm, CD = DA = \\(8\\) cm, no reflex angle?",
    "options": [
      {
        "text": "a kite",
        "correct": true,
        "feedback": "Correct. AB and BC meet at B, and CD and DA meet at D, so the equal sides come in two pairs next to each other, and with no reflex angle the shape is a kite."
      },
      {
        "text": "a parallelogram",
        "correct": false,
        "feedback": "Chose a parallelogram. Matched two pairs of equal sides to a parallelogram without checking where the pairs sit; a parallelogram's equal sides are opposite, but AB and BC meet at B. It is a kite.",
        "misconceptionId": "G6-CONGRUENT:d19-B"
      },
      {
        "text": "a rhombus",
        "correct": false,
        "feedback": "Chose a rhombus. Named the diamond outline a rhombus, but a rhombus needs all four sides equal, and \\(5\\) cm is not \\(8\\) cm. It is a kite.",
        "misconceptionId": "G6-QUADNAME:d19-C"
      },
      {
        "text": "a trapezium",
        "correct": false,
        "feedback": "Chose a trapezium. Took a shape with sides of two lengths as a trapezium, but a trapezium is told by one pair of parallel sides, and equal sides tell nothing of that. It is a kite.",
        "misconceptionId": "G6-QUADNAME:d19-D"
      }
    ],
    "backward": "6Gs3, naming a quadrilateral from its properties, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-CONGRUENT:d19-B",
        "description": "Chose a parallelogram",
        "rootCause": "Congruent and Similar Shapes Confused (Same Size or Only Same Shape) — Matched two pairs of equal sides to a parallelogram without checking where the pairs sit; a parallelogram's equal sides are opposite, but AB and BC meet at B.",
        "remediation": "It is a kite."
      },
      {
        "misconceptionId": "G6-QUADNAME:d19-C",
        "description": "Chose a rhombus",
        "rootCause": "Quadrilateral Named From the Wrong Property (Parallel and Equal Sides) — Named the diamond outline a rhombus, but a rhombus needs all four sides equal, and \\(5\\) cm is not \\(8\\) cm.",
        "remediation": "It is a kite."
      },
      {
        "misconceptionId": "G6-QUADNAME:d19-D",
        "description": "Chose a trapezium",
        "rootCause": "Quadrilateral Named From the Wrong Property (Parallel and Equal Sides) — Took a shape with sides of two lengths as a trapezium, but a trapezium is told by one pair of parallel sides, and equal sides tell nothing of that.",
        "remediation": "It is a kite."
      }
    ]
  },
  {
    "itemId": "d20",
    "order": 20,
    "cluster": "C4",
    "clusterName": "Translation and reflection",
    "question": "P is translated \\(4\\) squares left and \\(3\\) up to P′(\\(−3\\), \\(5\\)). Which point is P?",
    "options": [
      {
        "text": "(\\(−7\\), \\(8\\))",
        "correct": false,
        "feedback": "Chose (\\(−7\\), \\(8\\)). Moved P′ another \\(4\\) left and \\(3\\) up, as if going forwards: \\(−3 − 4 = −7\\) and \\(5 + 3 = 8\\). To find P, undo the move: go \\(4\\) right and \\(3\\) down.",
        "misconceptionId": "G6-TRANSLATE:d20-A"
      },
      {
        "text": "(\\(1\\), \\(5\\))",
        "correct": false,
        "feedback": "Chose (\\(1\\), \\(5\\)). Undid the \\(4\\) squares left, \\(−3 + 4 = 1\\), but left \\(y\\) at \\(5\\). The \\(3\\) squares up must be undone too: \\(5 − 3 = 2\\).",
        "misconceptionId": "G6-TRANSLATE:d20-B"
      },
      {
        "text": "(\\(1\\), \\(2\\))",
        "correct": true,
        "feedback": "Correct. Undo the move from P′: \\(4\\) right gives \\(−3 + 4 = 1\\), and \\(3\\) down gives \\(5 − 3 = 2\\), so P is (\\(1\\), \\(2\\))."
      },
      {
        "text": "(\\(0\\), \\(1\\))",
        "correct": false,
        "feedback": "Chose (\\(0\\), \\(1\\)). Swapped the two amounts while undoing, going \\(3\\) right and \\(4\\) down: \\(−3 + 3 = 0\\) and \\(5 − 4 = 1\\). Undo \\(4\\) right and \\(3\\) down.",
        "misconceptionId": "G6-TRANSLATE:d20-D"
      }
    ],
    "backward": "New in this chapter; no Stage 6 source covers working back from an image to its object; coordinates from Chapter 8 of this grade.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-TRANSLATE:d20-A",
        "description": "Chose (\\(−7\\), \\(8\\))",
        "rootCause": "Translation Moved the Wrong Coordinate or Way — Moved P′ another \\(4\\) left and \\(3\\) up, as if going forwards: \\(−3 − 4 = −7\\) and \\(5 + 3 = 8\\).",
        "remediation": "To find P, undo the move: go \\(4\\) right and \\(3\\) down."
      },
      {
        "misconceptionId": "G6-TRANSLATE:d20-B",
        "description": "Chose (\\(1\\), \\(5\\))",
        "rootCause": "Translation Moved the Wrong Coordinate or Way — Undid the \\(4\\) squares left, \\(−3 + 4 = 1\\), but left \\(y\\) at \\(5\\).",
        "remediation": "The \\(3\\) squares up must be undone too: \\(5 − 3 = 2\\)."
      },
      {
        "misconceptionId": "G6-TRANSLATE:d20-D",
        "description": "Chose (\\(0\\), \\(1\\))",
        "rootCause": "Translation Moved the Wrong Coordinate or Way — Swapped the two amounts while undoing, going \\(3\\) right and \\(4\\) down: \\(−3 + 3 = 0\\) and \\(5 − 4 = 1\\).",
        "remediation": "Undo \\(4\\) right and \\(3\\) down."
      }
    ]
  },
  {
    "itemId": "d21",
    "order": 21,
    "cluster": "C2",
    "clusterName": "Symmetry and congruence",
    "question": "A rangoli's smallest fitting turn is \\(60\\)°. Find its order of rotational symmetry.",
    "options": [
      {
        "text": "\\(3\\)",
        "correct": false,
        "feedback": "Chose \\(3\\). Took a half turn as the full turn and divided it, \\(180\\)° ÷ \\(60\\)° = \\(3\\); the order counts the fits in a full turn of \\(360\\)°.",
        "misconceptionId": "G6-ORDERROT:d21-A"
      },
      {
        "text": "\\(5\\)",
        "correct": false,
        "feedback": "Chose \\(5\\). Counted only the in-between fits and left out the full turn, \\(6 − 1 = 5\\); the fit at \\(360\\)° is the last of the \\(6\\).",
        "misconceptionId": "G6-ROTATE:d21-B"
      },
      {
        "text": "\\(7\\)",
        "correct": false,
        "feedback": "Chose \\(7\\). Counted the starting position as an extra fit as well as the full turn, \\(6 + 1 = 7\\); the start and the full turn are the same position.",
        "misconceptionId": "G6-ROTATE:d21-C"
      },
      {
        "text": "\\(6\\)",
        "correct": true,
        "feedback": "Correct. A full turn is \\(360\\)° and \\(360\\)° ÷ \\(60\\)° = \\(6\\), so the rangoli fits onto itself \\(6\\) times in a full turn: order \\(6\\)."
      }
    ],
    "backward": "Chapter 9 of this grade for a full turn, \\(360\\)°.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-ORDERROT:d21-A",
        "description": "Chose \\(3\\)",
        "rootCause": "Order of Rotational Symmetry Miscounted (Fits in a Full Turn) — Took a half turn as the full turn and divided it, \\(180\\)° ÷ \\(60\\)° = \\(3\\); the order counts the fits in a full turn of \\(360\\)°.",
        "remediation": "The order counts how many times a shape fits onto itself in one full turn, including the full turn itself: order = 360° ÷ the smallest turn that fits. A shape that fits only after a full turn has order 1."
      },
      {
        "misconceptionId": "G6-ROTATE:d21-B",
        "description": "Chose \\(5\\)",
        "rootCause": "Rotation Turned the Wrong Way or About the Wrong Centre — Counted only the in-between fits and left out the full turn, \\(6 − 1 = 5\\); the fit at \\(360\\)° is the last of the \\(6\\).",
        "remediation": "Clockwise follows a clock's hands. About the origin, a quarter turn clockwise sends (x, y) to (y, −x), anticlockwise to (−y, x), and a half turn to (−x, −y). About a vertex, turn the steps from that vertex."
      },
      {
        "misconceptionId": "G6-ROTATE:d21-C",
        "description": "Chose \\(7\\)",
        "rootCause": "Rotation Turned the Wrong Way or About the Wrong Centre — Counted the starting position as an extra fit as well as the full turn, \\(6 + 1 = 7\\); the start and the full turn are the same position.",
        "remediation": "Clockwise follows a clock's hands. About the origin, a quarter turn clockwise sends (x, y) to (y, −x), anticlockwise to (−y, x), and a half turn to (−x, −y). About a vertex, turn the steps from that vertex."
      }
    ]
  },
  {
    "itemId": "d22",
    "order": 22,
    "cluster": "C5",
    "clusterName": "Rotation and enlargement",
    "question": "A(\\(−1\\), \\(2\\)), B(\\(3\\), \\(−1\\)) are enlarged by scale factor \\(2\\) from the origin. Find A′ and B′.",
    "options": [
      {
        "text": "A′(\\(1\\), \\(4\\)), B′(\\(5\\), \\(1\\))",
        "correct": false,
        "feedback": "Chose A′(\\(1\\), \\(4\\)), B′(\\(5\\), \\(1\\)). Added \\(2\\) to every coordinate, \\(−1 + 2 = 1\\), \\(2 + 2 = 4\\), \\(3 + 2 = 5\\) and \\(−1 + 2 = 1\\); an enlargement multiplies, giving A′(\\(−2\\), \\(4\\)) and B′(\\(6\\), \\(−2\\)).",
        "misconceptionId": "G6-ENLARGE:d22-A"
      },
      {
        "text": "A′(\\(−1\\), \\(4\\)), B′(\\(3\\), \\(−2\\))",
        "correct": false,
        "feedback": "Chose A′(\\(−1\\), \\(4\\)), B′(\\(3\\), \\(−2\\)). Multiplied only the \\(y\\)-coordinates, \\(2 × 2 = 4\\) and \\(−1 × 2 = −2\\); the \\(x\\)-coordinates are multiplied too, giving A′(\\(−2\\), \\(4\\)) and B′(\\(6\\), \\(−2\\)).",
        "misconceptionId": "G6-INCOMPLETE:d22-B"
      },
      {
        "text": "A′(\\(−2\\), \\(4\\)), B′(\\(6\\), \\(−2\\))",
        "correct": true,
        "feedback": "Correct. Multiply each coordinate by \\(2\\): \\(−1 × 2 = −2\\), \\(2 × 2 = 4\\), \\(3 × 2 = 6\\) and \\(−1 × 2 = −2\\), so A′(\\(−2\\), \\(4\\)) and B′(\\(6\\), \\(−2\\))."
      },
      {
        "text": "A′(\\(2\\), \\(4\\)), B′(\\(6\\), \\(2\\))",
        "correct": false,
        "feedback": "Chose A′(\\(2\\), \\(4\\)), B′(\\(6\\), \\(2\\)). Lost the minus signs while multiplying; \\(−1 × 2 = −2\\), so A′ is (\\(−2\\), \\(4\\)) and B′ is (\\(6\\), \\(−2\\)).",
        "misconceptionId": "G6-SIGN:d22-D"
      }
    ],
    "backward": "New in this chapter; no Stage 6 source covers enlargement, and coordinates are from Chapter 8 of this grade.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-ENLARGE:d22-A",
        "description": "Chose A′(\\(1\\), \\(4\\)), B′(\\(5\\), \\(1\\))",
        "rootCause": "Enlargement Done Wrongly (Every Length Multiplied, Angles Kept) — Added \\(2\\) to every coordinate, \\(−1 + 2 = 1\\), \\(2 + 2 = 4\\), \\(3 + 2 = 5\\) and \\(−1 + 2 = 1\\); an enlargement multiplies, giving A′(\\(−2\\), \\(4\\)) and B′(\\(6\\), \\(−2\\)).",
        "remediation": "An enlargement by scale factor k multiplies every length (and every coordinate, from the origin) by k and keeps every angle: the image is similar, not congruent."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:d22-B",
        "description": "Chose A′(\\(−1\\), \\(4\\)), B′(\\(3\\), \\(−2\\))",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Multiplied only the \\(y\\)-coordinates, \\(2 × 2 = 4\\) and \\(−1 × 2 = −2\\); the \\(x\\)-coordinates are multiplied too, giving A′(\\(−2\\), \\(4\\)) and B′(\\(6\\), \\(−2\\)).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G6-SIGN:d22-D",
        "description": "Chose A′(\\(2\\), \\(4\\)), B′(\\(6\\), \\(2\\))",
        "rootCause": "Sign Error (Negative Numbers) — Lost the minus signs while multiplying; \\(−1 × 2 = −2\\), so A′ is (\\(−2\\), \\(4\\)) and B′ is (\\(6\\), \\(−2\\)).",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      }
    ]
  },
  {
    "itemId": "d23",
    "order": 23,
    "cluster": "C3",
    "clusterName": "Maps, plans and distance on a grid",
    "question": "In the figure, how far apart are the marked points P and Q?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 348 348\" width=\"348\" height=\"348\" role=\"img\" aria-label=\"A coordinate grid with x from −7 to 3 and y from −8 to 2; point P is plotted at a grid point, for its coordinates to be read from the picture; point Q is plotted at a grid point, for its coordinates to be read from the picture.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with x from −7 to 3 and y from −8 to 2; point P is plotted at a grid point, for its coordinates to be read from the picture; point Q is plotted at a grid point, for its coordinates to be read from the picture.</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"34\" x2=\"118\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"34\" x2=\"146\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"34\" x2=\"174\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"34\" x2=\"202\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"230\" y1=\"34\" x2=\"230\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"258\" y1=\"34\" x2=\"258\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"286\" y1=\"34\" x2=\"286\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"314\" y1=\"34\" x2=\"314\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"314\" x2=\"314\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"286\" x2=\"314\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"258\" x2=\"314\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"230\" x2=\"314\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"202\" x2=\"314\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"174\" x2=\"314\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"146\" x2=\"314\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"314\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"314\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"314\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"314\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"90\" x2=\"326\" y2=\"90\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"332,90 323,85 323,95\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"230\" y1=\"324\" x2=\"230\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"230,16 225,25 235,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"330\" y=\"110\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">x</text>\n<text class=\"axis-name\" x=\"240\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">y</text>\n<text class=\"xt\" x=\"34\" y=\"105\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−7</text>\n<text class=\"xt\" x=\"62\" y=\"105\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−6</text>\n<text class=\"xt\" x=\"90\" y=\"105\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−5</text>\n<text class=\"xt\" x=\"118\" y=\"105\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−4</text>\n<text class=\"xt\" x=\"146\" y=\"105\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−3</text>\n<text class=\"xt\" x=\"174\" y=\"105\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"xt\" x=\"202\" y=\"105\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"xt\" x=\"258\" y=\"105\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"286\" y=\"105\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"314\" y=\"105\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"yt\" x=\"225\" y=\"318\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−8</text>\n<text class=\"yt\" x=\"225\" y=\"290\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−7</text>\n<text class=\"yt\" x=\"225\" y=\"262\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−6</text>\n<text class=\"yt\" x=\"225\" y=\"234\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−5</text>\n<text class=\"yt\" x=\"225\" y=\"206\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−4</text>\n<text class=\"yt\" x=\"225\" y=\"178\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−3</text>\n<text class=\"yt\" x=\"225\" y=\"150\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"yt\" x=\"225\" y=\"122\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"yt\" x=\"225\" y=\"66\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"yt\" x=\"225\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"origin\" x=\"225\" y=\"105\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<circle class=\"pt\" id=\"pt-P\" cx=\"90\" cy=\"286\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"97\" y=\"278\" text-anchor=\"start\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">P</text>\n<circle class=\"pt\" id=\"pt-Q\" cx=\"90\" cy=\"118\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"97\" y=\"136\" text-anchor=\"start\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">Q</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(6\\) units",
        "correct": true,
        "feedback": "Correct. P is at (\\(−5\\), \\(−7\\)) and Q at (\\(−5\\), \\(−1\\)). The \\(x\\)-coordinates match, so count from \\(y = −7\\) up to \\(y = −1\\): \\(7 − 1 = 6\\)."
      },
      {
        "text": "\\(7\\) units",
        "correct": false,
        "feedback": "Chose \\(7\\) units. Counted the \\(7\\) grid lines from P to Q instead of the \\(6\\) gaps between them.",
        "misconceptionId": "G6-GRIDDIST:d23-B"
      },
      {
        "text": "\\(5\\) units",
        "correct": false,
        "feedback": "Chose \\(5\\) units. Read the shared \\(x\\)-coordinate, \\(−5\\), and took its size as the distance between the points.",
        "misconceptionId": "G6-GRIDDIST:d23-C"
      },
      {
        "text": "\\(8\\) units",
        "correct": false,
        "feedback": "Chose \\(8\\) units. Added the sizes of the \\(y\\)-coordinates, \\(7 + 1 = 8\\), as if P and Q were on opposite sides of the \\(x\\)-axis.",
        "misconceptionId": "G6-REFLECT:d23-D"
      }
    ],
    "backward": "Coordinates are from Chapter 8 of this grade; a negative coordinate is from Chapter 2 of this grade.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-GRIDDIST:d23-B",
        "description": "Chose \\(7\\) units",
        "rootCause": "Distance Across an Axis Found by Subtracting (Coordinate Distance) — Counted the \\(7\\) grid lines from P to Q instead of the \\(6\\) gaps between them.",
        "remediation": "When two points with one coordinate in common lie on opposite sides of an axis, add their distances from it; count the gaps, not the grid lines."
      },
      {
        "misconceptionId": "G6-GRIDDIST:d23-C",
        "description": "Chose \\(5\\) units",
        "rootCause": "Distance Across an Axis Found by Subtracting (Coordinate Distance) — Read the shared \\(x\\)-coordinate, \\(−5\\), and took its size as the distance between the points.",
        "remediation": "When two points with one coordinate in common lie on opposite sides of an axis, add their distances from it; count the gaps, not the grid lines."
      },
      {
        "misconceptionId": "G6-REFLECT:d23-D",
        "description": "Chose \\(8\\) units",
        "rootCause": "Reflection Rule Misapplied (Mirror Axis and Image Distance) — Added the sizes of the \\(y\\)-coordinates, \\(7 + 1 = 8\\), as if P and Q were on opposite sides of the \\(x\\)-axis.",
        "remediation": "In the x-axis keep x and change the sign of y; in the y-axis change the sign of x and keep y. The image is as far beyond the mirror as the point is in front of it."
      }
    ]
  },
  {
    "itemId": "d24",
    "order": 24,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "ΔLMN, with LM = \\(3\\) units, is enlarged by scale factor \\(2\\). Which describes ΔL′M′N′?",
    "options": [
      {
        "text": "congruent, with L′M′ = \\(3\\) units",
        "correct": false,
        "feedback": "Chose congruent, with L′M′ = \\(3\\) units. Called the enlargement congruent and kept every length, but scale factor \\(2\\) multiplies each length: \\(3 × 2 = 6\\) units, so the image is bigger.",
        "misconceptionId": "G6-ENLARGE:d24-A"
      },
      {
        "text": "similar, with L′M′ = \\(6\\) units",
        "correct": true,
        "feedback": "Correct. An enlargement by scale factor \\(2\\) multiplies every length by \\(2\\), so L′M′ = \\(3 × 2 = 6\\) units, and it keeps every angle, so ΔL′M′N′ is similar to ΔLMN but not congruent."
      },
      {
        "text": "similar, with L′M′ = \\(5\\) units",
        "correct": false,
        "feedback": "Chose similar, with L′M′ = \\(5\\) units. Added the scale factor to the length: \\(3 + 2 = 5\\), but a scale factor multiplies, so L′M′ = \\(3 × 2 = 6\\) units.",
        "misconceptionId": "G6-ENLARGE:d24-C"
      },
      {
        "text": "congruent, with L′M′ = \\(6\\) units",
        "correct": false,
        "feedback": "Chose congruent, with L′M′ = \\(6\\) units. Doubled the length correctly but took congruent to mean the same shape only; congruent shapes are also the same size, so a triangle with sides twice as long is similar.",
        "misconceptionId": "G6-CONGRUENT:d24-D"
      }
    ],
    "backward": "New in this chapter; no Stage 6 source covers enlargement, similar shapes or congruence.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-ENLARGE:d24-A",
        "description": "Chose congruent, with L′M′ = \\(3\\) units",
        "rootCause": "Enlargement Done Wrongly (Every Length Multiplied, Angles Kept) — Called the enlargement congruent and kept every length, but scale factor \\(2\\) multiplies each length: \\(3 × 2 = 6\\) units, so the image is bigger.",
        "remediation": "An enlargement by scale factor k multiplies every length (and every coordinate, from the origin) by k and keeps every angle: the image is similar, not congruent."
      },
      {
        "misconceptionId": "G6-ENLARGE:d24-C",
        "description": "Chose similar, with L′M′ = \\(5\\) units",
        "rootCause": "Enlargement Done Wrongly (Every Length Multiplied, Angles Kept) — Added the scale factor to the length: \\(3 + 2 = 5\\), but a scale factor multiplies, so L′M′ = \\(3 × 2 = 6\\) units.",
        "remediation": "An enlargement by scale factor k multiplies every length (and every coordinate, from the origin) by k and keeps every angle: the image is similar, not congruent."
      },
      {
        "misconceptionId": "G6-CONGRUENT:d24-D",
        "description": "Chose congruent, with L′M′ = \\(6\\) units",
        "rootCause": "Congruent and Similar Shapes Confused (Same Size or Only Same Shape) — Doubled the length correctly but took congruent to mean the same shape only; congruent shapes are also the same size, so a triangle with sides twice as long is similar.",
        "remediation": "Congruent shapes match side for side and angle for angle, whatever their position. Similar shapes have the same angles but may differ in size. Match vertices in the order the names are written."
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
    "question": "Name ABCD: two pairs of parallel sides, no right angle, AB longer than BC.",
    "options": [
      {
        "text": "a rhombus",
        "correct": false,
        "feedback": "Chose a rhombus. Saw two pairs of parallel sides with no right angle and stopped there, but a rhombus needs all four sides equal, and AB is longer than BC. It is a parallelogram.",
        "misconceptionId": "G6-GRIDDIST:r1-A"
      },
      {
        "text": "a parallelogram",
        "correct": true,
        "feedback": "Correct. Two pairs of parallel sides make a parallelogram; AB longer than BC rules out a rhombus, and no right angle rules out a rectangle."
      },
      {
        "text": "a rectangle",
        "correct": false,
        "feedback": "Chose a rectangle. Saw parallel sides of two lengths and named a rectangle, but a rectangle has four right angles and ABCD has none. It is a parallelogram.",
        "misconceptionId": "G6-QUADNAME:r1-C"
      },
      {
        "text": "a trapezium",
        "correct": false,
        "feedback": "Chose a trapezium. Gave the trapezium two pairs of parallel sides, as if any shape with parallel sides were one, but a trapezium has exactly one pair. It is a parallelogram.",
        "misconceptionId": "G6-QUADNAME:r1-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for naming a quadrilateral from where its equal sides sit.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-GRIDDIST:r1-A",
        "description": "Chose a rhombus",
        "rootCause": "Distance Across an Axis Found by Subtracting (Coordinate Distance) — Saw two pairs of parallel sides with no right angle and stopped there, but a rhombus needs all four sides equal, and AB is longer than BC.",
        "remediation": "It is a parallelogram."
      },
      {
        "misconceptionId": "G6-QUADNAME:r1-C",
        "description": "Chose a rectangle",
        "rootCause": "Quadrilateral Named From the Wrong Property (Parallel and Equal Sides) — Saw parallel sides of two lengths and named a rectangle, but a rectangle has four right angles and ABCD has none.",
        "remediation": "It is a parallelogram."
      },
      {
        "misconceptionId": "G6-QUADNAME:r1-D",
        "description": "Chose a trapezium",
        "rootCause": "Quadrilateral Named From the Wrong Property (Parallel and Equal Sides) — Gave the trapezium two pairs of parallel sides, as if any shape with parallel sides were one, but a trapezium has exactly one pair.",
        "remediation": "It is a parallelogram."
      }
    ]
  },
  {
    "itemId": "r2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Translation and reflection",
    "question": "In the figure, which point, translated \\(5\\) squares right and \\(2\\) down, gave C′?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 348 348\" width=\"348\" height=\"348\" role=\"img\" aria-label=\"A coordinate grid with x from −7 to 3 and y from −5 to 5; point A′ at (−1, 1); point B′ at (2, 1); point C′ at (2, −2); point D′ at (−1, −2); segment A′B′ is drawn; segment B′C′ is drawn; segment C′D′ is drawn; segment D′A′ is drawn.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with x from −7 to 3 and y from −5 to 5; point A′ at (−1, 1); point B′ at (2, 1); point C′ at (2, −2); point D′ at (−1, −2); segment A′B′ is drawn; segment B′C′ is drawn; segment C′D′ is drawn; segment D′A′ is drawn.</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"34\" x2=\"118\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"34\" x2=\"146\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"34\" x2=\"174\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"34\" x2=\"202\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"230\" y1=\"34\" x2=\"230\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"258\" y1=\"34\" x2=\"258\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"286\" y1=\"34\" x2=\"286\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"314\" y1=\"34\" x2=\"314\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"314\" x2=\"314\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"286\" x2=\"314\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"258\" x2=\"314\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"230\" x2=\"314\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"202\" x2=\"314\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"174\" x2=\"314\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"146\" x2=\"314\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"314\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"314\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"314\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"314\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"174\" x2=\"326\" y2=\"174\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"332,174 323,169 323,179\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"230\" y1=\"324\" x2=\"230\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"230,16 225,25 235,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"330\" y=\"194\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">x</text>\n<text class=\"axis-name\" x=\"240\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">y</text>\n<text class=\"xt\" x=\"34\" y=\"189\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−7</text>\n<text class=\"xt\" x=\"62\" y=\"189\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−6</text>\n<text class=\"xt\" x=\"90\" y=\"189\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−5</text>\n<text class=\"xt\" x=\"118\" y=\"189\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−4</text>\n<text class=\"xt\" x=\"146\" y=\"189\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−3</text>\n<text class=\"xt\" x=\"174\" y=\"189\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"xt\" x=\"202\" y=\"189\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"xt\" x=\"258\" y=\"189\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"286\" y=\"189\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"314\" y=\"189\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"yt\" x=\"225\" y=\"318\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−5</text>\n<text class=\"yt\" x=\"225\" y=\"290\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−4</text>\n<text class=\"yt\" x=\"225\" y=\"262\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−3</text>\n<text class=\"yt\" x=\"225\" y=\"234\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"yt\" x=\"225\" y=\"206\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"yt\" x=\"225\" y=\"150\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"yt\" x=\"225\" y=\"122\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"225\" y=\"94\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"yt\" x=\"225\" y=\"66\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"225\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"origin\" x=\"225\" y=\"189\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<line class=\"segment\" x1=\"202\" y1=\"146\" x2=\"286\" y2=\"146\" stroke=\"#1f2937\" stroke-width=\"2.5\"/>\n<line class=\"segment\" x1=\"286\" y1=\"146\" x2=\"286\" y2=\"230\" stroke=\"#1f2937\" stroke-width=\"2.5\"/>\n<line class=\"segment\" x1=\"286\" y1=\"230\" x2=\"202\" y2=\"230\" stroke=\"#1f2937\" stroke-width=\"2.5\"/>\n<line class=\"segment\" x1=\"202\" y1=\"230\" x2=\"202\" y2=\"146\" stroke=\"#1f2937\" stroke-width=\"2.5\"/>\n<circle class=\"pt\" id=\"pt-A′\" cx=\"202\" cy=\"146\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"209\" y=\"138\" text-anchor=\"start\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">A′</text>\n<circle class=\"pt\" id=\"pt-B′\" cx=\"286\" cy=\"146\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"293\" y=\"138\" text-anchor=\"start\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">B′</text>\n<circle class=\"pt\" id=\"pt-C′\" cx=\"286\" cy=\"230\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"293\" y=\"222\" text-anchor=\"start\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">C′</text>\n<circle class=\"pt\" id=\"pt-D′\" cx=\"202\" cy=\"230\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"209\" y=\"222\" text-anchor=\"start\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">D′</text>\n</svg></div>",
    "options": [
      {
        "text": "C(\\(−3\\), \\(−4\\))",
        "correct": false,
        "feedback": "Chose C(\\(−3\\), \\(−4\\)). Undid the \\(5\\) squares right, \\(2 − 5 = −3\\), but went \\(2\\) down again instead of \\(2\\) up: \\(−2 − 2 = −4\\). Undoing a move down means going up.",
        "misconceptionId": "G6-TRANSLATE:r2-A"
      },
      {
        "text": "C(\\(−3\\), \\(4\\))",
        "correct": false,
        "feedback": "Chose C(\\(−3\\), \\(4\\)). Dropped the minus sign of the \\(y\\)-coordinate of C′ when undoing the move down, so \\(2 + 2 = 4\\). Going \\(2\\) up from \\(−2\\) gives \\(−2 + 2 = 0\\).",
        "misconceptionId": "G6-TRANSLATE:r2-B"
      },
      {
        "text": "C(\\(−6\\), \\(0\\))",
        "correct": false,
        "feedback": "Chose C(\\(−6\\), \\(0\\)). Undid the move from D′(\\(−1\\), \\(−2\\)), the corner next to C′, instead of from C′: \\(−1 − 5 = −6\\) and \\(−2 + 2 = 0\\).",
        "misconceptionId": "G6-TRANSLATE:r2-C"
      },
      {
        "text": "C(\\(−3\\), \\(0\\))",
        "correct": true,
        "feedback": "Correct. C′ is the corner at (\\(2\\), \\(−2\\)). Undo the move: \\(5\\) left gives \\(2 − 5 = −3\\), and \\(2\\) up gives \\(−2 + 2 = 0\\), so C is (\\(−3\\), \\(0\\))."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding a point from its image after a translation.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-TRANSLATE:r2-A",
        "description": "Chose C(\\(−3\\), \\(−4\\))",
        "rootCause": "Translation Moved the Wrong Coordinate or Way — Undid the \\(5\\) squares right, \\(2 − 5 = −3\\), but went \\(2\\) down again instead of \\(2\\) up: \\(−2 − 2 = −4\\).",
        "remediation": "Undoing a move down means going up."
      },
      {
        "misconceptionId": "G6-TRANSLATE:r2-B",
        "description": "Chose C(\\(−3\\), \\(4\\))",
        "rootCause": "Translation Moved the Wrong Coordinate or Way — Dropped the minus sign of the \\(y\\)-coordinate of C′ when undoing the move down, so \\(2 + 2 = 4\\).",
        "remediation": "Going \\(2\\) up from \\(−2\\) gives \\(−2 + 2 = 0\\)."
      },
      {
        "misconceptionId": "G6-TRANSLATE:r2-C",
        "description": "Chose C(\\(−6\\), \\(0\\))",
        "rootCause": "Translation Moved the Wrong Coordinate or Way — Undid the move from D′(\\(−1\\), \\(−2\\)), the corner next to C′, instead of from C′: \\(−1 − 5 = −6\\) and \\(−2 + 2 = 0\\).",
        "remediation": "Left and right change x; up and down change y. To find the object from its image, undo the move: go the same distances the opposite way."
      }
    ]
  },
  {
    "itemId": "r3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Symmetry and congruence",
    "question": "Which shape must be congruent to an equilateral triangle with \\(5\\) cm sides?",
    "options": [
      {
        "text": "a triangle with three \\(10\\) cm sides",
        "correct": false,
        "feedback": "Chose a triangle with three \\(10\\) cm sides. Kept the shape but not the size; each side is \\(5 × 2 = 10\\) cm, so it is an enlargement, similar but not congruent.",
        "misconceptionId": "G6-ENLARGE:r3-A"
      },
      {
        "text": "a triangle with sides \\(5\\) cm, \\(5\\) cm and \\(4\\) cm",
        "correct": false,
        "feedback": "Chose a triangle with sides \\(5\\) cm, \\(5\\) cm and \\(4\\) cm. Matched two of the three sides and stopped; the third side is \\(4\\) cm, not \\(5\\) cm, so the triangles differ.",
        "misconceptionId": "G6-CONGRUENT:r3-B"
      },
      {
        "text": "a triangle with three \\(5\\) cm sides, turned upside down",
        "correct": true,
        "feedback": "Correct. Three \\(5\\) cm sides make an equilateral triangle with \\(5\\) cm sides, and turning it upside down changes only its position, not its shape or its size."
      },
      {
        "text": "a triangle with three equal angles",
        "correct": false,
        "feedback": "Chose a triangle with three equal angles. Took equal angles to fix the size; a triangle with three equal angles is equilateral, but its sides can be any length, such as \\(2\\) cm.",
        "misconceptionId": "G6-OTHER:r3-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the pair of rectangles that must be congruent.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-ENLARGE:r3-A",
        "description": "Chose a triangle with three \\(10\\) cm sides",
        "rootCause": "Enlargement Done Wrongly (Every Length Multiplied, Angles Kept) — Kept the shape but not the size; each side is \\(5 × 2 = 10\\) cm, so it is an enlargement, similar but not congruent.",
        "remediation": "An enlargement by scale factor k multiplies every length (and every coordinate, from the origin) by k and keeps every angle: the image is similar, not congruent."
      },
      {
        "misconceptionId": "G6-CONGRUENT:r3-B",
        "description": "Chose a triangle with sides \\(5\\) cm, \\(5\\) cm and \\(4\\) cm",
        "rootCause": "Congruent and Similar Shapes Confused (Same Size or Only Same Shape) — Matched two of the three sides and stopped; the third side is \\(4\\) cm, not \\(5\\) cm, so the triangles differ.",
        "remediation": "Congruent shapes match side for side and angle for angle, whatever their position. Similar shapes have the same angles but may differ in size. Match vertices in the order the names are written."
      },
      {
        "misconceptionId": "G6-OTHER:r3-D",
        "description": "Chose a triangle with three equal angles",
        "rootCause": "Not Yet Grouped (Grade 6) — Took equal angles to fix the size; a triangle with three equal angles is equilateral, but its sides can be any length, such as \\(2\\) cm.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "r4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Rotation and enlargement",
    "question": "Find M′ when ΔLMN, with L(\\(−1\\), \\(1\\)), M(\\(−4\\), \\(6\\)), N(\\(−1\\), \\(6\\)), is rotated \\(90\\)° anticlockwise about the origin.",
    "options": [
      {
        "text": "(\\(−6\\), \\(−4\\))",
        "correct": true,
        "feedback": "Correct. M is \\(4\\) units left and \\(6\\) units up; a quarter turn anticlockwise takes left to down and up to left, so M′ is \\(6\\) units left and \\(4\\) units down, (\\(−6\\), \\(−4\\))."
      },
      {
        "text": "(\\(−4\\), \\(−6\\))",
        "correct": false,
        "feedback": "Chose (\\(−4\\), \\(−6\\)). Made \\(y\\) negative and kept \\(x\\), which reflects M in the \\(x\\)-axis; a \\(90\\)° turn swaps the coordinates as well, giving (\\(−6\\), \\(−4\\)).",
        "misconceptionId": "G6-REFLECT:r4-B"
      },
      {
        "text": "(\\(6\\), \\(−4\\))",
        "correct": false,
        "feedback": "Chose (\\(6\\), \\(−4\\)). Swapped the coordinates of M and left both signs as they were; an anticlockwise quarter turn also makes the new \\(x\\) the opposite of \\(6\\), which is \\(−6\\).",
        "misconceptionId": "G6-ROTATE:r4-C"
      },
      {
        "text": "(\\(6\\), \\(4\\))",
        "correct": false,
        "feedback": "Chose (\\(6\\), \\(4\\)). Turned M the way a clock's hands go, which is clockwise; anticlockwise is the other way, and it sends M(\\(−4\\), \\(6\\)) to (\\(−6\\), \\(−4\\)).",
        "misconceptionId": "G6-ROTATE:r4-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for a vertex rotated \\(90\\)° about the origin.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-REFLECT:r4-B",
        "description": "Chose (\\(−4\\), \\(−6\\))",
        "rootCause": "Reflection Rule Misapplied (Mirror Axis and Image Distance) — Made \\(y\\) negative and kept \\(x\\), which reflects M in the \\(x\\)-axis; a \\(90\\)° turn swaps the coordinates as well, giving (\\(−6\\), \\(−4\\)).",
        "remediation": "In the x-axis keep x and change the sign of y; in the y-axis change the sign of x and keep y. The image is as far beyond the mirror as the point is in front of it."
      },
      {
        "misconceptionId": "G6-ROTATE:r4-C",
        "description": "Chose (\\(6\\), \\(−4\\))",
        "rootCause": "Rotation Turned the Wrong Way or About the Wrong Centre — Swapped the coordinates of M and left both signs as they were; an anticlockwise quarter turn also makes the new \\(x\\) the opposite of \\(6\\), which is \\(−6\\).",
        "remediation": "Clockwise follows a clock's hands. About the origin, a quarter turn clockwise sends (x, y) to (y, −x), anticlockwise to (−y, x), and a half turn to (−x, −y). About a vertex, turn the steps from that vertex."
      },
      {
        "misconceptionId": "G6-ROTATE:r4-D",
        "description": "Chose (\\(6\\), \\(4\\))",
        "rootCause": "Rotation Turned the Wrong Way or About the Wrong Centre — Turned M the way a clock's hands go, which is clockwise; anticlockwise is the other way, and it sends M(\\(−4\\), \\(6\\)) to (\\(−6\\), \\(−4\\)).",
        "remediation": "Clockwise follows a clock's hands. About the origin, a quarter turn clockwise sends (x, y) to (y, −x), anticlockwise to (−y, x), and a half turn to (−x, −y). About a vertex, turn the steps from that vertex."
      }
    ]
  },
  {
    "itemId": "r5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Maps, plans and distance on a grid",
    "question": "\\(1\\) cm represents \\(5\\) m. Hall \\(10\\) m, porch \\(5\\) m: what total plan length?",
    "options": [
      {
        "text": "\\(2\\) cm",
        "correct": false,
        "feedback": "Chose \\(2\\) cm. Scaled only the hall, \\(10 ÷ 5 = 2\\), and left the \\(5\\) m porch off the plan.",
        "misconceptionId": "G6-MAPSCALE:r5-A"
      },
      {
        "text": "\\(3\\) cm",
        "correct": true,
        "feedback": "Correct. The hall and porch together are \\(10 + 5 = 15\\) m, and each centimetre stands for \\(5\\) m, so the plan length is \\(15 ÷ 5 = 3\\) cm."
      },
      {
        "text": "\\(75\\) cm",
        "correct": false,
        "feedback": "Chose \\(75\\) cm. Multiplied \\(15 × 5 = 75\\), reading the scale the wrong way round; a plan line that long is longer than the plan page.",
        "misconceptionId": "G6-MAPSCALE:r5-C"
      },
      {
        "text": "\\(10\\) cm",
        "correct": false,
        "feedback": "Chose \\(10\\) cm. Subtracted the scale from the total, \\(15 − 5 = 10\\), instead of finding how many lots of \\(5\\) m make \\(15\\) m.",
        "misconceptionId": "G6-MAPSCALE:r5-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for changing a real length in two parts into a map length.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-MAPSCALE:r5-A",
        "description": "Chose \\(2\\) cm",
        "rootCause": "Map or Plan Scale Used the Wrong Way (Scale Ratio) — Scaled only the hall, \\(10 ÷ 5 = 2\\), and left the \\(5\\) m porch off the plan.",
        "remediation": "On a 1 : n scale, real length = map length × n and map length = real length ÷ n; both numbers are in the same unit, so change cm to m (÷ 100) or km (÷ 100 000) at the end."
      },
      {
        "misconceptionId": "G6-MAPSCALE:r5-C",
        "description": "Chose \\(75\\) cm",
        "rootCause": "Map or Plan Scale Used the Wrong Way (Scale Ratio) — Multiplied \\(15 × 5 = 75\\), reading the scale the wrong way round; a plan line that long is longer than the plan page.",
        "remediation": "On a 1 : n scale, real length = map length × n and map length = real length ÷ n; both numbers are in the same unit, so change cm to m (÷ 100) or km (÷ 100 000) at the end."
      },
      {
        "misconceptionId": "G6-MAPSCALE:r5-D",
        "description": "Chose \\(10\\) cm",
        "rootCause": "Map or Plan Scale Used the Wrong Way (Scale Ratio) — Subtracted the scale from the total, \\(15 − 5 = 10\\), instead of finding how many lots of \\(5\\) m make \\(15\\) m.",
        "remediation": "On a 1 : n scale, real length = map length × n and map length = real length ÷ n; both numbers are in the same unit, so change cm to m (÷ 100) or km (÷ 100 000) at the end."
      }
    ]
  },
  {
    "itemId": "r6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "ΔLMN translated \\(5\\) left and \\(4\\) up gives the marked ΔL′M′N′. Find the point N.<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 404 348\" width=\"404\" height=\"348\" role=\"img\" aria-label=\"A coordinate grid with x from −8 to 4 and y from −2 to 8; point L′ at (−6, 3); point M′ at (−2, 6); point N′ at (−2, 3); segment L′M′ is drawn; segment M′N′ is drawn; segment N′L′ is drawn.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with x from −8 to 4 and y from −2 to 8; point L′ at (−6, 3); point M′ at (−2, 6); point N′ at (−2, 3); segment L′M′ is drawn; segment M′N′ is drawn; segment N′L′ is drawn.</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"34\" x2=\"118\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"34\" x2=\"146\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"34\" x2=\"174\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"34\" x2=\"202\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"230\" y1=\"34\" x2=\"230\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"258\" y1=\"34\" x2=\"258\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"286\" y1=\"34\" x2=\"286\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"314\" y1=\"34\" x2=\"314\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"342\" y1=\"34\" x2=\"342\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"370\" y1=\"34\" x2=\"370\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"314\" x2=\"370\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"286\" x2=\"370\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"258\" x2=\"370\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"230\" x2=\"370\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"202\" x2=\"370\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"174\" x2=\"370\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"146\" x2=\"370\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"370\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"370\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"370\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"370\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"258\" x2=\"382\" y2=\"258\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"388,258 379,253 379,263\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"258\" y1=\"324\" x2=\"258\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"258,16 253,25 263,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"386\" y=\"278\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">x</text>\n<text class=\"axis-name\" x=\"268\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">y</text>\n<text class=\"xt\" x=\"34\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−8</text>\n<text class=\"xt\" x=\"62\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−7</text>\n<text class=\"xt\" x=\"90\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−6</text>\n<text class=\"xt\" x=\"118\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−5</text>\n<text class=\"xt\" x=\"146\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−4</text>\n<text class=\"xt\" x=\"174\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−3</text>\n<text class=\"xt\" x=\"202\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"xt\" x=\"230\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"xt\" x=\"286\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"314\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"342\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"xt\" x=\"370\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"253\" y=\"318\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"yt\" x=\"253\" y=\"290\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"yt\" x=\"253\" y=\"234\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"yt\" x=\"253\" y=\"206\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"253\" y=\"178\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"yt\" x=\"253\" y=\"150\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"253\" y=\"122\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"yt\" x=\"253\" y=\"94\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"yt\" x=\"253\" y=\"66\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"yt\" x=\"253\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"origin\" x=\"253\" y=\"273\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<line class=\"segment\" x1=\"90\" y1=\"174\" x2=\"202\" y2=\"90\" stroke=\"#1f2937\" stroke-width=\"2.5\"/>\n<line class=\"segment\" x1=\"202\" y1=\"90\" x2=\"202\" y2=\"174\" stroke=\"#1f2937\" stroke-width=\"2.5\"/>\n<line class=\"segment\" x1=\"202\" y1=\"174\" x2=\"90\" y2=\"174\" stroke=\"#1f2937\" stroke-width=\"2.5\"/>\n<circle class=\"pt\" id=\"pt-L′\" cx=\"90\" cy=\"174\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"81\" y=\"179\" text-anchor=\"end\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">L′</text>\n<circle class=\"pt\" id=\"pt-M′\" cx=\"202\" cy=\"90\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"202\" y=\"79\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">M′</text>\n<circle class=\"pt\" id=\"pt-N′\" cx=\"202\" cy=\"174\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"209\" y=\"192\" text-anchor=\"start\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">N′</text>\n</svg></div>",
    "options": [
      {
        "text": "(\\(3\\), \\(−1\\))",
        "correct": true,
        "feedback": "Correct. N′ is at (\\(−2\\), \\(3\\)); undo the move by going \\(5\\) squares right and \\(4\\) squares down, so \\(−2 + 5 = 3\\) and \\(3 − 4 = −1\\), giving N at (\\(3\\), \\(−1\\)). Check: \\(3 − 5 = −2\\) and \\(−1 + 4 = 3\\)."
      },
      {
        "text": "(\\(−7\\), \\(7\\))",
        "correct": false,
        "feedback": "Chose (\\(−7\\), \\(7\\)). Applied the move again to N′ instead of undoing it: \\(−2 − 5 = −7\\) and \\(3 + 4 = 7\\) is where N′ would go next, not where N started.",
        "misconceptionId": "G6-TRANSLATE:r6-B"
      },
      {
        "text": "(\\(−1\\), \\(3\\))",
        "correct": false,
        "feedback": "Chose (\\(−1\\), \\(3\\)). Wrote the two coordinates of N the wrong way round: undoing the move gives \\(3\\) across and \\(−1\\) up, and a point is written across first, so N is (\\(3\\), \\(−1\\)).",
        "misconceptionId": "G6-TRANSLATE:r6-C"
      },
      {
        "text": "(\\(3\\), \\(7\\))",
        "correct": false,
        "feedback": "Chose (\\(3\\), \\(7\\)). Undid the \\(5\\) squares left by going right, \\(−2 + 5 = 3\\), but moved \\(4\\) squares up again, \\(3 + 4 = 7\\); the up move must be undone too, by going down: \\(3 − 4 = −1\\).",
        "misconceptionId": "G6-TRANSLATE:r6-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for working back from a translated image to its object.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-TRANSLATE:r6-B",
        "description": "Chose (\\(−7\\), \\(7\\))",
        "rootCause": "Translation Moved the Wrong Coordinate or Way — Applied the move again to N′ instead of undoing it: \\(−2 − 5 = −7\\) and \\(3 + 4 = 7\\) is where N′ would go next, not where N started.",
        "remediation": "Left and right change x; up and down change y. To find the object from its image, undo the move: go the same distances the opposite way."
      },
      {
        "misconceptionId": "G6-TRANSLATE:r6-C",
        "description": "Chose (\\(−1\\), \\(3\\))",
        "rootCause": "Translation Moved the Wrong Coordinate or Way — Wrote the two coordinates of N the wrong way round: undoing the move gives \\(3\\) across and \\(−1\\) up, and a point is written across first, so N is (\\(3\\), \\(−1\\)).",
        "remediation": "Left and right change x; up and down change y. To find the object from its image, undo the move: go the same distances the opposite way."
      },
      {
        "misconceptionId": "G6-TRANSLATE:r6-D",
        "description": "Chose (\\(3\\), \\(7\\))",
        "rootCause": "Translation Moved the Wrong Coordinate or Way — Undid the \\(5\\) squares left by going right, \\(−2 + 5 = 3\\), but moved \\(4\\) squares up again, \\(3 + 4 = 7\\); the up move must be undone too, by going down: \\(3 − 4 = −1\\).",
        "remediation": "Left and right change x; up and down change y. To find the object from its image, undo the move: go the same distances the opposite way."
      }
    ]
  },
  {
    "itemId": "r7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Triangles, quadrilaterals, circles and regular polygons",
    "question": "Radius OA is \\(7\\) cm, and chord AB passes through O. Which statement is true?",
    "options": [
      {
        "text": "AB = \\(14\\) cm, and every chord is \\(14\\) cm long",
        "correct": false,
        "feedback": "Chose AB = \\(14\\) cm, and every chord is \\(14\\) cm long. Took every chord to be a diameter, but a chord that misses the centre is shorter than \\(14\\) cm. Only the chords through the centre are \\(14\\) cm long.",
        "misconceptionId": "G6-CIRCLE:r7-A"
      },
      {
        "text": "AB = \\(7\\) cm, and no chord is longer than AB",
        "correct": false,
        "feedback": "Chose AB = \\(7\\) cm, and no chord is longer than AB. Gave AB the length of the radius, from the centre out to the circle, but AB runs right across through the centre, and \\(2 × 7 = 14\\) cm.",
        "misconceptionId": "G6-CIRCLE:r7-B"
      },
      {
        "text": "AB = \\(14\\) cm, and a chord away from the centre can be longer",
        "correct": false,
        "feedback": "Chose AB = \\(14\\) cm, and a chord away from the centre can be longer. Judged a chord that crosses off to one side as longer because it looks slanted, but moving a chord away from the centre makes it shorter. No chord beats the \\(14\\) cm diameter.",
        "misconceptionId": "G6-CIRCLE:r7-C"
      },
      {
        "text": "AB = \\(14\\) cm, and no chord is longer than AB",
        "correct": true,
        "feedback": "Correct. A chord through the centre is a diameter, and \\(2 × 7 = 14\\) cm, so AB = \\(14\\) cm; the diameter is the longest chord, so no chord is longer than AB."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the longest chord of a circle from its radius.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-CIRCLE:r7-A",
        "description": "Chose AB = \\(14\\) cm, and every chord is \\(14\\) cm long",
        "rootCause": "Circle Parts Confused (Radius, Diameter, Chord) — Took every chord to be a diameter, but a chord that misses the centre is shorter than \\(14\\) cm.",
        "remediation": "Only the chords through the centre are \\(14\\) cm long."
      },
      {
        "misconceptionId": "G6-CIRCLE:r7-B",
        "description": "Chose AB = \\(7\\) cm, and no chord is longer than AB",
        "rootCause": "Circle Parts Confused (Radius, Diameter, Chord) — Gave AB the length of the radius, from the centre out to the circle, but AB runs right across through the centre, and \\(2 × 7 = 14\\) cm.",
        "remediation": "A radius runs from the centre to the circle; a diameter goes right across through the centre and is twice the radius, the longest chord; a chord joins two points on the circle; a tangent touches it at one point."
      },
      {
        "misconceptionId": "G6-CIRCLE:r7-C",
        "description": "Chose AB = \\(14\\) cm, and a chord away from the centre can be longer",
        "rootCause": "Circle Parts Confused (Radius, Diameter, Chord) — Judged a chord that crosses off to one side as longer because it looks slanted, but moving a chord away from the centre makes it shorter.",
        "remediation": "No chord beats the \\(14\\) cm diameter."
      }
    ]
  },
  {
    "itemId": "r8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Translation and reflection",
    "question": "Rectangle PQXY, P(\\(3\\), \\(−2\\)), Q(\\(7\\), \\(−2\\)), X(\\(7\\), \\(−6\\)), Y(\\(3\\), \\(−6\\)), is reflected in the \\(y\\)-axis. Which point is Y′?",
    "options": [
      {
        "text": "(\\(−7\\), \\(−6\\))",
        "correct": false,
        "feedback": "Chose (\\(−7\\), \\(−6\\)). Picked the bottom-left corner of the image, because Y is the bottom-left corner of PQXY. A reflection flips left and right, so that corner is X′, the image of X(\\(7\\), \\(−6\\)); Y′ is the bottom-right corner.",
        "misconceptionId": "G6-REFLECT:r8-A"
      },
      {
        "text": "(\\(0\\), \\(−6\\))",
        "correct": false,
        "feedback": "Chose (\\(0\\), \\(−6\\)). Moved Y left until it touched the \\(y\\)-axis, \\(3\\) squares, and stopped there. A reflection goes on as far again past the mirror, so Y′ has \\(x = −3\\).",
        "misconceptionId": "G6-REFLECT:r8-B"
      },
      {
        "text": "(\\(−3\\), \\(−6\\))",
        "correct": true,
        "feedback": "Correct. Match Y′ to Y by its letter, not by where it sits: Y is (\\(3\\), \\(−6\\)). The \\(y\\)-axis changes the sign of \\(x\\) and keeps \\(y\\), so Y′ is (\\(−3\\), \\(−6\\)), and the image is congruent to PQXY."
      },
      {
        "text": "(\\(−6\\), \\(−3\\))",
        "correct": false,
        "feedback": "Chose (\\(−6\\), \\(−3\\)). Wrote Y′ with its \\(y\\)-coordinate first: Y′ is \\(3\\) squares left of the \\(y\\)-axis and \\(6\\) below the \\(x\\)-axis, so \\(−3\\) comes first and \\(−6\\) second.",
        "misconceptionId": "G6-REFLECT:r8-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for reflecting a vertex of a triangle in the \\(y\\)-axis.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-REFLECT:r8-A",
        "description": "Chose (\\(−7\\), \\(−6\\))",
        "rootCause": "Reflection Rule Misapplied (Mirror Axis and Image Distance) — Picked the bottom-left corner of the image, because Y is the bottom-left corner of PQXY.",
        "remediation": "A reflection flips left and right, so that corner is X′, the image of X(\\(7\\), \\(−6\\)); Y′ is the bottom-right corner."
      },
      {
        "misconceptionId": "G6-REFLECT:r8-B",
        "description": "Chose (\\(0\\), \\(−6\\))",
        "rootCause": "Reflection Rule Misapplied (Mirror Axis and Image Distance) — Moved Y left until it touched the \\(y\\)-axis, \\(3\\) squares, and stopped there.",
        "remediation": "A reflection goes on as far again past the mirror, so Y′ has \\(x = −3\\)."
      },
      {
        "misconceptionId": "G6-REFLECT:r8-D",
        "description": "Chose (\\(−6\\), \\(−3\\))",
        "rootCause": "Reflection Rule Misapplied (Mirror Axis and Image Distance) — Wrote Y′ with its \\(y\\)-coordinate first: Y′ is \\(3\\) squares left of the \\(y\\)-axis and \\(6\\) below the \\(x\\)-axis, so \\(−3\\) comes first and \\(−6\\) second.",
        "remediation": "In the x-axis keep x and change the sign of y; in the y-axis change the sign of x and keep y. The image is as far beyond the mirror as the point is in front of it."
      }
    ]
  },
  {
    "itemId": "r9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Symmetry and congruence",
    "question": "A star first fits itself after a \\(45\\)° turn. Find its order of rotational symmetry.",
    "options": [
      {
        "text": "order \\(2\\)",
        "correct": false,
        "feedback": "Chose order \\(2\\). Stopped counting at a quarter turn, the right angle, and found \\(90\\)° ÷ \\(45\\)° = \\(2\\) fits; the star keeps fitting after every further \\(45\\)° turn until the full turn of \\(360\\)°.",
        "misconceptionId": "G6-ROTATE:r9-A"
      },
      {
        "text": "order \\(1\\)",
        "correct": false,
        "feedback": "Chose order \\(1\\). Counted the one \\(45\\)° turn named in the question as the only fit; a second \\(45\\)° turn makes \\(90\\)°, and the star fits again there and after every \\(45\\)° turn after that.",
        "misconceptionId": "G6-ROTATE:r9-B"
      },
      {
        "text": "order \\(4\\)",
        "correct": false,
        "feedback": "Chose order \\(4\\). Shared out only a half turn in \\(45\\)° steps, \\(180\\)° ÷ \\(45\\)° = \\(4\\), as if the star were back at its start after \\(180\\)°; the fits go on to the full turn of \\(360\\)°, so the order is \\(8\\).",
        "misconceptionId": "G6-ORDERROT:r9-C"
      },
      {
        "text": "order \\(8\\)",
        "correct": true,
        "feedback": "Correct. The star fits again after each further \\(45\\)° turn, and a full turn is \\(360\\)°, so \\(360\\)° ÷ \\(45\\)° = \\(8\\) fits in a full turn: order \\(8\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the order of a rangoli that fits after each \\(60\\)° turn.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-ROTATE:r9-A",
        "description": "Chose order \\(2\\)",
        "rootCause": "Rotation Turned the Wrong Way or About the Wrong Centre — Stopped counting at a quarter turn, the right angle, and found \\(90\\)° ÷ \\(45\\)° = \\(2\\) fits; the star keeps fitting after every further \\(45\\)° turn until the full turn of \\(360\\)°.",
        "remediation": "Clockwise follows a clock's hands. About the origin, a quarter turn clockwise sends (x, y) to (y, −x), anticlockwise to (−y, x), and a half turn to (−x, −y). About a vertex, turn the steps from that vertex."
      },
      {
        "misconceptionId": "G6-ROTATE:r9-B",
        "description": "Chose order \\(1\\)",
        "rootCause": "Rotation Turned the Wrong Way or About the Wrong Centre — Counted the one \\(45\\)° turn named in the question as the only fit; a second \\(45\\)° turn makes \\(90\\)°, and the star fits again there and after every \\(45\\)° turn after that.",
        "remediation": "Clockwise follows a clock's hands. About the origin, a quarter turn clockwise sends (x, y) to (y, −x), anticlockwise to (−y, x), and a half turn to (−x, −y). About a vertex, turn the steps from that vertex."
      },
      {
        "misconceptionId": "G6-ORDERROT:r9-C",
        "description": "Chose order \\(4\\)",
        "rootCause": "Order of Rotational Symmetry Miscounted (Fits in a Full Turn) — Shared out only a half turn in \\(45\\)° steps, \\(180\\)° ÷ \\(45\\)° = \\(4\\), as if the star were back at its start after \\(180\\)°; the fits go on to the full turn of \\(360\\)°, so the order is \\(8\\).",
        "remediation": "The order counts how many times a shape fits onto itself in one full turn, including the full turn itself: order = 360° ÷ the smallest turn that fits. A shape that fits only after a full turn has order 1."
      }
    ]
  },
  {
    "itemId": "r10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Rotation and enlargement",
    "question": "Find N′ when the marked ΔLMN is enlarged by scale factor \\(3\\) from the origin.<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 376 376\" width=\"376\" height=\"376\" role=\"img\" aria-label=\"A coordinate grid with x from −7 to 4 and y from −7 to 4; point L at (1, 1); point M at (−2, 1); point N at (−2, −1); segment LM is drawn; segment MN is drawn; segment NL is drawn.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with x from −7 to 4 and y from −7 to 4; point L at (1, 1); point M at (−2, 1); point N at (−2, −1); segment LM is drawn; segment MN is drawn; segment NL is drawn.</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"342\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"342\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"342\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"34\" x2=\"118\" y2=\"342\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"34\" x2=\"146\" y2=\"342\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"34\" x2=\"174\" y2=\"342\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"34\" x2=\"202\" y2=\"342\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"230\" y1=\"34\" x2=\"230\" y2=\"342\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"258\" y1=\"34\" x2=\"258\" y2=\"342\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"286\" y1=\"34\" x2=\"286\" y2=\"342\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"314\" y1=\"34\" x2=\"314\" y2=\"342\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"342\" y1=\"34\" x2=\"342\" y2=\"342\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"342\" x2=\"342\" y2=\"342\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"314\" x2=\"342\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"286\" x2=\"342\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"258\" x2=\"342\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"230\" x2=\"342\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"202\" x2=\"342\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"174\" x2=\"342\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"146\" x2=\"342\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"342\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"342\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"342\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"342\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"146\" x2=\"354\" y2=\"146\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"360,146 351,141 351,151\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"230\" y1=\"352\" x2=\"230\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"230,16 225,25 235,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"358\" y=\"166\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">x</text>\n<text class=\"axis-name\" x=\"240\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">y</text>\n<text class=\"xt\" x=\"34\" y=\"161\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−7</text>\n<text class=\"xt\" x=\"62\" y=\"161\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−6</text>\n<text class=\"xt\" x=\"90\" y=\"161\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−5</text>\n<text class=\"xt\" x=\"118\" y=\"161\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−4</text>\n<text class=\"xt\" x=\"146\" y=\"161\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−3</text>\n<text class=\"xt\" x=\"174\" y=\"161\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"xt\" x=\"202\" y=\"161\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"xt\" x=\"258\" y=\"161\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"286\" y=\"161\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"314\" y=\"161\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"xt\" x=\"342\" y=\"161\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"225\" y=\"346\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−7</text>\n<text class=\"yt\" x=\"225\" y=\"318\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−6</text>\n<text class=\"yt\" x=\"225\" y=\"290\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−5</text>\n<text class=\"yt\" x=\"225\" y=\"262\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−4</text>\n<text class=\"yt\" x=\"225\" y=\"234\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−3</text>\n<text class=\"yt\" x=\"225\" y=\"206\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"yt\" x=\"225\" y=\"178\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"yt\" x=\"225\" y=\"122\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"yt\" x=\"225\" y=\"94\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"225\" y=\"66\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"yt\" x=\"225\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"origin\" x=\"225\" y=\"161\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<line class=\"segment\" x1=\"258\" y1=\"118\" x2=\"174\" y2=\"118\" stroke=\"#1f2937\" stroke-width=\"2.5\"/>\n<line class=\"segment\" x1=\"174\" y1=\"118\" x2=\"174\" y2=\"174\" stroke=\"#1f2937\" stroke-width=\"2.5\"/>\n<line class=\"segment\" x1=\"174\" y1=\"174\" x2=\"258\" y2=\"118\" stroke=\"#1f2937\" stroke-width=\"2.5\"/>\n<circle class=\"pt\" id=\"pt-L\" cx=\"258\" cy=\"118\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"265\" y=\"110\" text-anchor=\"start\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">L</text>\n<circle class=\"pt\" id=\"pt-M\" cx=\"174\" cy=\"118\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"181\" y=\"110\" text-anchor=\"start\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">M</text>\n<circle class=\"pt\" id=\"pt-N\" cx=\"174\" cy=\"174\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"167\" y=\"192\" text-anchor=\"end\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">N</text>\n</svg></div>",
    "options": [
      {
        "text": "(\\(−6\\), \\(3\\))",
        "correct": false,
        "feedback": "Chose (\\(−6\\), \\(3\\)). Enlarged vertex M(\\(−2\\), \\(1\\)) instead of N; M′ is (\\(−6\\), \\(3\\)), but N is at (\\(−2\\), \\(−1\\)), so N′ is (\\(−6\\), \\(−3\\)).",
        "misconceptionId": "G6-ENLARGE:r10-A"
      },
      {
        "text": "(\\(−3\\), \\(−6\\))",
        "correct": false,
        "feedback": "Chose (\\(−3\\), \\(−6\\)). Reversed the order of the coordinates after multiplying, \\(−2 × 3 = −6\\) and \\(−1 × 3 = −3\\); \\(x\\) comes first, so N′ is (\\(−6\\), \\(−3\\)).",
        "misconceptionId": "G6-ORDERROT:r10-B"
      },
      {
        "text": "(\\(−6\\), \\(−3\\))",
        "correct": true,
        "feedback": "Correct. N is at (\\(−2\\), \\(−1\\)); multiply each coordinate by \\(3\\): \\(−2 × 3 = −6\\) and \\(−1 × 3 = −3\\), so N′ is (\\(−6\\), \\(−3\\))."
      },
      {
        "text": "(\\(1\\), \\(2\\))",
        "correct": false,
        "feedback": "Chose (\\(1\\), \\(2\\)). Added \\(3\\) to each coordinate of N, \\(−2 + 3 = 1\\) and \\(−1 + 3 = 2\\); an enlargement multiplies each coordinate by \\(3\\).",
        "misconceptionId": "G6-ENLARGE:r10-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for points enlarged from the origin.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-ENLARGE:r10-A",
        "description": "Chose (\\(−6\\), \\(3\\))",
        "rootCause": "Enlargement Done Wrongly (Every Length Multiplied, Angles Kept) — Enlarged vertex M(\\(−2\\), \\(1\\)) instead of N; M′ is (\\(−6\\), \\(3\\)), but N is at (\\(−2\\), \\(−1\\)), so N′ is (\\(−6\\), \\(−3\\)).",
        "remediation": "An enlargement by scale factor k multiplies every length (and every coordinate, from the origin) by k and keeps every angle: the image is similar, not congruent."
      },
      {
        "misconceptionId": "G6-ORDERROT:r10-B",
        "description": "Chose (\\(−3\\), \\(−6\\))",
        "rootCause": "Order of Rotational Symmetry Miscounted (Fits in a Full Turn) — Reversed the order of the coordinates after multiplying, \\(−2 × 3 = −6\\) and \\(−1 × 3 = −3\\); \\(x\\) comes first, so N′ is (\\(−6\\), \\(−3\\)).",
        "remediation": "The order counts how many times a shape fits onto itself in one full turn, including the full turn itself: order = 360° ÷ the smallest turn that fits. A shape that fits only after a full turn has order 1."
      },
      {
        "misconceptionId": "G6-ENLARGE:r10-D",
        "description": "Chose (\\(1\\), \\(2\\))",
        "rootCause": "Enlargement Done Wrongly (Every Length Multiplied, Angles Kept) — Added \\(3\\) to each coordinate of N, \\(−2 + 3 = 1\\) and \\(−1 + 3 = 2\\); an enlargement multiplies each coordinate by \\(3\\).",
        "remediation": "An enlargement by scale factor k multiplies every length (and every coordinate, from the origin) by k and keeps every angle: the image is similar, not congruent."
      }
    ]
  },
  {
    "itemId": "r11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Maps, plans and distance on a grid",
    "question": "Rectangle PQXY has P(\\(4\\), \\(−7\\)), Q(\\(4\\), \\(2\\)) and X(\\(−3\\), \\(2\\)). How long is side PQ?",
    "options": [
      {
        "text": "\\(7\\) units",
        "correct": false,
        "feedback": "Chose \\(7\\) units. Measured side QX instead, from \\(x = −3\\) to \\(x = 4\\), which is \\(3 + 4 = 7\\); PQ is the upright side.",
        "misconceptionId": "G6-LINESYM:r11-A"
      },
      {
        "text": "\\(9\\) units",
        "correct": true,
        "feedback": "Correct. P and Q both have \\(x = 4\\), so PQ is upright. P is \\(7\\) below the \\(x\\)-axis and Q is \\(2\\) above it: \\(7 + 2 = 9\\)."
      },
      {
        "text": "\\(5\\) units",
        "correct": false,
        "feedback": "Chose \\(5\\) units. Dropped the minus sign of \\(−7\\), placing P at (\\(4\\), \\(7\\)), which is \\(5\\) units above Q.",
        "misconceptionId": "G6-SIGN:r11-C"
      },
      {
        "text": "\\(10\\) units",
        "correct": false,
        "feedback": "Chose \\(10\\) units. Counted the \\(10\\) grid lines from \\(y = −7\\) to \\(y = 2\\) instead of the \\(9\\) gaps between them.",
        "misconceptionId": "G6-GRIDDIST:r11-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for a distance across zero between two places on a village map.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-LINESYM:r11-A",
        "description": "Chose \\(7\\) units",
        "rootCause": "Lines of Symmetry Miscounted (Folds That Match) — Measured side QX instead, from \\(x = −3\\) to \\(x = 4\\), which is \\(3 + 4 = 7\\); PQ is the upright side.",
        "remediation": "A line of symmetry is a fold that lays one half exactly on the other. Test every fold through the centre: a regular polygon with n sides has n lines; a rectangle has 2; a parallelogram has none."
      },
      {
        "misconceptionId": "G6-SIGN:r11-C",
        "description": "Chose \\(5\\) units",
        "rootCause": "Sign Error (Negative Numbers) — Dropped the minus sign of \\(−7\\), placing P at (\\(4\\), \\(7\\)), which is \\(5\\) units above Q.",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G6-GRIDDIST:r11-D",
        "description": "Chose \\(10\\) units",
        "rootCause": "Distance Across an Axis Found by Subtracting (Coordinate Distance) — Counted the \\(10\\) grid lines from \\(y = −7\\) to \\(y = 2\\) instead of the \\(9\\) gaps between them.",
        "remediation": "When two points with one coordinate in common lie on opposite sides of an axis, add their distances from it; count the gaps, not the grid lines."
      }
    ]
  },
  {
    "itemId": "r12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "Which change turns a \\(1\\) to \\(60\\) plan into a \\(1\\) to \\(15\\) plan?",
    "options": [
      {
        "text": "multiplying every plan length by \\(4\\)",
        "correct": true,
        "feedback": "Correct. The real lengths do not change, so a real \\(60\\) cm, shown by \\(1\\) cm before, needs \\(60 ÷ 15 = 4\\) cm on the new plan: every plan length is multiplied by \\(4\\), an enlargement by scale factor \\(4\\)."
      },
      {
        "text": "dividing every plan length by \\(4\\)",
        "correct": false,
        "feedback": "Chose dividing every plan length by \\(4\\). Read the scale the wrong way round, taking the smaller number \\(15\\) as a smaller plan: \\(60 ÷ 15 = 4\\), but each real length now needs more centimetres of plan, so the plan grows.",
        "misconceptionId": "G6-MAPSCALE:r12-B"
      },
      {
        "text": "multiplying every plan length by \\(45\\)",
        "correct": false,
        "feedback": "Chose multiplying every plan length by \\(45\\). Subtracted the scale numbers, \\(60 − 15 = 45\\), as if the change were a difference; a scale changes by multiplying, and \\(60 ÷ 15 = 4\\).",
        "misconceptionId": "G6-MAPSCALE:r12-C"
      },
      {
        "text": "multiplying every plan length by \\(15\\)",
        "correct": false,
        "feedback": "Chose multiplying every plan length by \\(15\\). Copied the new scale number as the factor, but \\(1\\) to \\(15\\) says what \\(1\\) cm now represents; the factor is how many times longer the plan is, \\(60 ÷ 15 = 4\\).",
        "misconceptionId": "G6-MAPSCALE:r12-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding a plan's new scale after an enlargement.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-MAPSCALE:r12-B",
        "description": "Chose dividing every plan length by \\(4\\)",
        "rootCause": "Map or Plan Scale Used the Wrong Way (Scale Ratio) — Read the scale the wrong way round, taking the smaller number \\(15\\) as a smaller plan: \\(60 ÷ 15 = 4\\), but each real length now needs more centimetres of plan, so the plan grows.",
        "remediation": "On a 1 : n scale, real length = map length × n and map length = real length ÷ n; both numbers are in the same unit, so change cm to m (÷ 100) or km (÷ 100 000) at the end."
      },
      {
        "misconceptionId": "G6-MAPSCALE:r12-C",
        "description": "Chose multiplying every plan length by \\(45\\)",
        "rootCause": "Map or Plan Scale Used the Wrong Way (Scale Ratio) — Subtracted the scale numbers, \\(60 − 15 = 45\\), as if the change were a difference; a scale changes by multiplying, and \\(60 ÷ 15 = 4\\).",
        "remediation": "On a 1 : n scale, real length = map length × n and map length = real length ÷ n; both numbers are in the same unit, so change cm to m (÷ 100) or km (÷ 100 000) at the end."
      },
      {
        "misconceptionId": "G6-MAPSCALE:r12-D",
        "description": "Chose multiplying every plan length by \\(15\\)",
        "rootCause": "Map or Plan Scale Used the Wrong Way (Scale Ratio) — Copied the new scale number as the factor, but \\(1\\) to \\(15\\) says what \\(1\\) cm now represents; the factor is how many times longer the plan is, \\(60 ÷ 15 = 4\\).",
        "remediation": "On a 1 : n scale, real length = map length × n and map length = real length ÷ n; both numbers are in the same unit, so change cm to m (÷ 100) or km (÷ 100 000) at the end."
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
  title: "Shapes, Symmetry and Transformations — Advanced Core",
  subtitle: "Grade 6 · Level 2 · Advanced Core",
  description: "Triangles, quadrilaterals, circles and regular polygons, symmetry and congruence, maps, plans and distance on a grid, translation and reflection, rotation and enlargement, and synthesis — warm-up, diagnostic, and spaced recheck for advanced core.",
  clusterNames: CLUSTER_NAMES,
  gateReviewHTML: "<p><strong>Warm-up done.</strong> This level goes one step further than Level 1: the same six topics, with more questions that need two steps. It is untimed. Write your working on paper before you choose. You do not need a calculator, and you may not use one. Some questions show a coordinate grid: read it carefully; it is drawn exactly.</p><p>You will meet all six topics, mixed together. Take your time.</p>",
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
