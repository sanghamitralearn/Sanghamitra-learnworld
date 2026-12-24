// Quadrilaterals, Polygons, Circles and 3D Shapes — Grade 7, Level 1 (Core Fluency).
// Warm-up, diagnostic and spaced recheck items, converted from
// ch08-quadrilaterals-polygons-circles-solids-level-1.json (v4 text bank) by seed/tools/convertG7Json.js.
// Run with: node seed/mathSeedG7Ch8QuadrilateralsPolygonsCirclesSolidsL1.js
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const MathChapter = require('../model/MathChapter');
const MathQuestion = require('../model/MathQuestion');

const GRADE = "grade-7";
const GRADE_LABEL = "Grade 7";
const CHAPTER_SLUG = "ch-8-quadrilaterals-polygons-circles-solids";
const CHAPTER_NAME = "Quadrilaterals, Polygons, Circles and 3D Shapes";
const LEVEL = 1;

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
    "question": "How many right angles has a rectangle?",
    "options": [
      {
        "text": "\\(2\\) right angles",
        "correct": false,
        "feedback": "Chose \\(2\\) right angles. Counted the \\(2\\) pairs of equal sides instead of the corners; a rectangle has a right angle at each of its \\(4\\) corners, so it has \\(4\\).",
        "misconceptionId": "G7-POLYNAME:w1-A"
      },
      {
        "text": "\\(8\\) right angles",
        "correct": false,
        "feedback": "Chose \\(8\\) right angles. Counted a right angle at both ends of each of the \\(4\\) sides \\((4 × 2 = 8)\\), which counts every corner twice; each corner is shared by two sides, so there are \\(4\\).",
        "misconceptionId": "G7-POLYNAME:w1-B"
      },
      {
        "text": "\\(4\\) right angles",
        "correct": true,
        "feedback": "Correct. A rectangle has a right angle at each of its \\(4\\) corners, so it has \\(4\\) right angles."
      },
      {
        "text": "\\(0\\) right angles",
        "correct": false,
        "feedback": "Chose \\(0\\) right angles. Took a rectangle to lean like a parallelogram that has no right angle; a rectangle stands square, with every corner a right angle, so it has \\(4\\).",
        "misconceptionId": "G7-POLYNAME:w1-D"
      }
    ],
    "retryHint": "Sketch a rectangle and put a small square in each corner that is a right angle, then count the squares.",
    "backward": "No Stage 7 source covers the right angles of a rectangle; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-POLYNAME:w1-A",
        "description": "Chose \\(2\\) right angles",
        "rootCause": "Polygon Named by the Wrong Number of Sides — Counted the \\(2\\) pairs of equal sides instead of the corners; a rectangle has a right angle at each of its \\(4\\) corners, so it has \\(4\\).",
        "remediation": "Tri 3, quad 4, penta 5, hexa 6, hepta 7, octa 8, nona 9, deca 10. A polygon is closed and every side is straight; regular means equal sides AND equal angles."
      },
      {
        "misconceptionId": "G7-POLYNAME:w1-B",
        "description": "Chose \\(8\\) right angles",
        "rootCause": "Polygon Named by the Wrong Number of Sides — Counted a right angle at both ends of each of the \\(4\\) sides \\((4 × 2 = 8)\\), which counts every corner twice; each corner is shared by two sides, so there are \\(4\\).",
        "remediation": "Tri 3, quad 4, penta 5, hexa 6, hepta 7, octa 8, nona 9, deca 10. A polygon is closed and every side is straight; regular means equal sides AND equal angles."
      },
      {
        "misconceptionId": "G7-POLYNAME:w1-D",
        "description": "Chose \\(0\\) right angles",
        "rootCause": "Polygon Named by the Wrong Number of Sides — Took a rectangle to lean like a parallelogram that has no right angle; a rectangle stands square, with every corner a right angle, so it has \\(4\\).",
        "remediation": "Tri 3, quad 4, penta 5, hexa 6, hepta 7, octa 8, nona 9, deca 10. A polygon is closed and every side is straight; regular means equal sides AND equal angles."
      }
    ]
  },
  {
    "itemId": "w2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Regular polygons",
    "question": "How many sides has a regular pentagon?",
    "options": [
      {
        "text": "\\(6\\) sides",
        "correct": false,
        "feedback": "Chose \\(6\\) sides. Counted a hexagon's sides, as if penta meant six; a pentagon has \\(5\\) sides, one fewer than a hexagon.",
        "misconceptionId": "G7-POLYNAME:w2-A"
      },
      {
        "text": "\\(5\\) sides",
        "correct": true,
        "feedback": "Correct. Penta means five, so a pentagon has \\(5\\) sides, all equal in a regular one."
      },
      {
        "text": "\\(4\\) sides",
        "correct": false,
        "feedback": "Chose \\(4\\) sides. Counted a square's sides, as if penta meant four; a pentagon has \\(5\\) sides, one more than a square.",
        "misconceptionId": "G7-POLYNAME:w2-C"
      },
      {
        "text": "\\(10\\) sides",
        "correct": false,
        "feedback": "Chose \\(10\\) sides. Counted the sides and the corners together \\((5 + 5 = 10)\\); each corner sits between two sides, so there are only \\(5\\) sides.",
        "misconceptionId": "G7-POLYNAME:w2-D"
      }
    ],
    "retryHint": "Penta is the Greek word for five; count the corners and match them to the sides.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-POLYNAME:w2-A",
        "description": "Chose \\(6\\) sides",
        "rootCause": "Polygon Named by the Wrong Number of Sides — Counted a hexagon's sides, as if penta meant six; a pentagon has \\(5\\) sides, one fewer than a hexagon.",
        "remediation": "Tri 3, quad 4, penta 5, hexa 6, hepta 7, octa 8, nona 9, deca 10. A polygon is closed and every side is straight; regular means equal sides AND equal angles."
      },
      {
        "misconceptionId": "G7-POLYNAME:w2-C",
        "description": "Chose \\(4\\) sides",
        "rootCause": "Polygon Named by the Wrong Number of Sides — Counted a square's sides, as if penta meant four; a pentagon has \\(5\\) sides, one more than a square.",
        "remediation": "Tri 3, quad 4, penta 5, hexa 6, hepta 7, octa 8, nona 9, deca 10. A polygon is closed and every side is straight; regular means equal sides AND equal angles."
      },
      {
        "misconceptionId": "G7-POLYNAME:w2-D",
        "description": "Chose \\(10\\) sides",
        "rootCause": "Polygon Named by the Wrong Number of Sides — Counted the sides and the corners together \\((5 + 5 = 10)\\); each corner sits between two sides, so there are only \\(5\\) sides.",
        "remediation": "Tri 3, quad 4, penta 5, hexa 6, hepta 7, octa 8, nona 9, deca 10. A polygon is closed and every side is straight; regular means equal sides AND equal angles."
      }
    ]
  },
  {
    "itemId": "w3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Angles in quadrilaterals",
    "question": "Triangle ABC has \\(\\angle CAB = 48^{\\circ}\\) and \\(\\angle ABC = 73^{\\circ}\\). Find ∠BCA.",
    "options": [
      {
        "text": "\\(59^{\\circ}\\)",
        "correct": true,
        "feedback": "Correct. The angles of a triangle add to \\(180^{\\circ}\\), so \\(\\angle BCA = 180 − 48 − 73 = 59^{\\circ}\\)."
      },
      {
        "text": "\\(107^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(107^{\\circ}\\). Subtracted only ∠ABC from \\(180\\), \\(180 − 73 = 107^{\\circ}\\), and left out ∠CAB. Both given angles come off \\(180\\): \\(180 − 48 − 73 = 59^{\\circ}\\).",
        "misconceptionId": "G7-INCOMPLETE:w3-B"
      },
      {
        "text": "\\(121^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(121^{\\circ}\\). Added the two given angles, \\(48 + 73 = 121^{\\circ}\\), and stopped. The three angles of a triangle add to \\(180^{\\circ}\\), so \\(\\angle BCA = 180 − 121 = 59^{\\circ}\\).",
        "misconceptionId": "G7-QUADANGLE:w3-C"
      },
      {
        "text": "\\(61^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(61^{\\circ}\\). Subtracted \\(121\\) from \\(180\\) column by column, taking the smaller digit from the larger in each column. Regrouping properly, \\(180 − 121 = 59^{\\circ}\\).",
        "misconceptionId": "G7-COMPARE:w3-D"
      }
    ],
    "retryHint": "Add the two known angles first, then ask what is left of the total for the triangle.",
    "backward": "No Stage 7 source covers the angle sum of a triangle; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-INCOMPLETE:w3-B",
        "description": "Chose \\(107^{\\circ}\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Subtracted only ∠ABC from \\(180\\), \\(180 − 73 = 107^{\\circ}\\), and left out ∠CAB.",
        "remediation": "Both given angles come off \\(180\\): \\(180 − 48 − 73 = 59^{\\circ}\\)."
      },
      {
        "misconceptionId": "G7-QUADANGLE:w3-C",
        "description": "Chose \\(121^{\\circ}\\)",
        "rootCause": "Quadrilateral Angle Sum Misused (Equal Angles and 360) — Added the two given angles, \\(48 + 73 = 121^{\\circ}\\), and stopped.",
        "remediation": "The three angles of a triangle add to \\(180^{\\circ}\\), so \\(\\angle BCA = 180 − 121 = 59^{\\circ}\\)."
      },
      {
        "misconceptionId": "G7-COMPARE:w3-D",
        "description": "Chose \\(61^{\\circ}\\)",
        "rootCause": "Values Not Actually Compared — Subtracted \\(121\\) from \\(180\\) column by column, taking the smaller digit from the larger in each column.",
        "remediation": "Regrouping properly, \\(180 − 121 = 59^{\\circ}\\)."
      }
    ]
  },
  {
    "itemId": "w4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Circles: circumference and pi",
    "question": "Which line joins the centre of a circle to its edge?",
    "options": [
      {
        "text": "A diameter",
        "correct": false,
        "feedback": "Chose A diameter. Picked the line that crosses the whole circle through the centre; a line from the centre to the edge covers only half of that, so it is a radius.",
        "misconceptionId": "G7-CIRCLE:w4-A"
      },
      {
        "text": "The circumference",
        "correct": false,
        "feedback": "Chose The circumference. Picked the distance round the edge of the circle, but that is a curved boundary and not a line from the centre to the edge, which is a radius.",
        "misconceptionId": "G7-CIRCLE:w4-B"
      },
      {
        "text": "The centre",
        "correct": false,
        "feedback": "Chose The centre. Named the point in the middle, but the question asks for the line that starts at that point and ends at the edge, which is a radius.",
        "misconceptionId": "G7-WRONGQ:w4-C"
      },
      {
        "text": "A radius",
        "correct": true,
        "feedback": "Correct. A line from the centre to a point on the circle is a radius."
      }
    ],
    "retryHint": "Think of a spoke of a bicycle wheel: where does it start and where does it end?",
    "backward": "Radius, diameter and circumference of a circle, from Stage 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-CIRCLE:w4-A",
        "description": "Chose A diameter",
        "rootCause": "Circle Parts Confused (Radius, Diameter, Chord) — Picked the line that crosses the whole circle through the centre; a line from the centre to the edge covers only half of that, so it is a radius.",
        "remediation": "A radius runs from the centre to the circle; a diameter goes right across through the centre and is twice the radius, the longest chord; a chord joins two points on the circle; a tangent touches it at one point."
      },
      {
        "misconceptionId": "G7-CIRCLE:w4-B",
        "description": "Chose The circumference",
        "rootCause": "Circle Parts Confused (Radius, Diameter, Chord) — Picked the distance round the edge of the circle, but that is a curved boundary and not a line from the centre to the edge, which is a radius.",
        "remediation": "A radius runs from the centre to the circle; a diameter goes right across through the centre and is twice the radius, the longest chord; a chord joins two points on the circle; a tangent touches it at one point."
      },
      {
        "misconceptionId": "G7-WRONGQ:w4-C",
        "description": "Chose The centre",
        "rootCause": "Wrong Value Reported — Named the point in the middle, but the question asks for the line that starts at that point and ends at the edge, which is a radius.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      }
    ]
  },
  {
    "itemId": "w5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Line and rotational symmetry",
    "question": "Which letter can be folded so its two halves match exactly?",
    "options": [
      {
        "text": "the letter F",
        "correct": false,
        "feedback": "Chose the letter F. Looked at the straight upright stem and judged it matches its other half; the two arms stick out on one side only, so the halves do not match.",
        "misconceptionId": "G7-LINESYM:w5-A"
      },
      {
        "text": "the letter A",
        "correct": true,
        "feedback": "Correct. Fold the letter A down the middle and the left half lies exactly on the right half."
      },
      {
        "text": "the letter R",
        "correct": false,
        "feedback": "Chose the letter R. Matched the upright stem and the top loop and ignored the leg that points one way; the halves of the letter R do not fit.",
        "misconceptionId": "G7-LINESYM:w5-C"
      },
      {
        "text": "the letter G",
        "correct": false,
        "feedback": "Chose the letter G. Treated the round curve as the same on both sides and ignored the bar that sits on one side; the halves do not fit.",
        "misconceptionId": "G7-LINESYM:w5-D"
      }
    ],
    "retryHint": "Imagine a fold down the middle of each letter and ask whether the two halves would lie exactly on each other.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-LINESYM:w5-A",
        "description": "Chose the letter F",
        "rootCause": "Lines of Symmetry Miscounted (Folds That Match) — Looked at the straight upright stem and judged it matches its other half; the two arms stick out on one side only, so the halves do not match.",
        "remediation": "A line of symmetry is a fold that lays one half exactly on the other. Test every fold through the centre: a regular polygon with n sides has n lines; a rectangle has 2; a parallelogram has none."
      },
      {
        "misconceptionId": "G7-LINESYM:w5-C",
        "description": "Chose the letter R",
        "rootCause": "Lines of Symmetry Miscounted (Folds That Match) — Matched the upright stem and the top loop and ignored the leg that points one way; the halves of the letter R do not fit.",
        "remediation": "A line of symmetry is a fold that lays one half exactly on the other. Test every fold through the centre: a regular polygon with n sides has n lines; a rectangle has 2; a parallelogram has none."
      },
      {
        "misconceptionId": "G7-LINESYM:w5-D",
        "description": "Chose the letter G",
        "rootCause": "Lines of Symmetry Miscounted (Folds That Match) — Treated the round curve as the same on both sides and ignored the bar that sits on one side; the halves do not fit.",
        "remediation": "A line of symmetry is a fold that lays one half exactly on the other. Test every fold through the centre: a regular polygon with n sides has n lines; a rectangle has 2; a parallelogram has none."
      }
    ]
  },
  {
    "itemId": "w6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "3D shapes",
    "question": "How many faces does a die have in all?",
    "options": [
      {
        "text": "\\(4\\) faces",
        "correct": false,
        "feedback": "Chose \\(4\\) faces. Counted the four faces round the sides and left out the top and the bottom; \\(4 + 2 = 6\\) faces in all.",
        "misconceptionId": "G7-FACECOUNT:w6-A"
      },
      {
        "text": "\\(8\\) faces",
        "correct": false,
        "feedback": "Chose \\(8\\) faces. Counted the vertices, \\(8\\), instead of the faces; a die has \\(8\\) vertices but only \\(6\\) faces.",
        "misconceptionId": "G7-POLYNAME:w6-B"
      },
      {
        "text": "\\(6\\) faces",
        "correct": true,
        "feedback": "Correct. A die has \\(4\\) faces round the sides plus a top and a bottom, \\(4 + 2 = 6\\)."
      },
      {
        "text": "\\(12\\) faces",
        "correct": false,
        "feedback": "Chose \\(12\\) faces. Counted the edges, \\(12\\), instead of the faces; a die has \\(12\\) edges but only \\(6\\) faces.",
        "misconceptionId": "G7-AREAPERIM:w6-D"
      }
    ],
    "retryHint": "Count the squares on the sides of a die, then add the top and the bottom.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-FACECOUNT:w6-A",
        "description": "Chose \\(4\\) faces",
        "rootCause": "Faces of a Cuboid Miscounted (Surface Area) — Counted the four faces round the sides and left out the top and the bottom; \\(4 + 2 = 6\\) faces in all.",
        "remediation": "A cuboid has 6 faces in 3 equal pairs; a closed cube has 6 equal faces. List every pair before adding, and leave out only faces that are hidden or missing."
      },
      {
        "misconceptionId": "G7-POLYNAME:w6-B",
        "description": "Chose \\(8\\) faces",
        "rootCause": "Polygon Named by the Wrong Number of Sides — Counted the vertices, \\(8\\), instead of the faces; a die has \\(8\\) vertices but only \\(6\\) faces.",
        "remediation": "Tri 3, quad 4, penta 5, hexa 6, hepta 7, octa 8, nona 9, deca 10. A polygon is closed and every side is straight; regular means equal sides AND equal angles."
      },
      {
        "misconceptionId": "G7-AREAPERIM:w6-D",
        "description": "Chose \\(12\\) faces",
        "rootCause": "Area and Perimeter Confused — Counted the edges, \\(12\\), instead of the faces; a die has \\(12\\) edges but only \\(6\\) faces.",
        "remediation": "Perimeter is the distance round the edge, in cm or m. Area is the space inside, counted in squares, cm² or m²."
      }
    ]
  },
  {
    "itemId": "w7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Quadrilaterals: types and properties",
    "question": "AB ∥ CD. What does the sign ∥ tell you?",
    "options": [
      {
        "text": "AB and CD are equal in length",
        "correct": false,
        "feedback": "Chose AB and CD are equal in length. Read the two bars of the sign as an equals sign; the bars tell the direction of the lines, not their length, and parallel lines can be long or short.",
        "misconceptionId": "G7-SIGN:w7-A"
      },
      {
        "text": "AB and CD meet at a point",
        "correct": false,
        "feedback": "Chose AB and CD meet at a point. Took the sign to join the two lines at a point, as at a vertex; parallel lines never meet however far they are drawn.",
        "misconceptionId": "G7-SOLIDPARTS:w7-B"
      },
      {
        "text": "AB and CD cross at a right angle",
        "correct": false,
        "feedback": "Chose AB and CD cross at a right angle. Mixed the sign up with the one for lines at right angles; parallel lines never cross at all, so they cannot make a right angle.",
        "misconceptionId": "G7-QUADNAME:w7-C"
      },
      {
        "text": "AB and CD stay the same distance apart and never meet",
        "correct": true,
        "feedback": "Correct. The sign ∥ means parallel: AB and CD run side by side, stay the same distance apart and never meet."
      }
    ],
    "retryHint": "Think of the two bars of the sign as two lines drawn side by side, like two rails of a track.",
    "backward": "No Stage 7 source covers the sign for parallel lines; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-SIGN:w7-A",
        "description": "Chose AB and CD are equal in length",
        "rootCause": "Sign Error (Negative Numbers) — Read the two bars of the sign as an equals sign; the bars tell the direction of the lines, not their length, and parallel lines can be long or short.",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G7-SOLIDPARTS:w7-B",
        "description": "Chose AB and CD meet at a point",
        "rootCause": "Faces, Edges and Vertices Confused (3D Shapes) — Took the sign to join the two lines at a point, as at a vertex; parallel lines never meet however far they are drawn.",
        "remediation": "A face is a flat surface, an edge is where two faces meet, a vertex is a corner where edges meet. A cuboid has 6 faces, 12 edges, 8 vertices."
      },
      {
        "misconceptionId": "G7-QUADNAME:w7-C",
        "description": "Chose AB and CD cross at a right angle",
        "rootCause": "Quadrilateral Named From the Wrong Property (Parallel and Equal Sides) — Mixed the sign up with the one for lines at right angles; parallel lines never cross at all, so they cannot make a right angle.",
        "remediation": "Trapezium: exactly one pair of parallel sides. Parallelogram: two pairs. Rhombus: four equal sides. Rectangle: four right angles. Square: both. Kite: two pairs of equal sides next to each other."
      }
    ]
  },
  {
    "itemId": "w8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Regular polygons",
    "question": "A regular polygon has equal sides and equal what?",
    "options": [
      {
        "text": "equal angles",
        "correct": true,
        "feedback": "Correct. A regular polygon has all sides equal and all angles equal."
      },
      {
        "text": "parallel sides",
        "correct": false,
        "feedback": "Chose parallel sides. Took the property of a parallelogram; a regular triangle has no parallel sides, so parallel sides cannot be the rule.",
        "misconceptionId": "G7-POLYNAME:w8-B"
      },
      {
        "text": "equal diagonals",
        "correct": false,
        "feedback": "Chose equal diagonals. Took the property of a rectangle for the whole family; a regular polygon needs its angles equal, and a regular triangle has no diagonals at all.",
        "misconceptionId": "G7-POLYNAME:w8-C"
      },
      {
        "text": "right angles",
        "correct": false,
        "feedback": "Chose right angles. Took the property of a square; a regular triangle has no right angle, so the angles are equal but not always \\(90^{\\circ}\\).",
        "misconceptionId": "G7-POLYNAME:w8-D"
      }
    ],
    "retryHint": "Think of a regular triangle: its sides are equal and so is something else about its corners.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-POLYNAME:w8-B",
        "description": "Chose parallel sides",
        "rootCause": "Polygon Named by the Wrong Number of Sides — Took the property of a parallelogram; a regular triangle has no parallel sides, so parallel sides cannot be the rule.",
        "remediation": "Tri 3, quad 4, penta 5, hexa 6, hepta 7, octa 8, nona 9, deca 10. A polygon is closed and every side is straight; regular means equal sides AND equal angles."
      },
      {
        "misconceptionId": "G7-POLYNAME:w8-C",
        "description": "Chose equal diagonals",
        "rootCause": "Polygon Named by the Wrong Number of Sides — Took the property of a rectangle for the whole family; a regular polygon needs its angles equal, and a regular triangle has no diagonals at all.",
        "remediation": "Tri 3, quad 4, penta 5, hexa 6, hepta 7, octa 8, nona 9, deca 10. A polygon is closed and every side is straight; regular means equal sides AND equal angles."
      },
      {
        "misconceptionId": "G7-POLYNAME:w8-D",
        "description": "Chose right angles",
        "rootCause": "Polygon Named by the Wrong Number of Sides — Took the property of a square; a regular triangle has no right angle, so the angles are equal but not always \\(90^{\\circ}\\).",
        "remediation": "Tri 3, quad 4, penta 5, hexa 6, hepta 7, octa 8, nona 9, deca 10. A polygon is closed and every side is straight; regular means equal sides AND equal angles."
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
    "question": "Which shape must have four equal sides and four right angles?",
    "options": [
      {
        "text": "rectangle",
        "correct": false,
        "feedback": "Chose rectangle. Used the four right angles and left out the equal sides; the sides of a rectangle come in two lengths unless it is a square, so it need not have four equal sides.",
        "misconceptionId": "G7-QUADNAME:d1-A"
      },
      {
        "text": "square",
        "correct": true,
        "feedback": "Correct. Four equal sides and four right angles together make a square."
      },
      {
        "text": "parallelogram",
        "correct": false,
        "feedback": "Chose parallelogram. Used only the two pairs of parallel sides; a parallelogram needs neither equal sides nor right angles, so neither property must hold.",
        "misconceptionId": "G7-QUADNAME:d1-C"
      },
      {
        "text": "rhombus",
        "correct": false,
        "feedback": "Chose rhombus. Used the four equal sides and left out the right angles; a rhombus can lean, with angles that are not right angles, so it need not have four right angles.",
        "misconceptionId": "G7-QUADNAME:d1-D"
      }
    ],
    "backward": "No Stage 7 source covers naming a quadrilateral from its sides and angles; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-QUADNAME:d1-A",
        "description": "Chose rectangle",
        "rootCause": "Quadrilateral Named From the Wrong Property (Parallel and Equal Sides) — Used the four right angles and left out the equal sides; the sides of a rectangle come in two lengths unless it is a square, so it need not have four equal sides.",
        "remediation": "Trapezium: exactly one pair of parallel sides. Parallelogram: two pairs. Rhombus: four equal sides. Rectangle: four right angles. Square: both. Kite: two pairs of equal sides next to each other."
      },
      {
        "misconceptionId": "G7-QUADNAME:d1-C",
        "description": "Chose parallelogram",
        "rootCause": "Quadrilateral Named From the Wrong Property (Parallel and Equal Sides) — Used only the two pairs of parallel sides; a parallelogram needs neither equal sides nor right angles, so neither property must hold.",
        "remediation": "Trapezium: exactly one pair of parallel sides. Parallelogram: two pairs. Rhombus: four equal sides. Rectangle: four right angles. Square: both. Kite: two pairs of equal sides next to each other."
      },
      {
        "misconceptionId": "G7-QUADNAME:d1-D",
        "description": "Chose rhombus",
        "rootCause": "Quadrilateral Named From the Wrong Property (Parallel and Equal Sides) — Used the four equal sides and left out the right angles; a rhombus can lean, with angles that are not right angles, so it need not have four right angles.",
        "remediation": "Trapezium: exactly one pair of parallel sides. Parallelogram: two pairs. Rhombus: four equal sides. Rectangle: four right angles. Square: both. Kite: two pairs of equal sides next to each other."
      }
    ]
  },
  {
    "itemId": "d2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Regular polygons",
    "question": "What is the order of rotation of a regular hexagon?",
    "options": [
      {
        "text": "rotational symmetry of order \\(3\\)",
        "correct": false,
        "feedback": "Chose rotational symmetry of order \\(3\\). Halved the number of sides \\((6 ÷ 2 = 3)\\) as if the shape matched itself only every other corner; it matches itself at every corner, so the order is \\(6\\).",
        "misconceptionId": "G7-ORDERROT:d2-A"
      },
      {
        "text": "rotational symmetry of order \\(1\\)",
        "correct": false,
        "feedback": "Chose rotational symmetry of order \\(1\\). Counted only the full turn back to the start; the hexagon also fits onto itself after each sixth of a turn, so the order is \\(6\\).",
        "misconceptionId": "G7-ORDERROT:d2-B"
      },
      {
        "text": "rotational symmetry of order \\(12\\)",
        "correct": false,
        "feedback": "Chose rotational symmetry of order \\(12\\). Counted the \\(6\\) corners and the \\(6\\) sides together \\((6 + 6 = 12)\\); each position is counted once, so the order is \\(6\\).",
        "misconceptionId": "G7-ORDERROT:d2-C"
      },
      {
        "text": "rotational symmetry of order \\(6\\)",
        "correct": true,
        "feedback": "Correct. A regular hexagon has \\(6\\) sides and fits onto itself in \\(6\\) positions, so its order is \\(6\\)."
      }
    ],
    "backward": "No Stage 7 source covers the link between the sides and the order of rotation of a regular polygon; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-ORDERROT:d2-A",
        "description": "Chose rotational symmetry of order \\(3\\)",
        "rootCause": "Order of Rotational Symmetry Miscounted (Fits in a Full Turn) — Halved the number of sides \\((6 ÷ 2 = 3)\\) as if the shape matched itself only every other corner; it matches itself at every corner, so the order is \\(6\\).",
        "remediation": "The order counts how many times a shape fits onto itself in one full turn, including the full turn itself: order = 360° ÷ the smallest turn that fits. A shape that fits only after a full turn has order 1."
      },
      {
        "misconceptionId": "G7-ORDERROT:d2-B",
        "description": "Chose rotational symmetry of order \\(1\\)",
        "rootCause": "Order of Rotational Symmetry Miscounted (Fits in a Full Turn) — Counted only the full turn back to the start; the hexagon also fits onto itself after each sixth of a turn, so the order is \\(6\\).",
        "remediation": "The order counts how many times a shape fits onto itself in one full turn, including the full turn itself: order = 360° ÷ the smallest turn that fits. A shape that fits only after a full turn has order 1."
      },
      {
        "misconceptionId": "G7-ORDERROT:d2-C",
        "description": "Chose rotational symmetry of order \\(12\\)",
        "rootCause": "Order of Rotational Symmetry Miscounted (Fits in a Full Turn) — Counted the \\(6\\) corners and the \\(6\\) sides together \\((6 + 6 = 12)\\); each position is counted once, so the order is \\(6\\).",
        "remediation": "The order counts how many times a shape fits onto itself in one full turn, including the full turn itself: order = 360° ÷ the smallest turn that fits. A shape that fits only after a full turn has order 1."
      }
    ]
  },
  {
    "itemId": "d3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Angles in quadrilaterals",
    "question": "Quadrilateral ABCD has \\(\\angle DAB = 95^{\\circ}\\), \\(\\angle ABC = 105^{\\circ}\\), \\(\\angle BCD = 77^{\\circ}\\). Find ∠CDA.",
    "options": [
      {
        "text": "\\(160^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(160^{\\circ}\\). Subtracted only two of the angles from \\(360\\), \\(360 − 95 − 105 = 160^{\\circ}\\), and left out ∠BCD. All three come off \\(360\\): \\(360 − 95 − 105 − 77 = 83^{\\circ}\\).",
        "misconceptionId": "G7-INCOMPLETE:d3-A"
      },
      {
        "text": "\\(93^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(93^{\\circ}\\). Subtracted \\(277\\) from \\(360\\) and borrowed for the ones but did not reduce the tens digit, giving \\(93\\). Regrouping properly, \\(360 − 277 = 83^{\\circ}\\).",
        "misconceptionId": "G7-BORROW:d3-B"
      },
      {
        "text": "\\(83^{\\circ}\\)",
        "correct": true,
        "feedback": "Correct. The angles of a quadrilateral add to \\(360^{\\circ}\\), so \\(\\angle CDA = 360 − 95 − 105 − 77 = 83^{\\circ}\\)."
      },
      {
        "text": "\\(277^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(277^{\\circ}\\). Added the three given angles, \\(95 + 105 + 77 = 277^{\\circ}\\), and stopped. The fourth angle is what is left of \\(360^{\\circ}\\): \\(360 − 277 = 83^{\\circ}\\).",
        "misconceptionId": "G7-QUADANGLE:d3-D"
      }
    ],
    "backward": "The angles of a quadrilateral add to \\(360^{\\circ}\\), from Stage 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-INCOMPLETE:d3-A",
        "description": "Chose \\(160^{\\circ}\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Subtracted only two of the angles from \\(360\\), \\(360 − 95 − 105 = 160^{\\circ}\\), and left out ∠BCD.",
        "remediation": "All three come off \\(360\\): \\(360 − 95 − 105 − 77 = 83^{\\circ}\\)."
      },
      {
        "misconceptionId": "G7-BORROW:d3-B",
        "description": "Chose \\(93^{\\circ}\\)",
        "rootCause": "Borrowing Error in Subtraction — Subtracted \\(277\\) from \\(360\\) and borrowed for the ones but did not reduce the tens digit, giving \\(93\\).",
        "remediation": "Regrouping properly, \\(360 − 277 = 83^{\\circ}\\)."
      },
      {
        "misconceptionId": "G7-QUADANGLE:d3-D",
        "description": "Chose \\(277^{\\circ}\\)",
        "rootCause": "Quadrilateral Angle Sum Misused (Equal Angles and 360) — Added the three given angles, \\(95 + 105 + 77 = 277^{\\circ}\\), and stopped.",
        "remediation": "The fourth angle is what is left of \\(360^{\\circ}\\): \\(360 − 277 = 83^{\\circ}\\)."
      }
    ]
  },
  {
    "itemId": "d4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Circles: circumference and pi",
    "question": "What is the diameter of this circle?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 287.352 276\" width=\"287.352\" height=\"276\" role=\"img\" aria-label=\"A circle; the centre marked O; a radius OA labelled 7 cm.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A circle; the centre marked O; a radius OA labelled 7 cm.</title>\n<circle class=\"circle\" cx=\"138\" cy=\"138\" r=\"78\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"2.5\"/>\n<line class=\"radius\" x1=\"138\" y1=\"138\" x2=\"208.692\" y2=\"105.036\" stroke=\"#bb7125\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<circle class=\"centre\" cx=\"138\" cy=\"138\" r=\"3.5\" fill=\"#1f2937\"/>\n<text class=\"vertex\" x=\"221.652\" y=\"98.992\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">A</text>\n<text class=\"dim-label\" x=\"162.889\" y=\"99.094\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">7 cm</text>\n<text class=\"vertex\" x=\"125.616\" y=\"145.15\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">O</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(d = 14\\) cm",
        "correct": true,
        "feedback": "Correct. The diameter is twice the radius: \\(d = 2 × 7 = 14\\) cm."
      },
      {
        "text": "\\(d = 21\\) cm",
        "correct": false,
        "feedback": "Chose \\(d = 21\\) cm. Multiplied the radius by \\(3\\), \\(3 × 7 = 21\\), but the diameter is two radii, not three: \\(2 × 7 = 14\\) cm.",
        "misconceptionId": "G7-CIRCLE:d4-B"
      },
      {
        "text": "\\(d = 7\\) cm",
        "correct": false,
        "feedback": "Chose \\(d = 7\\) cm. Gave the radius back as the diameter, but the diameter is twice the radius: \\(2 × 7 = 14\\) cm.",
        "misconceptionId": "G7-CIRCLE:d4-C"
      },
      {
        "text": "\\(d = 3.5\\) cm",
        "correct": false,
        "feedback": "Chose \\(d = 3.5\\) cm. Halved the radius, \\(7 ÷ 2 = 3.5\\), but the diameter is twice the radius, so multiply: \\(2 × 7 = 14\\) cm.",
        "misconceptionId": "G7-CIRCLE:d4-D"
      }
    ],
    "backward": "Radius, diameter and circumference of a circle, from Stage 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-CIRCLE:d4-B",
        "description": "Chose \\(d = 21\\) cm",
        "rootCause": "Circle Parts Confused (Radius, Diameter, Chord) — Multiplied the radius by \\(3\\), \\(3 × 7 = 21\\), but the diameter is two radii, not three: \\(2 × 7 = 14\\) cm.",
        "remediation": "A radius runs from the centre to the circle; a diameter goes right across through the centre and is twice the radius, the longest chord; a chord joins two points on the circle; a tangent touches it at one point."
      },
      {
        "misconceptionId": "G7-CIRCLE:d4-C",
        "description": "Chose \\(d = 7\\) cm",
        "rootCause": "Circle Parts Confused (Radius, Diameter, Chord) — Gave the radius back as the diameter, but the diameter is twice the radius: \\(2 × 7 = 14\\) cm.",
        "remediation": "A radius runs from the centre to the circle; a diameter goes right across through the centre and is twice the radius, the longest chord; a chord joins two points on the circle; a tangent touches it at one point."
      },
      {
        "misconceptionId": "G7-CIRCLE:d4-D",
        "description": "Chose \\(d = 3.5\\) cm",
        "rootCause": "Circle Parts Confused (Radius, Diameter, Chord) — Halved the radius, \\(7 ÷ 2 = 3.5\\), but the diameter is twice the radius, so multiply: \\(2 × 7 = 14\\) cm.",
        "remediation": "A radius runs from the centre to the circle; a diameter goes right across through the centre and is twice the radius, the longest chord; a chord joins two points on the circle; a tangent touches it at one point."
      }
    ]
  },
  {
    "itemId": "d5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Line and rotational symmetry",
    "question": "How many lines of symmetry has a rectangle?",
    "options": [
      {
        "text": "\\(4\\) lines of symmetry",
        "correct": false,
        "feedback": "Chose \\(4\\) lines of symmetry. Counted the two diagonals as mirror lines as well as the two middle lines; a fold along a diagonal does not make the halves match, so only \\(2\\) count.",
        "misconceptionId": "G7-LINESYM:d5-A"
      },
      {
        "text": "\\(1\\) line of symmetry",
        "correct": false,
        "feedback": "Chose \\(1\\) line of symmetry. Found one middle fold and stopped; there is a second middle fold across the other way, so there are \\(2\\).",
        "misconceptionId": "G7-LINESYM:d5-B"
      },
      {
        "text": "\\(0\\) lines of symmetry",
        "correct": false,
        "feedback": "Chose \\(0\\) lines of symmetry. Took the unequal sides to mean no fold can work; each middle fold still makes matching halves, so there are \\(2\\).",
        "misconceptionId": "G7-LINESYM:d5-C"
      },
      {
        "text": "\\(2\\) lines of symmetry",
        "correct": true,
        "feedback": "Correct. A rectangle folds into matching halves along the line joining the midpoints of its long sides and the line joining the midpoints of its short sides, so \\(2\\) lines."
      }
    ],
    "backward": "Reflective symmetry and the order of rotational symmetry of 2D shapes, from Stage 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-LINESYM:d5-A",
        "description": "Chose \\(4\\) lines of symmetry",
        "rootCause": "Lines of Symmetry Miscounted (Folds That Match) — Counted the two diagonals as mirror lines as well as the two middle lines; a fold along a diagonal does not make the halves match, so only \\(2\\) count.",
        "remediation": "A line of symmetry is a fold that lays one half exactly on the other. Test every fold through the centre: a regular polygon with n sides has n lines; a rectangle has 2; a parallelogram has none."
      },
      {
        "misconceptionId": "G7-LINESYM:d5-B",
        "description": "Chose \\(1\\) line of symmetry",
        "rootCause": "Lines of Symmetry Miscounted (Folds That Match) — Found one middle fold and stopped; there is a second middle fold across the other way, so there are \\(2\\).",
        "remediation": "A line of symmetry is a fold that lays one half exactly on the other. Test every fold through the centre: a regular polygon with n sides has n lines; a rectangle has 2; a parallelogram has none."
      },
      {
        "misconceptionId": "G7-LINESYM:d5-C",
        "description": "Chose \\(0\\) lines of symmetry",
        "rootCause": "Lines of Symmetry Miscounted (Folds That Match) — Took the unequal sides to mean no fold can work; each middle fold still makes matching halves, so there are \\(2\\).",
        "remediation": "A line of symmetry is a fold that lays one half exactly on the other. Test every fold through the centre: a regular polygon with n sides has n lines; a rectangle has 2; a parallelogram has none."
      }
    ]
  },
  {
    "itemId": "d6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "3D shapes",
    "question": "How many edges has the solid?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 305.779 313.329\" width=\"305.779\" height=\"313.329\" role=\"img\" aria-label=\"A solid with a flat square base and four triangular sloping faces that meet at one point above the base, drawn in an isometric style as seen from above and in front of its right-hand side. The edges that cannot be seen from the viewer are drawn dashed.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A solid with a flat square base and four triangular sloping faces that meet at one point above the base, drawn in an isometric style as seen from above and in front of its right-hand side. The edges that cannot be seen from the viewer are drawn dashed.</title>\n<line class=\"edge-hidden\" x1=\"128\" y1=\"174.815\" x2=\"245.779\" y2=\"203.553\" stroke=\"#4b3317\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<line class=\"edge-hidden\" x1=\"128\" y1=\"174.815\" x2=\"60\" y2=\"224.591\" stroke=\"#4b3317\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<line class=\"edge-hidden\" x1=\"128\" y1=\"174.815\" x2=\"152.89\" y2=\"60\" stroke=\"#4b3317\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"245.779\" y1=\"203.553\" x2=\"177.779\" y2=\"253.329\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"245.779\" y1=\"203.553\" x2=\"152.89\" y2=\"60\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"177.779\" y1=\"253.329\" x2=\"60\" y2=\"224.591\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"177.779\" y1=\"253.329\" x2=\"152.89\" y2=\"60\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"60\" y1=\"224.591\" x2=\"152.89\" y2=\"60\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n</svg></div>",
    "options": [
      {
        "text": "\\(5\\) edges",
        "correct": false,
        "feedback": "Chose \\(5\\) edges. Counted the vertices, \\(5\\), instead of the edges; the \\(5\\) vertices are the \\(4\\) corners of the base and the point, and the edges number \\(8\\).",
        "misconceptionId": "G7-POLYNAME:d6-A"
      },
      {
        "text": "\\(8\\) edges",
        "correct": true,
        "feedback": "Correct. The square base has \\(4\\) edges and \\(4\\) more edges rise from its corners to the point, \\(4 + 4 = 8\\)."
      },
      {
        "text": "\\(4\\) edges",
        "correct": false,
        "feedback": "Chose \\(4\\) edges. Counted only the four edges that rise to the point and left out the four edges of the base; \\(4 + 4 = 8\\).",
        "misconceptionId": "G7-SOLIDPARTS:d6-C"
      },
      {
        "text": "\\(12\\) edges",
        "correct": false,
        "feedback": "Chose \\(12\\) edges. Counted the three edges of each of the four triangular faces, \\(4 × 3 = 12\\), which counts every sloping edge twice; the solid has \\(8\\) edges.",
        "misconceptionId": "G7-SOLIDPARTS:d6-D"
      }
    ],
    "backward": "No Stage 7 source covers counting the edges of a drawn solid; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-POLYNAME:d6-A",
        "description": "Chose \\(5\\) edges",
        "rootCause": "Polygon Named by the Wrong Number of Sides — Counted the vertices, \\(5\\), instead of the edges; the \\(5\\) vertices are the \\(4\\) corners of the base and the point, and the edges number \\(8\\).",
        "remediation": "Tri 3, quad 4, penta 5, hexa 6, hepta 7, octa 8, nona 9, deca 10. A polygon is closed and every side is straight; regular means equal sides AND equal angles."
      },
      {
        "misconceptionId": "G7-SOLIDPARTS:d6-C",
        "description": "Chose \\(4\\) edges",
        "rootCause": "Faces, Edges and Vertices Confused (3D Shapes) — Counted only the four edges that rise to the point and left out the four edges of the base; \\(4 + 4 = 8\\).",
        "remediation": "A face is a flat surface, an edge is where two faces meet, a vertex is a corner where edges meet. A cuboid has 6 faces, 12 edges, 8 vertices."
      },
      {
        "misconceptionId": "G7-SOLIDPARTS:d6-D",
        "description": "Chose \\(12\\) edges",
        "rootCause": "Faces, Edges and Vertices Confused (3D Shapes) — Counted the three edges of each of the four triangular faces, \\(4 × 3 = 12\\), which counts every sloping edge twice; the solid has \\(8\\) edges.",
        "remediation": "A face is a flat surface, an edge is where two faces meet, a vertex is a corner where edges meet. A cuboid has 6 faces, 12 edges, 8 vertices."
      }
    ]
  },
  {
    "itemId": "d7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Quadrilaterals: types and properties",
    "question": "How many pairs of parallel sides has a rhombus?",
    "options": [
      {
        "text": "\\(2\\) pairs of parallel sides",
        "correct": true,
        "feedback": "Correct. Each side of a rhombus is parallel to the side opposite it, so its \\(4\\) sides make \\(4 ÷ 2 = 2\\) pairs of parallel sides."
      },
      {
        "text": "\\(1\\) pair of parallel sides",
        "correct": false,
        "feedback": "Chose \\(1\\) pair of parallel sides. Counted only one pair, as for a trapezium; in a rhombus both pairs of opposite sides are parallel, so there are \\(2\\) pairs.",
        "misconceptionId": "G7-QUADNAME:d7-B"
      },
      {
        "text": "\\(4\\) pairs of parallel sides",
        "correct": false,
        "feedback": "Chose \\(4\\) pairs of parallel sides. Made a pair out of each of the \\(4\\) sides; a pair needs two sides, so the \\(4\\) sides make \\(4 ÷ 2 = 2\\) pairs.",
        "misconceptionId": "G7-PAIRS:d7-C"
      },
      {
        "text": "\\(0\\) pairs of parallel sides",
        "correct": false,
        "feedback": "Chose \\(0\\) pairs of parallel sides. Took the leaning sides of a rhombus to be unparallel, as in a kite; each side of a rhombus runs parallel to the side opposite it, which gives \\(2\\) pairs.",
        "misconceptionId": "G7-QUADNAME:d7-D"
      }
    ],
    "backward": "No Stage 7 source covers counting the pairs of parallel sides of a rhombus; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-QUADNAME:d7-B",
        "description": "Chose \\(1\\) pair of parallel sides",
        "rootCause": "Quadrilateral Named From the Wrong Property (Parallel and Equal Sides) — Counted only one pair, as for a trapezium; in a rhombus both pairs of opposite sides are parallel, so there are \\(2\\) pairs.",
        "remediation": "Trapezium: exactly one pair of parallel sides. Parallelogram: two pairs. Rhombus: four equal sides. Rectangle: four right angles. Square: both. Kite: two pairs of equal sides next to each other."
      },
      {
        "misconceptionId": "G7-PAIRS:d7-C",
        "description": "Chose \\(4\\) pairs of parallel sides",
        "rootCause": "Adding in a Good Order Not Used (Method Choice) — Made a pair out of each of the \\(4\\) sides; a pair needs two sides, so the \\(4\\) sides make \\(4 ÷ 2 = 2\\) pairs.",
        "remediation": "Look for numbers that make 10 or 100 together and add those first; pick the method that suits the numbers."
      },
      {
        "misconceptionId": "G7-QUADNAME:d7-D",
        "description": "Chose \\(0\\) pairs of parallel sides",
        "rootCause": "Quadrilateral Named From the Wrong Property (Parallel and Equal Sides) — Took the leaning sides of a rhombus to be unparallel, as in a kite; each side of a rhombus runs parallel to the side opposite it, which gives \\(2\\) pairs.",
        "remediation": "Trapezium: exactly one pair of parallel sides. Parallelogram: two pairs. Rhombus: four equal sides. Rectangle: four right angles. Square: both. Kite: two pairs of equal sides next to each other."
      }
    ]
  },
  {
    "itemId": "d8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Regular polygons",
    "question": "How many mirror lines has this regular polygon?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 285.134 292.95\" width=\"285.134\" height=\"292.95\" role=\"img\" aria-label=\"A polygon ABCDEFGH with eight sides; a dashed line through A and E.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A polygon ABCDEFGH with eight sides; a dashed line through A and E.</title>\n<polygon class=\"shape\" data-names=\"ABCDEFGH\" points=\"115.702,211.331 169.431,211.331 207.423,173.34 207.423,119.611 169.431,81.619 115.702,81.619 77.71,119.611 77.71,173.34\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<line class=\"mirror\" x1=\"106.748\" y1=\"232.95\" x2=\"178.386\" y2=\"60\" stroke=\"#bb7125\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<text class=\"vertex\" x=\"99.7\" y=\"221.3\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">A</text>\n<text class=\"vertex\" x=\"174.406\" y=\"223.342\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">B</text>\n<text class=\"vertex\" x=\"219.434\" y=\"178.314\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">C</text>\n<text class=\"vertex\" x=\"219.434\" y=\"114.636\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">D</text>\n<text class=\"vertex\" x=\"185.4\" y=\"71.6\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">E</text>\n<text class=\"vertex\" x=\"110.728\" y=\"69.608\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">F</text>\n<text class=\"vertex\" x=\"65.7\" y=\"114.636\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">G</text>\n<text class=\"vertex\" x=\"65.7\" y=\"178.314\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">H</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(4\\) mirror lines",
        "correct": false,
        "feedback": "Chose \\(4\\) mirror lines. Counted only the lines through opposite corners \\((8 ÷ 2 = 4)\\) and forgot the lines through the middles of opposite sides; both kinds count, so there are \\(8\\).",
        "misconceptionId": "G7-POLYNAME:d8-A"
      },
      {
        "text": "\\(1\\) mirror line",
        "correct": false,
        "feedback": "Chose \\(1\\) mirror line. Counted only the one dashed line drawn; the dashed line is one of the mirror lines, and a regular octagon has \\(8\\) in all.",
        "misconceptionId": "G7-LINESYM:d8-B"
      },
      {
        "text": "\\(8\\) mirror lines",
        "correct": true,
        "feedback": "Correct. The figure has \\(8\\) sides, and a regular polygon has one mirror line for each side, so \\(8\\) mirror lines."
      },
      {
        "text": "\\(2\\) mirror lines",
        "correct": false,
        "feedback": "Chose \\(2\\) mirror lines. Counted only the upright and the sideways line, as for a rectangle; an octagon also has slanting lines, so it has \\(8\\).",
        "misconceptionId": "G7-LINESYM:d8-D"
      }
    ],
    "backward": "No Stage 7 source covers the link between the sides and the mirror lines of a regular polygon; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-POLYNAME:d8-A",
        "description": "Chose \\(4\\) mirror lines",
        "rootCause": "Polygon Named by the Wrong Number of Sides — Counted only the lines through opposite corners \\((8 ÷ 2 = 4)\\) and forgot the lines through the middles of opposite sides; both kinds count, so there are \\(8\\).",
        "remediation": "Tri 3, quad 4, penta 5, hexa 6, hepta 7, octa 8, nona 9, deca 10. A polygon is closed and every side is straight; regular means equal sides AND equal angles."
      },
      {
        "misconceptionId": "G7-LINESYM:d8-B",
        "description": "Chose \\(1\\) mirror line",
        "rootCause": "Lines of Symmetry Miscounted (Folds That Match) — Counted only the one dashed line drawn; the dashed line is one of the mirror lines, and a regular octagon has \\(8\\) in all.",
        "remediation": "A line of symmetry is a fold that lays one half exactly on the other. Test every fold through the centre: a regular polygon with n sides has n lines; a rectangle has 2; a parallelogram has none."
      },
      {
        "misconceptionId": "G7-LINESYM:d8-D",
        "description": "Chose \\(2\\) mirror lines",
        "rootCause": "Lines of Symmetry Miscounted (Folds That Match) — Counted only the upright and the sideways line, as for a rectangle; an octagon also has slanting lines, so it has \\(8\\).",
        "remediation": "A line of symmetry is a fold that lays one half exactly on the other. Test every fold through the centre: a regular polygon with n sides has n lines; a rectangle has 2; a parallelogram has none."
      }
    ]
  },
  {
    "itemId": "d9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Angles in quadrilaterals",
    "question": "ABCD is a parallelogram. Find ∠BCD.<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 313.67 253.762\" width=\"313.67\" height=\"253.762\" role=\"img\" aria-label=\"A quadrilateral ABCD; angles marked: 86° at A; x at C. The figure is not drawn to scale.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A quadrilateral ABCD; angles marked: 86° at A; x at C. The figure is not drawn to scale.</title>\n<polygon class=\"quad\" data-names=\"ABCD\" points=\"75.208,178.754 231.208,178.754 238.462,75.008 82.462,75.008\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<path class=\"angle-arc\" d=\"M 102.508 178.754 A 27.3 27.3 0 0 0 77.112 151.521\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2\"/>\n<text stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" class=\"angle-label\" x=\"109.936\" y=\"146.369\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">86°</text>\n<path class=\"angle-arc\" d=\"M 211.162 75.008 A 27.3 27.3 0 0 0 236.558 102.241\" fill=\"none\" stroke=\"#051230\" stroke-width=\"2.4\" stroke-dasharray=\"7 4\"/>\n<text stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" class=\"angle-label\" x=\"207.585\" y=\"103.801\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">x</text>\n<text class=\"vertex\" x=\"65.7\" y=\"187.62\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">A</text>\n<text class=\"vertex\" x=\"240.074\" y=\"188.262\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">B</text>\n<text class=\"vertex\" x=\"247.97\" y=\"66.142\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">C</text>\n<text class=\"vertex\" x=\"73.596\" y=\"65.5\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">D</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(94^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(94^{\\circ}\\). Took the angle at C as the neighbour of the \\(86^{\\circ}\\) angle, \\(180 − 86 = 94^{\\circ}\\). The angle at C is opposite the angle at A, and opposite angles of a parallelogram are equal, so \\(\\angle BCD = 86^{\\circ}\\).",
        "misconceptionId": "G7-QUADNAME:d9-A"
      },
      {
        "text": "\\(4^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(4^{\\circ}\\). Subtracted the \\(86^{\\circ}\\) angle from a right angle, \\(90 − 86 = 4^{\\circ}\\), mixing up \\(90^{\\circ}\\) with equal angles. Opposite angles of a parallelogram are equal, so \\(\\angle BCD = 86^{\\circ}\\).",
        "misconceptionId": "G7-QUADNAME:d9-B"
      },
      {
        "text": "\\(86^{\\circ}\\)",
        "correct": true,
        "feedback": "Correct. Opposite angles of a parallelogram are equal, so \\(\\angle BCD = \\angle DAB = 86^{\\circ}\\)."
      },
      {
        "text": "\\(172^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(172^{\\circ}\\). Doubled the \\(86^{\\circ}\\) angle, \\(86 + 86 = 172^{\\circ}\\), as if the two opposite angles made one total. They are equal, so ∠BCD is \\(86^{\\circ}\\).",
        "misconceptionId": "G7-QUADANGLE:d9-D"
      }
    ],
    "backward": "No Stage 7 source covers the opposite angles of a parallelogram; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-QUADNAME:d9-A",
        "description": "Chose \\(94^{\\circ}\\)",
        "rootCause": "Quadrilateral Named From the Wrong Property (Parallel and Equal Sides) — Took the angle at C as the neighbour of the \\(86^{\\circ}\\) angle, \\(180 − 86 = 94^{\\circ}\\).",
        "remediation": "The angle at C is opposite the angle at A, and opposite angles of a parallelogram are equal, so \\(\\angle BCD = 86^{\\circ}\\)."
      },
      {
        "misconceptionId": "G7-QUADNAME:d9-B",
        "description": "Chose \\(4^{\\circ}\\)",
        "rootCause": "Quadrilateral Named From the Wrong Property (Parallel and Equal Sides) — Subtracted the \\(86^{\\circ}\\) angle from a right angle, \\(90 − 86 = 4^{\\circ}\\), mixing up \\(90^{\\circ}\\) with equal angles.",
        "remediation": "Opposite angles of a parallelogram are equal, so \\(\\angle BCD = 86^{\\circ}\\)."
      },
      {
        "misconceptionId": "G7-QUADANGLE:d9-D",
        "description": "Chose \\(172^{\\circ}\\)",
        "rootCause": "Quadrilateral Angle Sum Misused (Equal Angles and 360) — Doubled the \\(86^{\\circ}\\) angle, \\(86 + 86 = 172^{\\circ}\\), as if the two opposite angles made one total.",
        "remediation": "They are equal, so ∠BCD is \\(86^{\\circ}\\)."
      }
    ]
  },
  {
    "itemId": "d10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Circles: circumference and pi",
    "question": "A steel coaster has diameter \\(14\\) cm. What is its radius?",
    "options": [
      {
        "text": "\\(r = 14\\) cm",
        "correct": false,
        "feedback": "Chose \\(r = 14\\) cm. Gave the diameter back as the radius, but the radius is half the diameter: \\(14 ÷ 2 = 7\\) cm.",
        "misconceptionId": "G7-CIRCLE:d10-A"
      },
      {
        "text": "\\(r = 12\\) cm",
        "correct": false,
        "feedback": "Chose \\(r = 12\\) cm. Subtracted \\(2\\) from the diameter, \\(14 − 2 = 12\\), instead of halving it; the radius is \\(14 ÷ 2 = 7\\) cm.",
        "misconceptionId": "G7-OPSWAP:d10-B"
      },
      {
        "text": "\\(r = 28\\) cm",
        "correct": false,
        "feedback": "Chose \\(r = 28\\) cm. Doubled the diameter, \\(2 × 14 = 28\\), but the radius is half the diameter, so divide: \\(14 ÷ 2 = 7\\) cm.",
        "misconceptionId": "G7-CIRCLE:d10-C"
      },
      {
        "text": "\\(r = 7\\) cm",
        "correct": true,
        "feedback": "Correct. The radius is half the diameter: \\(r = 14 ÷ 2 = 7\\) cm."
      }
    ],
    "backward": "Radius, diameter and circumference of a circle, from Stage 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-CIRCLE:d10-A",
        "description": "Chose \\(r = 14\\) cm",
        "rootCause": "Circle Parts Confused (Radius, Diameter, Chord) — Gave the diameter back as the radius, but the radius is half the diameter: \\(14 ÷ 2 = 7\\) cm.",
        "remediation": "A radius runs from the centre to the circle; a diameter goes right across through the centre and is twice the radius, the longest chord; a chord joins two points on the circle; a tangent touches it at one point."
      },
      {
        "misconceptionId": "G7-OPSWAP:d10-B",
        "description": "Chose \\(r = 12\\) cm",
        "rootCause": "Wrong Operation Substituted — Subtracted \\(2\\) from the diameter, \\(14 − 2 = 12\\), instead of halving it; the radius is \\(14 ÷ 2 = 7\\) cm.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G7-CIRCLE:d10-C",
        "description": "Chose \\(r = 28\\) cm",
        "rootCause": "Circle Parts Confused (Radius, Diameter, Chord) — Doubled the diameter, \\(2 × 14 = 28\\), but the radius is half the diameter, so divide: \\(14 ÷ 2 = 7\\) cm.",
        "remediation": "A radius runs from the centre to the circle; a diameter goes right across through the centre and is twice the radius, the longest chord; a chord joins two points on the circle; a tangent touches it at one point."
      }
    ]
  },
  {
    "itemId": "d11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Line and rotational symmetry",
    "question": "What is the order of rotational symmetry of a square?",
    "options": [
      {
        "text": "order \\(1\\)",
        "correct": false,
        "feedback": "Chose order \\(1\\). Counted only the starting position and no turn that fits; a square also fits after each quarter turn, so it fits in \\(4\\) positions.",
        "misconceptionId": "G7-ROTATE:d11-A"
      },
      {
        "text": "order \\(4\\)",
        "correct": true,
        "feedback": "Correct. A square fits onto itself after every quarter turn: \\(4\\) positions in one full turn, so order \\(4\\)."
      },
      {
        "text": "order \\(0\\)",
        "correct": false,
        "feedback": "Chose order \\(0\\). Took the order to be \\(0\\) for a shape that is not turned; the order counts the starting position too and is never \\(0\\), so a square has order \\(4\\).",
        "misconceptionId": "G7-ORDERROT:d11-C"
      },
      {
        "text": "order \\(2\\)",
        "correct": false,
        "feedback": "Chose order \\(2\\). Counted only the half turn and gave the number of lines through opposite sides; the square also fits after quarter turns, so \\(4\\) positions.",
        "misconceptionId": "G7-ROTATE:d11-D"
      }
    ],
    "backward": "Reflective symmetry and the order of rotational symmetry of 2D shapes, from Stage 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-ROTATE:d11-A",
        "description": "Chose order \\(1\\)",
        "rootCause": "Rotation Turned the Wrong Way or About the Wrong Centre — Counted only the starting position and no turn that fits; a square also fits after each quarter turn, so it fits in \\(4\\) positions.",
        "remediation": "Clockwise follows a clock's hands. About the origin, a quarter turn clockwise sends (x, y) to (y, −x), anticlockwise to (−y, x), and a half turn to (−x, −y). About a vertex, turn the steps from that vertex."
      },
      {
        "misconceptionId": "G7-ORDERROT:d11-C",
        "description": "Chose order \\(0\\)",
        "rootCause": "Order of Rotational Symmetry Miscounted (Fits in a Full Turn) — Took the order to be \\(0\\) for a shape that is not turned; the order counts the starting position too and is never \\(0\\), so a square has order \\(4\\).",
        "remediation": "The order counts how many times a shape fits onto itself in one full turn, including the full turn itself: order = 360° ÷ the smallest turn that fits. A shape that fits only after a full turn has order 1."
      },
      {
        "misconceptionId": "G7-ROTATE:d11-D",
        "description": "Chose order \\(2\\)",
        "rootCause": "Rotation Turned the Wrong Way or About the Wrong Centre — Counted only the half turn and gave the number of lines through opposite sides; the square also fits after quarter turns, so \\(4\\) positions.",
        "remediation": "Clockwise follows a clock's hands. About the origin, a quarter turn clockwise sends (x, y) to (y, −x), anticlockwise to (−y, x), and a half turn to (−x, −y). About a vertex, turn the steps from that vertex."
      }
    ]
  },
  {
    "itemId": "d12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "3D shapes",
    "question": "Which solid does this net fold to?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 723.186 696\" width=\"723.186\" height=\"696\" role=\"img\" aria-label=\"A flat net made of 1 rectangle, with a circle touching the middle of its top edge and a circle touching the middle of its bottom edge.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A flat net made of 1 rectangle, with a circle touching the middle of its top edge and a circle touching the middle of its bottom edge.</title>\n<polygon class=\"face\" points=\"60,252 663.186,252 663.186,444 60,444\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<circle class=\"face-circle\" cx=\"361.593\" cy=\"156\" r=\"96\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"2.5\"/>\n<circle class=\"face-circle\" cx=\"361.593\" cy=\"540\" r=\"96\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"2.5\"/>\n</svg></div>",
    "options": [
      {
        "text": "a cylinder",
        "correct": true,
        "feedback": "Correct. The rectangle wraps round as the curved side and the two circles close its ends, so the net folds to a cylinder."
      },
      {
        "text": "a sphere",
        "correct": false,
        "feedback": "Chose a sphere. Matched the round circles to a ball; a sphere is one curved surface with no flat rectangle or circles to cut out, so it has no net like this.",
        "misconceptionId": "G7-CIRCLE:d12-B"
      },
      {
        "text": "a cone",
        "correct": false,
        "feedback": "Chose a cone. Took one circle as the base of a cone; a cone's net has one circle and one curved piece that narrows to a point, not a rectangle and two circles.",
        "misconceptionId": "G7-CIRCLE:d12-C"
      },
      {
        "text": "a cuboid",
        "correct": false,
        "feedback": "Chose a cuboid. Looked at the rectangle and pictured a box; a cuboid's net is six rectangles with no circles, while this net has two circles.",
        "misconceptionId": "G7-CIRCLE:d12-D"
      }
    ],
    "backward": "No Stage 7 source covers matching a net to the solid it makes; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-CIRCLE:d12-B",
        "description": "Chose a sphere",
        "rootCause": "Circle Parts Confused (Radius, Diameter, Chord) — Matched the round circles to a ball; a sphere is one curved surface with no flat rectangle or circles to cut out, so it has no net like this.",
        "remediation": "A radius runs from the centre to the circle; a diameter goes right across through the centre and is twice the radius, the longest chord; a chord joins two points on the circle; a tangent touches it at one point."
      },
      {
        "misconceptionId": "G7-CIRCLE:d12-C",
        "description": "Chose a cone",
        "rootCause": "Circle Parts Confused (Radius, Diameter, Chord) — Took one circle as the base of a cone; a cone's net has one circle and one curved piece that narrows to a point, not a rectangle and two circles.",
        "remediation": "A radius runs from the centre to the circle; a diameter goes right across through the centre and is twice the radius, the longest chord; a chord joins two points on the circle; a tangent touches it at one point."
      },
      {
        "misconceptionId": "G7-CIRCLE:d12-D",
        "description": "Chose a cuboid",
        "rootCause": "Circle Parts Confused (Radius, Diameter, Chord) — Looked at the rectangle and pictured a box; a cuboid's net is six rectangles with no circles, while this net has two circles.",
        "remediation": "A radius runs from the centre to the circle; a diameter goes right across through the centre and is twice the radius, the longest chord; a chord joins two points on the circle; a tangent touches it at one point."
      }
    ]
  },
  {
    "itemId": "d13",
    "order": 13,
    "cluster": "C1",
    "clusterName": "Quadrilaterals: types and properties",
    "question": "Which shape must quadrilateral ABCD be?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 303.109 381.816\" width=\"303.109\" height=\"381.816\" role=\"img\" aria-label=\"A quadrilateral ABCD; AB and DA each marked with one tick; BC and CD each marked with two ticks.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A quadrilateral ABCD; AB and DA each marked with one tick; BC and CD each marked with two ticks.</title>\n<polygon class=\"quad\" data-names=\"ABCD\" points=\"151.554,78.5 78.627,165.411 151.554,303.316 224.482,165.411\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<line class=\"tick\" x1=\"118.278\" y1=\"124.63\" x2=\"111.904\" y2=\"119.282\" stroke=\"#4b3317\" stroke-width=\"2\"/>\n<line class=\"tick\" x1=\"184.831\" y1=\"124.63\" x2=\"191.205\" y2=\"119.282\" stroke=\"#4b3317\" stroke-width=\"2\"/>\n<line class=\"tick\" x1=\"117.553\" y1=\"230.12\" x2=\"110.198\" y2=\"234.01\" stroke=\"#4b3317\" stroke-width=\"2\"/>\n<line class=\"tick\" x1=\"119.984\" y1=\"234.717\" x2=\"112.629\" y2=\"238.607\" stroke=\"#4b3317\" stroke-width=\"2\"/>\n<line class=\"tick\" x1=\"183.125\" y1=\"234.717\" x2=\"190.48\" y2=\"238.607\" stroke=\"#4b3317\" stroke-width=\"2\"/>\n<line class=\"tick\" x1=\"185.556\" y1=\"230.12\" x2=\"192.911\" y2=\"234.01\" stroke=\"#4b3317\" stroke-width=\"2\"/>\n<text class=\"vertex\" x=\"151.554\" y=\"65.5\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">A</text>\n<text class=\"vertex\" x=\"65.7\" y=\"164.038\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">B</text>\n<text class=\"vertex\" x=\"151.554\" y=\"316.316\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">C</text>\n<text class=\"vertex\" x=\"237.409\" y=\"164.038\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">D</text>\n</svg></div>",
    "options": [
      {
        "text": "parallelogram",
        "correct": false,
        "feedback": "Chose parallelogram. Read the two kinds of tick as two pairs of equal sides and took them to be opposite pairs; here AB and DA meet at A, and BC and CD meet at C, so the equal sides are neighbours.",
        "misconceptionId": "G7-WRONGOP:d13-A"
      },
      {
        "text": "trapezium",
        "correct": false,
        "feedback": "Chose trapezium. Took one pair of slanting sides to be parallel with no arrow marks to show it; a trapezium needs a marked pair of parallel sides, and the ticks here show two pairs of equal neighbouring sides.",
        "misconceptionId": "G7-QUADNAME:d13-B"
      },
      {
        "text": "rectangle",
        "correct": false,
        "feedback": "Chose rectangle. Took two pairs of equal sides to mean a rectangle; a rectangle also needs four right angles, none is marked, and its equal sides would be opposite each other, not neighbours.",
        "misconceptionId": "G7-QUADNAME:d13-C"
      },
      {
        "text": "kite",
        "correct": true,
        "feedback": "Correct. AB and DA meet at A and are equal, and BC and CD meet at C and are equal, so there are two pairs of equal neighbouring sides: a kite."
      }
    ],
    "backward": "No Stage 7 source covers naming a quadrilateral from the tick marks on its sides; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-WRONGOP:d13-A",
        "description": "Chose parallelogram",
        "rootCause": "Wrong Operation Substituted — Read the two kinds of tick as two pairs of equal sides and took them to be opposite pairs; here AB and DA meet at A, and BC and CD meet at C, so the equal sides are neighbours.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G7-QUADNAME:d13-B",
        "description": "Chose trapezium",
        "rootCause": "Quadrilateral Named From the Wrong Property (Parallel and Equal Sides) — Took one pair of slanting sides to be parallel with no arrow marks to show it; a trapezium needs a marked pair of parallel sides, and the ticks here show two pairs of equal neighbouring sides.",
        "remediation": "Trapezium: exactly one pair of parallel sides. Parallelogram: two pairs. Rhombus: four equal sides. Rectangle: four right angles. Square: both. Kite: two pairs of equal sides next to each other."
      },
      {
        "misconceptionId": "G7-QUADNAME:d13-C",
        "description": "Chose rectangle",
        "rootCause": "Quadrilateral Named From the Wrong Property (Parallel and Equal Sides) — Took two pairs of equal sides to mean a rectangle; a rectangle also needs four right angles, none is marked, and its equal sides would be opposite each other, not neighbours.",
        "remediation": "Trapezium: exactly one pair of parallel sides. Parallelogram: two pairs. Rhombus: four equal sides. Rectangle: four right angles. Square: both. Kite: two pairs of equal sides next to each other."
      }
    ]
  },
  {
    "itemId": "d14",
    "order": 14,
    "cluster": "C4",
    "clusterName": "Regular polygons",
    "question": "A regular polygon has order \\(7\\). How many mirror lines has it?",
    "options": [
      {
        "text": "\\(0\\) mirror lines",
        "correct": false,
        "feedback": "Chose \\(0\\) mirror lines. Took turning symmetry to mean there is no reflecting symmetry; a regular polygon has both, and its mirror lines equal its order, so \\(7\\).",
        "misconceptionId": "G7-ORDERROT:d14-A"
      },
      {
        "text": "\\(7\\) mirror lines",
        "correct": true,
        "feedback": "Correct. For a regular polygon the order of rotation, the number of sides and the number of mirror lines are the same number, so \\(7\\) mirror lines."
      },
      {
        "text": "\\(3\\) mirror lines",
        "correct": false,
        "feedback": "Chose \\(3\\) mirror lines. Halved the order (\\(7 ÷ 2 = 3.5\\), then took \\(3\\)) as if only half the positions had a line; every position has one, so there are \\(7\\).",
        "misconceptionId": "G7-ORDERROT:d14-C"
      },
      {
        "text": "\\(14\\) mirror lines",
        "correct": false,
        "feedback": "Chose \\(14\\) mirror lines. Counted each mirror line twice, once for each end \\((7 × 2 = 14)\\); each line is one line, so there are \\(7\\).",
        "misconceptionId": "G7-LINESYM:d14-D"
      }
    ],
    "backward": "No Stage 7 source covers the link between the order of rotation and the mirror lines of a regular polygon; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-ORDERROT:d14-A",
        "description": "Chose \\(0\\) mirror lines",
        "rootCause": "Order of Rotational Symmetry Miscounted (Fits in a Full Turn) — Took turning symmetry to mean there is no reflecting symmetry; a regular polygon has both, and its mirror lines equal its order, so \\(7\\).",
        "remediation": "The order counts how many times a shape fits onto itself in one full turn, including the full turn itself: order = 360° ÷ the smallest turn that fits. A shape that fits only after a full turn has order 1."
      },
      {
        "misconceptionId": "G7-ORDERROT:d14-C",
        "description": "Chose \\(3\\) mirror lines",
        "rootCause": "Order of Rotational Symmetry Miscounted (Fits in a Full Turn) — Halved the order (\\(7 ÷ 2 = 3.5\\), then took \\(3\\)) as if only half the positions had a line; every position has one, so there are \\(7\\).",
        "remediation": "The order counts how many times a shape fits onto itself in one full turn, including the full turn itself: order = 360° ÷ the smallest turn that fits. A shape that fits only after a full turn has order 1."
      },
      {
        "misconceptionId": "G7-LINESYM:d14-D",
        "description": "Chose \\(14\\) mirror lines",
        "rootCause": "Lines of Symmetry Miscounted (Folds That Match) — Counted each mirror line twice, once for each end \\((7 × 2 = 14)\\); each line is one line, so there are \\(7\\).",
        "remediation": "A line of symmetry is a fold that lays one half exactly on the other. Test every fold through the centre: a regular polygon with n sides has n lines; a rectangle has 2; a parallelogram has none."
      }
    ]
  },
  {
    "itemId": "d15",
    "order": 15,
    "cluster": "C2",
    "clusterName": "Angles in quadrilaterals",
    "question": "ABCD is a kite. Find ∠ADC.<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 353.581 354.937\" width=\"353.581\" height=\"354.937\" role=\"img\" aria-label=\"A quadrilateral ABCD; angles marked: 104° at A; 89° at B; x at D; AB and DA each marked with one tick; BC and CD each marked with two ticks. The figure is not drawn to scale.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A quadrilateral ABCD; angles marked: 104° at A; 89° at B; x at D; AB and DA each marked with one tick; BC and CD each marked with two ticks. The figure is not drawn to scale.</title>\n<polygon class=\"quad\" data-names=\"ABCD\" points=\"176.791,78.5 78.616,155.202 176.791,276.437 274.965,155.202\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<line class=\"tick\" x1=\"130.265\" y1=\"120.129\" x2=\"125.142\" y2=\"113.573\" stroke=\"#4b3317\" stroke-width=\"2\"/>\n<line class=\"tick\" x1=\"223.316\" y1=\"120.129\" x2=\"228.439\" y2=\"113.573\" stroke=\"#4b3317\" stroke-width=\"2\"/>\n<line class=\"tick\" x1=\"129.3\" y1=\"211.181\" x2=\"122.834\" y2=\"216.417\" stroke=\"#4b3317\" stroke-width=\"2\"/>\n<line class=\"tick\" x1=\"132.573\" y1=\"215.222\" x2=\"126.107\" y2=\"220.458\" stroke=\"#4b3317\" stroke-width=\"2\"/>\n<line class=\"tick\" x1=\"221.008\" y1=\"215.222\" x2=\"227.474\" y2=\"220.458\" stroke=\"#4b3317\" stroke-width=\"2\"/>\n<line class=\"tick\" x1=\"224.281\" y1=\"211.181\" x2=\"230.747\" y2=\"216.417\" stroke=\"#4b3317\" stroke-width=\"2\"/>\n<path class=\"angle-arc\" d=\"M 155.278 95.308 A 27.3 27.3 0 0 0 198.303 95.308\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2\"/>\n<text stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" class=\"angle-label\" x=\"176.791\" y=\"120.1\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">104°</text>\n<path class=\"angle-arc\" d=\"M 95.797 176.418 A 27.3 27.3 0 0 0 100.129 138.394\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2\"/>\n<text stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" class=\"angle-label\" x=\"126.049\" y=\"160.606\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">89°</text>\n<path class=\"angle-arc\" d=\"M 253.452 138.394 A 27.3 27.3 0 0 0 257.784 176.418\" fill=\"none\" stroke=\"#051230\" stroke-width=\"2.4\" stroke-dasharray=\"7 4\"/>\n<text stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" class=\"angle-label\" x=\"233.632\" y=\"159.911\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">x</text>\n<text class=\"vertex\" x=\"176.791\" y=\"65.5\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">A</text>\n<text class=\"vertex\" x=\"65.7\" y=\"153.73\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">B</text>\n<text class=\"vertex\" x=\"176.791\" y=\"289.437\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">C</text>\n<text class=\"vertex\" x=\"287.881\" y=\"153.73\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">D</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(89^{\\circ}\\)",
        "correct": true,
        "feedback": "Correct. The equal sides \\(AB = AD\\) and \\(CB = CD\\) make the angles at B and D equal, so \\(\\angle ADC = \\angle ABC = 89^{\\circ}\\)."
      },
      {
        "text": "\\(178^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(178^{\\circ}\\). Doubled the \\(89^{\\circ}\\) angle, \\(89 + 89 = 178^{\\circ}\\), as if the two equal angles made one total. Each is \\(89^{\\circ}\\), so \\(\\angle ADC = 89^{\\circ}\\).",
        "misconceptionId": "G7-QUADANGLE:d15-B"
      },
      {
        "text": "\\(91^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(91^{\\circ}\\). Took ∠ADC as the neighbour of ∠ABC on a line, \\(180 − 89 = 91^{\\circ}\\). The kite has two equal angles at B and D, so \\(\\angle ADC = \\angle ABC = 89^{\\circ}\\).",
        "misconceptionId": "G7-QUADNAME:d15-C"
      },
      {
        "text": "\\(104^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(104^{\\circ}\\). Took ∠ADC as equal to the angle at A, \\(104^{\\circ}\\). The equal angles of a kite are the two where an unequal pair of sides meet, B and D, so \\(\\angle ADC = \\angle ABC = 89^{\\circ}\\).",
        "misconceptionId": "G7-QUADANGLE:d15-D"
      }
    ],
    "backward": "No Stage 7 source covers the equal angles of a kite; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-QUADANGLE:d15-B",
        "description": "Chose \\(178^{\\circ}\\)",
        "rootCause": "Quadrilateral Angle Sum Misused (Equal Angles and 360) — Doubled the \\(89^{\\circ}\\) angle, \\(89 + 89 = 178^{\\circ}\\), as if the two equal angles made one total.",
        "remediation": "Each is \\(89^{\\circ}\\), so \\(\\angle ADC = 89^{\\circ}\\)."
      },
      {
        "misconceptionId": "G7-QUADNAME:d15-C",
        "description": "Chose \\(91^{\\circ}\\)",
        "rootCause": "Quadrilateral Named From the Wrong Property (Parallel and Equal Sides) — Took ∠ADC as the neighbour of ∠ABC on a line, \\(180 − 89 = 91^{\\circ}\\).",
        "remediation": "The kite has two equal angles at B and D, so \\(\\angle ADC = \\angle ABC = 89^{\\circ}\\)."
      },
      {
        "misconceptionId": "G7-QUADANGLE:d15-D",
        "description": "Chose \\(104^{\\circ}\\)",
        "rootCause": "Quadrilateral Angle Sum Misused (Equal Angles and 360) — Took ∠ADC as equal to the angle at A, \\(104^{\\circ}\\).",
        "remediation": "The equal angles of a kite are the two where an unequal pair of sides meet, B and D, so \\(\\angle ADC = \\angle ABC = 89^{\\circ}\\)."
      }
    ]
  },
  {
    "itemId": "d16",
    "order": 16,
    "cluster": "C5",
    "clusterName": "Circles: circumference and pi",
    "question": "Which word means the distance all the way round a circle?",
    "options": [
      {
        "text": "The diameter",
        "correct": false,
        "feedback": "Chose The diameter. Picked the straight line across the circle through its centre, but the distance all the way round the edge is a curved length, the circumference.",
        "misconceptionId": "G7-CIRCLE:d16-A"
      },
      {
        "text": "The radius",
        "correct": false,
        "feedback": "Chose The radius. Picked the line from the centre to the edge, which is only half the way across; the distance all the way round is the circumference.",
        "misconceptionId": "G7-CIRCLE:d16-B"
      },
      {
        "text": "The circumference",
        "correct": true,
        "feedback": "Correct. The distance all the way round a circle is its circumference."
      },
      {
        "text": "The centre",
        "correct": false,
        "feedback": "Chose The centre. Named the point in the middle of the circle, which has no length; the length of the edge all the way round is the circumference.",
        "misconceptionId": "G7-CIRCLE:d16-D"
      }
    ],
    "backward": "Radius, diameter and circumference of a circle, from Stage 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-CIRCLE:d16-A",
        "description": "Chose The diameter",
        "rootCause": "Circle Parts Confused (Radius, Diameter, Chord) — Picked the straight line across the circle through its centre, but the distance all the way round the edge is a curved length, the circumference.",
        "remediation": "A radius runs from the centre to the circle; a diameter goes right across through the centre and is twice the radius, the longest chord; a chord joins two points on the circle; a tangent touches it at one point."
      },
      {
        "misconceptionId": "G7-CIRCLE:d16-B",
        "description": "Chose The radius",
        "rootCause": "Circle Parts Confused (Radius, Diameter, Chord) — Picked the line from the centre to the edge, which is only half the way across; the distance all the way round is the circumference.",
        "remediation": "A radius runs from the centre to the circle; a diameter goes right across through the centre and is twice the radius, the longest chord; a chord joins two points on the circle; a tangent touches it at one point."
      },
      {
        "misconceptionId": "G7-CIRCLE:d16-D",
        "description": "Chose The centre",
        "rootCause": "Circle Parts Confused (Radius, Diameter, Chord) — Named the point in the middle of the circle, which has no length; the length of the edge all the way round is the circumference.",
        "remediation": "A radius runs from the centre to the circle; a diameter goes right across through the centre and is twice the radius, the longest chord; a chord joins two points on the circle; a tangent touches it at one point."
      }
    ]
  },
  {
    "itemId": "d17",
    "order": 17,
    "cluster": "C3",
    "clusterName": "Line and rotational symmetry",
    "question": "Which dashed line is a line of symmetry?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 314.94 270.8\" width=\"314.94\" height=\"270.8\" role=\"img\" aria-label=\"A rectangle ABCD with four sides; a dashed line through A and C; a second dashed line through the midpoint of AB and the midpoint of CD; a third dashed line through B and D.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A rectangle ABCD with four sides; a dashed line through A and C; a second dashed line through the midpoint of AB and the midpoint of CD; a third dashed line through B and D.</title>\n<polygon class=\"shape\" data-names=\"ABCD\" points=\"79.47,187.4 235.47,187.4 235.47,83.4 79.47,83.4\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<line class=\"mirror\" x1=\"60\" y1=\"200.38\" x2=\"254.94\" y2=\"70.42\" stroke=\"#bb7125\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<line class=\"mirror\" x1=\"157.47\" y1=\"210.8\" x2=\"157.47\" y2=\"60\" stroke=\"#bb7125\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<line class=\"mirror\" x1=\"254.94\" y1=\"200.38\" x2=\"60\" y2=\"70.42\" stroke=\"#bb7125\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<text class=\"vertex\" x=\"75.5\" y=\"202.4\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">A</text>\n<text class=\"vertex\" x=\"239.5\" y=\"202.4\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">B</text>\n<text class=\"vertex\" x=\"239.5\" y=\"68.4\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">C</text>\n<text class=\"vertex\" x=\"75.5\" y=\"68.4\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">D</text>\n</svg></div>",
    "options": [
      {
        "text": "the line through A and C",
        "correct": false,
        "feedback": "Chose the line through A and C. Took a diagonal as a mirror line because it joins two corners; folding along it does not make the halves match.",
        "misconceptionId": "G7-LINESYM:d17-A"
      },
      {
        "text": "the line through B and D",
        "correct": false,
        "feedback": "Chose the line through B and D. Took the other diagonal as a mirror line because it joins two corners; folding along it does not make the halves match.",
        "misconceptionId": "G7-LINESYM:d17-B"
      },
      {
        "text": "none of the dashed lines",
        "correct": false,
        "feedback": "Chose none of the dashed lines. Judged every dashed line by the corner lines and missed the middle line; the line joining the midpoints of AB and CD folds the halves onto each other.",
        "misconceptionId": "G7-LINESYM:d17-C"
      },
      {
        "text": "the line through the midpoints of AB and CD",
        "correct": true,
        "feedback": "Correct. Folding along the line through the midpoints of AB and CD puts the two halves exactly on each other."
      }
    ],
    "backward": "Reflective symmetry and the order of rotational symmetry of 2D shapes, from Stage 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-LINESYM:d17-A",
        "description": "Chose the line through A and C",
        "rootCause": "Lines of Symmetry Miscounted (Folds That Match) — Took a diagonal as a mirror line because it joins two corners; folding along it does not make the halves match.",
        "remediation": "A line of symmetry is a fold that lays one half exactly on the other. Test every fold through the centre: a regular polygon with n sides has n lines; a rectangle has 2; a parallelogram has none."
      },
      {
        "misconceptionId": "G7-LINESYM:d17-B",
        "description": "Chose the line through B and D",
        "rootCause": "Lines of Symmetry Miscounted (Folds That Match) — Took the other diagonal as a mirror line because it joins two corners; folding along it does not make the halves match.",
        "remediation": "A line of symmetry is a fold that lays one half exactly on the other. Test every fold through the centre: a regular polygon with n sides has n lines; a rectangle has 2; a parallelogram has none."
      },
      {
        "misconceptionId": "G7-LINESYM:d17-C",
        "description": "Chose none of the dashed lines",
        "rootCause": "Lines of Symmetry Miscounted (Folds That Match) — Judged every dashed line by the corner lines and missed the middle line; the line joining the midpoints of AB and CD folds the halves onto each other.",
        "remediation": "A line of symmetry is a fold that lays one half exactly on the other. Test every fold through the centre: a regular polygon with n sides has n lines; a rectangle has 2; a parallelogram has none."
      }
    ]
  },
  {
    "itemId": "d18",
    "order": 18,
    "cluster": "C6",
    "clusterName": "3D shapes",
    "question": "How many squares does the top view show?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 223.923 255\" width=\"223.923\" height=\"255\" role=\"img\" aria-label=\"An isometric picture of unit cubes stacked on a base grid of 2 rows by 3 columns, seen from above and from the front corner on the right, so the left-hand faces are front faces and the right-hand faces are right-hand sides. The front is the long side of the base grid, the side that is 3 cubes wide. Number of cubes in each column of the stack, the back row first and each row from left to right: back row: 2, 1, 0; front row: 1, 1, 1.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>An isometric picture of unit cubes stacked on a base grid of 2 rows by 3 columns, seen from above and from the front corner on the right, so the left-hand faces are front faces and the right-hand faces are right-hand sides. The front is the long side of the base grid, the side that is 3 cubes wide. Number of cubes in each column of the stack, the back row first and each row from left to right: back row: 2, 1, 0; front row: 1, 1, 1.</title>\n<polygon class=\"face-top\" points=\"137.942,105 163.923,120 137.942,135 111.962,120\" fill=\"#e9e7e3\" stroke=\"#4b3317\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/>\n<polygon class=\"face-side\" points=\"163.923,150 137.942,165 137.942,135 163.923,120\" fill=\"#9c8f7f\" stroke=\"#4b3317\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/>\n<polygon class=\"face-top\" points=\"85.981,105 111.962,120 85.981,135 60,120\" fill=\"#e9e7e3\" stroke=\"#4b3317\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/>\n<polygon class=\"face-front\" points=\"60,150 85.981,165 85.981,135 60,120\" fill=\"#c5beb5\" stroke=\"#4b3317\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/>\n<polygon class=\"face-top\" points=\"111.962,60 137.942,75 111.962,90 85.981,75\" fill=\"#e9e7e3\" stroke=\"#4b3317\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/>\n<polygon class=\"face-front\" points=\"85.981,105 111.962,120 111.962,90 85.981,75\" fill=\"#c5beb5\" stroke=\"#4b3317\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/>\n<polygon class=\"face-side\" points=\"137.942,105 111.962,120 111.962,90 137.942,75\" fill=\"#9c8f7f\" stroke=\"#4b3317\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/>\n<polygon class=\"face-top\" points=\"111.962,120 137.942,135 111.962,150 85.981,135\" fill=\"#e9e7e3\" stroke=\"#4b3317\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/>\n<polygon class=\"face-front\" points=\"85.981,165 111.962,180 111.962,150 85.981,135\" fill=\"#c5beb5\" stroke=\"#4b3317\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/>\n<polygon class=\"face-top\" points=\"137.942,135 163.923,150 137.942,165 111.962,150\" fill=\"#e9e7e3\" stroke=\"#4b3317\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/>\n<polygon class=\"face-front\" points=\"111.962,180 137.942,195 137.942,165 111.962,150\" fill=\"#c5beb5\" stroke=\"#4b3317\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/>\n<polygon class=\"face-side\" points=\"163.923,180 137.942,195 137.942,165 163.923,150\" fill=\"#9c8f7f\" stroke=\"#4b3317\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/>\n</svg></div>",
    "options": [
      {
        "text": "\\(3\\) squares in the top view",
        "correct": false,
        "feedback": "Chose \\(3\\) squares in the top view. Counted only the three towers of the front row; the back row has towers too, \\(3 + 2 = 5\\).",
        "misconceptionId": "G7-STACK:d18-A"
      },
      {
        "text": "\\(6\\) squares in the top view",
        "correct": false,
        "feedback": "Chose \\(6\\) squares in the top view. Counted every cube, \\(2 + 1 + 1 + 1 + 1 = 6\\), but a cube resting on another is hidden from above and adds no square.",
        "misconceptionId": "G7-VIEWNET:d18-B"
      },
      {
        "text": "\\(5\\) squares in the top view",
        "correct": true,
        "feedback": "Correct. From above each tower shows one square, however tall it is: \\(2\\) towers in the back row and \\(3\\) in the front row, \\(2 + 3 = 5\\)."
      },
      {
        "text": "\\(2\\) squares in the top view",
        "correct": false,
        "feedback": "Chose \\(2\\) squares in the top view. Read the tallest tower, \\(2\\) cubes, as the number of squares; the top view counts towers, not height, and there are \\(5\\) towers.",
        "misconceptionId": "G7-VIEWNET:d18-D"
      }
    ],
    "backward": "Extended here beyond Stage 8: reading an isometric sketch of a stack of cubes.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-STACK:d18-A",
        "description": "Chose \\(3\\) squares in the top view",
        "rootCause": "Stack Count From Views Misjudged (3D Solid Shapes) — Counted only the three towers of the front row; the back row has towers too, \\(3 + 2 = 5\\).",
        "remediation": "Each tower shows in the top view once; its height comes from the front and side views. The fewest blocks fill only what the views force."
      },
      {
        "misconceptionId": "G7-VIEWNET:d18-B",
        "description": "Chose \\(6\\) squares in the top view",
        "rootCause": "View or Net Misread (3D Shapes) — Counted every cube, \\(2 + 1 + 1 + 1 + 1 = 6\\), but a cube resting on another is hidden from above and adds no square.",
        "remediation": "A top view looks straight down and shows only what faces up; a front view shows length and height. A cube's net has exactly 6 squares that fold onto 6 different faces."
      },
      {
        "misconceptionId": "G7-VIEWNET:d18-D",
        "description": "Chose \\(2\\) squares in the top view",
        "rootCause": "View or Net Misread (3D Shapes) — Read the tallest tower, \\(2\\) cubes, as the number of squares; the top view counts towers, not height, and there are \\(5\\) towers.",
        "remediation": "A top view looks straight down and shows only what faces up; a front view shows length and height. A cube's net has exactly 6 squares that fold onto 6 different faces."
      }
    ]
  },
  {
    "itemId": "d19",
    "order": 19,
    "cluster": "C1",
    "clusterName": "Quadrilaterals: types and properties",
    "question": "ABCD is a parallelogram. Find the length of CD.<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 355.168 249.147\" width=\"355.168\" height=\"249.147\" role=\"img\" aria-label=\"A quadrilateral ABCD; sides labelled: AB is 9 cm; BC is 5 cm; CD is x cm; AB and CD each marked with one arrow; DA and BC each marked with two arrows. The figure is not drawn to scale.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A quadrilateral ABCD; sides labelled: AB is 9 cm; BC is 5 cm; CD is x cm; AB and CD each marked with one arrow; DA and BC each marked with two arrows. The figure is not drawn to scale.</title>\n<polygon class=\"quad\" data-names=\"ABCD\" points=\"76.664,163.847 232.664,163.847 269.291,85.3 113.291,85.3\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<path class=\"par-mark\" d=\"M 148.049 159.713 L 154.664 163.847 L 148.049 167.98\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/>\n<path class=\"par-mark\" d=\"M 184.676 81.167 L 191.291 85.3 L 184.676 89.433\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/>\n<path class=\"par-mark\" d=\"M 102.618 117.969 L 96.076 122.217 L 95.126 114.475\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/>\n<path class=\"par-mark\" d=\"M 100.42 122.682 L 93.879 126.93 L 92.928 119.188\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/>\n<path class=\"par-mark\" d=\"M 258.618 117.969 L 252.076 122.217 L 251.126 114.475\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/>\n<path class=\"par-mark\" d=\"M 256.42 122.682 L 249.879 126.93 L 248.928 119.188\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/>\n<text class=\"side-label\" x=\"154.664\" y=\"183.647\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">9 cm</text>\n<text class=\"side-label\" x=\"279.178\" y=\"137.724\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">5 cm</text>\n<text class=\"side-label\" x=\"191.291\" y=\"65.5\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">x cm</text>\n<text class=\"vertex\" x=\"65.7\" y=\"170.832\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">A</text>\n<text class=\"vertex\" x=\"239.649\" y=\"174.811\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">B</text>\n<text class=\"vertex\" x=\"280.255\" y=\"78.315\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">C</text>\n<text class=\"vertex\" x=\"106.306\" y=\"74.336\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">D</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(14\\) cm",
        "correct": false,
        "feedback": "Chose \\(14\\) cm. Added the two marked sides \\((9 + 5 = 14)\\), as if CD had to make up the total of its neighbours; CD is not a sum, it equals the opposite side AB, so \\(CD = 9\\) cm.",
        "misconceptionId": "G7-QUADANGLE:d19-A"
      },
      {
        "text": "\\(9\\) cm",
        "correct": true,
        "feedback": "Correct. Opposite sides of a parallelogram are equal, and CD is opposite AB, so \\(CD = AB = 9\\) cm."
      },
      {
        "text": "\\(4\\) cm",
        "correct": false,
        "feedback": "Chose \\(4\\) cm. Subtracted the shorter marked side from the longer \\((9 − 5 = 4)\\), as if CD were the difference; CD equals the opposite side AB, so \\(CD = 9\\) cm.",
        "misconceptionId": "G7-WRONGOP:d19-C"
      },
      {
        "text": "\\(5\\) cm",
        "correct": false,
        "feedback": "Chose \\(5\\) cm. Took CD to equal BC, the side that meets it at C; CD is opposite AB, and opposite sides of a parallelogram are equal, so \\(CD = AB = 9\\) cm.",
        "misconceptionId": "G7-QUADNAME:d19-D"
      }
    ],
    "backward": "No Stage 7 source covers the equal opposite sides of a parallelogram; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-QUADANGLE:d19-A",
        "description": "Chose \\(14\\) cm",
        "rootCause": "Quadrilateral Angle Sum Misused (Equal Angles and 360) — Added the two marked sides \\((9 + 5 = 14)\\), as if CD had to make up the total of its neighbours; CD is not a sum, it equals the opposite side AB, so \\(CD = 9\\) cm.",
        "remediation": "The angles of a quadrilateral add to 360°. Use the equal angles a shape has (kite, rhombus, parallelogram), then take the known angles from 360°."
      },
      {
        "misconceptionId": "G7-WRONGOP:d19-C",
        "description": "Chose \\(4\\) cm",
        "rootCause": "Wrong Operation Substituted — Subtracted the shorter marked side from the longer \\((9 − 5 = 4)\\), as if CD were the difference; CD equals the opposite side AB, so \\(CD = 9\\) cm.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G7-QUADNAME:d19-D",
        "description": "Chose \\(5\\) cm",
        "rootCause": "Quadrilateral Named From the Wrong Property (Parallel and Equal Sides) — Took CD to equal BC, the side that meets it at C; CD is opposite AB, and opposite sides of a parallelogram are equal, so \\(CD = AB = 9\\) cm.",
        "remediation": "Trapezium: exactly one pair of parallel sides. Parallelogram: two pairs. Rhombus: four equal sides. Rectangle: four right angles. Square: both. Kite: two pairs of equal sides next to each other."
      }
    ]
  },
  {
    "itemId": "d20",
    "order": 20,
    "cluster": "C4",
    "clusterName": "Regular polygons",
    "question": "Quadrilateral ABCD has four equal sides and \\(\\angle ABC = 70^{\\circ}\\). Is it regular?",
    "options": [
      {
        "text": "No: \\(\\angle ABC = 70^{\\circ}\\) but \\(\\angle BCD = 110^{\\circ}\\)",
        "correct": true,
        "feedback": "Correct. Adjacent angles add to \\(180^{\\circ}\\), so \\(\\angle BCD = 180^{\\circ} − 70^{\\circ} = 110^{\\circ}\\), which is not equal to \\(70^{\\circ}\\); equal sides alone do not make it regular."
      },
      {
        "text": "Yes: opposite sides are parallel",
        "correct": false,
        "feedback": "Chose Yes: opposite sides are parallel. Used parallel sides as the test, which a parallelogram has too; regular needs equal angles, and \\(\\angle ABC = 70^{\\circ}\\) with \\(\\angle BCD = 110^{\\circ}\\) are not equal.",
        "misconceptionId": "G7-POLYNAME:d20-B"
      },
      {
        "text": "No: a rhombus has no line of symmetry",
        "correct": false,
        "feedback": "Chose No: a rhombus has no line of symmetry. Gave a wrong fact as the reason; a rhombus has \\(2\\) lines of symmetry, and it fails because its angles \\(70^{\\circ}\\) and \\(110^{\\circ}\\) differ.",
        "misconceptionId": "G7-LINESYM:d20-C"
      },
      {
        "text": "Yes: all four sides are equal",
        "correct": false,
        "feedback": "Chose Yes: all four sides are equal. Took equal sides as enough for a regular polygon; the angles must be equal as well, and here \\(\\angle ABC = 70^{\\circ}\\) is not \\(90^{\\circ}\\).",
        "misconceptionId": "G7-POLYNAME:d20-D"
      }
    ],
    "backward": "No Stage 7 source covers the test for a regular polygon; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-POLYNAME:d20-B",
        "description": "Chose Yes: opposite sides are parallel",
        "rootCause": "Polygon Named by the Wrong Number of Sides — Used parallel sides as the test, which a parallelogram has too; regular needs equal angles, and \\(\\angle ABC = 70^{\\circ}\\) with \\(\\angle BCD = 110^{\\circ}\\) are not equal.",
        "remediation": "Tri 3, quad 4, penta 5, hexa 6, hepta 7, octa 8, nona 9, deca 10. A polygon is closed and every side is straight; regular means equal sides AND equal angles."
      },
      {
        "misconceptionId": "G7-LINESYM:d20-C",
        "description": "Chose No: a rhombus has no line of symmetry",
        "rootCause": "Lines of Symmetry Miscounted (Folds That Match) — Gave a wrong fact as the reason; a rhombus has \\(2\\) lines of symmetry, and it fails because its angles \\(70^{\\circ}\\) and \\(110^{\\circ}\\) differ.",
        "remediation": "A line of symmetry is a fold that lays one half exactly on the other. Test every fold through the centre: a regular polygon with n sides has n lines; a rectangle has 2; a parallelogram has none."
      },
      {
        "misconceptionId": "G7-POLYNAME:d20-D",
        "description": "Chose Yes: all four sides are equal",
        "rootCause": "Polygon Named by the Wrong Number of Sides — Took equal sides as enough for a regular polygon; the angles must be equal as well, and here \\(\\angle ABC = 70^{\\circ}\\) is not \\(90^{\\circ}\\).",
        "remediation": "Tri 3, quad 4, penta 5, hexa 6, hepta 7, octa 8, nona 9, deca 10. A polygon is closed and every side is straight; regular means equal sides AND equal angles."
      }
    ]
  },
  {
    "itemId": "d21",
    "order": 21,
    "cluster": "C2",
    "clusterName": "Angles in quadrilaterals",
    "question": "ABCD is a parallelogram. Find ∠ABC.<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 324.471 238.567\" width=\"324.471\" height=\"238.567\" role=\"img\" aria-label=\"A quadrilateral ABCD; angles marked: 79° at A; x at B. The figure is not drawn to scale.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A quadrilateral ABCD; angles marked: 79° at A; x at B. The figure is not drawn to scale.</title>\n<polygon class=\"quad\" data-names=\"ABCD\" points=\"75.731,163.036 231.731,163.036 248.74,75.531 92.74,75.531\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<path class=\"angle-arc\" d=\"M 103.031 163.036 A 27.3 27.3 0 0 0 80.94 136.238\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2\"/>\n<text stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" class=\"angle-label\" x=\"112.578\" y=\"132.662\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">79°</text>\n<path class=\"angle-arc\" d=\"M 236.94 136.238 A 27.3 27.3 0 0 0 204.431 163.036\" fill=\"none\" stroke=\"#051230\" stroke-width=\"2.4\" stroke-dasharray=\"7 4\"/>\n<text stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" class=\"angle-label\" x=\"204.908\" y=\"130.497\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">x</text>\n<text class=\"vertex\" x=\"65.7\" y=\"171.305\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">A</text>\n<text class=\"vertex\" x=\"240\" y=\"173.067\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">B</text>\n<text class=\"vertex\" x=\"258.771\" y=\"67.262\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">C</text>\n<text class=\"vertex\" x=\"84.471\" y=\"65.5\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">D</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(79^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(79^{\\circ}\\). Took the angle at B as equal to the angle at A, so gave \\(79^{\\circ}\\). Adjacent angles of a parallelogram add to \\(180^{\\circ}\\), so \\(\\angle ABC = 180 − 79 = 101^{\\circ}\\).",
        "misconceptionId": "G7-QUADNAME:d21-A"
      },
      {
        "text": "\\(11^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(11^{\\circ}\\). Subtracted the \\(79^{\\circ}\\) angle from a right angle, \\(90 − 79 = 11^{\\circ}\\). Adjacent angles of a parallelogram add to \\(180^{\\circ}\\), so \\(\\angle ABC = 180 − 79 = 101^{\\circ}\\).",
        "misconceptionId": "G7-QUADNAME:d21-B"
      },
      {
        "text": "\\(101^{\\circ}\\)",
        "correct": true,
        "feedback": "Correct. Adjacent angles of a parallelogram add to \\(180^{\\circ}\\), so \\(\\angle ABC = 180 − 79 = 101^{\\circ}\\)."
      },
      {
        "text": "\\(169^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(169^{\\circ}\\). Added a right angle to the given angle, \\(79 + 90 = 169^{\\circ}\\), mixing up \\(90^{\\circ}\\) and \\(180^{\\circ}\\). Adjacent angles of a parallelogram add to \\(180^{\\circ}\\), so subtract: \\(180 − 79 = 101^{\\circ}\\).",
        "misconceptionId": "G7-QUADNAME:d21-D"
      }
    ],
    "backward": "No Stage 7 source covers the adjacent angles of a parallelogram; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-QUADNAME:d21-A",
        "description": "Chose \\(79^{\\circ}\\)",
        "rootCause": "Quadrilateral Named From the Wrong Property (Parallel and Equal Sides) — Took the angle at B as equal to the angle at A, so gave \\(79^{\\circ}\\).",
        "remediation": "Adjacent angles of a parallelogram add to \\(180^{\\circ}\\), so \\(\\angle ABC = 180 − 79 = 101^{\\circ}\\)."
      },
      {
        "misconceptionId": "G7-QUADNAME:d21-B",
        "description": "Chose \\(11^{\\circ}\\)",
        "rootCause": "Quadrilateral Named From the Wrong Property (Parallel and Equal Sides) — Subtracted the \\(79^{\\circ}\\) angle from a right angle, \\(90 − 79 = 11^{\\circ}\\).",
        "remediation": "Adjacent angles of a parallelogram add to \\(180^{\\circ}\\), so \\(\\angle ABC = 180 − 79 = 101^{\\circ}\\)."
      },
      {
        "misconceptionId": "G7-QUADNAME:d21-D",
        "description": "Chose \\(169^{\\circ}\\)",
        "rootCause": "Quadrilateral Named From the Wrong Property (Parallel and Equal Sides) — Added a right angle to the given angle, \\(79 + 90 = 169^{\\circ}\\), mixing up \\(90^{\\circ}\\) and \\(180^{\\circ}\\).",
        "remediation": "Adjacent angles of a parallelogram add to \\(180^{\\circ}\\), so subtract: \\(180 − 79 = 101^{\\circ}\\)."
      }
    ]
  },
  {
    "itemId": "d22",
    "order": 22,
    "cluster": "C5",
    "clusterName": "Circles: circumference and pi",
    "question": "What is the radius of this circle?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 316 276\" width=\"316\" height=\"276\" role=\"img\" aria-label=\"A circle; the centre marked O; a diameter AB labelled 22 cm.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A circle; the centre marked O; a diameter AB labelled 22 cm.</title>\n<circle class=\"circle\" cx=\"158\" cy=\"138\" r=\"78\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"2.5\"/>\n<line class=\"diameter\" x1=\"80\" y1=\"138\" x2=\"236\" y2=\"138\" stroke=\"#bb7125\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<circle class=\"centre\" cx=\"158\" cy=\"138\" r=\"3.5\" fill=\"#1f2937\"/>\n<text class=\"vertex\" x=\"65.7\" y=\"138\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">A</text>\n<text class=\"vertex\" x=\"250.3\" y=\"138\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">B</text>\n<text class=\"dim-label\" x=\"158\" y=\"119.5\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">22 cm</text>\n<text class=\"vertex\" x=\"158\" y=\"152.3\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">O</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(r = 44\\) cm",
        "correct": false,
        "feedback": "Chose \\(r = 44\\) cm. Doubled the diameter, \\(2 × 22 = 44\\), but the radius is half the diameter, so divide: \\(22 ÷ 2 = 11\\) cm.",
        "misconceptionId": "G7-CIRCLE:d22-A"
      },
      {
        "text": "\\(r = 5.5\\) cm",
        "correct": false,
        "feedback": "Chose \\(r = 5.5\\) cm. Halved the diameter twice, \\(22 ÷ 2 ÷ 2 = 5.5\\), but one halving is enough: \\(22 ÷ 2 = 11\\) cm.",
        "misconceptionId": "G7-CIRCLE:d22-B"
      },
      {
        "text": "\\(r = 22\\) cm",
        "correct": false,
        "feedback": "Chose \\(r = 22\\) cm. Gave the diameter back as the radius, but the radius is half the diameter: \\(22 ÷ 2 = 11\\) cm.",
        "misconceptionId": "G7-CIRCLE:d22-C"
      },
      {
        "text": "\\(r = 11\\) cm",
        "correct": true,
        "feedback": "Correct. The radius is half the diameter: \\(r = 22 ÷ 2 = 11\\) cm."
      }
    ],
    "backward": "Radius, diameter and circumference of a circle, from Stage 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-CIRCLE:d22-A",
        "description": "Chose \\(r = 44\\) cm",
        "rootCause": "Circle Parts Confused (Radius, Diameter, Chord) — Doubled the diameter, \\(2 × 22 = 44\\), but the radius is half the diameter, so divide: \\(22 ÷ 2 = 11\\) cm.",
        "remediation": "A radius runs from the centre to the circle; a diameter goes right across through the centre and is twice the radius, the longest chord; a chord joins two points on the circle; a tangent touches it at one point."
      },
      {
        "misconceptionId": "G7-CIRCLE:d22-B",
        "description": "Chose \\(r = 5.5\\) cm",
        "rootCause": "Circle Parts Confused (Radius, Diameter, Chord) — Halved the diameter twice, \\(22 ÷ 2 ÷ 2 = 5.5\\), but one halving is enough: \\(22 ÷ 2 = 11\\) cm.",
        "remediation": "A radius runs from the centre to the circle; a diameter goes right across through the centre and is twice the radius, the longest chord; a chord joins two points on the circle; a tangent touches it at one point."
      },
      {
        "misconceptionId": "G7-CIRCLE:d22-C",
        "description": "Chose \\(r = 22\\) cm",
        "rootCause": "Circle Parts Confused (Radius, Diameter, Chord) — Gave the diameter back as the radius, but the radius is half the diameter: \\(22 ÷ 2 = 11\\) cm.",
        "remediation": "A radius runs from the centre to the circle; a diameter goes right across through the centre and is twice the radius, the longest chord; a chord joins two points on the circle; a tangent touches it at one point."
      }
    ]
  },
  {
    "itemId": "d23",
    "order": 23,
    "cluster": "C3",
    "clusterName": "Line and rotational symmetry",
    "question": "What is the order of rotational symmetry of this shape?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 353.28 247.184\" width=\"353.28\" height=\"247.184\" role=\"img\" aria-label=\"A parallelogram ABCD with four sides; a dot at the centre marked O, with a dashed line from O to A and another to C and an arc between them marked x. The figure is not drawn to scale.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A parallelogram ABCD with four sides; a dot at the centre marked O, with a dashed line from O to A and another to C and an arc between them marked x. The figure is not drawn to scale.</title>\n<polygon class=\"shape\" data-names=\"ABCD\" points=\"76.664,170.72 232.664,170.72 276.616,76.464 120.616,76.464\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<line class=\"rot-ray\" x1=\"176.64\" y1=\"123.592\" x2=\"76.664\" y2=\"170.72\" stroke=\"#bb7125\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<line class=\"rot-ray\" x1=\"176.64\" y1=\"123.592\" x2=\"276.616\" y2=\"76.464\" stroke=\"#bb7125\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<path class=\"rot-arc\" d=\"M 162.529 130.244 A 15.6 15.6 0 0 0 190.751 116.94\" fill=\"none\" stroke=\"#051230\" stroke-width=\"2.4\" stroke-dasharray=\"7 4\"/>\n<circle class=\"rot-centre\" cx=\"176.64\" cy=\"123.592\" r=\"3.5\" fill=\"#1f2937\"/>\n<text class=\"rot-label\" x=\"189.434\" y=\"150.733\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">x</text>\n<text class=\"vertex\" x=\"171.097\" y=\"111.833\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">O</text>\n<text class=\"vertex\" x=\"65.7\" y=\"177.705\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">A</text>\n<text class=\"vertex\" x=\"239.649\" y=\"181.684\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">B</text>\n<text class=\"vertex\" x=\"287.58\" y=\"69.479\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">C</text>\n<text class=\"vertex\" x=\"113.631\" y=\"65.5\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">D</text>\n</svg></div>",
    "options": [
      {
        "text": "order \\(2\\)",
        "correct": true,
        "feedback": "Correct. A half turn about O puts A on C and the shape onto itself, so it fits in \\(2\\) positions: order \\(2\\)."
      },
      {
        "text": "order \\(1\\)",
        "correct": false,
        "feedback": "Chose order \\(1\\). Counted only the starting position; the half turn from A to C also fits, so there are \\(2\\) positions.",
        "misconceptionId": "G7-ROTATE:d23-B"
      },
      {
        "text": "order \\(4\\)",
        "correct": false,
        "feedback": "Chose order \\(4\\). Counted the four corners as four positions; the shape fits only twice in a full turn, after a half turn and after a full turn, so order \\(2\\).",
        "misconceptionId": "G7-ORDERROT:d23-C"
      },
      {
        "text": "order \\(0\\)",
        "correct": false,
        "feedback": "Chose order \\(0\\). Took the slanted shape to have no turn that fits; the half turn fits it onto itself, and the order is never \\(0\\), so order \\(2\\).",
        "misconceptionId": "G7-ORDERROT:d23-D"
      }
    ],
    "backward": "Reflective symmetry and the order of rotational symmetry of 2D shapes, from Stage 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-ROTATE:d23-B",
        "description": "Chose order \\(1\\)",
        "rootCause": "Rotation Turned the Wrong Way or About the Wrong Centre — Counted only the starting position; the half turn from A to C also fits, so there are \\(2\\) positions.",
        "remediation": "Clockwise follows a clock's hands. About the origin, a quarter turn clockwise sends (x, y) to (y, −x), anticlockwise to (−y, x), and a half turn to (−x, −y). About a vertex, turn the steps from that vertex."
      },
      {
        "misconceptionId": "G7-ORDERROT:d23-C",
        "description": "Chose order \\(4\\)",
        "rootCause": "Order of Rotational Symmetry Miscounted (Fits in a Full Turn) — Counted the four corners as four positions; the shape fits only twice in a full turn, after a half turn and after a full turn, so order \\(2\\).",
        "remediation": "The order counts how many times a shape fits onto itself in one full turn, including the full turn itself: order = 360° ÷ the smallest turn that fits. A shape that fits only after a full turn has order 1."
      },
      {
        "misconceptionId": "G7-ORDERROT:d23-D",
        "description": "Chose order \\(0\\)",
        "rootCause": "Order of Rotational Symmetry Miscounted (Fits in a Full Turn) — Took the slanted shape to have no turn that fits; the half turn fits it onto itself, and the order is never \\(0\\), so order \\(2\\).",
        "remediation": "The order counts how many times a shape fits onto itself in one full turn, including the full turn itself: order = 360° ÷ the smallest turn that fits. A shape that fits only after a full turn has order 1."
      }
    ]
  },
  {
    "itemId": "d24",
    "order": 24,
    "cluster": "C6",
    "clusterName": "3D shapes",
    "question": "A solid has \\(5\\) faces and \\(6\\) vertices. Which solid is it?",
    "options": [
      {
        "text": "a square pyramid",
        "correct": false,
        "feedback": "Chose a square pyramid. Matched the \\(5\\) faces and skipped the vertices; a square pyramid has \\(5\\) faces but only \\(5\\) vertices, not \\(6\\).",
        "misconceptionId": "G7-POLYNAME:d24-A"
      },
      {
        "text": "a triangular prism",
        "correct": true,
        "feedback": "Correct. A triangular prism has \\(2\\) triangular ends and \\(3\\) rectangles, \\(2 + 3 = 5\\) faces, and \\(3 + 3 = 6\\) vertices."
      },
      {
        "text": "a cuboid",
        "correct": false,
        "feedback": "Chose a cuboid. Read the \\(6\\) vertices as \\(6\\) faces; a cuboid has \\(6\\) faces and \\(8\\) vertices, not \\(5\\) faces and \\(6\\) vertices.",
        "misconceptionId": "G7-POLYNAME:d24-C"
      },
      {
        "text": "a pentagonal pyramid",
        "correct": false,
        "feedback": "Chose a pentagonal pyramid. Matched the \\(6\\) vertices and skipped the faces; a pentagonal pyramid has \\(6\\) vertices but \\(6\\) faces, not \\(5\\).",
        "misconceptionId": "G7-POLYNAME:d24-D"
      }
    ],
    "backward": "No Stage 7 source covers finding a solid from its numbers of faces and vertices; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-POLYNAME:d24-A",
        "description": "Chose a square pyramid",
        "rootCause": "Polygon Named by the Wrong Number of Sides — Matched the \\(5\\) faces and skipped the vertices; a square pyramid has \\(5\\) faces but only \\(5\\) vertices, not \\(6\\).",
        "remediation": "Tri 3, quad 4, penta 5, hexa 6, hepta 7, octa 8, nona 9, deca 10. A polygon is closed and every side is straight; regular means equal sides AND equal angles."
      },
      {
        "misconceptionId": "G7-POLYNAME:d24-C",
        "description": "Chose a cuboid",
        "rootCause": "Polygon Named by the Wrong Number of Sides — Read the \\(6\\) vertices as \\(6\\) faces; a cuboid has \\(6\\) faces and \\(8\\) vertices, not \\(5\\) faces and \\(6\\) vertices.",
        "remediation": "Tri 3, quad 4, penta 5, hexa 6, hepta 7, octa 8, nona 9, deca 10. A polygon is closed and every side is straight; regular means equal sides AND equal angles."
      },
      {
        "misconceptionId": "G7-POLYNAME:d24-D",
        "description": "Chose a pentagonal pyramid",
        "rootCause": "Polygon Named by the Wrong Number of Sides — Matched the \\(6\\) vertices and skipped the faces; a pentagonal pyramid has \\(6\\) vertices but \\(6\\) faces, not \\(5\\).",
        "remediation": "Tri 3, quad 4, penta 5, hexa 6, hepta 7, octa 8, nona 9, deca 10. A polygon is closed and every side is straight; regular means equal sides AND equal angles."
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
    "question": "How long is side SP of parallelogram PQRS?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 366.63 259.177\" width=\"366.63\" height=\"259.177\" role=\"img\" aria-label=\"A quadrilateral PQRS; sides labelled: PQ is 12 cm; QR is 8 cm; SP is x cm; PQ and RS each marked with one arrow; SP and QR each marked with two arrows. The figure is not drawn to scale.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A quadrilateral PQRS; sides labelled: PQ is 12 cm; QR is 8 cm; SP is x cm; PQ and RS each marked with one arrow; SP and QR each marked with two arrows. The figure is not drawn to scale.</title>\n<polygon class=\"quad\" data-names=\"PQRS\" points=\"123.1,173.877 279.1,173.877 243.53,76.149 87.53,76.149\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<path class=\"par-mark\" d=\"M 194.485 169.744 L 201.1 173.877 L 194.485 178.01\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/>\n<path class=\"par-mark\" d=\"M 158.915 72.016 L 165.53 76.149 L 158.915 80.282\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/>\n<path class=\"par-mark\" d=\"M 106.047 114.94 L 104.426 122.57 L 98.279 117.768\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/>\n<path class=\"par-mark\" d=\"M 107.826 119.827 L 106.204 127.456 L 100.058 122.654\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/>\n<path class=\"par-mark\" d=\"M 262.047 114.94 L 260.426 122.57 L 254.279 117.768\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/>\n<path class=\"par-mark\" d=\"M 263.826 119.827 L 262.204 127.456 L 256.058 122.654\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/>\n<text class=\"side-label\" x=\"201.1\" y=\"193.677\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">12 cm</text>\n<text class=\"side-label\" x=\"290.64\" y=\"114.34\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">8 cm</text>\n<text class=\"side-label\" x=\"75.99\" y=\"135.686\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">x cm</text>\n<text class=\"vertex\" x=\"115.643\" y=\"184.526\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">P</text>\n<text class=\"vertex\" x=\"289.749\" y=\"181.334\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">Q</text>\n<text class=\"vertex\" x=\"250.986\" y=\"65.5\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">R</text>\n<text class=\"vertex\" x=\"76.881\" y=\"68.692\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">S</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(12\\) cm",
        "correct": false,
        "feedback": "Chose \\(12\\) cm. Took SP to equal PQ, the side that meets it at P; SP is opposite QR, and opposite sides of a parallelogram are equal, so \\(SP = QR = 8\\) cm.",
        "misconceptionId": "G7-QUADNAME:r1-A"
      },
      {
        "text": "\\(10\\) cm",
        "correct": false,
        "feedback": "Chose \\(10\\) cm. Averaged the two marked sides \\(((12 + 8) ÷ 2 = 10)\\), as if every side had the same length; only opposite sides are equal, so \\(SP = QR = 8\\) cm.",
        "misconceptionId": "G7-QUADANGLE:r1-B"
      },
      {
        "text": "\\(16\\) cm",
        "correct": false,
        "feedback": "Chose \\(16\\) cm. Added QR to itself \\((8 + 8 = 16)\\), counting both sides of the pair together; SP is just one of the two equal sides, so \\(SP = QR = 8\\) cm.",
        "misconceptionId": "G7-COUNT:r1-C"
      },
      {
        "text": "\\(8\\) cm",
        "correct": true,
        "feedback": "Correct. SP is opposite QR, and opposite sides of a parallelogram are equal, so \\(SP = QR = 8\\) cm."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding a side of a parallelogram from its opposite side.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-QUADNAME:r1-A",
        "description": "Chose \\(12\\) cm",
        "rootCause": "Quadrilateral Named From the Wrong Property (Parallel and Equal Sides) — Took SP to equal PQ, the side that meets it at P; SP is opposite QR, and opposite sides of a parallelogram are equal, so \\(SP = QR = 8\\) cm.",
        "remediation": "Trapezium: exactly one pair of parallel sides. Parallelogram: two pairs. Rhombus: four equal sides. Rectangle: four right angles. Square: both. Kite: two pairs of equal sides next to each other."
      },
      {
        "misconceptionId": "G7-QUADANGLE:r1-B",
        "description": "Chose \\(10\\) cm",
        "rootCause": "Quadrilateral Angle Sum Misused (Equal Angles and 360) — Averaged the two marked sides \\(((12 + 8) ÷ 2 = 10)\\), as if every side had the same length; only opposite sides are equal, so \\(SP = QR = 8\\) cm.",
        "remediation": "The angles of a quadrilateral add to 360°. Use the equal angles a shape has (kite, rhombus, parallelogram), then take the known angles from 360°."
      },
      {
        "misconceptionId": "G7-COUNT:r1-C",
        "description": "Chose \\(16\\) cm",
        "rootCause": "Counting Off-By-One — Added QR to itself \\((8 + 8 = 16)\\), counting both sides of the pair together; SP is just one of the two equal sides, so \\(SP = QR = 8\\) cm.",
        "remediation": "Count with a small case first and decide whether the end points are included."
      }
    ]
  },
  {
    "itemId": "r2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Regular polygons",
    "question": "Tile ABCD has four equal sides and \\(\\angle DAB = 110^{\\circ}\\). Is it regular?",
    "options": [
      {
        "text": "Yes: all four sides are equal",
        "correct": false,
        "feedback": "Chose Yes: all four sides are equal. Took equal sides as enough for a regular polygon; the angles must be equal as well, and \\(\\angle DAB = 110^{\\circ}\\) is not \\(90^{\\circ}\\).",
        "misconceptionId": "G7-POLYNAME:r2-A"
      },
      {
        "text": "No: \\(\\angle DAB = 110^{\\circ}\\) but \\(\\angle ABC = 70^{\\circ}\\)",
        "correct": true,
        "feedback": "Correct. Adjacent angles add to \\(180^{\\circ}\\), so \\(\\angle ABC = 180^{\\circ} − 110^{\\circ} = 70^{\\circ}\\), which is not equal to \\(110^{\\circ}\\); equal sides alone do not make it regular."
      },
      {
        "text": "No: its angles add to \\(180^{\\circ}\\), not \\(360^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose No: its angles add to \\(180^{\\circ}\\), not \\(360^{\\circ}\\). Took the angle sum of a quadrilateral as \\(180^{\\circ}\\); it is \\(360^{\\circ}\\) (\\(110^{\\circ} + 70^{\\circ} + 110^{\\circ} + 70^{\\circ} = 360^{\\circ}\\)), and it fails because its angles \\(110^{\\circ}\\) and \\(70^{\\circ}\\) differ.",
        "misconceptionId": "G7-QUADNAME:r2-C"
      },
      {
        "text": "Yes: \\(\\angle DAB = \\angle BCD = 110^{\\circ}\\), so the angles are equal",
        "correct": false,
        "feedback": "Chose Yes: \\(\\angle DAB = \\angle BCD = 110^{\\circ}\\), so the angles are equal. Read the equal opposite pair as all four angles equal; the other pair is \\(\\angle ABC = 70^{\\circ}\\), which is different.",
        "misconceptionId": "G7-WRONGOP:r2-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for equal sides without equal angles.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-POLYNAME:r2-A",
        "description": "Chose Yes: all four sides are equal",
        "rootCause": "Polygon Named by the Wrong Number of Sides — Took equal sides as enough for a regular polygon; the angles must be equal as well, and \\(\\angle DAB = 110^{\\circ}\\) is not \\(90^{\\circ}\\).",
        "remediation": "Tri 3, quad 4, penta 5, hexa 6, hepta 7, octa 8, nona 9, deca 10. A polygon is closed and every side is straight; regular means equal sides AND equal angles."
      },
      {
        "misconceptionId": "G7-QUADNAME:r2-C",
        "description": "Chose No: its angles add to \\(180^{\\circ}\\), not \\(360^{\\circ}\\)",
        "rootCause": "Quadrilateral Named From the Wrong Property (Parallel and Equal Sides) — Took the angle sum of a quadrilateral as \\(180^{\\circ}\\); it is \\(360^{\\circ}\\) (\\(110^{\\circ} + 70^{\\circ} + 110^{\\circ} + 70^{\\circ} = 360^{\\circ}\\)), and it fails because its angles \\(110^{\\circ}\\) and \\(70^{\\circ}\\) differ.",
        "remediation": "Trapezium: exactly one pair of parallel sides. Parallelogram: two pairs. Rhombus: four equal sides. Rectangle: four right angles. Square: both. Kite: two pairs of equal sides next to each other."
      },
      {
        "misconceptionId": "G7-WRONGOP:r2-D",
        "description": "Chose Yes: \\(\\angle DAB = \\angle BCD = 110^{\\circ}\\), so the angles are equal",
        "rootCause": "Wrong Operation Substituted — Read the equal opposite pair as all four angles equal; the other pair is \\(\\angle ABC = 70^{\\circ}\\), which is different.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "r3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Angles in quadrilaterals",
    "question": "Rangoli tile PQRS is a parallelogram. Find ∠PQR.<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 359.741 233.117\" width=\"359.741\" height=\"233.117\" role=\"img\" aria-label=\"A quadrilateral PQRS; angles marked: 58° at R; x at Q. The figure is not drawn to scale.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A quadrilateral PQRS; angles marked: 58° at R; x at Q. The figure is not drawn to scale.</title>\n<polygon class=\"quad\" data-names=\"PQRS\" points=\"77.07,156.247 233.07,156.247 282.67,76.87 126.67,76.87\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<path class=\"angle-arc\" d=\"M 255.37 76.87 A 27.3 27.3 0 0 0 268.204 100.022\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2\"/>\n<text stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" class=\"angle-label\" x=\"240.471\" y=\"100.262\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">58°</text>\n<path class=\"angle-arc\" d=\"M 247.537 133.096 A 27.3 27.3 0 0 0 205.77 156.247\" fill=\"none\" stroke=\"#051230\" stroke-width=\"2.4\" stroke-dasharray=\"7 4\"/>\n<text stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" class=\"angle-label\" x=\"212.769\" y=\"119.624\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">x</text>\n<text class=\"vertex\" x=\"65.7\" y=\"162.55\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">P</text>\n<text class=\"vertex\" x=\"239.373\" y=\"167.617\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">Q</text>\n<text class=\"vertex\" x=\"294.041\" y=\"70.568\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">R</text>\n<text class=\"vertex\" x=\"120.368\" y=\"65.5\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">S</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(122^{\\circ}\\)",
        "correct": true,
        "feedback": "Correct. ∠PQR is next to the \\(58^{\\circ}\\) angle at R, and adjacent angles of a parallelogram add to \\(180^{\\circ}\\), so \\(\\angle PQR = 180 − 58 = 122^{\\circ}\\)."
      },
      {
        "text": "\\(116^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(116^{\\circ}\\). Doubled the given angle, \\(58 + 58 = 116^{\\circ}\\), as if ∠PQR were the total of two equal angles. The adjacent angles add to \\(180^{\\circ}\\), so \\(\\angle PQR = 180 − 58 = 122^{\\circ}\\).",
        "misconceptionId": "G7-QUADANGLE:r3-B"
      },
      {
        "text": "\\(58^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(58^{\\circ}\\). Took ∠PQR as equal to the \\(58^{\\circ}\\) angle at R, so gave \\(58^{\\circ}\\). Adjacent angles of a parallelogram add to \\(180^{\\circ}\\), so \\(\\angle PQR = 180 − 58 = 122^{\\circ}\\).",
        "misconceptionId": "G7-QUADANGLE:r3-C"
      },
      {
        "text": "\\(64^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(64^{\\circ}\\). Subtracted the given angle twice from \\(180\\), \\(180 − 58 − 58 = 64^{\\circ}\\), treating the two adjacent angles as equal. They add to \\(180^{\\circ}\\) and are not equal, so \\(\\angle PQR = 180 − 58 = 122^{\\circ}\\).",
        "misconceptionId": "G7-DOUBLE:r3-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the adjacent angles of a parallelogram.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-QUADANGLE:r3-B",
        "description": "Chose \\(116^{\\circ}\\)",
        "rootCause": "Quadrilateral Angle Sum Misused (Equal Angles and 360) — Doubled the given angle, \\(58 + 58 = 116^{\\circ}\\), as if ∠PQR were the total of two equal angles.",
        "remediation": "The adjacent angles add to \\(180^{\\circ}\\), so \\(\\angle PQR = 180 − 58 = 122^{\\circ}\\)."
      },
      {
        "misconceptionId": "G7-QUADANGLE:r3-C",
        "description": "Chose \\(58^{\\circ}\\)",
        "rootCause": "Quadrilateral Angle Sum Misused (Equal Angles and 360) — Took ∠PQR as equal to the \\(58^{\\circ}\\) angle at R, so gave \\(58^{\\circ}\\).",
        "remediation": "Adjacent angles of a parallelogram add to \\(180^{\\circ}\\), so \\(\\angle PQR = 180 − 58 = 122^{\\circ}\\)."
      },
      {
        "misconceptionId": "G7-DOUBLE:r3-D",
        "description": "Chose \\(64^{\\circ}\\)",
        "rootCause": "Number Counted Twice or Left Out — Subtracted the given angle twice from \\(180\\), \\(180 − 58 − 58 = 64^{\\circ}\\), treating the two adjacent angles as equal.",
        "remediation": "They add to \\(180^{\\circ}\\) and are not equal, so \\(\\angle PQR = 180 − 58 = 122^{\\circ}\\)."
      }
    ]
  },
  {
    "itemId": "r4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Circles: circumference and pi",
    "question": "A steel plate is drawn. What is its radius?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 276 276\" width=\"276\" height=\"276\" role=\"img\" aria-label=\"A circle; the centre marked O; a diameter AB labelled 28 cm.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A circle; the centre marked O; a diameter AB labelled 28 cm.</title>\n<circle class=\"circle\" cx=\"138\" cy=\"138\" r=\"78\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"2.5\"/>\n<line class=\"diameter\" x1=\"78.249\" y1=\"188.137\" x2=\"197.751\" y2=\"87.863\" stroke=\"#bb7125\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<circle class=\"centre\" cx=\"138\" cy=\"138\" r=\"3.5\" fill=\"#1f2937\"/>\n<text class=\"vertex\" x=\"67.294\" y=\"197.329\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">A</text>\n<text class=\"vertex\" x=\"208.706\" y=\"78.671\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">B</text>\n<text class=\"dim-label\" x=\"118.594\" y=\"114.872\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">28 cm</text>\n<text class=\"vertex\" x=\"148.112\" y=\"148.112\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">O</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(r = 13\\) cm",
        "correct": false,
        "feedback": "Chose \\(r = 13\\) cm. Subtracted \\(2\\) from the diameter, \\(28 − 2 = 26\\), and then halved that, \\(26 ÷ 2 = 13\\), but the radius is simply half the diameter: \\(28 ÷ 2 = 14\\) cm.",
        "misconceptionId": "G7-CIRCLE:r4-A"
      },
      {
        "text": "\\(r = 28\\) cm",
        "correct": false,
        "feedback": "Chose \\(r = 28\\) cm. Gave the diameter back as the radius, but the radius is half the diameter: \\(28 ÷ 2 = 14\\) cm.",
        "misconceptionId": "G7-CIRCLE:r4-B"
      },
      {
        "text": "\\(r = 14\\) cm",
        "correct": true,
        "feedback": "Correct. The radius is half the diameter: \\(r = 28 ÷ 2 = 14\\) cm."
      },
      {
        "text": "\\(r = 30\\) cm",
        "correct": false,
        "feedback": "Chose \\(r = 30\\) cm. Added \\(2\\) to the diameter, \\(28 + 2 = 30\\), instead of halving it; the radius is \\(28 ÷ 2 = 14\\) cm.",
        "misconceptionId": "G7-OPSWAP:r4-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the radius from a diameter.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-CIRCLE:r4-A",
        "description": "Chose \\(r = 13\\) cm",
        "rootCause": "Circle Parts Confused (Radius, Diameter, Chord) — Subtracted \\(2\\) from the diameter, \\(28 − 2 = 26\\), and then halved that, \\(26 ÷ 2 = 13\\), but the radius is simply half the diameter: \\(28 ÷ 2 = 14\\) cm.",
        "remediation": "A radius runs from the centre to the circle; a diameter goes right across through the centre and is twice the radius, the longest chord; a chord joins two points on the circle; a tangent touches it at one point."
      },
      {
        "misconceptionId": "G7-CIRCLE:r4-B",
        "description": "Chose \\(r = 28\\) cm",
        "rootCause": "Circle Parts Confused (Radius, Diameter, Chord) — Gave the diameter back as the radius, but the radius is half the diameter: \\(28 ÷ 2 = 14\\) cm.",
        "remediation": "A radius runs from the centre to the circle; a diameter goes right across through the centre and is twice the radius, the longest chord; a chord joins two points on the circle; a tangent touches it at one point."
      },
      {
        "misconceptionId": "G7-OPSWAP:r4-D",
        "description": "Chose \\(r = 30\\) cm",
        "rootCause": "Wrong Operation Substituted — Added \\(2\\) to the diameter, \\(28 + 2 = 30\\), instead of halving it; the radius is \\(28 ÷ 2 = 14\\) cm.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "r5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Line and rotational symmetry",
    "question": "Turning A onto B fits this regular pentagon. Give its order.<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 289.656 281.51\" width=\"289.656\" height=\"281.51\" role=\"img\" aria-label=\"A polygon ABCDE with five sides; a dot at the centre marked O, with a dashed line from O to A and another to B and an arc between them marked x. The figure is not drawn to scale.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A polygon ABCDE with five sides; a dot at the centre marked O, with a dashed line from O to A and another to B and an arc between them marked x. The figure is not drawn to scale.</title>\n<polygon class=\"shape\" data-names=\"ABCDE\" points=\"103.565,205.493 186.09,205.493 211.592,127.007 144.828,78.5 78.064,127.007\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<line class=\"rot-ray\" x1=\"144.828\" y1=\"148.7\" x2=\"103.565\" y2=\"205.493\" stroke=\"#bb7125\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<line class=\"rot-ray\" x1=\"144.828\" y1=\"148.7\" x2=\"186.09\" y2=\"205.493\" stroke=\"#bb7125\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<path class=\"rot-arc\" d=\"M 135.658 161.321 A 15.6 15.6 0 0 0 153.997 161.321\" fill=\"none\" stroke=\"#051230\" stroke-width=\"2.4\" stroke-dasharray=\"7 4\"/>\n<circle class=\"rot-centre\" cx=\"144.828\" cy=\"148.7\" r=\"3.5\" fill=\"#1f2937\"/>\n<text class=\"rot-label\" x=\"144.828\" y=\"176.8\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">x</text>\n<text class=\"vertex\" x=\"144.828\" y=\"135.7\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">O</text>\n<text class=\"vertex\" x=\"95.924\" y=\"216.01\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">A</text>\n<text class=\"vertex\" x=\"193.732\" y=\"216.01\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">B</text>\n<text class=\"vertex\" x=\"223.956\" y=\"122.99\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">C</text>\n<text class=\"vertex\" x=\"144.828\" y=\"65.5\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">D</text>\n<text class=\"vertex\" x=\"65.7\" y=\"122.99\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">E</text>\n</svg></div>",
    "options": [
      {
        "text": "order \\(2\\)",
        "correct": false,
        "feedback": "Chose order \\(2\\). Counted the half turn as the only turn that fits, as for a slanted shape with matching opposite corners; each turn taking A to the next corner fits too, so \\(5\\) positions.",
        "misconceptionId": "G7-ROTATE:r5-A"
      },
      {
        "text": "order \\(5\\)",
        "correct": true,
        "feedback": "Correct. Each turn that takes A to the next corner fits the pentagon onto itself, so it fits in \\(5\\) positions in one full turn: order \\(5\\)."
      },
      {
        "text": "order \\(10\\)",
        "correct": false,
        "feedback": "Chose order \\(10\\). Doubled the \\(5\\) corners \\((5 × 2 = 10)\\) to allow turning both ways; clockwise and anticlockwise turns reach the same \\(5\\) positions, so the order is \\(5\\).",
        "misconceptionId": "G7-ORDERROT:r5-C"
      },
      {
        "text": "order \\(72\\)",
        "correct": false,
        "feedback": "Chose order \\(72\\). Gave the angle of one turn as the order \\((360 ÷ 5 = 72)\\); the order counts the positions in one full turn, which is \\(5\\).",
        "misconceptionId": "G7-ORDERROT:r5-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the order of rotational symmetry from a figure.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-ROTATE:r5-A",
        "description": "Chose order \\(2\\)",
        "rootCause": "Rotation Turned the Wrong Way or About the Wrong Centre — Counted the half turn as the only turn that fits, as for a slanted shape with matching opposite corners; each turn taking A to the next corner fits too, so \\(5\\) positions.",
        "remediation": "Clockwise follows a clock's hands. About the origin, a quarter turn clockwise sends (x, y) to (y, −x), anticlockwise to (−y, x), and a half turn to (−x, −y). About a vertex, turn the steps from that vertex."
      },
      {
        "misconceptionId": "G7-ORDERROT:r5-C",
        "description": "Chose order \\(10\\)",
        "rootCause": "Order of Rotational Symmetry Miscounted (Fits in a Full Turn) — Doubled the \\(5\\) corners \\((5 × 2 = 10)\\) to allow turning both ways; clockwise and anticlockwise turns reach the same \\(5\\) positions, so the order is \\(5\\).",
        "remediation": "The order counts how many times a shape fits onto itself in one full turn, including the full turn itself: order = 360° ÷ the smallest turn that fits. A shape that fits only after a full turn has order 1."
      },
      {
        "misconceptionId": "G7-ORDERROT:r5-D",
        "description": "Chose order \\(72\\)",
        "rootCause": "Order of Rotational Symmetry Miscounted (Fits in a Full Turn) — Gave the angle of one turn as the order \\((360 ÷ 5 = 72)\\); the order counts the positions in one full turn, which is \\(5\\).",
        "remediation": "The order counts how many times a shape fits onto itself in one full turn, including the full turn itself: order = 360° ÷ the smallest turn that fits. A shape that fits only after a full turn has order 1."
      }
    ]
  },
  {
    "itemId": "r6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "3D shapes",
    "question": "Which solid has \\(7\\) faces and \\(10\\) vertices?",
    "options": [
      {
        "text": "a hexagonal pyramid",
        "correct": false,
        "feedback": "Chose a hexagonal pyramid. Matched the \\(7\\) faces and skipped the vertices; a hexagonal pyramid has \\(7\\) faces but only \\(7\\) vertices, not \\(10\\).",
        "misconceptionId": "G7-POLYNAME:r6-A"
      },
      {
        "text": "a heptagonal prism",
        "correct": false,
        "feedback": "Chose a heptagonal prism. Took the \\(7\\) faces as \\(7\\) rectangles round the sides and left out the two ends; a heptagonal prism has \\(9\\) faces and \\(14\\) vertices.",
        "misconceptionId": "G7-POLYNAME:r6-B"
      },
      {
        "text": "a hexagonal prism",
        "correct": false,
        "feedback": "Chose a hexagonal prism. Counted only one end with \\(6\\) rectangles, \\(1 + 6 = 7\\) faces, and forgot the second end; a hexagonal prism has \\(8\\) faces and \\(12\\) vertices.",
        "misconceptionId": "G7-POLYNAME:r6-C"
      },
      {
        "text": "a pentagonal prism",
        "correct": true,
        "feedback": "Correct. A pentagonal prism has \\(2\\) pentagonal ends and \\(5\\) rectangles, \\(2 + 5 = 7\\) faces, and \\(5 + 5 = 10\\) vertices."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding a solid from its numbers of faces and vertices.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-POLYNAME:r6-A",
        "description": "Chose a hexagonal pyramid",
        "rootCause": "Polygon Named by the Wrong Number of Sides — Matched the \\(7\\) faces and skipped the vertices; a hexagonal pyramid has \\(7\\) faces but only \\(7\\) vertices, not \\(10\\).",
        "remediation": "Tri 3, quad 4, penta 5, hexa 6, hepta 7, octa 8, nona 9, deca 10. A polygon is closed and every side is straight; regular means equal sides AND equal angles."
      },
      {
        "misconceptionId": "G7-POLYNAME:r6-B",
        "description": "Chose a heptagonal prism",
        "rootCause": "Polygon Named by the Wrong Number of Sides — Took the \\(7\\) faces as \\(7\\) rectangles round the sides and left out the two ends; a heptagonal prism has \\(9\\) faces and \\(14\\) vertices.",
        "remediation": "Tri 3, quad 4, penta 5, hexa 6, hepta 7, octa 8, nona 9, deca 10. A polygon is closed and every side is straight; regular means equal sides AND equal angles."
      },
      {
        "misconceptionId": "G7-POLYNAME:r6-C",
        "description": "Chose a hexagonal prism",
        "rootCause": "Polygon Named by the Wrong Number of Sides — Counted only one end with \\(6\\) rectangles, \\(1 + 6 = 7\\) faces, and forgot the second end; a hexagonal prism has \\(8\\) faces and \\(12\\) vertices.",
        "remediation": "Tri 3, quad 4, penta 5, hexa 6, hepta 7, octa 8, nona 9, deca 10. A polygon is closed and every side is straight; regular means equal sides AND equal angles."
      }
    ]
  },
  {
    "itemId": "r7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Quadrilaterals: types and properties",
    "question": "Four right angles, \\(AB = CD = 8\\) cm, \\(BC = DA = 5\\) cm. Which shape must ABCD be?",
    "options": [
      {
        "text": "rhombus",
        "correct": false,
        "feedback": "Chose rhombus. Read the two pairs of equal sides as four equal sides; the sides are \\(8\\) cm and \\(5\\) cm, so they are not all equal, and a rhombus would not need four right angles either.",
        "misconceptionId": "G7-QUADNAME:r7-A"
      },
      {
        "text": "square",
        "correct": false,
        "feedback": "Chose square. Used the four right angles and did not compare the sides; AB is \\(8\\) cm but BC is \\(5\\) cm, so the sides are not all equal and the shape is not a square.",
        "misconceptionId": "G7-QUADNAME:r7-B"
      },
      {
        "text": "rectangle",
        "correct": true,
        "feedback": "Correct. Four right angles make a rectangle, and the sides \\(8\\) cm and \\(5\\) cm are unequal, so it is not a square."
      },
      {
        "text": "trapezium",
        "correct": false,
        "feedback": "Chose trapezium. Took the shape to have just one pair of parallel sides; with four right angles both pairs of opposite sides are parallel, and a trapezium has exactly one pair.",
        "misconceptionId": "G7-QUADNAME:r7-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for naming a quadrilateral from its sides and angles.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-QUADNAME:r7-A",
        "description": "Chose rhombus",
        "rootCause": "Quadrilateral Named From the Wrong Property (Parallel and Equal Sides) — Read the two pairs of equal sides as four equal sides; the sides are \\(8\\) cm and \\(5\\) cm, so they are not all equal, and a rhombus would not need four right angles either.",
        "remediation": "Trapezium: exactly one pair of parallel sides. Parallelogram: two pairs. Rhombus: four equal sides. Rectangle: four right angles. Square: both. Kite: two pairs of equal sides next to each other."
      },
      {
        "misconceptionId": "G7-QUADNAME:r7-B",
        "description": "Chose square",
        "rootCause": "Quadrilateral Named From the Wrong Property (Parallel and Equal Sides) — Used the four right angles and did not compare the sides; AB is \\(8\\) cm but BC is \\(5\\) cm, so the sides are not all equal and the shape is not a square.",
        "remediation": "Trapezium: exactly one pair of parallel sides. Parallelogram: two pairs. Rhombus: four equal sides. Rectangle: four right angles. Square: both. Kite: two pairs of equal sides next to each other."
      },
      {
        "misconceptionId": "G7-QUADNAME:r7-D",
        "description": "Chose trapezium",
        "rootCause": "Quadrilateral Named From the Wrong Property (Parallel and Equal Sides) — Took the shape to have just one pair of parallel sides; with four right angles both pairs of opposite sides are parallel, and a trapezium has exactly one pair.",
        "remediation": "Trapezium: exactly one pair of parallel sides. Parallelogram: two pairs. Rhombus: four equal sides. Rectangle: four right angles. Square: both. Kite: two pairs of equal sides next to each other."
      }
    ]
  },
  {
    "itemId": "r8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Regular polygons",
    "question": "A badge is a regular nonagon. State its rotational symmetry.",
    "options": [
      {
        "text": "rotational symmetry of order \\(9\\)",
        "correct": true,
        "feedback": "Correct. A regular nonagon has \\(9\\) sides and the badge fits onto itself in \\(9\\) positions, so its order is \\(9\\)."
      },
      {
        "text": "rotational symmetry of order \\(8\\)",
        "correct": false,
        "feedback": "Chose rotational symmetry of order \\(8\\). Counted only the turns of the badge after the start \\((9 − 1 = 8)\\) and left out the starting position; that position counts too, so the order is \\(9\\).",
        "misconceptionId": "G7-ORDERROT:r8-B"
      },
      {
        "text": "rotational symmetry of order \\(40\\)",
        "correct": false,
        "feedback": "Chose rotational symmetry of order \\(40\\). Gave the size of one turn of the badge \\((360 ÷ 9 = 40)\\) as the order; the order counts the positions, and a nonagon has \\(9\\), so it is \\(9\\).",
        "misconceptionId": "G7-ORDERROT:r8-C"
      },
      {
        "text": "rotational symmetry of order \\(0\\)",
        "correct": false,
        "feedback": "Chose rotational symmetry of order \\(0\\). Thought the badge has no turning symmetry; every regular polygon has it, and the order is never \\(0\\), here \\(9\\).",
        "misconceptionId": "G7-ORDERROT:r8-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the order of a regular polygon.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-ORDERROT:r8-B",
        "description": "Chose rotational symmetry of order \\(8\\)",
        "rootCause": "Order of Rotational Symmetry Miscounted (Fits in a Full Turn) — Counted only the turns of the badge after the start \\((9 − 1 = 8)\\) and left out the starting position; that position counts too, so the order is \\(9\\).",
        "remediation": "The order counts how many times a shape fits onto itself in one full turn, including the full turn itself: order = 360° ÷ the smallest turn that fits. A shape that fits only after a full turn has order 1."
      },
      {
        "misconceptionId": "G7-ORDERROT:r8-C",
        "description": "Chose rotational symmetry of order \\(40\\)",
        "rootCause": "Order of Rotational Symmetry Miscounted (Fits in a Full Turn) — Gave the size of one turn of the badge \\((360 ÷ 9 = 40)\\) as the order; the order counts the positions, and a nonagon has \\(9\\), so it is \\(9\\).",
        "remediation": "The order counts how many times a shape fits onto itself in one full turn, including the full turn itself: order = 360° ÷ the smallest turn that fits. A shape that fits only after a full turn has order 1."
      },
      {
        "misconceptionId": "G7-ORDERROT:r8-D",
        "description": "Chose rotational symmetry of order \\(0\\)",
        "rootCause": "Order of Rotational Symmetry Miscounted (Fits in a Full Turn) — Thought the badge has no turning symmetry; every regular polygon has it, and the order is never \\(0\\), here \\(9\\).",
        "remediation": "The order counts how many times a shape fits onto itself in one full turn, including the full turn itself: order = 360° ÷ the smallest turn that fits. A shape that fits only after a full turn has order 1."
      }
    ]
  },
  {
    "itemId": "r9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Angles in quadrilaterals",
    "question": "A quadrilateral has angles \\(109^{\\circ}\\), \\(98^{\\circ}\\) and \\(82^{\\circ}\\). Find the fourth.",
    "options": [
      {
        "text": "\\(129^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(129^{\\circ}\\). Subtracted \\(289\\) from \\(360\\) column by column, taking the smaller digit from the larger in each column, giving \\(129\\). Regrouping properly, \\(360 − 289 = 71^{\\circ}\\).",
        "misconceptionId": "G7-COMPARE:r9-A"
      },
      {
        "text": "\\(289^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(289^{\\circ}\\). Added the three given angles, \\(109 + 98 + 82 = 289^{\\circ}\\), and stopped. The fourth angle is what is left of \\(360^{\\circ}\\): \\(360 − 289 = 71^{\\circ}\\).",
        "misconceptionId": "G7-QUADANGLE:r9-B"
      },
      {
        "text": "\\(71^{\\circ}\\)",
        "correct": true,
        "feedback": "Correct. The angles of a quadrilateral add to \\(360^{\\circ}\\), so the fourth angle is \\(360 − 109 − 98 − 82 = 71^{\\circ}\\)."
      },
      {
        "text": "\\(60^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(60^{\\circ}\\). Rounded \\(289\\) up to \\(300\\) and worked \\(360 − 300 = 60^{\\circ}\\), but did not give back the extra \\(11\\). Adding it back, \\(60 + 11 = 71^{\\circ}\\).",
        "misconceptionId": "G7-ROUND:r9-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the fourth angle of a quadrilateral.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-COMPARE:r9-A",
        "description": "Chose \\(129^{\\circ}\\)",
        "rootCause": "Values Not Actually Compared — Subtracted \\(289\\) from \\(360\\) column by column, taking the smaller digit from the larger in each column, giving \\(129\\).",
        "remediation": "Regrouping properly, \\(360 − 289 = 71^{\\circ}\\)."
      },
      {
        "misconceptionId": "G7-QUADANGLE:r9-B",
        "description": "Chose \\(289^{\\circ}\\)",
        "rootCause": "Quadrilateral Angle Sum Misused (Equal Angles and 360) — Added the three given angles, \\(109 + 98 + 82 = 289^{\\circ}\\), and stopped.",
        "remediation": "The fourth angle is what is left of \\(360^{\\circ}\\): \\(360 − 289 = 71^{\\circ}\\)."
      },
      {
        "misconceptionId": "G7-ROUND:r9-D",
        "description": "Chose \\(60^{\\circ}\\)",
        "rootCause": "Rounding or Significant Figures Error — Rounded \\(289\\) up to \\(300\\) and worked \\(360 − 300 = 60^{\\circ}\\), but did not give back the extra \\(11\\).",
        "remediation": "Adding it back, \\(60 + 11 = 71^{\\circ}\\)."
      }
    ]
  },
  {
    "itemId": "r10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Circles: circumference and pi",
    "question": "A cart wheel is drawn. What is its diameter?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 276 283.434\" width=\"276\" height=\"283.434\" role=\"img\" aria-label=\"A circle; the centre marked O; a radius OA labelled 14 cm.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A circle; the centre marked O; a radius OA labelled 14 cm.</title>\n<circle class=\"circle\" cx=\"138\" cy=\"145.434\" r=\"78\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"2.5\"/>\n<line class=\"radius\" x1=\"138\" y1=\"145.434\" x2=\"177\" y2=\"77.884\" stroke=\"#bb7125\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<circle class=\"centre\" cx=\"138\" cy=\"145.434\" r=\"3.5\" fill=\"#1f2937\"/>\n<text class=\"vertex\" x=\"184.15\" y=\"65.5\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">A</text>\n<text class=\"dim-label\" x=\"128.718\" y=\"95.042\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">14 cm</text>\n<text class=\"vertex\" x=\"131\" y=\"157.5\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">O</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(d = 14\\) cm",
        "correct": false,
        "feedback": "Chose \\(d = 14\\) cm. Gave the radius back as the diameter, but the diameter is twice the radius: \\(2 × 14 = 28\\) cm.",
        "misconceptionId": "G7-CIRCLE:r10-A"
      },
      {
        "text": "\\(d = 28\\) cm",
        "correct": true,
        "feedback": "Correct. The diameter is twice the radius: \\(d = 2 × 14 = 28\\) cm."
      },
      {
        "text": "\\(d = 56\\) cm",
        "correct": false,
        "feedback": "Chose \\(d = 56\\) cm. Doubled the radius twice, \\(2 × 2 × 14 = 56\\), but one doubling is enough: \\(2 × 14 = 28\\) cm.",
        "misconceptionId": "G7-CIRCLE:r10-C"
      },
      {
        "text": "\\(d = 30\\) cm",
        "correct": false,
        "feedback": "Chose \\(d = 30\\) cm. Doubled the radius and then added \\(2\\), \\(2 × 14 = 28\\) and \\(28 + 2 = 30\\), but nothing is added after doubling; the diameter is \\(28\\) cm.",
        "misconceptionId": "G7-CIRCLE:r10-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the diameter from a radius.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-CIRCLE:r10-A",
        "description": "Chose \\(d = 14\\) cm",
        "rootCause": "Circle Parts Confused (Radius, Diameter, Chord) — Gave the radius back as the diameter, but the diameter is twice the radius: \\(2 × 14 = 28\\) cm.",
        "remediation": "A radius runs from the centre to the circle; a diameter goes right across through the centre and is twice the radius, the longest chord; a chord joins two points on the circle; a tangent touches it at one point."
      },
      {
        "misconceptionId": "G7-CIRCLE:r10-C",
        "description": "Chose \\(d = 56\\) cm",
        "rootCause": "Circle Parts Confused (Radius, Diameter, Chord) — Doubled the radius twice, \\(2 × 2 × 14 = 56\\), but one doubling is enough: \\(2 × 14 = 28\\) cm.",
        "remediation": "A radius runs from the centre to the circle; a diameter goes right across through the centre and is twice the radius, the longest chord; a chord joins two points on the circle; a tangent touches it at one point."
      },
      {
        "misconceptionId": "G7-CIRCLE:r10-D",
        "description": "Chose \\(d = 30\\) cm",
        "rootCause": "Circle Parts Confused (Radius, Diameter, Chord) — Doubled the radius and then added \\(2\\), \\(2 × 14 = 28\\) and \\(28 + 2 = 30\\), but nothing is added after doubling; the diameter is \\(28\\) cm.",
        "remediation": "A radius runs from the centre to the circle; a diameter goes right across through the centre and is twice the radius, the longest chord; a chord joins two points on the circle; a tangent touches it at one point."
      }
    ]
  },
  {
    "itemId": "r11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Line and rotational symmetry",
    "question": "How many lines of symmetry has a kite-shaped tile?",
    "options": [
      {
        "text": "\\(2\\) lines of symmetry",
        "correct": false,
        "feedback": "Chose \\(2\\) lines of symmetry. Counted both diagonals as mirror lines; only the diagonal between the two equal pairs of sides folds the halves onto each other, so there is \\(1\\).",
        "misconceptionId": "G7-LINESYM:r11-A"
      },
      {
        "text": "\\(4\\) lines of symmetry",
        "correct": false,
        "feedback": "Chose \\(4\\) lines of symmetry. Counted one line for each of the \\(4\\) sides; a fold must match the halves, and only one line does, so there is \\(1\\).",
        "misconceptionId": "G7-LINESYM:r11-B"
      },
      {
        "text": "\\(3\\) lines of symmetry",
        "correct": false,
        "feedback": "Chose \\(3\\) lines of symmetry. Added the two lines through the midpoints of opposite sides, as for a rectangle, to the one diagonal fold \\((1 + 2 = 3)\\); folding a kite along those two lines does not match the halves, so there is \\(1\\).",
        "misconceptionId": "G7-LINESYM:r11-C"
      },
      {
        "text": "\\(1\\) line of symmetry",
        "correct": true,
        "feedback": "Correct. A kite folds into matching halves along the diagonal joining the corners between its equal sides, and along no other line, so \\(1\\) line."
      }
    ],
    "backward": "Reflective symmetry and the order of rotational symmetry of 2D shapes, from Stage 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-LINESYM:r11-A",
        "description": "Chose \\(2\\) lines of symmetry",
        "rootCause": "Lines of Symmetry Miscounted (Folds That Match) — Counted both diagonals as mirror lines; only the diagonal between the two equal pairs of sides folds the halves onto each other, so there is \\(1\\).",
        "remediation": "A line of symmetry is a fold that lays one half exactly on the other. Test every fold through the centre: a regular polygon with n sides has n lines; a rectangle has 2; a parallelogram has none."
      },
      {
        "misconceptionId": "G7-LINESYM:r11-B",
        "description": "Chose \\(4\\) lines of symmetry",
        "rootCause": "Lines of Symmetry Miscounted (Folds That Match) — Counted one line for each of the \\(4\\) sides; a fold must match the halves, and only one line does, so there is \\(1\\).",
        "remediation": "A line of symmetry is a fold that lays one half exactly on the other. Test every fold through the centre: a regular polygon with n sides has n lines; a rectangle has 2; a parallelogram has none."
      },
      {
        "misconceptionId": "G7-LINESYM:r11-C",
        "description": "Chose \\(3\\) lines of symmetry",
        "rootCause": "Lines of Symmetry Miscounted (Folds That Match) — Added the two lines through the midpoints of opposite sides, as for a rectangle, to the one diagonal fold \\((1 + 2 = 3)\\); folding a kite along those two lines does not match the halves, so there is \\(1\\).",
        "remediation": "A line of symmetry is a fold that lays one half exactly on the other. Test every fold through the centre: a regular polygon with n sides has n lines; a rectangle has 2; a parallelogram has none."
      }
    ]
  },
  {
    "itemId": "r12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "3D shapes",
    "question": "Count the edges of the solid.<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 293.335 316.254\" width=\"293.335\" height=\"316.254\" role=\"img\" aria-label=\"A solid with two triangular ends and three rectangular sides, lying on one of its rectangular sides with a triangular end facing you, drawn in an isometric style as seen from above and in front of its right-hand side. The edges that cannot be seen from the viewer are drawn dashed.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A solid with two triangular ends and three rectangular sides, lying on one of its rectangular sides with a triangular end facing you, drawn in an isometric style as seen from above and in front of its right-hand side. The edges that cannot be seen from the viewer are drawn dashed.</title>\n<line class=\"edge-hidden\" x1=\"145\" y1=\"172.481\" x2=\"233.335\" y2=\"194.035\" stroke=\"#4b3317\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<line class=\"edge-hidden\" x1=\"145\" y1=\"172.481\" x2=\"189.167\" y2=\"60\" stroke=\"#4b3317\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<line class=\"edge-hidden\" x1=\"145\" y1=\"172.481\" x2=\"60\" y2=\"234.701\" stroke=\"#4b3317\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"233.335\" y1=\"194.035\" x2=\"189.167\" y2=\"60\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"233.335\" y1=\"194.035\" x2=\"148.335\" y2=\"256.254\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"189.167\" y1=\"60\" x2=\"104.167\" y2=\"122.22\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"60\" y1=\"234.701\" x2=\"148.335\" y2=\"256.254\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"60\" y1=\"234.701\" x2=\"104.167\" y2=\"122.22\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"edge-visible\" x1=\"148.335\" y1=\"256.254\" x2=\"104.167\" y2=\"122.22\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n</svg></div>",
    "options": [
      {
        "text": "\\(9\\) edges",
        "correct": true,
        "feedback": "Correct. Each triangular end has \\(3\\) edges and \\(3\\) more edges join the two ends, \\(3 + 3 + 3 = 9\\)."
      },
      {
        "text": "\\(5\\) edges",
        "correct": false,
        "feedback": "Chose \\(5\\) edges. Counted the faces, \\(5\\), instead of the edges; the prism has \\(5\\) faces but \\(9\\) edges.",
        "misconceptionId": "G7-SOLIDPARTS:r12-B"
      },
      {
        "text": "\\(12\\) edges",
        "correct": false,
        "feedback": "Chose \\(12\\) edges. Counted the \\(12\\) edges of a cuboid, as if the prism were a box; a triangular prism has two triangular ends, so it has \\(9\\) edges.",
        "misconceptionId": "G7-SOLIDPARTS:r12-C"
      },
      {
        "text": "\\(6\\) edges",
        "correct": false,
        "feedback": "Chose \\(6\\) edges. Counted the edges of the two triangular ends only, \\(3 + 3 = 6\\), and left out the \\(3\\) edges that join the ends; \\(6 + 3 = 9\\).",
        "misconceptionId": "G7-SOLIDPARTS:r12-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for counting the edges of a drawn solid.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-SOLIDPARTS:r12-B",
        "description": "Chose \\(5\\) edges",
        "rootCause": "Faces, Edges and Vertices Confused (3D Shapes) — Counted the faces, \\(5\\), instead of the edges; the prism has \\(5\\) faces but \\(9\\) edges.",
        "remediation": "A face is a flat surface, an edge is where two faces meet, a vertex is a corner where edges meet. A cuboid has 6 faces, 12 edges, 8 vertices."
      },
      {
        "misconceptionId": "G7-SOLIDPARTS:r12-C",
        "description": "Chose \\(12\\) edges",
        "rootCause": "Faces, Edges and Vertices Confused (3D Shapes) — Counted the \\(12\\) edges of a cuboid, as if the prism were a box; a triangular prism has two triangular ends, so it has \\(9\\) edges.",
        "remediation": "A face is a flat surface, an edge is where two faces meet, a vertex is a corner where edges meet. A cuboid has 6 faces, 12 edges, 8 vertices."
      },
      {
        "misconceptionId": "G7-SOLIDPARTS:r12-D",
        "description": "Chose \\(6\\) edges",
        "rootCause": "Faces, Edges and Vertices Confused (3D Shapes) — Counted the edges of the two triangular ends only, \\(3 + 3 = 6\\), and left out the \\(3\\) edges that join the ends; \\(6 + 3 = 9\\).",
        "remediation": "A face is a flat surface, an edge is where two faces meet, a vertex is a corner where edges meet. A cuboid has 6 faces, 12 edges, 8 vertices."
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
  title: "Quadrilaterals, Polygons, Circles and 3D Shapes — Core Fluency",
  subtitle: "Grade 7 · Level 1 · Core Fluency",
  description: "Quadrilaterals and their properties, angles in quadrilaterals, line and rotational symmetry, regular polygons, circles, circumference and pi, and 3D shapes — warm-up, diagnostic, and spaced recheck for core fluency.",
  clusterNames: CLUSTER_NAMES,
  gateReviewHTML: "<p><strong>Warm-up done.</strong> Next comes the diagnostic. It is not a test and it is not timed, so there is no prize for speed. It checks how secure you already are with: quadrilaterals and their properties, angles in quadrilaterals, line and rotational symmetry, regular polygons, circles and the circumference, and 3D shapes. Write your working on paper before you choose. In this chapter points, corners and shapes are named with capital letters, an angle is written with three letters or the sign ∠ and its size in degrees, a length is written in centimetres, and the letter x stands for a number. Where a question uses π, the question gives its value. Some questions show a picture of a shape, a circle, a net or a stack of cubes. A picture marked as not drawn to scale must not be measured. Multiplication between numbers is written × and division ÷.</p><p>You will meet all six topics, mixed together. Take your time.</p>",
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
