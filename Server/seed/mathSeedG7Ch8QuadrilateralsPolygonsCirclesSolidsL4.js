// Quadrilaterals, Polygons, Circles and 3D Shapes — Grade 7, Level 4 (Speed & Strategy).
// Warm-up, diagnostic and spaced recheck items, converted from
// ch08-quadrilaterals-polygons-circles-solids-level-4.json (v4 text bank) by seed/tools/convertG7Json.js.
// Run with: node seed/mathSeedG7Ch8QuadrilateralsPolygonsCirclesSolidsL4.js
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const MathChapter = require('../model/MathChapter');
const MathQuestion = require('../model/MathQuestion');

const GRADE = "grade-7";
const GRADE_LABEL = "Grade 7";
const CHAPTER_SLUG = "ch-8-quadrilaterals-polygons-circles-solids";
const CHAPTER_NAME = "Quadrilaterals, Polygons, Circles and 3D Shapes";
const LEVEL = 4;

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
    "tier": "C",
    "question": "Which shapes must have four right angles? Find every one.",
    "options": [
      {
        "text": "rectangle and square",
        "correct": true,
        "feedback": "Correct. A rectangle has four right angles, and a square is a special rectangle, so it has them too; a rhombus or a parallelogram can lean."
      },
      {
        "text": "square only",
        "correct": false,
        "feedback": "Chose square only. Took the square as the only shape with right angles and left out the rectangle; a rectangle has four right angles too.",
        "misconceptionId": "G7-QUADNAME:w1-B"
      },
      {
        "text": "rectangle, square and rhombus",
        "correct": false,
        "feedback": "Chose rectangle, square and rhombus. Counted the rhombus because it is related to the square; a rhombus can lean, so it need not have a right angle.",
        "misconceptionId": "G7-QUADNAME:w1-C"
      },
      {
        "text": "parallelogram, rectangle and square",
        "correct": false,
        "feedback": "Chose parallelogram, rectangle and square. Counted the parallelogram because the rectangle is one; a parallelogram can lean without any right angle, so it need not have four.",
        "misconceptionId": "G7-QUADNAME:w1-D"
      }
    ],
    "retryHint": "List the six shapes and put a tick against each one that must have four right angles.",
    "backward": "No Stage 7 source covers the shapes that share a property in the hierarchy of quadrilaterals; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-QUADNAME:w1-B",
        "description": "Chose square only",
        "rootCause": "Quadrilateral Named From the Wrong Property (Parallel and Equal Sides) — Took the square as the only shape with right angles and left out the rectangle; a rectangle has four right angles too.",
        "remediation": "Trapezium: exactly one pair of parallel sides. Parallelogram: two pairs. Rhombus: four equal sides. Rectangle: four right angles. Square: both. Kite: two pairs of equal sides next to each other."
      },
      {
        "misconceptionId": "G7-QUADNAME:w1-C",
        "description": "Chose rectangle, square and rhombus",
        "rootCause": "Quadrilateral Named From the Wrong Property (Parallel and Equal Sides) — Counted the rhombus because it is related to the square; a rhombus can lean, so it need not have a right angle.",
        "remediation": "Trapezium: exactly one pair of parallel sides. Parallelogram: two pairs. Rhombus: four equal sides. Rectangle: four right angles. Square: both. Kite: two pairs of equal sides next to each other."
      },
      {
        "misconceptionId": "G7-QUADNAME:w1-D",
        "description": "Chose parallelogram, rectangle and square",
        "rootCause": "Quadrilateral Named From the Wrong Property (Parallel and Equal Sides) — Counted the parallelogram because the rectangle is one; a parallelogram can lean without any right angle, so it need not have four.",
        "remediation": "Trapezium: exactly one pair of parallel sides. Parallelogram: two pairs. Rhombus: four equal sides. Rectangle: four right angles. Square: both. Kite: two pairs of equal sides next to each other."
      }
    ]
  },
  {
    "itemId": "w2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Regular polygons",
    "tier": "H",
    "question": "A regular tile turns every \\(40^{\\circ}\\). How many more mirror lines than a rectangle?",
    "options": [
      {
        "text": "\\(9\\) more mirror lines",
        "correct": false,
        "feedback": "Chose \\(9\\) more mirror lines. Gave the tile's mirror lines \\((360 ÷ 40 = 9)\\) without taking away the rectangle's \\(2\\); the difference is \\(9 − 2 = 7\\).",
        "misconceptionId": "G7-LINESYM:w2-A"
      },
      {
        "text": "\\(7\\) more mirror lines",
        "correct": true,
        "feedback": "Correct. The tile has \\(360 ÷ 40 = 9\\) sides, so \\(9\\) mirror lines; a rectangle has \\(2\\), and \\(9 − 2 = 7\\) more mirror lines."
      },
      {
        "text": "\\(5\\) more mirror lines",
        "correct": false,
        "feedback": "Chose \\(5\\) more mirror lines. Counted the rectangle's \\(2\\) diagonals as mirror lines too \\((2 + 2 = 4)\\) and took \\(9 − 4 = 5\\); a rectangle has only \\(2\\), so the difference is \\(9 − 2 = 7\\).",
        "misconceptionId": "G7-LINESYM:w2-C"
      },
      {
        "text": "\\(11\\) more mirror lines",
        "correct": false,
        "feedback": "Chose \\(11\\) more mirror lines. Added the rectangle's \\(2\\) to the tile's \\(9\\) \\((9 + 2 = 11)\\) instead of finding how many more; the difference is \\(9 − 2 = 7\\).",
        "misconceptionId": "G7-QUADNAME:w2-D"
      }
    ],
    "retryHint": "Find the tile's sides from the turn, count a rectangle's mirror lines, then take one from the other.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-LINESYM:w2-A",
        "description": "Chose \\(9\\) more mirror lines",
        "rootCause": "Lines of Symmetry Miscounted (Folds That Match) — Gave the tile's mirror lines \\((360 ÷ 40 = 9)\\) without taking away the rectangle's \\(2\\); the difference is \\(9 − 2 = 7\\).",
        "remediation": "A line of symmetry is a fold that lays one half exactly on the other. Test every fold through the centre: a regular polygon with n sides has n lines; a rectangle has 2; a parallelogram has none."
      },
      {
        "misconceptionId": "G7-LINESYM:w2-C",
        "description": "Chose \\(5\\) more mirror lines",
        "rootCause": "Lines of Symmetry Miscounted (Folds That Match) — Counted the rectangle's \\(2\\) diagonals as mirror lines too \\((2 + 2 = 4)\\) and took \\(9 − 4 = 5\\); a rectangle has only \\(2\\), so the difference is \\(9 − 2 = 7\\).",
        "remediation": "A line of symmetry is a fold that lays one half exactly on the other. Test every fold through the centre: a regular polygon with n sides has n lines; a rectangle has 2; a parallelogram has none."
      },
      {
        "misconceptionId": "G7-QUADNAME:w2-D",
        "description": "Chose \\(11\\) more mirror lines",
        "rootCause": "Quadrilateral Named From the Wrong Property (Parallel and Equal Sides) — Added the rectangle's \\(2\\) to the tile's \\(9\\) \\((9 + 2 = 11)\\) instead of finding how many more; the difference is \\(9 − 2 = 7\\).",
        "remediation": "Trapezium: exactly one pair of parallel sides. Parallelogram: two pairs. Rhombus: four equal sides. Rectangle: four right angles. Square: both. Kite: two pairs of equal sides next to each other."
      }
    ]
  },
  {
    "itemId": "w3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Angles in quadrilaterals",
    "tier": "C",
    "question": "Diagonal PR splits quadrilateral PQRS. \\(\\angle PQR = 88^{\\circ}\\), \\(\\angle QRP = 47^{\\circ}\\), \\(\\angle RPS = 35^{\\circ}\\). Find ∠QPS.",
    "options": [
      {
        "text": "\\(45^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(45^{\\circ}\\). Found \\(\\angle QPR = 180 − 88 − 47 = 45^{\\circ}\\) in triangle PQR and stopped. ∠QPS is both parts, ∠QPR and ∠RPS, so \\(\\angle QPS = 45 + 35 = 80^{\\circ}\\).",
        "misconceptionId": "G7-QUADANGLE:w3-A"
      },
      {
        "text": "\\(10^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(10^{\\circ}\\). Subtracted ∠RPS from the triangle total too, \\(180 − 88 − 47 − 35 = 10^{\\circ}\\). ∠RPS is not inside triangle PQR; it is added to \\(\\angle QPR = 45^{\\circ}\\), so \\(\\angle QPS = 80^{\\circ}\\).",
        "misconceptionId": "G7-QUADANGLE:w3-B"
      },
      {
        "text": "\\(80^{\\circ}\\)",
        "correct": true,
        "feedback": "Correct. In triangle PQR, \\(\\angle QPR = 180 − 88 − 47 = 45^{\\circ}\\), and \\(\\angle QPS = \\angle QPR + \\angle RPS = 45 + 35 = 80^{\\circ}\\)."
      },
      {
        "text": "\\(90^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(90^{\\circ}\\). Worked \\(180 − 88 = 92\\) and borrowed for the ones in \\(92 − 47\\) without reducing the tens, giving \\(55\\), then \\(55 + 35 = 90^{\\circ}\\). Regrouping properly, \\(92 − 47 = 45\\) and \\(45 + 35 = 80^{\\circ}\\).",
        "misconceptionId": "G7-INCOMPLETE:w3-D"
      }
    ],
    "retryHint": "Find the angle that sits in the triangle first, then ask how it joins the other angle at the same vertex.",
    "backward": "No Stage 7 source covers a chase through a diagonal that joins a triangle angle sum to angle addition; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-QUADANGLE:w3-A",
        "description": "Chose \\(45^{\\circ}\\)",
        "rootCause": "Quadrilateral Angle Sum Misused (Equal Angles and 360) — Found \\(\\angle QPR = 180 − 88 − 47 = 45^{\\circ}\\) in triangle PQR and stopped. ∠QPS is both parts, ∠QPR and ∠RPS, so \\(\\angle QPS = 45 + 35 = 80^{\\circ}\\).",
        "remediation": "The angles of a quadrilateral add to 360°. Use the equal angles a shape has (kite, rhombus, parallelogram), then take the known angles from 360°."
      },
      {
        "misconceptionId": "G7-QUADANGLE:w3-B",
        "description": "Chose \\(10^{\\circ}\\)",
        "rootCause": "Quadrilateral Angle Sum Misused (Equal Angles and 360) — Subtracted ∠RPS from the triangle total too, \\(180 − 88 − 47 − 35 = 10^{\\circ}\\). ∠RPS is not inside triangle PQR; it is added to \\(\\angle QPR = 45^{\\circ}\\), so \\(\\angle QPS = 80^{\\circ}\\).",
        "remediation": "The angles of a quadrilateral add to 360°. Use the equal angles a shape has (kite, rhombus, parallelogram), then take the known angles from 360°."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:w3-D",
        "description": "Chose \\(90^{\\circ}\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Worked \\(180 − 88 = 92\\) and borrowed for the ones in \\(92 − 47\\) without reducing the tens, giving \\(55\\), then \\(55 + 35 = 90^{\\circ}\\).",
        "remediation": "Regrouping properly, \\(92 − 47 = 45\\) and \\(45 + 35 = 80^{\\circ}\\)."
      }
    ]
  },
  {
    "itemId": "w4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Circles: circumference and pi",
    "tier": "C",
    "question": "\\({\\pi} = \\frac{22}{7}\\). A model pond's edge is \\(264\\) cm long. Find its radius.",
    "options": [
      {
        "text": "\\(r = 84\\) cm",
        "correct": false,
        "feedback": "Chose \\(r = 84\\) cm. Found the diameter, \\(264 ÷ 22 × 7 = 84\\), and stopped; the radius is half of that: \\(84 ÷ 2 = 42\\) cm.",
        "misconceptionId": "G7-CIRCLE:w4-A"
      },
      {
        "text": "\\(r = 132\\) cm",
        "correct": false,
        "feedback": "Chose \\(r = 132\\) cm. Halved the edge length, \\(264 ÷ 2 = 132\\), and left out \\({\\pi}\\); the diameter is \\(264 ÷ 22 × 7 = 84\\) cm and the radius is \\(42\\) cm.",
        "misconceptionId": "G7-CIRCLE:w4-B"
      },
      {
        "text": "\\(r = 44\\) cm",
        "correct": false,
        "feedback": "Chose \\(r = 44\\) cm. Took \\({\\pi}\\) as \\(3\\) and ignored the stated value, \\(264 ÷ 3 = 88\\) for the diameter and \\(88 ÷ 2 = 44\\); with \\({\\pi} = \\frac{22}{7}\\) the diameter is \\(84\\) cm and \\(r = 42\\) cm.",
        "misconceptionId": "G7-CIRCLE:w4-C"
      },
      {
        "text": "\\(r = 42\\) cm",
        "correct": true,
        "feedback": "Correct. \\(d = 264 ÷ 22 × 7 = 84\\) cm, so \\(r = 84 ÷ 2 = 42\\) cm."
      }
    ],
    "retryHint": "Undo the circumference first, then halve the diameter you find.",
    "backward": "No Stage 7 source covers the radius from the circumference with \\({\\pi}\\); new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-CIRCLE:w4-A",
        "description": "Chose \\(r = 84\\) cm",
        "rootCause": "Circle Parts Confused (Radius, Diameter, Chord) — Found the diameter, \\(264 ÷ 22 × 7 = 84\\), and stopped; the radius is half of that: \\(84 ÷ 2 = 42\\) cm.",
        "remediation": "A radius runs from the centre to the circle; a diameter goes right across through the centre and is twice the radius, the longest chord; a chord joins two points on the circle; a tangent touches it at one point."
      },
      {
        "misconceptionId": "G7-CIRCLE:w4-B",
        "description": "Chose \\(r = 132\\) cm",
        "rootCause": "Circle Parts Confused (Radius, Diameter, Chord) — Halved the edge length, \\(264 ÷ 2 = 132\\), and left out \\({\\pi}\\); the diameter is \\(264 ÷ 22 × 7 = 84\\) cm and the radius is \\(42\\) cm.",
        "remediation": "A radius runs from the centre to the circle; a diameter goes right across through the centre and is twice the radius, the longest chord; a chord joins two points on the circle; a tangent touches it at one point."
      },
      {
        "misconceptionId": "G7-CIRCLE:w4-C",
        "description": "Chose \\(r = 44\\) cm",
        "rootCause": "Circle Parts Confused (Radius, Diameter, Chord) — Took \\({\\pi}\\) as \\(3\\) and ignored the stated value, \\(264 ÷ 3 = 88\\) for the diameter and \\(88 ÷ 2 = 44\\); with \\({\\pi} = \\frac{22}{7}\\) the diameter is \\(84\\) cm and \\(r = 42\\) cm.",
        "remediation": "A radius runs from the centre to the circle; a diameter goes right across through the centre and is twice the radius, the longest chord; a chord joins two points on the circle; a tangent touches it at one point."
      }
    ]
  },
  {
    "itemId": "w5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Line and rotational symmetry",
    "tier": "H",
    "question": "A wheel has \\(10\\) equal spokes. After turning \\(100^{\\circ}\\), what extra turn first fits it?",
    "options": [
      {
        "text": "a turn of \\(36^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose a turn of \\(36^{\\circ}\\). Gave the angle between neighbouring spokes \\((360 ÷ 10 = 36)\\) as the extra turn; the wheel fits at \\(108^{\\circ}\\), so the extra turn is \\(108 − 100 = 8\\).",
        "misconceptionId": "G7-ROTATE:w5-A"
      },
      {
        "text": "a turn of \\(28^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose a turn of \\(28^{\\circ}\\). Measured how far \\(100^{\\circ}\\) is past the last fit \\((100 − 72 = 28)\\) instead of how far it is to the next fit; the next fit is \\(108^{\\circ}\\), so the extra turn is \\(108 − 100 = 8\\).",
        "misconceptionId": "G7-ROTATE:w5-B"
      },
      {
        "text": "a turn of \\(260^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose a turn of \\(260^{\\circ}\\). Took the turn made away from a full turn \\((360 − 100 = 260)\\); the wheel fits again at \\(108^{\\circ}\\), so the extra turn is \\(108 − 100 = 8\\).",
        "misconceptionId": "G7-ROTATE:w5-C"
      },
      {
        "text": "a turn of \\(8^{\\circ}\\)",
        "correct": true,
        "feedback": "Correct. The spokes are \\(360 ÷ 10 = 36^{\\circ}\\) apart, so it fits at \\(36^{\\circ}\\), \\(72^{\\circ}\\), \\(108^{\\circ}\\); the next fit after \\(100^{\\circ}\\) is \\(108^{\\circ}\\), an extra turn of \\(8^{\\circ}\\)."
      }
    ],
    "retryHint": "Find the angle between spokes, list the turns that fit, and see which is the first beyond \\(100^{\\circ}\\).",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-ROTATE:w5-A",
        "description": "Chose a turn of \\(36^{\\circ}\\)",
        "rootCause": "Rotation Turned the Wrong Way or About the Wrong Centre — Gave the angle between neighbouring spokes \\((360 ÷ 10 = 36)\\) as the extra turn; the wheel fits at \\(108^{\\circ}\\), so the extra turn is \\(108 − 100 = 8\\).",
        "remediation": "Clockwise follows a clock's hands. About the origin, a quarter turn clockwise sends (x, y) to (y, −x), anticlockwise to (−y, x), and a half turn to (−x, −y). About a vertex, turn the steps from that vertex."
      },
      {
        "misconceptionId": "G7-ROTATE:w5-B",
        "description": "Chose a turn of \\(28^{\\circ}\\)",
        "rootCause": "Rotation Turned the Wrong Way or About the Wrong Centre — Measured how far \\(100^{\\circ}\\) is past the last fit \\((100 − 72 = 28)\\) instead of how far it is to the next fit; the next fit is \\(108^{\\circ}\\), so the extra turn is \\(108 − 100 = 8\\).",
        "remediation": "Clockwise follows a clock's hands. About the origin, a quarter turn clockwise sends (x, y) to (y, −x), anticlockwise to (−y, x), and a half turn to (−x, −y). About a vertex, turn the steps from that vertex."
      },
      {
        "misconceptionId": "G7-ROTATE:w5-C",
        "description": "Chose a turn of \\(260^{\\circ}\\)",
        "rootCause": "Rotation Turned the Wrong Way or About the Wrong Centre — Took the turn made away from a full turn \\((360 − 100 = 260)\\); the wheel fits again at \\(108^{\\circ}\\), so the extra turn is \\(108 − 100 = 8\\).",
        "remediation": "Clockwise follows a clock's hands. About the origin, a quarter turn clockwise sends (x, y) to (y, −x), anticlockwise to (−y, x), and a half turn to (−x, −y). About a vertex, turn the steps from that vertex."
      }
    ]
  },
  {
    "itemId": "w6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "3D shapes",
    "tier": "H",
    "question": "A pyramid has \\(6\\) faces. Using \\(V − E + F = 2\\), how many edges has it?",
    "options": [
      {
        "text": "\\(12\\) edges",
        "correct": false,
        "feedback": "Chose \\(12\\) edges. Added the vertices and the faces, \\(6 + 6 = 12\\), with no \\(2\\) taken away; the relation makes the edges \\(2\\) less than that, \\(6 + 6 − 2 = 10\\).",
        "misconceptionId": "G7-POLYNAME:w6-A"
      },
      {
        "text": "\\(10\\) edges",
        "correct": true,
        "feedback": "Correct. One face is the base, so the base has \\(6 − 1 = 5\\) sides and the pyramid has \\(5 + 1 = 6\\) vertices; then \\(6 − (\\square) + 6 = 2\\) gives \\((\\square) = 6 + 6 − 2 = 10\\)."
      },
      {
        "text": "\\(9\\) edges",
        "correct": false,
        "feedback": "Chose \\(9\\) edges. Forgot the top point and used \\(5\\) vertices, then worked \\(5 + 6 − 2 = 9\\); a pyramid has the \\(5\\) corners of its base plus the point, \\(6\\) vertices.",
        "misconceptionId": "G7-POLYNAME:w6-C"
      },
      {
        "text": "\\(11\\) edges",
        "correct": false,
        "feedback": "Chose \\(11\\) edges. Took the \\(6\\) faces as \\(6\\) sides of the base, which gives \\(7\\) vertices, and worked \\(7 + 6 − 2 = 11\\); one face is the base, so the base has \\(5\\) sides.",
        "misconceptionId": "G7-POLYNAME:w6-D"
      }
    ],
    "retryHint": "Find the base from the number of faces first, then count the vertices before using the relation.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-POLYNAME:w6-A",
        "description": "Chose \\(12\\) edges",
        "rootCause": "Polygon Named by the Wrong Number of Sides — Added the vertices and the faces, \\(6 + 6 = 12\\), with no \\(2\\) taken away; the relation makes the edges \\(2\\) less than that, \\(6 + 6 − 2 = 10\\).",
        "remediation": "Tri 3, quad 4, penta 5, hexa 6, hepta 7, octa 8, nona 9, deca 10. A polygon is closed and every side is straight; regular means equal sides AND equal angles."
      },
      {
        "misconceptionId": "G7-POLYNAME:w6-C",
        "description": "Chose \\(9\\) edges",
        "rootCause": "Polygon Named by the Wrong Number of Sides — Forgot the top point and used \\(5\\) vertices, then worked \\(5 + 6 − 2 = 9\\); a pyramid has the \\(5\\) corners of its base plus the point, \\(6\\) vertices.",
        "remediation": "Tri 3, quad 4, penta 5, hexa 6, hepta 7, octa 8, nona 9, deca 10. A polygon is closed and every side is straight; regular means equal sides AND equal angles."
      },
      {
        "misconceptionId": "G7-POLYNAME:w6-D",
        "description": "Chose \\(11\\) edges",
        "rootCause": "Polygon Named by the Wrong Number of Sides — Took the \\(6\\) faces as \\(6\\) sides of the base, which gives \\(7\\) vertices, and worked \\(7 + 6 − 2 = 11\\); one face is the base, so the base has \\(5\\) sides.",
        "remediation": "Tri 3, quad 4, penta 5, hexa 6, hepta 7, octa 8, nona 9, deca 10. A polygon is closed and every side is straight; regular means equal sides AND equal angles."
      }
    ]
  },
  {
    "itemId": "w7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Quadrilaterals: types and properties",
    "tier": "H",
    "question": "Claim: every rectangle has perpendicular diagonals. First wrong step? Step 1: Every square is a rectangle. Step 2: The diagonals of every square are perpendicular. Step 3: So the diagonals of every rectangle are perpendicular.",
    "options": [
      {
        "text": "Step 3: So the diagonals of every rectangle are perpendicular",
        "correct": true,
        "feedback": "Correct. Steps \\(1\\) and \\(2\\) are true, but Step 3 goes from the square, one special rectangle, to every rectangle; a rectangle with unequal sides has diagonals that are not perpendicular."
      },
      {
        "text": "Step 2: The diagonals of every square are perpendicular",
        "correct": false,
        "feedback": "Chose Step 2: The diagonals of every square are perpendicular. Took the diagonals of a square to be equal only; a square is also a rhombus, so its diagonals cross at right angles and Step 2 is right.",
        "misconceptionId": "G7-STEP:w7-B"
      },
      {
        "text": "Step 1: Every square is a rectangle",
        "correct": false,
        "feedback": "Chose Step 1: Every square is a rectangle. Doubted it because a square has four equal sides, which a rectangle does not need; a square has four right angles, which is all a rectangle needs, so Step 1 is right.",
        "misconceptionId": "G7-STEP:w7-C"
      },
      {
        "text": "No step is wrong: each step follows from the one before",
        "correct": false,
        "feedback": "Chose No step is wrong: each step follows from the one before. Passed Step 3 because Steps \\(1\\) and \\(2\\) are true; a property of the square does not hold for every rectangle, and a rectangle with unequal sides shows it.",
        "misconceptionId": "G7-STEP:w7-D"
      }
    ],
    "retryHint": "Ask of each step whether it is true of every shape it names, not just of one shape.",
    "backward": "No Stage 7 source covers spotting the first wrong step in an argument about quadrilaterals; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-STEP:w7-B",
        "description": "Chose Step 2: The diagonals of every square are perpendicular",
        "rootCause": "Error Location Misidentified — Took the diagonals of a square to be equal only; a square is also a rhombus, so its diagonals cross at right angles and Step 2 is right.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G7-STEP:w7-C",
        "description": "Chose Step 1: Every square is a rectangle",
        "rootCause": "Error Location Misidentified — Doubted it because a square has four equal sides, which a rectangle does not need; a square has four right angles, which is all a rectangle needs, so Step 1 is right.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G7-STEP:w7-D",
        "description": "Chose No step is wrong: each step follows from the one before",
        "rootCause": "Error Location Misidentified — Passed Step 3 because Steps \\(1\\) and \\(2\\) are true; a property of the square does not hold for every rectangle, and a rectangle with unequal sides shows it.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      }
    ]
  },
  {
    "itemId": "w8",
    "order": 8,
    "cluster": "C5",
    "clusterName": "Circles: circumference and pi",
    "tier": "C",
    "question": "A drum's label is \\(88\\) cm wide and wraps once round it. \\({\\pi} = \\frac{22}{7}\\). Find the diameter.",
    "options": [
      {
        "text": "diameter \\(14\\) cm",
        "correct": false,
        "feedback": "Chose diameter \\(14\\) cm. Found the radius, \\(88 ÷ 22 × 7 ÷ 2 = 14\\), instead of the diameter; the diameter is twice the radius.",
        "misconceptionId": "G7-CIRCLE:w8-A"
      },
      {
        "text": "diameter \\(44\\) cm",
        "correct": false,
        "feedback": "Chose diameter \\(44\\) cm. Halved the width, \\(88 ÷ 2 = 44\\), and never used \\({\\pi}\\); the width is the circumference, which is \\({\\pi}\\) times the diameter.",
        "misconceptionId": "G7-CIRCLE:w8-B"
      },
      {
        "text": "diameter \\(28\\) cm",
        "correct": true,
        "feedback": "Correct. The label wraps once round the drum, so its width is the circumference: \\(C = {\\pi} d\\) gives \\(d = 88 ÷ 22 × 7 = 28\\) cm."
      },
      {
        "text": "diameter \\(88\\) cm",
        "correct": false,
        "feedback": "Chose diameter \\(88\\) cm. Took the width \\(88\\) cm as the diameter; the width is the distance round the drum, the circumference, so the diameter is smaller.",
        "misconceptionId": "G7-CIRCLE:w8-D"
      }
    ],
    "retryHint": "Think of the label going once round the drum: its width is the distance round the circle.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-CIRCLE:w8-A",
        "description": "Chose diameter \\(14\\) cm",
        "rootCause": "Circle Parts Confused (Radius, Diameter, Chord) — Found the radius, \\(88 ÷ 22 × 7 ÷ 2 = 14\\), instead of the diameter; the diameter is twice the radius.",
        "remediation": "A radius runs from the centre to the circle; a diameter goes right across through the centre and is twice the radius, the longest chord; a chord joins two points on the circle; a tangent touches it at one point."
      },
      {
        "misconceptionId": "G7-CIRCLE:w8-B",
        "description": "Chose diameter \\(44\\) cm",
        "rootCause": "Circle Parts Confused (Radius, Diameter, Chord) — Halved the width, \\(88 ÷ 2 = 44\\), and never used \\({\\pi}\\); the width is the circumference, which is \\({\\pi}\\) times the diameter.",
        "remediation": "A radius runs from the centre to the circle; a diameter goes right across through the centre and is twice the radius, the longest chord; a chord joins two points on the circle; a tangent touches it at one point."
      },
      {
        "misconceptionId": "G7-CIRCLE:w8-D",
        "description": "Chose diameter \\(88\\) cm",
        "rootCause": "Circle Parts Confused (Radius, Diameter, Chord) — Took the width \\(88\\) cm as the diameter; the width is the distance round the drum, the circumference, so the diameter is smaller.",
        "remediation": "A radius runs from the centre to the circle; a diameter goes right across through the centre and is twice the radius, the longest chord; a chord joins two points on the circle; a tangent touches it at one point."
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
    "tier": "S",
    "question": "Which statement is true of every kite?",
    "options": [
      {
        "text": "Both its diagonals are bisected",
        "correct": false,
        "feedback": "Chose Both its diagonals are bisected. Gave the kite the diagonals of a parallelogram, which bisect each other; in a kite only one diagonal is cut in half by the other.",
        "misconceptionId": "G7-QUADNAME:d1-A"
      },
      {
        "text": "Its diagonals are equal",
        "correct": false,
        "feedback": "Chose Its diagonals are equal. Gave the kite the diagonals of a rectangle; a kite has one long and one short diagonal, so they are not equal.",
        "misconceptionId": "G7-QUADNAME:d1-B"
      },
      {
        "text": "It has two pairs of parallel sides",
        "correct": false,
        "feedback": "Chose It has two pairs of parallel sides. Took the kite to be a parallelogram, which has two pairs of parallel sides; but the equal sides of a kite are neighbours, and no pair of its sides need be parallel.",
        "misconceptionId": "G7-QUADNAME:d1-C"
      },
      {
        "text": "Its diagonals cross at right angles",
        "correct": true,
        "feedback": "Correct. The two diagonals of every kite cross at right angles."
      }
    ],
    "backward": "No Stage 7 source covers the diagonals of a kite; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-QUADNAME:d1-A",
        "description": "Chose Both its diagonals are bisected",
        "rootCause": "Quadrilateral Named From the Wrong Property (Parallel and Equal Sides) — Gave the kite the diagonals of a parallelogram, which bisect each other; in a kite only one diagonal is cut in half by the other.",
        "remediation": "Trapezium: exactly one pair of parallel sides. Parallelogram: two pairs. Rhombus: four equal sides. Rectangle: four right angles. Square: both. Kite: two pairs of equal sides next to each other."
      },
      {
        "misconceptionId": "G7-QUADNAME:d1-B",
        "description": "Chose Its diagonals are equal",
        "rootCause": "Quadrilateral Named From the Wrong Property (Parallel and Equal Sides) — Gave the kite the diagonals of a rectangle; a kite has one long and one short diagonal, so they are not equal.",
        "remediation": "Trapezium: exactly one pair of parallel sides. Parallelogram: two pairs. Rhombus: four equal sides. Rectangle: four right angles. Square: both. Kite: two pairs of equal sides next to each other."
      },
      {
        "misconceptionId": "G7-QUADNAME:d1-C",
        "description": "Chose It has two pairs of parallel sides",
        "rootCause": "Quadrilateral Named From the Wrong Property (Parallel and Equal Sides) — Took the kite to be a parallelogram, which has two pairs of parallel sides; but the equal sides of a kite are neighbours, and no pair of its sides need be parallel.",
        "remediation": "Trapezium: exactly one pair of parallel sides. Parallelogram: two pairs. Rhombus: four equal sides. Rectangle: four right angles. Square: both. Kite: two pairs of equal sides next to each other."
      }
    ]
  },
  {
    "itemId": "d2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Regular polygons",
    "tier": "S",
    "question": "What is the order of rotation of this regular polygon?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 285.134 284.734\" width=\"285.134\" height=\"284.734\" role=\"img\" aria-label=\"A polygon ABCDEFGH with eight sides; a dot at the centre marked O, with a dashed line from O to A and another to B and an arc between them marked x. The figure is not drawn to scale.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A polygon ABCDEFGH with eight sides; a dot at the centre marked O, with a dashed line from O to A and another to B and an arc between them marked x. The figure is not drawn to scale.</title>\n<polygon class=\"shape\" data-names=\"ABCDEFGH\" points=\"115.702,207.223 169.431,207.223 207.423,169.231 207.423,115.502 169.431,77.51 115.702,77.51 77.71,115.502 77.71,169.231\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<line class=\"rot-ray\" x1=\"142.567\" y1=\"142.367\" x2=\"115.702\" y2=\"207.223\" stroke=\"#bb7125\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<line class=\"rot-ray\" x1=\"142.567\" y1=\"142.367\" x2=\"169.431\" y2=\"207.223\" stroke=\"#bb7125\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<path class=\"rot-arc\" d=\"M 136.597 156.779 A 15.6 15.6 0 0 0 148.537 156.779\" fill=\"none\" stroke=\"#051230\" stroke-width=\"2.4\" stroke-dasharray=\"7 4\"/>\n<circle class=\"rot-centre\" cx=\"142.567\" cy=\"142.367\" r=\"3.5\" fill=\"#1f2937\"/>\n<text class=\"rot-label\" x=\"142.567\" y=\"170.467\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">x</text>\n<text class=\"vertex\" x=\"142.567\" y=\"129.367\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">O</text>\n<text class=\"vertex\" x=\"110.728\" y=\"219.234\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">A</text>\n<text class=\"vertex\" x=\"174.406\" y=\"219.234\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">B</text>\n<text class=\"vertex\" x=\"219.434\" y=\"174.206\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">C</text>\n<text class=\"vertex\" x=\"219.434\" y=\"110.528\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">D</text>\n<text class=\"vertex\" x=\"174.406\" y=\"65.5\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">E</text>\n<text class=\"vertex\" x=\"110.728\" y=\"65.5\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">F</text>\n<text class=\"vertex\" x=\"65.7\" y=\"110.528\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">G</text>\n<text class=\"vertex\" x=\"65.7\" y=\"174.206\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">H</text>\n</svg></div>",
    "options": [
      {
        "text": "rotational symmetry of order \\(8\\)",
        "correct": true,
        "feedback": "Correct. The polygon has \\(8\\) sides and fits onto itself in \\(8\\) positions, so its order is \\(8\\)."
      },
      {
        "text": "rotational symmetry of order \\(16\\)",
        "correct": false,
        "feedback": "Chose rotational symmetry of order \\(16\\). Counted the \\(8\\) corners and the \\(8\\) sides together \\((8 + 8 = 16)\\); each position is counted once, so the order is \\(8\\).",
        "misconceptionId": "G7-ORDERROT:d2-B"
      },
      {
        "text": "rotational symmetry of order \\(1\\)",
        "correct": false,
        "feedback": "Chose rotational symmetry of order \\(1\\). Counted only the one marked turn; the polygon fits onto itself after each of \\(8\\) equal turns, so the order is \\(8\\).",
        "misconceptionId": "G7-ORDERROT:d2-C"
      },
      {
        "text": "rotational symmetry of order \\(4\\)",
        "correct": false,
        "feedback": "Chose rotational symmetry of order \\(4\\). Halved the number of sides \\((8 ÷ 2 = 4)\\) as if the shape matched itself only every other corner; it matches itself at every corner, so the order is \\(8\\).",
        "misconceptionId": "G7-ORDERROT:d2-D"
      }
    ],
    "backward": "No Stage 7 source covers the link between the sides and the order of rotation of a regular polygon; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-ORDERROT:d2-B",
        "description": "Chose rotational symmetry of order \\(16\\)",
        "rootCause": "Order of Rotational Symmetry Miscounted (Fits in a Full Turn) — Counted the \\(8\\) corners and the \\(8\\) sides together \\((8 + 8 = 16)\\); each position is counted once, so the order is \\(8\\).",
        "remediation": "The order counts how many times a shape fits onto itself in one full turn, including the full turn itself: order = 360° ÷ the smallest turn that fits. A shape that fits only after a full turn has order 1."
      },
      {
        "misconceptionId": "G7-ORDERROT:d2-C",
        "description": "Chose rotational symmetry of order \\(1\\)",
        "rootCause": "Order of Rotational Symmetry Miscounted (Fits in a Full Turn) — Counted only the one marked turn; the polygon fits onto itself after each of \\(8\\) equal turns, so the order is \\(8\\).",
        "remediation": "The order counts how many times a shape fits onto itself in one full turn, including the full turn itself: order = 360° ÷ the smallest turn that fits. A shape that fits only after a full turn has order 1."
      },
      {
        "misconceptionId": "G7-ORDERROT:d2-D",
        "description": "Chose rotational symmetry of order \\(4\\)",
        "rootCause": "Order of Rotational Symmetry Miscounted (Fits in a Full Turn) — Halved the number of sides \\((8 ÷ 2 = 4)\\) as if the shape matched itself only every other corner; it matches itself at every corner, so the order is \\(8\\).",
        "remediation": "The order counts how many times a shape fits onto itself in one full turn, including the full turn itself: order = 360° ÷ the smallest turn that fits. A shape that fits only after a full turn has order 1."
      }
    ]
  },
  {
    "itemId": "d3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Angles in quadrilaterals",
    "tier": "T",
    "question": "Kite ABCD has \\(AB = AD\\), \\(\\angle DAB = 112^{\\circ}\\) and \\(\\angle ABC = 78^{\\circ}\\). Which step is first wrong in finding ∠BCD? Step 1: \\(\\angle ADC = \\angle ABC = 78^{\\circ}\\). Step 2: \\(\\angle BCD = 360 − 112 − 78 = 170^{\\circ}\\). Step 3: So \\(\\angle BCD = 170^{\\circ}\\).",
    "options": [
      {
        "text": "Step 1: \\(\\angle ADC = \\angle ABC = 78^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose Step 1: \\(\\angle ADC = \\angle ABC = 78^{\\circ}\\). Took the equal angles of a kite to be the angles at A and C, so rejected the match of ∠ADC with ∠ABC. \\(AB = AD\\) makes the angles at B and D equal, so Step 1 holds.",
        "misconceptionId": "G7-QUADNAME:d3-A"
      },
      {
        "text": "Step 2: \\(\\angle BCD = 360 − 112 − 78 = 170^{\\circ}\\)",
        "correct": true,
        "feedback": "Correct. Step 2 takes away only three angles. \\(\\angle ADC = 78^{\\circ}\\) must come off too, so \\(\\angle BCD = 360 − 112 − 78 − 78 = 92^{\\circ}\\)."
      },
      {
        "text": "Step 3: So \\(\\angle BCD = 170^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose Step 3: So \\(\\angle BCD = 170^{\\circ}\\). Blamed the last line because it holds the final answer, and did not trace \\(170^{\\circ}\\) back to its working. Step 3 only repeats Step 2's value, so the first fault is in Step 2.",
        "misconceptionId": "G7-STEP:d3-C"
      },
      {
        "text": "No step is wrong in finding \\(\\angle BCD = 170^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose No step is wrong in finding \\(\\angle BCD = 170^{\\circ}\\). Checked only that \\(360 − 112 − 78 = 170\\) is true arithmetic and did not count the angles used. All four must come off \\(360\\): \\(360 − 112 − 78 − 78 = 92^{\\circ}\\).",
        "misconceptionId": "G7-COUNT:d3-D"
      }
    ],
    "backward": "No Stage 7 source covers checking written working on a kite's angles; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-QUADNAME:d3-A",
        "description": "Chose Step 1: \\(\\angle ADC = \\angle ABC = 78^{\\circ}\\)",
        "rootCause": "Quadrilateral Named From the Wrong Property (Parallel and Equal Sides) — Took the equal angles of a kite to be the angles at A and C, so rejected the match of ∠ADC with ∠ABC.",
        "remediation": "\\(AB = AD\\) makes the angles at B and D equal, so Step 1 holds."
      },
      {
        "misconceptionId": "G7-STEP:d3-C",
        "description": "Chose Step 3: So \\(\\angle BCD = 170^{\\circ}\\)",
        "rootCause": "Error Location Misidentified — Blamed the last line because it holds the final answer, and did not trace \\(170^{\\circ}\\) back to its working.",
        "remediation": "Step 3 only repeats Step 2's value, so the first fault is in Step 2."
      },
      {
        "misconceptionId": "G7-COUNT:d3-D",
        "description": "Chose No step is wrong in finding \\(\\angle BCD = 170^{\\circ}\\)",
        "rootCause": "Counting Off-By-One — Checked only that \\(360 − 112 − 78 = 170\\) is true arithmetic and did not count the angles used.",
        "remediation": "All four must come off \\(360\\): \\(360 − 112 − 78 − 78 = 92^{\\circ}\\)."
      }
    ]
  },
  {
    "itemId": "d4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Circles: circumference and pi",
    "tier": "H",
    "question": "Which step is first wrong in this circumference working for \\(r = 5\\) cm and \\({\\pi} = 3.14\\)? Step 1: \\(C = {\\pi} d\\). Step 2: \\(d = 5\\) cm. Step 3: \\(C = 3.14 × 5 = 15.7\\) cm. Step 4: So \\(C = 15.7\\) cm.",
    "options": [
      {
        "text": "Step 1: \\(C = {\\pi} d\\)",
        "correct": false,
        "feedback": "Chose Step 1: \\(C = {\\pi} d\\). Doubted the formula and wanted \\(2\\) \\({\\pi}\\) \\(r\\) instead, but \\(C = {\\pi} d\\) is correct because \\(d = 2\\) \\(r\\); the first wrong claim comes at Step 2.",
        "misconceptionId": "G7-STEP:d4-A"
      },
      {
        "text": "Step 3: \\(C = 3.14 × 5 = 15.7\\) cm",
        "correct": false,
        "feedback": "Chose Step 3: \\(C = 3.14 × 5 = 15.7\\) cm. Blamed the multiplication, but \\(3.14 × 5 = 15.7\\) is correct arithmetic; the fault is the \\(5\\) put in for \\(d\\) at Step 2.",
        "misconceptionId": "G7-STEP:d4-B"
      },
      {
        "text": "Step 2: \\(d = 5\\) cm",
        "correct": true,
        "feedback": "Correct. The radius is \\(5\\) cm, so the diameter is \\(2 × 5 = 10\\) cm, not \\(5\\) cm; Step 2 is the first wrong claim, and \\(C = 3.14 × 10 = 31.4\\) cm."
      },
      {
        "text": "No step is wrong",
        "correct": false,
        "feedback": "Chose No step is wrong. Accepted every line because the sums are tidy, but \\(d = 5\\) cm used the radius as the diameter; the diameter is \\(2 × 5 = 10\\) cm, so \\(C = 3.14 × 10 = 31.4\\) cm.",
        "misconceptionId": "G7-CIRCLE:d4-D"
      }
    ],
    "backward": "No Stage 7 source covers finding the first wrong step in a circumference working; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-STEP:d4-A",
        "description": "Chose Step 1: \\(C = {\\pi} d\\)",
        "rootCause": "Error Location Misidentified — Doubted the formula and wanted \\(2\\) \\({\\pi}\\) \\(r\\) instead, but \\(C = {\\pi} d\\) is correct because \\(d = 2\\) \\(r\\); the first wrong claim comes at Step 2.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G7-STEP:d4-B",
        "description": "Chose Step 3: \\(C = 3.14 × 5 = 15.7\\) cm",
        "rootCause": "Error Location Misidentified — Blamed the multiplication, but \\(3.14 × 5 = 15.7\\) is correct arithmetic; the fault is the \\(5\\) put in for \\(d\\) at Step 2.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G7-CIRCLE:d4-D",
        "description": "Chose No step is wrong",
        "rootCause": "Circle Parts Confused (Radius, Diameter, Chord) — Accepted every line because the sums are tidy, but \\(d = 5\\) cm used the radius as the diameter; the diameter is \\(2 × 5 = 10\\) cm, so \\(C = 3.14 × 10 = 31.4\\) cm.",
        "remediation": "A radius runs from the centre to the circle; a diameter goes right across through the centre and is twice the radius, the longest chord; a chord joins two points on the circle; a tangent touches it at one point."
      }
    ]
  },
  {
    "itemId": "d5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Line and rotational symmetry",
    "tier": "C",
    "question": "How many of a rectangle, parallelogram, kite and rhombus have order \\(2\\)?",
    "options": [
      {
        "text": "\\(4\\) shapes",
        "correct": false,
        "feedback": "Chose \\(4\\) shapes. Counted the kite because it has a line of symmetry; the kite fits onto itself in \\(1\\) position only, so it has order \\(1\\), not \\(2\\).",
        "misconceptionId": "G7-ORDERROT:d5-A"
      },
      {
        "text": "\\(3\\) shapes",
        "correct": true,
        "feedback": "Correct. The rectangle, the parallelogram and the rhombus each fit onto themselves after a half turn, so they have order \\(2\\); the kite has order \\(1\\). That is \\(3\\) shapes."
      },
      {
        "text": "\\(2\\) shapes",
        "correct": false,
        "feedback": "Chose \\(2\\) shapes. Counted the shapes with \\(2\\) lines of symmetry (the rectangle and the rhombus) and left out the parallelogram, which has no line but fits after a half turn.",
        "misconceptionId": "G7-LINESYM:d5-C"
      },
      {
        "text": "\\(1\\) shape",
        "correct": false,
        "feedback": "Chose \\(1\\) shape. Counted only the rectangle and took the slanted shapes to have no half turn; a parallelogram and a rhombus both fit after a half turn, so \\(3\\) shapes have order \\(2\\).",
        "misconceptionId": "G7-ORDERROT:d5-D"
      }
    ],
    "backward": "No Stage 7 source covers comparing the order of rotation of several quadrilaterals; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-ORDERROT:d5-A",
        "description": "Chose \\(4\\) shapes",
        "rootCause": "Order of Rotational Symmetry Miscounted (Fits in a Full Turn) — Counted the kite because it has a line of symmetry; the kite fits onto itself in \\(1\\) position only, so it has order \\(1\\), not \\(2\\).",
        "remediation": "The order counts how many times a shape fits onto itself in one full turn, including the full turn itself: order = 360° ÷ the smallest turn that fits. A shape that fits only after a full turn has order 1."
      },
      {
        "misconceptionId": "G7-LINESYM:d5-C",
        "description": "Chose \\(2\\) shapes",
        "rootCause": "Lines of Symmetry Miscounted (Folds That Match) — Counted the shapes with \\(2\\) lines of symmetry (the rectangle and the rhombus) and left out the parallelogram, which has no line but fits after a half turn.",
        "remediation": "A line of symmetry is a fold that lays one half exactly on the other. Test every fold through the centre: a regular polygon with n sides has n lines; a rectangle has 2; a parallelogram has none."
      },
      {
        "misconceptionId": "G7-ORDERROT:d5-D",
        "description": "Chose \\(1\\) shape",
        "rootCause": "Order of Rotational Symmetry Miscounted (Fits in a Full Turn) — Counted only the rectangle and took the slanted shapes to have no half turn; a parallelogram and a rhombus both fit after a half turn, so \\(3\\) shapes have order \\(2\\).",
        "remediation": "The order counts how many times a shape fits onto itself in one full turn, including the full turn itself: order = 360° ÷ the smallest turn that fits. A shape that fits only after a full turn has order 1."
      }
    ]
  },
  {
    "itemId": "d6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "3D shapes",
    "tier": "T",
    "question": "A pyramid has \\(5\\) vertices and \\(8\\) edges. Using \\(V − E + F = 2\\), which step is first wrong?",
    "options": [
      {
        "text": "Step 1: \\(5 − 8 + (\\square) = 2\\)",
        "correct": false,
        "feedback": "Chose Step 1: \\(5 − 8 + (\\square) = 2\\). Read the relation as \\(5 + 8 − (\\square) = 2\\), adding the edges to the vertices; the relation takes the edges away from the vertices, so \\(5 − 8 + (\\square) = 2\\) is right.",
        "misconceptionId": "G7-POLYNAME:d6-A"
      },
      {
        "text": "No step is wrong",
        "correct": false,
        "feedback": "Chose No step is wrong. Checked that each line follows from the one before and did not re-do \\(5 − 8\\); it is \\(−3\\), so Step 2 is wrong.",
        "misconceptionId": "G7-STEP:d6-B"
      },
      {
        "text": "Step 3: \\((\\square) = −1\\)",
        "correct": false,
        "feedback": "Chose Step 3: \\((\\square) = −1\\). Blamed the last line because \\(−1\\) faces is impossible; Step 3 only carries on \\(2 − 3 = −1\\) from Step 2, where \\(5 − 8\\) was written as \\(3\\) instead of \\(−3\\).",
        "misconceptionId": "G7-STEP:d6-C"
      },
      {
        "text": "Step 2: \\(5 − 8 = 3\\), so \\((\\square) = 2 − 3\\)",
        "correct": true,
        "feedback": "Correct. \\(5 − 8\\) is \\(−3\\), not \\(3\\), so \\(−3 + (\\square) = 2\\) and \\((\\square) = 2 + 3 = 5\\) faces."
      }
    ],
    "backward": "No Stage 7 source covers spotting the first wrong step in a use of \\(V\\) − E + F = \\(2\\); new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-POLYNAME:d6-A",
        "description": "Chose Step 1: \\(5 − 8 + (\\square) = 2\\)",
        "rootCause": "Polygon Named by the Wrong Number of Sides — Read the relation as \\(5 + 8 − (\\square) = 2\\), adding the edges to the vertices; the relation takes the edges away from the vertices, so \\(5 − 8 + (\\square) = 2\\) is right.",
        "remediation": "Tri 3, quad 4, penta 5, hexa 6, hepta 7, octa 8, nona 9, deca 10. A polygon is closed and every side is straight; regular means equal sides AND equal angles."
      },
      {
        "misconceptionId": "G7-STEP:d6-B",
        "description": "Chose No step is wrong",
        "rootCause": "Error Location Misidentified — Checked that each line follows from the one before and did not re-do \\(5 − 8\\); it is \\(−3\\), so Step 2 is wrong.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G7-STEP:d6-C",
        "description": "Chose Step 3: \\((\\square) = −1\\)",
        "rootCause": "Error Location Misidentified — Blamed the last line because \\(−1\\) faces is impossible; Step 3 only carries on \\(2 − 3 = −1\\) from Step 2, where \\(5 − 8\\) was written as \\(3\\) instead of \\(−3\\).",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      }
    ]
  },
  {
    "itemId": "d7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Quadrilaterals: types and properties",
    "tier": "S",
    "question": "ABCD is a kite. Find the length of CD.<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 275.464 382.499\" width=\"275.464\" height=\"382.499\" role=\"img\" aria-label=\"A quadrilateral ABCD; sides labelled: AB is 10 cm; BC is 16 cm; CD is x cm; AB and DA each marked with one tick; BC and CD each marked with two ticks. The figure is not drawn to scale.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A quadrilateral ABCD; sides labelled: AB is 10 cm; BC is 16 cm; CD is x cm; AB and DA each marked with one tick; BC and CD each marked with two ticks. The figure is not drawn to scale.</title>\n<polygon class=\"quad\" data-names=\"ABCD\" points=\"140.937,78.5 85.014,158.367 140.937,303.999 196.861,158.367\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<line class=\"tick\" x1=\"116.383\" y1=\"120.82\" x2=\"109.568\" y2=\"116.048\" stroke=\"#4b3317\" stroke-width=\"2\"/>\n<line class=\"tick\" x1=\"165.492\" y1=\"120.82\" x2=\"172.307\" y2=\"116.048\" stroke=\"#4b3317\" stroke-width=\"2\"/>\n<line class=\"tick\" x1=\"115.927\" y1=\"227.265\" x2=\"108.16\" y2=\"230.247\" stroke=\"#4b3317\" stroke-width=\"2\"/>\n<line class=\"tick\" x1=\"117.791\" y1=\"232.119\" x2=\"110.024\" y2=\"235.102\" stroke=\"#4b3317\" stroke-width=\"2\"/>\n<line class=\"tick\" x1=\"164.084\" y1=\"232.119\" x2=\"171.851\" y2=\"235.102\" stroke=\"#4b3317\" stroke-width=\"2\"/>\n<line class=\"tick\" x1=\"165.948\" y1=\"227.265\" x2=\"173.715\" y2=\"230.247\" stroke=\"#4b3317\" stroke-width=\"2\"/>\n<text class=\"side-label\" x=\"85.13\" y=\"98.936\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">10 cm</text>\n<text class=\"side-label\" x=\"80.19\" y=\"243.773\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">16 cm</text>\n<text class=\"side-label\" x=\"198.025\" y=\"242.367\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">x cm</text>\n<text class=\"vertex\" x=\"140.937\" y=\"65.5\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">A</text>\n<text class=\"vertex\" x=\"72.11\" y=\"156.784\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">B</text>\n<text class=\"vertex\" x=\"140.937\" y=\"316.999\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">C</text>\n<text class=\"vertex\" x=\"209.764\" y=\"156.784\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">D</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(16\\) cm",
        "correct": true,
        "feedback": "Correct. CD and CB meet at C and are marked as equal, so \\(CD = CB = 16\\) cm."
      },
      {
        "text": "\\(26\\) cm",
        "correct": false,
        "feedback": "Chose \\(26\\) cm. Added the two marked sides \\((10 + 16 = 26)\\), as if CD had to make up their total; CD is not a sum, it equals its neighbour CB, so \\(CD = 16\\) cm.",
        "misconceptionId": "G7-QUADANGLE:d7-B"
      },
      {
        "text": "\\(6\\) cm",
        "correct": false,
        "feedback": "Chose \\(6\\) cm. Subtracted the shorter marked side from the longer \\((16 − 10 = 6)\\), as if CD were the difference; CD equals its neighbour CB, so \\(CD = 16\\) cm.",
        "misconceptionId": "G7-OTHER:d7-C"
      },
      {
        "text": "\\(10\\) cm",
        "correct": false,
        "feedback": "Chose \\(10\\) cm. Took CD to equal AB, the side opposite it, as in a parallelogram; in a kite the equal sides are neighbours, so CD equals CB, which is \\(16\\) cm.",
        "misconceptionId": "G7-QUADNAME:d7-D"
      }
    ],
    "backward": "No Stage 7 source covers the equal neighbouring sides of a kite; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-QUADANGLE:d7-B",
        "description": "Chose \\(26\\) cm",
        "rootCause": "Quadrilateral Angle Sum Misused (Equal Angles and 360) — Added the two marked sides \\((10 + 16 = 26)\\), as if CD had to make up their total; CD is not a sum, it equals its neighbour CB, so \\(CD = 16\\) cm.",
        "remediation": "The angles of a quadrilateral add to 360°. Use the equal angles a shape has (kite, rhombus, parallelogram), then take the known angles from 360°."
      },
      {
        "misconceptionId": "G7-OTHER:d7-C",
        "description": "Chose \\(6\\) cm",
        "rootCause": "Not Yet Grouped (Grade 7) — Subtracted the shorter marked side from the longer \\((16 − 10 = 6)\\), as if CD were the difference; CD equals its neighbour CB, so \\(CD = 16\\) cm.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G7-QUADNAME:d7-D",
        "description": "Chose \\(10\\) cm",
        "rootCause": "Quadrilateral Named From the Wrong Property (Parallel and Equal Sides) — Took CD to equal AB, the side opposite it, as in a parallelogram; in a kite the equal sides are neighbours, so CD equals CB, which is \\(16\\) cm.",
        "remediation": "Trapezium: exactly one pair of parallel sides. Parallelogram: two pairs. Rhombus: four equal sides. Rectangle: four right angles. Square: both. Kite: two pairs of equal sides next to each other."
      }
    ]
  },
  {
    "itemId": "d8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Regular polygons",
    "tier": "C",
    "question": "A tile is a regular polygon that turns onto itself every \\(90^{\\circ}\\). A larger tile has \\(3\\) more sides. How many sides has it?",
    "options": [
      {
        "text": "\\(93\\) sides",
        "correct": false,
        "feedback": "Chose \\(93\\) sides. Added the \\(3\\) to the angle \\((90 + 3 = 93)\\) as if the angle were a number of sides; the first tile has \\(360 ÷ 90 = 4\\) sides, so the larger has \\(4 + 3 = 7\\).",
        "misconceptionId": "G7-COMPARE:d8-A"
      },
      {
        "text": "\\(4\\) sides",
        "correct": false,
        "feedback": "Chose \\(4\\) sides. Found the first tile's sides \\((360 ÷ 90 = 4)\\) and stopped; the larger tile has \\(3\\) more, so \\(4 + 3 = 7\\).",
        "misconceptionId": "G7-QUADANGLE:d8-B"
      },
      {
        "text": "\\(7\\) sides",
        "correct": true,
        "feedback": "Correct. The tile has \\(360 ÷ 90 = 4\\) sides, and the larger tile has \\(4 + 3 = 7\\) sides."
      },
      {
        "text": "\\(5\\) sides",
        "correct": false,
        "feedback": "Chose \\(5\\) sides. Divided a half turn by the angle \\((180 ÷ 90 = 2)\\) and added \\(3\\) \\((2 + 3 = 5)\\); the full turn gives \\(360 ÷ 90 = 4\\) sides, so \\(4 + 3 = 7\\).",
        "misconceptionId": "G7-ROTATE:d8-D"
      }
    ],
    "backward": "No Stage 7 source covers the polygon from its angle of rotation; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-COMPARE:d8-A",
        "description": "Chose \\(93\\) sides",
        "rootCause": "Values Not Actually Compared — Added the \\(3\\) to the angle \\((90 + 3 = 93)\\) as if the angle were a number of sides; the first tile has \\(360 ÷ 90 = 4\\) sides, so the larger has \\(4 + 3 = 7\\).",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
      },
      {
        "misconceptionId": "G7-QUADANGLE:d8-B",
        "description": "Chose \\(4\\) sides",
        "rootCause": "Quadrilateral Angle Sum Misused (Equal Angles and 360) — Found the first tile's sides \\((360 ÷ 90 = 4)\\) and stopped; the larger tile has \\(3\\) more, so \\(4 + 3 = 7\\).",
        "remediation": "The angles of a quadrilateral add to 360°. Use the equal angles a shape has (kite, rhombus, parallelogram), then take the known angles from 360°."
      },
      {
        "misconceptionId": "G7-ROTATE:d8-D",
        "description": "Chose \\(5\\) sides",
        "rootCause": "Rotation Turned the Wrong Way or About the Wrong Centre — Divided a half turn by the angle \\((180 ÷ 90 = 2)\\) and added \\(3\\) \\((2 + 3 = 5)\\); the full turn gives \\(360 ÷ 90 = 4\\) sides, so \\(4 + 3 = 7\\).",
        "remediation": "Clockwise follows a clock's hands. About the origin, a quarter turn clockwise sends (x, y) to (y, −x), anticlockwise to (−y, x), and a half turn to (−x, −y). About a vertex, turn the steps from that vertex."
      }
    ]
  },
  {
    "itemId": "d9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Angles in quadrilaterals",
    "tier": "H",
    "question": "In parallelogram ABCD, ∠DAB is \\((4x − 18)\\)° and ∠BCD is \\((2x + 14)\\)°. Find ∠ABC.",
    "options": [
      {
        "text": "\\(46^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(46^{\\circ}\\). Found \\(x = 16\\) and \\(\\angle DAB = 4 × 16 − 18 = 46^{\\circ}\\), and gave it. ∠ABC is adjacent to ∠DAB, so \\(\\angle ABC = 180 − 46 = 134^{\\circ}\\).",
        "misconceptionId": "G7-OTHER:d9-A"
      },
      {
        "text": "\\(134^{\\circ}\\)",
        "correct": true,
        "feedback": "Correct. Opposite angles are equal: \\(4x − 18 = 2x + 14\\), so \\(2x = 32\\) and \\(x = 16\\); \\(\\angle DAB = 4 × 16 − 18 = 46^{\\circ}\\), and \\(\\angle ABC = 180 − 46 = 134^{\\circ}\\)."
      },
      {
        "text": "\\(16^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(16^{\\circ}\\). Found \\(x = 16\\) and gave it as the angle. \\(x\\) is only the letter; \\(\\angle DAB = 46^{\\circ}\\) and \\(\\angle ABC = 180 − 46 = 134^{\\circ}\\).",
        "misconceptionId": "G7-XNOTANGLE:d9-C"
      },
      {
        "text": "\\(136^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(136^{\\circ}\\). Added a right angle to ∠DAB, \\(46 + 90 = 136^{\\circ}\\), mixing up \\(90^{\\circ}\\) and \\(180^{\\circ}\\). Adjacent angles of a parallelogram add to \\(180^{\\circ}\\), so \\(\\angle ABC = 180 − 46 = 134^{\\circ}\\).",
        "misconceptionId": "G7-QUADNAME:d9-D"
      }
    ],
    "backward": "No Stage 7 source covers a parallelogram angle found through an equation in \\(x\\); new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-OTHER:d9-A",
        "description": "Chose \\(46^{\\circ}\\)",
        "rootCause": "Not Yet Grouped (Grade 7) — Found \\(x = 16\\) and \\(\\angle DAB = 4 × 16 − 18 = 46^{\\circ}\\), and gave it. ∠ABC is adjacent to ∠DAB, so \\(\\angle ABC = 180 − 46 = 134^{\\circ}\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G7-XNOTANGLE:d9-C",
        "description": "Chose \\(16^{\\circ}\\)",
        "rootCause": "Wrong Value Reported (Solved for x Only) — Found \\(x = 16\\) and gave it as the angle.",
        "remediation": "\\(x\\) is only the letter; \\(\\angle DAB = 46^{\\circ}\\) and \\(\\angle ABC = 180 − 46 = 134^{\\circ}\\)."
      },
      {
        "misconceptionId": "G7-QUADNAME:d9-D",
        "description": "Chose \\(136^{\\circ}\\)",
        "rootCause": "Quadrilateral Named From the Wrong Property (Parallel and Equal Sides) — Added a right angle to ∠DAB, \\(46 + 90 = 136^{\\circ}\\), mixing up \\(90^{\\circ}\\) and \\(180^{\\circ}\\).",
        "remediation": "Adjacent angles of a parallelogram add to \\(180^{\\circ}\\), so \\(\\angle ABC = 180 − 46 = 134^{\\circ}\\)."
      }
    ]
  },
  {
    "itemId": "d10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Circles: circumference and pi",
    "tier": "T",
    "question": "\\({\\pi} = \\frac{22}{7}\\). A semicircle has \\(r = 14\\) cm. Find its perimeter.",
    "options": [
      {
        "text": "perimeter \\(72\\) cm",
        "correct": true,
        "feedback": "Correct. The diameter is \\(2 × 14 = 28\\) cm, the curved half is \\(22 ÷ 7 × 28 ÷ 2 = 44\\) cm, and the straight side is \\(28\\) cm, so the perimeter is \\(44 + 28 = 72\\) cm."
      },
      {
        "text": "perimeter \\(44\\) cm",
        "correct": false,
        "feedback": "Chose perimeter \\(44\\) cm. Found the curved half only, \\(22 ÷ 7 × 28 ÷ 2 = 44\\), and left out the straight diameter side; the perimeter is \\(44 + 28 = 72\\) cm.",
        "misconceptionId": "G7-CIRCLE:d10-B"
      },
      {
        "text": "perimeter \\(116\\) cm",
        "correct": false,
        "feedback": "Chose perimeter \\(116\\) cm. Used the whole circle, \\(22 ÷ 7 × 28 = 88\\), and added the diameter, \\(88 + 28 = 116\\); a semicircle has only half the circle, \\(44\\) cm, so the perimeter is \\(72\\) cm.",
        "misconceptionId": "G7-CIRCLE:d10-C"
      },
      {
        "text": "perimeter \\(58\\) cm",
        "correct": false,
        "feedback": "Chose perimeter \\(58\\) cm. Added the radius for the straight side, \\(44 + 14 = 58\\), but the straight side of a semicircle is the whole diameter, \\(28\\) cm: \\(44 + 28 = 72\\) cm.",
        "misconceptionId": "G7-CIRCLE:d10-D"
      }
    ],
    "backward": "No Stage 7 source covers the perimeter of a semicircle; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-CIRCLE:d10-B",
        "description": "Chose perimeter \\(44\\) cm",
        "rootCause": "Circle Parts Confused (Radius, Diameter, Chord) — Found the curved half only, \\(22 ÷ 7 × 28 ÷ 2 = 44\\), and left out the straight diameter side; the perimeter is \\(44 + 28 = 72\\) cm.",
        "remediation": "A radius runs from the centre to the circle; a diameter goes right across through the centre and is twice the radius, the longest chord; a chord joins two points on the circle; a tangent touches it at one point."
      },
      {
        "misconceptionId": "G7-CIRCLE:d10-C",
        "description": "Chose perimeter \\(116\\) cm",
        "rootCause": "Circle Parts Confused (Radius, Diameter, Chord) — Used the whole circle, \\(22 ÷ 7 × 28 = 88\\), and added the diameter, \\(88 + 28 = 116\\); a semicircle has only half the circle, \\(44\\) cm, so the perimeter is \\(72\\) cm.",
        "remediation": "A radius runs from the centre to the circle; a diameter goes right across through the centre and is twice the radius, the longest chord; a chord joins two points on the circle; a tangent touches it at one point."
      },
      {
        "misconceptionId": "G7-CIRCLE:d10-D",
        "description": "Chose perimeter \\(58\\) cm",
        "rootCause": "Circle Parts Confused (Radius, Diameter, Chord) — Added the radius for the straight side, \\(44 + 14 = 58\\), but the straight side of a semicircle is the whole diameter, \\(28\\) cm: \\(44 + 28 = 72\\) cm.",
        "remediation": "A radius runs from the centre to the circle; a diameter goes right across through the centre and is twice the radius, the longest chord; a chord joins two points on the circle; a tangent touches it at one point."
      }
    ]
  },
  {
    "itemId": "d11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Line and rotational symmetry",
    "tier": "C",
    "question": "How many of the three dashed lines are lines of symmetry?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 367.691 310.57\" width=\"367.691\" height=\"310.57\" role=\"img\" aria-label=\"A rhombus ABCD with four sides; a dashed line through A and C; a second dashed line through the midpoint of AB and the midpoint of CD; a third dashed line through B and D.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A rhombus ABCD with four sides; a dashed line through A and C; a second dashed line through the midpoint of AB and the midpoint of CD; a third dashed line through B and D.</title>\n<polygon class=\"shape\" data-names=\"ABCD\" points=\"79.168,228.581 235.168,228.581 288.523,81.989 132.523,81.989\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<line class=\"mirror\" x1=\"60\" y1=\"242.003\" x2=\"307.691\" y2=\"68.567\" stroke=\"#bb7125\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<line class=\"mirror\" x1=\"149.165\" y1=\"250.57\" x2=\"218.527\" y2=\"60\" stroke=\"#bb7125\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<line class=\"mirror\" x1=\"248.59\" y1=\"247.749\" x2=\"119.102\" y2=\"62.821\" stroke=\"#bb7125\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<text class=\"vertex\" x=\"77.2\" y=\"243.6\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">A</text>\n<text class=\"vertex\" x=\"250.2\" y=\"226.6\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">B</text>\n<text class=\"vertex\" x=\"290.5\" y=\"67\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">C</text>\n<text class=\"vertex\" x=\"117.5\" y=\"84\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">D</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(3\\) of the \\(3\\) dashed lines",
        "correct": false,
        "feedback": "Chose \\(3\\) of the \\(3\\) dashed lines. Took the line through the midpoints of AB and CD as a mirror line like the diagonals; folding along it does not match the halves, so only \\(2\\) lines count.",
        "misconceptionId": "G7-LINESYM:d11-A"
      },
      {
        "text": "\\(1\\) of the \\(3\\) dashed lines",
        "correct": false,
        "feedback": "Chose \\(1\\) of the \\(3\\) dashed lines. Accepted only the line through A and C and rejected the line through B and D because it is shorter; both diagonals fold the halves together, so \\(2\\) lines count.",
        "misconceptionId": "G7-LINESYM:d11-B"
      },
      {
        "text": "\\(0\\) of the \\(3\\) dashed lines",
        "correct": false,
        "feedback": "Chose \\(0\\) of the \\(3\\) dashed lines. Took the slanted shape to have no fold at all; the two diagonals each fold the halves together, so \\(2\\) lines count.",
        "misconceptionId": "G7-LINESYM:d11-C"
      },
      {
        "text": "\\(2\\) of the \\(3\\) dashed lines",
        "correct": true,
        "feedback": "Correct. Folding along the line through A and C matches the halves, and so does the line through B and D, but the line through the midpoints of AB and CD does not: \\(2\\) of the \\(3\\)."
      }
    ],
    "backward": "Reflective symmetry and the order of rotational symmetry of 2D shapes, from Stage 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-LINESYM:d11-A",
        "description": "Chose \\(3\\) of the \\(3\\) dashed lines",
        "rootCause": "Lines of Symmetry Miscounted (Folds That Match) — Took the line through the midpoints of AB and CD as a mirror line like the diagonals; folding along it does not match the halves, so only \\(2\\) lines count.",
        "remediation": "A line of symmetry is a fold that lays one half exactly on the other. Test every fold through the centre: a regular polygon with n sides has n lines; a rectangle has 2; a parallelogram has none."
      },
      {
        "misconceptionId": "G7-LINESYM:d11-B",
        "description": "Chose \\(1\\) of the \\(3\\) dashed lines",
        "rootCause": "Lines of Symmetry Miscounted (Folds That Match) — Accepted only the line through A and C and rejected the line through B and D because it is shorter; both diagonals fold the halves together, so \\(2\\) lines count.",
        "remediation": "A line of symmetry is a fold that lays one half exactly on the other. Test every fold through the centre: a regular polygon with n sides has n lines; a rectangle has 2; a parallelogram has none."
      },
      {
        "misconceptionId": "G7-LINESYM:d11-C",
        "description": "Chose \\(0\\) of the \\(3\\) dashed lines",
        "rootCause": "Lines of Symmetry Miscounted (Folds That Match) — Took the slanted shape to have no fold at all; the two diagonals each fold the halves together, so \\(2\\) lines count.",
        "remediation": "A line of symmetry is a fold that lays one half exactly on the other. Test every fold through the centre: a regular polygon with n sides has n lines; a rectangle has 2; a parallelogram has none."
      }
    ]
  },
  {
    "itemId": "d12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "3D shapes",
    "tier": "S",
    "question": "Using \\(V − E + F = 2\\), which solid has its counts right?",
    "options": [
      {
        "text": "a square pyramid with \\(5\\) vertices, \\(8\\) edges and \\(4\\) faces",
        "correct": false,
        "feedback": "Chose a square pyramid with \\(5\\) vertices, \\(8\\) edges and \\(4\\) faces. Counted the \\(4\\) triangles and forgot the square base; \\(5 − 8 + 4 = 1\\), not \\(2\\), because a square pyramid has \\(5\\) faces.",
        "misconceptionId": "G7-SOLIDPARTS:d12-A"
      },
      {
        "text": "a triangular prism with \\(6\\) vertices, \\(9\\) edges and \\(3\\) faces",
        "correct": false,
        "feedback": "Chose a triangular prism with \\(6\\) vertices, \\(9\\) edges and \\(3\\) faces. Counted only the \\(3\\) rectangles and forgot the two triangular ends; \\(6 − 9 + 3 = 0\\), not \\(2\\), because a triangular prism has \\(5\\) faces.",
        "misconceptionId": "G7-QUADNAME:d12-B"
      },
      {
        "text": "a cube with \\(8\\) vertices, \\(12\\) edges and \\(6\\) faces",
        "correct": true,
        "feedback": "Correct. \\(8 − 12 + 6 = 2\\), so these counts fit the relation."
      },
      {
        "text": "a cuboid with \\(8\\) vertices, \\(12\\) edges and \\(8\\) faces",
        "correct": false,
        "feedback": "Chose a cuboid with \\(8\\) vertices, \\(12\\) edges and \\(8\\) faces. Copied the \\(8\\) vertices as the number of faces; \\(8 − 12 + 8 = 4\\), not \\(2\\), because a cuboid has \\(6\\) faces.",
        "misconceptionId": "G7-POLYNAME:d12-D"
      }
    ],
    "backward": "No Stage 7 source covers testing the counts of a solid with \\(V − E + F = 2\\); new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-SOLIDPARTS:d12-A",
        "description": "Chose a square pyramid with \\(5\\) vertices, \\(8\\) edges and \\(4\\) faces",
        "rootCause": "Faces, Edges and Vertices Confused (3D Shapes) — Counted the \\(4\\) triangles and forgot the square base; \\(5 − 8 + 4 = 1\\), not \\(2\\), because a square pyramid has \\(5\\) faces.",
        "remediation": "A face is a flat surface, an edge is where two faces meet, a vertex is a corner where edges meet. A cuboid has 6 faces, 12 edges, 8 vertices."
      },
      {
        "misconceptionId": "G7-QUADNAME:d12-B",
        "description": "Chose a triangular prism with \\(6\\) vertices, \\(9\\) edges and \\(3\\) faces",
        "rootCause": "Quadrilateral Named From the Wrong Property (Parallel and Equal Sides) — Counted only the \\(3\\) rectangles and forgot the two triangular ends; \\(6 − 9 + 3 = 0\\), not \\(2\\), because a triangular prism has \\(5\\) faces.",
        "remediation": "Trapezium: exactly one pair of parallel sides. Parallelogram: two pairs. Rhombus: four equal sides. Rectangle: four right angles. Square: both. Kite: two pairs of equal sides next to each other."
      },
      {
        "misconceptionId": "G7-POLYNAME:d12-D",
        "description": "Chose a cuboid with \\(8\\) vertices, \\(12\\) edges and \\(8\\) faces",
        "rootCause": "Polygon Named by the Wrong Number of Sides — Copied the \\(8\\) vertices as the number of faces; \\(8 − 12 + 8 = 4\\), not \\(2\\), because a cuboid has \\(6\\) faces.",
        "remediation": "Tri 3, quad 4, penta 5, hexa 6, hepta 7, octa 8, nona 9, deca 10. A polygon is closed and every side is straight; regular means equal sides AND equal angles."
      }
    ]
  },
  {
    "itemId": "d13",
    "order": 13,
    "cluster": "C1",
    "clusterName": "Quadrilaterals: types and properties",
    "tier": "H",
    "question": "Exactly how many of trapezium, kite, parallelogram, rhombus, rectangle, square must have equal diagonals?",
    "options": [
      {
        "text": "Exactly one: the rectangle",
        "correct": false,
        "feedback": "Chose Exactly one: the rectangle. Counted the rectangle alone and left out the square; every square is a rectangle, so it keeps the equal diagonals and makes \\(2\\).",
        "misconceptionId": "G7-QUADNAME:d13-A"
      },
      {
        "text": "Exactly three: the rectangle, the square and the rhombus",
        "correct": false,
        "feedback": "Chose Exactly three: the rectangle, the square and the rhombus. Added the rhombus because its four sides are equal, treating equal sides as equal diagonals; a rhombus that leans has one long and one short diagonal.",
        "misconceptionId": "G7-QUADNAME:d13-B"
      },
      {
        "text": "Exactly two: the rectangle and the square",
        "correct": true,
        "feedback": "Correct. Test each shape: the rectangle has equal diagonals, and the square, a special rectangle, keeps them; the trapezium, kite, parallelogram and rhombus need not have equal diagonals, so exactly \\(2\\) shapes."
      },
      {
        "text": "Exactly four: the parallelogram, the rhombus, the rectangle and the square",
        "correct": false,
        "feedback": "Chose Exactly four: the parallelogram, the rhombus, the rectangle and the square. Counted every shape whose diagonals bisect each other, taking 'bisect' to mean 'equal'; a leaning parallelogram or rhombus has unequal diagonals.",
        "misconceptionId": "G7-QUADNAME:d13-D"
      }
    ],
    "backward": "No Stage 7 source covers counting the shapes that have a diagonal property; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-QUADNAME:d13-A",
        "description": "Chose Exactly one: the rectangle",
        "rootCause": "Quadrilateral Named From the Wrong Property (Parallel and Equal Sides) — Counted the rectangle alone and left out the square; every square is a rectangle, so it keeps the equal diagonals and makes \\(2\\).",
        "remediation": "Trapezium: exactly one pair of parallel sides. Parallelogram: two pairs. Rhombus: four equal sides. Rectangle: four right angles. Square: both. Kite: two pairs of equal sides next to each other."
      },
      {
        "misconceptionId": "G7-QUADNAME:d13-B",
        "description": "Chose Exactly three: the rectangle, the square and the rhombus",
        "rootCause": "Quadrilateral Named From the Wrong Property (Parallel and Equal Sides) — Added the rhombus because its four sides are equal, treating equal sides as equal diagonals; a rhombus that leans has one long and one short diagonal.",
        "remediation": "Trapezium: exactly one pair of parallel sides. Parallelogram: two pairs. Rhombus: four equal sides. Rectangle: four right angles. Square: both. Kite: two pairs of equal sides next to each other."
      },
      {
        "misconceptionId": "G7-QUADNAME:d13-D",
        "description": "Chose Exactly four: the parallelogram, the rhombus, the rectangle and the square",
        "rootCause": "Quadrilateral Named From the Wrong Property (Parallel and Equal Sides) — Counted every shape whose diagonals bisect each other, taking 'bisect' to mean 'equal'; a leaning parallelogram or rhombus has unequal diagonals.",
        "remediation": "Trapezium: exactly one pair of parallel sides. Parallelogram: two pairs. Rhombus: four equal sides. Rectangle: four right angles. Square: both. Kite: two pairs of equal sides next to each other."
      }
    ]
  },
  {
    "itemId": "d14",
    "order": 14,
    "cluster": "C4",
    "clusterName": "Regular polygons",
    "tier": "T",
    "question": "A regular polygon has \\(8\\) mirror lines. Which step is first wrong? Step 1: Mirror lines equal sides, so it has \\(8\\) sides. Step 2: The order equals the sides, so the order is \\(8\\). Step 3: The angle of rotation is \\(360 ÷ 8 = 45^{\\circ}\\).",
    "options": [
      {
        "text": "No step is wrong: \\(360 ÷ 8 = 45^{\\circ}\\)",
        "correct": true,
        "feedback": "Correct. Mirror lines, sides and order are equal, so each is \\(8\\), and the angle of rotation is \\(360 ÷ 8 = 45^{\\circ}\\); every step is right."
      },
      {
        "text": "Step 2: the order equals the sides, so the order is \\(8\\)",
        "correct": false,
        "feedback": "Chose Step 2: the order equals the sides, so the order is \\(8\\). Gave the order as \\(360 ÷ 8 = 45\\), mixing it with the angle; the order counts positions and equals the sides, so \\(8\\) is right.",
        "misconceptionId": "G7-ORDERROT:d14-B"
      },
      {
        "text": "Step 3: the angle of rotation is \\(360 ÷ 8 = 45^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose Step 3: the angle of rotation is \\(360 ÷ 8 = 45^{\\circ}\\). Used a half turn instead \\((180 ÷ 8 = 22.5)\\); the angle of rotation shares the full \\(360^{\\circ}\\), so \\(360 ÷ 8 = 45\\) is right.",
        "misconceptionId": "G7-ROTATE:d14-C"
      },
      {
        "text": "Step 1: mirror lines equal sides, so it has \\(8\\) sides",
        "correct": false,
        "feedback": "Chose Step 1: mirror lines equal sides, so it has \\(8\\) sides. Took the mirror lines as half the sides, giving \\(16\\) sides; a regular polygon has one mirror line for each side, so \\(8\\) sides is right.",
        "misconceptionId": "G7-LINESYM:d14-D"
      }
    ],
    "backward": "No Stage 7 source covers the first wrong step in an argument about a regular polygon; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-ORDERROT:d14-B",
        "description": "Chose Step 2: the order equals the sides, so the order is \\(8\\)",
        "rootCause": "Order of Rotational Symmetry Miscounted (Fits in a Full Turn) — Gave the order as \\(360 ÷ 8 = 45\\), mixing it with the angle; the order counts positions and equals the sides, so \\(8\\) is right.",
        "remediation": "The order counts how many times a shape fits onto itself in one full turn, including the full turn itself: order = 360° ÷ the smallest turn that fits. A shape that fits only after a full turn has order 1."
      },
      {
        "misconceptionId": "G7-ROTATE:d14-C",
        "description": "Chose Step 3: the angle of rotation is \\(360 ÷ 8 = 45^{\\circ}\\)",
        "rootCause": "Rotation Turned the Wrong Way or About the Wrong Centre — Used a half turn instead \\((180 ÷ 8 = 22.5)\\); the angle of rotation shares the full \\(360^{\\circ}\\), so \\(360 ÷ 8 = 45\\) is right.",
        "remediation": "Clockwise follows a clock's hands. About the origin, a quarter turn clockwise sends (x, y) to (y, −x), anticlockwise to (−y, x), and a half turn to (−x, −y). About a vertex, turn the steps from that vertex."
      },
      {
        "misconceptionId": "G7-LINESYM:d14-D",
        "description": "Chose Step 1: mirror lines equal sides, so it has \\(8\\) sides",
        "rootCause": "Lines of Symmetry Miscounted (Folds That Match) — Took the mirror lines as half the sides, giving \\(16\\) sides; a regular polygon has one mirror line for each side, so \\(8\\) sides is right.",
        "remediation": "A line of symmetry is a fold that lays one half exactly on the other. Test every fold through the centre: a regular polygon with n sides has n lines; a rectangle has 2; a parallelogram has none."
      }
    ]
  },
  {
    "itemId": "d15",
    "order": 15,
    "cluster": "C2",
    "clusterName": "Angles in quadrilaterals",
    "tier": "C",
    "question": "In quadrilateral ABCD, \\(\\angle DAB = 58^{\\circ}\\), \\(\\angle ABC = \\angle DAB + 18^{\\circ}\\) and \\(\\angle BCD = 2 × \\angle DAB\\). Find ∠CDA.",
    "options": [
      {
        "text": "\\(128^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(128^{\\circ}\\). Left out the \\(18\\) for ∠ABC, \\(360 − 58 − 58 − 116 = 128^{\\circ}\\). \\(\\angle ABC = 58 + 18 = 76^{\\circ}\\), so \\(\\angle CDA = 360 − 58 − 76 − 116 = 110^{\\circ}\\).",
        "misconceptionId": "G7-INCOMPLETE:d15-A"
      },
      {
        "text": "\\(250^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(250^{\\circ}\\). Added the three known angles, \\(58 + 76 + 116 = 250^{\\circ}\\), and stopped. ∠CDA is what is left of \\(360^{\\circ}\\): \\(360 − 250 = 110^{\\circ}\\).",
        "misconceptionId": "G7-QUADANGLE:d15-B"
      },
      {
        "text": "\\(166^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(166^{\\circ}\\). Read twice as plus \\(2\\), so \\(\\angle BCD = 58 + 2 = 60^{\\circ}\\) and \\(360 − 58 − 76 − 60 = 166^{\\circ}\\). Twice means times \\(2\\): \\(\\angle BCD = 116^{\\circ}\\), so \\(\\angle CDA = 360 − 58 − 76 − 116 = 110^{\\circ}\\).",
        "misconceptionId": "G7-DOUBLE:d15-C"
      },
      {
        "text": "\\(110^{\\circ}\\)",
        "correct": true,
        "feedback": "Correct. \\(\\angle ABC = 58 + 18 = 76^{\\circ}\\) and \\(\\angle BCD = 2 × 58 = 116^{\\circ}\\), so \\(\\angle CDA = 360 − 58 − 76 − 116 = 110^{\\circ}\\)."
      }
    ],
    "backward": "No Stage 7 source covers a fourth angle when three angles are given by comparison; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-INCOMPLETE:d15-A",
        "description": "Chose \\(128^{\\circ}\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Left out the \\(18\\) for ∠ABC, \\(360 − 58 − 58 − 116 = 128^{\\circ}\\).",
        "remediation": "\\(\\angle ABC = 58 + 18 = 76^{\\circ}\\), so \\(\\angle CDA = 360 − 58 − 76 − 116 = 110^{\\circ}\\)."
      },
      {
        "misconceptionId": "G7-QUADANGLE:d15-B",
        "description": "Chose \\(250^{\\circ}\\)",
        "rootCause": "Quadrilateral Angle Sum Misused (Equal Angles and 360) — Added the three known angles, \\(58 + 76 + 116 = 250^{\\circ}\\), and stopped. ∠CDA is what is left of \\(360^{\\circ}\\): \\(360 − 250 = 110^{\\circ}\\).",
        "remediation": "The angles of a quadrilateral add to 360°. Use the equal angles a shape has (kite, rhombus, parallelogram), then take the known angles from 360°."
      },
      {
        "misconceptionId": "G7-DOUBLE:d15-C",
        "description": "Chose \\(166^{\\circ}\\)",
        "rootCause": "Number Counted Twice or Left Out — Read twice as plus \\(2\\), so \\(\\angle BCD = 58 + 2 = 60^{\\circ}\\) and \\(360 − 58 − 76 − 60 = 166^{\\circ}\\).",
        "remediation": "Twice means times \\(2\\): \\(\\angle BCD = 116^{\\circ}\\), so \\(\\angle CDA = 360 − 58 − 76 − 116 = 110^{\\circ}\\)."
      }
    ]
  },
  {
    "itemId": "d16",
    "order": 16,
    "cluster": "C5",
    "clusterName": "Circles: circumference and pi",
    "tier": "S",
    "question": "\\({\\pi} = \\frac{22}{7}\\). A circle has \\(r = 21\\) cm. Find its circumference.",
    "options": [
      {
        "text": "\\(66\\) cm",
        "correct": false,
        "feedback": "Chose \\(66\\) cm. Wrote \\(2\\) \\({\\pi}\\) \\(r\\) as \\({\\pi}\\) \\(r\\), \\(22 ÷ 7 × 21 = 66\\), but the circumference is twice that: \\(2 × 22 ÷ 7 × 21 = 132\\) cm.",
        "misconceptionId": "G7-DOUBLE:d16-A"
      },
      {
        "text": "\\(132\\) cm",
        "correct": true,
        "feedback": "Correct. \\(C = 2 {\\pi} r = 2 × 22 ÷ 7 × 21 = 132\\) cm."
      },
      {
        "text": "\\(264\\) cm",
        "correct": false,
        "feedback": "Chose \\(264\\) cm. Doubled the radius to \\(42\\) cm and then still used \\(2\\) \\({\\pi}\\), \\(2 × 22 ÷ 7 × 42 = 264\\), but with the diameter \\(42\\) cm it is \\(C = {\\pi} d = 22 ÷ 7 × 42 = 132\\) cm.",
        "misconceptionId": "G7-CIRCLE:d16-C"
      },
      {
        "text": "\\(126\\) cm",
        "correct": false,
        "feedback": "Chose \\(126\\) cm. Took \\({\\pi}\\) as \\(3\\) and ignored the stated value, \\(2 × 3 × 21 = 126\\), but \\({\\pi} = \\frac{22}{7}\\) here: \\(2 × 22 ÷ 7 × 21 = 132\\) cm.",
        "misconceptionId": "G7-INCOMPLETE:d16-D"
      }
    ],
    "backward": "No Stage 7 source covers the circumference from the radius with \\({\\pi}\\); new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-DOUBLE:d16-A",
        "description": "Chose \\(66\\) cm",
        "rootCause": "Number Counted Twice or Left Out — Wrote \\(2\\) \\({\\pi}\\) \\(r\\) as \\({\\pi}\\) \\(r\\), \\(22 ÷ 7 × 21 = 66\\), but the circumference is twice that: \\(2 × 22 ÷ 7 × 21 = 132\\) cm.",
        "remediation": "Tick each number as you use it, so every number is used exactly once."
      },
      {
        "misconceptionId": "G7-CIRCLE:d16-C",
        "description": "Chose \\(264\\) cm",
        "rootCause": "Circle Parts Confused (Radius, Diameter, Chord) — Doubled the radius to \\(42\\) cm and then still used \\(2\\) \\({\\pi}\\), \\(2 × 22 ÷ 7 × 42 = 264\\), but with the diameter \\(42\\) cm it is \\(C = {\\pi} d = 22 ÷ 7 × 42 = 132\\) cm.",
        "remediation": "A radius runs from the centre to the circle; a diameter goes right across through the centre and is twice the radius, the longest chord; a chord joins two points on the circle; a tangent touches it at one point."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:d16-D",
        "description": "Chose \\(126\\) cm",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Took \\({\\pi}\\) as \\(3\\) and ignored the stated value, \\(2 × 3 × 21 = 126\\), but \\({\\pi} = \\frac{22}{7}\\) here: \\(2 × 22 ÷ 7 × 21 = 132\\) cm.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "d17",
    "order": 17,
    "cluster": "C3",
    "clusterName": "Line and rotational symmetry",
    "tier": "H",
    "question": "A pattern fits after a turn of \\(36^{\\circ}\\) and no smaller turn. First wrong step? Step 1: The order is the full turn divided by the angle. Step 2: \\(180 ÷ 36 = 5\\), so the order is \\(5\\). Step 3: So the pattern fits in \\(5\\) positions.",
    "options": [
      {
        "text": "Step 2: \\(180 ÷ 36 = 5\\), so the order is \\(5\\)",
        "correct": true,
        "feedback": "Correct. The full turn is \\(360^{\\circ}\\), not \\(180^{\\circ}\\), so the order is \\(360 ÷ 36 = 10\\), not \\(180 ÷ 36 = 5\\)."
      },
      {
        "text": "Step 1: the order is the full turn divided by the angle",
        "correct": false,
        "feedback": "Chose Step 1: the order is the full turn divided by the angle. Doubted the rule, thinking the order should be the angle divided by the full turn; the rule is right, and the slip comes later.",
        "misconceptionId": "G7-ORDERROT:d17-B"
      },
      {
        "text": "No step is wrong",
        "correct": false,
        "feedback": "Chose No step is wrong. Trusted Step 2 because \\(180 ÷ 36 = 5\\) is a true division; but the full turn is \\(360^{\\circ}\\), so the order is \\(360 ÷ 36 = 10\\).",
        "misconceptionId": "G7-STEP:d17-C"
      },
      {
        "text": "Step 3: the pattern fits in \\(5\\) positions",
        "correct": false,
        "feedback": "Chose Step 3: the pattern fits in \\(5\\) positions. Blamed the last line because it ends on a small number; it only repeats Step 2, so the slip is earlier: \\(360 ÷ 36 = 10\\).",
        "misconceptionId": "G7-STEP:d17-D"
      }
    ],
    "backward": "No Stage 7 source covers finding the first wrong step in an order found from an angle of rotation; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-ORDERROT:d17-B",
        "description": "Chose Step 1: the order is the full turn divided by the angle",
        "rootCause": "Order of Rotational Symmetry Miscounted (Fits in a Full Turn) — Doubted the rule, thinking the order should be the angle divided by the full turn; the rule is right, and the slip comes later.",
        "remediation": "The order counts how many times a shape fits onto itself in one full turn, including the full turn itself: order = 360° ÷ the smallest turn that fits. A shape that fits only after a full turn has order 1."
      },
      {
        "misconceptionId": "G7-STEP:d17-C",
        "description": "Chose No step is wrong",
        "rootCause": "Error Location Misidentified — Trusted Step 2 because \\(180 ÷ 36 = 5\\) is a true division; but the full turn is \\(360^{\\circ}\\), so the order is \\(360 ÷ 36 = 10\\).",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G7-STEP:d17-D",
        "description": "Chose Step 3: the pattern fits in \\(5\\) positions",
        "rootCause": "Error Location Misidentified — Blamed the last line because it ends on a small number; it only repeats Step 2, so the slip is earlier: \\(360 ÷ 36 = 10\\).",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      }
    ]
  },
  {
    "itemId": "d18",
    "order": 18,
    "cluster": "C6",
    "clusterName": "3D shapes",
    "tier": "H",
    "question": "A prism has \\(8\\) more edges than faces. Using \\(V − E + F = 2\\), how many edges has it?",
    "options": [
      {
        "text": "\\(9\\) edges",
        "correct": false,
        "feedback": "Chose \\(9\\) edges. Took the vertices as \\(8 − 2 = 6\\) instead of \\(8 + 2\\), so each end has \\(3\\) corners and \\(3 + 3 + 3 = 9\\) edges; the relation says the vertices are \\(2\\) plus the edges minus the faces, \\(2 + 8 = 10\\).",
        "misconceptionId": "G7-POLYNAME:d18-A"
      },
      {
        "text": "\\(12\\) edges",
        "correct": false,
        "feedback": "Chose \\(12\\) edges. Took the \\(8\\) as the number of vertices, so each end has \\(4\\) corners and \\(4 + 4 + 4 = 12\\) edges; the \\(8\\) is the difference between edges and faces, not the vertices.",
        "misconceptionId": "G7-POLYNAME:d18-B"
      },
      {
        "text": "\\(15\\) edges",
        "correct": true,
        "feedback": "Correct. \\(V − E + F = 2\\) says the vertices are \\(2\\) plus the edges minus the faces, \\(2 + 8 = 10\\); each end has \\(10 ÷ 2 = 5\\) corners, so the edges are \\(5 + 5 + 5 = 15\\)."
      },
      {
        "text": "\\(30\\) edges",
        "correct": false,
        "feedback": "Chose \\(30\\) edges. Took the \\(10\\) vertices as the \\(10\\) sides of one end, so \\(10 + 10 + 10 = 30\\) edges; the \\(10\\) vertices are split between two ends, \\(5\\) on each.",
        "misconceptionId": "G7-POLYNAME:d18-D"
      }
    ],
    "backward": "No Stage 7 source covers using \\(V − E + F = 2\\) with a comparison of edges and faces; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-POLYNAME:d18-A",
        "description": "Chose \\(9\\) edges",
        "rootCause": "Polygon Named by the Wrong Number of Sides — Took the vertices as \\(8 − 2 = 6\\) instead of \\(8 + 2\\), so each end has \\(3\\) corners and \\(3 + 3 + 3 = 9\\) edges; the relation says the vertices are \\(2\\) plus the edges minus the faces, \\(2 + 8 = 10\\).",
        "remediation": "Tri 3, quad 4, penta 5, hexa 6, hepta 7, octa 8, nona 9, deca 10. A polygon is closed and every side is straight; regular means equal sides AND equal angles."
      },
      {
        "misconceptionId": "G7-POLYNAME:d18-B",
        "description": "Chose \\(12\\) edges",
        "rootCause": "Polygon Named by the Wrong Number of Sides — Took the \\(8\\) as the number of vertices, so each end has \\(4\\) corners and \\(4 + 4 + 4 = 12\\) edges; the \\(8\\) is the difference between edges and faces, not the vertices.",
        "remediation": "Tri 3, quad 4, penta 5, hexa 6, hepta 7, octa 8, nona 9, deca 10. A polygon is closed and every side is straight; regular means equal sides AND equal angles."
      },
      {
        "misconceptionId": "G7-POLYNAME:d18-D",
        "description": "Chose \\(30\\) edges",
        "rootCause": "Polygon Named by the Wrong Number of Sides — Took the \\(10\\) vertices as the \\(10\\) sides of one end, so \\(10 + 10 + 10 = 30\\) edges; the \\(10\\) vertices are split between two ends, \\(5\\) on each.",
        "remediation": "Tri 3, quad 4, penta 5, hexa 6, hepta 7, octa 8, nona 9, deca 10. A polygon is closed and every side is straight; regular means equal sides AND equal angles."
      }
    ]
  },
  {
    "itemId": "d19",
    "order": 19,
    "cluster": "C2",
    "clusterName": "Angles in quadrilaterals",
    "tier": "H",
    "question": "Kite ABCD has \\(AB = AD\\). ∠DAB is \\((x + 8)\\)°, ∠ABC is \\((3x + 12)\\)°, ∠BCD is \\((2x − 14)\\)°. Find ∠BCD.",
    "options": [
      {
        "text": "\\(66^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(66^{\\circ}\\). Dropped the constants and solved \\(9x = 360\\), so \\(x = 40\\) and \\(2 × 40 − 14 = 66^{\\circ}\\). Keeping them, \\(9x + 18 = 360\\), so \\(x = 38\\) and \\(\\angle BCD = 2 × 38 − 14 = 62^{\\circ}\\).",
        "misconceptionId": "G7-CONSTDROP:d19-A"
      },
      {
        "text": "\\(104^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(104^{\\circ}\\). Counted ∠ABC only once: \\(6x + 6 = 360\\), so \\(x = 59\\) and \\(2 × 59 − 14 = 104^{\\circ}\\). ∠ADC equals ∠ABC and counts too, so \\(9x + 18 = 360\\) and \\(x = 38\\).",
        "misconceptionId": "G7-COUNT:d19-B"
      },
      {
        "text": "\\(126^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(126^{\\circ}\\). Found \\(x = 38\\) and \\(\\angle ABC = 3 × 38 + 12 = 126^{\\circ}\\), and gave it. The question asks for \\(\\angle BCD = 2 × 38 − 14 = 62^{\\circ}\\).",
        "misconceptionId": "G7-WRONGQ:d19-C"
      },
      {
        "text": "\\(62^{\\circ}\\)",
        "correct": true,
        "feedback": "Correct. \\(AB = AD\\) makes \\(\\angle ADC = \\angle ABC\\), so \\((x + 8) + 2(3x + 12) + (2x − 14) = 9x + 18 = 360\\); \\(9x = 342\\), \\(x = 38\\) and \\(\\angle BCD = 2 × 38 − 14 = 62^{\\circ}\\)."
      }
    ],
    "backward": "No Stage 7 source covers a kite angle through an equation with the equal pair counted twice; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-CONSTDROP:d19-A",
        "description": "Chose \\(66^{\\circ}\\)",
        "rootCause": "Terms Ignored When Collecting (Constants Dropped) — Dropped the constants and solved \\(9x = 360\\), so \\(x = 40\\) and \\(2 × 40 − 14 = 66^{\\circ}\\).",
        "remediation": "Keeping them, \\(9x + 18 = 360\\), so \\(x = 38\\) and \\(\\angle BCD = 2 × 38 − 14 = 62^{\\circ}\\)."
      },
      {
        "misconceptionId": "G7-COUNT:d19-B",
        "description": "Chose \\(104^{\\circ}\\)",
        "rootCause": "Counting Off-By-One — Counted ∠ABC only once: \\(6x + 6 = 360\\), so \\(x = 59\\) and \\(2 × 59 − 14 = 104^{\\circ}\\). ∠ADC equals ∠ABC and counts too, so \\(9x + 18 = 360\\) and \\(x = 38\\).",
        "remediation": "Count with a small case first and decide whether the end points are included."
      },
      {
        "misconceptionId": "G7-WRONGQ:d19-C",
        "description": "Chose \\(126^{\\circ}\\)",
        "rootCause": "Wrong Value Reported — Found \\(x = 38\\) and \\(\\angle ABC = 3 × 38 + 12 = 126^{\\circ}\\), and gave it.",
        "remediation": "The question asks for \\(\\angle BCD = 2 × 38 − 14 = 62^{\\circ}\\)."
      }
    ]
  },
  {
    "itemId": "d20",
    "order": 20,
    "cluster": "C5",
    "clusterName": "Circles: circumference and pi",
    "tier": "H",
    "question": "\\({\\pi} = \\frac{22}{7}\\). Circle P has \\(d = 28\\) cm. Circle Q's circumference is \\(44\\) cm more. Find Q's diameter.",
    "options": [
      {
        "text": "\\(d = 72\\) cm",
        "correct": false,
        "feedback": "Chose \\(d = 72\\) cm. Added the \\(44\\) cm to P's diameter, \\(28 + 44 = 72\\), but \\(44\\) cm is extra circumference, not extra diameter; Q's circumference is \\(88 + 44 = 132\\) cm, so \\(d = 42\\) cm.",
        "misconceptionId": "G7-CIRCLE:d20-A"
      },
      {
        "text": "\\(d = 42\\) cm",
        "correct": true,
        "feedback": "Correct. P's circumference is \\(22 ÷ 7 × 28 = 88\\) cm, so Q's is \\(88 + 44 = 132\\) cm and its diameter is \\(132 ÷ 22 × 7 = 42\\) cm."
      },
      {
        "text": "\\(d = 44\\) cm",
        "correct": false,
        "feedback": "Chose \\(d = 44\\) cm. Found Q's circumference, \\(22 ÷ 7 × 28 = 88\\) and \\(88 + 44 = 132\\), then divided by \\(3\\) instead of \\(\\frac{22}{7}\\), \\(132 ÷ 3 = 44\\); the diameter is \\(132 ÷ 22 × 7 = 42\\) cm.",
        "misconceptionId": "G7-CIRCLE:d20-C"
      },
      {
        "text": "\\(d = 66\\) cm",
        "correct": false,
        "feedback": "Chose \\(d = 66\\) cm. Found Q's circumference, \\(88 + 44 = 132\\), and halved it, \\(132 ÷ 2 = 66\\), which treats \\({\\pi}\\) as \\(2\\); the diameter is \\(132 ÷ 22 × 7 = 42\\) cm.",
        "misconceptionId": "G7-CIRCLE:d20-D"
      }
    ],
    "backward": "No Stage 7 source covers a diameter from a circumference defined from another circle; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-CIRCLE:d20-A",
        "description": "Chose \\(d = 72\\) cm",
        "rootCause": "Circle Parts Confused (Radius, Diameter, Chord) — Added the \\(44\\) cm to P's diameter, \\(28 + 44 = 72\\), but \\(44\\) cm is extra circumference, not extra diameter; Q's circumference is \\(88 + 44 = 132\\) cm, so \\(d = 42\\) cm.",
        "remediation": "A radius runs from the centre to the circle; a diameter goes right across through the centre and is twice the radius, the longest chord; a chord joins two points on the circle; a tangent touches it at one point."
      },
      {
        "misconceptionId": "G7-CIRCLE:d20-C",
        "description": "Chose \\(d = 44\\) cm",
        "rootCause": "Circle Parts Confused (Radius, Diameter, Chord) — Found Q's circumference, \\(22 ÷ 7 × 28 = 88\\) and \\(88 + 44 = 132\\), then divided by \\(3\\) instead of \\(\\frac{22}{7}\\), \\(132 ÷ 3 = 44\\); the diameter is \\(132 ÷ 22 × 7 = 42\\) cm.",
        "remediation": "A radius runs from the centre to the circle; a diameter goes right across through the centre and is twice the radius, the longest chord; a chord joins two points on the circle; a tangent touches it at one point."
      },
      {
        "misconceptionId": "G7-CIRCLE:d20-D",
        "description": "Chose \\(d = 66\\) cm",
        "rootCause": "Circle Parts Confused (Radius, Diameter, Chord) — Found Q's circumference, \\(88 + 44 = 132\\), and halved it, \\(132 ÷ 2 = 66\\), which treats \\({\\pi}\\) as \\(2\\); the diameter is \\(132 ÷ 22 × 7 = 42\\) cm.",
        "remediation": "A radius runs from the centre to the circle; a diameter goes right across through the centre and is twice the radius, the longest chord; a chord joins two points on the circle; a tangent touches it at one point."
      }
    ]
  }
];

