// Quadrilaterals, Polygons, Circles and 3D Shapes — Grade 7, Level 2 (Advanced Core).
// Warm-up, diagnostic and spaced recheck items, converted from
// ch08-quadrilaterals-polygons-circles-solids-level-2.json (v4 text bank) by seed/tools/convertG7Json.js.
// Run with: node seed/mathSeedG7Ch8QuadrilateralsPolygonsCirclesSolidsL2.js
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const MathChapter = require('../model/MathChapter');
const MathQuestion = require('../model/MathQuestion');

const GRADE = "grade-7";
const GRADE_LABEL = "Grade 7";
const CHAPTER_SLUG = "ch-8-quadrilaterals-polygons-circles-solids";
const CHAPTER_NAME = "Quadrilaterals, Polygons, Circles and 3D Shapes";
const LEVEL = 2;

const CLUSTER_NAMES = {
  "C1": "Quadrilaterals: types and properties",
  "C2": "Angles in quadrilaterals",
  "C3": "Line and rotational symmetry",
  "C4": "Regular polygons",
  "C5": "Circles: circumference and pi",
  "C6": "3D shapes"
};

const warmupItems = [
  {
    "itemId": "w1",
    "order": 1,
    "cluster": "C1",
    "clusterName": "Quadrilaterals: types and properties",
    "question": "Which shape has exactly one pair of parallel sides?",
    "options": [
      {
        "text": "parallelogram",
        "correct": false,
        "feedback": "Chose parallelogram. Counted a pair of parallel sides and stopped at one; a parallelogram has two pairs of parallel sides, so it has more than exactly one pair.",
        "misconceptionId": "G7-QUADNAME:w1-A"
      },
      {
        "text": "rhombus",
        "correct": false,
        "feedback": "Chose rhombus. Looked at the four equal sides and left out the parallel pairs; a rhombus has \\(2\\) pairs of parallel sides, not exactly \\(1\\).",
        "misconceptionId": "G7-QUADNAME:w1-B"
      },
      {
        "text": "trapezium",
        "correct": true,
        "feedback": "Correct. A trapezium has exactly one pair of parallel sides; the parallelogram, rhombus and rectangle each have two pairs."
      },
      {
        "text": "rectangle",
        "correct": false,
        "feedback": "Chose rectangle. Took the two long sides as the one parallel pair and forgot the two short sides; they are parallel too, so a rectangle has \\(2\\) pairs.",
        "misconceptionId": "G7-QUADNAME:w1-D"
      }
    ],
    "retryHint": "Write down how many pairs of parallel sides each shape has, then pick the one with exactly one pair.",
    "backward": "No Stage 7 source covers naming a shape from its pairs of parallel sides; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-QUADNAME:w1-A",
        "description": "Chose parallelogram",
        "rootCause": "Quadrilateral Named From the Wrong Property (Parallel and Equal Sides) — Counted a pair of parallel sides and stopped at one; a parallelogram has two pairs of parallel sides, so it has more than exactly one pair.",
        "remediation": "Trapezium: exactly one pair of parallel sides. Parallelogram: two pairs. Rhombus: four equal sides. Rectangle: four right angles. Square: both. Kite: two pairs of equal sides next to each other."
      },
      {
        "misconceptionId": "G7-QUADNAME:w1-B",
        "description": "Chose rhombus",
        "rootCause": "Quadrilateral Named From the Wrong Property (Parallel and Equal Sides) — Looked at the four equal sides and left out the parallel pairs; a rhombus has \\(2\\) pairs of parallel sides, not exactly \\(1\\).",
        "remediation": "Trapezium: exactly one pair of parallel sides. Parallelogram: two pairs. Rhombus: four equal sides. Rectangle: four right angles. Square: both. Kite: two pairs of equal sides next to each other."
      },
      {
        "misconceptionId": "G7-QUADNAME:w1-D",
        "description": "Chose rectangle",
        "rootCause": "Quadrilateral Named From the Wrong Property (Parallel and Equal Sides) — Took the two long sides as the one parallel pair and forgot the two short sides; they are parallel too, so a rectangle has \\(2\\) pairs.",
        "remediation": "Trapezium: exactly one pair of parallel sides. Parallelogram: two pairs. Rhombus: four equal sides. Rectangle: four right angles. Square: both. Kite: two pairs of equal sides next to each other."
      }
    ]
  },
  {
    "itemId": "w2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Regular polygons",
    "question": "How many mirror lines has a regular hexagon?",
    "options": [
      {
        "text": "\\(6\\) mirror lines",
        "correct": true,
        "feedback": "Correct. A regular hexagon has \\(6\\) sides and one mirror line for each side, so \\(6\\) mirror lines."
      },
      {
        "text": "\\(3\\) mirror lines",
        "correct": false,
        "feedback": "Chose \\(3\\) mirror lines. Counted only the lines through opposite corners \\((6 ÷ 2 = 3)\\) and forgot the lines through the middles of opposite sides; both kinds count, so there are \\(6\\).",
        "misconceptionId": "G7-POLYNAME:w2-B"
      },
      {
        "text": "\\(2\\) mirror lines",
        "correct": false,
        "feedback": "Chose \\(2\\) mirror lines. Counted only the upright and the sideways line, as for a rectangle; a hexagon also has slanting lines, so it has \\(6\\).",
        "misconceptionId": "G7-LINESYM:w2-C"
      },
      {
        "text": "\\(1\\) mirror line",
        "correct": false,
        "feedback": "Chose \\(1\\) mirror line. Counted a single line down the middle; a hexagon has a line for each of its \\(6\\) sides.",
        "misconceptionId": "G7-POLYNAME:w2-D"
      }
    ],
    "retryHint": "Fold the hexagon in your mind through a corner, then through the middle of a side, and count every different fold.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-POLYNAME:w2-B",
        "description": "Chose \\(3\\) mirror lines",
        "rootCause": "Polygon Named by the Wrong Number of Sides — Counted only the lines through opposite corners \\((6 ÷ 2 = 3)\\) and forgot the lines through the middles of opposite sides; both kinds count, so there are \\(6\\).",
        "remediation": "Tri 3, quad 4, penta 5, hexa 6, hepta 7, octa 8, nona 9, deca 10. A polygon is closed and every side is straight; regular means equal sides AND equal angles."
      },
      {
        "misconceptionId": "G7-LINESYM:w2-C",
        "description": "Chose \\(2\\) mirror lines",
        "rootCause": "Lines of Symmetry Miscounted (Folds That Match) — Counted only the upright and the sideways line, as for a rectangle; a hexagon also has slanting lines, so it has \\(6\\).",
        "remediation": "A line of symmetry is a fold that lays one half exactly on the other. Test every fold through the centre: a regular polygon with n sides has n lines; a rectangle has 2; a parallelogram has none."
      },
      {
        "misconceptionId": "G7-POLYNAME:w2-D",
        "description": "Chose \\(1\\) mirror line",
        "rootCause": "Polygon Named by the Wrong Number of Sides — Counted a single line down the middle; a hexagon has a line for each of its \\(6\\) sides.",
        "remediation": "Tri 3, quad 4, penta 5, hexa 6, hepta 7, octa 8, nona 9, deca 10. A polygon is closed and every side is straight; regular means equal sides AND equal angles."
      }
    ]
  },
  {
    "itemId": "w3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Angles in quadrilaterals",
    "question": "Rhombus PQRS has \\(\\angle PQR = 98^{\\circ}\\). Find ∠RSP.",
    "options": [
      {
        "text": "\\(82^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(82^{\\circ}\\). Took ∠RSP as the neighbour of ∠PQR, \\(180 − 98 = 82^{\\circ}\\). ∠RSP is opposite ∠PQR, and opposite angles of a rhombus are equal, so \\(\\angle RSP = 98^{\\circ}\\).",
        "misconceptionId": "G7-QUADNAME:w3-A"
      },
      {
        "text": "\\(196^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(196^{\\circ}\\). Doubled the given angle, \\(98 + 98 = 196^{\\circ}\\), as if the opposite angles made one total. They are equal, so \\(\\angle RSP = 98^{\\circ}\\).",
        "misconceptionId": "G7-QUADANGLE:w3-B"
      },
      {
        "text": "\\(49^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(49^{\\circ}\\). Halved the given angle, \\(98 ÷ 2 = 49^{\\circ}\\), as if a diagonal split ∠RSP in two. ∠RSP is the whole angle opposite ∠PQR, so it is \\(98^{\\circ}\\).",
        "misconceptionId": "G7-TRIHALF:w3-C"
      },
      {
        "text": "\\(98^{\\circ}\\)",
        "correct": true,
        "feedback": "Correct. Opposite angles of a rhombus are equal, so \\(\\angle RSP = \\angle PQR = 98^{\\circ}\\)."
      }
    ],
    "retryHint": "Find which vertex is opposite Q in a four-sided shape named PQRS, then recall how opposite angles of a parallelogram compare.",
    "backward": "No Stage 7 source covers the opposite angles of a rhombus; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-QUADNAME:w3-A",
        "description": "Chose \\(82^{\\circ}\\)",
        "rootCause": "Quadrilateral Named From the Wrong Property (Parallel and Equal Sides) — Took ∠RSP as the neighbour of ∠PQR, \\(180 − 98 = 82^{\\circ}\\). ∠RSP is opposite ∠PQR, and opposite angles of a rhombus are equal, so \\(\\angle RSP = 98^{\\circ}\\).",
        "remediation": "Trapezium: exactly one pair of parallel sides. Parallelogram: two pairs. Rhombus: four equal sides. Rectangle: four right angles. Square: both. Kite: two pairs of equal sides next to each other."
      },
      {
        "misconceptionId": "G7-QUADANGLE:w3-B",
        "description": "Chose \\(196^{\\circ}\\)",
        "rootCause": "Quadrilateral Angle Sum Misused (Equal Angles and 360) — Doubled the given angle, \\(98 + 98 = 196^{\\circ}\\), as if the opposite angles made one total.",
        "remediation": "They are equal, so \\(\\angle RSP = 98^{\\circ}\\)."
      },
      {
        "misconceptionId": "G7-TRIHALF:w3-C",
        "description": "Chose \\(49^{\\circ}\\)",
        "rootCause": "Triangle Area Not Halved, or Halved Twice — Halved the given angle, \\(98 ÷ 2 = 49^{\\circ}\\), as if a diagonal split ∠RSP in two. ∠RSP is the whole angle opposite ∠PQR, so it is \\(98^{\\circ}\\).",
        "remediation": "A triangle is half of the rectangle with the same base and height: base × height ÷ 2, halving once."
      }
    ]
  },
  {
    "itemId": "w4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Circles: circumference and pi",
    "question": "A round plate has \\(d = 10\\) cm. Which radius is correct?",
    "options": [
      {
        "text": "\\(r = 10\\) cm",
        "correct": false,
        "feedback": "Chose \\(r = 10\\) cm. Gave the diameter back as the radius, but the radius is half the diameter: \\(10 ÷ 2 = 5\\) cm.",
        "misconceptionId": "G7-CIRCLE:w4-A"
      },
      {
        "text": "\\(r = 5\\) cm",
        "correct": true,
        "feedback": "Correct. The radius is half the diameter: \\(r = 10 ÷ 2 = 5\\) cm."
      },
      {
        "text": "\\(r = 8\\) cm",
        "correct": false,
        "feedback": "Chose \\(r = 8\\) cm. Subtracted \\(2\\) from the diameter, \\(10 − 2 = 8\\), instead of halving it; the radius is \\(10 ÷ 2 = 5\\) cm.",
        "misconceptionId": "G7-OPSWAP:w4-C"
      },
      {
        "text": "\\(r = 20\\) cm",
        "correct": false,
        "feedback": "Chose \\(r = 20\\) cm. Doubled the diameter, \\(2 × 10 = 20\\), but the radius is half the diameter, so divide: \\(10 ÷ 2 = 5\\) cm.",
        "misconceptionId": "G7-CIRCLE:w4-D"
      }
    ],
    "retryHint": "Say which is longer, the line across the plate or the line from its middle to the edge.",
    "backward": "Radius, diameter and circumference of a circle, from Stage 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-CIRCLE:w4-A",
        "description": "Chose \\(r = 10\\) cm",
        "rootCause": "Circle Parts Confused (Radius, Diameter, Chord) — Gave the diameter back as the radius, but the radius is half the diameter: \\(10 ÷ 2 = 5\\) cm.",
        "remediation": "A radius runs from the centre to the circle; a diameter goes right across through the centre and is twice the radius, the longest chord; a chord joins two points on the circle; a tangent touches it at one point."
      },
      {
        "misconceptionId": "G7-OPSWAP:w4-C",
        "description": "Chose \\(r = 8\\) cm",
        "rootCause": "Wrong Operation Substituted — Subtracted \\(2\\) from the diameter, \\(10 − 2 = 8\\), instead of halving it; the radius is \\(10 ÷ 2 = 5\\) cm.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G7-CIRCLE:w4-D",
        "description": "Chose \\(r = 20\\) cm",
        "rootCause": "Circle Parts Confused (Radius, Diameter, Chord) — Doubled the diameter, \\(2 × 10 = 20\\), but the radius is half the diameter, so divide: \\(10 ÷ 2 = 5\\) cm.",
        "remediation": "A radius runs from the centre to the circle; a diameter goes right across through the centre and is twice the radius, the longest chord; a chord joins two points on the circle; a tangent touches it at one point."
      }
    ]
  },
  {
    "itemId": "w5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Line and rotational symmetry",
    "question": "A rangoli looks the same after each quarter turn. How many positions does it fit?",
    "options": [
      {
        "text": "\\(2\\) positions",
        "correct": false,
        "feedback": "Chose \\(2\\) positions. Counted only the half turn and the full turn; each quarter turn also fits, so there are \\(4\\).",
        "misconceptionId": "G7-ROTATE:w5-A"
      },
      {
        "text": "\\(3\\) positions",
        "correct": false,
        "feedback": "Chose \\(3\\) positions. Counted the three turns after the start (quarter, half, three quarters) and left out the starting position; it counts too, so \\(4\\).",
        "misconceptionId": "G7-ROTATE:w5-B"
      },
      {
        "text": "\\(8\\) positions",
        "correct": false,
        "feedback": "Chose \\(8\\) positions. Doubled the \\(4\\) quarter turns for the two directions; clockwise and anticlockwise reach the same positions, so there are \\(4\\).",
        "misconceptionId": "G7-ROTATE:w5-C"
      },
      {
        "text": "\\(4\\) positions",
        "correct": true,
        "feedback": "Correct. Quarter turns of \\(90^{\\circ}\\) fit it at \\(90^{\\circ}\\), \\(180^{\\circ}\\), \\(270^{\\circ}\\) and \\(360^{\\circ}\\), which is \\(4\\) positions in one full turn."
      }
    ],
    "retryHint": "Count the positions it fits in as you turn it once all the way round, starting with the position it begins in.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-ROTATE:w5-A",
        "description": "Chose \\(2\\) positions",
        "rootCause": "Rotation Turned the Wrong Way or About the Wrong Centre — Counted only the half turn and the full turn; each quarter turn also fits, so there are \\(4\\).",
        "remediation": "Clockwise follows a clock's hands. About the origin, a quarter turn clockwise sends (x, y) to (y, −x), anticlockwise to (−y, x), and a half turn to (−x, −y). About a vertex, turn the steps from that vertex."
      },
      {
        "misconceptionId": "G7-ROTATE:w5-B",
        "description": "Chose \\(3\\) positions",
        "rootCause": "Rotation Turned the Wrong Way or About the Wrong Centre — Counted the three turns after the start (quarter, half, three quarters) and left out the starting position; it counts too, so \\(4\\).",
        "remediation": "Clockwise follows a clock's hands. About the origin, a quarter turn clockwise sends (x, y) to (y, −x), anticlockwise to (−y, x), and a half turn to (−x, −y). About a vertex, turn the steps from that vertex."
      },
      {
        "misconceptionId": "G7-ROTATE:w5-C",
        "description": "Chose \\(8\\) positions",
        "rootCause": "Rotation Turned the Wrong Way or About the Wrong Centre — Doubled the \\(4\\) quarter turns for the two directions; clockwise and anticlockwise reach the same positions, so there are \\(4\\).",
        "remediation": "Clockwise follows a clock's hands. About the origin, a quarter turn clockwise sends (x, y) to (y, −x), anticlockwise to (−y, x), and a half turn to (−x, −y). About a vertex, turn the steps from that vertex."
      }
    ]
  },
  {
    "itemId": "w6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "3D shapes",
    "question": "A net has one square and four triangles. Which solid does it fold to?",
    "options": [
      {
        "text": "a cube",
        "correct": false,
        "feedback": "Chose a cube. Matched the square and ignored the triangles; a cube's net is six squares with no triangles.",
        "misconceptionId": "G7-VIEWNET:w6-A"
      },
      {
        "text": "a triangular prism",
        "correct": false,
        "feedback": "Chose a triangular prism. Matched the triangles with the ends of a prism; a triangular prism has only \\(2\\) triangles and \\(3\\) rectangles, not \\(4\\) triangles and a square.",
        "misconceptionId": "G7-QUADNAME:w6-B"
      },
      {
        "text": "a square pyramid",
        "correct": true,
        "feedback": "Correct. The square is the base and the four triangles rise from its four sides to meet at one point, so the net folds to a square pyramid."
      },
      {
        "text": "a triangular pyramid",
        "correct": false,
        "feedback": "Chose a triangular pyramid. Took the four triangles as the whole solid; a triangular pyramid has \\(4\\) faces, all triangles, but this net has a square as a fifth face.",
        "misconceptionId": "G7-TRIHALF:w6-D"
      }
    ],
    "retryHint": "Picture the net folding up: which shape lies in the middle, and what do the shapes round it become?",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-VIEWNET:w6-A",
        "description": "Chose a cube",
        "rootCause": "View or Net Misread (3D Shapes) — Matched the square and ignored the triangles; a cube's net is six squares with no triangles.",
        "remediation": "A top view looks straight down and shows only what faces up; a front view shows length and height. A cube's net has exactly 6 squares that fold onto 6 different faces."
      },
      {
        "misconceptionId": "G7-QUADNAME:w6-B",
        "description": "Chose a triangular prism",
        "rootCause": "Quadrilateral Named From the Wrong Property (Parallel and Equal Sides) — Matched the triangles with the ends of a prism; a triangular prism has only \\(2\\) triangles and \\(3\\) rectangles, not \\(4\\) triangles and a square.",
        "remediation": "Trapezium: exactly one pair of parallel sides. Parallelogram: two pairs. Rhombus: four equal sides. Rectangle: four right angles. Square: both. Kite: two pairs of equal sides next to each other."
      },
      {
        "misconceptionId": "G7-TRIHALF:w6-D",
        "description": "Chose a triangular pyramid",
        "rootCause": "Triangle Area Not Halved, or Halved Twice — Took the four triangles as the whole solid; a triangular pyramid has \\(4\\) faces, all triangles, but this net has a square as a fifth face.",
        "remediation": "A triangle is half of the rectangle with the same base and height: base × height ÷ 2, halving once."
      }
    ]
  },
  {
    "itemId": "w7",
    "order": 7,
    "cluster": "C2",
    "clusterName": "Angles in quadrilaterals",
    "question": "Kite PQRS has \\(PQ = PS\\) and \\(RQ = RS\\). \\(\\angle QPS = 100^{\\circ}\\) and \\(\\angle PQR = 92^{\\circ}\\). Find ∠PSR.",
    "options": [
      {
        "text": "\\(92^{\\circ}\\)",
        "correct": true,
        "feedback": "Correct. \\(PQ = PS\\) and \\(RQ = RS\\) make the angles at Q and S equal, so \\(\\angle PSR = \\angle PQR = 92^{\\circ}\\)."
      },
      {
        "text": "\\(100^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(100^{\\circ}\\). Took ∠PSR as equal to ∠QPS, the angle at P between the two equal sides. The equal pair is at Q and S, where an unequal pair of sides meet, so \\(\\angle PSR = 92^{\\circ}\\).",
        "misconceptionId": "G7-QUADANGLE:w7-B"
      },
      {
        "text": "\\(88^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(88^{\\circ}\\). Took ∠PSR as the neighbour of ∠PQR on a line, \\(180 − 92 = 88^{\\circ}\\). The equal angles of a kite are at Q and S, so \\(\\angle PSR = 92^{\\circ}\\).",
        "misconceptionId": "G7-QUADNAME:w7-C"
      },
      {
        "text": "\\(184^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(184^{\\circ}\\). Doubled the given angle, \\(92 + 92 = 184^{\\circ}\\), as if the two equal angles made one total. Each is \\(92^{\\circ}\\), so \\(\\angle PSR = 92^{\\circ}\\).",
        "misconceptionId": "G7-QUADANGLE:w7-D"
      }
    ],
    "retryHint": "Mark which sides are equal, then find the two vertices where a short side meets a long side.",
    "backward": "No Stage 7 source covers the equal angles of a kite; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-QUADANGLE:w7-B",
        "description": "Chose \\(100^{\\circ}\\)",
        "rootCause": "Quadrilateral Angle Sum Misused (Equal Angles and 360) — Took ∠PSR as equal to ∠QPS, the angle at P between the two equal sides.",
        "remediation": "The equal pair is at Q and S, where an unequal pair of sides meet, so \\(\\angle PSR = 92^{\\circ}\\)."
      },
      {
        "misconceptionId": "G7-QUADNAME:w7-C",
        "description": "Chose \\(88^{\\circ}\\)",
        "rootCause": "Quadrilateral Named From the Wrong Property (Parallel and Equal Sides) — Took ∠PSR as the neighbour of ∠PQR on a line, \\(180 − 92 = 88^{\\circ}\\).",
        "remediation": "The equal angles of a kite are at Q and S, so \\(\\angle PSR = 92^{\\circ}\\)."
      },
      {
        "misconceptionId": "G7-QUADANGLE:w7-D",
        "description": "Chose \\(184^{\\circ}\\)",
        "rootCause": "Quadrilateral Angle Sum Misused (Equal Angles and 360) — Doubled the given angle, \\(92 + 92 = 184^{\\circ}\\), as if the two equal angles made one total.",
        "remediation": "Each is \\(92^{\\circ}\\), so \\(\\angle PSR = 92^{\\circ}\\)."
      }
    ]
  },
  {
    "itemId": "w8",
    "order": 8,
    "cluster": "C5",
    "clusterName": "Circles: circumference and pi",
    "question": "A string goes once round a bangle. Its length is which measure?",
    "options": [
      {
        "text": "Its diameter",
        "correct": false,
        "feedback": "Chose Its diameter. Took the length across the bangle through the middle, but a string that goes once round measures the edge, which is the circumference.",
        "misconceptionId": "G7-AREAPERIM:w8-A"
      },
      {
        "text": "Its circumference",
        "correct": true,
        "feedback": "Correct. A string that goes once round the bangle measures its edge, the circumference."
      },
      {
        "text": "Its radius",
        "correct": false,
        "feedback": "Chose Its radius. Took the length from the middle to the edge, but a string that goes once round measures the whole edge, which is the circumference.",
        "misconceptionId": "G7-AREAPERIM:w8-C"
      },
      {
        "text": "Its centre",
        "correct": false,
        "feedback": "Chose Its centre. Named the middle point of the bangle, which has no length; the string measures the edge, which is the circumference.",
        "misconceptionId": "G7-AREAPERIM:w8-D"
      }
    ],
    "retryHint": "Picture where the string lies: across the bangle, from the middle, or along the edge?",
    "backward": "Radius, diameter and circumference of a circle, from Stage 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-AREAPERIM:w8-A",
        "description": "Chose Its diameter",
        "rootCause": "Area and Perimeter Confused — Took the length across the bangle through the middle, but a string that goes once round measures the edge, which is the circumference.",
        "remediation": "Perimeter is the distance round the edge, in cm or m. Area is the space inside, counted in squares, cm² or m²."
      },
      {
        "misconceptionId": "G7-AREAPERIM:w8-C",
        "description": "Chose Its radius",
        "rootCause": "Area and Perimeter Confused — Took the length from the middle to the edge, but a string that goes once round measures the whole edge, which is the circumference.",
        "remediation": "Perimeter is the distance round the edge, in cm or m. Area is the space inside, counted in squares, cm² or m²."
      },
      {
        "misconceptionId": "G7-AREAPERIM:w8-D",
        "description": "Chose Its centre",
        "rootCause": "Area and Perimeter Confused — Named the middle point of the bangle, which has no length; the string measures the edge, which is the circumference.",
        "remediation": "Perimeter is the distance round the edge, in cm or m. Area is the space inside, counted in squares, cm² or m²."
      }
    ]
  }
];

