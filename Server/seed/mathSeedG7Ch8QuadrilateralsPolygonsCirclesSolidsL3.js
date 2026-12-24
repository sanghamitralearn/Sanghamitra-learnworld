// Quadrilaterals, Polygons, Circles and 3D Shapes — Grade 7, Level 3 (Synthesis).
// Warm-up, diagnostic and spaced recheck items, converted from
// ch08-quadrilaterals-polygons-circles-solids-level-3.json (v4 text bank) by seed/tools/convertG7Json.js.
// Run with: node seed/mathSeedG7Ch8QuadrilateralsPolygonsCirclesSolidsL3.js
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const MathChapter = require('../model/MathChapter');
const MathQuestion = require('../model/MathQuestion');

const GRADE = "grade-7";
const GRADE_LABEL = "Grade 7";
const CHAPTER_SLUG = "ch-8-quadrilaterals-polygons-circles-solids";
const CHAPTER_NAME = "Quadrilaterals, Polygons, Circles and 3D Shapes";
const LEVEL = 3;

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
    "question": "Every square is a rhombus. True or false, and why?",
    "options": [
      {
        "text": "False, because a rhombus has no right angles",
        "correct": false,
        "feedback": "Chose False, because a rhombus has no right angles. Took 'no right angles' as a rule for every rhombus; a rhombus may lean, but the one that stands upright, with four right angles, is the square, so the statement is true.",
        "misconceptionId": "G7-LINESYM:w1-A"
      },
      {
        "text": "True, because every rhombus is a square",
        "correct": false,
        "feedback": "Chose True, because every rhombus is a square. Reached the right verdict from the statement read backwards; not every rhombus is a square, since a leaning one has no right angle.",
        "misconceptionId": "G7-QUADNAME:w1-B"
      },
      {
        "text": "True, because a square has four equal sides",
        "correct": true,
        "feedback": "Correct. A rhombus is a shape with four equal sides, and a square has four equal sides, so every square is a rhombus."
      },
      {
        "text": "False, because a square has only two equal sides",
        "correct": false,
        "feedback": "Chose False, because a square has only two equal sides. Counted the two pairs of equal opposite sides as only two equal sides; all four sides of a square are equal, so it is a rhombus.",
        "misconceptionId": "G7-QUADNAME:w1-D"
      }
    ],
    "retryHint": "Write down what makes a rhombus, then check whether a square has each of those properties.",
    "backward": "No Stage 7 source covers judging a statement about quadrilaterals and giving the reason; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-LINESYM:w1-A",
        "description": "Chose False, because a rhombus has no right angles",
        "rootCause": "Lines of Symmetry Miscounted (Folds That Match) — Took 'no right angles' as a rule for every rhombus; a rhombus may lean, but the one that stands upright, with four right angles, is the square, so the statement is true.",
        "remediation": "A line of symmetry is a fold that lays one half exactly on the other. Test every fold through the centre: a regular polygon with n sides has n lines; a rectangle has 2; a parallelogram has none."
      },
      {
        "misconceptionId": "G7-QUADNAME:w1-B",
        "description": "Chose True, because every rhombus is a square",
        "rootCause": "Quadrilateral Named From the Wrong Property (Parallel and Equal Sides) — Reached the right verdict from the statement read backwards; not every rhombus is a square, since a leaning one has no right angle.",
        "remediation": "Trapezium: exactly one pair of parallel sides. Parallelogram: two pairs. Rhombus: four equal sides. Rectangle: four right angles. Square: both. Kite: two pairs of equal sides next to each other."
      },
      {
        "misconceptionId": "G7-QUADNAME:w1-D",
        "description": "Chose False, because a square has only two equal sides",
        "rootCause": "Quadrilateral Named From the Wrong Property (Parallel and Equal Sides) — Counted the two pairs of equal opposite sides as only two equal sides; all four sides of a square are equal, so it is a rhombus.",
        "remediation": "Trapezium: exactly one pair of parallel sides. Parallelogram: two pairs. Rhombus: four equal sides. Rectangle: four right angles. Square: both. Kite: two pairs of equal sides next to each other."
      }
    ]
  },
  {
    "itemId": "w2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Regular polygons",
    "question": "A wheel has \\(8\\) equal spokes. What is the angle of rotation of the wheel?",
    "options": [
      {
        "text": "an angle of rotation of \\(90^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose an angle of rotation of \\(90^{\\circ}\\). Shared the full turn among \\(4\\) spokes \\((360 ÷ 4 = 90)\\), counting the spokes in pairs; there are \\(8\\) spokes, so \\(360 ÷ 8 = 45\\).",
        "misconceptionId": "G7-ROTATE:w2-A"
      },
      {
        "text": "an angle of rotation of \\(8^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose an angle of rotation of \\(8^{\\circ}\\). Gave the number of spokes itself as the angle; the spokes share the full turn, so each turn is \\(360 ÷ 8 = 45^{\\circ}\\).",
        "misconceptionId": "G7-ROTATE:w2-B"
      },
      {
        "text": "an angle of rotation of \\(135^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose an angle of rotation of \\(135^{\\circ}\\). Took away the turn from a half turn \\((180 − 45 = 135)\\) after finding \\(45\\); the angle of rotation is the turn itself, \\(360 ÷ 8 = 45^{\\circ}\\).",
        "misconceptionId": "G7-ROTATE:w2-C"
      },
      {
        "text": "an angle of rotation of \\(45^{\\circ}\\)",
        "correct": true,
        "feedback": "Correct. The \\(8\\) equal spokes share the full turn of \\(360^{\\circ}\\), so the angle of rotation is \\(360 ÷ 8 = 45^{\\circ}\\)."
      }
    ],
    "retryHint": "The \\(8\\) spokes share one full turn equally; find the size of one share.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-ROTATE:w2-A",
        "description": "Chose an angle of rotation of \\(90^{\\circ}\\)",
        "rootCause": "Rotation Turned the Wrong Way or About the Wrong Centre — Shared the full turn among \\(4\\) spokes \\((360 ÷ 4 = 90)\\), counting the spokes in pairs; there are \\(8\\) spokes, so \\(360 ÷ 8 = 45\\).",
        "remediation": "Clockwise follows a clock's hands. About the origin, a quarter turn clockwise sends (x, y) to (y, −x), anticlockwise to (−y, x), and a half turn to (−x, −y). About a vertex, turn the steps from that vertex."
      },
      {
        "misconceptionId": "G7-ROTATE:w2-B",
        "description": "Chose an angle of rotation of \\(8^{\\circ}\\)",
        "rootCause": "Rotation Turned the Wrong Way or About the Wrong Centre — Gave the number of spokes itself as the angle; the spokes share the full turn, so each turn is \\(360 ÷ 8 = 45^{\\circ}\\).",
        "remediation": "Clockwise follows a clock's hands. About the origin, a quarter turn clockwise sends (x, y) to (y, −x), anticlockwise to (−y, x), and a half turn to (−x, −y). About a vertex, turn the steps from that vertex."
      },
      {
        "misconceptionId": "G7-ROTATE:w2-C",
        "description": "Chose an angle of rotation of \\(135^{\\circ}\\)",
        "rootCause": "Rotation Turned the Wrong Way or About the Wrong Centre — Took away the turn from a half turn \\((180 − 45 = 135)\\) after finding \\(45\\); the angle of rotation is the turn itself, \\(360 ÷ 8 = 45^{\\circ}\\).",
        "remediation": "Clockwise follows a clock's hands. About the origin, a quarter turn clockwise sends (x, y) to (y, −x), anticlockwise to (−y, x), and a half turn to (−x, −y). About a vertex, turn the steps from that vertex."
      }
    ]
  },
  {
    "itemId": "w3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Angles in quadrilaterals",
    "question": "Quadrilateral PQRS has \\(\\angle QRS = 39^{\\circ}\\) and its other three angles are equal. Find ∠RSP.",
    "options": [
      {
        "text": "\\(107^{\\circ}\\)",
        "correct": true,
        "feedback": "Correct. The angles add to \\(360^{\\circ}\\), so the three equal angles share \\(360 − 39 = 321^{\\circ}\\), and each is \\(321 ÷ 3 = 107^{\\circ}\\)."
      },
      {
        "text": "\\(141^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(141^{\\circ}\\). Took the angles to add to \\(180^{\\circ}\\), so \\(180 − 39 = 141^{\\circ}\\). The four angles of a quadrilateral add to \\(360^{\\circ}\\), so \\((360 − 39) ÷ 3 = 107^{\\circ}\\).",
        "misconceptionId": "G7-QUADNAME:w3-B"
      },
      {
        "text": "\\(321^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(321^{\\circ}\\). Subtracted \\(39\\) from \\(360\\), \\(360 − 39 = 321^{\\circ}\\), and stopped. That is the total of three equal angles, so each is \\(321 ÷ 3 = 107^{\\circ}\\).",
        "misconceptionId": "G7-QUADANGLE:w3-C"
      },
      {
        "text": "\\(90^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(90^{\\circ}\\). Shared \\(360\\) equally among four angles, \\(360 ÷ 4 = 90^{\\circ}\\), and ignored the \\(39^{\\circ}\\). The other three share what is left: \\((360 − 39) ÷ 3 = 107^{\\circ}\\).",
        "misconceptionId": "G7-INCOMPLETE:w3-D"
      }
    ],
    "retryHint": "Work out what the three equal angles make together, then share that total equally.",
    "backward": "The angles of a quadrilateral add to \\(360^{\\circ}\\), from Stage 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-QUADNAME:w3-B",
        "description": "Chose \\(141^{\\circ}\\)",
        "rootCause": "Quadrilateral Named From the Wrong Property (Parallel and Equal Sides) — Took the angles to add to \\(180^{\\circ}\\), so \\(180 − 39 = 141^{\\circ}\\).",
        "remediation": "The four angles of a quadrilateral add to \\(360^{\\circ}\\), so \\((360 − 39) ÷ 3 = 107^{\\circ}\\)."
      },
      {
        "misconceptionId": "G7-QUADANGLE:w3-C",
        "description": "Chose \\(321^{\\circ}\\)",
        "rootCause": "Quadrilateral Angle Sum Misused (Equal Angles and 360) — Subtracted \\(39\\) from \\(360\\), \\(360 − 39 = 321^{\\circ}\\), and stopped.",
        "remediation": "That is the total of three equal angles, so each is \\(321 ÷ 3 = 107^{\\circ}\\)."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:w3-D",
        "description": "Chose \\(90^{\\circ}\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Shared \\(360\\) equally among four angles, \\(360 ÷ 4 = 90^{\\circ}\\), and ignored the \\(39^{\\circ}\\).",
        "remediation": "The other three share what is left: \\((360 − 39) ÷ 3 = 107^{\\circ}\\)."
      }
    ]
  },
  {
    "itemId": "w4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Circles: circumference and pi",
    "question": "\\({\\pi} = 3.14\\). A round tray has \\(d = 8\\) cm. Find its circumference.",
    "options": [
      {
        "text": "\\(12.56\\) cm",
        "correct": false,
        "feedback": "Chose \\(12.56\\) cm. Halved the diameter to \\(4\\) cm and wrote \\({\\pi}\\) \\(r\\), \\(3.14 × 4 = 12.56\\), but the circumference with the diameter is \\(C = {\\pi} d = 3.14 × 8 = 25.12\\) cm.",
        "misconceptionId": "G7-CIRCLE:w4-A"
      },
      {
        "text": "\\(25.12\\) cm",
        "correct": true,
        "feedback": "Correct. \\(C = {\\pi} d = 3.14 × 8 = 25.12\\) cm."
      },
      {
        "text": "\\(50.24\\) cm",
        "correct": false,
        "feedback": "Chose \\(50.24\\) cm. Doubled the formula to \\(2\\) \\({\\pi}\\) \\(d\\), \\(2 × 3.14 × 8 = 50.24\\), but \\(2\\) \\({\\pi}\\) is for the radius; with the diameter it is \\(C = {\\pi} d = 25.12\\) cm.",
        "misconceptionId": "G7-CIRCLE:w4-C"
      },
      {
        "text": "\\(24\\) cm",
        "correct": false,
        "feedback": "Chose \\(24\\) cm. Took \\({\\pi}\\) as \\(3\\) and ignored the stated value, \\(3 × 8 = 24\\), but \\({\\pi} = 3.14\\) here: \\(3.14 × 8 = 25.12\\) cm.",
        "misconceptionId": "G7-INCOMPLETE:w4-D"
      }
    ],
    "retryHint": "Multiply the diameter by the stated value of pi; do not use \\(3\\) instead.",
    "backward": "No Stage 7 source covers the circumference from the diameter with \\({\\pi}\\); new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-CIRCLE:w4-A",
        "description": "Chose \\(12.56\\) cm",
        "rootCause": "Circle Parts Confused (Radius, Diameter, Chord) — Halved the diameter to \\(4\\) cm and wrote \\({\\pi}\\) \\(r\\), \\(3.14 × 4 = 12.56\\), but the circumference with the diameter is \\(C = {\\pi} d = 3.14 × 8 = 25.12\\) cm.",
        "remediation": "A radius runs from the centre to the circle; a diameter goes right across through the centre and is twice the radius, the longest chord; a chord joins two points on the circle; a tangent touches it at one point."
      },
      {
        "misconceptionId": "G7-CIRCLE:w4-C",
        "description": "Chose \\(50.24\\) cm",
        "rootCause": "Circle Parts Confused (Radius, Diameter, Chord) — Doubled the formula to \\(2\\) \\({\\pi}\\) \\(d\\), \\(2 × 3.14 × 8 = 50.24\\), but \\(2\\) \\({\\pi}\\) is for the radius; with the diameter it is \\(C = {\\pi} d = 25.12\\) cm.",
        "remediation": "A radius runs from the centre to the circle; a diameter goes right across through the centre and is twice the radius, the longest chord; a chord joins two points on the circle; a tangent touches it at one point."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:w4-D",
        "description": "Chose \\(24\\) cm",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Took \\({\\pi}\\) as \\(3\\) and ignored the stated value, \\(3 × 8 = 24\\), but \\({\\pi} = 3.14\\) here: \\(3.14 × 8 = 25.12\\) cm.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "w5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Line and rotational symmetry",
    "question": "A wheel has \\(8\\) identical spokes, equally spaced. What is the angle between neighbouring spokes?",
    "options": [
      {
        "text": "a turn of \\(8^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose a turn of \\(8^{\\circ}\\). Gave the number of spokes as the angle; the \\(8\\) gaps share the full turn of \\(360^{\\circ}\\), so each gap is \\(360 ÷ 8 = 45^{\\circ}\\).",
        "misconceptionId": "G7-ROTATE:w5-A"
      },
      {
        "text": "a turn of \\(40^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose a turn of \\(40^{\\circ}\\). Divided \\(360\\) by \\(9\\) \\((360 ÷ 9 = 40)\\), counting one spoke twice; there are \\(8\\) gaps, so \\(360 ÷ 8 = 45\\).",
        "misconceptionId": "G7-COUNT:w5-B"
      },
      {
        "text": "a turn of \\(45^{\\circ}\\)",
        "correct": true,
        "feedback": "Correct. The \\(8\\) equal gaps fill one full turn of \\(360^{\\circ}\\), so each is \\(360 ÷ 8 = 45^{\\circ}\\)."
      },
      {
        "text": "a turn of \\(135^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose a turn of \\(135^{\\circ}\\). Found \\(45^{\\circ}\\) and then took what is left on a straight line \\((180 − 45 = 135)\\); the angle between neighbouring spokes is the \\(45^{\\circ}\\) itself.",
        "misconceptionId": "G7-ORDER:w5-D"
      }
    ],
    "retryHint": "The gaps between the spokes together make one full turn; share that turn equally between the gaps.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-ROTATE:w5-A",
        "description": "Chose a turn of \\(8^{\\circ}\\)",
        "rootCause": "Rotation Turned the Wrong Way or About the Wrong Centre — Gave the number of spokes as the angle; the \\(8\\) gaps share the full turn of \\(360^{\\circ}\\), so each gap is \\(360 ÷ 8 = 45^{\\circ}\\).",
        "remediation": "Clockwise follows a clock's hands. About the origin, a quarter turn clockwise sends (x, y) to (y, −x), anticlockwise to (−y, x), and a half turn to (−x, −y). About a vertex, turn the steps from that vertex."
      },
      {
        "misconceptionId": "G7-COUNT:w5-B",
        "description": "Chose a turn of \\(40^{\\circ}\\)",
        "rootCause": "Counting Off-By-One — Divided \\(360\\) by \\(9\\) \\((360 ÷ 9 = 40)\\), counting one spoke twice; there are \\(8\\) gaps, so \\(360 ÷ 8 = 45\\).",
        "remediation": "Count with a small case first and decide whether the end points are included."
      },
      {
        "misconceptionId": "G7-ORDER:w5-D",
        "description": "Chose a turn of \\(135^{\\circ}\\)",
        "rootCause": "Numbers Compared or Ordered Incorrectly — Found \\(45^{\\circ}\\) and then took what is left on a straight line \\((180 − 45 = 135)\\); the angle between neighbouring spokes is the \\(45^{\\circ}\\) itself.",
        "remediation": "Compare the number of digits first, then the digits place by place from the left."
      }
    ]
  },
  {
    "itemId": "w6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "3D shapes",
    "question": "A cuboid has \\(8\\) vertices and \\(6\\) faces. Use \\(V − E + F = 2\\) to find its edges.",
    "options": [
      {
        "text": "\\(14\\) edges",
        "correct": false,
        "feedback": "Chose \\(14\\) edges. Added \\(8 + 6 = 14\\) and left the \\(2\\) out; the blank is \\(2\\) less than that, since \\(8 − (\\square) + 6 = 2\\) gives \\((\\square) = 8 + 6 − 2 = 12\\).",
        "misconceptionId": "G7-SQUARE:w6-A"
      },
      {
        "text": "\\(4\\) edges",
        "correct": false,
        "feedback": "Chose \\(4\\) edges. Moved the \\(6\\) to the wrong side and worked \\(2 + 8 − 6 = 4\\); with \\(8 − (\\square) + 6 = 2\\) the edges are \\(8 + 6 − 2 = 12\\).",
        "misconceptionId": "G7-SOLIDPARTS:w6-B"
      },
      {
        "text": "\\(16\\) edges",
        "correct": false,
        "feedback": "Chose \\(16\\) edges. Added the \\(2\\) instead of taking it away, \\(8 + 6 + 2 = 16\\); the blank is \\(8 + 6 − 2 = 12\\).",
        "misconceptionId": "G7-OPSWAP:w6-C"
      },
      {
        "text": "\\(12\\) edges",
        "correct": true,
        "feedback": "Correct. \\(8 − (\\square) + 6 = 2\\), so \\((\\square) = 8 + 6 − 2 = 12\\)."
      }
    ],
    "retryHint": "Write \\(8 − (\\square) + 6 = 2\\) and ask what number must go in the blank.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-SQUARE:w6-A",
        "description": "Chose \\(14\\) edges",
        "rootCause": "Square Number Confused — Added \\(8 + 6 = 14\\) and left the \\(2\\) out; the blank is \\(2\\) less than that, since \\(8 − (\\square) + 6 = 2\\) gives \\((\\square) = 8 + 6 − 2 = 12\\).",
        "remediation": "A square number is a number times itself, like 6 × 6 = 36; the two factors must be equal."
      },
      {
        "misconceptionId": "G7-SOLIDPARTS:w6-B",
        "description": "Chose \\(4\\) edges",
        "rootCause": "Faces, Edges and Vertices Confused (3D Shapes) — Moved the \\(6\\) to the wrong side and worked \\(2 + 8 − 6 = 4\\); with \\(8 − (\\square) + 6 = 2\\) the edges are \\(8 + 6 − 2 = 12\\).",
        "remediation": "A face is a flat surface, an edge is where two faces meet, a vertex is a corner where edges meet. A cuboid has 6 faces, 12 edges, 8 vertices."
      },
      {
        "misconceptionId": "G7-OPSWAP:w6-C",
        "description": "Chose \\(16\\) edges",
        "rootCause": "Wrong Operation Substituted — Added the \\(2\\) instead of taking it away, \\(8 + 6 + 2 = 16\\); the blank is \\(8 + 6 − 2 = 12\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "w7",
    "order": 7,
    "cluster": "C3",
    "clusterName": "Line and rotational symmetry",
    "question": "Which shape has one line of symmetry and order of rotation \\(1\\)?",
    "options": [
      {
        "text": "an isosceles trapezium",
        "correct": true,
        "feedback": "Correct. An isosceles trapezium folds along the line through the midpoints of its parallel sides and fits onto itself only in its starting position: \\(1\\) line and order \\(1\\)."
      },
      {
        "text": "a parallelogram",
        "correct": false,
        "feedback": "Chose a parallelogram. Matched its order of \\(2\\) and ignored its lines; a parallelogram has no line of symmetry, so it fails.",
        "misconceptionId": "G7-ORDERROT:w7-B"
      },
      {
        "text": "a rhombus",
        "correct": false,
        "feedback": "Chose a rhombus. Counted one diagonal as the only mirror line; a rhombus has \\(2\\) lines and fits after a half turn, so it fails.",
        "misconceptionId": "G7-LINESYM:w7-C"
      },
      {
        "text": "a rectangle",
        "correct": false,
        "feedback": "Chose a rectangle. Counted the line through the midpoints of the long sides and stopped; a rectangle has \\(2\\) lines and also fits after a half turn, so it fails.",
        "misconceptionId": "G7-ROTATE:w7-D"
      }
    ],
    "retryHint": "For each shape count its mirror lines and then the positions it fits in as it turns once round.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-ORDERROT:w7-B",
        "description": "Chose a parallelogram",
        "rootCause": "Order of Rotational Symmetry Miscounted (Fits in a Full Turn) — Matched its order of \\(2\\) and ignored its lines; a parallelogram has no line of symmetry, so it fails.",
        "remediation": "The order counts how many times a shape fits onto itself in one full turn, including the full turn itself: order = 360° ÷ the smallest turn that fits. A shape that fits only after a full turn has order 1."
      },
      {
        "misconceptionId": "G7-LINESYM:w7-C",
        "description": "Chose a rhombus",
        "rootCause": "Lines of Symmetry Miscounted (Folds That Match) — Counted one diagonal as the only mirror line; a rhombus has \\(2\\) lines and fits after a half turn, so it fails.",
        "remediation": "A line of symmetry is a fold that lays one half exactly on the other. Test every fold through the centre: a regular polygon with n sides has n lines; a rectangle has 2; a parallelogram has none."
      },
      {
        "misconceptionId": "G7-ROTATE:w7-D",
        "description": "Chose a rectangle",
        "rootCause": "Rotation Turned the Wrong Way or About the Wrong Centre — Counted the line through the midpoints of the long sides and stopped; a rectangle has \\(2\\) lines and also fits after a half turn, so it fails.",
        "remediation": "Clockwise follows a clock's hands. About the origin, a quarter turn clockwise sends (x, y) to (y, −x), anticlockwise to (−y, x), and a half turn to (−x, −y). About a vertex, turn the steps from that vertex."
      }
    ]
  },
  {
    "itemId": "w8",
    "order": 8,
    "cluster": "C6",
    "clusterName": "3D shapes",
    "question": "A row of towers has \\(2\\), \\(3\\), \\(1\\) cubes. How many squares in the side view?",
    "options": [
      {
        "text": "\\(6\\) squares in the side view",
        "correct": false,
        "feedback": "Chose \\(6\\) squares in the side view. Added every tower, \\(2 + 3 + 1 = 6\\), as if the side view showed the towers side by side; that is the front view, and the side view looks along the row.",
        "misconceptionId": "G7-VIEWNET:w8-A"
      },
      {
        "text": "\\(3\\) squares in the side view",
        "correct": true,
        "feedback": "Correct. Looking along the row, the towers hide one another and only the tallest, \\(3\\) cubes, shows as a column of \\(3\\) squares."
      },
      {
        "text": "\\(1\\) square in the side view",
        "correct": false,
        "feedback": "Chose \\(1\\) square in the side view. Read only the last tower, \\(1\\) cube; looking along the row, the taller towers behind it still show above it.",
        "misconceptionId": "G7-STACK:w8-C"
      },
      {
        "text": "\\(9\\) squares in the side view",
        "correct": false,
        "feedback": "Chose \\(9\\) squares in the side view. Took every tower to be as tall as the tallest, \\(3\\) cubes, and multiplied by the \\(3\\) towers, \\(3 × 3 = 9\\); the side view shows one column only, \\(3\\) squares tall.",
        "misconceptionId": "G7-VIEWNET:w8-D"
      }
    ],
    "retryHint": "Picture standing at the end of the row and ask which towers you can see over the others.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-VIEWNET:w8-A",
        "description": "Chose \\(6\\) squares in the side view",
        "rootCause": "View or Net Misread (3D Shapes) — Added every tower, \\(2 + 3 + 1 = 6\\), as if the side view showed the towers side by side; that is the front view, and the side view looks along the row.",
        "remediation": "A top view looks straight down and shows only what faces up; a front view shows length and height. A cube's net has exactly 6 squares that fold onto 6 different faces."
      },
      {
        "misconceptionId": "G7-STACK:w8-C",
        "description": "Chose \\(1\\) square in the side view",
        "rootCause": "Stack Count From Views Misjudged (3D Solid Shapes) — Read only the last tower, \\(1\\) cube; looking along the row, the taller towers behind it still show above it.",
        "remediation": "Each tower shows in the top view once; its height comes from the front and side views. The fewest blocks fill only what the views force."
      },
      {
        "misconceptionId": "G7-VIEWNET:w8-D",
        "description": "Chose \\(9\\) squares in the side view",
        "rootCause": "View or Net Misread (3D Shapes) — Took every tower to be as tall as the tallest, \\(3\\) cubes, and multiplied by the \\(3\\) towers, \\(3 × 3 = 9\\); the side view shows one column only, \\(3\\) squares tall.",
        "remediation": "A top view looks straight down and shows only what faces up; a front view shows length and height. A cube's net has exactly 6 squares that fold onto 6 different faces."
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
    "question": "Which shapes must have bisecting diagonals and two equal neighbouring sides? Find every one.",
    "options": [
      {
        "text": "kite, rhombus and square",
        "correct": false,
        "feedback": "Chose kite, rhombus and square. Counted the kite for its equal neighbouring sides and did not test its diagonals; only one diagonal of a kite is cut in half, so a kite does not have bisecting diagonals.",
        "misconceptionId": "G7-QUADNAME:d1-A"
      },
      {
        "text": "rhombus and square",
        "correct": true,
        "feedback": "Correct. Bisecting diagonals belong to the parallelogram, rectangle, rhombus and square; two equal neighbouring sides belong to the kite, rhombus and square; only the rhombus and the square are in both lists."
      },
      {
        "text": "parallelogram, rectangle, rhombus and square",
        "correct": false,
        "feedback": "Chose parallelogram, rectangle, rhombus and square. Used the bisecting diagonals alone and did not test the neighbouring sides; a parallelogram or a rectangle can have neighbouring sides of two different lengths.",
        "misconceptionId": "G7-QUADNAME:d1-C"
      },
      {
        "text": "rhombus only",
        "correct": false,
        "feedback": "Chose rhombus only. Found the rhombus in both lists and left out the square; every square is a rhombus, so it keeps both properties as well.",
        "misconceptionId": "G7-QUADNAME:d1-D"
      }
    ],
    "backward": "No Stage 7 source covers the diagonals of a parallelogram and its special cases; new at Stage 8.",
    "forward": "Level 4 D13 uses the same idea to count the shapes that have a diagonal property.",
    "misconceptions": [
      {
        "misconceptionId": "G7-QUADNAME:d1-A",
        "description": "Chose kite, rhombus and square",
        "rootCause": "Quadrilateral Named From the Wrong Property (Parallel and Equal Sides) — Counted the kite for its equal neighbouring sides and did not test its diagonals; only one diagonal of a kite is cut in half, so a kite does not have bisecting diagonals.",
        "remediation": "Trapezium: exactly one pair of parallel sides. Parallelogram: two pairs. Rhombus: four equal sides. Rectangle: four right angles. Square: both. Kite: two pairs of equal sides next to each other."
      },
      {
        "misconceptionId": "G7-QUADNAME:d1-C",
        "description": "Chose parallelogram, rectangle, rhombus and square",
        "rootCause": "Quadrilateral Named From the Wrong Property (Parallel and Equal Sides) — Used the bisecting diagonals alone and did not test the neighbouring sides; a parallelogram or a rectangle can have neighbouring sides of two different lengths.",
        "remediation": "Trapezium: exactly one pair of parallel sides. Parallelogram: two pairs. Rhombus: four equal sides. Rectangle: four right angles. Square: both. Kite: two pairs of equal sides next to each other."
      },
      {
        "misconceptionId": "G7-QUADNAME:d1-D",
        "description": "Chose rhombus only",
        "rootCause": "Quadrilateral Named From the Wrong Property (Parallel and Equal Sides) — Found the rhombus in both lists and left out the square; every square is a rhombus, so it keeps both properties as well.",
        "remediation": "Trapezium: exactly one pair of parallel sides. Parallelogram: two pairs. Rhombus: four equal sides. Rectangle: four right angles. Square: both. Kite: two pairs of equal sides next to each other."
      }
    ]
  },
  {
    "itemId": "d2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Regular polygons",
    "question": "A regular polygon has \\(4\\) more mirror lines than a rectangle. Its angle of rotation?",
    "options": [
      {
        "text": "an angle of rotation of \\(60^{\\circ}\\)",
        "correct": true,
        "feedback": "Correct. A rectangle has \\(2\\) mirror lines, so the polygon has \\(2 + 4 = 6\\); the sides equal the mirror lines, so the order is \\(6\\) and the angle of rotation is \\(360 ÷ 6 = 60^{\\circ}\\)."
      },
      {
        "text": "an angle of rotation of \\(45^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose an angle of rotation of \\(45^{\\circ}\\). Counted the \\(2\\) diagonals of the rectangle as mirror lines too \\((2 + 2 = 4)\\), so \\(4 + 4 = 8\\) mirror lines and \\(360 ÷ 8 = 45\\); the diagonals are not mirror lines, so the polygon has \\(6\\) and \\(360 ÷ 6 = 60\\).",
        "misconceptionId": "G7-LINESYM:d2-B"
      },
      {
        "text": "an angle of rotation of \\(90^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose an angle of rotation of \\(90^{\\circ}\\). Used the \\(4\\) extra mirror lines alone and forgot the rectangle's \\(2\\) \\((360 ÷ 4 = 90)\\); the polygon has \\(2 + 4 = 6\\) mirror lines, so \\(360 ÷ 6 = 60\\).",
        "misconceptionId": "G7-LINESYM:d2-C"
      },
      {
        "text": "an angle of rotation of \\(30^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose an angle of rotation of \\(30^{\\circ}\\). Shared a half turn among the \\(6\\) sides \\((180 ÷ 6 = 30)\\) instead of the full turn; the angle of rotation is \\(360 ÷ 6 = 60^{\\circ}\\).",
        "misconceptionId": "G7-ROTATE:d2-D"
      }
    ],
    "backward": "No Stage 7 source covers the angle of rotation of a regular polygon found from its mirror lines; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-LINESYM:d2-B",
        "description": "Chose an angle of rotation of \\(45^{\\circ}\\)",
        "rootCause": "Lines of Symmetry Miscounted (Folds That Match) — Counted the \\(2\\) diagonals of the rectangle as mirror lines too \\((2 + 2 = 4)\\), so \\(4 + 4 = 8\\) mirror lines and \\(360 ÷ 8 = 45\\); the diagonals are not mirror lines, so the polygon has \\(6\\) and \\(360 ÷ 6 = 60\\).",
        "remediation": "A line of symmetry is a fold that lays one half exactly on the other. Test every fold through the centre: a regular polygon with n sides has n lines; a rectangle has 2; a parallelogram has none."
      },
      {
        "misconceptionId": "G7-LINESYM:d2-C",
        "description": "Chose an angle of rotation of \\(90^{\\circ}\\)",
        "rootCause": "Lines of Symmetry Miscounted (Folds That Match) — Used the \\(4\\) extra mirror lines alone and forgot the rectangle's \\(2\\) \\((360 ÷ 4 = 90)\\); the polygon has \\(2 + 4 = 6\\) mirror lines, so \\(360 ÷ 6 = 60\\).",
        "remediation": "A line of symmetry is a fold that lays one half exactly on the other. Test every fold through the centre: a regular polygon with n sides has n lines; a rectangle has 2; a parallelogram has none."
      },
      {
        "misconceptionId": "G7-ROTATE:d2-D",
        "description": "Chose an angle of rotation of \\(30^{\\circ}\\)",
        "rootCause": "Rotation Turned the Wrong Way or About the Wrong Centre — Shared a half turn among the \\(6\\) sides \\((180 ÷ 6 = 30)\\) instead of the full turn; the angle of rotation is \\(360 ÷ 6 = 60^{\\circ}\\).",
        "remediation": "Clockwise follows a clock's hands. About the origin, a quarter turn clockwise sends (x, y) to (y, −x), anticlockwise to (−y, x), and a half turn to (−x, −y). About a vertex, turn the steps from that vertex."
      }
    ]
  },
  {
    "itemId": "d3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Angles in quadrilaterals",
    "question": "Quadrilateral ABCD, diagonal AC: ∠CAB is \\(2x^{\\circ}\\), ∠CAD is \\((x + 12)\\)°, \\(\\angle ABC = 55^{\\circ}\\), \\(\\angle BCD = 85^{\\circ}\\), \\(\\angle ADC = 118^{\\circ}\\). Find ∠BCA.",
    "options": [
      {
        "text": "\\(83^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(83^{\\circ}\\). Used ∠CAD, which is \\(30 + 12 = 42^{\\circ}\\), in triangle ABC in place of ∠CAB, \\(180 − 42 − 55 = 83^{\\circ}\\). ∠CAB is \\(2x\\), which is \\(60^{\\circ}\\), so \\(\\angle BCA = 180 − 60 − 55 = 65^{\\circ}\\).",
        "misconceptionId": "G7-QUADANGLE:d3-A"
      },
      {
        "text": "\\(57^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(57^{\\circ}\\). Dropped the \\(12\\) from the equation, so \\(3x = 102\\) and \\(x = 34\\), giving \\(\\angle CAB = 68^{\\circ}\\) and \\(180 − 68 − 55 = 57^{\\circ}\\). Keeping the \\(12\\), \\(3x + 12 = 102\\), \\(x = 30\\) and \\(\\angle BCA = 65^{\\circ}\\).",
        "misconceptionId": "G7-CONSTDROP:d3-B"
      },
      {
        "text": "\\(20^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(20^{\\circ}\\). Found \\(\\angle ACD = 180 − 42 − 118 = 20^{\\circ}\\) in triangle ACD and stopped. ∠BCA is the other part of ∠BCD: \\(85 − 20 = 65^{\\circ}\\).",
        "misconceptionId": "G7-QUADANGLE:d3-C"
      },
      {
        "text": "\\(65^{\\circ}\\)",
        "correct": true,
        "feedback": "Correct. The angles of ABCD add to \\(360^{\\circ}\\), so \\(\\angle DAB = 360 − 55 − 85 − 118 = 102^{\\circ}\\); then \\(2x + (x + 12) = 102\\) gives \\(3x = 90\\) and \\(x = 30\\), so \\(\\angle CAB = 60^{\\circ}\\) and \\(\\angle BCA = 180 − 60 − 55 = 65^{\\circ}\\)."
      }
    ],
    "backward": "No Stage 7 source covers a chase through a diagonal that joins an equation in \\(x\\) to the angle sums of a quadrilateral and a triangle; new at Stage 8.",
    "forward": "Level 4 D15 finds a fourth angle when three angles are given by comparison.",
    "misconceptions": [
      {
        "misconceptionId": "G7-QUADANGLE:d3-A",
        "description": "Chose \\(83^{\\circ}\\)",
        "rootCause": "Quadrilateral Angle Sum Misused (Equal Angles and 360) — Used ∠CAD, which is \\(30 + 12 = 42^{\\circ}\\), in triangle ABC in place of ∠CAB, \\(180 − 42 − 55 = 83^{\\circ}\\). ∠CAB is \\(2x\\), which is \\(60^{\\circ}\\), so \\(\\angle BCA = 180 − 60 − 55 = 65^{\\circ}\\).",
        "remediation": "The angles of a quadrilateral add to 360°. Use the equal angles a shape has (kite, rhombus, parallelogram), then take the known angles from 360°."
      },
      {
        "misconceptionId": "G7-CONSTDROP:d3-B",
        "description": "Chose \\(57^{\\circ}\\)",
        "rootCause": "Terms Ignored When Collecting (Constants Dropped) — Dropped the \\(12\\) from the equation, so \\(3x = 102\\) and \\(x = 34\\), giving \\(\\angle CAB = 68^{\\circ}\\) and \\(180 − 68 − 55 = 57^{\\circ}\\).",
        "remediation": "Keeping the \\(12\\), \\(3x + 12 = 102\\), \\(x = 30\\) and \\(\\angle BCA = 65^{\\circ}\\)."
      },
      {
        "misconceptionId": "G7-QUADANGLE:d3-C",
        "description": "Chose \\(20^{\\circ}\\)",
        "rootCause": "Quadrilateral Angle Sum Misused (Equal Angles and 360) — Found \\(\\angle ACD = 180 − 42 − 118 = 20^{\\circ}\\) in triangle ACD and stopped. ∠BCA is the other part of ∠BCD: \\(85 − 20 = 65^{\\circ}\\).",
        "remediation": "The angles of a quadrilateral add to 360°. Use the equal angles a shape has (kite, rhombus, parallelogram), then take the known angles from 360°."
      }
    ]
  },
  {
    "itemId": "d4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Circles: circumference and pi",
    "question": "\\({\\pi} = \\frac{22}{7}\\). A cart wheel rolls \\(396\\) cm in \\(3\\) turns. Find the radius of the wheel.",
    "options": [
      {
        "text": "\\(r = 42\\) cm",
        "correct": false,
        "feedback": "Chose \\(r = 42\\) cm. Found the diameter, \\(132 ÷ 22 × 7 = 42\\), and stopped; the radius is half of that: \\(42 ÷ 2 = 21\\) cm.",
        "misconceptionId": "G7-CIRCLE:d4-A"
      },
      {
        "text": "\\(r = 63\\) cm",
        "correct": false,
        "feedback": "Chose \\(r = 63\\) cm. Used \\(396\\) cm as one turn, \\(396 ÷ 22 × 7 = 126\\) for the diameter and \\(126 ÷ 2 = 63\\); one turn is \\(396 ÷ 3 = 132\\) cm, so \\(r = 21\\) cm.",
        "misconceptionId": "G7-ROTATE:d4-B"
      },
      {
        "text": "\\(r = 21\\) cm",
        "correct": true,
        "feedback": "Correct. One turn is \\(396 ÷ 3 = 132\\) cm, so \\(d = 132 ÷ 22 × 7 = 42\\) cm and \\(r = 42 ÷ 2 = 21\\) cm."
      },
      {
        "text": "\\(r = 22\\) cm",
        "correct": false,
        "feedback": "Chose \\(r = 22\\) cm. Took \\({\\pi}\\) as \\(3\\) and ignored the stated value, \\(132 ÷ 3 = 44\\) for the diameter and \\(44 ÷ 2 = 22\\); with \\({\\pi} = \\frac{22}{7}\\) the diameter is \\(132 ÷ 22 × 7 = 42\\), so \\(r = 21\\) cm.",
        "misconceptionId": "G7-CIRCLE:d4-D"
      }
    ],
    "backward": "No Stage 7 source covers a radius from the distance a wheel rolls in turns; new at Stage 8.",
    "forward": "Level 4 D20 works back from a circumference to a diameter again.",
    "misconceptions": [
      {
        "misconceptionId": "G7-CIRCLE:d4-A",
        "description": "Chose \\(r = 42\\) cm",
        "rootCause": "Circle Parts Confused (Radius, Diameter, Chord) — Found the diameter, \\(132 ÷ 22 × 7 = 42\\), and stopped; the radius is half of that: \\(42 ÷ 2 = 21\\) cm.",
        "remediation": "A radius runs from the centre to the circle; a diameter goes right across through the centre and is twice the radius, the longest chord; a chord joins two points on the circle; a tangent touches it at one point."
      },
      {
        "misconceptionId": "G7-ROTATE:d4-B",
        "description": "Chose \\(r = 63\\) cm",
        "rootCause": "Rotation Turned the Wrong Way or About the Wrong Centre — Used \\(396\\) cm as one turn, \\(396 ÷ 22 × 7 = 126\\) for the diameter and \\(126 ÷ 2 = 63\\); one turn is \\(396 ÷ 3 = 132\\) cm, so \\(r = 21\\) cm.",
        "remediation": "Clockwise follows a clock's hands. About the origin, a quarter turn clockwise sends (x, y) to (y, −x), anticlockwise to (−y, x), and a half turn to (−x, −y). About a vertex, turn the steps from that vertex."
      },
      {
        "misconceptionId": "G7-CIRCLE:d4-D",
        "description": "Chose \\(r = 22\\) cm",
        "rootCause": "Circle Parts Confused (Radius, Diameter, Chord) — Took \\({\\pi}\\) as \\(3\\) and ignored the stated value, \\(132 ÷ 3 = 44\\) for the diameter and \\(44 ÷ 2 = 22\\); with \\({\\pi} = \\frac{22}{7}\\) the diameter is \\(132 ÷ 22 × 7 = 42\\), so \\(r = 21\\) cm.",
        "remediation": "A radius runs from the centre to the circle; a diameter goes right across through the centre and is twice the radius, the longest chord; a chord joins two points on the circle; a tangent touches it at one point."
      }
    ]
  },
  {
    "itemId": "d5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Line and rotational symmetry",
    "question": "A regular \\(12\\)-sided polygon is turned \\(95^{\\circ}\\). What extra turn first makes it fit?",
    "options": [
      {
        "text": "a turn of \\(30^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose a turn of \\(30^{\\circ}\\). Gave the angle of rotation \\((360 ÷ 12 = 30)\\) as the extra turn; the polygon fits at \\(30^{\\circ}\\), \\(60^{\\circ}\\), \\(90^{\\circ}\\), \\(120^{\\circ}\\), so the next fit after \\(95^{\\circ}\\) is \\(120^{\\circ}\\) and the extra turn is \\(120 − 95 = 25\\).",
        "misconceptionId": "G7-ROTATE:d5-A"
      },
      {
        "text": "a turn of \\(5^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose a turn of \\(5^{\\circ}\\). Measured how far \\(95^{\\circ}\\) is past the last fit \\((95 − 90 = 5)\\) instead of how far it is to the next fit; the next fit is \\(120^{\\circ}\\), so the extra turn is \\(120 − 95 = 25\\).",
        "misconceptionId": "G7-ROTATE:d5-B"
      },
      {
        "text": "a turn of \\(25^{\\circ}\\)",
        "correct": true,
        "feedback": "Correct. The \\(12\\) sides give order \\(12\\), so the angle of rotation is \\(360 ÷ 12 = 30^{\\circ}\\); it fits at \\(30^{\\circ}\\), \\(60^{\\circ}\\), \\(90^{\\circ}\\), \\(120^{\\circ}\\), and the next fit after \\(95^{\\circ}\\) is \\(120^{\\circ}\\), an extra turn of \\(120 − 95 = 25^{\\circ}\\)."
      },
      {
        "text": "a turn of \\(10^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose a turn of \\(10^{\\circ}\\). Used \\(180 ÷ 12 = 15\\) as the angle of rotation, so the fits looked like \\(15^{\\circ}\\), \\(30^{\\circ}\\), up to \\(105^{\\circ}\\), and \\(105 − 95 = 10\\); the angle shares the full turn of \\(360^{\\circ}\\), so it is \\(360 ÷ 12 = 30\\), the next fit is \\(120^{\\circ}\\) and the extra turn is \\(120 − 95 = 25\\).",
        "misconceptionId": "G7-ROTATE:d5-D"
      }
    ],
    "backward": "No Stage 7 source covers the turns that fit a regular polygon from its angle of rotation; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-ROTATE:d5-A",
        "description": "Chose a turn of \\(30^{\\circ}\\)",
        "rootCause": "Rotation Turned the Wrong Way or About the Wrong Centre — Gave the angle of rotation \\((360 ÷ 12 = 30)\\) as the extra turn; the polygon fits at \\(30^{\\circ}\\), \\(60^{\\circ}\\), \\(90^{\\circ}\\), \\(120^{\\circ}\\), so the next fit after \\(95^{\\circ}\\) is \\(120^{\\circ}\\) and the extra turn is \\(120 − 95 = 25\\).",
        "remediation": "Clockwise follows a clock's hands. About the origin, a quarter turn clockwise sends (x, y) to (y, −x), anticlockwise to (−y, x), and a half turn to (−x, −y). About a vertex, turn the steps from that vertex."
      },
      {
        "misconceptionId": "G7-ROTATE:d5-B",
        "description": "Chose a turn of \\(5^{\\circ}\\)",
        "rootCause": "Rotation Turned the Wrong Way or About the Wrong Centre — Measured how far \\(95^{\\circ}\\) is past the last fit \\((95 − 90 = 5)\\) instead of how far it is to the next fit; the next fit is \\(120^{\\circ}\\), so the extra turn is \\(120 − 95 = 25\\).",
        "remediation": "Clockwise follows a clock's hands. About the origin, a quarter turn clockwise sends (x, y) to (y, −x), anticlockwise to (−y, x), and a half turn to (−x, −y). About a vertex, turn the steps from that vertex."
      },
      {
        "misconceptionId": "G7-ROTATE:d5-D",
        "description": "Chose a turn of \\(10^{\\circ}\\)",
        "rootCause": "Rotation Turned the Wrong Way or About the Wrong Centre — Used \\(180 ÷ 12 = 15\\) as the angle of rotation, so the fits looked like \\(15^{\\circ}\\), \\(30^{\\circ}\\), up to \\(105^{\\circ}\\), and \\(105 − 95 = 10\\); the angle shares the full turn of \\(360^{\\circ}\\), so it is \\(360 ÷ 12 = 30\\), the next fit is \\(120^{\\circ}\\) and the extra turn is \\(120 − 95 = 25\\).",
        "remediation": "Clockwise follows a clock's hands. About the origin, a quarter turn clockwise sends (x, y) to (y, −x), anticlockwise to (−y, x), and a half turn to (−x, −y). About a vertex, turn the steps from that vertex."
      }
    ]
  },
  {
    "itemId": "d6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "3D shapes",
    "question": "A prism has \\(8\\) faces. Using \\(V − E + F = 2\\), how many edges has it?",
    "options": [
      {
        "text": "\\(18\\) edges",
        "correct": true,
        "feedback": "Correct. Two of the \\(8\\) faces are the ends, so \\(6\\) are rectangles and each end has \\(6\\) sides; the vertices are \\(6 + 6 = 12\\), and \\(12 − (\\square) + 8 = 2\\) gives \\((\\square) = 12 + 8 − 2 = 18\\)."
      },
      {
        "text": "\\(12\\) edges",
        "correct": false,
        "feedback": "Chose \\(12\\) edges. Counted the vertices of one end only, \\(6\\), and worked \\(6 + 8 − 2 = 12\\); a prism has \\(6 + 6 = 12\\) vertices, not \\(6\\).",
        "misconceptionId": "G7-POLYNAME:d6-B"
      },
      {
        "text": "\\(22\\) edges",
        "correct": false,
        "feedback": "Chose \\(22\\) edges. Took all \\(8\\) faces as rectangles and forgot the two ends, so each end has \\(8\\) sides and the vertices are \\(8 + 8 = 16\\); then \\(16 + 8 − 2 = 22\\).",
        "misconceptionId": "G7-POLYNAME:d6-C"
      },
      {
        "text": "\\(20\\) edges",
        "correct": false,
        "feedback": "Chose \\(20\\) edges. Left the \\(2\\) out of the relation, \\(12 + 8 = 20\\); the blank is \\(2\\) less, since \\(12 − (\\square) + 8 = 2\\) gives \\((\\square) = 12 + 8 − 2 = 18\\).",
        "misconceptionId": "G7-SQUARE:d6-D"
      }
    ],
    "backward": "No Stage 7 source covers using \\(V\\) − E + F = \\(2\\) with the faces and vertices of a prism; new at Stage 8.",
    "forward": "Level 4 D18 gives the edges as a comparison with the faces.",
    "misconceptions": [
      {
        "misconceptionId": "G7-POLYNAME:d6-B",
        "description": "Chose \\(12\\) edges",
        "rootCause": "Polygon Named by the Wrong Number of Sides — Counted the vertices of one end only, \\(6\\), and worked \\(6 + 8 − 2 = 12\\); a prism has \\(6 + 6 = 12\\) vertices, not \\(6\\).",
        "remediation": "Tri 3, quad 4, penta 5, hexa 6, hepta 7, octa 8, nona 9, deca 10. A polygon is closed and every side is straight; regular means equal sides AND equal angles."
      },
      {
        "misconceptionId": "G7-POLYNAME:d6-C",
        "description": "Chose \\(22\\) edges",
        "rootCause": "Polygon Named by the Wrong Number of Sides — Took all \\(8\\) faces as rectangles and forgot the two ends, so each end has \\(8\\) sides and the vertices are \\(8 + 8 = 16\\); then \\(16 + 8 − 2 = 22\\).",
        "remediation": "Tri 3, quad 4, penta 5, hexa 6, hepta 7, octa 8, nona 9, deca 10. A polygon is closed and every side is straight; regular means equal sides AND equal angles."
      },
      {
        "misconceptionId": "G7-SQUARE:d6-D",
        "description": "Chose \\(20\\) edges",
        "rootCause": "Square Number Confused — Left the \\(2\\) out of the relation, \\(12 + 8 = 20\\); the blank is \\(2\\) less, since \\(12 − (\\square) + 8 = 2\\) gives \\((\\square) = 12 + 8 − 2 = 18\\).",
        "remediation": "A square number is a number times itself, like 6 × 6 = 36; the two factors must be equal."
      }
    ]
  },
  {
    "itemId": "d7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Quadrilaterals: types and properties",
    "question": "Claim: a square has equal, perpendicular diagonals. First wrong step? Step 1: A square is a rectangle, so its diagonals are equal. Step 2: A square is a rhombus, so its diagonals cross at right angles. Step 3: So the diagonals of a square are equal and cross at right angles.",
    "options": [
      {
        "text": "Step 1: A square is a rectangle, so its diagonals are equal",
        "correct": false,
        "feedback": "Chose Step 1: A square is a rectangle, so its diagonals are equal. Took a rectangle to need unequal sides, so a square seemed to be left out; a square has four right angles, which is all a rectangle needs, so its diagonals are equal and Step 1 is right.",
        "misconceptionId": "G7-STEP:d7-A"
      },
      {
        "text": "No step is wrong: a square is both a rectangle and a rhombus",
        "correct": true,
        "feedback": "Correct. Step 1 holds because a square has four right angles, so it is a rectangle with equal diagonals; Step 2 holds because a square has four equal sides, so it is a rhombus with perpendicular diagonals; Step 3 joins them."
      },
      {
        "text": "Step 3: So the diagonals of a square are equal and cross at right angles",
        "correct": false,
        "feedback": "Chose Step 3: So the diagonals of a square are equal and cross at right angles. Took equal diagonals and perpendicular diagonals to exclude each other in one shape; a square is both a rectangle and a rhombus, so it keeps both properties and Step 3 only joins Steps \\(1\\) and \\(2\\).",
        "misconceptionId": "G7-STEP:d7-C"
      },
      {
        "text": "Step 2: A square is a rhombus, so its diagonals cross at right angles",
        "correct": false,
        "feedback": "Chose Step 2: A square is a rhombus, so its diagonals cross at right angles. Thought perpendicular diagonals need a leaning shape, which a square is not; a square has four equal sides, so it is a rhombus, and Step 2 is right.",
        "misconceptionId": "G7-STEP:d7-D"
      }
    ],
    "backward": "No Stage 7 source covers spotting the first wrong step in an argument about quadrilaterals; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-STEP:d7-A",
        "description": "Chose Step 1: A square is a rectangle, so its diagonals are equal",
        "rootCause": "Error Location Misidentified — Took a rectangle to need unequal sides, so a square seemed to be left out; a square has four right angles, which is all a rectangle needs, so its diagonals are equal and Step 1 is right.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G7-STEP:d7-C",
        "description": "Chose Step 3: So the diagonals of a square are equal and cross at right angles",
        "rootCause": "Error Location Misidentified — Took equal diagonals and perpendicular diagonals to exclude each other in one shape; a square is both a rectangle and a rhombus, so it keeps both properties and Step 3 only joins Steps \\(1\\) and \\(2\\).",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G7-STEP:d7-D",
        "description": "Chose Step 2: A square is a rhombus, so its diagonals cross at right angles",
        "rootCause": "Error Location Misidentified — Thought perpendicular diagonals need a leaning shape, which a square is not; a square has four equal sides, so it is a rhombus, and Step 2 is right.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      }
    ]
  },
  {
    "itemId": "d8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Regular polygons",
    "question": "Rhombus ABCD: ∠ABC is \\((2x + 10)\\)° and ∠BCD is \\((3x − 20)\\)°. Is it regular, and why?",
    "options": [
      {
        "text": "Yes: all four sides are equal",
        "correct": false,
        "feedback": "Chose Yes: all four sides are equal. Took equal sides as enough for a regular polygon; the angles must be equal as well, and here they are \\(86^{\\circ}\\) and \\(94^{\\circ}\\).",
        "misconceptionId": "G7-POLYNAME:d8-A"
      },
      {
        "text": "Yes: both angles are \\(70^{\\circ}\\) when \\(x = 30\\)",
        "correct": false,
        "feedback": "Chose Yes: both angles are \\(70^{\\circ}\\) when \\(x = 30\\). Set the two expressions equal (\\(2x + 10 = 3x − 20\\), so \\(x = 30\\)) as if the angles must match; adjacent angles of a rhombus add to \\(180^{\\circ}\\), and \\(70^{\\circ} + 70^{\\circ} = 140^{\\circ}\\).",
        "misconceptionId": "G7-QUADNAME:d8-B"
      },
      {
        "text": "No: \\(\\angle ABC = 82^{\\circ}\\) but \\(\\angle BCD = 88^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose No: \\(\\angle ABC = 82^{\\circ}\\) but \\(\\angle BCD = 88^{\\circ}\\). Dropped the constants, \\(2x + 3x = 180\\) and \\(x = 36\\), then put \\(x = 36\\) into both expressions; with the constants \\(5x − 10 = 180\\) gives \\(x = 38\\), so the angles are \\(86^{\\circ}\\) and \\(94^{\\circ}\\).",
        "misconceptionId": "G7-CONSTDROP:d8-C"
      },
      {
        "text": "No: \\(\\angle ABC = 86^{\\circ}\\) but \\(\\angle BCD = 94^{\\circ}\\)",
        "correct": true,
        "feedback": "Correct. Adjacent angles of a rhombus add to \\(180^{\\circ}\\), so \\(2x + 10 + 3x − 20 = 180\\), \\(5x = 190\\) and \\(x = 38\\); \\(\\angle ABC = 86^{\\circ}\\) and \\(\\angle BCD = 94^{\\circ}\\) differ, so the sides are equal but the angles are not."
      }
    ],
    "backward": "No Stage 7 source covers the test for a regular polygon with an equation in \\(x\\); new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-POLYNAME:d8-A",
        "description": "Chose Yes: all four sides are equal",
        "rootCause": "Polygon Named by the Wrong Number of Sides — Took equal sides as enough for a regular polygon; the angles must be equal as well, and here they are \\(86^{\\circ}\\) and \\(94^{\\circ}\\).",
        "remediation": "Tri 3, quad 4, penta 5, hexa 6, hepta 7, octa 8, nona 9, deca 10. A polygon is closed and every side is straight; regular means equal sides AND equal angles."
      },
      {
        "misconceptionId": "G7-QUADNAME:d8-B",
        "description": "Chose Yes: both angles are \\(70^{\\circ}\\) when \\(x = 30\\)",
        "rootCause": "Quadrilateral Named From the Wrong Property (Parallel and Equal Sides) — Set the two expressions equal (\\(2x + 10 = 3x − 20\\), so \\(x = 30\\)) as if the angles must match; adjacent angles of a rhombus add to \\(180^{\\circ}\\), and \\(70^{\\circ} + 70^{\\circ} = 140^{\\circ}\\).",
        "remediation": "Trapezium: exactly one pair of parallel sides. Parallelogram: two pairs. Rhombus: four equal sides. Rectangle: four right angles. Square: both. Kite: two pairs of equal sides next to each other."
      },
      {
        "misconceptionId": "G7-CONSTDROP:d8-C",
        "description": "Chose No: \\(\\angle ABC = 82^{\\circ}\\) but \\(\\angle BCD = 88^{\\circ}\\)",
        "rootCause": "Terms Ignored When Collecting (Constants Dropped) — Dropped the constants, \\(2x + 3x = 180\\) and \\(x = 36\\), then put \\(x = 36\\) into both expressions; with the constants \\(5x − 10 = 180\\) gives \\(x = 38\\), so the angles are \\(86^{\\circ}\\) and \\(94^{\\circ}\\).",
        "remediation": "Collect the x terms and the number terms separately; then undo each operation, dividing at the end."
      }
    ]
  },
  {
    "itemId": "d9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Angles in quadrilaterals",
    "question": "Kite ABCD: \\(AB = AD\\), \\(CB = CD\\), \\(\\angle DAB = 66^{\\circ}\\), ∠ABC is \\((4x − 14)\\)°, ∠ADC is \\((3x + 20)\\)°. Find ∠BCD.",
    "options": [
      {
        "text": "\\(172^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(172^{\\circ}\\). Took away only one of the equal angles, \\(360 − 66 − 122 = 172^{\\circ}\\). \\(\\angle ADC = 122^{\\circ}\\) as well, so \\(\\angle BCD = 360 − 66 − 122 − 122 = 50^{\\circ}\\).",
        "misconceptionId": "G7-COMPOUND:d9-A"
      },
      {
        "text": "\\(122^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(122^{\\circ}\\). Found \\(x = 34\\) and \\(\\angle ABC = 4 × 34 − 14 = 122^{\\circ}\\), and gave it. The question asks for \\(\\angle BCD = 360 − 66 − 122 − 122 = 50^{\\circ}\\).",
        "misconceptionId": "G7-WRONGQ:d9-B"
      },
      {
        "text": "\\(58^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(58^{\\circ}\\). Split the remaining \\(116^{\\circ}\\) equally between A and C, \\(116 ÷ 2 = 58^{\\circ}\\), ignoring the given \\(66^{\\circ}\\). ∠BCD is what is left after ∠DAB too: \\(116 − 66 = 50^{\\circ}\\).",
        "misconceptionId": "G7-INCOMPLETE:d9-C"
      },
      {
        "text": "\\(50^{\\circ}\\)",
        "correct": true,
        "feedback": "Correct. The angles at B and D are equal: \\(4x − 14 = 3x + 20\\), so \\(x = 34\\) and each is \\(122^{\\circ}\\); then \\(\\angle BCD = 360 − 66 − 122 − 122 = 50^{\\circ}\\)."
      }
    ],
    "backward": "No Stage 7 source covers a kite whose equal angles are given in \\(x\\); new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-COMPOUND:d9-A",
        "description": "Chose \\(172^{\\circ}\\)",
        "rootCause": "Compound Shape Part Added or Taken Away Wrongly (Area) — Took away only one of the equal angles, \\(360 − 66 − 122 = 172^{\\circ}\\).",
        "remediation": "\\(\\angle ADC = 122^{\\circ}\\) as well, so \\(\\angle BCD = 360 − 66 − 122 − 122 = 50^{\\circ}\\)."
      },
      {
        "misconceptionId": "G7-WRONGQ:d9-B",
        "description": "Chose \\(122^{\\circ}\\)",
        "rootCause": "Wrong Value Reported — Found \\(x = 34\\) and \\(\\angle ABC = 4 × 34 − 14 = 122^{\\circ}\\), and gave it.",
        "remediation": "The question asks for \\(\\angle BCD = 360 − 66 − 122 − 122 = 50^{\\circ}\\)."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:d9-C",
        "description": "Chose \\(58^{\\circ}\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Split the remaining \\(116^{\\circ}\\) equally between A and C, \\(116 ÷ 2 = 58^{\\circ}\\), ignoring the given \\(66^{\\circ}\\). ∠BCD is what is left after ∠DAB too: \\(116 − 66 = 50^{\\circ}\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "d10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Circles: circumference and pi",
    "question": "\\({\\pi} = \\frac{22}{7}\\). A semicircle has diameter \\(14\\) cm. Find its perimeter.",
    "options": [
      {
        "text": "perimeter \\(58\\) cm",
        "correct": false,
        "feedback": "Chose perimeter \\(58\\) cm. Added the diameter to the whole circle, \\(22 ÷ 7 × 14 = 44\\) and \\(44 + 14 = 58\\), but a semicircle has only half the circle, \\(22\\) cm, plus the diameter: \\(36\\) cm.",
        "misconceptionId": "G7-WRONGQ:d10-A"
      },
      {
        "text": "perimeter \\(22\\) cm",
        "correct": false,
        "feedback": "Chose perimeter \\(22\\) cm. Found the curved half only, \\(44 ÷ 2 = 22\\), and left out the straight diameter side; the perimeter is \\(22 + 14 = 36\\) cm.",
        "misconceptionId": "G7-CIRCLE:d10-B"
      },
      {
        "text": "perimeter \\(36\\) cm",
        "correct": true,
        "feedback": "Correct. The curved part is half of \\(22 ÷ 7 × 14 = 44\\), which is \\(22\\) cm, and the straight side is \\(14\\) cm, so the perimeter is \\(22 + 14 = 36\\) cm."
      },
      {
        "text": "perimeter \\(44\\) cm",
        "correct": false,
        "feedback": "Chose perimeter \\(44\\) cm. Gave the circumference of the whole circle, \\(22 ÷ 7 × 14 = 44\\), as the perimeter; a semicircle has half of it, \\(22\\) cm, plus the diameter side \\(14\\) cm: \\(36\\) cm.",
        "misconceptionId": "G7-CIRCLE:d10-D"
      }
    ],
    "backward": "No Stage 7 source covers the perimeter of a semicircle; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-WRONGQ:d10-A",
        "description": "Chose perimeter \\(58\\) cm",
        "rootCause": "Wrong Value Reported — Added the diameter to the whole circle, \\(22 ÷ 7 × 14 = 44\\) and \\(44 + 14 = 58\\), but a semicircle has only half the circle, \\(22\\) cm, plus the diameter: \\(36\\) cm.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G7-CIRCLE:d10-B",
        "description": "Chose perimeter \\(22\\) cm",
        "rootCause": "Circle Parts Confused (Radius, Diameter, Chord) — Found the curved half only, \\(44 ÷ 2 = 22\\), and left out the straight diameter side; the perimeter is \\(22 + 14 = 36\\) cm.",
        "remediation": "A radius runs from the centre to the circle; a diameter goes right across through the centre and is twice the radius, the longest chord; a chord joins two points on the circle; a tangent touches it at one point."
      },
      {
        "misconceptionId": "G7-CIRCLE:d10-D",
        "description": "Chose perimeter \\(44\\) cm",
        "rootCause": "Circle Parts Confused (Radius, Diameter, Chord) — Gave the circumference of the whole circle, \\(22 ÷ 7 × 14 = 44\\), as the perimeter; a semicircle has half of it, \\(22\\) cm, plus the diameter side \\(14\\) cm: \\(36\\) cm.",
        "remediation": "A radius runs from the centre to the circle; a diameter goes right across through the centre and is twice the radius, the longest chord; a chord joins two points on the circle; a tangent touches it at one point."
      }
    ]
  },
  {
    "itemId": "d11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Line and rotational symmetry",
    "question": "Which pair of letters has lines of symmetry totalling \\(2\\) and orders totalling \\(3\\)?",
    "options": [
      {
        "text": "H and F",
        "correct": true,
        "feedback": "Correct. The letter H has \\(2\\) lines and order \\(2\\), and the letter F has \\(0\\) lines and order \\(1\\), so the lines total \\(2 + 0 = 2\\) and the orders total \\(2 + 1 = 3\\)."
      },
      {
        "text": "T and E",
        "correct": false,
        "feedback": "Chose T and E. Added the lines of symmetry \\((1 + 1 = 2)\\) and never added the orders; T and E each fit in \\(1\\) position only, so their orders total \\(1 + 1 = 2\\), not \\(3\\).",
        "misconceptionId": "G7-LINESYM:d11-B"
      },
      {
        "text": "N and T",
        "correct": false,
        "feedback": "Chose N and T. Added the orders \\((2 + 1 = 3)\\) and never added the lines; N has no line of symmetry and T has \\(1\\), so the lines total \\(0 + 1 = 1\\), not \\(2\\).",
        "misconceptionId": "G7-LINESYM:d11-C"
      },
      {
        "text": "H and T",
        "correct": false,
        "feedback": "Chose H and T. Counted the letter H as \\(1\\) line of symmetry (the upright fold only), so the lines looked like \\(1 + 1 = 2\\); the letter H has \\(2\\) lines, so H and T have \\(2 + 1 = 3\\) lines in total.",
        "misconceptionId": "G7-LINESYM:d11-D"
      }
    ],
    "backward": "Reflective symmetry and the order of rotational symmetry of 2D shapes, from Stage 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-LINESYM:d11-B",
        "description": "Chose T and E",
        "rootCause": "Lines of Symmetry Miscounted (Folds That Match) — Added the lines of symmetry \\((1 + 1 = 2)\\) and never added the orders; T and E each fit in \\(1\\) position only, so their orders total \\(1 + 1 = 2\\), not \\(3\\).",
        "remediation": "A line of symmetry is a fold that lays one half exactly on the other. Test every fold through the centre: a regular polygon with n sides has n lines; a rectangle has 2; a parallelogram has none."
      },
      {
        "misconceptionId": "G7-LINESYM:d11-C",
        "description": "Chose N and T",
        "rootCause": "Lines of Symmetry Miscounted (Folds That Match) — Added the orders \\((2 + 1 = 3)\\) and never added the lines; N has no line of symmetry and T has \\(1\\), so the lines total \\(0 + 1 = 1\\), not \\(2\\).",
        "remediation": "A line of symmetry is a fold that lays one half exactly on the other. Test every fold through the centre: a regular polygon with n sides has n lines; a rectangle has 2; a parallelogram has none."
      },
      {
        "misconceptionId": "G7-LINESYM:d11-D",
        "description": "Chose H and T",
        "rootCause": "Lines of Symmetry Miscounted (Folds That Match) — Counted the letter H as \\(1\\) line of symmetry (the upright fold only), so the lines looked like \\(1 + 1 = 2\\); the letter H has \\(2\\) lines, so H and T have \\(2 + 1 = 3\\) lines in total.",
        "remediation": "A line of symmetry is a fold that lays one half exactly on the other. Test every fold through the centre: a regular polygon with n sides has n lines; a rectangle has 2; a parallelogram has none."
      }
    ]
  },
  {
    "itemId": "d12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "3D shapes",
    "question": "\\({\\pi} = 3.14\\). The cylinder is \\(2\\) cm taller than its radius. How tall is it?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 743.586 664\" width=\"743.586\" height=\"664\" role=\"img\" aria-label=\"A flat net made of 1 rectangle, with a circle touching the middle of its top edge and a circle touching the middle of its bottom edge. The top edge of the rectangle is labelled 18.84 cm. The right edge of the rectangle is labelled x. The figure is not drawn to scale.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A flat net made of 1 rectangle, with a circle touching the middle of its top edge and a circle touching the middle of its bottom edge. The top edge of the rectangle is labelled 18.84 cm. The right edge of the rectangle is labelled x. The figure is not drawn to scale.</title>\n<polygon class=\"face\" points=\"60,252 663.186,252 663.186,412 60,412\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<circle class=\"face-circle\" cx=\"361.593\" cy=\"156\" r=\"96\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"2.5\"/>\n<circle class=\"face-circle\" cx=\"361.593\" cy=\"508\" r=\"96\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"2.5\"/>\n<text class=\"dim-label\" x=\"162.8\" y=\"237.5\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">18.84 cm</text>\n<text class=\"dim-label\" x=\"677.886\" y=\"332\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">x</text>\n</svg></div>",
    "options": [
      {
        "text": "height \\(8\\) cm",
        "correct": false,
        "feedback": "Chose height \\(8\\) cm. Divided \\(18.84\\) by \\(3.14\\) to get \\(6\\) and added \\(2\\) to that, \\(6 + 2 = 8\\); \\(6\\) cm is the diameter, so the radius is \\(6 ÷ 2 = 3\\) and the height is \\(3 + 2 = 5\\).",
        "misconceptionId": "G7-CIRCLE:d12-A"
      },
      {
        "text": "height \\(5\\) cm",
        "correct": true,
        "feedback": "Correct. The top edge of the rectangle wraps once round each circle, so it is the circumference: \\(C = {\\pi} d\\) gives \\(d = 18.84 ÷ 3.14 = 6\\) cm and \\(r = 6 ÷ 2 = 3\\) cm, and the height is \\(3 + 2 = 5\\) cm."
      },
      {
        "text": "height \\(6\\) cm",
        "correct": false,
        "feedback": "Chose height \\(6\\) cm. Found the radius \\(3\\) and then took \\(2\\) cm taller as twice the radius, \\(2 × 3 = 6\\); taller by \\(2\\) cm means adding \\(2\\), so \\(3 + 2 = 5\\).",
        "misconceptionId": "G7-CIRCLE:d12-C"
      },
      {
        "text": "height \\(3\\) cm",
        "correct": false,
        "feedback": "Chose height \\(3\\) cm. Found the radius, \\(18.84 ÷ 3.14 = 6\\) and \\(6 ÷ 2 = 3\\), and stopped there; the height is \\(2\\) cm more than the radius, \\(3 + 2 = 5\\).",
        "misconceptionId": "G7-CIRCLE:d12-D"
      }
    ],
    "backward": "No Stage 7 source covers finding the height of a cylinder from the width of its net; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-CIRCLE:d12-A",
        "description": "Chose height \\(8\\) cm",
        "rootCause": "Circle Parts Confused (Radius, Diameter, Chord) — Divided \\(18.84\\) by \\(3.14\\) to get \\(6\\) and added \\(2\\) to that, \\(6 + 2 = 8\\); \\(6\\) cm is the diameter, so the radius is \\(6 ÷ 2 = 3\\) and the height is \\(3 + 2 = 5\\).",
        "remediation": "A radius runs from the centre to the circle; a diameter goes right across through the centre and is twice the radius, the longest chord; a chord joins two points on the circle; a tangent touches it at one point."
      },
      {
        "misconceptionId": "G7-CIRCLE:d12-C",
        "description": "Chose height \\(6\\) cm",
        "rootCause": "Circle Parts Confused (Radius, Diameter, Chord) — Found the radius \\(3\\) and then took \\(2\\) cm taller as twice the radius, \\(2 × 3 = 6\\); taller by \\(2\\) cm means adding \\(2\\), so \\(3 + 2 = 5\\).",
        "remediation": "A radius runs from the centre to the circle; a diameter goes right across through the centre and is twice the radius, the longest chord; a chord joins two points on the circle; a tangent touches it at one point."
      },
      {
        "misconceptionId": "G7-CIRCLE:d12-D",
        "description": "Chose height \\(3\\) cm",
        "rootCause": "Circle Parts Confused (Radius, Diameter, Chord) — Found the radius, \\(18.84 ÷ 3.14 = 6\\) and \\(6 ÷ 2 = 3\\), and stopped there; the height is \\(2\\) cm more than the radius, \\(3 + 2 = 5\\).",
        "remediation": "A radius runs from the centre to the circle; a diameter goes right across through the centre and is twice the radius, the longest chord; a chord joins two points on the circle; a tangent touches it at one point."
      }
    ]
  },
  {
    "itemId": "d13",
    "order": 13,
    "cluster": "C1",
    "clusterName": "Quadrilaterals: types and properties",
    "question": "Claim: a parallelogram with equal diagonals has four equal sides. Which parallelogram ABCD disproves it?",
    "options": [
      {
        "text": "\\(\\angle ABC = 70^{\\circ}\\), \\(AB = 6\\) cm, \\(BC = 6\\) cm",
        "correct": false,
        "feedback": "Chose \\(\\angle ABC = 70^{\\circ}\\), \\(AB = 6\\) cm, \\(BC = 6\\) cm. Took the angle that is not a right angle as the break in the claim; but all four sides are equal here, so the conclusion holds, and with \\(70^{\\circ}\\) at B the diagonals are unequal, so the condition fails too.",
        "misconceptionId": "G7-FACECOUNT:d13-A"
      },
      {
        "text": "\\(\\angle ABC = 90^{\\circ}\\), \\(AB = 5\\) cm, \\(BC = 5\\) cm",
        "correct": false,
        "feedback": "Chose \\(\\angle ABC = 90^{\\circ}\\), \\(AB = 5\\) cm, \\(BC = 5\\) cm. Picked the shape that has equal diagonals and did not test the conclusion; its four sides are equal, so it is a square, agrees with the claim and cannot disprove it.",
        "misconceptionId": "G7-FACECOUNT:d13-B"
      },
      {
        "text": "\\(\\angle ABC = 90^{\\circ}\\), \\(AB = 8\\) cm, \\(BC = 5\\) cm",
        "correct": true,
        "feedback": "Correct. A parallelogram with \\(\\angle ABC = 90^{\\circ}\\) has four right angles, so it is a rectangle with equal diagonals; \\(AB = 8\\) cm and \\(BC = 5\\) cm are unequal, so it has equal diagonals without four equal sides."
      },
      {
        "text": "\\(\\angle ABC = 70^{\\circ}\\), \\(AB = 8\\) cm, \\(BC = 5\\) cm",
        "correct": false,
        "feedback": "Chose \\(\\angle ABC = 70^{\\circ}\\), \\(AB = 8\\) cm, \\(BC = 5\\) cm. Saw the unequal sides and did not test the condition; with \\(\\angle ABC = 70^{\\circ}\\) the parallelogram is not a rectangle, so its diagonals are unequal and it does not meet the claim's condition.",
        "misconceptionId": "G7-QUADNAME:d13-D"
      }
    ],
    "backward": "No Stage 7 source covers testing a claim about quadrilaterals with a counterexample; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-FACECOUNT:d13-A",
        "description": "Chose \\(\\angle ABC = 70^{\\circ}\\), \\(AB = 6\\) cm, \\(BC = 6\\) cm",
        "rootCause": "Faces of a Cuboid Miscounted (Surface Area) — Took the angle that is not a right angle as the break in the claim; but all four sides are equal here, so the conclusion holds, and with \\(70^{\\circ}\\) at B the diagonals are unequal, so the condition fails too.",
        "remediation": "A cuboid has 6 faces in 3 equal pairs; a closed cube has 6 equal faces. List every pair before adding, and leave out only faces that are hidden or missing."
      },
      {
        "misconceptionId": "G7-FACECOUNT:d13-B",
        "description": "Chose \\(\\angle ABC = 90^{\\circ}\\), \\(AB = 5\\) cm, \\(BC = 5\\) cm",
        "rootCause": "Faces of a Cuboid Miscounted (Surface Area) — Picked the shape that has equal diagonals and did not test the conclusion; its four sides are equal, so it is a square, agrees with the claim and cannot disprove it.",
        "remediation": "A cuboid has 6 faces in 3 equal pairs; a closed cube has 6 equal faces. List every pair before adding, and leave out only faces that are hidden or missing."
      },
      {
        "misconceptionId": "G7-QUADNAME:d13-D",
        "description": "Chose \\(\\angle ABC = 70^{\\circ}\\), \\(AB = 8\\) cm, \\(BC = 5\\) cm",
        "rootCause": "Quadrilateral Named From the Wrong Property (Parallel and Equal Sides) — Saw the unequal sides and did not test the condition; with \\(\\angle ABC = 70^{\\circ}\\) the parallelogram is not a rectangle, so its diagonals are unequal and it does not meet the claim's condition.",
        "remediation": "Trapezium: exactly one pair of parallel sides. Parallelogram: two pairs. Rhombus: four equal sides. Rectangle: four right angles. Square: both. Kite: two pairs of equal sides next to each other."
      }
    ]
  },
  {
    "itemId": "d14",
    "order": 14,
    "cluster": "C4",
    "clusterName": "Regular polygons",
    "question": "Asha's regular tile turns onto itself every \\(72^{\\circ}\\). Her second regular tile has twice as many mirror lines. What is its angle of rotation?",
    "options": [
      {
        "text": "an angle of rotation of \\(72^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose an angle of rotation of \\(72^{\\circ}\\). Gave the first tile's own angle without using \"twice as many\"; the second tile has \\(5 × 2 = 10\\) mirror lines, so \\(360 ÷ 10 = 36\\).",
        "misconceptionId": "G7-LINESYM:d14-A"
      },
      {
        "text": "an angle of rotation of \\(36^{\\circ}\\)",
        "correct": true,
        "feedback": "Correct. The first tile has \\(360 ÷ 72 = 5\\) sides, so \\(5\\) mirror lines; the second has \\(5 × 2 = 10\\) mirror lines, so \\(10\\) sides and an angle of rotation of \\(360 ÷ 10 = 36^{\\circ}\\)."
      },
      {
        "text": "an angle of rotation of \\(18^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose an angle of rotation of \\(18^{\\circ}\\). Shared a half turn among the \\(10\\) mirror lines \\((180 ÷ 10 = 18)\\) instead of the full turn; the angle of rotation is \\(360 ÷ 10 = 36^{\\circ}\\).",
        "misconceptionId": "G7-LINESYM:d14-C"
      },
      {
        "text": "an angle of rotation of \\(24^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose an angle of rotation of \\(24^{\\circ}\\). Added the first tile's \\(5\\) mirror lines to the second tile's \\(10\\) \\((5 + 10 = 15)\\) and shared the full turn, \\(360 ÷ 15 = 24\\); the second tile alone has \\(10\\) mirror lines, so \\(360 ÷ 10 = 36\\).",
        "misconceptionId": "G7-LINESYM:d14-D"
      }
    ],
    "backward": "No Stage 7 source covers the angle of rotation of a regular polygon found from a comparison of mirror lines; new at Stage 8.",
    "forward": "Level 4 D8 uses the angle of rotation again.",
    "misconceptions": [
      {
        "misconceptionId": "G7-LINESYM:d14-A",
        "description": "Chose an angle of rotation of \\(72^{\\circ}\\)",
        "rootCause": "Lines of Symmetry Miscounted (Folds That Match) — Gave the first tile's own angle without using \"twice as many\"; the second tile has \\(5 × 2 = 10\\) mirror lines, so \\(360 ÷ 10 = 36\\).",
        "remediation": "A line of symmetry is a fold that lays one half exactly on the other. Test every fold through the centre: a regular polygon with n sides has n lines; a rectangle has 2; a parallelogram has none."
      },
      {
        "misconceptionId": "G7-LINESYM:d14-C",
        "description": "Chose an angle of rotation of \\(18^{\\circ}\\)",
        "rootCause": "Lines of Symmetry Miscounted (Folds That Match) — Shared a half turn among the \\(10\\) mirror lines \\((180 ÷ 10 = 18)\\) instead of the full turn; the angle of rotation is \\(360 ÷ 10 = 36^{\\circ}\\).",
        "remediation": "A line of symmetry is a fold that lays one half exactly on the other. Test every fold through the centre: a regular polygon with n sides has n lines; a rectangle has 2; a parallelogram has none."
      },
      {
        "misconceptionId": "G7-LINESYM:d14-D",
        "description": "Chose an angle of rotation of \\(24^{\\circ}\\)",
        "rootCause": "Lines of Symmetry Miscounted (Folds That Match) — Added the first tile's \\(5\\) mirror lines to the second tile's \\(10\\) \\((5 + 10 = 15)\\) and shared the full turn, \\(360 ÷ 15 = 24\\); the second tile alone has \\(10\\) mirror lines, so \\(360 ÷ 10 = 36\\).",
        "remediation": "A line of symmetry is a fold that lays one half exactly on the other. Test every fold through the centre: a regular polygon with n sides has n lines; a rectangle has 2; a parallelogram has none."
      }
    ]
  },
  {
    "itemId": "d15",
    "order": 15,
    "cluster": "C2",
    "clusterName": "Angles in quadrilaterals",
    "question": "ABCD is a parallelogram with \\(\\angle BAC = 36^{\\circ}\\). Find ∠CAD.<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 352.036 297.196\" width=\"352.036\" height=\"297.196\" role=\"img\" aria-label=\"A quadrilateral ABCD; angles marked: 112° at B; a dashed diagonal AC. The figure is not drawn to scale.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A quadrilateral ABCD; angles marked: 112° at B; a dashed diagonal AC. The figure is not drawn to scale.</title>\n<polygon class=\"quad\" data-names=\"ABCD\" points=\"76.477,220.918 217.119,220.918 275.558,76.277 134.916,76.277\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<line class=\"diagonal\" x1=\"76.477\" y1=\"220.918\" x2=\"275.558\" y2=\"76.277\" stroke=\"#bb7125\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<path class=\"angle-arc\" d=\"M 227.346 195.606 A 27.3 27.3 0 0 0 189.819 220.918\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2\"/>\n<text stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" class=\"angle-label\" x=\"190.042\" y=\"180.775\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">112°</text>\n<text class=\"vertex\" x=\"65.7\" y=\"228.188\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">A</text>\n<text class=\"vertex\" x=\"224.389\" y=\"231.696\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">B</text>\n<text class=\"vertex\" x=\"286.336\" y=\"69.008\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">C</text>\n<text class=\"vertex\" x=\"127.647\" y=\"65.5\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">D</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(32^{\\circ}\\)",
        "correct": true,
        "feedback": "Correct. In triangle ABC, \\(\\angle BCA = 180 − 112 − 36 = 32^{\\circ}\\), and AD ∥ BC makes \\(\\angle CAD = \\angle BCA = 32^{\\circ}\\) (alternate angles)."
      },
      {
        "text": "\\(36^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(36^{\\circ}\\). Took ∠CAD as equal to ∠BAC. The angle equal to ∠BAC is ∠ACD, since AB ∥ DC; ∠CAD equals \\(\\angle BCA = 180 − 112 − 36 = 32^{\\circ}\\).",
        "misconceptionId": "G7-QUADANGLE:d15-B"
      },
      {
        "text": "\\(76^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(76^{\\circ}\\). Took ∠DAB as equal to ∠ABC, \\(112^{\\circ}\\), and subtracted \\(36\\), \\(112 − 36 = 76^{\\circ}\\). Adjacent angles add to \\(180^{\\circ}\\), so \\(\\angle DAB = 68^{\\circ}\\) and \\(\\angle CAD = 68 − 36 = 32^{\\circ}\\).",
        "misconceptionId": "G7-QUADANGLE:d15-C"
      },
      {
        "text": "\\(68^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(68^{\\circ}\\). Found \\(\\angle DAB = 180 − 112 = 68^{\\circ}\\) and gave it. ∠CAD is only part of ∠DAB, so \\(\\angle CAD = 68 − 36 = 32^{\\circ}\\).",
        "misconceptionId": "G7-INCOMPLETE:d15-D"
      }
    ],
    "backward": "No Stage 7 source covers a chase from a triangle angle sum to an alternate angle in a parallelogram; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-QUADANGLE:d15-B",
        "description": "Chose \\(36^{\\circ}\\)",
        "rootCause": "Quadrilateral Angle Sum Misused (Equal Angles and 360) — Took ∠CAD as equal to ∠BAC.",
        "remediation": "The angle equal to ∠BAC is ∠ACD, since AB ∥ DC; ∠CAD equals \\(\\angle BCA = 180 − 112 − 36 = 32^{\\circ}\\)."
      },
      {
        "misconceptionId": "G7-QUADANGLE:d15-C",
        "description": "Chose \\(76^{\\circ}\\)",
        "rootCause": "Quadrilateral Angle Sum Misused (Equal Angles and 360) — Took ∠DAB as equal to ∠ABC, \\(112^{\\circ}\\), and subtracted \\(36\\), \\(112 − 36 = 76^{\\circ}\\).",
        "remediation": "Adjacent angles add to \\(180^{\\circ}\\), so \\(\\angle DAB = 68^{\\circ}\\) and \\(\\angle CAD = 68 − 36 = 32^{\\circ}\\)."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:d15-D",
        "description": "Chose \\(68^{\\circ}\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Found \\(\\angle DAB = 180 − 112 = 68^{\\circ}\\) and gave it. ∠CAD is only part of ∠DAB, so \\(\\angle CAD = 68 − 36 = 32^{\\circ}\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "d16",
    "order": 16,
    "cluster": "C5",
    "clusterName": "Circles: circumference and pi",
    "question": "\\({\\pi} = \\frac{22}{7}\\). A model track has two equal straights and two semicircular ends of diameter \\(14\\) cm. Its perimeter is \\(86\\) cm. Find one straight.",
    "options": [
      {
        "text": "\\(42\\) cm",
        "correct": false,
        "feedback": "Chose \\(42\\) cm. Subtracted the circle from the perimeter, \\(86 − 44 = 42\\), and stopped; that is both straights together, so one straight is \\(42 ÷ 2 = 21\\) cm.",
        "misconceptionId": "G7-CIRCLE:d16-A"
      },
      {
        "text": "\\(22\\) cm",
        "correct": false,
        "feedback": "Chose \\(22\\) cm. Took \\({\\pi}\\) as \\(3\\) and ignored the stated value, \\(3 × 14 = 42\\) for the ends, \\(86 − 42 = 44\\) and \\(44 ÷ 2 = 22\\); with \\({\\pi} = \\frac{22}{7}\\) the ends are \\(22 ÷ 7 × 14 = 44\\) cm, so one straight is \\(21\\) cm.",
        "misconceptionId": "G7-FACECOUNT:d16-B"
      },
      {
        "text": "\\(32\\) cm",
        "correct": false,
        "feedback": "Chose \\(32\\) cm. Subtracted only one semicircular end, \\(86 − 22 = 64\\) and \\(64 ÷ 2 = 32\\); the two ends make a whole circle, \\(44\\) cm, so one straight is \\((86 − 44) ÷ 2 = 21\\) cm.",
        "misconceptionId": "G7-CIRCLE:d16-C"
      },
      {
        "text": "\\(21\\) cm",
        "correct": true,
        "feedback": "Correct. The two semicircular ends make one circle, \\(22 ÷ 7 × 14 = 44\\) cm; the straights share the rest, \\(86 − 44 = 42\\) cm, so one straight is \\(42 ÷ 2 = 21\\) cm."
      }
    ],
    "backward": "No Stage 7 source covers a straight side found from the perimeter of a track; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-CIRCLE:d16-A",
        "description": "Chose \\(42\\) cm",
        "rootCause": "Circle Parts Confused (Radius, Diameter, Chord) — Subtracted the circle from the perimeter, \\(86 − 44 = 42\\), and stopped; that is both straights together, so one straight is \\(42 ÷ 2 = 21\\) cm.",
        "remediation": "A radius runs from the centre to the circle; a diameter goes right across through the centre and is twice the radius, the longest chord; a chord joins two points on the circle; a tangent touches it at one point."
      },
      {
        "misconceptionId": "G7-FACECOUNT:d16-B",
        "description": "Chose \\(22\\) cm",
        "rootCause": "Faces of a Cuboid Miscounted (Surface Area) — Took \\({\\pi}\\) as \\(3\\) and ignored the stated value, \\(3 × 14 = 42\\) for the ends, \\(86 − 42 = 44\\) and \\(44 ÷ 2 = 22\\); with \\({\\pi} = \\frac{22}{7}\\) the ends are \\(22 ÷ 7 × 14 = 44\\) cm, so one straight is \\(21\\) cm.",
        "remediation": "A cuboid has 6 faces in 3 equal pairs; a closed cube has 6 equal faces. List every pair before adding, and leave out only faces that are hidden or missing."
      },
      {
        "misconceptionId": "G7-CIRCLE:d16-C",
        "description": "Chose \\(32\\) cm",
        "rootCause": "Circle Parts Confused (Radius, Diameter, Chord) — Subtracted only one semicircular end, \\(86 − 22 = 64\\) and \\(64 ÷ 2 = 32\\); the two ends make a whole circle, \\(44\\) cm, so one straight is \\((86 − 44) ÷ 2 = 21\\) cm.",
        "remediation": "A radius runs from the centre to the circle; a diameter goes right across through the centre and is twice the radius, the longest chord; a chord joins two points on the circle; a tangent touches it at one point."
      }
    ]
  },
  {
    "itemId": "d17",
    "order": 17,
    "cluster": "C3",
    "clusterName": "Line and rotational symmetry",
    "question": "AC is a mirror line. \\(\\angle ABC = 110^{\\circ}\\), \\(\\angle BAD = 60^{\\circ}\\). Does a half turn fit it, and why?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 313.301 394.856\" width=\"313.301\" height=\"394.856\" role=\"img\" aria-label=\"A kite ABCD with four sides; a dashed line through A and C.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A kite ABCD with four sides; a dashed line through A and C.</title>\n<polygon class=\"shape\" data-names=\"ABCD\" points=\"156.651,83.4 78.651,218.5 156.651,311.456 234.651,218.5\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<line class=\"mirror\" x1=\"156.651\" y1=\"60\" x2=\"156.651\" y2=\"334.856\" stroke=\"#bb7125\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<text class=\"vertex\" x=\"170\" y=\"72\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">A</text>\n<text class=\"vertex\" x=\"65.7\" y=\"219.633\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">B</text>\n<text class=\"vertex\" x=\"170\" y=\"322\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">C</text>\n<text class=\"vertex\" x=\"247.601\" y=\"219.633\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">D</text>\n</svg></div>",
    "options": [
      {
        "text": "No: \\(\\angle BCD = 80^{\\circ}\\) but \\(\\angle BAD = 60^{\\circ}\\)",
        "correct": true,
        "feedback": "Correct. The mirror line AC makes ∠ADC equal to ∠ABC, \\(110^{\\circ}\\), so \\(\\angle BCD = 360 − 60 − 110 − 110 = 80^{\\circ}\\). A half turn would put ∠BAD onto ∠BCD, so they must be equal; \\(60^{\\circ}\\) and \\(80^{\\circ}\\) differ, so a half turn does not fit."
      },
      {
        "text": "Yes: a mirror line means a half turn fits",
        "correct": false,
        "feedback": "Chose Yes: a mirror line means a half turn fits. Assumed a shape with a mirror line also fits after a half turn, which is the claim being tested; the angles give \\(\\angle BCD = 80^{\\circ}\\) but \\(\\angle BAD = 60^{\\circ}\\), so it does not fit.",
        "misconceptionId": "G7-LINESYM:d17-B"
      },
      {
        "text": "No: \\(\\angle BCD = 130^{\\circ}\\) but \\(\\angle BAD = 60^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose No: \\(\\angle BCD = 130^{\\circ}\\) but \\(\\angle BAD = 60^{\\circ}\\). Took ∠ADC equal to ∠BAD instead of ∠ABC, matching the mirror line to the wrong pair of angles, so \\(360 − 60 − 110 − 60 = 130\\); the mirror line AC matches ∠ADC with ∠ABC, which gives \\(\\angle BCD = 80^{\\circ}\\).",
        "misconceptionId": "G7-LINESYM:d17-C"
      },
      {
        "text": "Yes: \\(\\angle BCD = 60^{\\circ}\\), equal to ∠BAD",
        "correct": false,
        "feedback": "Chose Yes: \\(\\angle BCD = 60^{\\circ}\\), equal to ∠BAD. Took ∠BCD equal to ∠BAD as opposite angles without using the mirror line; the mirror line makes \\(\\angle ADC = 110^{\\circ}\\), so \\(\\angle BCD = 360 − 60 − 110 − 110 = 80^{\\circ}\\), not \\(60^{\\circ}\\).",
        "misconceptionId": "G7-LINESYM:d17-D"
      }
    ],
    "backward": "No Stage 7 source covers deciding whether a half turn fits from the angles of a shape with a mirror line; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-LINESYM:d17-B",
        "description": "Chose Yes: a mirror line means a half turn fits",
        "rootCause": "Lines of Symmetry Miscounted (Folds That Match) — Assumed a shape with a mirror line also fits after a half turn, which is the claim being tested; the angles give \\(\\angle BCD = 80^{\\circ}\\) but \\(\\angle BAD = 60^{\\circ}\\), so it does not fit.",
        "remediation": "A line of symmetry is a fold that lays one half exactly on the other. Test every fold through the centre: a regular polygon with n sides has n lines; a rectangle has 2; a parallelogram has none."
      },
      {
        "misconceptionId": "G7-LINESYM:d17-C",
        "description": "Chose No: \\(\\angle BCD = 130^{\\circ}\\) but \\(\\angle BAD = 60^{\\circ}\\)",
        "rootCause": "Lines of Symmetry Miscounted (Folds That Match) — Took ∠ADC equal to ∠BAD instead of ∠ABC, matching the mirror line to the wrong pair of angles, so \\(360 − 60 − 110 − 60 = 130\\); the mirror line AC matches ∠ADC with ∠ABC, which gives \\(\\angle BCD = 80^{\\circ}\\).",
        "remediation": "A line of symmetry is a fold that lays one half exactly on the other. Test every fold through the centre: a regular polygon with n sides has n lines; a rectangle has 2; a parallelogram has none."
      },
      {
        "misconceptionId": "G7-LINESYM:d17-D",
        "description": "Chose Yes: \\(\\angle BCD = 60^{\\circ}\\), equal to ∠BAD",
        "rootCause": "Lines of Symmetry Miscounted (Folds That Match) — Took ∠BCD equal to ∠BAD as opposite angles without using the mirror line; the mirror line makes \\(\\angle ADC = 110^{\\circ}\\), so \\(\\angle BCD = 360 − 60 − 110 − 110 = 80^{\\circ}\\), not \\(60^{\\circ}\\).",
        "remediation": "A line of symmetry is a fold that lays one half exactly on the other. Test every fold through the centre: a regular polygon with n sides has n lines; a rectangle has 2; a parallelogram has none."
      }
    ]
  },
  {
    "itemId": "d18",
    "order": 18,
    "cluster": "C6",
    "clusterName": "3D shapes",
    "question": "What is the fewest cubes a stack with these views could have?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 453.98 256\" width=\"453.98\" height=\"256\" role=\"img\" aria-label=\"A stack of unit cubes on a base grid of 2 rows by 3 columns is shown by its views. The front is the long side of the base grid, the side that is 3 cubes wide. The front view, looking at the stack from the front, is a grid 3 squares wide and 3 high; from the left, the columns have 3, 2 and 3 shaded squares, each starting at the bottom. The side view, looking from the right-hand side so that the front is on the left, is a grid 2 squares wide and 3 high; from the left, the columns have 3 and 3 shaded squares, each starting at the bottom. The top view, looking down from above with the front at the bottom of the picture, is a grid of 2 rows by 3 columns; shaded squares by row, counting squares from the left: back row: squares 2 and 3; front row: squares 1, 2 and 3.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A stack of unit cubes on a base grid of 2 rows by 3 columns is shown by its views. The front is the long side of the base grid, the side that is 3 cubes wide. The front view, looking at the stack from the front, is a grid 3 squares wide and 3 high; from the left, the columns have 3, 2 and 3 shaded squares, each starting at the bottom. The side view, looking from the right-hand side so that the front is on the left, is a grid 2 squares wide and 3 high; from the left, the columns have 3 and 3 shaded squares, each starting at the bottom. The top view, looking down from above with the front at the bottom of the picture, is a grid of 2 rows by 3 columns; shaded squares by row, counting squares from the left: back row: squares 2 and 3; front row: squares 1, 2 and 3.</title>\n<text class=\"view-title\" x=\"102\" y=\"73\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\">Front view</text>\n<rect class=\"view-cell\" data-view=\"front\" x=\"60\" y=\"86\" width=\"28\" height=\"28\" fill=\"#c0b8ae\" stroke=\"#4b3317\" stroke-width=\"2\"/>\n<rect class=\"view-cell\" data-view=\"front\" x=\"88\" y=\"86\" width=\"28\" height=\"28\" fill=\"none\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<rect class=\"view-cell\" data-view=\"front\" x=\"116\" y=\"86\" width=\"28\" height=\"28\" fill=\"#c0b8ae\" stroke=\"#4b3317\" stroke-width=\"2\"/>\n<rect class=\"view-cell\" data-view=\"front\" x=\"60\" y=\"114\" width=\"28\" height=\"28\" fill=\"#c0b8ae\" stroke=\"#4b3317\" stroke-width=\"2\"/>\n<rect class=\"view-cell\" data-view=\"front\" x=\"88\" y=\"114\" width=\"28\" height=\"28\" fill=\"#c0b8ae\" stroke=\"#4b3317\" stroke-width=\"2\"/>\n<rect class=\"view-cell\" data-view=\"front\" x=\"116\" y=\"114\" width=\"28\" height=\"28\" fill=\"#c0b8ae\" stroke=\"#4b3317\" stroke-width=\"2\"/>\n<rect class=\"view-cell\" data-view=\"front\" x=\"60\" y=\"142\" width=\"28\" height=\"28\" fill=\"#c0b8ae\" stroke=\"#4b3317\" stroke-width=\"2\"/>\n<rect class=\"view-cell\" data-view=\"front\" x=\"88\" y=\"142\" width=\"28\" height=\"28\" fill=\"#c0b8ae\" stroke=\"#4b3317\" stroke-width=\"2\"/>\n<rect class=\"view-cell\" data-view=\"front\" x=\"116\" y=\"142\" width=\"28\" height=\"28\" fill=\"#c0b8ae\" stroke=\"#4b3317\" stroke-width=\"2\"/>\n<text class=\"view-title\" x=\"226.99\" y=\"73\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\">Side view</text>\n<rect class=\"view-cell\" data-view=\"side\" x=\"198.99\" y=\"86\" width=\"28\" height=\"28\" fill=\"#c0b8ae\" stroke=\"#4b3317\" stroke-width=\"2\"/>\n<rect class=\"view-cell\" data-view=\"side\" x=\"226.99\" y=\"86\" width=\"28\" height=\"28\" fill=\"#c0b8ae\" stroke=\"#4b3317\" stroke-width=\"2\"/>\n<rect class=\"view-cell\" data-view=\"side\" x=\"198.99\" y=\"114\" width=\"28\" height=\"28\" fill=\"#c0b8ae\" stroke=\"#4b3317\" stroke-width=\"2\"/>\n<rect class=\"view-cell\" data-view=\"side\" x=\"226.99\" y=\"114\" width=\"28\" height=\"28\" fill=\"#c0b8ae\" stroke=\"#4b3317\" stroke-width=\"2\"/>\n<rect class=\"view-cell\" data-view=\"side\" x=\"198.99\" y=\"142\" width=\"28\" height=\"28\" fill=\"#c0b8ae\" stroke=\"#4b3317\" stroke-width=\"2\"/>\n<rect class=\"view-cell\" data-view=\"side\" x=\"226.99\" y=\"142\" width=\"28\" height=\"28\" fill=\"#c0b8ae\" stroke=\"#4b3317\" stroke-width=\"2\"/>\n<text class=\"view-title\" x=\"351.98\" y=\"73\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\">Top view</text>\n<rect class=\"view-cell\" data-view=\"top\" x=\"309.98\" y=\"86\" width=\"28\" height=\"28\" fill=\"none\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<rect class=\"view-cell\" data-view=\"top\" x=\"337.98\" y=\"86\" width=\"28\" height=\"28\" fill=\"#c0b8ae\" stroke=\"#4b3317\" stroke-width=\"2\"/>\n<rect class=\"view-cell\" data-view=\"top\" x=\"365.98\" y=\"86\" width=\"28\" height=\"28\" fill=\"#c0b8ae\" stroke=\"#4b3317\" stroke-width=\"2\"/>\n<rect class=\"view-cell\" data-view=\"top\" x=\"309.98\" y=\"114\" width=\"28\" height=\"28\" fill=\"#c0b8ae\" stroke=\"#4b3317\" stroke-width=\"2\"/>\n<rect class=\"view-cell\" data-view=\"top\" x=\"337.98\" y=\"114\" width=\"28\" height=\"28\" fill=\"#c0b8ae\" stroke=\"#4b3317\" stroke-width=\"2\"/>\n<rect class=\"view-cell\" data-view=\"top\" x=\"365.98\" y=\"114\" width=\"28\" height=\"28\" fill=\"#c0b8ae\" stroke=\"#4b3317\" stroke-width=\"2\"/>\n<text class=\"edge-label\" x=\"351.98\" y=\"154\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\">front</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(14\\) cubes",
        "correct": false,
        "feedback": "Chose \\(14\\) cubes. Added the \\(8\\) squares of the front view and the \\(6\\) squares of the side view, \\(8 + 6 = 14\\), which counts cubes twice and ignores the top view.",
        "misconceptionId": "G7-VIEWNET:d18-A"
      },
      {
        "text": "\\(8\\) cubes",
        "correct": false,
        "feedback": "Chose \\(8\\) cubes. Gave the squares of the front view, \\(3 + 2 + 3 = 8\\), as the number of cubes; a stack has cubes behind the front ones, which the front view cannot show.",
        "misconceptionId": "G7-VIEWNET:d18-B"
      },
      {
        "text": "\\(13\\) cubes",
        "correct": false,
        "feedback": "Chose \\(13\\) cubes. Found the most cubes, not the fewest, by filling every tower to the full height of its column, \\(3 + (2 + 2) + (3 + 3) = 13\\).",
        "misconceptionId": "G7-STACK:d18-C"
      },
      {
        "text": "\\(10\\) cubes",
        "correct": true,
        "feedback": "Correct. The top view shows \\(5\\) towers. The left tower must be \\(3\\) (front view) and the back tower in the right column must be \\(3\\) (side view); the middle column needs one \\(2\\) and one \\(1\\), and the front tower on the right needs \\(1\\): \\(3 + 3 + 1 + 2 + 1 = 10\\)."
      }
    ],
    "backward": "No Stage 7 source covers finding the fewest cubes in a stack from its views; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-VIEWNET:d18-A",
        "description": "Chose \\(14\\) cubes",
        "rootCause": "View or Net Misread (3D Shapes) — Added the \\(8\\) squares of the front view and the \\(6\\) squares of the side view, \\(8 + 6 = 14\\), which counts cubes twice and ignores the top view.",
        "remediation": "A top view looks straight down and shows only what faces up; a front view shows length and height. A cube's net has exactly 6 squares that fold onto 6 different faces."
      },
      {
        "misconceptionId": "G7-VIEWNET:d18-B",
        "description": "Chose \\(8\\) cubes",
        "rootCause": "View or Net Misread (3D Shapes) — Gave the squares of the front view, \\(3 + 2 + 3 = 8\\), as the number of cubes; a stack has cubes behind the front ones, which the front view cannot show.",
        "remediation": "A top view looks straight down and shows only what faces up; a front view shows length and height. A cube's net has exactly 6 squares that fold onto 6 different faces."
      },
      {
        "misconceptionId": "G7-STACK:d18-C",
        "description": "Chose \\(13\\) cubes",
        "rootCause": "Stack Count From Views Misjudged (3D Solid Shapes) — Found the most cubes, not the fewest, by filling every tower to the full height of its column, \\(3 + (2 + 2) + (3 + 3) = 13\\).",
        "remediation": "Each tower shows in the top view once; its height comes from the front and side views. The fewest blocks fill only what the views force."
      }
    ]
  },
  {
    "itemId": "d19",
    "order": 19,
    "cluster": "C1",
    "clusterName": "Quadrilaterals: types and properties",
    "question": "The diagonals are not equal. Which statement must be true of ABCD?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 362.053 298.89\" width=\"362.053\" height=\"298.89\" role=\"img\" aria-label=\"A quadrilateral ABCD; dashed diagonals AC and BD; each half of AC marked with one tick; each half of BD marked with two ticks; a right-angle square where the diagonals cross.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A quadrilateral ABCD; dashed diagonals AC and BD; each half of AC marked with one tick; each half of BD marked with two ticks; a right-angle square where the diagonals cross.</title>\n<polygon class=\"quad\" data-names=\"ABCD\" points=\"76.349,222.741 232.349,222.741 285.704,76.149 129.704,76.149\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<line class=\"diagonal\" x1=\"76.349\" y1=\"222.741\" x2=\"285.704\" y2=\"76.149\" stroke=\"#bb7125\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<line class=\"diagonal\" x1=\"232.349\" y1=\"222.741\" x2=\"129.704\" y2=\"76.149\" stroke=\"#bb7125\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<line class=\"diag-tick\" x1=\"126.302\" y1=\"182.685\" x2=\"131.074\" y2=\"189.501\" stroke=\"#4b3317\" stroke-width=\"2\"/>\n<line class=\"diag-tick\" x1=\"230.979\" y1=\"109.389\" x2=\"235.751\" y2=\"116.205\" stroke=\"#4b3317\" stroke-width=\"2\"/>\n<line class=\"diag-tick\" x1=\"204.771\" y1=\"190.609\" x2=\"211.587\" y2=\"185.837\" stroke=\"#4b3317\" stroke-width=\"2\"/>\n<line class=\"diag-tick\" x1=\"201.789\" y1=\"186.349\" x2=\"208.604\" y2=\"181.577\" stroke=\"#4b3317\" stroke-width=\"2\"/>\n<line class=\"diag-tick\" x1=\"153.449\" y1=\"117.313\" x2=\"160.264\" y2=\"112.541\" stroke=\"#4b3317\" stroke-width=\"2\"/>\n<line class=\"diag-tick\" x1=\"150.466\" y1=\"113.053\" x2=\"157.282\" y2=\"108.281\" stroke=\"#4b3317\" stroke-width=\"2\"/>\n<path class=\"right-angle\" d=\"M 171.229 156.305 L 178.089 166.102 L 187.887 159.242\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2\"/>\n<text class=\"vertex\" x=\"65.7\" y=\"230.198\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">A</text>\n<text class=\"vertex\" x=\"239.805\" y=\"233.39\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">B</text>\n<text class=\"vertex\" x=\"296.353\" y=\"68.692\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">C</text>\n<text class=\"vertex\" x=\"122.248\" y=\"65.5\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">D</text>\n</svg></div>",
    "options": [
      {
        "text": "All four sides are equal, and all four angles are right angles",
        "correct": false,
        "feedback": "Chose All four sides are equal, and all four angles are right angles. Took the right-angle mark at the centre as a right angle at the corners; it shows the diagonals are perpendicular, and the stem says the diagonals are not equal, so the shape is not a square.",
        "misconceptionId": "G7-CIRCLE:d19-A"
      },
      {
        "text": "All four sides are equal, and the angles are not right angles",
        "correct": true,
        "feedback": "Correct. Each diagonal is bisected, so ABCD is a parallelogram; the diagonals cross at right angles, so all four sides are equal; the stem says the diagonals are not equal, so the angles are not right angles."
      },
      {
        "text": "Opposite sides are equal, but the four sides are not all equal",
        "correct": false,
        "feedback": "Chose Opposite sides are equal, but the four sides are not all equal. Used only the ticks that show each diagonal is bisected, which gives a parallelogram; the right-angle mark at the centre also makes all four sides equal.",
        "misconceptionId": "G7-CIRCLE:d19-C"
      },
      {
        "text": "Only one pair of sides is parallel, and the sides are not all equal",
        "correct": false,
        "feedback": "Chose Only one pair of sides is parallel, and the sides are not all equal. Took unequal diagonals to mean a trapezium; the ticks show each diagonal is bisected, which gives two pairs of parallel sides, and the right-angle mark makes the sides all equal.",
        "misconceptionId": "G7-QUADNAME:d19-D"
      }
    ],
    "backward": "No Stage 7 source covers deciding a quadrilateral from the marks on its diagonals; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-CIRCLE:d19-A",
        "description": "Chose All four sides are equal, and all four angles are right angles",
        "rootCause": "Circle Parts Confused (Radius, Diameter, Chord) — Took the right-angle mark at the centre as a right angle at the corners; it shows the diagonals are perpendicular, and the stem says the diagonals are not equal, so the shape is not a square.",
        "remediation": "A radius runs from the centre to the circle; a diameter goes right across through the centre and is twice the radius, the longest chord; a chord joins two points on the circle; a tangent touches it at one point."
      },
      {
        "misconceptionId": "G7-CIRCLE:d19-C",
        "description": "Chose Opposite sides are equal, but the four sides are not all equal",
        "rootCause": "Circle Parts Confused (Radius, Diameter, Chord) — Used only the ticks that show each diagonal is bisected, which gives a parallelogram; the right-angle mark at the centre also makes all four sides equal.",
        "remediation": "A radius runs from the centre to the circle; a diameter goes right across through the centre and is twice the radius, the longest chord; a chord joins two points on the circle; a tangent touches it at one point."
      },
      {
        "misconceptionId": "G7-QUADNAME:d19-D",
        "description": "Chose Only one pair of sides is parallel, and the sides are not all equal",
        "rootCause": "Quadrilateral Named From the Wrong Property (Parallel and Equal Sides) — Took unequal diagonals to mean a trapezium; the ticks show each diagonal is bisected, which gives two pairs of parallel sides, and the right-angle mark makes the sides all equal.",
        "remediation": "Trapezium: exactly one pair of parallel sides. Parallelogram: two pairs. Rhombus: four equal sides. Rectangle: four right angles. Square: both. Kite: two pairs of equal sides next to each other."
      }
    ]
  },
  {
    "itemId": "d20",
    "order": 20,
    "cluster": "C4",
    "clusterName": "Regular polygons",
    "question": "A regular polygon turns onto itself every \\(36^{\\circ}\\). Which step is first wrong? Step 1: \\(360 ÷ 36 = 10\\), so the order is \\(10\\). Step 2: The order equals the sides, so it has \\(10\\) sides. Step 3: Mirror lines are half the sides, so it has \\(5\\) mirror lines.",
    "options": [
      {
        "text": "Step 1: \\(360 ÷ 36 = 10\\), so the order is \\(10\\)",
        "correct": false,
        "feedback": "Chose Step 1: \\(360 ÷ 36 = 10\\), so the order is \\(10\\). Used a half turn instead \\((180 ÷ 36 = 5)\\) for the order; the full turn is shared among the positions, so \\(360 ÷ 36 = 10\\) is right.",
        "misconceptionId": "G7-ORDERROT:d20-A"
      },
      {
        "text": "Step 2: the order equals the sides, so it has \\(10\\) sides",
        "correct": false,
        "feedback": "Chose Step 2: the order equals the sides, so it has \\(10\\) sides. Thought a polygon has twice as many sides as its order \\((10 × 2 = 20)\\); the order equals the sides, so \\(10\\) sides is right.",
        "misconceptionId": "G7-ORDERROT:d20-B"
      },
      {
        "text": "Step 3: mirror lines are half the sides, so it has \\(5\\) mirror lines",
        "correct": true,
        "feedback": "Correct. A regular polygon has as many mirror lines as sides, so \\(10\\) sides give \\(10\\) mirror lines, not \\(5\\); Step 3 is the first wrong step."
      },
      {
        "text": "No step is wrong: it has \\(5\\) mirror lines",
        "correct": false,
        "feedback": "Chose No step is wrong: it has \\(5\\) mirror lines. Accepted that a regular polygon has half as many mirror lines as sides \\((10 ÷ 2 = 5)\\); it has one for every side, so \\(10\\), and Step 3 is wrong.",
        "misconceptionId": "G7-STEP:d20-D"
      }
    ],
    "backward": "No Stage 7 source covers the first wrong step in an argument about a regular polygon; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-ORDERROT:d20-A",
        "description": "Chose Step 1: \\(360 ÷ 36 = 10\\), so the order is \\(10\\)",
        "rootCause": "Order of Rotational Symmetry Miscounted (Fits in a Full Turn) — Used a half turn instead \\((180 ÷ 36 = 5)\\) for the order; the full turn is shared among the positions, so \\(360 ÷ 36 = 10\\) is right.",
        "remediation": "The order counts how many times a shape fits onto itself in one full turn, including the full turn itself: order = 360° ÷ the smallest turn that fits. A shape that fits only after a full turn has order 1."
      },
      {
        "misconceptionId": "G7-ORDERROT:d20-B",
        "description": "Chose Step 2: the order equals the sides, so it has \\(10\\) sides",
        "rootCause": "Order of Rotational Symmetry Miscounted (Fits in a Full Turn) — Thought a polygon has twice as many sides as its order \\((10 × 2 = 20)\\); the order equals the sides, so \\(10\\) sides is right.",
        "remediation": "The order counts how many times a shape fits onto itself in one full turn, including the full turn itself: order = 360° ÷ the smallest turn that fits. A shape that fits only after a full turn has order 1."
      },
      {
        "misconceptionId": "G7-STEP:d20-D",
        "description": "Chose No step is wrong: it has \\(5\\) mirror lines",
        "rootCause": "Error Location Misidentified — Accepted that a regular polygon has half as many mirror lines as sides \\((10 ÷ 2 = 5)\\); it has one for every side, so \\(10\\), and Step 3 is wrong.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      }
    ]
  },
  {
    "itemId": "d21",
    "order": 21,
    "cluster": "C2",
    "clusterName": "Angles in quadrilaterals",
    "question": "In parallelogram ABCD, ∠ABC is \\(24^{\\circ}\\) less than twice ∠DAB. Find ∠BCD.",
    "options": [
      {
        "text": "\\(112^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(112^{\\circ}\\). Found \\(\\angle ABC = 2 × 68 − 24 = 112^{\\circ}\\) and gave it. ∠BCD is opposite ∠DAB, so \\(\\angle BCD = \\angle DAB = 68^{\\circ}\\).",
        "misconceptionId": "G7-WRONGOP:d21-A"
      },
      {
        "text": "\\(68^{\\circ}\\)",
        "correct": true,
        "feedback": "Correct. Let \\(\\angle DAB = x\\): \\(x + (2x − 24) = 180\\), so \\(3x = 204\\) and \\(x = 68\\); ∠BCD is opposite ∠DAB, so it is \\(68^{\\circ}\\)."
      },
      {
        "text": "\\(52^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(52^{\\circ}\\). Read \\(24^{\\circ}\\) less as \\(24^{\\circ}\\) more, \\(x + (2x + 24) = 180\\), so \\(3x = 156\\) and \\(x = 52\\). Less means minus: \\(3x − 24 = 180\\), \\(3x = 204\\) and \\(x = 68\\).",
        "misconceptionId": "G7-SIGN:d21-C"
      },
      {
        "text": "\\(128^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(128^{\\circ}\\). Took the adjacent angles to add to \\(360^{\\circ}\\), \\(x + (2x − 24) = 360\\), so \\(3x = 384\\) and \\(x = 128\\). Adjacent angles of a parallelogram add to \\(180^{\\circ}\\), so \\(x = 68\\).",
        "misconceptionId": "G7-QUADNAME:d21-D"
      }
    ],
    "backward": "No Stage 7 source covers a parallelogram angle given by comparison; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-WRONGOP:d21-A",
        "description": "Chose \\(112^{\\circ}\\)",
        "rootCause": "Wrong Operation Substituted — Found \\(\\angle ABC = 2 × 68 − 24 = 112^{\\circ}\\) and gave it. ∠BCD is opposite ∠DAB, so \\(\\angle BCD = \\angle DAB = 68^{\\circ}\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G7-SIGN:d21-C",
        "description": "Chose \\(52^{\\circ}\\)",
        "rootCause": "Sign Error (Negative Numbers) — Read \\(24^{\\circ}\\) less as \\(24^{\\circ}\\) more, \\(x + (2x + 24) = 180\\), so \\(3x = 156\\) and \\(x = 52\\).",
        "remediation": "Less means minus: \\(3x − 24 = 180\\), \\(3x = 204\\) and \\(x = 68\\)."
      },
      {
        "misconceptionId": "G7-QUADNAME:d21-D",
        "description": "Chose \\(128^{\\circ}\\)",
        "rootCause": "Quadrilateral Named From the Wrong Property (Parallel and Equal Sides) — Took the adjacent angles to add to \\(360^{\\circ}\\), \\(x + (2x − 24) = 360\\), so \\(3x = 384\\) and \\(x = 128\\).",
        "remediation": "Adjacent angles of a parallelogram add to \\(180^{\\circ}\\), so \\(x = 68\\)."
      }
    ]
  },
  {
    "itemId": "d22",
    "order": 22,
    "cluster": "C5",
    "clusterName": "Circles: circumference and pi",
    "question": "\\({\\pi} = \\frac{22}{7}\\). This wire circle is re-bent into a square. Find its side.<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 287.352 276\" width=\"287.352\" height=\"276\" role=\"img\" aria-label=\"A circle; the centre marked O; a radius OA labelled 14 cm.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A circle; the centre marked O; a radius OA labelled 14 cm.</title>\n<circle class=\"circle\" cx=\"138\" cy=\"138\" r=\"78\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"2.5\"/>\n<line class=\"radius\" x1=\"138\" y1=\"138\" x2=\"208.692\" y2=\"105.036\" stroke=\"#bb7125\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<circle class=\"centre\" cx=\"138\" cy=\"138\" r=\"3.5\" fill=\"#1f2937\"/>\n<text class=\"vertex\" x=\"221.652\" y=\"98.992\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">A</text>\n<text class=\"dim-label\" x=\"162.139\" y=\"97.485\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">14 cm</text>\n<text class=\"vertex\" x=\"125.616\" y=\"145.15\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">O</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(22\\) cm",
        "correct": true,
        "feedback": "Correct. The wire is the circumference, \\(C = 2 {\\pi} r = 2 × 22 ÷ 7 × 14 = 88\\) cm; the four equal sides of the square share it, so one side is \\(88 ÷ 4 = 22\\) cm."
      },
      {
        "text": "\\(28\\) cm",
        "correct": false,
        "feedback": "Chose \\(28\\) cm. Doubled the radius, \\(2 × 14 = 28\\), and took the diameter as the side; the side is a quarter of the wire, and the wire is the circumference \\(2 × 22 ÷ 7 × 14 = 88\\) cm, so the side is \\(88 ÷ 4 = 22\\) cm.",
        "misconceptionId": "G7-CIRCLE:d22-B"
      },
      {
        "text": "\\(11\\) cm",
        "correct": false,
        "feedback": "Chose \\(11\\) cm. Wrote \\(2\\) \\({\\pi}\\) \\(r\\) as \\({\\pi}\\) \\(r\\), \\(22 ÷ 7 × 14 = 44\\) and \\(44 ÷ 4 = 11\\), but the wire is twice that, \\(88\\) cm, so one side is \\(88 ÷ 4 = 22\\) cm.",
        "misconceptionId": "G7-DOUBLE:d22-C"
      },
      {
        "text": "\\(21\\) cm",
        "correct": false,
        "feedback": "Chose \\(21\\) cm. Took \\({\\pi}\\) as \\(3\\) and ignored the stated value, \\(2 × 3 × 14 = 84\\) and \\(84 ÷ 4 = 21\\); with \\({\\pi} = \\frac{22}{7}\\) the wire is \\(88\\) cm, so one side is \\(88 ÷ 4 = 22\\) cm.",
        "misconceptionId": "G7-INCOMPLETE:d22-D"
      }
    ],
    "backward": "No Stage 7 source covers a circumference re-formed as the perimeter of a square; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-CIRCLE:d22-B",
        "description": "Chose \\(28\\) cm",
        "rootCause": "Circle Parts Confused (Radius, Diameter, Chord) — Doubled the radius, \\(2 × 14 = 28\\), and took the diameter as the side; the side is a quarter of the wire, and the wire is the circumference \\(2 × 22 ÷ 7 × 14 = 88\\) cm, so the side is \\(88 ÷ 4 = 22\\) cm.",
        "remediation": "A radius runs from the centre to the circle; a diameter goes right across through the centre and is twice the radius, the longest chord; a chord joins two points on the circle; a tangent touches it at one point."
      },
      {
        "misconceptionId": "G7-DOUBLE:d22-C",
        "description": "Chose \\(11\\) cm",
        "rootCause": "Number Counted Twice or Left Out — Wrote \\(2\\) \\({\\pi}\\) \\(r\\) as \\({\\pi}\\) \\(r\\), \\(22 ÷ 7 × 14 = 44\\) and \\(44 ÷ 4 = 11\\), but the wire is twice that, \\(88\\) cm, so one side is \\(88 ÷ 4 = 22\\) cm.",
        "remediation": "Tick each number as you use it, so every number is used exactly once."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:d22-D",
        "description": "Chose \\(21\\) cm",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Took \\({\\pi}\\) as \\(3\\) and ignored the stated value, \\(2 × 3 × 14 = 84\\) and \\(84 ÷ 4 = 21\\); with \\({\\pi} = \\frac{22}{7}\\) the wire is \\(88\\) cm, so one side is \\(88 ÷ 4 = 22\\) cm.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "d23",
    "order": 23,
    "cluster": "C3",
    "clusterName": "Line and rotational symmetry",
    "question": "Quadrilateral ABCD has AC as a line of symmetry. \\(\\angle BAD = 66^{\\circ}\\), \\(\\angle BCD = 138^{\\circ}\\). Find ∠ABC.",
    "options": [
      {
        "text": "\\(156^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(156^{\\circ}\\). Subtracted the two given angles from \\(360^{\\circ}\\) \\((360 − 66 − 138 = 156)\\) and gave the whole remainder as ∠ABC; that remainder is shared by ∠ABC and ∠ADC, which the mirror line makes equal, so \\(\\angle ABC = 156 ÷ 2 = 78\\).",
        "misconceptionId": "G7-LINESYM:d23-A"
      },
      {
        "text": "\\(66^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(66^{\\circ}\\). Took ∠ABC equal to ∠BAD, pairing the wrong angles; the mirror line AC swaps B with D, so \\(\\angle ABC = \\angle ADC\\), and the remainder \\(360 − 66 − 138 = 156\\) is shared to give \\(156 ÷ 2 = 78\\).",
        "misconceptionId": "G7-LINESYM:d23-B"
      },
      {
        "text": "\\(78^{\\circ}\\)",
        "correct": true,
        "feedback": "Correct. The mirror line AC makes ∠ADC equal to ∠ABC, and the four angles add to \\(360^{\\circ}\\): \\(66 + 138 = 204\\), \\(360 − 204 = 156\\) and \\(156 ÷ 2 = 78^{\\circ}\\)."
      },
      {
        "text": "\\(69^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(69^{\\circ}\\). Halved ∠BCD \\((138 ÷ 2 = 69)\\), which is the angle between CA and one side, and read it as ∠ABC; ∠ABC is the angle at B, found from \\(360 − 66 − 138 = 156\\) and \\(156 ÷ 2 = 78\\).",
        "misconceptionId": "G7-TRIHALF:d23-D"
      }
    ],
    "backward": "No Stage 7 source covers a line of symmetry joined to the angle sum of a quadrilateral; new at Stage 8.",
    "forward": "Level 4 D11 asks how many dashed lines of a shape are lines of symmetry.",
    "misconceptions": [
      {
        "misconceptionId": "G7-LINESYM:d23-A",
        "description": "Chose \\(156^{\\circ}\\)",
        "rootCause": "Lines of Symmetry Miscounted (Folds That Match) — Subtracted the two given angles from \\(360^{\\circ}\\) \\((360 − 66 − 138 = 156)\\) and gave the whole remainder as ∠ABC; that remainder is shared by ∠ABC and ∠ADC, which the mirror line makes equal, so \\(\\angle ABC = 156 ÷ 2 = 78\\).",
        "remediation": "A line of symmetry is a fold that lays one half exactly on the other. Test every fold through the centre: a regular polygon with n sides has n lines; a rectangle has 2; a parallelogram has none."
      },
      {
        "misconceptionId": "G7-LINESYM:d23-B",
        "description": "Chose \\(66^{\\circ}\\)",
        "rootCause": "Lines of Symmetry Miscounted (Folds That Match) — Took ∠ABC equal to ∠BAD, pairing the wrong angles; the mirror line AC swaps B with D, so \\(\\angle ABC = \\angle ADC\\), and the remainder \\(360 − 66 − 138 = 156\\) is shared to give \\(156 ÷ 2 = 78\\).",
        "remediation": "A line of symmetry is a fold that lays one half exactly on the other. Test every fold through the centre: a regular polygon with n sides has n lines; a rectangle has 2; a parallelogram has none."
      },
      {
        "misconceptionId": "G7-TRIHALF:d23-D",
        "description": "Chose \\(69^{\\circ}\\)",
        "rootCause": "Triangle Area Not Halved, or Halved Twice — Halved ∠BCD \\((138 ÷ 2 = 69)\\), which is the angle between CA and one side, and read it as ∠ABC; ∠ABC is the angle at B, found from \\(360 − 66 − 138 = 156\\) and \\(156 ÷ 2 = 78\\).",
        "remediation": "A triangle is half of the rectangle with the same base and height: base × height ÷ 2, halving once."
      }
    ]
  },
  {
    "itemId": "d24",
    "order": 24,
    "cluster": "C6",
    "clusterName": "3D shapes",
    "question": "Opposite faces of a die total \\(7\\). Here face a shows \\(2\\), face c shows \\(4\\). What do faces \\(d\\) and \\(f\\) total?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 248 216\" width=\"248\" height=\"216\" role=\"img\" aria-label=\"A flat net made of 6 squares joined edge to edge. Row by row from the top: row 1 has 2 squares in columns 1 to 2; row 2 has 2 squares in columns 2 to 3; row 3 has 2 squares in columns 3 to 4. The faces are labelled with the letters a, b, c, d, e and f, from the top row down, left to right.\" font-family=\"Helvetica, Arial, sans-serif\" data-folds=\"true\">\n<title>A flat net made of 6 squares joined edge to edge. Row by row from the top: row 1 has 2 squares in columns 1 to 2; row 2 has 2 squares in columns 2 to 3; row 3 has 2 squares in columns 3 to 4. The faces are labelled with the letters a, b, c, d, e and f, from the top row down, left to right.</title>\n<polygon class=\"face\" points=\"60,60 92,60 92,92 60,92\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<polygon class=\"face\" points=\"92,60 124,60 124,92 92,92\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<polygon class=\"face\" points=\"92,92 124,92 124,124 92,124\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<polygon class=\"face\" points=\"124,92 156,92 156,124 124,124\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<polygon class=\"face\" points=\"124,124 156,124 156,156 124,156\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<polygon class=\"face\" points=\"156,124 188,124 188,156 156,156\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<text class=\"face-label\" x=\"76\" y=\"76\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\">a</text>\n<text class=\"face-label\" x=\"108\" y=\"76\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\">b</text>\n<text class=\"face-label\" x=\"108\" y=\"108\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\">c</text>\n<text class=\"face-label\" x=\"140\" y=\"108\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\">d</text>\n<text class=\"face-label\" x=\"140\" y=\"140\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\">e</text>\n<text class=\"face-label\" x=\"172\" y=\"140\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\">f</text>\n</svg></div>",
    "options": [
      {
        "text": "faces \\(d\\) and \\(f\\) total \\(6\\)",
        "correct": false,
        "feedback": "Chose faces \\(d\\) and \\(f\\) total \\(6\\). Added the two given numbers, \\(2 + 4 = 6\\), instead of finding the faces opposite them; face \\(d\\) is opposite face a, \\(7 − 2 = 5\\), and face \\(f\\) is opposite face c, \\(7 − 4 = 3\\), so \\(5 + 3 = 8\\).",
        "misconceptionId": "G7-WRONGOP:d24-A"
      },
      {
        "text": "faces \\(d\\) and \\(f\\) total \\(5\\)",
        "correct": false,
        "feedback": "Chose faces \\(d\\) and \\(f\\) total \\(5\\). Found face \\(d\\), \\(7 − 2 = 5\\), and stopped; face \\(f\\) is opposite face c and shows \\(7 − 4 = 3\\), so the total is \\(5 + 3 = 8\\).",
        "misconceptionId": "G7-QUADANGLE:d24-B"
      },
      {
        "text": "faces \\(d\\) and \\(f\\) total \\(14\\)",
        "correct": false,
        "feedback": "Chose faces \\(d\\) and \\(f\\) total \\(14\\). Added the two totals of \\(7\\), \\(7 + 7 = 14\\), instead of taking each given number from \\(7\\); face \\(d\\) shows \\(7 − 2 = 5\\) and face \\(f\\) shows \\(7 − 4 = 3\\), so the total is \\(5 + 3 = 8\\).",
        "misconceptionId": "G7-WRONGOP:d24-C"
      },
      {
        "text": "faces \\(d\\) and \\(f\\) total \\(8\\)",
        "correct": true,
        "feedback": "Correct. In the staircase a, b, c, \\(d\\), e, \\(f\\) each face is opposite the face three steps along, so face \\(d\\) is opposite face a and face \\(f\\) is opposite face c: \\(7 − 2 = 5\\), \\(7 − 4 = 3\\), and \\(5 + 3 = 8\\)."
      }
    ],
    "backward": "No Stage 7 source covers finding the opposite faces in a net and using a total of \\(7\\); new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-WRONGOP:d24-A",
        "description": "Chose faces \\(d\\) and \\(f\\) total \\(6\\)",
        "rootCause": "Wrong Operation Substituted — Added the two given numbers, \\(2 + 4 = 6\\), instead of finding the faces opposite them; face \\(d\\) is opposite face a, \\(7 − 2 = 5\\), and face \\(f\\) is opposite face c, \\(7 − 4 = 3\\), so \\(5 + 3 = 8\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G7-QUADANGLE:d24-B",
        "description": "Chose faces \\(d\\) and \\(f\\) total \\(5\\)",
        "rootCause": "Quadrilateral Angle Sum Misused (Equal Angles and 360) — Found face \\(d\\), \\(7 − 2 = 5\\), and stopped; face \\(f\\) is opposite face c and shows \\(7 − 4 = 3\\), so the total is \\(5 + 3 = 8\\).",
        "remediation": "The angles of a quadrilateral add to 360°. Use the equal angles a shape has (kite, rhombus, parallelogram), then take the known angles from 360°."
      },
      {
        "misconceptionId": "G7-WRONGOP:d24-C",
        "description": "Chose faces \\(d\\) and \\(f\\) total \\(14\\)",
        "rootCause": "Wrong Operation Substituted — Added the two totals of \\(7\\), \\(7 + 7 = 14\\), instead of taking each given number from \\(7\\); face \\(d\\) shows \\(7 − 2 = 5\\) and face \\(f\\) shows \\(7 − 4 = 3\\), so the total is \\(5 + 3 = 8\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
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
    "question": "Read the marks on the diagonals. Which must be true of ABCD?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 305.785 246.885\" width=\"305.785\" height=\"246.885\" role=\"img\" aria-label=\"A quadrilateral ABCD; dashed diagonals AC and BD; each half of AC and BD marked with one tick.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A quadrilateral ABCD; dashed diagonals AC and BD; each half of AC and BD marked with one tick.</title>\n<polygon class=\"quad\" data-names=\"ABCD\" points=\"74.892,172.192 230.892,172.192 230.892,74.692 74.892,74.692\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<line class=\"diagonal\" x1=\"74.892\" y1=\"172.192\" x2=\"230.892\" y2=\"74.692\" stroke=\"#bb7125\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<line class=\"diagonal\" x1=\"230.892\" y1=\"172.192\" x2=\"74.892\" y2=\"74.692\" stroke=\"#bb7125\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<line class=\"diag-tick\" x1=\"111.688\" y1=\"144.29\" x2=\"116.097\" y2=\"151.345\" stroke=\"#4b3317\" stroke-width=\"2\"/>\n<line class=\"diag-tick\" x1=\"189.688\" y1=\"95.54\" x2=\"194.097\" y2=\"102.595\" stroke=\"#4b3317\" stroke-width=\"2\"/>\n<line class=\"diag-tick\" x1=\"189.688\" y1=\"151.345\" x2=\"194.097\" y2=\"144.29\" stroke=\"#4b3317\" stroke-width=\"2\"/>\n<line class=\"diag-tick\" x1=\"111.688\" y1=\"102.595\" x2=\"116.097\" y2=\"95.54\" stroke=\"#4b3317\" stroke-width=\"2\"/>\n<text class=\"vertex\" x=\"65.7\" y=\"181.385\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">A</text>\n<text class=\"vertex\" x=\"240.085\" y=\"181.385\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">B</text>\n<text class=\"vertex\" x=\"240.085\" y=\"65.5\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">C</text>\n<text class=\"vertex\" x=\"65.7\" y=\"65.5\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">D</text>\n</svg></div>",
    "options": [
      {
        "text": "The diagonals cross at right angles, and the sides are all equal",
        "correct": false,
        "feedback": "Chose The diagonals cross at right angles, and the sides are all equal. Read the ticks as marking perpendicular diagonals, as for a rhombus; the ticks only show that each diagonal is bisected, and with no right-angle mark the diagonals need not be perpendicular.",
        "misconceptionId": "G7-QUADNAME:r1-A"
      },
      {
        "text": "The diagonals are equal, but the angles need not be right angles",
        "correct": false,
        "feedback": "Chose The diagonals are equal, but the angles need not be right angles. Saw that the diagonals are equal and did not follow it through; equal diagonals that bisect each other make all four angles right angles.",
        "misconceptionId": "G7-QUADNAME:r1-B"
      },
      {
        "text": "Two pairs of sides are equal, but the diagonals are unequal",
        "correct": false,
        "feedback": "Chose Two pairs of sides are equal, but the diagonals are unequal. Used only the bisected diagonals, which give a parallelogram; the single tick on every half shows that the two diagonals are equal in length.",
        "misconceptionId": "G7-QUADNAME:r1-C"
      },
      {
        "text": "All four angles are right angles, and the sides need not all be equal",
        "correct": true,
        "feedback": "Correct. Each diagonal is bisected, so ABCD is a parallelogram; the single tick on every half shows the diagonals are equal, and a parallelogram with equal diagonals has four right angles, so it is a rectangle whose sides need not all be equal."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for deciding a quadrilateral from the marks on its diagonals.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-QUADNAME:r1-A",
        "description": "Chose The diagonals cross at right angles, and the sides are all equal",
        "rootCause": "Quadrilateral Named From the Wrong Property (Parallel and Equal Sides) — Read the ticks as marking perpendicular diagonals, as for a rhombus; the ticks only show that each diagonal is bisected, and with no right-angle mark the diagonals need not be perpendicular.",
        "remediation": "Trapezium: exactly one pair of parallel sides. Parallelogram: two pairs. Rhombus: four equal sides. Rectangle: four right angles. Square: both. Kite: two pairs of equal sides next to each other."
      },
      {
        "misconceptionId": "G7-QUADNAME:r1-B",
        "description": "Chose The diagonals are equal, but the angles need not be right angles",
        "rootCause": "Quadrilateral Named From the Wrong Property (Parallel and Equal Sides) — Saw that the diagonals are equal and did not follow it through; equal diagonals that bisect each other make all four angles right angles.",
        "remediation": "Trapezium: exactly one pair of parallel sides. Parallelogram: two pairs. Rhombus: four equal sides. Rectangle: four right angles. Square: both. Kite: two pairs of equal sides next to each other."
      },
      {
        "misconceptionId": "G7-QUADNAME:r1-C",
        "description": "Chose Two pairs of sides are equal, but the diagonals are unequal",
        "rootCause": "Quadrilateral Named From the Wrong Property (Parallel and Equal Sides) — Used only the bisected diagonals, which give a parallelogram; the single tick on every half shows that the two diagonals are equal in length.",
        "remediation": "Trapezium: exactly one pair of parallel sides. Parallelogram: two pairs. Rhombus: four equal sides. Rectangle: four right angles. Square: both. Kite: two pairs of equal sides next to each other."
      }
    ]
  },
  {
    "itemId": "r2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Regular polygons",
    "question": "A regular rangoli turns onto itself every \\(90^{\\circ}\\). Which step is first wrong? Step 1: \\(360 ÷ 90 = 4\\), so the order is \\(4\\). Step 2: The order equals the sides, so it has \\(4\\) sides. Step 3: Each side has two ends, so it has \\(4 × 2 = 8\\) mirror lines.",
    "options": [
      {
        "text": "Step 1: \\(360 ÷ 90 = 4\\), so the order is \\(4\\)",
        "correct": false,
        "feedback": "Chose Step 1: \\(360 ÷ 90 = 4\\), so the order is \\(4\\). Gave the angle itself \\((90)\\) as the order; the order counts positions, and the full turn shared into \\(90^{\\circ}\\) steps gives \\(360 ÷ 90 = 4\\), so Step 1 is right.",
        "misconceptionId": "G7-STEP:r2-A"
      },
      {
        "text": "Step 3: each side has two ends, so it has \\(4 × 2 = 8\\) mirror lines",
        "correct": true,
        "feedback": "Correct. A regular polygon has one mirror line for each side, so \\(4\\) sides give \\(4\\) mirror lines, not \\(8\\); Step 3 is the first wrong step."
      },
      {
        "text": "Step 2: the order equals the sides, so it has \\(4\\) sides",
        "correct": false,
        "feedback": "Chose Step 2: the order equals the sides, so it has \\(4\\) sides. Halved the order to find the sides \\((4 ÷ 2 = 2)\\), as if two positions went with each side; the order equals the sides, so \\(4\\) sides is right.",
        "misconceptionId": "G7-ORDERROT:r2-C"
      },
      {
        "text": "No step is wrong: it has \\(8\\) mirror lines",
        "correct": false,
        "feedback": "Chose No step is wrong: it has \\(8\\) mirror lines. Accepted counting a mirror line once for each end \\((4 × 2 = 8)\\); each mirror line is one line, so there are \\(4\\), and Step 3 is wrong.",
        "misconceptionId": "G7-STEP:r2-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the first wrong step in an argument about a regular polygon.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-STEP:r2-A",
        "description": "Chose Step 1: \\(360 ÷ 90 = 4\\), so the order is \\(4\\)",
        "rootCause": "Error Location Misidentified — Gave the angle itself \\((90)\\) as the order; the order counts positions, and the full turn shared into \\(90^{\\circ}\\) steps gives \\(360 ÷ 90 = 4\\), so Step 1 is right.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G7-ORDERROT:r2-C",
        "description": "Chose Step 2: the order equals the sides, so it has \\(4\\) sides",
        "rootCause": "Order of Rotational Symmetry Miscounted (Fits in a Full Turn) — Halved the order to find the sides \\((4 ÷ 2 = 2)\\), as if two positions went with each side; the order equals the sides, so \\(4\\) sides is right.",
        "remediation": "The order counts how many times a shape fits onto itself in one full turn, including the full turn itself: order = 360° ÷ the smallest turn that fits. A shape that fits only after a full turn has order 1."
      },
      {
        "misconceptionId": "G7-STEP:r2-D",
        "description": "Chose No step is wrong: it has \\(8\\) mirror lines",
        "rootCause": "Error Location Misidentified — Accepted counting a mirror line once for each end \\((4 × 2 = 8)\\); each mirror line is one line, so there are \\(4\\), and Step 3 is wrong.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      }
    ]
  },
  {
    "itemId": "r3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Angles in quadrilaterals",
    "question": "In rhombus PQRS, ∠PQR is \\(6^{\\circ}\\) less than half of ∠QRS. Find ∠PSR.",
    "options": [
      {
        "text": "\\(124^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(124^{\\circ}\\). Wrote ∠QRS as half of ∠PQR less \\(6\\), so \\(x + (x ÷ 2 − 6) = 180\\), \\(3x ÷ 2 = 186\\) and \\(x = 124\\). It is ∠PQR that is half of ∠QRS less \\(6\\), so ∠QRS is \\(2x + 12\\), \\(3x = 168\\) and \\(x = 56\\).",
        "misconceptionId": "G7-TRIHALF:r3-A"
      },
      {
        "text": "\\(60^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(60^{\\circ}\\). Left out the \\(6\\) and wrote ∠QRS as \\(2x\\), so \\(x + 2x = 180\\), \\(3x = 180\\) and \\(x = 60\\). With the \\(6\\), ∠QRS is \\(2x + 12\\), so \\(3x + 12 = 180\\), \\(3x = 168\\) and \\(x = 56\\).",
        "misconceptionId": "G7-INCOMPLETE:r3-B"
      },
      {
        "text": "\\(56^{\\circ}\\)",
        "correct": true,
        "feedback": "Correct. Let \\(\\angle PQR = x\\): \\(x + (2x + 12) = 180\\), so \\(3x = 168\\) and \\(x = 56\\); ∠QRS is \\(2x + 12 = 124^{\\circ}\\) and ∠PSR is opposite ∠PQR, so it is \\(56^{\\circ}\\)."
      },
      {
        "text": "\\(118^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(118^{\\circ}\\). Took ∠PQR as twice ∠QRS less \\(6\\), so \\(x = 2(180 − x) − 6\\), \\(3x = 354\\) and \\(x = 118\\). Half means dividing by \\(2\\): ∠QRS is \\(2x + 12\\), so \\(3x = 168\\) and \\(x = 56\\).",
        "misconceptionId": "G7-DOUBLE:r3-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for a parallelogram angle given by comparison.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-TRIHALF:r3-A",
        "description": "Chose \\(124^{\\circ}\\)",
        "rootCause": "Triangle Area Not Halved, or Halved Twice — Wrote ∠QRS as half of ∠PQR less \\(6\\), so \\(x + (x ÷ 2 − 6) = 180\\), \\(3x ÷ 2 = 186\\) and \\(x = 124\\).",
        "remediation": "It is ∠PQR that is half of ∠QRS less \\(6\\), so ∠QRS is \\(2x + 12\\), \\(3x = 168\\) and \\(x = 56\\)."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:r3-B",
        "description": "Chose \\(60^{\\circ}\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Left out the \\(6\\) and wrote ∠QRS as \\(2x\\), so \\(x + 2x = 180\\), \\(3x = 180\\) and \\(x = 60\\).",
        "remediation": "With the \\(6\\), ∠QRS is \\(2x + 12\\), so \\(3x + 12 = 180\\), \\(3x = 168\\) and \\(x = 56\\)."
      },
      {
        "misconceptionId": "G7-DOUBLE:r3-D",
        "description": "Chose \\(118^{\\circ}\\)",
        "rootCause": "Number Counted Twice or Left Out — Took ∠PQR as twice ∠QRS less \\(6\\), so \\(x = 2(180 − x) − 6\\), \\(3x = 354\\) and \\(x = 118\\).",
        "remediation": "Half means dividing by \\(2\\): ∠QRS is \\(2x + 12\\), so \\(3x = 168\\) and \\(x = 56\\)."
      }
    ]
  },
  {
    "itemId": "r4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Circles: circumference and pi",
    "question": "\\({\\pi} = \\frac{22}{7}\\). This ribbon circle is re-laid as an equilateral triangle. Find one side.<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 276 283.434\" width=\"276\" height=\"283.434\" role=\"img\" aria-label=\"A circle; the centre marked O; a radius OA labelled 42 cm.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A circle; the centre marked O; a radius OA labelled 42 cm.</title>\n<circle class=\"circle\" cx=\"138\" cy=\"145.434\" r=\"78\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"2.5\"/>\n<line class=\"radius\" x1=\"138\" y1=\"145.434\" x2=\"99\" y2=\"77.884\" stroke=\"#bb7125\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<circle class=\"centre\" cx=\"138\" cy=\"145.434\" r=\"3.5\" fill=\"#1f2937\"/>\n<text class=\"vertex\" x=\"91.85\" y=\"65.5\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">A</text>\n<text class=\"dim-label\" x=\"147.282\" y=\"95.042\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">42 cm</text>\n<text class=\"vertex\" x=\"145\" y=\"157.5\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">O</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(88\\) cm",
        "correct": true,
        "feedback": "Correct. The ribbon is the circumference, \\(C = 2 {\\pi} r = 2 × 22 ÷ 7 × 42 = 264\\) cm; the three equal sides share it, so one side is \\(264 ÷ 3 = 88\\) cm."
      },
      {
        "text": "\\(132\\) cm",
        "correct": false,
        "feedback": "Chose \\(132\\) cm. Shared the ribbon between two sides, \\(264 ÷ 2 = 132\\), but a triangle has three equal sides, so one side is \\(264 ÷ 3 = 88\\) cm.",
        "misconceptionId": "G7-ORDER:r4-B"
      },
      {
        "text": "\\(264\\) cm",
        "correct": false,
        "feedback": "Chose \\(264\\) cm. Gave the whole ribbon, \\(2 × 22 ÷ 7 × 42 = 264\\), as one side without dividing; the three equal sides share it, so one side is \\(264 ÷ 3 = 88\\) cm.",
        "misconceptionId": "G7-AREAPERIM:r4-C"
      },
      {
        "text": "\\(84\\) cm",
        "correct": false,
        "feedback": "Chose \\(84\\) cm. Took \\({\\pi}\\) as \\(3\\) and ignored the stated value, \\(2 × 3 × 42 = 252\\) and \\(252 ÷ 3 = 84\\), but \\({\\pi} = 22 ÷ 7\\) here, so the ribbon is \\(264\\) cm and one side is \\(264 ÷ 3 = 88\\) cm.",
        "misconceptionId": "G7-INCOMPLETE:r4-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding one side when a circumference is re-formed as the perimeter of a regular shape.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-ORDER:r4-B",
        "description": "Chose \\(132\\) cm",
        "rootCause": "Numbers Compared or Ordered Incorrectly — Shared the ribbon between two sides, \\(264 ÷ 2 = 132\\), but a triangle has three equal sides, so one side is \\(264 ÷ 3 = 88\\) cm.",
        "remediation": "Compare the number of digits first, then the digits place by place from the left."
      },
      {
        "misconceptionId": "G7-AREAPERIM:r4-C",
        "description": "Chose \\(264\\) cm",
        "rootCause": "Area and Perimeter Confused — Gave the whole ribbon, \\(2 × 22 ÷ 7 × 42 = 264\\), as one side without dividing; the three equal sides share it, so one side is \\(264 ÷ 3 = 88\\) cm.",
        "remediation": "Perimeter is the distance round the edge, in cm or m. Area is the space inside, counted in squares, cm² or m²."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:r4-D",
        "description": "Chose \\(84\\) cm",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Took \\({\\pi}\\) as \\(3\\) and ignored the stated value, \\(2 × 3 × 42 = 252\\) and \\(252 ÷ 3 = 84\\), but \\({\\pi} = 22 ÷ 7\\) here, so the ribbon is \\(264\\) cm and one side is \\(264 ÷ 3 = 88\\) cm.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "r5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Line and rotational symmetry",
    "question": "A kite-shaped tile PQRS has PR as a line of symmetry. \\(\\angle QPS = 114^{\\circ}\\), \\(\\angle QRS = 72^{\\circ}\\). Find ∠PQR.",
    "options": [
      {
        "text": "\\(87^{\\circ}\\)",
        "correct": true,
        "feedback": "Correct. The mirror line PR makes ∠PSR equal to ∠PQR, so the two equal angles share what is left of \\(360^{\\circ}\\): \\(114 + 72 = 186\\), \\(360 − 186 = 174\\) and \\(174 ÷ 2 = 87^{\\circ}\\)."
      },
      {
        "text": "\\(174^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(174^{\\circ}\\). Took the two given angles from \\(360^{\\circ}\\) \\((360 − 114 − 72 = 174)\\) and stopped; that leaves the two equal angles together, and the mirror line PR makes \\(\\angle PQR = \\angle PSR\\), so each is \\(174 ÷ 2 = 87\\).",
        "misconceptionId": "G7-LINESYM:r5-B"
      },
      {
        "text": "\\(93^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(93^{\\circ}\\). Averaged the two given angles (\\(114 + 72 = 186\\) and \\(186 ÷ 2 = 93\\)); the equal angles are the two at Q and S, not the two given at P and R, and they share what is left: \\(174 ÷ 2 = 87\\).",
        "misconceptionId": "G7-QUADANGLE:r5-C"
      },
      {
        "text": "\\(108^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(108^{\\circ}\\). Took ∠QRS and ∠PQR as adjacent angles adding to \\(180^{\\circ}\\) \\((180 − 72 = 108)\\); nothing makes them add to \\(180^{\\circ}\\), and the mirror line gives \\(\\angle PQR = \\angle PSR\\), so ∠PQR is \\(174 ÷ 2 = 87\\).",
        "misconceptionId": "G7-LINESYM:r5-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for a line of symmetry joined to the angle sum of a quadrilateral.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-LINESYM:r5-B",
        "description": "Chose \\(174^{\\circ}\\)",
        "rootCause": "Lines of Symmetry Miscounted (Folds That Match) — Took the two given angles from \\(360^{\\circ}\\) \\((360 − 114 − 72 = 174)\\) and stopped; that leaves the two equal angles together, and the mirror line PR makes \\(\\angle PQR = \\angle PSR\\), so each is \\(174 ÷ 2 = 87\\).",
        "remediation": "A line of symmetry is a fold that lays one half exactly on the other. Test every fold through the centre: a regular polygon with n sides has n lines; a rectangle has 2; a parallelogram has none."
      },
      {
        "misconceptionId": "G7-QUADANGLE:r5-C",
        "description": "Chose \\(93^{\\circ}\\)",
        "rootCause": "Quadrilateral Angle Sum Misused (Equal Angles and 360) — Averaged the two given angles (\\(114 + 72 = 186\\) and \\(186 ÷ 2 = 93\\)); the equal angles are the two at Q and S, not the two given at P and R, and they share what is left: \\(174 ÷ 2 = 87\\).",
        "remediation": "The angles of a quadrilateral add to 360°. Use the equal angles a shape has (kite, rhombus, parallelogram), then take the known angles from 360°."
      },
      {
        "misconceptionId": "G7-LINESYM:r5-D",
        "description": "Chose \\(108^{\\circ}\\)",
        "rootCause": "Lines of Symmetry Miscounted (Folds That Match) — Took ∠QRS and ∠PQR as adjacent angles adding to \\(180^{\\circ}\\) \\((180 − 72 = 108)\\); nothing makes them add to \\(180^{\\circ}\\), and the mirror line gives \\(\\angle PQR = \\angle PSR\\), so ∠PQR is \\(174 ÷ 2 = 87\\).",
        "remediation": "A line of symmetry is a fold that lays one half exactly on the other. Test every fold through the centre: a regular polygon with n sides has n lines; a rectangle has 2; a parallelogram has none."
      }
    ]
  },
  {
    "itemId": "r6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "3D shapes",
    "question": "On this ludo die net, opposite faces total \\(7\\). Faces a and \\(d\\) show \\(4\\) and \\(1\\). What do faces c and \\(f\\) total?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 216 248\" width=\"216\" height=\"248\" role=\"img\" aria-label=\"A flat net made of 6 squares joined edge to edge. Row by row from the top: row 1 has 3 squares in columns 1 to 3; row 2 has 1 square in column 2; row 3 has 1 square in column 2; row 4 has 1 square in column 2. The faces are labelled with the letters a, b, c, d, e and f, from the top row down, left to right.\" font-family=\"Helvetica, Arial, sans-serif\" data-folds=\"true\">\n<title>A flat net made of 6 squares joined edge to edge. Row by row from the top: row 1 has 3 squares in columns 1 to 3; row 2 has 1 square in column 2; row 3 has 1 square in column 2; row 4 has 1 square in column 2. The faces are labelled with the letters a, b, c, d, e and f, from the top row down, left to right.</title>\n<polygon class=\"face\" points=\"60,60 92,60 92,92 60,92\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<polygon class=\"face\" points=\"92,60 124,60 124,92 92,92\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<polygon class=\"face\" points=\"124,60 156,60 156,92 124,92\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<polygon class=\"face\" points=\"92,92 124,92 124,124 92,124\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<polygon class=\"face\" points=\"92,124 124,124 124,156 92,156\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<polygon class=\"face\" points=\"92,156 124,156 124,188 92,188\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<text class=\"face-label\" x=\"76\" y=\"76\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\">a</text>\n<text class=\"face-label\" x=\"108\" y=\"76\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\">b</text>\n<text class=\"face-label\" x=\"140\" y=\"76\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\">c</text>\n<text class=\"face-label\" x=\"108\" y=\"108\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\">d</text>\n<text class=\"face-label\" x=\"108\" y=\"140\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\">e</text>\n<text class=\"face-label\" x=\"108\" y=\"172\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\">f</text>\n</svg></div>",
    "options": [
      {
        "text": "faces c and \\(f\\) total \\(5\\)",
        "correct": false,
        "feedback": "Chose faces c and \\(f\\) total \\(5\\). Added the two given numbers, \\(4 + 1 = 5\\), instead of finding the faces opposite them; face c is opposite face a, \\(7 − 4 = 3\\), and face \\(f\\) is opposite face \\(d\\), \\(7 − 1 = 6\\), so \\(3 + 6 = 9\\).",
        "misconceptionId": "G7-WRONGOP:r6-A"
      },
      {
        "text": "faces c and \\(f\\) total \\(9\\)",
        "correct": true,
        "feedback": "Correct. Faces a, b, c lie in a row, so face a is opposite face c; faces b, \\(d\\), e, \\(f\\) form a column of four, so face \\(d\\) is opposite face \\(f\\): \\(7 − 4 = 3\\), \\(7 − 1 = 6\\), and \\(3 + 6 = 9\\)."
      },
      {
        "text": "faces c and \\(f\\) total \\(4\\)",
        "correct": false,
        "feedback": "Chose faces c and \\(f\\) total \\(4\\). Found face c, \\(7 − 4 = 3\\), and copied the given \\(1\\) from face \\(d\\) for face \\(f\\), \\(3 + 1 = 4\\); face \\(f\\) is opposite face \\(d\\) and shows \\(7 − 1 = 6\\), so the total is \\(3 + 6 = 9\\).",
        "misconceptionId": "G7-WRONGOP:r6-C"
      },
      {
        "text": "faces c and \\(f\\) total \\(2\\)",
        "correct": false,
        "feedback": "Chose faces c and \\(f\\) total \\(2\\). Took both given numbers from one \\(7\\), \\(7 − 4 − 1 = 2\\); each given face has its own opposite face, so \\(7 − 4 = 3\\) and \\(7 − 1 = 6\\) are added, \\(3 + 6 = 9\\).",
        "misconceptionId": "G7-WRONGOP:r6-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the opposite face in a net and using a total of \\(7\\).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-WRONGOP:r6-A",
        "description": "Chose faces c and \\(f\\) total \\(5\\)",
        "rootCause": "Wrong Operation Substituted — Added the two given numbers, \\(4 + 1 = 5\\), instead of finding the faces opposite them; face c is opposite face a, \\(7 − 4 = 3\\), and face \\(f\\) is opposite face \\(d\\), \\(7 − 1 = 6\\), so \\(3 + 6 = 9\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G7-WRONGOP:r6-C",
        "description": "Chose faces c and \\(f\\) total \\(4\\)",
        "rootCause": "Wrong Operation Substituted — Found face c, \\(7 − 4 = 3\\), and copied the given \\(1\\) from face \\(d\\) for face \\(f\\), \\(3 + 1 = 4\\); face \\(f\\) is opposite face \\(d\\) and shows \\(7 − 1 = 6\\), so the total is \\(3 + 6 = 9\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G7-WRONGOP:r6-D",
        "description": "Chose faces c and \\(f\\) total \\(2\\)",
        "rootCause": "Wrong Operation Substituted — Took both given numbers from one \\(7\\), \\(7 − 4 − 1 = 2\\); each given face has its own opposite face, so \\(7 − 4 = 3\\) and \\(7 − 1 = 6\\) are added, \\(3 + 6 = 9\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "r7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Quadrilaterals: types and properties",
    "question": "Claim: a parallelogram with perpendicular diagonals has four right angles. Which parallelogram ABCD disproves it?",
    "options": [
      {
        "text": "\\(\\angle ABC = 90^{\\circ}\\), \\(AB = 5\\) cm, \\(BC = 5\\) cm",
        "correct": false,
        "feedback": "Chose \\(\\angle ABC = 90^{\\circ}\\), \\(AB = 5\\) cm, \\(BC = 5\\) cm. Used a shape that meets the condition without asking whether it breaks the conclusion; it is a square with four right angles, so it agrees with the claim.",
        "misconceptionId": "G7-QUADNAME:r7-A"
      },
      {
        "text": "\\(\\angle ABC = 90^{\\circ}\\), \\(AB = 9\\) cm, \\(BC = 4\\) cm",
        "correct": false,
        "feedback": "Chose \\(\\angle ABC = 90^{\\circ}\\), \\(AB = 9\\) cm, \\(BC = 4\\) cm. Took the right angle at B to make the diagonals cross at right angles; this rectangle has unequal sides, so its diagonals are not perpendicular and the condition fails.",
        "misconceptionId": "G7-QUADNAME:r7-B"
      },
      {
        "text": "\\(\\angle ABC = 80^{\\circ}\\), \\(AB = 6\\) cm, \\(BC = 6\\) cm",
        "correct": true,
        "feedback": "Correct. \\(AB = 6\\) cm and \\(BC = 6\\) cm make all four sides equal, so ABCD is a rhombus whose diagonals cross at right angles; \\(\\angle ABC = 80^{\\circ}\\) is not a right angle, so it meets the condition without having four right angles."
      },
      {
        "text": "\\(\\angle ABC = 80^{\\circ}\\), \\(AB = 9\\) cm, \\(BC = 4\\) cm",
        "correct": false,
        "feedback": "Chose \\(\\angle ABC = 80^{\\circ}\\), \\(AB = 9\\) cm, \\(BC = 4\\) cm. Counted the leaning angle as enough to break the claim and did not test the diagonals; the sides are unequal, so they are not perpendicular and the condition fails.",
        "misconceptionId": "G7-COUNT:r7-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for testing a claim about quadrilaterals with a counterexample.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-QUADNAME:r7-A",
        "description": "Chose \\(\\angle ABC = 90^{\\circ}\\), \\(AB = 5\\) cm, \\(BC = 5\\) cm",
        "rootCause": "Quadrilateral Named From the Wrong Property (Parallel and Equal Sides) — Used a shape that meets the condition without asking whether it breaks the conclusion; it is a square with four right angles, so it agrees with the claim.",
        "remediation": "Trapezium: exactly one pair of parallel sides. Parallelogram: two pairs. Rhombus: four equal sides. Rectangle: four right angles. Square: both. Kite: two pairs of equal sides next to each other."
      },
      {
        "misconceptionId": "G7-QUADNAME:r7-B",
        "description": "Chose \\(\\angle ABC = 90^{\\circ}\\), \\(AB = 9\\) cm, \\(BC = 4\\) cm",
        "rootCause": "Quadrilateral Named From the Wrong Property (Parallel and Equal Sides) — Took the right angle at B to make the diagonals cross at right angles; this rectangle has unequal sides, so its diagonals are not perpendicular and the condition fails.",
        "remediation": "Trapezium: exactly one pair of parallel sides. Parallelogram: two pairs. Rhombus: four equal sides. Rectangle: four right angles. Square: both. Kite: two pairs of equal sides next to each other."
      },
      {
        "misconceptionId": "G7-COUNT:r7-D",
        "description": "Chose \\(\\angle ABC = 80^{\\circ}\\), \\(AB = 9\\) cm, \\(BC = 4\\) cm",
        "rootCause": "Counting Off-By-One — Counted the leaning angle as enough to break the claim and did not test the diagonals; the sides are unequal, so they are not perpendicular and the condition fails.",
        "remediation": "Count with a small case first and decide whether the end points are included."
      }
    ]
  },
  {
    "itemId": "r8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Regular polygons",
    "question": "Regular rangoli P turns onto itself every \\(45^{\\circ}\\). Regular rangoli Q has \\(5\\) fewer mirror lines. Find Q's angle of rotation.",
    "options": [
      {
        "text": "an angle of rotation of \\(135^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose an angle of rotation of \\(135^{\\circ}\\). Multiplied P's angle by Q's \\(3\\) mirror lines \\((45 × 3 = 135)\\) instead of sharing the full turn among them; Q has \\(8 − 5 = 3\\) mirror lines, so \\(360 ÷ 3 = 120\\).",
        "misconceptionId": "G7-LINESYM:r8-A"
      },
      {
        "text": "an angle of rotation of \\(45^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose an angle of rotation of \\(45^{\\circ}\\). Gave rangoli P's own angle without using \"\\(5\\) fewer\"; Q has \\(8 − 5 = 3\\) mirror lines, so \\(360 ÷ 3 = 120\\).",
        "misconceptionId": "G7-LINESYM:r8-B"
      },
      {
        "text": "an angle of rotation of \\(72^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose an angle of rotation of \\(72^{\\circ}\\). Took the \\(5\\) fewer as Q's number of mirror lines \\((360 ÷ 5 = 72)\\); \\(5\\) is only how many fewer, and Q has \\(8 − 5 = 3\\), so \\(360 ÷ 3 = 120\\).",
        "misconceptionId": "G7-LINESYM:r8-C"
      },
      {
        "text": "an angle of rotation of \\(120^{\\circ}\\)",
        "correct": true,
        "feedback": "Correct. P has \\(360 ÷ 45 = 8\\) sides, so \\(8\\) mirror lines; Q has \\(8 − 5 = 3\\) mirror lines, so \\(3\\) sides and an angle of rotation of \\(360 ÷ 3 = 120^{\\circ}\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the angle of rotation of a regular polygon from a comparison of mirror lines.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-LINESYM:r8-A",
        "description": "Chose an angle of rotation of \\(135^{\\circ}\\)",
        "rootCause": "Lines of Symmetry Miscounted (Folds That Match) — Multiplied P's angle by Q's \\(3\\) mirror lines \\((45 × 3 = 135)\\) instead of sharing the full turn among them; Q has \\(8 − 5 = 3\\) mirror lines, so \\(360 ÷ 3 = 120\\).",
        "remediation": "A line of symmetry is a fold that lays one half exactly on the other. Test every fold through the centre: a regular polygon with n sides has n lines; a rectangle has 2; a parallelogram has none."
      },
      {
        "misconceptionId": "G7-LINESYM:r8-B",
        "description": "Chose an angle of rotation of \\(45^{\\circ}\\)",
        "rootCause": "Lines of Symmetry Miscounted (Folds That Match) — Gave rangoli P's own angle without using \"\\(5\\) fewer\"; Q has \\(8 − 5 = 3\\) mirror lines, so \\(360 ÷ 3 = 120\\).",
        "remediation": "A line of symmetry is a fold that lays one half exactly on the other. Test every fold through the centre: a regular polygon with n sides has n lines; a rectangle has 2; a parallelogram has none."
      },
      {
        "misconceptionId": "G7-LINESYM:r8-C",
        "description": "Chose an angle of rotation of \\(72^{\\circ}\\)",
        "rootCause": "Lines of Symmetry Miscounted (Folds That Match) — Took the \\(5\\) fewer as Q's number of mirror lines \\((360 ÷ 5 = 72)\\); \\(5\\) is only how many fewer, and Q has \\(8 − 5 = 3\\), so \\(360 ÷ 3 = 120\\).",
        "remediation": "A line of symmetry is a fold that lays one half exactly on the other. Test every fold through the centre: a regular polygon with n sides has n lines; a rectangle has 2; a parallelogram has none."
      }
    ]
  },
  {
    "itemId": "r9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Angles in quadrilaterals",
    "question": "In parallelogram PQRS, \\(\\angle QPR = 25^{\\circ}\\). Find ∠RPS.<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 396.433 272.351\" width=\"396.433\" height=\"272.351\" role=\"img\" aria-label=\"A quadrilateral PQRS; angles marked: 126° at Q; a dashed diagonal PR. The figure is not drawn to scale.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A quadrilateral PQRS; angles marked: 126° at Q; a dashed diagonal PR. The figure is not drawn to scale.</title>\n<polygon class=\"quad\" data-names=\"PQRS\" points=\"77.283,195.268 233.283,195.268 319.149,77.083 163.149,77.083\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<line class=\"diagonal\" x1=\"77.283\" y1=\"195.268\" x2=\"319.149\" y2=\"77.083\" stroke=\"#bb7125\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<path class=\"angle-arc\" d=\"M 249.33 173.182 A 27.3 27.3 0 0 0 205.983 195.268\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2\"/>\n<text stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" class=\"angle-label\" x=\"211.962\" y=\"153.423\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">126°</text>\n<text class=\"vertex\" x=\"65.7\" y=\"201.17\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">P</text>\n<text class=\"vertex\" x=\"239.185\" y=\"206.851\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">Q</text>\n<text class=\"vertex\" x=\"330.733\" y=\"71.181\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">R</text>\n<text class=\"vertex\" x=\"157.248\" y=\"65.5\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">S</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(29^{\\circ}\\)",
        "correct": true,
        "feedback": "Correct. In triangle PQR, with \\(\\angle PQR = 126^{\\circ}\\), \\(\\angle PRQ = 180 − 126 − 25 = 29^{\\circ}\\), and PS ∥ QR makes \\(\\angle RPS = \\angle PRQ = 29^{\\circ}\\) (alternate angles)."
      },
      {
        "text": "\\(25^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(25^{\\circ}\\). Took ∠RPS as equal to ∠QPR. The angle equal to ∠QPR is ∠PRS, since PQ ∥ SR; ∠RPS equals \\(\\angle PRQ = 180 − 126 − 25 = 29^{\\circ}\\).",
        "misconceptionId": "G7-QUADANGLE:r9-B"
      },
      {
        "text": "\\(101^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(101^{\\circ}\\). Subtracted the given angle from the marked \\(126^{\\circ}\\), \\(126 − 25 = 101^{\\circ}\\), as if ∠QPR were part of ∠PQR. The angles of triangle PQR add to \\(180^{\\circ}\\), so \\(\\angle PRQ = 180 − 126 − 25 = 29^{\\circ}\\) and \\(\\angle RPS = 29^{\\circ}\\).",
        "misconceptionId": "G7-OTHER:r9-C"
      },
      {
        "text": "\\(79^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(79^{\\circ}\\). Found \\(\\angle SPQ = 180 − 126 = 54^{\\circ}\\) and added the given angle, \\(54 + 25 = 79^{\\circ}\\). ∠RPS is the rest of ∠SPQ, so subtract: \\(54 − 25 = 29^{\\circ}\\).",
        "misconceptionId": "G7-OTHER:r9-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for a chase from a triangle angle sum to an alternate angle in a parallelogram.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-QUADANGLE:r9-B",
        "description": "Chose \\(25^{\\circ}\\)",
        "rootCause": "Quadrilateral Angle Sum Misused (Equal Angles and 360) — Took ∠RPS as equal to ∠QPR.",
        "remediation": "The angle equal to ∠QPR is ∠PRS, since PQ ∥ SR; ∠RPS equals \\(\\angle PRQ = 180 − 126 − 25 = 29^{\\circ}\\)."
      },
      {
        "misconceptionId": "G7-OTHER:r9-C",
        "description": "Chose \\(101^{\\circ}\\)",
        "rootCause": "Not Yet Grouped (Grade 7) — Subtracted the given angle from the marked \\(126^{\\circ}\\), \\(126 − 25 = 101^{\\circ}\\), as if ∠QPR were part of ∠PQR.",
        "remediation": "The angles of triangle PQR add to \\(180^{\\circ}\\), so \\(\\angle PRQ = 180 − 126 − 25 = 29^{\\circ}\\) and \\(\\angle RPS = 29^{\\circ}\\)."
      },
      {
        "misconceptionId": "G7-OTHER:r9-D",
        "description": "Chose \\(79^{\\circ}\\)",
        "rootCause": "Not Yet Grouped (Grade 7) — Found \\(\\angle SPQ = 180 − 126 = 54^{\\circ}\\) and added the given angle, \\(54 + 25 = 79^{\\circ}\\). ∠RPS is the rest of ∠SPQ, so subtract: \\(54 − 25 = 29^{\\circ}\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "r10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Circles: circumference and pi",
    "question": "\\({\\pi} = \\frac{22}{7}\\). A rangoli border has two equal straight edges and two semicircular ends of radius \\(14\\) cm. Its perimeter is \\(102\\) cm. Find one straight edge.",
    "options": [
      {
        "text": "\\(29\\) cm",
        "correct": false,
        "feedback": "Chose \\(29\\) cm. Used the radius as the diameter for the ends, \\(22 ÷ 7 × 14 = 44\\), then \\(102 − 44 = 58\\) and \\(58 ÷ 2 = 29\\); the ends need the diameter \\(28\\) cm, so they make \\(88\\) cm and one straight edge is \\(7\\) cm.",
        "misconceptionId": "G7-CIRCLE:r10-A"
      },
      {
        "text": "\\(23\\) cm",
        "correct": false,
        "feedback": "Chose \\(23\\) cm. Counted each curved end as straight and as long as its diameter, \\(2 × 28 = 56\\), then \\(102 − 56 = 46\\) and \\(46 ÷ 2 = 23\\); a curved end is half the circle, so the ends make \\(88\\) cm and one straight edge is \\(7\\) cm.",
        "misconceptionId": "G7-CIRCLE:r10-B"
      },
      {
        "text": "\\(7\\) cm",
        "correct": true,
        "feedback": "Correct. The two semicircular ends make one circle, \\(2 × 22 ÷ 7 × 14 = 88\\) cm; the straight edges share the rest, \\(102 − 88 = 14\\) cm, so one straight edge is \\(14 ÷ 2 = 7\\) cm."
      },
      {
        "text": "\\(9\\) cm",
        "correct": false,
        "feedback": "Chose \\(9\\) cm. Took \\({\\pi}\\) as \\(3\\) and ignored the stated value, \\(3 × 28 = 84\\), then \\(102 − 84 = 18\\) and \\(18 ÷ 2 = 9\\); with \\({\\pi} = \\frac{22}{7}\\) the ends make \\(88\\) cm, so one straight edge is \\(7\\) cm.",
        "misconceptionId": "G7-FACECOUNT:r10-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding a straight side from the perimeter of a track.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-CIRCLE:r10-A",
        "description": "Chose \\(29\\) cm",
        "rootCause": "Circle Parts Confused (Radius, Diameter, Chord) — Used the radius as the diameter for the ends, \\(22 ÷ 7 × 14 = 44\\), then \\(102 − 44 = 58\\) and \\(58 ÷ 2 = 29\\); the ends need the diameter \\(28\\) cm, so they make \\(88\\) cm and one straight edge is \\(7\\) cm.",
        "remediation": "A radius runs from the centre to the circle; a diameter goes right across through the centre and is twice the radius, the longest chord; a chord joins two points on the circle; a tangent touches it at one point."
      },
      {
        "misconceptionId": "G7-CIRCLE:r10-B",
        "description": "Chose \\(23\\) cm",
        "rootCause": "Circle Parts Confused (Radius, Diameter, Chord) — Counted each curved end as straight and as long as its diameter, \\(2 × 28 = 56\\), then \\(102 − 56 = 46\\) and \\(46 ÷ 2 = 23\\); a curved end is half the circle, so the ends make \\(88\\) cm and one straight edge is \\(7\\) cm.",
        "remediation": "A radius runs from the centre to the circle; a diameter goes right across through the centre and is twice the radius, the longest chord; a chord joins two points on the circle; a tangent touches it at one point."
      },
      {
        "misconceptionId": "G7-FACECOUNT:r10-D",
        "description": "Chose \\(9\\) cm",
        "rootCause": "Faces of a Cuboid Miscounted (Surface Area) — Took \\({\\pi}\\) as \\(3\\) and ignored the stated value, \\(3 × 28 = 84\\), then \\(102 − 84 = 18\\) and \\(18 ÷ 2 = 9\\); with \\({\\pi} = \\frac{22}{7}\\) the ends make \\(88\\) cm, so one straight edge is \\(7\\) cm.",
        "remediation": "A cuboid has 6 faces in 3 equal pairs; a closed cube has 6 equal faces. List every pair before adding, and leave out only faces that are hidden or missing."
      }
    ]
  },
  {
    "itemId": "r11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Line and rotational symmetry",
    "question": "ABCD is an isosceles trapezium, AB ∥ CD. \\(\\angle DAB = 70^{\\circ}\\). Does a half turn fit, and why?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 308.699 273.92\" width=\"308.699\" height=\"273.92\" role=\"img\" aria-label=\"A trapezium ABCD with four sides; a dashed line through the midpoint of AB and the midpoint of CD.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A trapezium ABCD with four sides; a dashed line through the midpoint of AB and the midpoint of CD.</title>\n<polygon class=\"shape\" data-names=\"ABCD\" points=\"76.349,190.52 232.349,190.52 193.349,83.4 115.349,83.4\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<line class=\"mirror\" x1=\"154.349\" y1=\"213.92\" x2=\"154.349\" y2=\"60\" stroke=\"#bb7125\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<text class=\"vertex\" x=\"65.7\" y=\"197.976\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">A</text>\n<text class=\"vertex\" x=\"242.999\" y=\"197.976\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">B</text>\n<text class=\"vertex\" x=\"200.805\" y=\"72.751\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">C</text>\n<text class=\"vertex\" x=\"107.893\" y=\"72.751\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">D</text>\n</svg></div>",
    "options": [
      {
        "text": "Yes: \\(\\angle ABC = 70^{\\circ}\\), equal to ∠DAB",
        "correct": false,
        "feedback": "Chose Yes: \\(\\angle ABC = 70^{\\circ}\\), equal to ∠DAB. Compared ∠DAB with ∠ABC, the pair the mirror line makes equal, as if that were the half-turn test; a half turn compares opposite angles, ∠DAB with ∠BCD, which are \\(70^{\\circ}\\) and \\(110^{\\circ}\\), so it does not fit.",
        "misconceptionId": "G7-LINESYM:r11-A"
      },
      {
        "text": "No: \\(\\angle BCD = 110^{\\circ}\\) but \\(\\angle DAB = 70^{\\circ}\\)",
        "correct": true,
        "feedback": "Correct. The mirror line swaps A with B, so \\(\\angle ABC = 70^{\\circ}\\); the four angles add to \\(360^{\\circ}\\), so \\(360 − 70 − 70 = 220\\) and \\(\\angle BCD = 220 ÷ 2 = 110^{\\circ}\\). A half turn would put ∠DAB onto ∠BCD, so they must be equal; \\(70^{\\circ}\\) and \\(110^{\\circ}\\) differ, so it does not fit."
      },
      {
        "text": "Yes: it has \\(4\\) sides, so it fits in \\(4\\) positions",
        "correct": false,
        "feedback": "Chose Yes: it has \\(4\\) sides, so it fits in \\(4\\) positions. Took the number of sides as the order of rotation; a half turn needs \\(\\angle DAB = \\angle BCD\\), and \\(70^{\\circ}\\) and \\(110^{\\circ}\\) differ, so it fits in \\(1\\) position only.",
        "misconceptionId": "G7-ORDERROT:r11-C"
      },
      {
        "text": "No: \\(\\angle BCD = 145^{\\circ}\\) but \\(\\angle DAB = 70^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose No: \\(\\angle BCD = 145^{\\circ}\\) but \\(\\angle DAB = 70^{\\circ}\\). Took only ∠DAB from \\(360^{\\circ}\\) \\((360 − 70 = 290)\\) and halved it \\((290 ÷ 2 = 145)\\), leaving out ∠ABC; the mirror line makes \\(\\angle ABC = 70^{\\circ}\\), so \\(360 − 70 − 70 = 220\\) and \\(\\angle BCD = 220 ÷ 2 = 110^{\\circ}\\).",
        "misconceptionId": "G7-LINESYM:r11-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for deciding whether a half turn fits from the angles of a shape with a mirror line.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-LINESYM:r11-A",
        "description": "Chose Yes: \\(\\angle ABC = 70^{\\circ}\\), equal to ∠DAB",
        "rootCause": "Lines of Symmetry Miscounted (Folds That Match) — Compared ∠DAB with ∠ABC, the pair the mirror line makes equal, as if that were the half-turn test; a half turn compares opposite angles, ∠DAB with ∠BCD, which are \\(70^{\\circ}\\) and \\(110^{\\circ}\\), so it does not fit.",
        "remediation": "A line of symmetry is a fold that lays one half exactly on the other. Test every fold through the centre: a regular polygon with n sides has n lines; a rectangle has 2; a parallelogram has none."
      },
      {
        "misconceptionId": "G7-ORDERROT:r11-C",
        "description": "Chose Yes: it has \\(4\\) sides, so it fits in \\(4\\) positions",
        "rootCause": "Order of Rotational Symmetry Miscounted (Fits in a Full Turn) — Took the number of sides as the order of rotation; a half turn needs \\(\\angle DAB = \\angle BCD\\), and \\(70^{\\circ}\\) and \\(110^{\\circ}\\) differ, so it fits in \\(1\\) position only.",
        "remediation": "The order counts how many times a shape fits onto itself in one full turn, including the full turn itself: order = 360° ÷ the smallest turn that fits. A shape that fits only after a full turn has order 1."
      },
      {
        "misconceptionId": "G7-LINESYM:r11-D",
        "description": "Chose No: \\(\\angle BCD = 145^{\\circ}\\) but \\(\\angle DAB = 70^{\\circ}\\)",
        "rootCause": "Lines of Symmetry Miscounted (Folds That Match) — Took only ∠DAB from \\(360^{\\circ}\\) \\((360 − 70 = 290)\\) and halved it \\((290 ÷ 2 = 145)\\), leaving out ∠ABC; the mirror line makes \\(\\angle ABC = 70^{\\circ}\\), so \\(360 − 70 − 70 = 220\\) and \\(\\angle BCD = 220 ÷ 2 = 110^{\\circ}\\).",
        "remediation": "A line of symmetry is a fold that lays one half exactly on the other. Test every fold through the centre: a regular polygon with n sides has n lines; a rectangle has 2; a parallelogram has none."
      }
    ]
  },
  {
    "itemId": "r12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "3D shapes",
    "question": "Which is the least number of cubes that give these three views?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 443.96 256\" width=\"443.96\" height=\"256\" role=\"img\" aria-label=\"A stack of unit cubes on a base grid of 3 rows by 2 columns is shown by its views. The front is the short side of the base grid, the side that is 2 cubes wide. The front view, looking at the stack from the front, is a grid 2 squares wide and 3 high; from the left, the columns have 3 and 2 shaded squares, each starting at the bottom. The side view, looking from the right-hand side so that the front is on the left, is a grid 3 squares wide and 3 high; from the left, the columns have 3, 3 and 2 shaded squares, each starting at the bottom. The top view, looking down from above with the front at the bottom of the picture, is a grid of 3 rows by 2 columns; shaded squares by row, counting squares from the left: back row: squares 1 and 2; row 2 from the back: squares 1 and 2; front row: squares 1 and 2.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A stack of unit cubes on a base grid of 3 rows by 2 columns is shown by its views. The front is the short side of the base grid, the side that is 2 cubes wide. The front view, looking at the stack from the front, is a grid 2 squares wide and 3 high; from the left, the columns have 3 and 2 shaded squares, each starting at the bottom. The side view, looking from the right-hand side so that the front is on the left, is a grid 3 squares wide and 3 high; from the left, the columns have 3, 3 and 2 shaded squares, each starting at the bottom. The top view, looking down from above with the front at the bottom of the picture, is a grid of 3 rows by 2 columns; shaded squares by row, counting squares from the left: back row: squares 1 and 2; row 2 from the back: squares 1 and 2; front row: squares 1 and 2.</title>\n<text class=\"view-title\" x=\"101.19\" y=\"73\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\">Front view</text>\n<rect class=\"view-cell\" data-view=\"front\" x=\"73.19\" y=\"86\" width=\"28\" height=\"28\" fill=\"#c0b8ae\" stroke=\"#4b3317\" stroke-width=\"2\"/>\n<rect class=\"view-cell\" data-view=\"front\" x=\"101.19\" y=\"86\" width=\"28\" height=\"28\" fill=\"none\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<rect class=\"view-cell\" data-view=\"front\" x=\"73.19\" y=\"114\" width=\"28\" height=\"28\" fill=\"#c0b8ae\" stroke=\"#4b3317\" stroke-width=\"2\"/>\n<rect class=\"view-cell\" data-view=\"front\" x=\"101.19\" y=\"114\" width=\"28\" height=\"28\" fill=\"#c0b8ae\" stroke=\"#4b3317\" stroke-width=\"2\"/>\n<rect class=\"view-cell\" data-view=\"front\" x=\"73.19\" y=\"142\" width=\"28\" height=\"28\" fill=\"#c0b8ae\" stroke=\"#4b3317\" stroke-width=\"2\"/>\n<rect class=\"view-cell\" data-view=\"front\" x=\"101.19\" y=\"142\" width=\"28\" height=\"28\" fill=\"#c0b8ae\" stroke=\"#4b3317\" stroke-width=\"2\"/>\n<text class=\"view-title\" x=\"230.38\" y=\"73\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\">Side view</text>\n<rect class=\"view-cell\" data-view=\"side\" x=\"188.38\" y=\"86\" width=\"28\" height=\"28\" fill=\"#c0b8ae\" stroke=\"#4b3317\" stroke-width=\"2\"/>\n<rect class=\"view-cell\" data-view=\"side\" x=\"216.38\" y=\"86\" width=\"28\" height=\"28\" fill=\"#c0b8ae\" stroke=\"#4b3317\" stroke-width=\"2\"/>\n<rect class=\"view-cell\" data-view=\"side\" x=\"244.38\" y=\"86\" width=\"28\" height=\"28\" fill=\"none\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<rect class=\"view-cell\" data-view=\"side\" x=\"188.38\" y=\"114\" width=\"28\" height=\"28\" fill=\"#c0b8ae\" stroke=\"#4b3317\" stroke-width=\"2\"/>\n<rect class=\"view-cell\" data-view=\"side\" x=\"216.38\" y=\"114\" width=\"28\" height=\"28\" fill=\"#c0b8ae\" stroke=\"#4b3317\" stroke-width=\"2\"/>\n<rect class=\"view-cell\" data-view=\"side\" x=\"244.38\" y=\"114\" width=\"28\" height=\"28\" fill=\"#c0b8ae\" stroke=\"#4b3317\" stroke-width=\"2\"/>\n<rect class=\"view-cell\" data-view=\"side\" x=\"188.38\" y=\"142\" width=\"28\" height=\"28\" fill=\"#c0b8ae\" stroke=\"#4b3317\" stroke-width=\"2\"/>\n<rect class=\"view-cell\" data-view=\"side\" x=\"216.38\" y=\"142\" width=\"28\" height=\"28\" fill=\"#c0b8ae\" stroke=\"#4b3317\" stroke-width=\"2\"/>\n<rect class=\"view-cell\" data-view=\"side\" x=\"244.38\" y=\"142\" width=\"28\" height=\"28\" fill=\"#c0b8ae\" stroke=\"#4b3317\" stroke-width=\"2\"/>\n<text class=\"view-title\" x=\"351.17\" y=\"73\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\">Top view</text>\n<rect class=\"view-cell\" data-view=\"top\" x=\"323.17\" y=\"86\" width=\"28\" height=\"28\" fill=\"#c0b8ae\" stroke=\"#4b3317\" stroke-width=\"2\"/>\n<rect class=\"view-cell\" data-view=\"top\" x=\"351.17\" y=\"86\" width=\"28\" height=\"28\" fill=\"#c0b8ae\" stroke=\"#4b3317\" stroke-width=\"2\"/>\n<rect class=\"view-cell\" data-view=\"top\" x=\"323.17\" y=\"114\" width=\"28\" height=\"28\" fill=\"#c0b8ae\" stroke=\"#4b3317\" stroke-width=\"2\"/>\n<rect class=\"view-cell\" data-view=\"top\" x=\"351.17\" y=\"114\" width=\"28\" height=\"28\" fill=\"#c0b8ae\" stroke=\"#4b3317\" stroke-width=\"2\"/>\n<rect class=\"view-cell\" data-view=\"top\" x=\"323.17\" y=\"142\" width=\"28\" height=\"28\" fill=\"#c0b8ae\" stroke=\"#4b3317\" stroke-width=\"2\"/>\n<rect class=\"view-cell\" data-view=\"top\" x=\"351.17\" y=\"142\" width=\"28\" height=\"28\" fill=\"#c0b8ae\" stroke=\"#4b3317\" stroke-width=\"2\"/>\n<text class=\"edge-label\" x=\"351.17\" y=\"182\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\">front</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(14\\) cubes",
        "correct": false,
        "feedback": "Chose \\(14\\) cubes. Found the most cubes, not the fewest, by filling every tower to the full height its column and row allow, \\(2 + 3 + 3 + 2 + 2 + 2 = 14\\).",
        "misconceptionId": "G7-STACK:r12-A"
      },
      {
        "text": "\\(6\\) cubes",
        "correct": false,
        "feedback": "Chose \\(6\\) cubes. Counted the \\(6\\) shaded squares of the top view as one cube each; but the views show towers \\(3\\) cubes tall.",
        "misconceptionId": "G7-VIEWNET:r12-B"
      },
      {
        "text": "\\(8\\) cubes",
        "correct": false,
        "feedback": "Chose \\(8\\) cubes. Added the heights shown in the side view, \\(3 + 3 + 2 = 8\\), but cubes of a shorter tower in a row are hidden behind the tallest one.",
        "misconceptionId": "G7-VIEWNET:r12-C"
      },
      {
        "text": "\\(11\\) cubes",
        "correct": true,
        "feedback": "Correct. The top view shows \\(6\\) towers. The side view needs \\(3\\) in the front and middle rows and only the left column can reach \\(3\\), so those towers are \\(3\\); the back row needs a \\(2\\), which the right column also needs; the other three towers are \\(1\\): \\(3 + 3 + 2 + 1 + 1 + 1 = 11\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the fewest cubes in a stack from its views.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-STACK:r12-A",
        "description": "Chose \\(14\\) cubes",
        "rootCause": "Stack Count From Views Misjudged (3D Solid Shapes) — Found the most cubes, not the fewest, by filling every tower to the full height its column and row allow, \\(2 + 3 + 3 + 2 + 2 + 2 = 14\\).",
        "remediation": "Each tower shows in the top view once; its height comes from the front and side views. The fewest blocks fill only what the views force."
      },
      {
        "misconceptionId": "G7-VIEWNET:r12-B",
        "description": "Chose \\(6\\) cubes",
        "rootCause": "View or Net Misread (3D Shapes) — Counted the \\(6\\) shaded squares of the top view as one cube each; but the views show towers \\(3\\) cubes tall.",
        "remediation": "A top view looks straight down and shows only what faces up; a front view shows length and height. A cube's net has exactly 6 squares that fold onto 6 different faces."
      },
      {
        "misconceptionId": "G7-VIEWNET:r12-C",
        "description": "Chose \\(8\\) cubes",
        "rootCause": "View or Net Misread (3D Shapes) — Added the heights shown in the side view, \\(3 + 3 + 2 = 8\\), but cubes of a shorter tower in a row are hidden behind the tallest one.",
        "remediation": "A top view looks straight down and shows only what faces up; a front view shows length and height. A cube's net has exactly 6 squares that fold onto 6 different faces."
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
  title: "Quadrilaterals, Polygons, Circles and 3D Shapes — Synthesis",
  subtitle: "Grade 7 · Level 3 · Synthesis",
  description: "Quadrilaterals and their properties, angles in quadrilaterals, line and rotational symmetry, regular polygons, circles, circumference and pi, and 3D shapes — warm-up, diagnostic, and spaced recheck for synthesis.",
  clusterNames: CLUSTER_NAMES,
  gateReviewHTML: "<p><strong>Warm-up done.</strong> This level joins ideas together: working back from an output to the input it came from, working back from a result, joining two ideas in one question, judging whether a statement is true, and finding the first wrong step in someone's working. Many join two, so write your working before you choose. It is untimed. In this chapter points, corners and shapes are named with capital letters, an angle is written with three letters or the sign ∠ and its size in degrees, a length is written in centimetres, and the letter x stands for a number. Where a question uses π, the question gives its value. Some questions show a picture of a shape, a circle, a net or a stack of cubes. A picture marked as not drawn to scale must not be measured. Multiplication between numbers is written × and division ÷.</p><p>You will meet all six topics, mixed together. Take your time.</p>",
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