const recheckItems = [
  {
    "itemId": "r1",
    "order": 1,
    "cluster": "C3",
    "clusterName": "Line and rotational symmetry",
    "question": "A fan pattern first looks the same after a turn of \\(40^{\\circ}\\). First wrong step? Step 1: The order is the full turn divided by the angle. Step 2: \\(360 ÷ 40 = 8\\), so the order is \\(8\\). Step 3: So the pattern fits in \\(8\\) positions.",
    "options": [
      {
        "text": "Step 3: the pattern fits in \\(8\\) positions",
        "correct": false,
        "feedback": "Chose Step 3: the pattern fits in \\(8\\) positions. Accepted Step 2 and then added the starting position to the \\(8\\) turns \\((8 + 1 = 9)\\), so Step 3 looked short; positions equal the order, so Step 3 only repeats Step 2, whose division is wrong: \\(360 ÷ 40 = 9\\).",
        "misconceptionId": "G7-STEP:r1-A"
      },
      {
        "text": "No step is wrong",
        "correct": false,
        "feedback": "Chose No step is wrong. Counted turns of \\(40^{\\circ}\\) as \\(40\\), \\(80\\), \\(120\\), \\(160\\), \\(200\\), \\(240\\), \\(280\\), \\(320\\) and stopped at the eighth; one more turn reaches \\(360^{\\circ}\\), so \\(40 × 9 = 360\\) and the order is \\(9\\).",
        "misconceptionId": "G7-ORDERROT:r1-B"
      },
      {
        "text": "Step 2: \\(360 ÷ 40 = 8\\), so the order is \\(8\\)",
        "correct": true,
        "feedback": "Correct. The full turn is right but the division is not: \\(40 × 9 = 360\\), so the order is \\(360 ÷ 40 = 9\\), not \\(8\\)."
      },
      {
        "text": "Step 1: the order is the full turn divided by the angle",
        "correct": false,
        "feedback": "Chose Step 1: the order is the full turn divided by the angle. Read the full turn as the \\(180^{\\circ}\\) of a straight line, so the rule looked wrong; the full turn is \\(360^{\\circ}\\) and the rule is right, so the slip is in Step 2.",
        "misconceptionId": "G7-STEP:r1-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the first wrong step in an order found from an angle of rotation.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-STEP:r1-A",
        "description": "Chose Step 3: the pattern fits in \\(8\\) positions",
        "rootCause": "Error Location Misidentified — Accepted Step 2 and then added the starting position to the \\(8\\) turns \\((8 + 1 = 9)\\), so Step 3 looked short; positions equal the order, so Step 3 only repeats Step 2, whose division is wrong: \\(360 ÷ 40 = 9\\).",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G7-ORDERROT:r1-B",
        "description": "Chose No step is wrong",
        "rootCause": "Order of Rotational Symmetry Miscounted (Fits in a Full Turn) — Counted turns of \\(40^{\\circ}\\) as \\(40\\), \\(80\\), \\(120\\), \\(160\\), \\(200\\), \\(240\\), \\(280\\), \\(320\\) and stopped at the eighth; one more turn reaches \\(360^{\\circ}\\), so \\(40 × 9 = 360\\) and the order is \\(9\\).",
        "remediation": "The order counts how many times a shape fits onto itself in one full turn, including the full turn itself: order = 360° ÷ the smallest turn that fits. A shape that fits only after a full turn has order 1."
      },
      {
        "misconceptionId": "G7-STEP:r1-D",
        "description": "Chose Step 1: the order is the full turn divided by the angle",
        "rootCause": "Error Location Misidentified — Read the full turn as the \\(180^{\\circ}\\) of a straight line, so the rule looked wrong; the full turn is \\(360^{\\circ}\\) and the rule is right, so the slip is in Step 2.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      }
    ]
  },
  {
    "itemId": "r2",
    "order": 2,
    "cluster": "C6",
    "clusterName": "3D shapes",
    "question": "A prism has \\(7\\) more edges than vertices. Using \\(V − E + F = 2\\), find its edges.",
    "options": [
      {
        "text": "\\(9\\) edges",
        "correct": false,
        "feedback": "Chose \\(9\\) edges. Took the \\(2\\) away instead of adding it, \\(7 − 2 = 5\\) faces, so \\(3\\) are rectangles and each end has \\(3\\) sides, \\(3 + 3 + 3 = 9\\) edges; the faces are \\(2\\) plus the difference, \\(2 + 7 = 9\\).",
        "misconceptionId": "G7-OPSWAP:r2-A"
      },
      {
        "text": "\\(27\\) edges",
        "correct": false,
        "feedback": "Chose \\(27\\) edges. Used all \\(9\\) faces as the rectangles round the sides and forgot the two ends, so each end has \\(9\\) sides and \\(9 + 9 + 9 = 27\\) edges; two of the \\(9\\) faces are the ends, leaving \\(7\\) rectangles.",
        "misconceptionId": "G7-QUADNAME:r2-B"
      },
      {
        "text": "\\(14\\) edges",
        "correct": false,
        "feedback": "Chose \\(14\\) edges. Counted only the edges round the two ends, \\(7 + 7 = 14\\), and left out the \\(7\\) edges that join the ends; \\(7 + 7 + 7 = 21\\).",
        "misconceptionId": "G7-SOLIDPARTS:r2-C"
      },
      {
        "text": "\\(21\\) edges",
        "correct": true,
        "feedback": "Correct. \\(V − E + F = 2\\) makes the faces \\(2\\) plus the edges minus the vertices, \\(2 + 7 = 9\\); two of the \\(9\\) faces are the ends, so \\(9 − 2 = 7\\) are rectangles and each end has \\(7\\) sides, giving \\(7 + 7 + 7 = 21\\) edges."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for using \\(V − E + F = 2\\) with a comparison of edges and faces.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-OPSWAP:r2-A",
        "description": "Chose \\(9\\) edges",
        "rootCause": "Wrong Operation Substituted — Took the \\(2\\) away instead of adding it, \\(7 − 2 = 5\\) faces, so \\(3\\) are rectangles and each end has \\(3\\) sides, \\(3 + 3 + 3 = 9\\) edges; the faces are \\(2\\) plus the difference, \\(2 + 7 = 9\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G7-QUADNAME:r2-B",
        "description": "Chose \\(27\\) edges",
        "rootCause": "Quadrilateral Named From the Wrong Property (Parallel and Equal Sides) — Used all \\(9\\) faces as the rectangles round the sides and forgot the two ends, so each end has \\(9\\) sides and \\(9 + 9 + 9 = 27\\) edges; two of the \\(9\\) faces are the ends, leaving \\(7\\) rectangles.",
        "remediation": "Trapezium: exactly one pair of parallel sides. Parallelogram: two pairs. Rhombus: four equal sides. Rectangle: four right angles. Square: both. Kite: two pairs of equal sides next to each other."
      },
      {
        "misconceptionId": "G7-SOLIDPARTS:r2-C",
        "description": "Chose \\(14\\) edges",
        "rootCause": "Faces, Edges and Vertices Confused (3D Shapes) — Counted only the edges round the two ends, \\(7 + 7 = 14\\), and left out the \\(7\\) edges that join the ends; \\(7 + 7 + 7 = 21\\).",
        "remediation": "A face is a flat surface, an edge is where two faces meet, a vertex is a corner where edges meet. A cuboid has 6 faces, 12 edges, 8 vertices."
      }
    ]
  },
  {
    "itemId": "r3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Angles in quadrilaterals",
    "question": "Kite PQRS has \\(PQ = PS\\). ∠SPQ is \\((2x − 10)\\)°, ∠PQR is \\((3x + 8)\\)°, ∠QRS is \\((2x + 4)\\)°. Find ∠PSR.",
    "options": [
      {
        "text": "\\(113^{\\circ}\\)",
        "correct": true,
        "feedback": "Correct. \\(PQ = PS\\) makes \\(\\angle PSR = \\angle PQR\\), so \\((2x − 10) + 2(3x + 8) + (2x + 4) = 10x + 10 = 360\\); \\(10x = 350\\), \\(x = 35\\) and \\(\\angle PSR = 3 × 35 + 8 = 113^{\\circ}\\)."
      },
      {
        "text": "\\(59^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(59^{\\circ}\\). Took the four angles to add to \\(180^{\\circ}\\), so \\(10x + 10 = 180\\), \\(x = 17\\) and \\(3 × 17 + 8 = 59^{\\circ}\\). The four angles of a quadrilateral add to \\(360^{\\circ}\\), so \\(x = 35\\) and \\(\\angle PSR = 113^{\\circ}\\).",
        "misconceptionId": "G7-QUADNAME:r3-B"
      },
      {
        "text": "\\(116^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(116^{\\circ}\\). Dropped the constants and solved \\(10x = 360\\), so \\(x = 36\\) and \\(\\angle PSR = 3 × 36 + 8 = 116^{\\circ}\\). Keeping them, \\(10x + 10 = 360\\), so \\(x = 35\\) and \\(\\angle PSR = 3 × 35 + 8 = 113^{\\circ}\\).",
        "misconceptionId": "G7-CONSTDROP:r3-C"
      },
      {
        "text": "\\(35^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(35^{\\circ}\\). Found \\(x = 35\\) and gave it as the angle. \\(x\\) is only the letter; \\(\\angle PSR = \\angle PQR = 3 × 35 + 8 = 113^{\\circ}\\).",
        "misconceptionId": "G7-XNOTANGLE:r3-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for a kite angle through an equation with the equal pair counted twice.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-QUADNAME:r3-B",
        "description": "Chose \\(59^{\\circ}\\)",
        "rootCause": "Quadrilateral Named From the Wrong Property (Parallel and Equal Sides) — Took the four angles to add to \\(180^{\\circ}\\), so \\(10x + 10 = 180\\), \\(x = 17\\) and \\(3 × 17 + 8 = 59^{\\circ}\\).",
        "remediation": "The four angles of a quadrilateral add to \\(360^{\\circ}\\), so \\(x = 35\\) and \\(\\angle PSR = 113^{\\circ}\\)."
      },
      {
        "misconceptionId": "G7-CONSTDROP:r3-C",
        "description": "Chose \\(116^{\\circ}\\)",
        "rootCause": "Terms Ignored When Collecting (Constants Dropped) — Dropped the constants and solved \\(10x = 360\\), so \\(x = 36\\) and \\(\\angle PSR = 3 × 36 + 8 = 116^{\\circ}\\).",
        "remediation": "Keeping them, \\(10x + 10 = 360\\), so \\(x = 35\\) and \\(\\angle PSR = 3 × 35 + 8 = 113^{\\circ}\\)."
      },
      {
        "misconceptionId": "G7-XNOTANGLE:r3-D",
        "description": "Chose \\(35^{\\circ}\\)",
        "rootCause": "Wrong Value Reported (Solved for x Only) — Found \\(x = 35\\) and gave it as the angle.",
        "remediation": "\\(x\\) is only the letter; \\(\\angle PSR = \\angle PQR = 3 × 35 + 8 = 113^{\\circ}\\)."
      }
    ]
  },
  {
    "itemId": "r4",
    "order": 4,
    "cluster": "C2",
    "clusterName": "Angles in quadrilaterals",
    "question": "Kite PQRS has \\(PQ = PS\\), \\(\\angle QRS = 124^{\\circ}\\) and \\(\\angle PQR = 76^{\\circ}\\). Which step is first wrong in finding ∠SPQ? Step 1: \\(\\angle PSR = \\angle PQR = 76^{\\circ}\\). Step 2: \\(\\angle SPQ = 360 − 124 − 124 − 76 = 36^{\\circ}\\). Step 3: So \\(\\angle SPQ = 36^{\\circ}\\).",
    "options": [
      {
        "text": "Step 1: \\(\\angle PSR = \\angle PQR = 76^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose Step 1: \\(\\angle PSR = \\angle PQR = 76^{\\circ}\\). Expected equal angles of a kite to sit next to each other and doubted a match across the shape. \\(PQ = PS\\) makes the angles at Q and S equal, so Step 1 holds.",
        "misconceptionId": "G7-QUADNAME:r4-A"
      },
      {
        "text": "Step 2: \\(\\angle SPQ = 360 − 124 − 124 − 76 = 36^{\\circ}\\)",
        "correct": true,
        "feedback": "Correct. Step 2 takes \\(\\angle QRS = 124^{\\circ}\\) away twice. The second angle to come off is \\(\\angle PSR = 76^{\\circ}\\), so \\(\\angle SPQ = 360 − 124 − 76 − 76 = 84^{\\circ}\\)."
      },
      {
        "text": "Step 3: So \\(\\angle SPQ = 36^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose Step 3: So \\(\\angle SPQ = 36^{\\circ}\\). Saw that \\(36^{\\circ}\\) looks too small beside \\(124^{\\circ}\\) and \\(76^{\\circ}\\), so blamed the line that states it. Step 3 only repeats Step 2's value, so the first fault is in Step 2.",
        "misconceptionId": "G7-STEP:r4-C"
      },
      {
        "text": "No step is wrong in finding \\(\\angle SPQ = 36^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose No step is wrong in finding \\(\\angle SPQ = 36^{\\circ}\\). Counted four angles in the subtraction and did not check which four. \\(360 − 124 − 124 − 76 = 36\\) is true arithmetic, but the angles used must be \\(124\\), \\(76\\) and \\(76\\), giving \\(84^{\\circ}\\).",
        "misconceptionId": "G7-COUNT:r4-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for checking written working on a kite's angles.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-QUADNAME:r4-A",
        "description": "Chose Step 1: \\(\\angle PSR = \\angle PQR = 76^{\\circ}\\)",
        "rootCause": "Quadrilateral Named From the Wrong Property (Parallel and Equal Sides) — Expected equal angles of a kite to sit next to each other and doubted a match across the shape.",
        "remediation": "\\(PQ = PS\\) makes the angles at Q and S equal, so Step 1 holds."
      },
      {
        "misconceptionId": "G7-STEP:r4-C",
        "description": "Chose Step 3: So \\(\\angle SPQ = 36^{\\circ}\\)",
        "rootCause": "Error Location Misidentified — Saw that \\(36^{\\circ}\\) looks too small beside \\(124^{\\circ}\\) and \\(76^{\\circ}\\), so blamed the line that states it.",
        "remediation": "Step 3 only repeats Step 2's value, so the first fault is in Step 2."
      },
      {
        "misconceptionId": "G7-COUNT:r4-D",
        "description": "Chose No step is wrong in finding \\(\\angle SPQ = 36^{\\circ}\\)",
        "rootCause": "Counting Off-By-One — Counted four angles in the subtraction and did not check which four.",
        "remediation": "\\(360 − 124 − 124 − 76 = 36\\) is true arithmetic, but the angles used must be \\(124\\), \\(76\\) and \\(76\\), giving \\(84^{\\circ}\\)."
      }
    ]
  },
  {
    "itemId": "r5",
    "order": 5,
    "cluster": "C5",
    "clusterName": "Circles: circumference and pi",
    "question": "Which step is first wrong in this working for \\(d = 4\\) cm and \\({\\pi} = 3.14\\)? Step 1: \\(C = 2 {\\pi} r\\). Step 2: \\(r = 4\\) cm. Step 3: \\(C = 2 × 3.14 × 4 = 25.12\\) cm. Step 4: So \\(C = 25.12\\) cm.",
    "options": [
      {
        "text": "Step 3: \\(C = 2 × 3.14 × 4 = 25.12\\) cm",
        "correct": false,
        "feedback": "Chose Step 3: \\(C = 2 × 3.14 × 4 = 25.12\\) cm. Pointed at the line where the large answer first appears, but \\(2 × 3.14 × 4 = 25.12\\) is correct arithmetic for \\(r = 4\\) cm; the fault is the \\(4\\) put in for \\(r\\) at Step 2.",
        "misconceptionId": "G7-STEP:r5-A"
      },
      {
        "text": "Step 4: So \\(C = 25.12\\) cm",
        "correct": false,
        "feedback": "Chose Step 4: So \\(C = 25.12\\) cm. Blamed the conclusion because \\(25.12\\) cm looks too long for a \\(4\\) cm diameter, but it only repeats Step 3; the first wrong claim is \\(r = 4\\) cm at Step 2.",
        "misconceptionId": "G7-STEP:r5-B"
      },
      {
        "text": "No step is wrong",
        "correct": false,
        "feedback": "Chose No step is wrong. Accepted every line because \\(C = 2 {\\pi} r\\) is a true formula and each product is right, without checking that \\(4\\) cm is the diameter; the radius is \\(4 ÷ 2 = 2\\) cm, so \\(C = 2 × 3.14 × 2 = 12.56\\) cm.",
        "misconceptionId": "G7-CIRCLE:r5-C"
      },
      {
        "text": "Step 2: \\(r = 4\\) cm",
        "correct": true,
        "feedback": "Correct. The diameter is \\(4\\) cm, so the radius is \\(4 ÷ 2 = 2\\) cm, not \\(4\\) cm; Step 2 is the first wrong claim, and \\(C = 2 × 3.14 × 2 = 12.56\\) cm."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the first wrong step in a circumference working.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-STEP:r5-A",
        "description": "Chose Step 3: \\(C = 2 × 3.14 × 4 = 25.12\\) cm",
        "rootCause": "Error Location Misidentified — Pointed at the line where the large answer first appears, but \\(2 × 3.14 × 4 = 25.12\\) is correct arithmetic for \\(r = 4\\) cm; the fault is the \\(4\\) put in for \\(r\\) at Step 2.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G7-STEP:r5-B",
        "description": "Chose Step 4: So \\(C = 25.12\\) cm",
        "rootCause": "Error Location Misidentified — Blamed the conclusion because \\(25.12\\) cm looks too long for a \\(4\\) cm diameter, but it only repeats Step 3; the first wrong claim is \\(r = 4\\) cm at Step 2.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G7-CIRCLE:r5-C",
        "description": "Chose No step is wrong",
        "rootCause": "Circle Parts Confused (Radius, Diameter, Chord) — Accepted every line because \\(C = 2 {\\pi} r\\) is a true formula and each product is right, without checking that \\(4\\) cm is the diameter; the radius is \\(4 ÷ 2 = 2\\) cm, so \\(C = 2 × 3.14 × 2 = 12.56\\) cm.",
        "remediation": "A radius runs from the centre to the circle; a diameter goes right across through the centre and is twice the radius, the longest chord; a chord joins two points on the circle; a tangent touches it at one point."
      }
    ]
  },
  {
    "itemId": "r6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "3D shapes",
    "question": "A solid has \\(7\\) vertices and \\(12\\) edges. Using \\(V − E + F = 2\\), which step is first wrong?",
    "options": [
      {
        "text": "Step 1: \\(7 − 12 + (\\square) = 2\\)",
        "correct": false,
        "feedback": "Chose Step 1: \\(7 − 12 + (\\square) = 2\\). Reordered it as \\(12 − 7 + (\\square) = 2\\) to put the larger number first; the vertices come first and the edges are taken away, so \\(7 − 12\\) comes first and Step 1 is right.",
        "misconceptionId": "G7-STEP:r6-A"
      },
      {
        "text": "Step 2: moving \\(7\\) and \\(12\\) across, \\((\\square) = 12 − 7\\)",
        "correct": true,
        "feedback": "Correct. Moving \\(7\\) and \\(12\\) across must keep the \\(2\\): \\((\\square) = 2 − 7 + 12 = 7\\) faces, not \\(12 − 7 = 5\\)."
      },
      {
        "text": "Step 3: \\((\\square) = 5\\)",
        "correct": false,
        "feedback": "Chose Step 3: \\((\\square) = 5\\). Doubted the subtraction and re-did it; \\(12 − 7 = 5\\) is true, so Step 3 matches Step 2 and the fault is earlier.",
        "misconceptionId": "G7-STEP:r6-C"
      },
      {
        "text": "No step is wrong",
        "correct": false,
        "feedback": "Chose No step is wrong. Accepted \\(5\\) faces because it is a small believable number and did not check where the \\(2\\) went; the blank is \\(2 + 12 − 7 = 7\\).",
        "misconceptionId": "G7-ALWAYSTRUE:r6-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for spotting the first wrong step in a use of \\(V\\) − E + F = \\(2\\).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-STEP:r6-A",
        "description": "Chose Step 1: \\(7 − 12 + (\\square) = 2\\)",
        "rootCause": "Error Location Misidentified — Reordered it as \\(12 − 7 + (\\square) = 2\\) to put the larger number first; the vertices come first and the edges are taken away, so \\(7 − 12\\) comes first and Step 1 is right.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G7-STEP:r6-C",
        "description": "Chose Step 3: \\((\\square) = 5\\)",
        "rootCause": "Error Location Misidentified — Doubted the subtraction and re-did it; \\(12 − 7 = 5\\) is true, so Step 3 matches Step 2 and the fault is earlier.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G7-ALWAYSTRUE:r6-D",
        "description": "Chose No step is wrong",
        "rootCause": "Statement Judged True or False From Too Few Cases (Not Checked) — Accepted \\(5\\) faces because it is a small believable number and did not check where the \\(2\\) went; the blank is \\(2 + 12 − 7 = 7\\).",
        "remediation": "Test several values, including 0, 1 and a negative. One match does not make a statement always true; one failure makes it not always true."
      }
    ]
  },
  {
    "itemId": "r7",
    "order": 7,
    "cluster": "C2",
    "clusterName": "Angles in quadrilaterals",
    "question": "In rhombus PQRS, ∠QPS is \\((3x + 8)\\)° and ∠PQR is \\((x + 16)\\)°. Find ∠QRS.",
    "options": [
      {
        "text": "\\(125^{\\circ}\\)",
        "correct": true,
        "feedback": "Correct. Adjacent angles add to \\(180^{\\circ}\\): \\((3x + 8) + (x + 16) = 4x + 24 = 180\\), so \\(4x = 156\\) and \\(x = 39\\); \\(\\angle QPS = 3 × 39 + 8 = 125^{\\circ}\\), and ∠QRS is opposite ∠QPS, so it is \\(125^{\\circ}\\)."
      },
      {
        "text": "\\(55^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(55^{\\circ}\\). Found \\(x = 39\\) and evaluated the other expression, \\(39 + 16 = 55^{\\circ}\\), which is ∠PQR. ∠QRS is opposite ∠QPS, so \\(\\angle QRS = 3 × 39 + 8 = 125^{\\circ}\\).",
        "misconceptionId": "G7-WRONGOP:r7-B"
      },
      {
        "text": "\\(143^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(143^{\\circ}\\). Dropped the constants and solved \\(4x = 180\\), so \\(x = 45\\) and \\(\\angle QPS = 3 × 45 + 8 = 143^{\\circ}\\). Keeping them, \\(4x + 24 = 180\\), so \\(x = 39\\) and \\(\\angle QRS = 125^{\\circ}\\).",
        "misconceptionId": "G7-CONSTDROP:r7-C"
      },
      {
        "text": "\\(20^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(20^{\\circ}\\). Set the two expressions equal, \\(3x + 8 = x + 16\\), so \\(2x = 8\\), \\(x = 4\\) and \\(3 × 4 + 8 = 20^{\\circ}\\). ∠QPS and ∠PQR are adjacent and add to \\(180^{\\circ}\\), so \\(x = 39\\) and \\(\\angle QRS = 125^{\\circ}\\).",
        "misconceptionId": "G7-OTHER:r7-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for a parallelogram angle found through an equation in \\(x\\).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-WRONGOP:r7-B",
        "description": "Chose \\(55^{\\circ}\\)",
        "rootCause": "Wrong Operation Substituted — Found \\(x = 39\\) and evaluated the other expression, \\(39 + 16 = 55^{\\circ}\\), which is ∠PQR. ∠QRS is opposite ∠QPS, so \\(\\angle QRS = 3 × 39 + 8 = 125^{\\circ}\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G7-CONSTDROP:r7-C",
        "description": "Chose \\(143^{\\circ}\\)",
        "rootCause": "Terms Ignored When Collecting (Constants Dropped) — Dropped the constants and solved \\(4x = 180\\), so \\(x = 45\\) and \\(\\angle QPS = 3 × 45 + 8 = 143^{\\circ}\\).",
        "remediation": "Keeping them, \\(4x + 24 = 180\\), so \\(x = 39\\) and \\(\\angle QRS = 125^{\\circ}\\)."
      },
      {
        "misconceptionId": "G7-OTHER:r7-D",
        "description": "Chose \\(20^{\\circ}\\)",
        "rootCause": "Not Yet Grouped (Grade 7) — Set the two expressions equal, \\(3x + 8 = x + 16\\), so \\(2x = 8\\), \\(x = 4\\) and \\(3 × 4 + 8 = 20^{\\circ}\\). ∠QPS and ∠PQR are adjacent and add to \\(180^{\\circ}\\), so \\(x = 39\\) and \\(\\angle QRS = 125^{\\circ}\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "r8",
    "order": 8,
    "cluster": "C5",
    "clusterName": "Circles: circumference and pi",
    "question": "\\({\\pi} = \\frac{22}{7}\\). A semicircular rangoli has \\(r = 21\\) cm. Find its perimeter.",
    "options": [
      {
        "text": "perimeter \\(105\\) cm",
        "correct": false,
        "feedback": "Chose perimeter \\(105\\) cm. Took \\({\\pi}\\) as \\(3\\) and ignored the stated value; with the diameter \\(2 × 21 = 42\\), \\(3 × 42 ÷ 2 = 63\\) and \\(63 + 42 = 105\\), but \\({\\pi} = \\frac{22}{7}\\) here: \\(22 ÷ 7 × 42 ÷ 2 = 66\\) and \\(66 + 42 = 108\\) cm.",
        "misconceptionId": "G7-CIRCLE:r8-A"
      },
      {
        "text": "perimeter \\(87\\) cm",
        "correct": false,
        "feedback": "Chose perimeter \\(87\\) cm. Added the flat base to the whole circle and then halved; with the diameter \\(2 × 21 = 42\\), \\(22 ÷ 7 × 42 = 132\\), \\(132 + 42 = 174\\) and \\(174 ÷ 2 = 87\\), which halves the flat base too; the perimeter is \\(66 + 42 = 108\\) cm.",
        "misconceptionId": "G7-WRONGQ:r8-B"
      },
      {
        "text": "perimeter \\(108\\) cm",
        "correct": true,
        "feedback": "Correct. The diameter is \\(2 × 21 = 42\\) cm; the curved half is \\(22 ÷ 7 × 42 ÷ 2 = 66\\) cm and the flat base is \\(42\\) cm, so the perimeter is \\(66 + 42 = 108\\) cm."
      },
      {
        "text": "perimeter \\(54\\) cm",
        "correct": false,
        "feedback": "Chose perimeter \\(54\\) cm. Used the radius as the diameter, \\(22 ÷ 7 × 21 ÷ 2 = 33\\) and \\(33 + 21 = 54\\); the diameter is \\(2 × 21 = 42\\), so the curve is \\(22 ÷ 7 × 42 ÷ 2 = 66\\) and the perimeter is \\(66 + 42 = 108\\) cm.",
        "misconceptionId": "G7-CIRCLE:r8-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the perimeter of a semicircle.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-CIRCLE:r8-A",
        "description": "Chose perimeter \\(105\\) cm",
        "rootCause": "Circle Parts Confused (Radius, Diameter, Chord) — Took \\({\\pi}\\) as \\(3\\) and ignored the stated value; with the diameter \\(2 × 21 = 42\\), \\(3 × 42 ÷ 2 = 63\\) and \\(63 + 42 = 105\\), but \\({\\pi} = \\frac{22}{7}\\) here: \\(22 ÷ 7 × 42 ÷ 2 = 66\\) and \\(66 + 42 = 108\\) cm.",
        "remediation": "A radius runs from the centre to the circle; a diameter goes right across through the centre and is twice the radius, the longest chord; a chord joins two points on the circle; a tangent touches it at one point."
      },
      {
        "misconceptionId": "G7-WRONGQ:r8-B",
        "description": "Chose perimeter \\(87\\) cm",
        "rootCause": "Wrong Value Reported — Added the flat base to the whole circle and then halved; with the diameter \\(2 × 21 = 42\\), \\(22 ÷ 7 × 42 = 132\\), \\(132 + 42 = 174\\) and \\(174 ÷ 2 = 87\\), which halves the flat base too; the perimeter is \\(66 + 42 = 108\\) cm.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G7-CIRCLE:r8-D",
        "description": "Chose perimeter \\(54\\) cm",
        "rootCause": "Circle Parts Confused (Radius, Diameter, Chord) — Used the radius as the diameter, \\(22 ÷ 7 × 21 ÷ 2 = 33\\) and \\(33 + 21 = 54\\); the diameter is \\(2 × 21 = 42\\), so the curve is \\(22 ÷ 7 × 42 ÷ 2 = 66\\) and the perimeter is \\(66 + 42 = 108\\) cm.",
        "remediation": "A radius runs from the centre to the circle; a diameter goes right across through the centre and is twice the radius, the longest chord; a chord joins two points on the circle; a tangent touches it at one point."
      }
    ]
  },
  {
    "itemId": "r9",
    "order": 9,
    "cluster": "C1",
    "clusterName": "Quadrilaterals: types and properties",
    "question": "Exactly how many of trapezium, kite, parallelogram, rhombus, rectangle, square must have perpendicular diagonals?",
    "options": [
      {
        "text": "Exactly one: the rhombus",
        "correct": false,
        "feedback": "Chose Exactly one: the rhombus. Counted the rhombus alone, leaving out the square and the kite; the square is a rhombus, so it keeps the perpendicular diagonals, and a kite has them too.",
        "misconceptionId": "G7-QUADNAME:r9-A"
      },
      {
        "text": "Exactly three: the kite, the rhombus and the square",
        "correct": true,
        "feedback": "Correct. Test each shape: the diagonals cross at right angles in every kite and every rhombus, and the square keeps this as a special rhombus; the trapezium, parallelogram and rectangle need not have them, so exactly \\(3\\) shapes."
      },
      {
        "text": "Exactly two: the rhombus and the square",
        "correct": false,
        "feedback": "Chose Exactly two: the rhombus and the square. Looked only at parallelograms, where perpendicular diagonals single out the rhombus, and left out the kite; the diagonals of every kite cross at right angles.",
        "misconceptionId": "G7-QUADNAME:r9-C"
      },
      {
        "text": "Exactly four: the kite, the rhombus, the square and the rectangle",
        "correct": false,
        "feedback": "Chose Exactly four: the kite, the rhombus, the square and the rectangle. Added the rectangle, taking its equal diagonals to cross at right angles; they do so only in a square.",
        "misconceptionId": "G7-QUADNAME:r9-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for counting the shapes that have a diagonal property.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-QUADNAME:r9-A",
        "description": "Chose Exactly one: the rhombus",
        "rootCause": "Quadrilateral Named From the Wrong Property (Parallel and Equal Sides) — Counted the rhombus alone, leaving out the square and the kite; the square is a rhombus, so it keeps the perpendicular diagonals, and a kite has them too.",
        "remediation": "Trapezium: exactly one pair of parallel sides. Parallelogram: two pairs. Rhombus: four equal sides. Rectangle: four right angles. Square: both. Kite: two pairs of equal sides next to each other."
      },
      {
        "misconceptionId": "G7-QUADNAME:r9-C",
        "description": "Chose Exactly two: the rhombus and the square",
        "rootCause": "Quadrilateral Named From the Wrong Property (Parallel and Equal Sides) — Looked only at parallelograms, where perpendicular diagonals single out the rhombus, and left out the kite; the diagonals of every kite cross at right angles.",
        "remediation": "Trapezium: exactly one pair of parallel sides. Parallelogram: two pairs. Rhombus: four equal sides. Rectangle: four right angles. Square: both. Kite: two pairs of equal sides next to each other."
      },
      {
        "misconceptionId": "G7-QUADNAME:r9-D",
        "description": "Chose Exactly four: the kite, the rhombus, the square and the rectangle",
        "rootCause": "Quadrilateral Named From the Wrong Property (Parallel and Equal Sides) — Added the rectangle, taking its equal diagonals to cross at right angles; they do so only in a square.",
        "remediation": "Trapezium: exactly one pair of parallel sides. Parallelogram: two pairs. Rhombus: four equal sides. Rectangle: four right angles. Square: both. Kite: two pairs of equal sides next to each other."
      }
    ]
  },
  {
    "itemId": "r10",
    "order": 10,
    "cluster": "C4",
    "clusterName": "Regular polygons",
    "question": "A regular rangoli has \\(9\\) mirror lines. Which step is first wrong? Step 1: A regular shape has one mirror line for each side, so \\(9\\) sides. Step 2: It fits onto itself in as many positions as it has sides, so \\(9\\) positions. Step 3: Each turn is \\(360 ÷ 9 = 40^{\\circ}\\).",
    "options": [
      {
        "text": "Step 1: a regular shape has one mirror line for each side, so \\(9\\) sides",
        "correct": false,
        "feedback": "Chose Step 1: a regular shape has one mirror line for each side, so \\(9\\) sides. Counted the centre of the shape as an extra corner (\\(9 + 1 = 10\\) sides); the sides equal the mirror lines, so \\(9\\) sides is right.",
        "misconceptionId": "G7-LINESYM:r10-A"
      },
      {
        "text": "Step 2: it fits onto itself in as many positions as it has sides, so \\(9\\) positions",
        "correct": false,
        "feedback": "Chose Step 2: it fits onto itself in as many positions as it has sides, so \\(9\\) positions. Counted the starting position twice (\\(9 + 1 = 10\\) positions); the start counts once, so \\(9\\) positions is right.",
        "misconceptionId": "G7-COUNT:r10-B"
      },
      {
        "text": "No step is wrong: \\(360 ÷ 9 = 40^{\\circ}\\)",
        "correct": true,
        "feedback": "Correct. Mirror lines, sides and positions are equal, so each is \\(9\\), and each turn is \\(360 ÷ 9 = 40^{\\circ}\\); every step is right."
      },
      {
        "text": "Step 3: each turn is \\(360 ÷ 9 = 40^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose Step 3: each turn is \\(360 ÷ 9 = 40^{\\circ}\\). Took the \\(9\\) positions as the size of each turn, \\(9^{\\circ}\\); the turn is the full \\(360^{\\circ}\\) shared among the positions, so \\(360 ÷ 9 = 40\\) is right.",
        "misconceptionId": "G7-ROTATE:r10-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the first wrong step in an argument about a regular polygon.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-LINESYM:r10-A",
        "description": "Chose Step 1: a regular shape has one mirror line for each side, so \\(9\\) sides",
        "rootCause": "Lines of Symmetry Miscounted (Folds That Match) — Counted the centre of the shape as an extra corner (\\(9 + 1 = 10\\) sides); the sides equal the mirror lines, so \\(9\\) sides is right.",
        "remediation": "A line of symmetry is a fold that lays one half exactly on the other. Test every fold through the centre: a regular polygon with n sides has n lines; a rectangle has 2; a parallelogram has none."
      },
      {
        "misconceptionId": "G7-COUNT:r10-B",
        "description": "Chose Step 2: it fits onto itself in as many positions as it has sides, so \\(9\\) positions",
        "rootCause": "Counting Off-By-One — Counted the starting position twice (\\(9 + 1 = 10\\) positions); the start counts once, so \\(9\\) positions is right.",
        "remediation": "Count with a small case first and decide whether the end points are included."
      },
      {
        "misconceptionId": "G7-ROTATE:r10-D",
        "description": "Chose Step 3: each turn is \\(360 ÷ 9 = 40^{\\circ}\\)",
        "rootCause": "Rotation Turned the Wrong Way or About the Wrong Centre — Took the \\(9\\) positions as the size of each turn, \\(9^{\\circ}\\); the turn is the full \\(360^{\\circ}\\) shared among the positions, so \\(360 ÷ 9 = 40\\) is right.",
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
  title: "Quadrilaterals, Polygons, Circles and 3D Shapes — Speed & Strategy",
  subtitle: "Grade 7 · Level 4 · Speed & Strategy · Olympiad Simulation",
  description: "A 30-minute timed diagnostic mixing Speed, Core, Hard and Trap items across every quadrilaterals, polygons, circles and 3D shapes cluster.",
  clusterNames: CLUSTER_NAMES,
  gateReviewHTML: "<p><strong>Warm-up done.</strong> The first 16 diagnostic questions are timed: you have 30 minutes for them. Some are quick; others take two or three steps, so plan your time. Some look routine but hide a common pitfall: read each question carefully before you answer. The last 4 diagnostic questions are challenge questions and are not timed. The re-check questions after the diagnostic are not timed either. If a question is eating your time, make your best choice and move on.</p><p>Each question carries a tier letter, which records how we built the question rather than telling you anything you need in order to answer it.</p><p>You will meet all six topics, mixed together. The clock starts when you continue, and it stops after question 16.</p>",
  timedSeconds: 1800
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