const diagnosticItems = [
  {
    "itemId": "d1",
    "order": 1,
    "cluster": "C1",
    "clusterName": "Quadrilaterals: types and properties",
    "question": "Every rectangle is a square. True or false, and why?",
    "options": [
      {
        "text": "False, because a rectangle has no right angles",
        "correct": false,
        "feedback": "Chose False, because a rectangle has no right angles. Reached the right verdict from a false fact; a rectangle has four right angles, and what stops it being a square is that its sides need not all be equal.",
        "misconceptionId": "G7-QUADNAME:d1-A"
      },
      {
        "text": "True, because a rectangle has four right angles",
        "correct": false,
        "feedback": "Chose True, because a rectangle has four right angles. Checked only the right angles, which a square has too, and did not check the sides; a square needs four equal sides as well, and a rectangle can have two different side lengths.",
        "misconceptionId": "G7-QUADNAME:d1-B"
      },
      {
        "text": "False, because a rectangle's sides need not all be equal",
        "correct": true,
        "feedback": "Correct. A rectangle with \\(AB = 8\\) cm and \\(BC = 5\\) cm has four right angles but unequal sides, so it is not a square; the statement is false."
      },
      {
        "text": "True, because every square is a rectangle",
        "correct": false,
        "feedback": "Chose True, because every square is a rectangle. Read the statement backwards; every square is a rectangle, but not every rectangle is a square, and a rectangle with unequal sides shows it.",
        "misconceptionId": "G7-QUADNAME:d1-D"
      }
    ],
    "backward": "No Stage 7 source covers judging a statement about quadrilaterals and giving the reason; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-QUADNAME:d1-A",
        "description": "Chose False, because a rectangle has no right angles",
        "rootCause": "Quadrilateral Named From the Wrong Property (Parallel and Equal Sides) — Reached the right verdict from a false fact; a rectangle has four right angles, and what stops it being a square is that its sides need not all be equal.",
        "remediation": "Trapezium: exactly one pair of parallel sides. Parallelogram: two pairs. Rhombus: four equal sides. Rectangle: four right angles. Square: both. Kite: two pairs of equal sides next to each other."
      },
      {
        "misconceptionId": "G7-QUADNAME:d1-B",
        "description": "Chose True, because a rectangle has four right angles",
        "rootCause": "Quadrilateral Named From the Wrong Property (Parallel and Equal Sides) — Checked only the right angles, which a square has too, and did not check the sides; a square needs four equal sides as well, and a rectangle can have two different side lengths.",
        "remediation": "Trapezium: exactly one pair of parallel sides. Parallelogram: two pairs. Rhombus: four equal sides. Rectangle: four right angles. Square: both. Kite: two pairs of equal sides next to each other."
      },
      {
        "misconceptionId": "G7-QUADNAME:d1-D",
        "description": "Chose True, because every square is a rectangle",
        "rootCause": "Quadrilateral Named From the Wrong Property (Parallel and Equal Sides) — Read the statement backwards; every square is a rectangle, but not every rectangle is a square, and a rectangle with unequal sides shows it.",
        "remediation": "Trapezium: exactly one pair of parallel sides. Parallelogram: two pairs. Rhombus: four equal sides. Rectangle: four right angles. Square: both. Kite: two pairs of equal sides next to each other."
      }
    ]
  },
  {
    "itemId": "d2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Regular polygons",
    "question": "What is the angle of rotation of this regular polygon?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 289.656 281.51\" width=\"289.656\" height=\"281.51\" role=\"img\" aria-label=\"A polygon ABCDE with five sides; a dot at the centre marked O, with a dashed line from O to A and another to B and an arc between them marked x. The figure is not drawn to scale.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A polygon ABCDE with five sides; a dot at the centre marked O, with a dashed line from O to A and another to B and an arc between them marked x. The figure is not drawn to scale.</title>\n<polygon class=\"shape\" data-names=\"ABCDE\" points=\"103.565,205.493 186.09,205.493 211.592,127.007 144.828,78.5 78.064,127.007\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<line class=\"rot-ray\" x1=\"144.828\" y1=\"148.7\" x2=\"103.565\" y2=\"205.493\" stroke=\"#bb7125\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<line class=\"rot-ray\" x1=\"144.828\" y1=\"148.7\" x2=\"186.09\" y2=\"205.493\" stroke=\"#bb7125\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<path class=\"rot-arc\" d=\"M 135.658 161.321 A 15.6 15.6 0 0 0 153.997 161.321\" fill=\"none\" stroke=\"#051230\" stroke-width=\"2.4\" stroke-dasharray=\"7 4\"/>\n<circle class=\"rot-centre\" cx=\"144.828\" cy=\"148.7\" r=\"3.5\" fill=\"#1f2937\"/>\n<text class=\"rot-label\" x=\"144.828\" y=\"176.8\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">x</text>\n<text class=\"vertex\" x=\"144.828\" y=\"135.7\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">O</text>\n<text class=\"vertex\" x=\"95.924\" y=\"216.01\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">A</text>\n<text class=\"vertex\" x=\"193.732\" y=\"216.01\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">B</text>\n<text class=\"vertex\" x=\"223.956\" y=\"122.99\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">C</text>\n<text class=\"vertex\" x=\"144.828\" y=\"65.5\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">D</text>\n<text class=\"vertex\" x=\"65.7\" y=\"122.99\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">E</text>\n</svg></div>",
    "options": [
      {
        "text": "an angle of rotation of \\(36^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose an angle of rotation of \\(36^{\\circ}\\). Divided a half turn by the \\(5\\) sides \\((180 ÷ 5 = 36)\\) instead of the full turn; the full turn is \\(360^{\\circ}\\), and \\(360 ÷ 5 = 72\\).",
        "misconceptionId": "G7-ROTATE:d2-A"
      },
      {
        "text": "an angle of rotation of \\(72^{\\circ}\\)",
        "correct": true,
        "feedback": "Correct. The polygon has \\(5\\) sides, so its order is \\(5\\), and the angle of rotation is \\(360 ÷ 5 = 72^{\\circ}\\)."
      },
      {
        "text": "an angle of rotation of \\(5^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose an angle of rotation of \\(5^{\\circ}\\). Gave the order itself \\((5)\\) as the size of the turn; the order counts positions, and the turn between them is \\(360 ÷ 5 = 72^{\\circ}\\).",
        "misconceptionId": "G7-ORDERROT:d2-C"
      },
      {
        "text": "an angle of rotation of \\(360^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose an angle of rotation of \\(360^{\\circ}\\). Gave the full turn without sharing it among the \\(5\\) positions; each step is \\(360 ÷ 5 = 72^{\\circ}\\).",
        "misconceptionId": "G7-ROTATE:d2-D"
      }
    ],
    "backward": "No Stage 7 source covers the angle of rotation as \\(360\\) ÷ order; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-ROTATE:d2-A",
        "description": "Chose an angle of rotation of \\(36^{\\circ}\\)",
        "rootCause": "Rotation Turned the Wrong Way or About the Wrong Centre — Divided a half turn by the \\(5\\) sides \\((180 ÷ 5 = 36)\\) instead of the full turn; the full turn is \\(360^{\\circ}\\), and \\(360 ÷ 5 = 72\\).",
        "remediation": "Clockwise follows a clock's hands. About the origin, a quarter turn clockwise sends (x, y) to (y, −x), anticlockwise to (−y, x), and a half turn to (−x, −y). About a vertex, turn the steps from that vertex."
      },
      {
        "misconceptionId": "G7-ORDERROT:d2-C",
        "description": "Chose an angle of rotation of \\(5^{\\circ}\\)",
        "rootCause": "Order of Rotational Symmetry Miscounted (Fits in a Full Turn) — Gave the order itself \\((5)\\) as the size of the turn; the order counts positions, and the turn between them is \\(360 ÷ 5 = 72^{\\circ}\\).",
        "remediation": "The order counts how many times a shape fits onto itself in one full turn, including the full turn itself: order = 360° ÷ the smallest turn that fits. A shape that fits only after a full turn has order 1."
      },
      {
        "misconceptionId": "G7-ROTATE:d2-D",
        "description": "Chose an angle of rotation of \\(360^{\\circ}\\)",
        "rootCause": "Rotation Turned the Wrong Way or About the Wrong Centre — Gave the full turn without sharing it among the \\(5\\) positions; each step is \\(360 ÷ 5 = 72^{\\circ}\\).",
        "remediation": "Clockwise follows a clock's hands. About the origin, a quarter turn clockwise sends (x, y) to (y, −x), anticlockwise to (−y, x), and a half turn to (−x, −y). About a vertex, turn the steps from that vertex."
      }
    ]
  },
  {
    "itemId": "d3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Angles in quadrilaterals",
    "question": "In quadrilateral ABCD, \\(\\angle DAB = 48^{\\circ}\\) and the other three angles are equal. Find ∠ABC.",
    "options": [
      {
        "text": "\\(90^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(90^{\\circ}\\). Shared \\(360\\) equally among four angles, \\(360 ÷ 4 = 90^{\\circ}\\), and ignored the \\(48^{\\circ}\\). The other three angles share what is left: \\((360 − 48) ÷ 3 = 104^{\\circ}\\).",
        "misconceptionId": "G7-INCOMPLETE:d3-A"
      },
      {
        "text": "\\(156^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(156^{\\circ}\\). Subtracted \\(48\\) from \\(360\\) and shared \\(312\\) between two angles, \\(312 ÷ 2 = 156^{\\circ}\\). Three angles are equal, so \\(312 ÷ 3 = 104^{\\circ}\\).",
        "misconceptionId": "G7-ORDER:d3-B"
      },
      {
        "text": "\\(132^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(132^{\\circ}\\). Took the angles to add to \\(180^{\\circ}\\), so \\(180 − 48 = 132^{\\circ}\\). The four angles of a quadrilateral add to \\(360^{\\circ}\\), so \\((360 − 48) ÷ 3 = 104^{\\circ}\\).",
        "misconceptionId": "G7-QUADNAME:d3-C"
      },
      {
        "text": "\\(104^{\\circ}\\)",
        "correct": true,
        "feedback": "Correct. The angles add to \\(360^{\\circ}\\), so the three equal angles share \\(360 − 48 = 312^{\\circ}\\), and each is \\(312 ÷ 3 = 104^{\\circ}\\)."
      }
    ],
    "backward": "The angles of a quadrilateral add to \\(360^{\\circ}\\), from Stage 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-INCOMPLETE:d3-A",
        "description": "Chose \\(90^{\\circ}\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Shared \\(360\\) equally among four angles, \\(360 ÷ 4 = 90^{\\circ}\\), and ignored the \\(48^{\\circ}\\).",
        "remediation": "The other three angles share what is left: \\((360 − 48) ÷ 3 = 104^{\\circ}\\)."
      },
      {
        "misconceptionId": "G7-ORDER:d3-B",
        "description": "Chose \\(156^{\\circ}\\)",
        "rootCause": "Numbers Compared or Ordered Incorrectly — Subtracted \\(48\\) from \\(360\\) and shared \\(312\\) between two angles, \\(312 ÷ 2 = 156^{\\circ}\\).",
        "remediation": "Three angles are equal, so \\(312 ÷ 3 = 104^{\\circ}\\)."
      },
      {
        "misconceptionId": "G7-QUADNAME:d3-C",
        "description": "Chose \\(132^{\\circ}\\)",
        "rootCause": "Quadrilateral Named From the Wrong Property (Parallel and Equal Sides) — Took the angles to add to \\(180^{\\circ}\\), so \\(180 − 48 = 132^{\\circ}\\).",
        "remediation": "The four angles of a quadrilateral add to \\(360^{\\circ}\\), so \\((360 − 48) ÷ 3 = 104^{\\circ}\\)."
      }
    ]
  },
  {
    "itemId": "d4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Circles: circumference and pi",
    "question": "\\({\\pi} = \\frac{22}{7}\\). Find the circumference of this circle.<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 304.867 276\" width=\"304.867\" height=\"276\" role=\"img\" aria-label=\"A circle; the centre marked O; a diameter AB labelled 14 cm.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A circle; the centre marked O; a diameter AB labelled 14 cm.</title>\n<circle class=\"circle\" cx=\"152.434\" cy=\"138\" r=\"78\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"2.5\"/>\n<line class=\"diameter\" x1=\"79.138\" y1=\"164.678\" x2=\"225.73\" y2=\"111.322\" stroke=\"#bb7125\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<circle class=\"centre\" cx=\"152.434\" cy=\"138\" r=\"3.5\" fill=\"#1f2937\"/>\n<text class=\"vertex\" x=\"65.7\" y=\"169.568\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">A</text>\n<text class=\"vertex\" x=\"239.167\" y=\"106.432\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">B</text>\n<text class=\"dim-label\" x=\"143.858\" y=\"114.438\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">14 cm</text>\n<text class=\"vertex\" x=\"156.135\" y=\"151.813\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">O</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(44\\) cm",
        "correct": true,
        "feedback": "Correct. \\(C = {\\pi} d = 22 ÷ 7 × 14 = 44\\) cm."
      },
      {
        "text": "\\(22\\) cm",
        "correct": false,
        "feedback": "Chose \\(22\\) cm. Used the radius \\(7\\) cm where the diameter belongs, \\(22 ÷ 7 × 7 = 22\\), but \\(C = {\\pi} d\\) uses the full diameter: \\(22 ÷ 7 × 14 = 44\\) cm.",
        "misconceptionId": "G7-CIRCLE:d4-B"
      },
      {
        "text": "\\(88\\) cm",
        "correct": false,
        "feedback": "Chose \\(88\\) cm. Doubled the formula to \\(2\\) \\({\\pi}\\) \\(d\\), \\(2 × 22 ÷ 7 × 14 = 88\\), but \\(2\\) \\({\\pi}\\) is for the radius; with the diameter it is \\(C = {\\pi} d = 44\\) cm.",
        "misconceptionId": "G7-CIRCLE:d4-C"
      },
      {
        "text": "\\(42\\) cm",
        "correct": false,
        "feedback": "Chose \\(42\\) cm. Took \\({\\pi}\\) as \\(3\\) and ignored the stated value, \\(3 × 14 = 42\\), but \\({\\pi} = \\frac{22}{7}\\) here: \\(22 ÷ 7 × 14 = 44\\) cm.",
        "misconceptionId": "G7-INCOMPLETE:d4-D"
      }
    ],
    "backward": "No Stage 7 source covers the circumference from the diameter with \\({\\pi}\\); new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-CIRCLE:d4-B",
        "description": "Chose \\(22\\) cm",
        "rootCause": "Circle Parts Confused (Radius, Diameter, Chord) — Used the radius \\(7\\) cm where the diameter belongs, \\(22 ÷ 7 × 7 = 22\\), but \\(C = {\\pi} d\\) uses the full diameter: \\(22 ÷ 7 × 14 = 44\\) cm.",
        "remediation": "A radius runs from the centre to the circle; a diameter goes right across through the centre and is twice the radius, the longest chord; a chord joins two points on the circle; a tangent touches it at one point."
      },
      {
        "misconceptionId": "G7-CIRCLE:d4-C",
        "description": "Chose \\(88\\) cm",
        "rootCause": "Circle Parts Confused (Radius, Diameter, Chord) — Doubled the formula to \\(2\\) \\({\\pi}\\) \\(d\\), \\(2 × 22 ÷ 7 × 14 = 88\\), but \\(2\\) \\({\\pi}\\) is for the radius; with the diameter it is \\(C = {\\pi} d = 44\\) cm.",
        "remediation": "A radius runs from the centre to the circle; a diameter goes right across through the centre and is twice the radius, the longest chord; a chord joins two points on the circle; a tangent touches it at one point."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:d4-D",
        "description": "Chose \\(42\\) cm",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Took \\({\\pi}\\) as \\(3\\) and ignored the stated value, \\(3 × 14 = 42\\), but \\({\\pi} = \\frac{22}{7}\\) here: \\(22 ÷ 7 × 14 = 44\\) cm.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "d5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Line and rotational symmetry",
    "question": "A rectangle has rotational symmetry of order \\(2\\). What is its angle of rotation?",
    "options": [
      {
        "text": "a turn of \\(90^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose a turn of \\(90^{\\circ}\\). Shared the full turn between the \\(4\\) corners \\((360 ÷ 4 = 90)\\); the order is \\(2\\), so the \\(2\\) positions share the turn: \\(360 ÷ 2 = 180\\).",
        "misconceptionId": "G7-ORDERROT:d5-A"
      },
      {
        "text": "a turn of \\(2^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose a turn of \\(2^{\\circ}\\). Gave the order itself as the angle; the angle is the full turn shared between the \\(2\\) positions, \\(360 ÷ 2 = 180\\).",
        "misconceptionId": "G7-ORDERROT:d5-B"
      },
      {
        "text": "a turn of \\(180^{\\circ}\\)",
        "correct": true,
        "feedback": "Correct. The \\(2\\) positions share one full turn of \\(360^{\\circ}\\), so each turn is \\(360 ÷ 2 = 180^{\\circ}\\)."
      },
      {
        "text": "a turn of \\(360^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose a turn of \\(360^{\\circ}\\). Gave the full turn without sharing it between the \\(2\\) positions; each turn is \\(360 ÷ 2 = 180^{\\circ}\\).",
        "misconceptionId": "G7-ROTATE:d5-D"
      }
    ],
    "backward": "No Stage 7 source covers the angle of rotation as \\(360\\) ÷ the order; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-ORDERROT:d5-A",
        "description": "Chose a turn of \\(90^{\\circ}\\)",
        "rootCause": "Order of Rotational Symmetry Miscounted (Fits in a Full Turn) — Shared the full turn between the \\(4\\) corners \\((360 ÷ 4 = 90)\\); the order is \\(2\\), so the \\(2\\) positions share the turn: \\(360 ÷ 2 = 180\\).",
        "remediation": "The order counts how many times a shape fits onto itself in one full turn, including the full turn itself: order = 360° ÷ the smallest turn that fits. A shape that fits only after a full turn has order 1."
      },
      {
        "misconceptionId": "G7-ORDERROT:d5-B",
        "description": "Chose a turn of \\(2^{\\circ}\\)",
        "rootCause": "Order of Rotational Symmetry Miscounted (Fits in a Full Turn) — Gave the order itself as the angle; the angle is the full turn shared between the \\(2\\) positions, \\(360 ÷ 2 = 180\\).",
        "remediation": "The order counts how many times a shape fits onto itself in one full turn, including the full turn itself: order = 360° ÷ the smallest turn that fits. A shape that fits only after a full turn has order 1."
      },
      {
        "misconceptionId": "G7-ROTATE:d5-D",
        "description": "Chose a turn of \\(360^{\\circ}\\)",
        "rootCause": "Rotation Turned the Wrong Way or About the Wrong Centre — Gave the full turn without sharing it between the \\(2\\) positions; each turn is \\(360 ÷ 2 = 180^{\\circ}\\).",
        "remediation": "Clockwise follows a clock's hands. About the origin, a quarter turn clockwise sends (x, y) to (y, −x), anticlockwise to (−y, x), and a half turn to (−x, −y). About a vertex, turn the steps from that vertex."
      }
    ]
  },
  {
    "itemId": "d6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "3D shapes",
    "question": "A solid has \\(12\\) vertices and \\(18\\) edges. Use \\(V − E + F = 2\\) to find its faces.",
    "options": [
      {
        "text": "\\(28\\) faces",
        "correct": false,
        "feedback": "Chose \\(28\\) faces. Added \\(12 + 18 − 2 = 28\\), treating the edges as added to the vertices; the relation subtracts the edges.",
        "misconceptionId": "G7-POLYNAME:d6-A"
      },
      {
        "text": "\\(6\\) faces",
        "correct": false,
        "feedback": "Chose \\(6\\) faces. Subtracted \\(18 − 12 = 6\\) and left the \\(2\\) out; the blank is \\(2\\) more than that, since \\(12 − 18 + (\\square) = 2\\) gives \\((\\square) = 2 + 18 − 12 = 8\\).",
        "misconceptionId": "G7-SQUARE:d6-B"
      },
      {
        "text": "\\(4\\) faces",
        "correct": false,
        "feedback": "Chose \\(4\\) faces. Took the \\(2\\) away instead of adding it, \\(18 − 12 − 2 = 4\\); the blank is \\(2\\) more than \\(18 − 12 = 6\\), which is \\(8\\).",
        "misconceptionId": "G7-OPSWAP:d6-C"
      },
      {
        "text": "\\(8\\) faces",
        "correct": true,
        "feedback": "Correct. \\(12 − 18 + (\\square) = 2\\), so \\((\\square) = 2 + 18 − 12 = 8\\)."
      }
    ],
    "backward": "No Stage 7 source covers using \\(V\\) − E + F = \\(2\\) to find the faces of a solid; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-POLYNAME:d6-A",
        "description": "Chose \\(28\\) faces",
        "rootCause": "Polygon Named by the Wrong Number of Sides — Added \\(12 + 18 − 2 = 28\\), treating the edges as added to the vertices; the relation subtracts the edges.",
        "remediation": "Tri 3, quad 4, penta 5, hexa 6, hepta 7, octa 8, nona 9, deca 10. A polygon is closed and every side is straight; regular means equal sides AND equal angles."
      },
      {
        "misconceptionId": "G7-SQUARE:d6-B",
        "description": "Chose \\(6\\) faces",
        "rootCause": "Square Number Confused — Subtracted \\(18 − 12 = 6\\) and left the \\(2\\) out; the blank is \\(2\\) more than that, since \\(12 − 18 + (\\square) = 2\\) gives \\((\\square) = 2 + 18 − 12 = 8\\).",
        "remediation": "A square number is a number times itself, like 6 × 6 = 36; the two factors must be equal."
      },
      {
        "misconceptionId": "G7-OPSWAP:d6-C",
        "description": "Chose \\(4\\) faces",
        "rootCause": "Wrong Operation Substituted — Took the \\(2\\) away instead of adding it, \\(18 − 12 − 2 = 4\\); the blank is \\(2\\) more than \\(18 − 12 = 6\\), which is \\(8\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "d7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Quadrilaterals: types and properties",
    "question": "Which statement is true?",
    "options": [
      {
        "text": "Every square has two pairs of parallel sides",
        "correct": true,
        "feedback": "Correct. A square is a rectangle and a rhombus, and so a parallelogram, which has two pairs of parallel sides; the square keeps both pairs."
      },
      {
        "text": "Every parallelogram has four right angles",
        "correct": false,
        "feedback": "Chose Every parallelogram has four right angles. Gave the parallelogram the right angles of the rectangle; a parallelogram can lean, so only the rectangle and the square are sure to have four right angles.",
        "misconceptionId": "G7-QUADNAME:d7-B"
      },
      {
        "text": "Every rectangle has four equal sides",
        "correct": false,
        "feedback": "Chose Every rectangle has four equal sides. Took the rectangle for a square; a rectangle has four right angles, but its sides can be two different lengths.",
        "misconceptionId": "G7-QUADNAME:d7-C"
      },
      {
        "text": "Every rhombus has four right angles",
        "correct": false,
        "feedback": "Chose Every rhombus has four right angles. Took the rhombus for a square; a rhombus can lean, so it has four equal sides but need not have any right angle.",
        "misconceptionId": "G7-QUADNAME:d7-D"
      }
    ],
    "backward": "No Stage 7 source covers the hierarchy of quadrilaterals; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-QUADNAME:d7-B",
        "description": "Chose Every parallelogram has four right angles",
        "rootCause": "Quadrilateral Named From the Wrong Property (Parallel and Equal Sides) — Gave the parallelogram the right angles of the rectangle; a parallelogram can lean, so only the rectangle and the square are sure to have four right angles.",
        "remediation": "Trapezium: exactly one pair of parallel sides. Parallelogram: two pairs. Rhombus: four equal sides. Rectangle: four right angles. Square: both. Kite: two pairs of equal sides next to each other."
      },
      {
        "misconceptionId": "G7-QUADNAME:d7-C",
        "description": "Chose Every rectangle has four equal sides",
        "rootCause": "Quadrilateral Named From the Wrong Property (Parallel and Equal Sides) — Took the rectangle for a square; a rectangle has four right angles, but its sides can be two different lengths.",
        "remediation": "Trapezium: exactly one pair of parallel sides. Parallelogram: two pairs. Rhombus: four equal sides. Rectangle: four right angles. Square: both. Kite: two pairs of equal sides next to each other."
      },
      {
        "misconceptionId": "G7-QUADNAME:d7-D",
        "description": "Chose Every rhombus has four right angles",
        "rootCause": "Quadrilateral Named From the Wrong Property (Parallel and Equal Sides) — Took the rhombus for a square; a rhombus can lean, so it has four equal sides but need not have any right angle.",
        "remediation": "Trapezium: exactly one pair of parallel sides. Parallelogram: two pairs. Rhombus: four equal sides. Rectangle: four right angles. Square: both. Kite: two pairs of equal sides next to each other."
      }
    ]
  },
  {
    "itemId": "d8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Regular polygons",
    "question": "Sides plus mirror lines of a regular polygon total \\(18\\). How many sides?",
    "options": [
      {
        "text": "\\(18\\) sides",
        "correct": false,
        "feedback": "Chose \\(18\\) sides. Gave the total as the number of sides; the total counts the sides and the mirror lines, so \\(18 ÷ 2 = 9\\) is the sides.",
        "misconceptionId": "G7-LINESYM:d8-A"
      },
      {
        "text": "\\(9\\) sides",
        "correct": true,
        "feedback": "Correct. A regular polygon has as many mirror lines as sides, so the two counts are equal and \\(18 ÷ 2 = 9\\) sides."
      },
      {
        "text": "\\(6\\) sides",
        "correct": false,
        "feedback": "Chose \\(6\\) sides. Shared \\(18\\) among three equal counts \\((18 ÷ 3 = 6)\\); only two counts, sides and mirror lines, are in the total, so \\(18 ÷ 2 = 9\\).",
        "misconceptionId": "G7-LINESYM:d8-C"
      },
      {
        "text": "\\(12\\) sides",
        "correct": false,
        "feedback": "Chose \\(12\\) sides. Took the mirror lines as half the sides \\((12 + 6 = 18)\\); a regular polygon has as many mirror lines as sides, so the two counts are equal and \\(18 ÷ 2 = 9\\).",
        "misconceptionId": "G7-LINESYM:d8-D"
      }
    ],
    "backward": "No Stage 7 source covers the link between the sides and the mirror lines of a regular polygon; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-LINESYM:d8-A",
        "description": "Chose \\(18\\) sides",
        "rootCause": "Lines of Symmetry Miscounted (Folds That Match) — Gave the total as the number of sides; the total counts the sides and the mirror lines, so \\(18 ÷ 2 = 9\\) is the sides.",
        "remediation": "A line of symmetry is a fold that lays one half exactly on the other. Test every fold through the centre: a regular polygon with n sides has n lines; a rectangle has 2; a parallelogram has none."
      },
      {
        "misconceptionId": "G7-LINESYM:d8-C",
        "description": "Chose \\(6\\) sides",
        "rootCause": "Lines of Symmetry Miscounted (Folds That Match) — Shared \\(18\\) among three equal counts \\((18 ÷ 3 = 6)\\); only two counts, sides and mirror lines, are in the total, so \\(18 ÷ 2 = 9\\).",
        "remediation": "A line of symmetry is a fold that lays one half exactly on the other. Test every fold through the centre: a regular polygon with n sides has n lines; a rectangle has 2; a parallelogram has none."
      },
      {
        "misconceptionId": "G7-LINESYM:d8-D",
        "description": "Chose \\(12\\) sides",
        "rootCause": "Lines of Symmetry Miscounted (Folds That Match) — Took the mirror lines as half the sides \\((12 + 6 = 18)\\); a regular polygon has as many mirror lines as sides, so the two counts are equal and \\(18 ÷ 2 = 9\\).",
        "remediation": "A line of symmetry is a fold that lays one half exactly on the other. Test every fold through the centre: a regular polygon with n sides has n lines; a rectangle has 2; a parallelogram has none."
      }
    ]
  },
  {
    "itemId": "d9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Angles in quadrilaterals",
    "question": "A quadrilateral has angles \\((2x + 12)\\)°, \\((3x − 2)\\)°, \\(110^{\\circ}\\) and \\(105^{\\circ}\\). Find the value of \\(x\\).",
    "options": [
      {
        "text": "\\(x = 27\\)",
        "correct": true,
        "feedback": "Correct. The angles add to \\(360^{\\circ}\\): \\(5x + 225 = 360\\), so \\(5x = 135\\) and \\(x = 27\\)."
      },
      {
        "text": "\\(x = 29\\)",
        "correct": false,
        "feedback": "Chose \\(x = 29\\). Dropped the constants \\(12\\) and \\(2\\) and solved \\(5x + 215 = 360\\), so \\(5x = 145\\) and \\(x = 29\\). Keeping them, \\(5x + 225 = 360\\), so \\(5x = 135\\) and \\(x = 27\\).",
        "misconceptionId": "G7-CONSTDROP:d9-B"
      },
      {
        "text": "\\(x = 31\\)",
        "correct": false,
        "feedback": "Chose \\(x = 31\\). Moved the constants across with the wrong sign: \\(5x = 360 − 215 + 10 = 155\\), so \\(x = 31\\). The constants add to \\(10\\), so \\(5x + 10 + 215 = 360\\) gives \\(5x = 135\\) and \\(x = 27\\).",
        "misconceptionId": "G7-CONSTDROP:d9-C"
      },
      {
        "text": "\\(x = 70\\)",
        "correct": false,
        "feedback": "Chose \\(x = 70\\). Used only the two expressions, \\(5x + 10 = 360\\), so \\(5x = 350\\) and \\(x = 70\\). The \\(110^{\\circ}\\) and \\(105^{\\circ}\\) angles belong in the sum: \\(5x + 225 = 360\\) and \\(x = 27\\).",
        "misconceptionId": "G7-INCOMPLETE:d9-D"
      }
    ],
    "backward": "No Stage 7 source covers an equation in \\(x\\) from the angle sum of a quadrilateral; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-CONSTDROP:d9-B",
        "description": "Chose \\(x = 29\\)",
        "rootCause": "Terms Ignored When Collecting (Constants Dropped) — Dropped the constants \\(12\\) and \\(2\\) and solved \\(5x + 215 = 360\\), so \\(5x = 145\\) and \\(x = 29\\).",
        "remediation": "Keeping them, \\(5x + 225 = 360\\), so \\(5x = 135\\) and \\(x = 27\\)."
      },
      {
        "misconceptionId": "G7-CONSTDROP:d9-C",
        "description": "Chose \\(x = 31\\)",
        "rootCause": "Terms Ignored When Collecting (Constants Dropped) — Moved the constants across with the wrong sign: \\(5x = 360 − 215 + 10 = 155\\), so \\(x = 31\\).",
        "remediation": "The constants add to \\(10\\), so \\(5x + 10 + 215 = 360\\) gives \\(5x = 135\\) and \\(x = 27\\)."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:d9-D",
        "description": "Chose \\(x = 70\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Used only the two expressions, \\(5x + 10 = 360\\), so \\(5x = 350\\) and \\(x = 70\\).",
        "remediation": "The \\(110^{\\circ}\\) and \\(105^{\\circ}\\) angles belong in the sum: \\(5x + 225 = 360\\) and \\(x = 27\\)."
      }
    ]
  },
  {
    "itemId": "d10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Circles: circumference and pi",
    "question": "\\({\\pi} = 3.14\\). Find the circumference of this circle.<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 287.352 276\" width=\"287.352\" height=\"276\" role=\"img\" aria-label=\"A circle; the centre marked O; a radius OA labelled 5 cm.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A circle; the centre marked O; a radius OA labelled 5 cm.</title>\n<circle class=\"circle\" cx=\"138\" cy=\"138\" r=\"78\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"2.5\"/>\n<line class=\"radius\" x1=\"138\" y1=\"138\" x2=\"208.692\" y2=\"105.036\" stroke=\"#bb7125\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<circle class=\"centre\" cx=\"138\" cy=\"138\" r=\"3.5\" fill=\"#1f2937\"/>\n<text class=\"vertex\" x=\"221.652\" y=\"98.992\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">A</text>\n<text class=\"dim-label\" x=\"162.889\" y=\"99.094\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">5 cm</text>\n<text class=\"vertex\" x=\"125.616\" y=\"145.15\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">O</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(15.7\\) cm",
        "correct": false,
        "feedback": "Chose \\(15.7\\) cm. Wrote \\(2\\) \\({\\pi}\\) \\(r\\) as \\({\\pi}\\) \\(r\\), \\(3.14 × 5 = 15.7\\), but the circumference is twice that: \\(2 × 3.14 × 5 = 31.4\\) cm.",
        "misconceptionId": "G7-DOUBLE:d10-A"
      },
      {
        "text": "\\(31.4\\) cm",
        "correct": true,
        "feedback": "Correct. \\(C = 2 {\\pi} r = 2 × 3.14 × 5 = 31.4\\) cm."
      },
      {
        "text": "\\(62.8\\) cm",
        "correct": false,
        "feedback": "Chose \\(62.8\\) cm. Doubled the radius to \\(10\\) cm and then still used \\(2\\) \\({\\pi}\\), \\(2 × 3.14 × 10 = 62.8\\), but with the diameter \\(10\\) cm it is \\(C = {\\pi} d = 3.14 × 10 = 31.4\\) cm.",
        "misconceptionId": "G7-CIRCLE:d10-C"
      },
      {
        "text": "\\(30\\) cm",
        "correct": false,
        "feedback": "Chose \\(30\\) cm. Took \\({\\pi}\\) as \\(3\\) and ignored the stated value, \\(2 × 3 × 5 = 30\\), but \\({\\pi} = 3.14\\) here: \\(2 × 3.14 × 5 = 31.4\\) cm.",
        "misconceptionId": "G7-INCOMPLETE:d10-D"
      }
    ],
    "backward": "No Stage 7 source covers the circumference from the radius with \\({\\pi}\\); new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-DOUBLE:d10-A",
        "description": "Chose \\(15.7\\) cm",
        "rootCause": "Number Counted Twice or Left Out — Wrote \\(2\\) \\({\\pi}\\) \\(r\\) as \\({\\pi}\\) \\(r\\), \\(3.14 × 5 = 15.7\\), but the circumference is twice that: \\(2 × 3.14 × 5 = 31.4\\) cm.",
        "remediation": "Tick each number as you use it, so every number is used exactly once."
      },
      {
        "misconceptionId": "G7-CIRCLE:d10-C",
        "description": "Chose \\(62.8\\) cm",
        "rootCause": "Circle Parts Confused (Radius, Diameter, Chord) — Doubled the radius to \\(10\\) cm and then still used \\(2\\) \\({\\pi}\\), \\(2 × 3.14 × 10 = 62.8\\), but with the diameter \\(10\\) cm it is \\(C = {\\pi} d = 3.14 × 10 = 31.4\\) cm.",
        "remediation": "A radius runs from the centre to the circle; a diameter goes right across through the centre and is twice the radius, the longest chord; a chord joins two points on the circle; a tangent touches it at one point."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:d10-D",
        "description": "Chose \\(30\\) cm",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Took \\({\\pi}\\) as \\(3\\) and ignored the stated value, \\(2 × 3 × 5 = 30\\), but \\({\\pi} = 3.14\\) here: \\(2 × 3.14 × 5 = 31.4\\) cm.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "d11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Line and rotational symmetry",
    "question": "Point P is \\(4\\) cm from a mirror line. How far is P from its image?",
    "options": [
      {
        "text": "the image is \\(4\\) cm from P",
        "correct": false,
        "feedback": "Chose the image is \\(4\\) cm from P. Gave P's own distance to the mirror line; the image is a further \\(4\\) cm beyond the line, so the gap is \\(4 + 4 = 8\\) cm.",
        "misconceptionId": "G7-LINESYM:d11-A"
      },
      {
        "text": "the image is \\(2\\) cm from P",
        "correct": false,
        "feedback": "Chose the image is \\(2\\) cm from P. Halved the distance \\((4 ÷ 2 = 2)\\) instead of doubling it; the image is as far beyond the line as P is before it, so \\(4 + 4 = 8\\) cm.",
        "misconceptionId": "G7-OPSWAP:d11-B"
      },
      {
        "text": "the image is \\(12\\) cm from P",
        "correct": false,
        "feedback": "Chose the image is \\(12\\) cm from P. Counted the \\(4\\) cm three times \\((4 + 4 + 4 = 12)\\); the distance is \\(4\\) cm to the line and \\(4\\) cm beyond it, \\(4 + 4 = 8\\) cm.",
        "misconceptionId": "G7-COUNT:d11-C"
      },
      {
        "text": "the image is \\(8\\) cm from P",
        "correct": true,
        "feedback": "Correct. The image is \\(4\\) cm behind the mirror line, the same distance as P is in front, so P and its image are \\(4 + 4 = 8\\) cm apart."
      }
    ],
    "backward": "No Stage 7 source covers the distance of a point and its image from a mirror line; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-LINESYM:d11-A",
        "description": "Chose the image is \\(4\\) cm from P",
        "rootCause": "Lines of Symmetry Miscounted (Folds That Match) — Gave P's own distance to the mirror line; the image is a further \\(4\\) cm beyond the line, so the gap is \\(4 + 4 = 8\\) cm.",
        "remediation": "A line of symmetry is a fold that lays one half exactly on the other. Test every fold through the centre: a regular polygon with n sides has n lines; a rectangle has 2; a parallelogram has none."
      },
      {
        "misconceptionId": "G7-OPSWAP:d11-B",
        "description": "Chose the image is \\(2\\) cm from P",
        "rootCause": "Wrong Operation Substituted — Halved the distance \\((4 ÷ 2 = 2)\\) instead of doubling it; the image is as far beyond the line as P is before it, so \\(4 + 4 = 8\\) cm.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G7-COUNT:d11-C",
        "description": "Chose the image is \\(12\\) cm from P",
        "rootCause": "Counting Off-By-One — Counted the \\(4\\) cm three times \\((4 + 4 + 4 = 12)\\); the distance is \\(4\\) cm to the line and \\(4\\) cm beyond it, \\(4 + 4 = 8\\) cm.",
        "remediation": "Count with a small case first and decide whether the end points are included."
      }
    ]
  },
  {
    "itemId": "d12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "3D shapes",
    "question": "Does this net fold into a cube, and why?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 280 184\" width=\"280\" height=\"184\" role=\"img\" aria-label=\"A flat net made of 6 squares joined edge to edge. Row by row from the top: row 1 has 5 squares in columns 1 to 5; row 2 has 1 square in column 1. The faces are labelled with the numbers 1, 2, 3, 4, 5 and 6, from the top row down, left to right.\" font-family=\"Helvetica, Arial, sans-serif\" data-folds=\"false\">\n<title>A flat net made of 6 squares joined edge to edge. Row by row from the top: row 1 has 5 squares in columns 1 to 5; row 2 has 1 square in column 1. The faces are labelled with the numbers 1, 2, 3, 4, 5 and 6, from the top row down, left to right.</title>\n<polygon class=\"face\" points=\"60,60 92,60 92,92 60,92\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<polygon class=\"face\" points=\"92,60 124,60 124,92 92,92\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<polygon class=\"face\" points=\"124,60 156,60 156,92 124,92\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<polygon class=\"face\" points=\"156,60 188,60 188,92 156,92\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<polygon class=\"face\" points=\"188,60 220,60 220,92 188,92\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<polygon class=\"face\" points=\"60,92 92,92 92,124 60,124\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<text class=\"face-label\" x=\"76\" y=\"76\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\">1</text>\n<text class=\"face-label\" x=\"108\" y=\"76\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\">2</text>\n<text class=\"face-label\" x=\"140\" y=\"76\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\">3</text>\n<text class=\"face-label\" x=\"172\" y=\"76\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\">4</text>\n<text class=\"face-label\" x=\"204\" y=\"76\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\">5</text>\n<text class=\"face-label\" x=\"76\" y=\"108\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\">6</text>\n</svg></div>",
    "options": [
      {
        "text": "Yes: six squares joined edge to edge always fold into a cube",
        "correct": false,
        "feedback": "Chose Yes: six squares joined edge to edge always fold into a cube. Counted six squares and stopped; six squares joined edge to edge do not always fold, and in this net face \\(1\\) and face \\(5\\) land on the same face.",
        "misconceptionId": "G7-LINESYM:d12-A"
      },
      {
        "text": "Yes: a row of five squares wraps all the way round the cube",
        "correct": false,
        "feedback": "Chose Yes: a row of five squares wraps all the way round the cube. Wrapped the long row all the way round the cube; four squares in a row already go once round, so the fifth lands on the first.",
        "misconceptionId": "G7-VIEWNET:d12-B"
      },
      {
        "text": "No: faces \\(1\\) and \\(5\\) fold onto the same face",
        "correct": true,
        "feedback": "Correct. Faces \\(1\\), \\(2\\), \\(3\\) and \\(4\\) wrap round as the four sides, so face \\(5\\) lands on face \\(1\\) and one end of the cube has no face."
      },
      {
        "text": "No: only a cross-shaped net can fold into a cube",
        "correct": false,
        "feedback": "Chose No: only a cross-shaped net can fold into a cube. Took the cross as the only net that folds; many six-square nets fold into a cube, and this one fails for a different reason, face \\(1\\) and face \\(5\\) landing together.",
        "misconceptionId": "G7-LINESYM:d12-D"
      }
    ],
    "backward": "No Stage 7 source covers deciding whether a net folds into a cube; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-LINESYM:d12-A",
        "description": "Chose Yes: six squares joined edge to edge always fold into a cube",
        "rootCause": "Lines of Symmetry Miscounted (Folds That Match) — Counted six squares and stopped; six squares joined edge to edge do not always fold, and in this net face \\(1\\) and face \\(5\\) land on the same face.",
        "remediation": "A line of symmetry is a fold that lays one half exactly on the other. Test every fold through the centre: a regular polygon with n sides has n lines; a rectangle has 2; a parallelogram has none."
      },
      {
        "misconceptionId": "G7-VIEWNET:d12-B",
        "description": "Chose Yes: a row of five squares wraps all the way round the cube",
        "rootCause": "View or Net Misread (3D Shapes) — Wrapped the long row all the way round the cube; four squares in a row already go once round, so the fifth lands on the first.",
        "remediation": "A top view looks straight down and shows only what faces up; a front view shows length and height. A cube's net has exactly 6 squares that fold onto 6 different faces."
      },
      {
        "misconceptionId": "G7-LINESYM:d12-D",
        "description": "Chose No: only a cross-shaped net can fold into a cube",
        "rootCause": "Lines of Symmetry Miscounted (Folds That Match) — Took the cross as the only net that folds; many six-square nets fold into a cube, and this one fails for a different reason, face \\(1\\) and face \\(5\\) landing together.",
        "remediation": "A line of symmetry is a fold that lays one half exactly on the other. Test every fold through the centre: a regular polygon with n sides has n lines; a rectangle has 2; a parallelogram has none."
      }
    ]
  },
  {
    "itemId": "d13",
    "order": 13,
    "cluster": "C1",
    "clusterName": "Quadrilaterals: types and properties",
    "question": "Exactly one pair of parallel sides, equal diagonals, equal base angles. Which shape?",
    "options": [
      {
        "text": "kite",
        "correct": false,
        "feedback": "Chose kite. Matched the equal angles to a kite and did not test the parallel sides; a kite has no pair of parallel sides, and its diagonals are not equal.",
        "misconceptionId": "G7-QUADNAME:d13-A"
      },
      {
        "text": "rectangle",
        "correct": false,
        "feedback": "Chose rectangle. Matched the equal diagonals and equal angles to a rectangle and skipped 'exactly one pair'; a rectangle has two pairs of parallel sides.",
        "misconceptionId": "G7-QUADNAME:d13-B"
      },
      {
        "text": "parallelogram",
        "correct": false,
        "feedback": "Chose parallelogram. Matched the parallel sides and read 'one pair' as 'at least one pair'; a parallelogram has two pairs of parallel sides, and its diagonals are not equal.",
        "misconceptionId": "G7-QUADNAME:d13-C"
      },
      {
        "text": "isosceles trapezium",
        "correct": true,
        "feedback": "Correct. Exactly one pair of parallel sides makes it a trapezium, and equal diagonals with equal base angles make it the isosceles trapezium; the kite, rectangle and parallelogram each fail one property."
      }
    ],
    "backward": "No Stage 7 source covers finding the shape that fits every property in a list; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-QUADNAME:d13-A",
        "description": "Chose kite",
        "rootCause": "Quadrilateral Named From the Wrong Property (Parallel and Equal Sides) — Matched the equal angles to a kite and did not test the parallel sides; a kite has no pair of parallel sides, and its diagonals are not equal.",
        "remediation": "Trapezium: exactly one pair of parallel sides. Parallelogram: two pairs. Rhombus: four equal sides. Rectangle: four right angles. Square: both. Kite: two pairs of equal sides next to each other."
      },
      {
        "misconceptionId": "G7-QUADNAME:d13-B",
        "description": "Chose rectangle",
        "rootCause": "Quadrilateral Named From the Wrong Property (Parallel and Equal Sides) — Matched the equal diagonals and equal angles to a rectangle and skipped 'exactly one pair'; a rectangle has two pairs of parallel sides.",
        "remediation": "Trapezium: exactly one pair of parallel sides. Parallelogram: two pairs. Rhombus: four equal sides. Rectangle: four right angles. Square: both. Kite: two pairs of equal sides next to each other."
      },
      {
        "misconceptionId": "G7-QUADNAME:d13-C",
        "description": "Chose parallelogram",
        "rootCause": "Quadrilateral Named From the Wrong Property (Parallel and Equal Sides) — Matched the parallel sides and read 'one pair' as 'at least one pair'; a parallelogram has two pairs of parallel sides, and its diagonals are not equal.",
        "remediation": "Trapezium: exactly one pair of parallel sides. Parallelogram: two pairs. Rhombus: four equal sides. Rectangle: four right angles. Square: both. Kite: two pairs of equal sides next to each other."
      }
    ]
  },
  {
    "itemId": "d14",
    "order": 14,
    "cluster": "C4",
    "clusterName": "Regular polygons",
    "question": "A regular polygon turns onto itself every \\(36^{\\circ}\\). How many sides has it?",
    "options": [
      {
        "text": "\\(36\\) sides",
        "correct": false,
        "feedback": "Chose \\(36\\) sides. Gave the angle as the number of sides; the angle is shared out from a full turn, so \\(360 ÷ 36 = 10\\) positions, and the sides equal that number.",
        "misconceptionId": "G7-ROTATE:d14-A"
      },
      {
        "text": "\\(5\\) sides",
        "correct": false,
        "feedback": "Chose \\(5\\) sides. Divided a half turn by the angle \\((180 ÷ 36 = 5)\\) instead of the full turn; the full turn is \\(360^{\\circ}\\), so \\(360 ÷ 36 = 10\\).",
        "misconceptionId": "G7-ROTATE:d14-B"
      },
      {
        "text": "\\(10\\) sides",
        "correct": true,
        "feedback": "Correct. The full turn is \\(360^{\\circ}\\), so there are \\(360 ÷ 36 = 10\\) positions, which is the order; the sides equal the order, so \\(10\\) sides."
      },
      {
        "text": "\\(20\\) sides",
        "correct": false,
        "feedback": "Chose \\(20\\) sides. Found \\(360 ÷ 36 = 10\\) and then counted the corners and the sides together \\((10 + 10 = 20)\\); each side has one corner, so there are \\(10\\) sides.",
        "misconceptionId": "G7-POLYNAME:d14-D"
      }
    ],
    "backward": "No Stage 7 source covers the polygon from its angle of rotation; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-ROTATE:d14-A",
        "description": "Chose \\(36\\) sides",
        "rootCause": "Rotation Turned the Wrong Way or About the Wrong Centre — Gave the angle as the number of sides; the angle is shared out from a full turn, so \\(360 ÷ 36 = 10\\) positions, and the sides equal that number.",
        "remediation": "Clockwise follows a clock's hands. About the origin, a quarter turn clockwise sends (x, y) to (y, −x), anticlockwise to (−y, x), and a half turn to (−x, −y). About a vertex, turn the steps from that vertex."
      },
      {
        "misconceptionId": "G7-ROTATE:d14-B",
        "description": "Chose \\(5\\) sides",
        "rootCause": "Rotation Turned the Wrong Way or About the Wrong Centre — Divided a half turn by the angle \\((180 ÷ 36 = 5)\\) instead of the full turn; the full turn is \\(360^{\\circ}\\), so \\(360 ÷ 36 = 10\\).",
        "remediation": "Clockwise follows a clock's hands. About the origin, a quarter turn clockwise sends (x, y) to (y, −x), anticlockwise to (−y, x), and a half turn to (−x, −y). About a vertex, turn the steps from that vertex."
      },
      {
        "misconceptionId": "G7-POLYNAME:d14-D",
        "description": "Chose \\(20\\) sides",
        "rootCause": "Polygon Named by the Wrong Number of Sides — Found \\(360 ÷ 36 = 10\\) and then counted the corners and the sides together \\((10 + 10 = 20)\\); each side has one corner, so there are \\(10\\) sides.",
        "remediation": "Tri 3, quad 4, penta 5, hexa 6, hepta 7, octa 8, nona 9, deca 10. A polygon is closed and every side is straight; regular means equal sides AND equal angles."
      }
    ]
  },
  {
    "itemId": "d15",
    "order": 15,
    "cluster": "C2",
    "clusterName": "Angles in quadrilaterals",
    "question": "ABCD is a kite with \\(AB = AD\\). Find ∠BCD.<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 324.815 365.374\" width=\"324.815\" height=\"365.374\" role=\"img\" aria-label=\"A quadrilateral ABCD; angles marked: 65° at A; 100° at B; x at C; AB and DA each marked with one tick; BC and CD each marked with two ticks. The figure is not drawn to scale.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A quadrilateral ABCD; angles marked: 65° at A; 100° at B; x at C; AB and DA each marked with one tick; BC and CD each marked with two ticks. The figure is not drawn to scale.</title>\n<polygon class=\"quad\" data-names=\"ABCD\" points=\"162.408,78.5 78.589,210.069 162.408,286.874 246.226,210.069\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<line class=\"tick\" x1=\"124.007\" y1=\"146.52\" x2=\"116.99\" y2=\"142.049\" stroke=\"#4b3317\" stroke-width=\"2\"/>\n<line class=\"tick\" x1=\"200.808\" y1=\"146.52\" x2=\"207.825\" y2=\"142.049\" stroke=\"#4b3317\" stroke-width=\"2\"/>\n<line class=\"tick\" x1=\"121.392\" y1=\"243.648\" x2=\"115.771\" y2=\"249.782\" stroke=\"#4b3317\" stroke-width=\"2\"/>\n<line class=\"tick\" x1=\"125.226\" y1=\"247.161\" x2=\"119.605\" y2=\"253.295\" stroke=\"#4b3317\" stroke-width=\"2\"/>\n<line class=\"tick\" x1=\"199.59\" y1=\"247.161\" x2=\"205.21\" y2=\"253.295\" stroke=\"#4b3317\" stroke-width=\"2\"/>\n<line class=\"tick\" x1=\"203.423\" y1=\"243.648\" x2=\"209.044\" y2=\"249.782\" stroke=\"#4b3317\" stroke-width=\"2\"/>\n<path class=\"angle-arc\" d=\"M 147.739 101.525 A 27.3 27.3 0 0 0 177.076 101.525\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2\"/>\n<text stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" class=\"angle-label\" x=\"162.408\" y=\"120.1\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">65°</text>\n<path class=\"angle-arc\" d=\"M 98.717 228.513 A 27.3 27.3 0 0 0 93.257 187.044\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2\"/>\n<text stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" class=\"angle-label\" x=\"130.116\" y=\"203.285\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">100°</text>\n<path class=\"angle-arc\" d=\"M 182.535 268.431 A 27.3 27.3 0 0 0 142.28 268.431\" fill=\"none\" stroke=\"#051230\" stroke-width=\"2.4\" stroke-dasharray=\"7 4\"/>\n<text stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" class=\"angle-label\" x=\"162.408\" y=\"245.274\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">x</text>\n<text class=\"vertex\" x=\"162.408\" y=\"65.5\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">A</text>\n<text class=\"vertex\" x=\"65.7\" y=\"211.766\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">B</text>\n<text class=\"vertex\" x=\"162.408\" y=\"299.874\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">C</text>\n<text class=\"vertex\" x=\"259.115\" y=\"211.766\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">D</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(95^{\\circ}\\)",
        "correct": true,
        "feedback": "Correct. \\(AB = AD\\) makes \\(\\angle ADC = \\angle ABC = 100^{\\circ}\\), so \\(\\angle BCD = 360 − 65 − 100 − 100 = 95^{\\circ}\\)."
      },
      {
        "text": "\\(160^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(160^{\\circ}\\). Found \\(360 − 100 − 100 = 160^{\\circ}\\) for the angles at A and C together and stopped. Taking away ∠DAB too, \\(160 − 65 = 95^{\\circ}\\).",
        "misconceptionId": "G7-QUADANGLE:d15-B"
      },
      {
        "text": "\\(65^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(65^{\\circ}\\). Took ∠BCD as equal to ∠DAB, treating A and C as the equal pair. The equal pair is B and D, so \\(\\angle BCD = 360 − 65 − 100 − 100 = 95^{\\circ}\\).",
        "misconceptionId": "G7-QUADANGLE:d15-C"
      },
      {
        "text": "\\(100^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(100^{\\circ}\\). Took ∠BCD as equal to ∠ABC. The equal angles of this kite are at B and D, so \\(\\angle ADC = 100^{\\circ}\\) and \\(\\angle BCD = 360 − 65 − 100 − 100 = 95^{\\circ}\\).",
        "misconceptionId": "G7-QUADANGLE:d15-D"
      }
    ],
    "backward": "No Stage 7 source covers the angle facts of a kite; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-QUADANGLE:d15-B",
        "description": "Chose \\(160^{\\circ}\\)",
        "rootCause": "Quadrilateral Angle Sum Misused (Equal Angles and 360) — Found \\(360 − 100 − 100 = 160^{\\circ}\\) for the angles at A and C together and stopped.",
        "remediation": "Taking away ∠DAB too, \\(160 − 65 = 95^{\\circ}\\)."
      },
      {
        "misconceptionId": "G7-QUADANGLE:d15-C",
        "description": "Chose \\(65^{\\circ}\\)",
        "rootCause": "Quadrilateral Angle Sum Misused (Equal Angles and 360) — Took ∠BCD as equal to ∠DAB, treating A and C as the equal pair.",
        "remediation": "The equal pair is B and D, so \\(\\angle BCD = 360 − 65 − 100 − 100 = 95^{\\circ}\\)."
      },
      {
        "misconceptionId": "G7-QUADANGLE:d15-D",
        "description": "Chose \\(100^{\\circ}\\)",
        "rootCause": "Quadrilateral Angle Sum Misused (Equal Angles and 360) — Took ∠BCD as equal to ∠ABC.",
        "remediation": "The equal angles of this kite are at B and D, so \\(\\angle ADC = 100^{\\circ}\\) and \\(\\angle BCD = 360 − 65 − 100 − 100 = 95^{\\circ}\\)."
      }
    ]
  },
  {
    "itemId": "d16",
    "order": 16,
    "cluster": "C5",
    "clusterName": "Circles: circumference and pi",
    "question": "\\({\\pi} = \\frac{22}{7}\\). A circle has \\(C = 66\\) cm. Find its diameter.<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 291.268 276\" width=\"291.268\" height=\"276\" role=\"img\" aria-label=\"A circle; the centre marked O; a diameter AB labelled d. The figure is not drawn to scale.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A circle; the centre marked O; a diameter AB labelled d. The figure is not drawn to scale.</title>\n<circle class=\"circle\" cx=\"145.634\" cy=\"138\" r=\"78\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"2.5\"/>\n<line class=\"diameter\" x1=\"78.084\" y1=\"177\" x2=\"213.184\" y2=\"99\" stroke=\"#bb7125\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<circle class=\"centre\" cx=\"145.634\" cy=\"138\" r=\"3.5\" fill=\"#1f2937\"/>\n<text class=\"vertex\" x=\"65.7\" y=\"184.15\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">A</text>\n<text class=\"vertex\" x=\"225.568\" y=\"91.85\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">B</text>\n<text class=\"dim-label\" x=\"135.328\" y=\"120.148\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">d</text>\n<text class=\"vertex\" x=\"152.6\" y=\"150.1\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">O</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(d = 66\\) cm",
        "correct": false,
        "feedback": "Chose \\(d = 66\\) cm. Gave the circumference back as the diameter and skipped the division by \\({\\pi}\\); the diameter is \\(66 ÷ 22 × 7 = 21\\) cm.",
        "misconceptionId": "G7-CIRCLE:d16-A"
      },
      {
        "text": "\\(d = 21\\) cm",
        "correct": true,
        "feedback": "Correct. \\(C = {\\pi} d\\), so \\(d = 66 ÷ 22 × 7 = 21\\) cm."
      },
      {
        "text": "\\(d = 10.5\\) cm",
        "correct": false,
        "feedback": "Chose \\(d = 10.5\\) cm. Divided by \\({\\pi}\\) and then halved, \\(21 ÷ 2 = 10.5\\), which is the radius; the question asks for the diameter, \\(21\\) cm.",
        "misconceptionId": "G7-WRONGQ:d16-C"
      },
      {
        "text": "\\(d = 22\\) cm",
        "correct": false,
        "feedback": "Chose \\(d = 22\\) cm. Took \\({\\pi}\\) as \\(3\\) and ignored the stated value, \\(66 ÷ 3 = 22\\), but \\({\\pi} = \\frac{22}{7}\\) here: \\(66 ÷ 22 × 7 = 21\\) cm.",
        "misconceptionId": "G7-INCOMPLETE:d16-D"
      }
    ],
    "backward": "No Stage 7 source covers the diameter from the circumference with \\({\\pi}\\); new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-CIRCLE:d16-A",
        "description": "Chose \\(d = 66\\) cm",
        "rootCause": "Circle Parts Confused (Radius, Diameter, Chord) — Gave the circumference back as the diameter and skipped the division by \\({\\pi}\\); the diameter is \\(66 ÷ 22 × 7 = 21\\) cm.",
        "remediation": "A radius runs from the centre to the circle; a diameter goes right across through the centre and is twice the radius, the longest chord; a chord joins two points on the circle; a tangent touches it at one point."
      },
      {
        "misconceptionId": "G7-WRONGQ:d16-C",
        "description": "Chose \\(d = 10.5\\) cm",
        "rootCause": "Wrong Value Reported — Divided by \\({\\pi}\\) and then halved, \\(21 ÷ 2 = 10.5\\), which is the radius; the question asks for the diameter, \\(21\\) cm.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:d16-D",
        "description": "Chose \\(d = 22\\) cm",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Took \\({\\pi}\\) as \\(3\\) and ignored the stated value, \\(66 ÷ 3 = 22\\), but \\({\\pi} = \\frac{22}{7}\\) here: \\(66 ÷ 22 × 7 = 21\\) cm.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "d17",
    "order": 17,
    "cluster": "C3",
    "clusterName": "Line and rotational symmetry",
    "question": "Which letter has no line of symmetry but rotational symmetry of order \\(2\\)?",
    "options": [
      {
        "text": "the letter T",
        "correct": false,
        "feedback": "Chose the letter T. Took the order of rotation to be the same as the number of lines; the letter T has \\(1\\) line of symmetry and fits only in \\(1\\) position, so it fails both parts.",
        "misconceptionId": "G7-ORDERROT:d17-A"
      },
      {
        "text": "the letter H",
        "correct": false,
        "feedback": "Chose the letter H. Matched its order of \\(2\\) and overlooked its lines; the letter H has \\(2\\) lines of symmetry, but the question wants none.",
        "misconceptionId": "G7-ORDERROT:d17-B"
      },
      {
        "text": "the letter F",
        "correct": false,
        "feedback": "Chose the letter F. Matched the missing lines and took order \\(2\\); the letter F has no line of symmetry but fits onto itself in \\(1\\) position only.",
        "misconceptionId": "G7-ORDERROT:d17-C"
      },
      {
        "text": "the letter N",
        "correct": true,
        "feedback": "Correct. The letter N has no line of symmetry, and a half turn puts it onto itself, so its order is \\(2\\)."
      }
    ],
    "backward": "Reflective symmetry and the order of rotational symmetry of 2D shapes, from Stage 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-ORDERROT:d17-A",
        "description": "Chose the letter T",
        "rootCause": "Order of Rotational Symmetry Miscounted (Fits in a Full Turn) — Took the order of rotation to be the same as the number of lines; the letter T has \\(1\\) line of symmetry and fits only in \\(1\\) position, so it fails both parts.",
        "remediation": "The order counts how many times a shape fits onto itself in one full turn, including the full turn itself: order = 360° ÷ the smallest turn that fits. A shape that fits only after a full turn has order 1."
      },
      {
        "misconceptionId": "G7-ORDERROT:d17-B",
        "description": "Chose the letter H",
        "rootCause": "Order of Rotational Symmetry Miscounted (Fits in a Full Turn) — Matched its order of \\(2\\) and overlooked its lines; the letter H has \\(2\\) lines of symmetry, but the question wants none.",
        "remediation": "The order counts how many times a shape fits onto itself in one full turn, including the full turn itself: order = 360° ÷ the smallest turn that fits. A shape that fits only after a full turn has order 1."
      },
      {
        "misconceptionId": "G7-ORDERROT:d17-C",
        "description": "Chose the letter F",
        "rootCause": "Order of Rotational Symmetry Miscounted (Fits in a Full Turn) — Matched the missing lines and took order \\(2\\); the letter F has no line of symmetry but fits onto itself in \\(1\\) position only.",
        "remediation": "The order counts how many times a shape fits onto itself in one full turn, including the full turn itself: order = 360° ÷ the smallest turn that fits. A shape that fits only after a full turn has order 1."
      }
    ]
  },
  {
    "itemId": "d18",
    "order": 18,
    "cluster": "C6",
    "clusterName": "3D shapes",
    "question": "How many squares does the front view show?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 249.904 270\" width=\"249.904\" height=\"270\" role=\"img\" aria-label=\"An isometric picture of unit cubes stacked on a base grid of 2 rows by 3 columns, seen from above and from the front corner on the right, so the left-hand faces are front faces and the right-hand faces are right-hand sides. The front is the long side of the base grid, the side that is 3 cubes wide. Number of cubes in each column of the stack, the back row first and each row from left to right: back row: 2, 3, 1; front row: 1, 1, 2.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>An isometric picture of unit cubes stacked on a base grid of 2 rows by 3 columns, seen from above and from the front corner on the right, so the left-hand faces are front faces and the right-hand faces are right-hand sides. The front is the long side of the base grid, the side that is 3 cubes wide. Number of cubes in each column of the stack, the back row first and each row from left to right: back row: 2, 3, 1; front row: 1, 1, 2.</title>\n<polygon class=\"face-top\" points=\"85.981,120 111.962,135 85.981,150 60,135\" fill=\"#e9e7e3\" stroke=\"#4b3317\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/>\n<polygon class=\"face-front\" points=\"60,165 85.981,180 85.981,150 60,135\" fill=\"#c5beb5\" stroke=\"#4b3317\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/>\n<polygon class=\"face-top\" points=\"111.962,75 137.942,90 111.962,105 85.981,90\" fill=\"#e9e7e3\" stroke=\"#4b3317\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/>\n<polygon class=\"face-front\" points=\"85.981,120 111.962,135 111.962,105 85.981,90\" fill=\"#c5beb5\" stroke=\"#4b3317\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/>\n<polygon class=\"face-top\" points=\"163.923,135 189.904,150 163.923,165 137.942,150\" fill=\"#e9e7e3\" stroke=\"#4b3317\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/>\n<polygon class=\"face-side\" points=\"189.904,180 163.923,195 163.923,165 189.904,150\" fill=\"#9c8f7f\" stroke=\"#4b3317\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/>\n<polygon class=\"face-top\" points=\"111.962,135 137.942,150 111.962,165 85.981,150\" fill=\"#e9e7e3\" stroke=\"#4b3317\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/>\n<polygon class=\"face-front\" points=\"85.981,180 111.962,195 111.962,165 85.981,150\" fill=\"#c5beb5\" stroke=\"#4b3317\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/>\n<polygon class=\"face-front\" points=\"111.962,135 137.942,150 137.942,120 111.962,105\" fill=\"#c5beb5\" stroke=\"#4b3317\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/>\n<polygon class=\"face-side\" points=\"163.923,135 137.942,150 137.942,120 163.923,105\" fill=\"#9c8f7f\" stroke=\"#4b3317\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/>\n<polygon class=\"face-front\" points=\"111.962,195 137.942,210 137.942,180 111.962,165\" fill=\"#c5beb5\" stroke=\"#4b3317\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/>\n<polygon class=\"face-side\" points=\"163.923,195 137.942,210 137.942,180 163.923,165\" fill=\"#9c8f7f\" stroke=\"#4b3317\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/>\n<polygon class=\"face-top\" points=\"137.942,60 163.923,75 137.942,90 111.962,75\" fill=\"#e9e7e3\" stroke=\"#4b3317\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/>\n<polygon class=\"face-front\" points=\"111.962,105 137.942,120 137.942,90 111.962,75\" fill=\"#c5beb5\" stroke=\"#4b3317\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/>\n<polygon class=\"face-side\" points=\"163.923,105 137.942,120 137.942,90 163.923,75\" fill=\"#9c8f7f\" stroke=\"#4b3317\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/>\n<polygon class=\"face-top\" points=\"137.942,120 163.923,135 137.942,150 111.962,135\" fill=\"#e9e7e3\" stroke=\"#4b3317\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/>\n<polygon class=\"face-front\" points=\"111.962,165 137.942,180 137.942,150 111.962,135\" fill=\"#c5beb5\" stroke=\"#4b3317\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/>\n<polygon class=\"face-side\" points=\"163.923,165 137.942,180 137.942,150 163.923,135\" fill=\"#9c8f7f\" stroke=\"#4b3317\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/>\n</svg></div>",
    "options": [
      {
        "text": "\\(4\\) squares in the front view",
        "correct": false,
        "feedback": "Chose \\(4\\) squares in the front view. Counted only the front row of cubes, \\(1 + 1 + 2 = 4\\), but taller towers behind the front row rise above it and show in the front view.",
        "misconceptionId": "G7-VIEWNET:d18-A"
      },
      {
        "text": "\\(7\\) squares in the front view",
        "correct": true,
        "feedback": "Correct. The front view shows the tallest tower in each column: \\(2\\), \\(3\\) and \\(2\\) squares, \\(2 + 3 + 2 = 7\\)."
      },
      {
        "text": "\\(10\\) squares in the front view",
        "correct": false,
        "feedback": "Chose \\(10\\) squares in the front view. Counted every cube, \\(2 + 3 + 1 + 1 + 1 + 2 = 10\\), but a cube behind another is hidden and adds no square to the front view.",
        "misconceptionId": "G7-VIEWNET:d18-C"
      },
      {
        "text": "\\(5\\) squares in the front view",
        "correct": false,
        "feedback": "Chose \\(5\\) squares in the front view. Read the side view instead, \\(2 + 3 = 5\\) squares; the side view looks from the right-hand end and shows the \\(2\\) rows, not the \\(3\\) columns.",
        "misconceptionId": "G7-VIEWNET:d18-D"
      }
    ],
    "backward": "Extended here beyond Stage 8: reading an isometric sketch of a stack of cubes.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-VIEWNET:d18-A",
        "description": "Chose \\(4\\) squares in the front view",
        "rootCause": "View or Net Misread (3D Shapes) — Counted only the front row of cubes, \\(1 + 1 + 2 = 4\\), but taller towers behind the front row rise above it and show in the front view.",
        "remediation": "A top view looks straight down and shows only what faces up; a front view shows length and height. A cube's net has exactly 6 squares that fold onto 6 different faces."
      },
      {
        "misconceptionId": "G7-VIEWNET:d18-C",
        "description": "Chose \\(10\\) squares in the front view",
        "rootCause": "View or Net Misread (3D Shapes) — Counted every cube, \\(2 + 3 + 1 + 1 + 1 + 2 = 10\\), but a cube behind another is hidden and adds no square to the front view.",
        "remediation": "A top view looks straight down and shows only what faces up; a front view shows length and height. A cube's net has exactly 6 squares that fold onto 6 different faces."
      },
      {
        "misconceptionId": "G7-VIEWNET:d18-D",
        "description": "Chose \\(5\\) squares in the front view",
        "rootCause": "View or Net Misread (3D Shapes) — Read the side view instead, \\(2 + 3 = 5\\) squares; the side view looks from the right-hand end and shows the \\(2\\) rows, not the \\(3\\) columns.",
        "remediation": "A top view looks straight down and shows only what faces up; a front view shows length and height. A cube's net has exactly 6 squares that fold onto 6 different faces."
      }
    ]
  },
  {
    "itemId": "d19",
    "order": 19,
    "cluster": "C1",
    "clusterName": "Quadrilaterals: types and properties",
    "question": "Which statement is true of the diagonals of every rectangle?",
    "options": [
      {
        "text": "They are equal and bisect each other",
        "correct": true,
        "feedback": "Correct. A rectangle is a parallelogram, so its diagonals bisect each other, and its four right angles make them equal; they cross at right angles only if the rectangle is a square."
      },
      {
        "text": "They are equal and cross at right angles",
        "correct": false,
        "feedback": "Chose They are equal and cross at right angles. Took the rectangle for a square, whose diagonals are equal and perpendicular; a rectangle with unequal sides has equal diagonals that do not cross at right angles.",
        "misconceptionId": "G7-QUADNAME:d19-B"
      },
      {
        "text": "They cross at right angles and bisect each other",
        "correct": false,
        "feedback": "Chose They cross at right angles and bisect each other. Gave the rectangle the diagonals of a rhombus; a rectangle's diagonals bisect each other but cross at right angles only when it is a square.",
        "misconceptionId": "G7-QUADNAME:d19-C"
      },
      {
        "text": "They bisect each other but are unequal",
        "correct": false,
        "feedback": "Chose They bisect each other but are unequal. Gave the rectangle the diagonals of a leaning parallelogram; the four right angles of a rectangle make its diagonals equal.",
        "misconceptionId": "G7-QUADNAME:d19-D"
      }
    ],
    "backward": "No Stage 7 source covers the diagonals of a rectangle; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-QUADNAME:d19-B",
        "description": "Chose They are equal and cross at right angles",
        "rootCause": "Quadrilateral Named From the Wrong Property (Parallel and Equal Sides) — Took the rectangle for a square, whose diagonals are equal and perpendicular; a rectangle with unequal sides has equal diagonals that do not cross at right angles.",
        "remediation": "Trapezium: exactly one pair of parallel sides. Parallelogram: two pairs. Rhombus: four equal sides. Rectangle: four right angles. Square: both. Kite: two pairs of equal sides next to each other."
      },
      {
        "misconceptionId": "G7-QUADNAME:d19-C",
        "description": "Chose They cross at right angles and bisect each other",
        "rootCause": "Quadrilateral Named From the Wrong Property (Parallel and Equal Sides) — Gave the rectangle the diagonals of a rhombus; a rectangle's diagonals bisect each other but cross at right angles only when it is a square.",
        "remediation": "Trapezium: exactly one pair of parallel sides. Parallelogram: two pairs. Rhombus: four equal sides. Rectangle: four right angles. Square: both. Kite: two pairs of equal sides next to each other."
      },
      {
        "misconceptionId": "G7-QUADNAME:d19-D",
        "description": "Chose They bisect each other but are unequal",
        "rootCause": "Quadrilateral Named From the Wrong Property (Parallel and Equal Sides) — Gave the rectangle the diagonals of a leaning parallelogram; the four right angles of a rectangle make its diagonals equal.",
        "remediation": "Trapezium: exactly one pair of parallel sides. Parallelogram: two pairs. Rhombus: four equal sides. Rectangle: four right angles. Square: both. Kite: two pairs of equal sides next to each other."
      }
    ]
  },
  {
    "itemId": "d20",
    "order": 20,
    "cluster": "C4",
    "clusterName": "Regular polygons",
    "question": "Rectangle ABCD has \\(AB = 8\\) cm and \\(BC = 5\\) cm. Is it regular?",
    "options": [
      {
        "text": "Yes: all four angles are \\(90^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose Yes: all four angles are \\(90^{\\circ}\\). Took equal angles as enough for a regular polygon; the sides must be equal too, and \\(AB = 8\\) cm differs from \\(BC = 5\\) cm.",
        "misconceptionId": "G7-POLYNAME:d20-A"
      },
      {
        "text": "Yes: opposite sides are equal in pairs",
        "correct": false,
        "feedback": "Chose Yes: opposite sides are equal in pairs. Read equal pairs as all four sides equal; the pairs are \\(8\\) cm and \\(5\\) cm, which are different, so it is not regular.",
        "misconceptionId": "G7-POLYNAME:d20-B"
      },
      {
        "text": "No: \\(AB = 8\\) cm is not equal to \\(BC = 5\\) cm",
        "correct": true,
        "feedback": "Correct. The four angles are all \\(90^{\\circ}\\), but \\(AB = 8\\) cm is not equal to \\(BC = 5\\) cm, so the sides are not all equal and it is not regular."
      },
      {
        "text": "No: its angles are not all equal",
        "correct": false,
        "feedback": "Chose No: its angles are not all equal. Gave a wrong fact as the reason; a rectangle has four angles of \\(90^{\\circ}\\), which are equal, and it fails on its sides, \\(8\\) cm and \\(5\\) cm.",
        "misconceptionId": "G7-QUADNAME:d20-D"
      }
    ],
    "backward": "No Stage 7 source covers the test for a regular polygon; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-POLYNAME:d20-A",
        "description": "Chose Yes: all four angles are \\(90^{\\circ}\\)",
        "rootCause": "Polygon Named by the Wrong Number of Sides — Took equal angles as enough for a regular polygon; the sides must be equal too, and \\(AB = 8\\) cm differs from \\(BC = 5\\) cm.",
        "remediation": "Tri 3, quad 4, penta 5, hexa 6, hepta 7, octa 8, nona 9, deca 10. A polygon is closed and every side is straight; regular means equal sides AND equal angles."
      },
      {
        "misconceptionId": "G7-POLYNAME:d20-B",
        "description": "Chose Yes: opposite sides are equal in pairs",
        "rootCause": "Polygon Named by the Wrong Number of Sides — Read equal pairs as all four sides equal; the pairs are \\(8\\) cm and \\(5\\) cm, which are different, so it is not regular.",
        "remediation": "Tri 3, quad 4, penta 5, hexa 6, hepta 7, octa 8, nona 9, deca 10. A polygon is closed and every side is straight; regular means equal sides AND equal angles."
      },
      {
        "misconceptionId": "G7-QUADNAME:d20-D",
        "description": "Chose No: its angles are not all equal",
        "rootCause": "Quadrilateral Named From the Wrong Property (Parallel and Equal Sides) — Gave a wrong fact as the reason; a rectangle has four angles of \\(90^{\\circ}\\), which are equal, and it fails on its sides, \\(8\\) cm and \\(5\\) cm.",
        "remediation": "Trapezium: exactly one pair of parallel sides. Parallelogram: two pairs. Rhombus: four equal sides. Rectangle: four right angles. Square: both. Kite: two pairs of equal sides next to each other."
      }
    ]
  },
  {
    "itemId": "d21",
    "order": 21,
    "cluster": "C2",
    "clusterName": "Angles in quadrilaterals",
    "question": "In parallelogram ABCD, ∠DAB is \\((3x + 2)\\)° and ∠ABC is \\((2x − 12)\\)°. Find ∠DAB.",
    "options": [
      {
        "text": "\\(64^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(64^{\\circ}\\). Found \\(x = 38\\) but evaluated the other expression, \\(2 × 38 − 12 = 64^{\\circ}\\). The question asks for \\(\\angle DAB = 3 × 38 + 2 = 116^{\\circ}\\).",
        "misconceptionId": "G7-WRONGQ:d21-A"
      },
      {
        "text": "\\(110^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(110^{\\circ}\\). Dropped the constants \\(2\\) and \\(12\\) and solved \\(5x = 180\\), so \\(x = 36\\) and \\(3 × 36 + 2 = 110^{\\circ}\\). Keeping them, \\(5x − 10 = 180\\), \\(x = 38\\) and \\(\\angle DAB = 116^{\\circ}\\).",
        "misconceptionId": "G7-CONSTDROP:d21-B"
      },
      {
        "text": "\\(38^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(38^{\\circ}\\). Found \\(x = 38\\) and gave it as the angle. \\(x\\) is only the letter; \\(\\angle DAB = 3 × 38 + 2 = 116^{\\circ}\\).",
        "misconceptionId": "G7-XNOTANGLE:d21-C"
      },
      {
        "text": "\\(116^{\\circ}\\)",
        "correct": true,
        "feedback": "Correct. Adjacent angles of a parallelogram add to \\(180^{\\circ}\\): \\(5x − 10 = 180\\), so \\(5x = 190\\), \\(x = 38\\) and \\(\\angle DAB = 3 × 38 + 2 = 116^{\\circ}\\)."
      }
    ],
    "backward": "No Stage 7 source covers an equation in \\(x\\) from adjacent parallelogram angles; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-WRONGQ:d21-A",
        "description": "Chose \\(64^{\\circ}\\)",
        "rootCause": "Wrong Value Reported — Found \\(x = 38\\) but evaluated the other expression, \\(2 × 38 − 12 = 64^{\\circ}\\).",
        "remediation": "The question asks for \\(\\angle DAB = 3 × 38 + 2 = 116^{\\circ}\\)."
      },
      {
        "misconceptionId": "G7-CONSTDROP:d21-B",
        "description": "Chose \\(110^{\\circ}\\)",
        "rootCause": "Terms Ignored When Collecting (Constants Dropped) — Dropped the constants \\(2\\) and \\(12\\) and solved \\(5x = 180\\), so \\(x = 36\\) and \\(3 × 36 + 2 = 110^{\\circ}\\).",
        "remediation": "Keeping them, \\(5x − 10 = 180\\), \\(x = 38\\) and \\(\\angle DAB = 116^{\\circ}\\)."
      },
      {
        "misconceptionId": "G7-XNOTANGLE:d21-C",
        "description": "Chose \\(38^{\\circ}\\)",
        "rootCause": "Wrong Value Reported (Solved for x Only) — Found \\(x = 38\\) and gave it as the angle.",
        "remediation": "\\(x\\) is only the letter; \\(\\angle DAB = 3 × 38 + 2 = 116^{\\circ}\\)."
      }
    ]
  },
  {
    "itemId": "d22",
    "order": 22,
    "cluster": "C5",
    "clusterName": "Circles: circumference and pi",
    "question": "Each pair shows diameter, circumference in cm. Circumference divided by diameter is near what? Table: (\\(7\\), \\(22\\)), (\\(14\\), \\(44\\)), (\\(21\\), \\(66\\))",
    "options": [
      {
        "text": "About \\(0.32\\) for every row",
        "correct": false,
        "feedback": "Chose About \\(0.32\\) for every row. Divided the diameter by the circumference, \\(7\\) divided by \\(22\\) is about \\(0.32\\), the wrong way round; the circumference divided by the diameter is \\(22 ÷ 7\\), about \\(3.14\\).",
        "misconceptionId": "G7-CIRCLE:d22-A"
      },
      {
        "text": "About \\(6.29\\) for every row",
        "correct": false,
        "feedback": "Chose About \\(6.29\\) for every row. Divided the circumference by half the diameter, \\(22\\) divided by \\(3.5\\) is about \\(6.29\\), but the question divides by the whole diameter: \\(22\\) divided by \\(7\\) is about \\(3.14\\).",
        "misconceptionId": "G7-CIRCLE:d22-B"
      },
      {
        "text": "About \\(3.14\\) for every row",
        "correct": true,
        "feedback": "Correct. \\(22\\) divided by \\(7\\), \\(44\\) by \\(14\\) and \\(66\\) by \\(21\\) are each about \\(3.14\\), so pi is the same every time."
      },
      {
        "text": "About \\(15\\) for every row",
        "correct": false,
        "feedback": "Chose About \\(15\\) for every row. Subtracted the diameter from the circumference on the first row, \\(22 − 7 = 15\\), instead of dividing; dividing \\(22\\) by \\(7\\) gives about \\(3.14\\).",
        "misconceptionId": "G7-OPSWAP:d22-D"
      }
    ],
    "backward": "No Stage 7 source covers pi as circumference ÷ diameter; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-CIRCLE:d22-A",
        "description": "Chose About \\(0.32\\) for every row",
        "rootCause": "Circle Parts Confused (Radius, Diameter, Chord) — Divided the diameter by the circumference, \\(7\\) divided by \\(22\\) is about \\(0.32\\), the wrong way round; the circumference divided by the diameter is \\(22 ÷ 7\\), about \\(3.14\\).",
        "remediation": "A radius runs from the centre to the circle; a diameter goes right across through the centre and is twice the radius, the longest chord; a chord joins two points on the circle; a tangent touches it at one point."
      },
      {
        "misconceptionId": "G7-CIRCLE:d22-B",
        "description": "Chose About \\(6.29\\) for every row",
        "rootCause": "Circle Parts Confused (Radius, Diameter, Chord) — Divided the circumference by half the diameter, \\(22\\) divided by \\(3.5\\) is about \\(6.29\\), but the question divides by the whole diameter: \\(22\\) divided by \\(7\\) is about \\(3.14\\).",
        "remediation": "A radius runs from the centre to the circle; a diameter goes right across through the centre and is twice the radius, the longest chord; a chord joins two points on the circle; a tangent touches it at one point."
      },
      {
        "misconceptionId": "G7-OPSWAP:d22-D",
        "description": "Chose About \\(15\\) for every row",
        "rootCause": "Wrong Operation Substituted — Subtracted the diameter from the circumference on the first row, \\(22 − 7 = 15\\), instead of dividing; dividing \\(22\\) by \\(7\\) gives about \\(3.14\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "d23",
    "order": 23,
    "cluster": "C3",
    "clusterName": "Line and rotational symmetry",
    "question": "A rangoli fits after a turn of \\(40^{\\circ}\\), and no smaller turn. Find its order.",
    "options": [
      {
        "text": "order \\(9\\)",
        "correct": true,
        "feedback": "Correct. The positions share a full turn of \\(360^{\\circ}\\), so the order is \\(360 ÷ 40 = 9\\)."
      },
      {
        "text": "order \\(10\\)",
        "correct": false,
        "feedback": "Chose order \\(10\\). Counted the positions \\(0^{\\circ}\\), \\(40^{\\circ}\\), up to \\(360^{\\circ}\\) as separate (\\(10\\) of them); \\(0^{\\circ}\\) and \\(360^{\\circ}\\) are the same position, so \\(360 ÷ 40 = 9\\).",
        "misconceptionId": "G7-COUNT:d23-B"
      },
      {
        "text": "order \\(40\\)",
        "correct": false,
        "feedback": "Chose order \\(40\\). Gave the angle itself as the order; the order is how many turns of \\(40^{\\circ}\\) make a full turn, \\(360 ÷ 40 = 9\\).",
        "misconceptionId": "G7-ORDERROT:d23-C"
      },
      {
        "text": "order \\(8\\)",
        "correct": false,
        "feedback": "Chose order \\(8\\). Took \\(360 − 40 = 320\\) and divided that by \\(40\\) \\((320 ÷ 40 = 8)\\); the whole \\(360^{\\circ}\\) is divided, \\(360 ÷ 40 = 9\\).",
        "misconceptionId": "G7-ORDERROT:d23-D"
      }
    ],
    "backward": "No Stage 7 source covers the order of rotation from the angle of rotation; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-COUNT:d23-B",
        "description": "Chose order \\(10\\)",
        "rootCause": "Counting Off-By-One — Counted the positions \\(0^{\\circ}\\), \\(40^{\\circ}\\), up to \\(360^{\\circ}\\) as separate (\\(10\\) of them); \\(0^{\\circ}\\) and \\(360^{\\circ}\\) are the same position, so \\(360 ÷ 40 = 9\\).",
        "remediation": "Count with a small case first and decide whether the end points are included."
      },
      {
        "misconceptionId": "G7-ORDERROT:d23-C",
        "description": "Chose order \\(40\\)",
        "rootCause": "Order of Rotational Symmetry Miscounted (Fits in a Full Turn) — Gave the angle itself as the order; the order is how many turns of \\(40^{\\circ}\\) make a full turn, \\(360 ÷ 40 = 9\\).",
        "remediation": "The order counts how many times a shape fits onto itself in one full turn, including the full turn itself: order = 360° ÷ the smallest turn that fits. A shape that fits only after a full turn has order 1."
      },
      {
        "misconceptionId": "G7-ORDERROT:d23-D",
        "description": "Chose order \\(8\\)",
        "rootCause": "Order of Rotational Symmetry Miscounted (Fits in a Full Turn) — Took \\(360 − 40 = 320\\) and divided that by \\(40\\) \\((320 ÷ 40 = 8)\\); the whole \\(360^{\\circ}\\) is divided, \\(360 ÷ 40 = 9\\).",
        "remediation": "The order counts how many times a shape fits onto itself in one full turn, including the full turn itself: order = 360° ÷ the smallest turn that fits. A shape that fits only after a full turn has order 1."
      }
    ]
  },
  {
    "itemId": "d24",
    "order": 24,
    "cluster": "C6",
    "clusterName": "3D shapes",
    "question": "These views show one stack. How many cubes has it?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 453.98 228\" width=\"453.98\" height=\"228\" role=\"img\" aria-label=\"A stack of unit cubes on a base grid of 2 rows by 3 columns is shown by its views. The front is the long side of the base grid, the side that is 3 cubes wide. The front view, looking at the stack from the front, is a grid 3 squares wide and 2 high; from the left, the columns have 2, 1 and 1 shaded squares, each starting at the bottom. The side view, looking from the right-hand side so that the front is on the left, is a grid 2 squares wide and 2 high; from the left, the columns have 2 and 1 shaded squares, each starting at the bottom. The top view, looking down from above with the front at the bottom of the picture, is a grid of 2 rows by 3 columns; shaded squares by row, counting squares from the left: back row: squares 2 and 3; front row: squares 1, 2 and 3.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A stack of unit cubes on a base grid of 2 rows by 3 columns is shown by its views. The front is the long side of the base grid, the side that is 3 cubes wide. The front view, looking at the stack from the front, is a grid 3 squares wide and 2 high; from the left, the columns have 2, 1 and 1 shaded squares, each starting at the bottom. The side view, looking from the right-hand side so that the front is on the left, is a grid 2 squares wide and 2 high; from the left, the columns have 2 and 1 shaded squares, each starting at the bottom. The top view, looking down from above with the front at the bottom of the picture, is a grid of 2 rows by 3 columns; shaded squares by row, counting squares from the left: back row: squares 2 and 3; front row: squares 1, 2 and 3.</title>\n<text class=\"view-title\" x=\"102\" y=\"73\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\">Front view</text>\n<rect class=\"view-cell\" data-view=\"front\" x=\"60\" y=\"86\" width=\"28\" height=\"28\" fill=\"#c0b8ae\" stroke=\"#4b3317\" stroke-width=\"2\"/>\n<rect class=\"view-cell\" data-view=\"front\" x=\"88\" y=\"86\" width=\"28\" height=\"28\" fill=\"none\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<rect class=\"view-cell\" data-view=\"front\" x=\"116\" y=\"86\" width=\"28\" height=\"28\" fill=\"none\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<rect class=\"view-cell\" data-view=\"front\" x=\"60\" y=\"114\" width=\"28\" height=\"28\" fill=\"#c0b8ae\" stroke=\"#4b3317\" stroke-width=\"2\"/>\n<rect class=\"view-cell\" data-view=\"front\" x=\"88\" y=\"114\" width=\"28\" height=\"28\" fill=\"#c0b8ae\" stroke=\"#4b3317\" stroke-width=\"2\"/>\n<rect class=\"view-cell\" data-view=\"front\" x=\"116\" y=\"114\" width=\"28\" height=\"28\" fill=\"#c0b8ae\" stroke=\"#4b3317\" stroke-width=\"2\"/>\n<text class=\"view-title\" x=\"226.99\" y=\"73\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\">Side view</text>\n<rect class=\"view-cell\" data-view=\"side\" x=\"198.99\" y=\"86\" width=\"28\" height=\"28\" fill=\"#c0b8ae\" stroke=\"#4b3317\" stroke-width=\"2\"/>\n<rect class=\"view-cell\" data-view=\"side\" x=\"226.99\" y=\"86\" width=\"28\" height=\"28\" fill=\"none\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<rect class=\"view-cell\" data-view=\"side\" x=\"198.99\" y=\"114\" width=\"28\" height=\"28\" fill=\"#c0b8ae\" stroke=\"#4b3317\" stroke-width=\"2\"/>\n<rect class=\"view-cell\" data-view=\"side\" x=\"226.99\" y=\"114\" width=\"28\" height=\"28\" fill=\"#c0b8ae\" stroke=\"#4b3317\" stroke-width=\"2\"/>\n<text class=\"view-title\" x=\"351.98\" y=\"73\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\">Top view</text>\n<rect class=\"view-cell\" data-view=\"top\" x=\"309.98\" y=\"86\" width=\"28\" height=\"28\" fill=\"none\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<rect class=\"view-cell\" data-view=\"top\" x=\"337.98\" y=\"86\" width=\"28\" height=\"28\" fill=\"#c0b8ae\" stroke=\"#4b3317\" stroke-width=\"2\"/>\n<rect class=\"view-cell\" data-view=\"top\" x=\"365.98\" y=\"86\" width=\"28\" height=\"28\" fill=\"#c0b8ae\" stroke=\"#4b3317\" stroke-width=\"2\"/>\n<rect class=\"view-cell\" data-view=\"top\" x=\"309.98\" y=\"114\" width=\"28\" height=\"28\" fill=\"#c0b8ae\" stroke=\"#4b3317\" stroke-width=\"2\"/>\n<rect class=\"view-cell\" data-view=\"top\" x=\"337.98\" y=\"114\" width=\"28\" height=\"28\" fill=\"#c0b8ae\" stroke=\"#4b3317\" stroke-width=\"2\"/>\n<rect class=\"view-cell\" data-view=\"top\" x=\"365.98\" y=\"114\" width=\"28\" height=\"28\" fill=\"#c0b8ae\" stroke=\"#4b3317\" stroke-width=\"2\"/>\n<text class=\"edge-label\" x=\"351.98\" y=\"154\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\">front</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(5\\) cubes",
        "correct": false,
        "feedback": "Chose \\(5\\) cubes. Counted the \\(5\\) shaded squares of the top view as one cube each; but the left column is a tower \\(2\\) cubes tall.",
        "misconceptionId": "G7-VIEWNET:d24-A"
      },
      {
        "text": "\\(6\\) cubes",
        "correct": true,
        "feedback": "Correct. The top view shows \\(5\\) towers; the front view gives the tallest in each column, \\(2\\), \\(1\\) and \\(1\\), so the left column is one tower of \\(2\\) and the other two columns hold two towers of \\(1\\) each: \\(2 + 2 + 2 = 6\\)."
      },
      {
        "text": "\\(7\\) cubes",
        "correct": false,
        "feedback": "Chose \\(7\\) cubes. Added the \\(4\\) squares of the front view and the \\(3\\) squares of the side view, \\(4 + 3 = 7\\), which counts some cubes twice.",
        "misconceptionId": "G7-VIEWNET:d24-C"
      },
      {
        "text": "\\(4\\) cubes",
        "correct": false,
        "feedback": "Chose \\(4\\) cubes. Counted the shaded squares of the front view, \\(2 + 1 + 1 = 4\\), but cubes behind the front ones do not show in it.",
        "misconceptionId": "G7-VIEWNET:d24-D"
      }
    ],
    "backward": "No Stage 7 source covers finding the number of cubes in a stack from its views; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-VIEWNET:d24-A",
        "description": "Chose \\(5\\) cubes",
        "rootCause": "View or Net Misread (3D Shapes) — Counted the \\(5\\) shaded squares of the top view as one cube each; but the left column is a tower \\(2\\) cubes tall.",
        "remediation": "A top view looks straight down and shows only what faces up; a front view shows length and height. A cube's net has exactly 6 squares that fold onto 6 different faces."
      },
      {
        "misconceptionId": "G7-VIEWNET:d24-C",
        "description": "Chose \\(7\\) cubes",
        "rootCause": "View or Net Misread (3D Shapes) — Added the \\(4\\) squares of the front view and the \\(3\\) squares of the side view, \\(4 + 3 = 7\\), which counts some cubes twice.",
        "remediation": "A top view looks straight down and shows only what faces up; a front view shows length and height. A cube's net has exactly 6 squares that fold onto 6 different faces."
      },
      {
        "misconceptionId": "G7-VIEWNET:d24-D",
        "description": "Chose \\(4\\) cubes",
        "rootCause": "View or Net Misread (3D Shapes) — Counted the shaded squares of the front view, \\(2 + 1 + 1 = 4\\), but cubes behind the front ones do not show in it.",
        "remediation": "A top view looks straight down and shows only what faces up; a front view shows length and height. A cube's net has exactly 6 squares that fold onto 6 different faces."
      }
    ]
  }
];

const recheckItems = [
  {
    "itemId": "r1",
    "order": 1,
    "cluster": "C1",
    "clusterName": "Quadrilaterals: types and properties",
    "question": "Which statement is true of the diagonals of every rhombus?",
    "options": [
      {
        "text": "They are unequal and do not cross at right angles",
        "correct": false,
        "feedback": "Chose They are unequal and do not cross at right angles. Gave the rhombus the diagonals of a leaning parallelogram, which have no special angle; the four equal sides of a rhombus make its diagonals cross at right angles.",
        "misconceptionId": "G7-QUADNAME:r1-A"
      },
      {
        "text": "They cross at right angles and bisect each other",
        "correct": true,
        "feedback": "Correct. A rhombus is a parallelogram, so its diagonals bisect each other, and its four equal sides make them cross at right angles."
      },
      {
        "text": "They are equal but do not bisect each other",
        "correct": false,
        "feedback": "Chose They are equal but do not bisect each other. Took the equal diagonals of an isosceles trapezium, which are not cut in half; a rhombus is a parallelogram, so its diagonals bisect each other, and they are equal only in a square.",
        "misconceptionId": "G7-QUADNAME:r1-C"
      },
      {
        "text": "They cross at right angles but only one is bisected",
        "correct": false,
        "feedback": "Chose They cross at right angles but only one is bisected. Gave the rhombus the diagonals of a kite, where one diagonal cuts the other in half only; a rhombus is a parallelogram, so each diagonal bisects the other.",
        "misconceptionId": "G7-QUADNAME:r1-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for choosing the true statement about the diagonals of a quadrilateral.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-QUADNAME:r1-A",
        "description": "Chose They are unequal and do not cross at right angles",
        "rootCause": "Quadrilateral Named From the Wrong Property (Parallel and Equal Sides) — Gave the rhombus the diagonals of a leaning parallelogram, which have no special angle; the four equal sides of a rhombus make its diagonals cross at right angles.",
        "remediation": "Trapezium: exactly one pair of parallel sides. Parallelogram: two pairs. Rhombus: four equal sides. Rectangle: four right angles. Square: both. Kite: two pairs of equal sides next to each other."
      },
      {
        "misconceptionId": "G7-QUADNAME:r1-C",
        "description": "Chose They are equal but do not bisect each other",
        "rootCause": "Quadrilateral Named From the Wrong Property (Parallel and Equal Sides) — Took the equal diagonals of an isosceles trapezium, which are not cut in half; a rhombus is a parallelogram, so its diagonals bisect each other, and they are equal only in a square.",
        "remediation": "Trapezium: exactly one pair of parallel sides. Parallelogram: two pairs. Rhombus: four equal sides. Rectangle: four right angles. Square: both. Kite: two pairs of equal sides next to each other."
      },
      {
        "misconceptionId": "G7-QUADNAME:r1-D",
        "description": "Chose They cross at right angles but only one is bisected",
        "rootCause": "Quadrilateral Named From the Wrong Property (Parallel and Equal Sides) — Gave the rhombus the diagonals of a kite, where one diagonal cuts the other in half only; a rhombus is a parallelogram, so each diagonal bisects the other.",
        "remediation": "Trapezium: exactly one pair of parallel sides. Parallelogram: two pairs. Rhombus: four equal sides. Rectangle: four right angles. Square: both. Kite: two pairs of equal sides next to each other."
      }
    ]
  },
  {
    "itemId": "r2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Regular polygons",
    "question": "Tile ABCD has four right angles, \\(AB = 9\\) cm and \\(BC = 6\\) cm. Is it regular?",
    "options": [
      {
        "text": "Yes: it has two lines of symmetry",
        "correct": false,
        "feedback": "Chose Yes: it has two lines of symmetry. Counted lines of symmetry as the test for regular; a regular four-sided shape has \\(4\\), and this tile has only \\(2\\) because \\(AB = 9\\) cm differs from \\(BC = 6\\) cm.",
        "misconceptionId": "G7-LINESYM:r2-A"
      },
      {
        "text": "Yes: its diagonals are equal",
        "correct": false,
        "feedback": "Chose Yes: its diagonals are equal. Used equal diagonals as the test, which every rectangle passes; regular needs equal sides, and \\(9\\) cm is not \\(6\\) cm.",
        "misconceptionId": "G7-POLYNAME:r2-B"
      },
      {
        "text": "No: its angles are not all equal",
        "correct": false,
        "feedback": "Chose No: its angles are not all equal. Gave a wrong fact as the reason; four right angles are equal, and it fails on its sides, \\(9\\) cm and \\(6\\) cm.",
        "misconceptionId": "G7-QUADNAME:r2-C"
      },
      {
        "text": "No: \\(AB = 9\\) cm is not equal to \\(BC = 6\\) cm",
        "correct": true,
        "feedback": "Correct. The four angles are all \\(90^{\\circ}\\), but \\(AB = 9\\) cm is not equal to \\(BC = 6\\) cm, so the sides are not all equal and it is not regular."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for equal angles without equal sides.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-LINESYM:r2-A",
        "description": "Chose Yes: it has two lines of symmetry",
        "rootCause": "Lines of Symmetry Miscounted (Folds That Match) — Counted lines of symmetry as the test for regular; a regular four-sided shape has \\(4\\), and this tile has only \\(2\\) because \\(AB = 9\\) cm differs from \\(BC = 6\\) cm.",
        "remediation": "A line of symmetry is a fold that lays one half exactly on the other. Test every fold through the centre: a regular polygon with n sides has n lines; a rectangle has 2; a parallelogram has none."
      },
      {
        "misconceptionId": "G7-POLYNAME:r2-B",
        "description": "Chose Yes: its diagonals are equal",
        "rootCause": "Polygon Named by the Wrong Number of Sides — Used equal diagonals as the test, which every rectangle passes; regular needs equal sides, and \\(9\\) cm is not \\(6\\) cm.",
        "remediation": "Tri 3, quad 4, penta 5, hexa 6, hepta 7, octa 8, nona 9, deca 10. A polygon is closed and every side is straight; regular means equal sides AND equal angles."
      },
      {
        "misconceptionId": "G7-QUADNAME:r2-C",
        "description": "Chose No: its angles are not all equal",
        "rootCause": "Quadrilateral Named From the Wrong Property (Parallel and Equal Sides) — Gave a wrong fact as the reason; four right angles are equal, and it fails on its sides, \\(9\\) cm and \\(6\\) cm.",
        "remediation": "Trapezium: exactly one pair of parallel sides. Parallelogram: two pairs. Rhombus: four equal sides. Rectangle: four right angles. Square: both. Kite: two pairs of equal sides next to each other."
      }
    ]
  },
  {
    "itemId": "r3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Angles in quadrilaterals",
    "question": "PQRS is a parallelogram where ∠SPQ is \\(4x^{\\circ}\\) and ∠PQR is \\((x + 20)\\)°. Find ∠SPQ.",
    "options": [
      {
        "text": "\\(52^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(52^{\\circ}\\). Found \\(x = 32\\) but evaluated the other expression, \\(32 + 20 = 52^{\\circ}\\). The question asks for \\(\\angle SPQ = 4 × 32 = 128^{\\circ}\\).",
        "misconceptionId": "G7-WRONGQ:r3-A"
      },
      {
        "text": "\\(160^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(160^{\\circ}\\). Moved the \\(20\\) across with the wrong sign, \\(5x = 180 + 20 = 200\\), so \\(x = 40\\) and \\(4 × 40 = 160^{\\circ}\\). Taking \\(20\\) from both sides gives \\(5x = 160\\), \\(x = 32\\) and \\(\\angle SPQ = 128^{\\circ}\\).",
        "misconceptionId": "G7-SIGN:r3-B"
      },
      {
        "text": "\\(128^{\\circ}\\)",
        "correct": true,
        "feedback": "Correct. Adjacent angles of a parallelogram add to \\(180^{\\circ}\\): \\(5x + 20 = 180\\), so \\(5x = 160\\), \\(x = 32\\) and \\(\\angle SPQ = 4 × 32 = 128^{\\circ}\\)."
      },
      {
        "text": "\\(56^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(56^{\\circ}\\). Took the adjacent angles to add to \\(90^{\\circ}\\), so \\(5x + 20 = 90\\), \\(5x = 70\\), \\(x = 14\\) and \\(4 × 14 = 56^{\\circ}\\). Adjacent angles of a parallelogram add to \\(180^{\\circ}\\), so \\(x = 32\\) and \\(\\angle SPQ = 128^{\\circ}\\).",
        "misconceptionId": "G7-QUADNAME:r3-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for an equation in \\(x\\) from adjacent parallelogram angles.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-WRONGQ:r3-A",
        "description": "Chose \\(52^{\\circ}\\)",
        "rootCause": "Wrong Value Reported — Found \\(x = 32\\) but evaluated the other expression, \\(32 + 20 = 52^{\\circ}\\).",
        "remediation": "The question asks for \\(\\angle SPQ = 4 × 32 = 128^{\\circ}\\)."
      },
      {
        "misconceptionId": "G7-SIGN:r3-B",
        "description": "Chose \\(160^{\\circ}\\)",
        "rootCause": "Sign Error (Negative Numbers) — Moved the \\(20\\) across with the wrong sign, \\(5x = 180 + 20 = 200\\), so \\(x = 40\\) and \\(4 × 40 = 160^{\\circ}\\).",
        "remediation": "Taking \\(20\\) from both sides gives \\(5x = 160\\), \\(x = 32\\) and \\(\\angle SPQ = 128^{\\circ}\\)."
      },
      {
        "misconceptionId": "G7-QUADNAME:r3-D",
        "description": "Chose \\(56^{\\circ}\\)",
        "rootCause": "Quadrilateral Named From the Wrong Property (Parallel and Equal Sides) — Took the adjacent angles to add to \\(90^{\\circ}\\), so \\(5x + 20 = 90\\), \\(5x = 70\\), \\(x = 14\\) and \\(4 × 14 = 56^{\\circ}\\).",
        "remediation": "Adjacent angles of a parallelogram add to \\(180^{\\circ}\\), so \\(x = 32\\) and \\(\\angle SPQ = 128^{\\circ}\\)."
      }
    ]
  },
  {
    "itemId": "r4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Circles: circumference and pi",
    "question": "Three tins: diameter, then circumference in cm. Circumference divided by diameter comes near what? Table: (\\(3\\), \\(9.4\\)), (\\(5\\), \\(15.7\\)), (\\(10\\), \\(31.4\\))",
    "options": [
      {
        "text": "Near \\(3.14\\) on each line",
        "correct": true,
        "feedback": "Correct. \\(9.4\\) divided by \\(3\\), \\(15.7 ÷ 5 = 3.14\\) and \\(31.4\\) divided by \\(10\\) are each near \\(3.14\\)."
      },
      {
        "text": "Near \\(78.5\\) on each line",
        "correct": false,
        "feedback": "Chose Near \\(78.5\\) on each line. Multiplied the diameter by the circumference on the middle line, \\(5 × 15.7 = 78.5\\), instead of dividing; dividing gives \\(15.7 ÷ 5 = 3.14\\).",
        "misconceptionId": "G7-OPSWAP:r4-B"
      },
      {
        "text": "Near \\(0.32\\) on each line",
        "correct": false,
        "feedback": "Chose Near \\(0.32\\) on each line. Divided the diameter by the circumference, \\(5\\) divided by \\(15.7\\) is about \\(0.32\\), the wrong way round; the circumference divided by the diameter is \\(15.7 ÷ 5 = 3.14\\).",
        "misconceptionId": "G7-CIRCLE:r4-C"
      },
      {
        "text": "Near \\(20.7\\) on each line",
        "correct": false,
        "feedback": "Chose Near \\(20.7\\) on each line. Added the diameter to the circumference on the middle line, \\(15.7 + 5 = 20.7\\), instead of dividing; dividing gives \\(15.7 ÷ 5 = 3.14\\).",
        "misconceptionId": "G7-OPSWAP:r4-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for reading pi from a table of diameters and circumferences.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-OPSWAP:r4-B",
        "description": "Chose Near \\(78.5\\) on each line",
        "rootCause": "Wrong Operation Substituted — Multiplied the diameter by the circumference on the middle line, \\(5 × 15.7 = 78.5\\), instead of dividing; dividing gives \\(15.7 ÷ 5 = 3.14\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G7-CIRCLE:r4-C",
        "description": "Chose Near \\(0.32\\) on each line",
        "rootCause": "Circle Parts Confused (Radius, Diameter, Chord) — Divided the diameter by the circumference, \\(5\\) divided by \\(15.7\\) is about \\(0.32\\), the wrong way round; the circumference divided by the diameter is \\(15.7 ÷ 5 = 3.14\\).",
        "remediation": "A radius runs from the centre to the circle; a diameter goes right across through the centre and is twice the radius, the longest chord; a chord joins two points on the circle; a tangent touches it at one point."
      },
      {
        "misconceptionId": "G7-OPSWAP:r4-D",
        "description": "Chose Near \\(20.7\\) on each line",
        "rootCause": "Wrong Operation Substituted — Added the diameter to the circumference on the middle line, \\(15.7 + 5 = 20.7\\), instead of dividing; dividing gives \\(15.7 ÷ 5 = 3.14\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "r5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Line and rotational symmetry",
    "question": "A pinwheel fits after turns of \\(36^{\\circ}\\), \\(72^{\\circ}\\), \\(108^{\\circ}\\) and so on. Find its order.",
    "options": [
      {
        "text": "order \\(36\\)",
        "correct": false,
        "feedback": "Chose order \\(36\\). Gave the first angle in the list as the order; the order is how many turns of \\(36^{\\circ}\\) make a full turn, \\(360 ÷ 36 = 10\\).",
        "misconceptionId": "G7-ORDERROT:r5-A"
      },
      {
        "text": "order \\(10\\)",
        "correct": true,
        "feedback": "Correct. The smallest turn in the list is \\(36^{\\circ}\\), and the order is the full turn shared by it: \\(360 ÷ 36 = 10\\)."
      },
      {
        "text": "order \\(3\\)",
        "correct": false,
        "feedback": "Chose order \\(3\\). Counted the three turns written in the list (\\(36^{\\circ}\\), \\(72^{\\circ}\\), \\(108^{\\circ}\\)) as the order; the list goes on up to the full turn, so the order is \\(360 ÷ 36 = 10\\).",
        "misconceptionId": "G7-ORDERROT:r5-C"
      },
      {
        "text": "order \\(5\\)",
        "correct": false,
        "feedback": "Chose order \\(5\\). Divided a half turn by the angle \\((180 ÷ 36 = 5)\\); the whole turn of \\(360^{\\circ}\\) is shared, so \\(360 ÷ 36 = 10\\).",
        "misconceptionId": "G7-ROTATE:r5-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the order of rotation from the angle of rotation.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-ORDERROT:r5-A",
        "description": "Chose order \\(36\\)",
        "rootCause": "Order of Rotational Symmetry Miscounted (Fits in a Full Turn) — Gave the first angle in the list as the order; the order is how many turns of \\(36^{\\circ}\\) make a full turn, \\(360 ÷ 36 = 10\\).",
        "remediation": "The order counts how many times a shape fits onto itself in one full turn, including the full turn itself: order = 360° ÷ the smallest turn that fits. A shape that fits only after a full turn has order 1."
      },
      {
        "misconceptionId": "G7-ORDERROT:r5-C",
        "description": "Chose order \\(3\\)",
        "rootCause": "Order of Rotational Symmetry Miscounted (Fits in a Full Turn) — Counted the three turns written in the list (\\(36^{\\circ}\\), \\(72^{\\circ}\\), \\(108^{\\circ}\\)) as the order; the list goes on up to the full turn, so the order is \\(360 ÷ 36 = 10\\).",
        "remediation": "The order counts how many times a shape fits onto itself in one full turn, including the full turn itself: order = 360° ÷ the smallest turn that fits. A shape that fits only after a full turn has order 1."
      },
      {
        "misconceptionId": "G7-ROTATE:r5-D",
        "description": "Chose order \\(5\\)",
        "rootCause": "Rotation Turned the Wrong Way or About the Wrong Centre — Divided a half turn by the angle \\((180 ÷ 36 = 5)\\); the whole turn of \\(360^{\\circ}\\) is shared, so \\(360 ÷ 36 = 10\\).",
        "remediation": "Clockwise follows a clock's hands. About the origin, a quarter turn clockwise sends (x, y) to (y, −x), anticlockwise to (−y, x), and a half turn to (−x, −y). About a vertex, turn the steps from that vertex."
      }
    ]
  },
  {
    "itemId": "r6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "3D shapes",
    "question": "Count the cubes in the stack that has these three views.<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 443.96 256\" width=\"443.96\" height=\"256\" role=\"img\" aria-label=\"A stack of unit cubes on a base grid of 3 rows by 2 columns is shown by its views. The front is the short side of the base grid, the side that is 2 cubes wide. The front view, looking at the stack from the front, is a grid 2 squares wide and 3 high; from the left, the columns have 1 and 3 shaded squares, each starting at the bottom. The side view, looking from the right-hand side so that the front is on the left, is a grid 3 squares wide and 3 high; from the left, the columns have 2, 3 and 1 shaded squares, each starting at the bottom. The top view, looking down from above with the front at the bottom of the picture, is a grid of 3 rows by 2 columns; shaded squares by row, counting squares from the left: back row: square 2; row 2 from the back: squares 1 and 2; front row: squares 1 and 2.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A stack of unit cubes on a base grid of 3 rows by 2 columns is shown by its views. The front is the short side of the base grid, the side that is 2 cubes wide. The front view, looking at the stack from the front, is a grid 2 squares wide and 3 high; from the left, the columns have 1 and 3 shaded squares, each starting at the bottom. The side view, looking from the right-hand side so that the front is on the left, is a grid 3 squares wide and 3 high; from the left, the columns have 2, 3 and 1 shaded squares, each starting at the bottom. The top view, looking down from above with the front at the bottom of the picture, is a grid of 3 rows by 2 columns; shaded squares by row, counting squares from the left: back row: square 2; row 2 from the back: squares 1 and 2; front row: squares 1 and 2.</title>\n<text class=\"view-title\" x=\"101.19\" y=\"73\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\">Front view</text>\n<rect class=\"view-cell\" data-view=\"front\" x=\"73.19\" y=\"86\" width=\"28\" height=\"28\" fill=\"none\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<rect class=\"view-cell\" data-view=\"front\" x=\"101.19\" y=\"86\" width=\"28\" height=\"28\" fill=\"#c0b8ae\" stroke=\"#4b3317\" stroke-width=\"2\"/>\n<rect class=\"view-cell\" data-view=\"front\" x=\"73.19\" y=\"114\" width=\"28\" height=\"28\" fill=\"none\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<rect class=\"view-cell\" data-view=\"front\" x=\"101.19\" y=\"114\" width=\"28\" height=\"28\" fill=\"#c0b8ae\" stroke=\"#4b3317\" stroke-width=\"2\"/>\n<rect class=\"view-cell\" data-view=\"front\" x=\"73.19\" y=\"142\" width=\"28\" height=\"28\" fill=\"#c0b8ae\" stroke=\"#4b3317\" stroke-width=\"2\"/>\n<rect class=\"view-cell\" data-view=\"front\" x=\"101.19\" y=\"142\" width=\"28\" height=\"28\" fill=\"#c0b8ae\" stroke=\"#4b3317\" stroke-width=\"2\"/>\n<text class=\"view-title\" x=\"230.38\" y=\"73\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\">Side view</text>\n<rect class=\"view-cell\" data-view=\"side\" x=\"188.38\" y=\"86\" width=\"28\" height=\"28\" fill=\"none\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<rect class=\"view-cell\" data-view=\"side\" x=\"216.38\" y=\"86\" width=\"28\" height=\"28\" fill=\"#c0b8ae\" stroke=\"#4b3317\" stroke-width=\"2\"/>\n<rect class=\"view-cell\" data-view=\"side\" x=\"244.38\" y=\"86\" width=\"28\" height=\"28\" fill=\"none\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<rect class=\"view-cell\" data-view=\"side\" x=\"188.38\" y=\"114\" width=\"28\" height=\"28\" fill=\"#c0b8ae\" stroke=\"#4b3317\" stroke-width=\"2\"/>\n<rect class=\"view-cell\" data-view=\"side\" x=\"216.38\" y=\"114\" width=\"28\" height=\"28\" fill=\"#c0b8ae\" stroke=\"#4b3317\" stroke-width=\"2\"/>\n<rect class=\"view-cell\" data-view=\"side\" x=\"244.38\" y=\"114\" width=\"28\" height=\"28\" fill=\"none\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<rect class=\"view-cell\" data-view=\"side\" x=\"188.38\" y=\"142\" width=\"28\" height=\"28\" fill=\"#c0b8ae\" stroke=\"#4b3317\" stroke-width=\"2\"/>\n<rect class=\"view-cell\" data-view=\"side\" x=\"216.38\" y=\"142\" width=\"28\" height=\"28\" fill=\"#c0b8ae\" stroke=\"#4b3317\" stroke-width=\"2\"/>\n<rect class=\"view-cell\" data-view=\"side\" x=\"244.38\" y=\"142\" width=\"28\" height=\"28\" fill=\"#c0b8ae\" stroke=\"#4b3317\" stroke-width=\"2\"/>\n<text class=\"view-title\" x=\"351.17\" y=\"73\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\">Top view</text>\n<rect class=\"view-cell\" data-view=\"top\" x=\"323.17\" y=\"86\" width=\"28\" height=\"28\" fill=\"none\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<rect class=\"view-cell\" data-view=\"top\" x=\"351.17\" y=\"86\" width=\"28\" height=\"28\" fill=\"#c0b8ae\" stroke=\"#4b3317\" stroke-width=\"2\"/>\n<rect class=\"view-cell\" data-view=\"top\" x=\"323.17\" y=\"114\" width=\"28\" height=\"28\" fill=\"#c0b8ae\" stroke=\"#4b3317\" stroke-width=\"2\"/>\n<rect class=\"view-cell\" data-view=\"top\" x=\"351.17\" y=\"114\" width=\"28\" height=\"28\" fill=\"#c0b8ae\" stroke=\"#4b3317\" stroke-width=\"2\"/>\n<rect class=\"view-cell\" data-view=\"top\" x=\"323.17\" y=\"142\" width=\"28\" height=\"28\" fill=\"#c0b8ae\" stroke=\"#4b3317\" stroke-width=\"2\"/>\n<rect class=\"view-cell\" data-view=\"top\" x=\"351.17\" y=\"142\" width=\"28\" height=\"28\" fill=\"#c0b8ae\" stroke=\"#4b3317\" stroke-width=\"2\"/>\n<text class=\"edge-label\" x=\"351.17\" y=\"182\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\">front</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(8\\) cubes",
        "correct": true,
        "feedback": "Correct. The top view shows \\(5\\) towers; the left column holds two towers of \\(1\\), and in the right column the side view puts \\(3\\) in the middle row, \\(2\\) in the front row and \\(1\\) at the back: \\(1 + 1 + 3 + 2 + 1 = 8\\)."
      },
      {
        "text": "\\(6\\) cubes",
        "correct": false,
        "feedback": "Chose \\(6\\) cubes. Added the heights shown in the side view, \\(2 + 3 + 1 = 6\\), but cubes of a shorter tower in a row are hidden behind the tallest one.",
        "misconceptionId": "G7-VIEWNET:r6-B"
      },
      {
        "text": "\\(15\\) cubes",
        "correct": false,
        "feedback": "Chose \\(15\\) cubes. Pictured every tower as tall as the tallest, \\(3\\), and multiplied by the \\(5\\) towers, \\(3 × 5 = 15\\); the towers have different heights.",
        "misconceptionId": "G7-STACK:r6-C"
      },
      {
        "text": "\\(4\\) cubes",
        "correct": false,
        "feedback": "Chose \\(4\\) cubes. Read the answer off the front view alone, \\(1 + 3 = 4\\) squares, as if each square were one cube; the cubes standing behind them are hidden from the front.",
        "misconceptionId": "G7-VIEWNET:r6-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the number of cubes in a stack from its views.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-VIEWNET:r6-B",
        "description": "Chose \\(6\\) cubes",
        "rootCause": "View or Net Misread (3D Shapes) — Added the heights shown in the side view, \\(2 + 3 + 1 = 6\\), but cubes of a shorter tower in a row are hidden behind the tallest one.",
        "remediation": "A top view looks straight down and shows only what faces up; a front view shows length and height. A cube's net has exactly 6 squares that fold onto 6 different faces."
      },
      {
        "misconceptionId": "G7-STACK:r6-C",
        "description": "Chose \\(15\\) cubes",
        "rootCause": "Stack Count From Views Misjudged (3D Solid Shapes) — Pictured every tower as tall as the tallest, \\(3\\), and multiplied by the \\(5\\) towers, \\(3 × 5 = 15\\); the towers have different heights.",
        "remediation": "Each tower shows in the top view once; its height comes from the front and side views. The fewest blocks fill only what the views force."
      },
      {
        "misconceptionId": "G7-VIEWNET:r6-D",
        "description": "Chose \\(4\\) cubes",
        "rootCause": "View or Net Misread (3D Shapes) — Read the answer off the front view alone, \\(1 + 3 = 4\\) squares, as if each square were one cube; the cubes standing behind them are hidden from the front.",
        "remediation": "A top view looks straight down and shows only what faces up; a front view shows length and height. A cube's net has exactly 6 squares that fold onto 6 different faces."
      }
    ]
  },
  {
    "itemId": "r7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Quadrilaterals: types and properties",
    "question": "Pick the true claim about special quadrilaterals.",
    "options": [
      {
        "text": "Every rectangle is a square",
        "correct": false,
        "feedback": "Chose Every rectangle is a square. Read the hierarchy backwards; every square is a rectangle, but a rectangle with unequal sides is not a square.",
        "misconceptionId": "G7-QUADNAME:r7-A"
      },
      {
        "text": "Every kite has two pairs of parallel sides",
        "correct": false,
        "feedback": "Chose Every kite has two pairs of parallel sides. Gave the kite the parallel pairs of a parallelogram; the equal sides of a kite are neighbours, and no pair of its sides need be parallel.",
        "misconceptionId": "G7-QUADNAME:r7-B"
      },
      {
        "text": "Every rectangle has perpendicular diagonals",
        "correct": false,
        "feedback": "Chose Every rectangle has perpendicular diagonals. Took the diagonals of a rectangle to cross at right angles, as in a rhombus; they do so only when the rectangle is a square.",
        "misconceptionId": "G7-QUADNAME:r7-C"
      },
      {
        "text": "Every rhombus has two pairs of parallel sides",
        "correct": true,
        "feedback": "Correct. A rhombus is a parallelogram, which has two pairs of parallel sides, and the rhombus keeps both pairs."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for a property that a special quadrilateral keeps from its parent shape.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-QUADNAME:r7-A",
        "description": "Chose Every rectangle is a square",
        "rootCause": "Quadrilateral Named From the Wrong Property (Parallel and Equal Sides) — Read the hierarchy backwards; every square is a rectangle, but a rectangle with unequal sides is not a square.",
        "remediation": "Trapezium: exactly one pair of parallel sides. Parallelogram: two pairs. Rhombus: four equal sides. Rectangle: four right angles. Square: both. Kite: two pairs of equal sides next to each other."
      },
      {
        "misconceptionId": "G7-QUADNAME:r7-B",
        "description": "Chose Every kite has two pairs of parallel sides",
        "rootCause": "Quadrilateral Named From the Wrong Property (Parallel and Equal Sides) — Gave the kite the parallel pairs of a parallelogram; the equal sides of a kite are neighbours, and no pair of its sides need be parallel.",
        "remediation": "Trapezium: exactly one pair of parallel sides. Parallelogram: two pairs. Rhombus: four equal sides. Rectangle: four right angles. Square: both. Kite: two pairs of equal sides next to each other."
      },
      {
        "misconceptionId": "G7-QUADNAME:r7-C",
        "description": "Chose Every rectangle has perpendicular diagonals",
        "rootCause": "Quadrilateral Named From the Wrong Property (Parallel and Equal Sides) — Took the diagonals of a rectangle to cross at right angles, as in a rhombus; they do so only when the rectangle is a square.",
        "remediation": "Trapezium: exactly one pair of parallel sides. Parallelogram: two pairs. Rhombus: four equal sides. Rectangle: four right angles. Square: both. Kite: two pairs of equal sides next to each other."
      }
    ]
  },
  {
    "itemId": "r8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Regular polygons",
    "question": "A regular tile's order of rotation and mirror lines total \\(24\\). How many sides?",
    "options": [
      {
        "text": "\\(24\\) sides",
        "correct": false,
        "feedback": "Chose \\(24\\) sides. Gave the total as the number of sides; the total counts the order and the mirror lines, so \\(24 ÷ 2 = 12\\) is the sides.",
        "misconceptionId": "G7-ORDERROT:r8-A"
      },
      {
        "text": "\\(15\\) sides",
        "correct": false,
        "feedback": "Chose \\(15\\) sides. Divided the full turn by the total \\((360 ÷ 24 = 15)\\) as if the total were an angle; the total is two equal counts, so \\(24 ÷ 2 = 12\\).",
        "misconceptionId": "G7-ROTATE:r8-B"
      },
      {
        "text": "\\(12\\) sides",
        "correct": true,
        "feedback": "Correct. The order, the mirror lines and the sides of a regular polygon are equal, so the total is two equal counts and \\(24 ÷ 2 = 12\\) sides."
      },
      {
        "text": "\\(6\\) sides",
        "correct": false,
        "feedback": "Chose \\(6\\) sides. Halved the total twice (\\(24 ÷ 2 = 12\\), then \\(12 ÷ 2 = 6\\)), sharing the counts again; the two counts are equal, so one of them is \\(24 ÷ 2 = 12\\).",
        "misconceptionId": "G7-TRIHALF:r8-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the link between sides and mirror lines.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-ORDERROT:r8-A",
        "description": "Chose \\(24\\) sides",
        "rootCause": "Order of Rotational Symmetry Miscounted (Fits in a Full Turn) — Gave the total as the number of sides; the total counts the order and the mirror lines, so \\(24 ÷ 2 = 12\\) is the sides.",
        "remediation": "The order counts how many times a shape fits onto itself in one full turn, including the full turn itself: order = 360° ÷ the smallest turn that fits. A shape that fits only after a full turn has order 1."
      },
      {
        "misconceptionId": "G7-ROTATE:r8-B",
        "description": "Chose \\(15\\) sides",
        "rootCause": "Rotation Turned the Wrong Way or About the Wrong Centre — Divided the full turn by the total \\((360 ÷ 24 = 15)\\) as if the total were an angle; the total is two equal counts, so \\(24 ÷ 2 = 12\\).",
        "remediation": "Clockwise follows a clock's hands. About the origin, a quarter turn clockwise sends (x, y) to (y, −x), anticlockwise to (−y, x), and a half turn to (−x, −y). About a vertex, turn the steps from that vertex."
      },
      {
        "misconceptionId": "G7-TRIHALF:r8-D",
        "description": "Chose \\(6\\) sides",
        "rootCause": "Triangle Area Not Halved, or Halved Twice — Halved the total twice (\\(24 ÷ 2 = 12\\), then \\(12 ÷ 2 = 6\\)), sharing the counts again; the two counts are equal, so one of them is \\(24 ÷ 2 = 12\\).",
        "remediation": "A triangle is half of the rectangle with the same base and height: base × height ÷ 2, halving once."
      }
    ]
  },
  {
    "itemId": "r9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Angles in quadrilaterals",
    "question": "A quadrilateral has angles \\((x + 20)\\)°, \\((2x − 5)\\)°, \\((3x + 5)\\)° and \\(4x^{\\circ}\\). Find the value of \\(x\\).",
    "options": [
      {
        "text": "\\(x = 36\\)",
        "correct": false,
        "feedback": "Chose \\(x = 36\\). Dropped the constants and solved \\(10x = 360\\), so \\(x = 36\\). The constants add to \\(20\\), so \\(10x + 20 = 360\\), \\(10x = 340\\) and \\(x = 34\\).",
        "misconceptionId": "G7-CONSTDROP:r9-A"
      },
      {
        "text": "\\(x = 25\\)",
        "correct": false,
        "feedback": "Chose \\(x = 25\\). Took the angles to add to \\(270^{\\circ}\\), so \\(10x + 20 = 270\\), \\(10x = 250\\) and \\(x = 25\\). The four angles of a quadrilateral add to \\(360^{\\circ}\\), so \\(x = 34\\).",
        "misconceptionId": "G7-QUADNAME:r9-B"
      },
      {
        "text": "\\(x = 16\\)",
        "correct": false,
        "feedback": "Chose \\(x = 16\\). Took the angles to add to \\(180^{\\circ}\\), so \\(10x + 20 = 180\\), \\(10x = 160\\) and \\(x = 16\\). The four angles of a quadrilateral add to \\(360^{\\circ}\\), so \\(x = 34\\).",
        "misconceptionId": "G7-QUADNAME:r9-C"
      },
      {
        "text": "\\(x = 34\\)",
        "correct": true,
        "feedback": "Correct. The angles add to \\(360^{\\circ}\\): \\(10x + 20 = 360\\), so \\(10x = 340\\) and \\(x = 34\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for an equation in \\(x\\) from the angle sum of a quadrilateral.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-CONSTDROP:r9-A",
        "description": "Chose \\(x = 36\\)",
        "rootCause": "Terms Ignored When Collecting (Constants Dropped) — Dropped the constants and solved \\(10x = 360\\), so \\(x = 36\\).",
        "remediation": "The constants add to \\(20\\), so \\(10x + 20 = 360\\), \\(10x = 340\\) and \\(x = 34\\)."
      },
      {
        "misconceptionId": "G7-QUADNAME:r9-B",
        "description": "Chose \\(x = 25\\)",
        "rootCause": "Quadrilateral Named From the Wrong Property (Parallel and Equal Sides) — Took the angles to add to \\(270^{\\circ}\\), so \\(10x + 20 = 270\\), \\(10x = 250\\) and \\(x = 25\\).",
        "remediation": "The four angles of a quadrilateral add to \\(360^{\\circ}\\), so \\(x = 34\\)."
      },
      {
        "misconceptionId": "G7-QUADNAME:r9-C",
        "description": "Chose \\(x = 16\\)",
        "rootCause": "Quadrilateral Named From the Wrong Property (Parallel and Equal Sides) — Took the angles to add to \\(180^{\\circ}\\), so \\(10x + 20 = 180\\), \\(10x = 160\\) and \\(x = 16\\).",
        "remediation": "The four angles of a quadrilateral add to \\(360^{\\circ}\\), so \\(x = 34\\)."
      }
    ]
  },
  {
    "itemId": "r10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Circles: circumference and pi",
    "question": "\\({\\pi} = 3.14\\). Find the circumference of this bangle.<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 276 283.434\" width=\"276\" height=\"283.434\" role=\"img\" aria-label=\"A circle; the centre marked O; a radius OA labelled 3 cm.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A circle; the centre marked O; a radius OA labelled 3 cm.</title>\n<circle class=\"circle\" cx=\"138\" cy=\"145.434\" r=\"78\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"2.5\"/>\n<line class=\"radius\" x1=\"138\" y1=\"145.434\" x2=\"177\" y2=\"77.884\" stroke=\"#bb7125\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<circle class=\"centre\" cx=\"138\" cy=\"145.434\" r=\"3.5\" fill=\"#1f2937\"/>\n<text class=\"vertex\" x=\"184.15\" y=\"65.5\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">A</text>\n<text class=\"dim-label\" x=\"131.868\" y=\"96.86\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">3 cm</text>\n<text class=\"vertex\" x=\"131\" y=\"157.5\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">O</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(18\\) cm",
        "correct": false,
        "feedback": "Chose \\(18\\) cm. Took \\({\\pi}\\) as \\(3\\) and ignored the stated value, \\(2 × 3 × 3 = 18\\), but \\({\\pi} = 3.14\\) here: \\(2 × 3.14 × 3 = 18.84\\) cm.",
        "misconceptionId": "G7-INCOMPLETE:r10-A"
      },
      {
        "text": "\\(6.28\\) cm",
        "correct": false,
        "feedback": "Chose \\(6.28\\) cm. Multiplied \\(2 × 3.14 = 6.28\\) and stopped, leaving out the radius; the circumference is \\(6.28 × 3 = 18.84\\) cm.",
        "misconceptionId": "G7-CIRCLE:r10-B"
      },
      {
        "text": "\\(18.84\\) cm",
        "correct": true,
        "feedback": "Correct. \\(C = 2 {\\pi} r = 2 × 3.14 × 3 = 18.84\\) cm."
      },
      {
        "text": "\\(15.7\\) cm",
        "correct": false,
        "feedback": "Chose \\(15.7\\) cm. Added the \\(2\\) to the radius, \\(2 + 3 = 5\\), and then multiplied by \\({\\pi}\\), \\(3.14 × 5 = 15.7\\), but \\(2\\) multiplies the radius: \\(2 × 3.14 × 3 = 18.84\\) cm.",
        "misconceptionId": "G7-CIRCLE:r10-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the circumference from a radius.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-INCOMPLETE:r10-A",
        "description": "Chose \\(18\\) cm",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Took \\({\\pi}\\) as \\(3\\) and ignored the stated value, \\(2 × 3 × 3 = 18\\), but \\({\\pi} = 3.14\\) here: \\(2 × 3.14 × 3 = 18.84\\) cm.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G7-CIRCLE:r10-B",
        "description": "Chose \\(6.28\\) cm",
        "rootCause": "Circle Parts Confused (Radius, Diameter, Chord) — Multiplied \\(2 × 3.14 = 6.28\\) and stopped, leaving out the radius; the circumference is \\(6.28 × 3 = 18.84\\) cm.",
        "remediation": "A radius runs from the centre to the circle; a diameter goes right across through the centre and is twice the radius, the longest chord; a chord joins two points on the circle; a tangent touches it at one point."
      },
      {
        "misconceptionId": "G7-CIRCLE:r10-D",
        "description": "Chose \\(15.7\\) cm",
        "rootCause": "Circle Parts Confused (Radius, Diameter, Chord) — Added the \\(2\\) to the radius, \\(2 + 3 = 5\\), and then multiplied by \\({\\pi}\\), \\(3.14 × 5 = 15.7\\), but \\(2\\) multiplies the radius: \\(2 × 3.14 × 3 = 18.84\\) cm.",
        "remediation": "A radius runs from the centre to the circle; a diameter goes right across through the centre and is twice the radius, the longest chord; a chord joins two points on the circle; a tangent touches it at one point."
      }
    ]
  },
  {
    "itemId": "r11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Line and rotational symmetry",
    "question": "A candle stands \\(8\\) cm from a mirror. How far apart are candle and image?",
    "options": [
      {
        "text": "the image is \\(8\\) cm from the candle",
        "correct": false,
        "feedback": "Chose the image is \\(8\\) cm from the candle. Gave the candle's distance to the mirror; the image is a further \\(8\\) cm behind it, so \\(8 + 8 = 16\\) cm.",
        "misconceptionId": "G7-OTHER:r11-A"
      },
      {
        "text": "the image is \\(16\\) cm from the candle",
        "correct": true,
        "feedback": "Correct. The image is \\(8\\) cm behind the mirror, as far as the candle is in front, so the candle and its image are \\(8 + 8 = 16\\) cm apart."
      },
      {
        "text": "the image is \\(64\\) cm from the candle",
        "correct": false,
        "feedback": "Chose the image is \\(64\\) cm from the candle. Multiplied the two distances \\((8 × 8 = 64)\\) instead of adding them; the gap is the distance in front plus the same behind, \\(8 + 8 = 16\\) cm.",
        "misconceptionId": "G7-OPSWAP:r11-C"
      },
      {
        "text": "the image is \\(0\\) cm from the candle",
        "correct": false,
        "feedback": "Chose the image is \\(0\\) cm from the candle. Took the distance in front away from the distance behind \\((8 − 8 = 0)\\); the two distances are added, since the candle and its image lie on opposite sides, so \\(8 + 8 = 16\\) cm.",
        "misconceptionId": "G7-WRONGOP:r11-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the distance of a point and its image from a mirror line.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-OTHER:r11-A",
        "description": "Chose the image is \\(8\\) cm from the candle",
        "rootCause": "Not Yet Grouped (Grade 7) — Gave the candle's distance to the mirror; the image is a further \\(8\\) cm behind it, so \\(8 + 8 = 16\\) cm.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G7-OPSWAP:r11-C",
        "description": "Chose the image is \\(64\\) cm from the candle",
        "rootCause": "Wrong Operation Substituted — Multiplied the two distances \\((8 × 8 = 64)\\) instead of adding them; the gap is the distance in front plus the same behind, \\(8 + 8 = 16\\) cm.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G7-WRONGOP:r11-D",
        "description": "Chose the image is \\(0\\) cm from the candle",
        "rootCause": "Wrong Operation Substituted — Took the distance in front away from the distance behind \\((8 − 8 = 0)\\); the two distances are added, since the candle and its image lie on opposite sides, so \\(8 + 8 = 16\\) cm.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "r12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "3D shapes",
    "question": "Can this net be folded to make a cube? Give the reason.<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 248 184\" width=\"248\" height=\"184\" role=\"img\" aria-label=\"A flat net made of 6 squares joined edge to edge. Row by row from the top: row 1 has 4 squares in columns 1 to 4; row 2 has 2 squares in columns 1 and 3. The faces are labelled with the numbers 1, 2, 3, 4, 5 and 6, from the top row down, left to right.\" font-family=\"Helvetica, Arial, sans-serif\" data-folds=\"false\">\n<title>A flat net made of 6 squares joined edge to edge. Row by row from the top: row 1 has 4 squares in columns 1 to 4; row 2 has 2 squares in columns 1 and 3. The faces are labelled with the numbers 1, 2, 3, 4, 5 and 6, from the top row down, left to right.</title>\n<polygon class=\"face\" points=\"60,60 92,60 92,92 60,92\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<polygon class=\"face\" points=\"92,60 124,60 124,92 92,92\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<polygon class=\"face\" points=\"124,60 156,60 156,92 124,92\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<polygon class=\"face\" points=\"156,60 188,60 188,92 156,92\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<polygon class=\"face\" points=\"60,92 92,92 92,124 60,124\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<polygon class=\"face\" points=\"124,92 156,92 156,124 124,124\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<text class=\"face-label\" x=\"76\" y=\"76\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\">1</text>\n<text class=\"face-label\" x=\"108\" y=\"76\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\">2</text>\n<text class=\"face-label\" x=\"140\" y=\"76\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\">3</text>\n<text class=\"face-label\" x=\"172\" y=\"76\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\">4</text>\n<text class=\"face-label\" x=\"76\" y=\"108\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\">5</text>\n<text class=\"face-label\" x=\"140\" y=\"108\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\">6</text>\n</svg></div>",
    "options": [
      {
        "text": "No: faces \\(5\\) and \\(6\\) fold onto the same face",
        "correct": true,
        "feedback": "Correct. Faces \\(1\\), \\(2\\), \\(3\\) and \\(4\\) wrap round as the four sides, and faces \\(5\\) and \\(6\\) both hang below the row, so both fold onto the same end and the other end has no face."
      },
      {
        "text": "Yes: it has six squares and a row of four, like every cube net",
        "correct": false,
        "feedback": "Chose Yes: it has six squares and a row of four, like every cube net. Matched the row of four and the count of six; many cube nets have no row of four, and this net fails because both extra squares hang below the row.",
        "misconceptionId": "G7-VIEWNET:r12-B"
      },
      {
        "text": "No: the two extra squares are not joined to each other",
        "correct": false,
        "feedback": "Chose No: the two extra squares are not joined to each other. Wanted the two extra squares to touch each other; they never need to, and in many cube nets they are apart on opposite sides of the row.",
        "misconceptionId": "G7-FACECOUNT:r12-C"
      },
      {
        "text": "Yes: the row of four makes the sides and the two extra squares are the ends",
        "correct": false,
        "feedback": "Chose Yes: the row of four makes the sides and the two extra squares are the ends. Treated any two extra squares as the two ends; the ends must hang on opposite sides of the row, and here both squares hang below it.",
        "misconceptionId": "G7-FACECOUNT:r12-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for deciding whether a net folds into a cube.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-VIEWNET:r12-B",
        "description": "Chose Yes: it has six squares and a row of four, like every cube net",
        "rootCause": "View or Net Misread (3D Shapes) — Matched the row of four and the count of six; many cube nets have no row of four, and this net fails because both extra squares hang below the row.",
        "remediation": "A top view looks straight down and shows only what faces up; a front view shows length and height. A cube's net has exactly 6 squares that fold onto 6 different faces."
      },
      {
        "misconceptionId": "G7-FACECOUNT:r12-C",
        "description": "Chose No: the two extra squares are not joined to each other",
        "rootCause": "Faces of a Cuboid Miscounted (Surface Area) — Wanted the two extra squares to touch each other; they never need to, and in many cube nets they are apart on opposite sides of the row.",
        "remediation": "A cuboid has 6 faces in 3 equal pairs; a closed cube has 6 equal faces. List every pair before adding, and leave out only faces that are hidden or missing."
      },
      {
        "misconceptionId": "G7-FACECOUNT:r12-D",
        "description": "Chose Yes: the row of four makes the sides and the two extra squares are the ends",
        "rootCause": "Faces of a Cuboid Miscounted (Surface Area) — Treated any two extra squares as the two ends; the ends must hang on opposite sides of the row, and here both squares hang below it.",
        "remediation": "A cuboid has 6 faces in 3 equal pairs; a closed cube has 6 equal faces. List every pair before adding, and leave out only faces that are hidden or missing."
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
  title: "Quadrilaterals, Polygons, Circles and 3D Shapes — Advanced Core",
  subtitle: "Grade 7 · Level 2 · Advanced Core",
  description: "Quadrilaterals and their properties, angles in quadrilaterals, line and rotational symmetry, regular polygons, circles, circumference and pi, and 3D shapes — warm-up, diagnostic, and spaced recheck for advanced core.",
  clusterNames: CLUSTER_NAMES,
  gateReviewHTML: "<p><strong>Warm-up done.</strong> This level goes one step further than Level 1: the same six topics, with larger numbers and questions that take two steps. It is untimed. Write your working on paper before you choose. In this chapter points, corners and shapes are named with capital letters, an angle is written with three letters or the sign ∠ and its size in degrees, a length is written in centimetres, and the letter x stands for a number. Where a question uses π, the question gives its value. Some questions show a picture of a shape, a circle, a net or a stack of cubes. A picture marked as not drawn to scale must not be measured. Multiplication between numbers is written × and division ÷.</p><p>You will meet all six topics, mixed together. Take your time.</p>",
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
