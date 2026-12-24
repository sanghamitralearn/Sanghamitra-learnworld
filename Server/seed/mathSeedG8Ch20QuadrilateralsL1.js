// Quadrilaterals — Grade 8, Level 1 (Core Fluency).
// Warm-up, diagnostic and spaced recheck items, converted from
// ch20-quadrilaterals-level-1.json (v4 text bank) by seed/tools/convertG8Json.js.
// Run with: node seed/mathSeedG8Ch20QuadrilateralsL1.js
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const MathChapter = require('../model/MathChapter');
const MathQuestion = require('../model/MathQuestion');

const GRADE = "grade-8";
const GRADE_LABEL = "Grade 8";
const CHAPTER_SLUG = "ch-20-quadrilaterals";
const CHAPTER_NAME = "Quadrilaterals";
const LEVEL = 1;

const CLUSTER_NAMES = {
  "C1": "Family and hierarchy",
  "C2": "Angles and sides",
  "C3": "Diagonals",
  "C4": "How many measurements fix a quadrilateral",
  "C5": "Constructions, described",
  "C6": "Congruent, similar and symmetric quadrilaterals"
};

const warmupItems = [
  {
    "itemId": "w1",
    "order": 1,
    "cluster": "C1",
    "clusterName": "Family and hierarchy",
    "question": "Quadrilateral WXYZ has two pairs of parallel sides. Which ONE of these names must it have?",
    "options": [
      {
        "text": "rectangle WXYZ",
        "correct": false,
        "feedback": "Chose rectangle WXYZ. Took parallel opposite sides as enough to make every corner a right angle. Two pairs of parallel sides say nothing about the angles, and a parallelogram with angles \\(70^{\\circ}\\) and \\(110^{\\circ}\\) has no right angle.",
        "misconceptionId": "G8-POLYNAME:w1-A"
      },
      {
        "text": "rhombus WXYZ",
        "correct": false,
        "feedback": "Chose rhombus WXYZ. Read parallel sides as equal sides. A parallelogram with sides \\(8\\) cm and \\(5\\) cm has two pairs of parallel sides and its sides are not all equal, so the name rhombus is not forced.",
        "misconceptionId": "G8-QUADNAME:w1-B"
      },
      {
        "text": "parallelogram WXYZ",
        "correct": true,
        "feedback": "Correct. A quadrilateral with two pairs of parallel sides is a parallelogram, so WXYZ must be a parallelogram."
      },
      {
        "text": "kite WXYZ",
        "correct": false,
        "feedback": "Chose kite WXYZ. Mixed up parallel opposite sides with the equal adjacent sides that mark a kite. A parallelogram with sides \\(8\\) cm and \\(5\\) cm has two pairs of parallel sides and no equal adjacent sides, so kite is not forced.",
        "misconceptionId": "G8-QUADNAME:w1-D"
      }
    ],
    "retryHint": "Ask what each name is built from: parallel sides, equal sides, right angles or equal adjacent sides. Then match the one thing the stem tells you.",
    "backward": "Stage 8 8Gg.01, the hierarchy of quadrilaterals.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-POLYNAME:w1-A",
        "description": "Chose rectangle WXYZ",
        "rootCause": "Polygon Named by the Wrong Number of Sides — Took parallel opposite sides as enough to make every corner a right angle.",
        "remediation": "Two pairs of parallel sides say nothing about the angles, and a parallelogram with angles \\(70^{\\circ}\\) and \\(110^{\\circ}\\) has no right angle."
      },
      {
        "misconceptionId": "G8-QUADNAME:w1-B",
        "description": "Chose rhombus WXYZ",
        "rootCause": "Quadrilateral Named From the Wrong Property (Parallel and Equal Sides) — Read parallel sides as equal sides.",
        "remediation": "A parallelogram with sides \\(8\\) cm and \\(5\\) cm has two pairs of parallel sides and its sides are not all equal, so the name rhombus is not forced."
      },
      {
        "misconceptionId": "G8-QUADNAME:w1-D",
        "description": "Chose kite WXYZ",
        "rootCause": "Quadrilateral Named From the Wrong Property (Parallel and Equal Sides) — Mixed up parallel opposite sides with the equal adjacent sides that mark a kite.",
        "remediation": "A parallelogram with sides \\(8\\) cm and \\(5\\) cm has two pairs of parallel sides and no equal adjacent sides, so kite is not forced."
      }
    ]
  },
  {
    "itemId": "w2",
    "order": 2,
    "cluster": "C2",
    "clusterName": "Angles and sides",
    "question": "A quadrilateral signboard has three angles of \\(100^{\\circ}\\), \\(120^{\\circ}\\) and \\(115^{\\circ}\\). What is the fourth angle?",
    "options": [
      {
        "text": "\\(155^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(155^{\\circ}\\). Took the four angles to total \\(180^{\\circ}\\) and found the difference, \\(335^{\\circ} − 180^{\\circ} = 155^{\\circ}\\), but the four angles of a quadrilateral total \\(360^{\\circ}\\). The fourth angle is \\(360^{\\circ} − 335^{\\circ} = 25^{\\circ}\\).",
        "misconceptionId": "G8-QUADNAME:w2-A"
      },
      {
        "text": "\\(25^{\\circ}\\)",
        "correct": true,
        "feedback": "Correct. The three angles add to \\(100^{\\circ} + 120^{\\circ} + 115^{\\circ} = 335^{\\circ}\\), and all four angles total \\(360^{\\circ}\\), so the fourth angle is \\(360^{\\circ} − 335^{\\circ} = 25^{\\circ}\\)."
      },
      {
        "text": "\\(140^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(140^{\\circ}\\). Subtracted only two of the angles, \\(360^{\\circ} − 100^{\\circ} − 120^{\\circ} = 140^{\\circ}\\), and left the \\(115^{\\circ}\\) angle out. All three given angles are taken away: \\(360^{\\circ} − 335^{\\circ} = 25^{\\circ}\\).",
        "misconceptionId": "G8-INCOMPLETE:w2-C"
      },
      {
        "text": "\\(90^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(90^{\\circ}\\). Shared the total equally, \\(360^{\\circ} ÷ 4 = 90^{\\circ}\\), as if every angle were a right angle. Three angles are given and none is \\(90^{\\circ}\\), so the fourth is \\(360^{\\circ} − 335^{\\circ} = 25^{\\circ}\\).",
        "misconceptionId": "G8-RIGHTASSUME:w2-D"
      }
    ],
    "retryHint": "Add the three angles you are given, then work out how much more is needed to reach the total that all four angles make.",
    "backward": "Stage 7 7Gg.11, the angle sum of a quadrilateral.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-QUADNAME:w2-A",
        "description": "Chose \\(155^{\\circ}\\)",
        "rootCause": "Quadrilateral Named From the Wrong Property (Parallel and Equal Sides) — Took the four angles to total \\(180^{\\circ}\\) and found the difference, \\(335^{\\circ} − 180^{\\circ} = 155^{\\circ}\\), but the four angles of a quadrilateral total \\(360^{\\circ}\\).",
        "remediation": "The fourth angle is \\(360^{\\circ} − 335^{\\circ} = 25^{\\circ}\\)."
      },
      {
        "misconceptionId": "G8-INCOMPLETE:w2-C",
        "description": "Chose \\(140^{\\circ}\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Subtracted only two of the angles, \\(360^{\\circ} − 100^{\\circ} − 120^{\\circ} = 140^{\\circ}\\), and left the \\(115^{\\circ}\\) angle out.",
        "remediation": "All three given angles are taken away: \\(360^{\\circ} − 335^{\\circ} = 25^{\\circ}\\)."
      },
      {
        "misconceptionId": "G8-RIGHTASSUME:w2-D",
        "description": "Chose \\(90^{\\circ}\\)",
        "rootCause": "Right Angle Taken Where None Is Given (Angle Total) — Shared the total equally, \\(360^{\\circ} ÷ 4 = 90^{\\circ}\\), as if every angle were a right angle.",
        "remediation": "Three angles are given and none is \\(90^{\\circ}\\), so the fourth is \\(360^{\\circ} − 335^{\\circ} = 25^{\\circ}\\)."
      }
    ]
  },
  {
    "itemId": "w3",
    "order": 3,
    "cluster": "C3",
    "clusterName": "Diagonals",
    "question": "A diagonal is drawn from corner A of quadrilateral ABCD to the opposite corner C. How many triangles does this one diagonal make?",
    "options": [
      {
        "text": "\\(2\\) triangles",
        "correct": true,
        "feedback": "Correct. The diagonal AC cuts ABCD into triangle ABC and triangle ACD, and \\(1 + 1 = 2\\) triangles."
      },
      {
        "text": "\\(4\\) triangles",
        "correct": false,
        "feedback": "Chose \\(4\\) triangles. Counted one triangle for each of the \\(4\\) sides of the quadrilateral instead of looking at the single diagonal. The diagonal AC splits ABCD into triangle ABC and triangle ACD, so there are \\(2\\) triangles.",
        "misconceptionId": "G8-QUADNAME:w3-B"
      },
      {
        "text": "\\(3\\) triangles",
        "correct": false,
        "feedback": "Chose \\(3\\) triangles. Counted triangle ABC and triangle ACD and then counted the whole quadrilateral as a third piece. The whole shape has four sides, so only the \\(2\\) triangles on either side of AC count.",
        "misconceptionId": "G8-QUADNAME:w3-C"
      },
      {
        "text": "\\(1\\) triangle",
        "correct": false,
        "feedback": "Chose \\(1\\) triangle. Stopped after finding triangle ABC and forgot the triangle on the other side of the diagonal. The diagonal AC also makes triangle ACD, so there are \\(2\\) triangles.",
        "misconceptionId": "G8-REARRANGE:w3-D"
      }
    ],
    "retryHint": "Sketch a quadrilateral, draw the diagonal from A to C, and count the separate pieces on each side of it.",
    "backward": "Extended here beyond Stage 9; no Stage 7, \\(8\\) or \\(9\\) objective covers splitting a quadrilateral by a diagonal.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-QUADNAME:w3-B",
        "description": "Chose \\(4\\) triangles",
        "rootCause": "Quadrilateral Named From the Wrong Property (Parallel and Equal Sides) — Counted one triangle for each of the \\(4\\) sides of the quadrilateral instead of looking at the single diagonal.",
        "remediation": "The diagonal AC splits ABCD into triangle ABC and triangle ACD, so there are \\(2\\) triangles."
      },
      {
        "misconceptionId": "G8-QUADNAME:w3-C",
        "description": "Chose \\(3\\) triangles",
        "rootCause": "Quadrilateral Named From the Wrong Property (Parallel and Equal Sides) — Counted triangle ABC and triangle ACD and then counted the whole quadrilateral as a third piece.",
        "remediation": "The whole shape has four sides, so only the \\(2\\) triangles on either side of AC count."
      },
      {
        "misconceptionId": "G8-REARRANGE:w3-D",
        "description": "Chose \\(1\\) triangle",
        "rootCause": "Inverse Operations Applied in Wrong Order — Stopped after finding triangle ABC and forgot the triangle on the other side of the diagonal.",
        "remediation": "The diagonal AC also makes triangle ACD, so there are \\(2\\) triangles."
      }
    ]
  },
  {
    "itemId": "w4",
    "order": 4,
    "cluster": "C4",
    "clusterName": "How many measurements fix a quadrilateral",
    "question": "A brace AC is fixed across a four-rod frame ABCD. Which rods, with the brace, make the triangle that has corner B?",
    "options": [
      {
        "text": "Rods CD and DA, with the brace AC",
        "correct": false,
        "feedback": "Chose Rods CD and DA, with the brace AC. Took the triangle on the other side of the brace, the one with corner D, instead of the one with corner B. The rods that end at B are AB and BC.",
        "misconceptionId": "G8-POLYNAME:w4-A"
      },
      {
        "text": "Rods AB and DA, with the brace AC",
        "correct": false,
        "feedback": "Chose Rods AB and DA, with the brace AC. Picked the two rods that meet at corner A, but their triangle would need the third side BD, not the brace AC.",
        "misconceptionId": "G8-POLYNAME:w4-B"
      },
      {
        "text": "Rods AB and CD, with the brace AC",
        "correct": false,
        "feedback": "Chose Rods AB and CD, with the brace AC. Picked two opposite rods, which do not meet at any corner, so they cannot be two sides of one triangle with the brace.",
        "misconceptionId": "G8-POLYNAME:w4-C"
      },
      {
        "text": "Rods AB and BC, with the brace AC",
        "correct": true,
        "feedback": "Correct. The rods that end at corner B are AB and BC, and the brace AC joins their free ends A and C, so the triangle is ABC."
      }
    ],
    "retryHint": "Sketch the frame, mark corner B, and see which two rods touch it.",
    "backward": "Extended here beyond Stage 9; no Stage 7, \\(8\\) or \\(9\\) objective covers how a brace splits a quadrilateral into triangles.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-POLYNAME:w4-A",
        "description": "Chose Rods CD and DA, with the brace AC",
        "rootCause": "Polygon Named by the Wrong Number of Sides — Took the triangle on the other side of the brace, the one with corner D, instead of the one with corner B.",
        "remediation": "The rods that end at B are AB and BC."
      },
      {
        "misconceptionId": "G8-POLYNAME:w4-B",
        "description": "Chose Rods AB and DA, with the brace AC",
        "rootCause": "Polygon Named by the Wrong Number of Sides — Picked the two rods that meet at corner A, but their triangle would need the third side BD, not the brace AC.",
        "remediation": "Tri 3, quad 4, penta 5, hexa 6, hepta 7, octa 8, nona 9, deca 10. A polygon is closed and every side is straight; regular means equal sides AND equal angles."
      },
      {
        "misconceptionId": "G8-POLYNAME:w4-C",
        "description": "Chose Rods AB and CD, with the brace AC",
        "rootCause": "Polygon Named by the Wrong Number of Sides — Picked two opposite rods, which do not meet at any corner, so they cannot be two sides of one triangle with the brace.",
        "remediation": "Tri 3, quad 4, penta 5, hexa 6, hepta 7, octa 8, nona 9, deca 10. A polygon is closed and every side is straight; regular means equal sides AND equal angles."
      }
    ]
  },
  {
    "itemId": "w5",
    "order": 5,
    "cluster": "C5",
    "clusterName": "Constructions, described",
    "question": "A triangle ABC is built in the steps below. Which vertex is fixed only after Step 3? Step 1: Draw \\(AB = 6\\) cm. Step 2: With centre A and radius \\(4\\) cm draw an arc. Step 3: With centre B and radius \\(5\\) cm draw an arc meeting the first arc at C.",
    "options": [
      {
        "text": "vertex A",
        "correct": false,
        "feedback": "Chose vertex A. Took the centre of the first arc as the point that the arc fixes, but A is already an end of AB, which Step 1 draws before any arc.",
        "misconceptionId": "G8-STEP:w5-A"
      },
      {
        "text": "vertex C",
        "correct": true,
        "feedback": "Correct. Step 1 places A and B, and an arc with centre A cannot fix C alone; only the arc from B in Step 3 meets it at C."
      },
      {
        "text": "vertex B",
        "correct": false,
        "feedback": "Chose vertex B. Took the centre of the second arc as the point that Step 3 fixes, but B is the other end of AB and is placed in Step 1.",
        "misconceptionId": "G8-STEP:w5-C"
      },
      {
        "text": "every vertex",
        "correct": false,
        "feedback": "Chose every vertex. Counted all three vertices as fixed in Step 3, but A and B are fixed by Step 1, so Step 3 is the first time C is fixed.",
        "misconceptionId": "G8-STEP:w5-D"
      }
    ],
    "retryHint": "List the points that exist after Step 1, then ask which new point the arcs of Steps \\(2\\) and \\(3\\) place together.",
    "backward": "Extended here beyond Stage 9; no Stage 7, \\(8\\) or \\(9\\) objective covers what a described construction has fixed after a step.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-STEP:w5-A",
        "description": "Chose vertex A",
        "rootCause": "Error Location Misidentified — Took the centre of the first arc as the point that the arc fixes, but A is already an end of AB, which Step 1 draws before any arc.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G8-STEP:w5-C",
        "description": "Chose vertex B",
        "rootCause": "Error Location Misidentified — Took the centre of the second arc as the point that Step 3 fixes, but B is the other end of AB and is placed in Step 1.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G8-STEP:w5-D",
        "description": "Chose every vertex",
        "rootCause": "Error Location Misidentified — Counted all three vertices as fixed in Step 3, but A and B are fixed by Step 1, so Step 3 is the first time C is fixed.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      }
    ]
  },
  {
    "itemId": "w6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Congruent, similar and symmetric quadrilaterals",
    "question": "A square rangoli tile can be folded exactly onto itself along a straight line. How many such fold lines does a square have?",
    "options": [
      {
        "text": "\\(2\\) lines",
        "correct": false,
        "feedback": "Chose \\(2\\) lines. Counted only the two diagonals as fold lines and left out the two lines joining midpoints of opposite sides. Those two also fold the square onto itself, so \\(2 + 2 = 4\\) lines.",
        "misconceptionId": "G8-LINESYM:w6-A"
      },
      {
        "text": "\\(8\\) lines",
        "correct": false,
        "feedback": "Chose \\(8\\) lines. Counted the \\(4\\) corners and the \\(4\\) sides as fold lines, \\(4 + 4 = 8\\), but a fold line is a straight line across the square. There are only \\(4\\) such lines.",
        "misconceptionId": "G8-LINESYM:w6-B"
      },
      {
        "text": "\\(4\\) lines",
        "correct": true,
        "feedback": "Correct. The \\(2\\) diagonals and the \\(2\\) lines joining midpoints of opposite sides each fold the square onto itself, so \\(2 + 2 = 4\\) lines."
      },
      {
        "text": "\\(1\\) line",
        "correct": false,
        "feedback": "Chose \\(1\\) line. Counted one fold line down the middle and stopped there, but a square folds onto itself along \\(4\\) different lines: \\(2\\) through midpoints and \\(2\\) along diagonals.",
        "misconceptionId": "G8-LINESYM:w6-D"
      }
    ],
    "retryHint": "Fold a paper square onto itself in every way you can, and count the different fold lines.",
    "backward": "Stage 7 7Gg.10, counting lines of symmetry.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-LINESYM:w6-A",
        "description": "Chose \\(2\\) lines",
        "rootCause": "Lines of Symmetry Miscounted (Folds That Match) — Counted only the two diagonals as fold lines and left out the two lines joining midpoints of opposite sides.",
        "remediation": "Those two also fold the square onto itself, so \\(2 + 2 = 4\\) lines."
      },
      {
        "misconceptionId": "G8-LINESYM:w6-B",
        "description": "Chose \\(8\\) lines",
        "rootCause": "Lines of Symmetry Miscounted (Folds That Match) — Counted the \\(4\\) corners and the \\(4\\) sides as fold lines, \\(4 + 4 = 8\\), but a fold line is a straight line across the square.",
        "remediation": "There are only \\(4\\) such lines."
      },
      {
        "misconceptionId": "G8-LINESYM:w6-D",
        "description": "Chose \\(1\\) line",
        "rootCause": "Lines of Symmetry Miscounted (Folds That Match) — Counted one fold line down the middle and stopped there, but a square folds onto itself along \\(4\\) different lines: \\(2\\) through midpoints and \\(2\\) along diagonals.",
        "remediation": "A line of symmetry is a fold that lays one half exactly on the other. Test every fold through the centre: a regular polygon with n sides has n lines; a rectangle has 2; a parallelogram has none."
      }
    ]
  },
  {
    "itemId": "w7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Family and hierarchy",
    "question": "How many of a square, a rhombus, a kite, a rectangle and a trapezium always have four equal sides?",
    "options": [
      {
        "text": "\\(3\\) shapes",
        "correct": false,
        "feedback": "Chose \\(3\\) shapes. Counted the kite as well as the square and the rhombus, because a kite has equal sides in pairs. A kite has four equal sides only when it is a rhombus, so it does not always have them.",
        "misconceptionId": "G8-QUADNAME:w7-A"
      },
      {
        "text": "\\(5\\) shapes",
        "correct": false,
        "feedback": "Chose \\(5\\) shapes. Counted every shape in the list, as if any shape with some equal sides had four equal sides. A trapezium needs no equal sides at all, so it does not always have four.",
        "misconceptionId": "G8-COUNT:w7-B"
      },
      {
        "text": "\\(4\\) shapes",
        "correct": false,
        "feedback": "Chose \\(4\\) shapes. Counted the kite and the rectangle too, taking pairs of equal sides as four equal sides. A rectangle \\(8\\) cm by \\(5\\) cm has two different side lengths, so it does not always have four equal sides.",
        "misconceptionId": "G8-QUADNAME:w7-C"
      },
      {
        "text": "\\(2\\) shapes",
        "correct": true,
        "feedback": "Correct. The square has four equal sides and so does the rhombus. The kite and the rectangle have only two pairs of equal sides and the trapezium needs none, so \\(2\\) shapes."
      }
    ],
    "retryHint": "Take the shapes one at a time and write down which sides must be equal in each, before you count any of them.",
    "backward": "Stage 8 8Gg.01, the hierarchy of quadrilaterals.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-QUADNAME:w7-A",
        "description": "Chose \\(3\\) shapes",
        "rootCause": "Quadrilateral Named From the Wrong Property (Parallel and Equal Sides) — Counted the kite as well as the square and the rhombus, because a kite has equal sides in pairs.",
        "remediation": "A kite has four equal sides only when it is a rhombus, so it does not always have them."
      },
      {
        "misconceptionId": "G8-COUNT:w7-B",
        "description": "Chose \\(5\\) shapes",
        "rootCause": "Counting Off-By-One — Counted every shape in the list, as if any shape with some equal sides had four equal sides.",
        "remediation": "A trapezium needs no equal sides at all, so it does not always have four."
      },
      {
        "misconceptionId": "G8-QUADNAME:w7-C",
        "description": "Chose \\(4\\) shapes",
        "rootCause": "Quadrilateral Named From the Wrong Property (Parallel and Equal Sides) — Counted the kite and the rectangle too, taking pairs of equal sides as four equal sides.",
        "remediation": "A rectangle \\(8\\) cm by \\(5\\) cm has two different side lengths, so it does not always have four equal sides."
      }
    ]
  },
  {
    "itemId": "w8",
    "order": 8,
    "cluster": "C2",
    "clusterName": "Angles and sides",
    "question": "Rectangle PQRS has \\(PQ = 9\\) cm and \\(QR = 4\\) cm. How long is RS?",
    "options": [
      {
        "text": "\\(9\\) cm",
        "correct": true,
        "feedback": "Correct. Opposite sides of a rectangle are equal, and RS is opposite PQ, so \\(RS = 9\\) cm."
      },
      {
        "text": "\\(4\\) cm",
        "correct": false,
        "feedback": "Chose \\(4\\) cm. Took RS as equal to the next side QR, but RS faces PQ and not QR. Opposite sides of a rectangle are equal, so \\(RS = PQ = 9\\) cm.",
        "misconceptionId": "G8-OPPOSITE:w8-B"
      },
      {
        "text": "\\(13\\) cm",
        "correct": false,
        "feedback": "Chose \\(13\\) cm. Added the two given sides, \\(9 + 4 = 13\\), which is two sides together and not the single side RS.",
        "misconceptionId": "G8-AREAPERIM:w8-C"
      },
      {
        "text": "\\(26\\) cm",
        "correct": false,
        "feedback": "Chose \\(26\\) cm. Worked out the perimeter, \\(9 + 4 + 9 + 4 = 26\\), instead of the one side RS.",
        "misconceptionId": "G8-AREAPERIM:w8-D"
      }
    ],
    "retryHint": "Sketch the rectangle with P, Q, R and S in order and see which side faces PQ.",
    "backward": "Stage 8 8Gg.01, the properties of a rectangle.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-OPPOSITE:w8-B",
        "description": "Chose \\(4\\) cm",
        "rootCause": "Opposite and Neighbouring Angles Confused (Crossing Lines) — Took RS as equal to the next side QR, but RS faces PQ and not QR.",
        "remediation": "Opposite sides of a rectangle are equal, so \\(RS = PQ = 9\\) cm."
      },
      {
        "misconceptionId": "G8-AREAPERIM:w8-C",
        "description": "Chose \\(13\\) cm",
        "rootCause": "Area and Perimeter Confused — Added the two given sides, \\(9 + 4 = 13\\), which is two sides together and not the single side RS.",
        "remediation": "Perimeter is the distance round the edge, in cm or m. Area is the space inside, counted in squares, cm² or m²."
      },
      {
        "misconceptionId": "G8-AREAPERIM:w8-D",
        "description": "Chose \\(26\\) cm",
        "rootCause": "Area and Perimeter Confused — Worked out the perimeter, \\(9 + 4 + 9 + 4 = 26\\), instead of the one side RS.",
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
    "clusterName": "Family and hierarchy",
    "question": "In the figure, equal sides of quadrilateral PQRS carry the same number of ticks. What is the most specific name that the marks guarantee?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 269.054 382.499\" width=\"269.054\" height=\"382.499\" role=\"img\" aria-label=\"A quadrilateral PQRS; PQ and SP each marked with one tick; QR and RS each marked with two ticks.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A quadrilateral PQRS; PQ and SP each marked with one tick; QR and RS each marked with two ticks.</title>\n<polygon class=\"quad\" data-names=\"PQRS\" points=\"134.527,78.5 78.603,158.367 134.527,303.999 190.451,158.367\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<line class=\"tick\" x1=\"109.973\" y1=\"120.82\" x2=\"103.157\" y2=\"116.048\" stroke=\"#4b3317\" stroke-width=\"2\"/>\n<line class=\"tick\" x1=\"159.081\" y1=\"120.82\" x2=\"165.896\" y2=\"116.048\" stroke=\"#4b3317\" stroke-width=\"2\"/>\n<line class=\"tick\" x1=\"109.516\" y1=\"227.265\" x2=\"101.749\" y2=\"230.247\" stroke=\"#4b3317\" stroke-width=\"2\"/>\n<line class=\"tick\" x1=\"111.381\" y1=\"232.119\" x2=\"103.614\" y2=\"235.102\" stroke=\"#4b3317\" stroke-width=\"2\"/>\n<line class=\"tick\" x1=\"157.673\" y1=\"232.119\" x2=\"165.44\" y2=\"235.102\" stroke=\"#4b3317\" stroke-width=\"2\"/>\n<line class=\"tick\" x1=\"159.537\" y1=\"227.265\" x2=\"167.304\" y2=\"230.247\" stroke=\"#4b3317\" stroke-width=\"2\"/>\n<text class=\"vertex\" x=\"134.527\" y=\"65.5\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">P</text>\n<text class=\"vertex\" x=\"65.7\" y=\"156.784\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">Q</text>\n<text class=\"vertex\" x=\"134.527\" y=\"316.999\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">R</text>\n<text class=\"vertex\" x=\"203.354\" y=\"156.784\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">S</text>\n</svg></div>",
    "options": [
      {
        "text": "rhombus PQRS",
        "correct": false,
        "feedback": "Chose rhombus PQRS. Read two pairs of equal sides as four equal sides. The ticks pair PQ with PS and QR with RS, and the two pairs are not marked equal to each other, so only a kite is guaranteed.",
        "misconceptionId": "G8-PAIRS:d1-A"
      },
      {
        "text": "kite PQRS",
        "correct": true,
        "feedback": "Correct. \\(PQ = PS\\) and \\(QR = RS\\) are two pairs of equal adjacent sides, which is a kite. No mark makes all four sides equal or any sides parallel, so kite is the most specific name."
      },
      {
        "text": "parallelogram PQRS",
        "correct": false,
        "feedback": "Chose parallelogram PQRS. Took the two equal pairs as pairs of opposite sides. The equal sides are next to each other, PQ with PS and QR with RS, and a parallelogram has its equal sides opposite, so the marks give a kite.",
        "misconceptionId": "G8-WRONGOP:d1-C"
      },
      {
        "text": "isosceles trapezium PQRS",
        "correct": false,
        "feedback": "Chose isosceles trapezium PQRS. Matched one pair of equal sides to the equal legs of an isosceles trapezium. No sides are marked parallel, and the two equal pairs are next to each other, which is the mark of a kite.",
        "misconceptionId": "G8-QUADNAME:d1-D"
      }
    ],
    "backward": "Stage 8 8Gg.01, the hierarchy of quadrilaterals.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-PAIRS:d1-A",
        "description": "Chose rhombus PQRS",
        "rootCause": "Adding in a Good Order Not Used (Method Choice) — Read two pairs of equal sides as four equal sides.",
        "remediation": "The ticks pair PQ with PS and QR with RS, and the two pairs are not marked equal to each other, so only a kite is guaranteed."
      },
      {
        "misconceptionId": "G8-WRONGOP:d1-C",
        "description": "Chose parallelogram PQRS",
        "rootCause": "Wrong Operation Substituted — Took the two equal pairs as pairs of opposite sides.",
        "remediation": "The equal sides are next to each other, PQ with PS and QR with RS, and a parallelogram has its equal sides opposite, so the marks give a kite."
      },
      {
        "misconceptionId": "G8-QUADNAME:d1-D",
        "description": "Chose isosceles trapezium PQRS",
        "rootCause": "Quadrilateral Named From the Wrong Property (Parallel and Equal Sides) — Matched one pair of equal sides to the equal legs of an isosceles trapezium.",
        "remediation": "No sides are marked parallel, and the two equal pairs are next to each other, which is the mark of a kite."
      }
    ]
  },
  {
    "itemId": "d2",
    "order": 2,
    "cluster": "C2",
    "clusterName": "Angles and sides",
    "question": "In the figure, quadrilateral ABCD has \\(\\angle DAB = 100^{\\circ}\\), \\(\\angle ABC = 85^{\\circ}\\) and \\(\\angle BCD = 120^{\\circ}\\). What is ∠CDA, marked \\(x\\)?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 341.786 360.47\" width=\"341.786\" height=\"360.47\" role=\"img\" aria-label=\"A quadrilateral ABCD; angles marked: 100° at A; 85° at B; 120° at C; x at D. The figure is not drawn to scale.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A quadrilateral ABCD; angles marked: 100° at A; 85° at B; 120° at C; x at D. The figure is not drawn to scale.</title>\n<polygon class=\"quad\" data-names=\"ABCD\" points=\"110.501,285.011 266.501,285.011 255.624,160.686 73.614,75.814\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<path class=\"angle-arc\" d=\"M 137.801 285.011 A 27.3 27.3 0 0 0 105.761 258.126\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2\"/>\n<text stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" class=\"angle-label\" x=\"142.322\" y=\"247.088\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">100°</text>\n<path class=\"angle-arc\" d=\"M 264.122 257.815 A 27.3 27.3 0 0 0 239.201 285.011\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2\"/>\n<text stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" class=\"angle-label\" x=\"231.461\" y=\"252.903\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">85°</text>\n<path class=\"angle-arc\" d=\"M 230.882 149.149 A 27.3 27.3 0 0 0 258.003 187.882\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2\"/>\n<text stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" class=\"angle-label\" x=\"213.469\" y=\"190.204\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">120°</text>\n<path class=\"angle-arc\" d=\"M 78.354 102.699 A 27.3 27.3 0 0 0 98.356 87.351\" fill=\"none\" stroke=\"#051230\" stroke-width=\"2.4\" stroke-dasharray=\"7 4\"/>\n<text stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" class=\"angle-label\" x=\"99.263\" y=\"109.24\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">x</text>\n<text class=\"vertex\" x=\"102.145\" y=\"294.97\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">A</text>\n<text class=\"vertex\" x=\"276.086\" y=\"293.794\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">B</text>\n<text class=\"vertex\" x=\"266.273\" y=\"153.23\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">C</text>\n<text class=\"vertex\" x=\"65.7\" y=\"65.5\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">D</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(85^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(85^{\\circ}\\). Took ∠CDA as equal to ∠ABC, the angle opposite it, as in a parallelogram. This quadrilateral is not a parallelogram, so ∠CDA is found from the total: \\(360^{\\circ} − 305^{\\circ} = 55^{\\circ}\\).",
        "misconceptionId": "G8-QUADNAME:d2-A"
      },
      {
        "text": "\\(90^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(90^{\\circ}\\). Divided the total equally, \\(360^{\\circ} ÷ 4 = 90^{\\circ}\\), as if all four angles were right angles. Three angles are given and none is \\(90^{\\circ}\\), so \\(\\angle CDA = 360^{\\circ} − 305^{\\circ} = 55^{\\circ}\\).",
        "misconceptionId": "G8-QUADNAME:d2-B"
      },
      {
        "text": "\\(140^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(140^{\\circ}\\). Subtracted only ∠DAB and ∠BCD from \\(360^{\\circ}\\), \\(360^{\\circ} − 100^{\\circ} − 120^{\\circ} = 140^{\\circ}\\), and left ∠ABC out. All three given angles are taken away: \\(360^{\\circ} − 305^{\\circ} = 55^{\\circ}\\).",
        "misconceptionId": "G8-INCOMPLETE:d2-C"
      },
      {
        "text": "\\(55^{\\circ}\\)",
        "correct": true,
        "feedback": "Correct. The three given angles add to \\(100^{\\circ} + 85^{\\circ} + 120^{\\circ} = 305^{\\circ}\\), and the four angles of a quadrilateral total \\(360^{\\circ}\\), so \\(\\angle CDA = 360^{\\circ} − 305^{\\circ} = 55^{\\circ}\\)."
      }
    ],
    "backward": "Stage 7 7Gg.11, the angle sum of a quadrilateral.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-QUADNAME:d2-A",
        "description": "Chose \\(85^{\\circ}\\)",
        "rootCause": "Quadrilateral Named From the Wrong Property (Parallel and Equal Sides) — Took ∠CDA as equal to ∠ABC, the angle opposite it, as in a parallelogram.",
        "remediation": "This quadrilateral is not a parallelogram, so ∠CDA is found from the total: \\(360^{\\circ} − 305^{\\circ} = 55^{\\circ}\\)."
      },
      {
        "misconceptionId": "G8-QUADNAME:d2-B",
        "description": "Chose \\(90^{\\circ}\\)",
        "rootCause": "Quadrilateral Named From the Wrong Property (Parallel and Equal Sides) — Divided the total equally, \\(360^{\\circ} ÷ 4 = 90^{\\circ}\\), as if all four angles were right angles.",
        "remediation": "Three angles are given and none is \\(90^{\\circ}\\), so \\(\\angle CDA = 360^{\\circ} − 305^{\\circ} = 55^{\\circ}\\)."
      },
      {
        "misconceptionId": "G8-INCOMPLETE:d2-C",
        "description": "Chose \\(140^{\\circ}\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Subtracted only ∠DAB and ∠BCD from \\(360^{\\circ}\\), \\(360^{\\circ} − 100^{\\circ} − 120^{\\circ} = 140^{\\circ}\\), and left ∠ABC out.",
        "remediation": "All three given angles are taken away: \\(360^{\\circ} − 305^{\\circ} = 55^{\\circ}\\)."
      }
    ]
  },
  {
    "itemId": "d3",
    "order": 3,
    "cluster": "C3",
    "clusterName": "Diagonals",
    "question": "The diagonals of quadrilateral WXYZ are equal and bisect each other, but they do not cross at right angles. What is the most specific name for WXYZ?",
    "options": [
      {
        "text": "rhombus WXYZ",
        "correct": false,
        "feedback": "Chose rhombus WXYZ. Took bisecting diagonals as the mark of a rhombus and ignored that a rhombus's diagonals cross at right angles and are not equal. WXYZ has equal diagonals that do not cross at right angles, so it is a rectangle.",
        "misconceptionId": "G8-QUADNAME:d3-A"
      },
      {
        "text": "kite WXYZ",
        "correct": false,
        "feedback": "Chose kite WXYZ. Took a kite's diagonals to bisect each other, but in a kite only one diagonal is cut in half by the other. Diagonals that both bisect each other and are equal point to a rectangle.",
        "misconceptionId": "G8-QUADNAME:d3-B"
      },
      {
        "text": "rectangle WXYZ",
        "correct": true,
        "feedback": "Correct. Diagonals that are equal and bisect each other belong to a rectangle or a square, and a square's diagonals also cross at right angles, so WXYZ is a rectangle."
      },
      {
        "text": "isosceles trapezium WXYZ",
        "correct": false,
        "feedback": "Chose isosceles trapezium WXYZ. Read the equal diagonals as the only mark that mattered, but the diagonals of an isosceles trapezium do not bisect each other. Equal diagonals that also bisect each other make a rectangle.",
        "misconceptionId": "G8-QUADNAME:d3-D"
      }
    ],
    "backward": "Stage 8 8Gg.01 covers which properties each family has.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-QUADNAME:d3-A",
        "description": "Chose rhombus WXYZ",
        "rootCause": "Quadrilateral Named From the Wrong Property (Parallel and Equal Sides) — Took bisecting diagonals as the mark of a rhombus and ignored that a rhombus's diagonals cross at right angles and are not equal.",
        "remediation": "WXYZ has equal diagonals that do not cross at right angles, so it is a rectangle."
      },
      {
        "misconceptionId": "G8-QUADNAME:d3-B",
        "description": "Chose kite WXYZ",
        "rootCause": "Quadrilateral Named From the Wrong Property (Parallel and Equal Sides) — Took a kite's diagonals to bisect each other, but in a kite only one diagonal is cut in half by the other.",
        "remediation": "Diagonals that both bisect each other and are equal point to a rectangle."
      },
      {
        "misconceptionId": "G8-QUADNAME:d3-D",
        "description": "Chose isosceles trapezium WXYZ",
        "rootCause": "Quadrilateral Named From the Wrong Property (Parallel and Equal Sides) — Read the equal diagonals as the only mark that mattered, but the diagonals of an isosceles trapezium do not bisect each other.",
        "remediation": "Equal diagonals that also bisect each other make a rectangle."
      }
    ]
  },
  {
    "itemId": "d4",
    "order": 4,
    "cluster": "C4",
    "clusterName": "How many measurements fix a quadrilateral",
    "question": "Four rods of \\(8\\) cm, \\(6\\) cm, \\(8\\) cm and \\(6\\) cm are joined end to end by loose pins into a closed frame. Which statement about the frame is correct?",
    "options": [
      {
        "text": "The frame can take many shapes, because the lengths do not fix the angles",
        "correct": true,
        "feedback": "Correct. The four rods fix the four sides but not the angles between them, so pushing a corner changes the angles; a rectangle and a slanted parallelogram both use these rods. Four lengths do not fix a quadrilateral."
      },
      {
        "text": "The frame has one shape only, because four sides fix a quadrilateral",
        "correct": false,
        "feedback": "Chose The frame has one shape only, because four sides fix a quadrilateral. Treated four side lengths as fixing a figure, but the corners can swing without any rod changing length. Four sides leave the angles free, so they do not fix a quadrilateral.",
        "misconceptionId": "G8-POLYNAME:d4-B"
      },
      {
        "text": "The frame has one shape only, because equal opposite sides make it a rectangle",
        "correct": false,
        "feedback": "Chose The frame has one shape only, because equal opposite sides make it a rectangle. Took equal opposite sides as forcing four right angles, but a parallelogram also has equal opposite sides and its corners can slant. The angles are still free.",
        "misconceptionId": "G8-POLYNAME:d4-C"
      },
      {
        "text": "The frame can take many shapes, because the rods are of two different lengths",
        "correct": false,
        "feedback": "Chose The frame can take many shapes, because the rods are of two different lengths. Blamed the two different lengths, but a frame of four equal rods, a rhombus, also swings, so the lengths are not the reason. The reason is that the angles are not fixed.",
        "misconceptionId": "G8-QUADNAME:d4-D"
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 7, \\(8\\) or \\(9\\) objective covers how many measurements fix a quadrilateral.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-POLYNAME:d4-B",
        "description": "Chose The frame has one shape only, because four sides fix a quadrilateral",
        "rootCause": "Polygon Named by the Wrong Number of Sides — Treated four side lengths as fixing a figure, but the corners can swing without any rod changing length.",
        "remediation": "Four sides leave the angles free, so they do not fix a quadrilateral."
      },
      {
        "misconceptionId": "G8-POLYNAME:d4-C",
        "description": "Chose The frame has one shape only, because equal opposite sides make it a rectangle",
        "rootCause": "Polygon Named by the Wrong Number of Sides — Took equal opposite sides as forcing four right angles, but a parallelogram also has equal opposite sides and its corners can slant.",
        "remediation": "The angles are still free."
      },
      {
        "misconceptionId": "G8-QUADNAME:d4-D",
        "description": "Chose The frame can take many shapes, because the rods are of two different lengths",
        "rootCause": "Quadrilateral Named From the Wrong Property (Parallel and Equal Sides) — Blamed the two different lengths, but a frame of four equal rods, a rhombus, also swings, so the lengths are not the reason.",
        "remediation": "The reason is that the angles are not fixed."
      }
    ]
  },
  {
    "itemId": "d5",
    "order": 5,
    "cluster": "C5",
    "clusterName": "Constructions, described",
    "question": "Quadrilateral ABCD has \\(AB = 6\\) cm, \\(BC = 4\\) cm, \\(\\angle ABC = 90^{\\circ}\\), \\(AD = 5\\) cm and \\(CD = 5\\) cm. The steps for drawing it are shuffled, and each step may use only points already drawn. Which step comes first? Step 1: With centre A and radius \\(5\\) cm draw an arc. Step 2: Draw \\(AB = 6\\) cm. Step 3: At B draw a perpendicular to AB and mark C with \\(BC = 4\\) cm. Step 4: With centre C and radius \\(5\\) cm draw an arc cutting the first arc at D. Step 5: Join CD and DA.",
    "options": [
      {
        "text": "Step 1 (arc centre A, radius \\(5\\) cm)",
        "correct": false,
        "feedback": "Chose Step 1 (arc centre A, radius \\(5\\) cm). Started with an arc because it is listed first, but A is not yet on the page, since AB has not been drawn. Draw \\(AB = 6\\) cm first, and A then exists as its end.",
        "misconceptionId": "G8-INCOMPLETE:d5-A"
      },
      {
        "text": "Step 5 (join CD and DA)",
        "correct": false,
        "feedback": "Chose Step 5 (join CD and DA). Began by joining the last two sides, but C, D and A do not exist until the earlier steps have put them down.",
        "misconceptionId": "G8-STEPCOUNT:d5-B"
      },
      {
        "text": "Step 3 (perpendicular at B, mark C)",
        "correct": false,
        "feedback": "Chose Step 3 (perpendicular at B, mark C). Began with the right angle at B, but a perpendicular to AB needs the segment AB to be drawn already. Step 2 must come before it.",
        "misconceptionId": "G8-RAYLINE:d5-C"
      },
      {
        "text": "Step 2 (draw \\(AB = 6\\) cm)",
        "correct": true,
        "feedback": "Correct. Only Step 2 uses no point that is not yet drawn: it draws \\(AB = 6\\) cm and so places A and B, and every other step needs one of them."
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 7, \\(8\\) or \\(9\\) objective covers the order of a described quadrilateral construction.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-INCOMPLETE:d5-A",
        "description": "Chose Step 1 (arc centre A, radius \\(5\\) cm)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Started with an arc because it is listed first, but A is not yet on the page, since AB has not been drawn.",
        "remediation": "Draw \\(AB = 6\\) cm first, and A then exists as its end."
      },
      {
        "misconceptionId": "G8-STEPCOUNT:d5-B",
        "description": "Chose Step 5 (join CD and DA)",
        "rootCause": "Counting Pattern Step Misapplied — Began by joining the last two sides, but C, D and A do not exist until the earlier steps have put them down.",
        "remediation": "Find the size of one step, check the direction (up or down), and count the steps one at a time."
      },
      {
        "misconceptionId": "G8-RAYLINE:d5-C",
        "description": "Chose Step 3 (perpendicular at B, mark C)",
        "rootCause": "Ray, Line and Segment Confused (End Points of a Shape) — Began with the right angle at B, but a perpendicular to AB needs the segment AB to be drawn already.",
        "remediation": "Step 2 must come before it."
      }
    ]
  },
  {
    "itemId": "d6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Congruent, similar and symmetric quadrilaterals",
    "question": "In the figure, ABCD is a rectangle that is not a square, and one dashed line is drawn. How many lines of symmetry does the rectangle have in all?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 314.94 253.385\" width=\"314.94\" height=\"253.385\" role=\"img\" aria-label=\"A polygon ABCD with four sides; a dashed line through A and C.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A polygon ABCD with four sides; a dashed line through A and C.</title>\n<polygon class=\"shape\" data-names=\"ABCD\" points=\"79.47,178.692 235.47,178.692 235.47,74.692 79.47,74.692\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<line class=\"mirror\" x1=\"60\" y1=\"191.672\" x2=\"254.94\" y2=\"61.712\" stroke=\"#bb7125\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<text class=\"vertex\" x=\"70.278\" y=\"187.885\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">A</text>\n<text class=\"vertex\" x=\"244.662\" y=\"187.885\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">B</text>\n<text class=\"vertex\" x=\"244.662\" y=\"65.5\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">C</text>\n<text class=\"vertex\" x=\"70.278\" y=\"65.5\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">D</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(4\\) lines",
        "correct": false,
        "feedback": "Chose \\(4\\) lines. Counted both diagonals as mirror lines as well as the \\(2\\) lines through midpoints of opposite sides, \\(2 + 2 = 4\\). Folding a rectangle that is not a square along a diagonal does not fit the halves together, so only the \\(2\\) midpoint lines count.",
        "misconceptionId": "G8-LINESYM:d6-A"
      },
      {
        "text": "\\(2\\) lines",
        "correct": true,
        "feedback": "Correct. The dashed diagonal is not a mirror line, because folding along it does not make the corners meet. The \\(2\\) lines through midpoints of opposite sides fold the rectangle onto itself, so it has \\(2\\) lines."
      },
      {
        "text": "\\(3\\) lines",
        "correct": false,
        "feedback": "Chose \\(3\\) lines. Counted the dashed diagonal together with the \\(2\\) lines through midpoints of opposite sides, \\(1 + 2 = 3\\). Folding along that diagonal leaves the corners unmatched, so it is not a line of symmetry and the total is \\(2\\) lines.",
        "misconceptionId": "G8-COUNT:d6-C"
      },
      {
        "text": "\\(1\\) line",
        "correct": false,
        "feedback": "Chose \\(1\\) line. Counted the one dashed line drawn and stopped there, but that diagonal is not a line of symmetry here. The rectangle has \\(2\\) lines through midpoints of opposite sides.",
        "misconceptionId": "G8-LINESYM:d6-D"
      }
    ],
    "backward": "Stage 7 7Gg.10, counting lines of symmetry.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-LINESYM:d6-A",
        "description": "Chose \\(4\\) lines",
        "rootCause": "Lines of Symmetry Miscounted (Folds That Match) — Counted both diagonals as mirror lines as well as the \\(2\\) lines through midpoints of opposite sides, \\(2 + 2 = 4\\).",
        "remediation": "Folding a rectangle that is not a square along a diagonal does not fit the halves together, so only the \\(2\\) midpoint lines count."
      },
      {
        "misconceptionId": "G8-COUNT:d6-C",
        "description": "Chose \\(3\\) lines",
        "rootCause": "Counting Off-By-One — Counted the dashed diagonal together with the \\(2\\) lines through midpoints of opposite sides, \\(1 + 2 = 3\\).",
        "remediation": "Folding along that diagonal leaves the corners unmatched, so it is not a line of symmetry and the total is \\(2\\) lines."
      },
      {
        "misconceptionId": "G8-LINESYM:d6-D",
        "description": "Chose \\(1\\) line",
        "rootCause": "Lines of Symmetry Miscounted (Folds That Match) — Counted the one dashed line drawn and stopped there, but that diagonal is not a line of symmetry here.",
        "remediation": "The rectangle has \\(2\\) lines through midpoints of opposite sides."
      }
    ]
  },
  {
    "itemId": "d7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Family and hierarchy",
    "question": "A quadrilateral EFGH has four equal sides and two equal diagonals. What is the most specific name that must be true of it?",
    "options": [
      {
        "text": "square EFGH",
        "correct": true,
        "feedback": "Correct. Four equal sides make EFGH a rhombus or a square, and a rhombus has equal diagonals only when it is a square. So the most specific name is square."
      },
      {
        "text": "rectangle EFGH",
        "correct": false,
        "feedback": "Chose rectangle EFGH. Used the equal diagonals and stopped, without using the four equal sides. A square is a rectangle, but the four equal sides make square the more specific name.",
        "misconceptionId": "G8-QUADANGLE:d7-B"
      },
      {
        "text": "rhombus EFGH",
        "correct": false,
        "feedback": "Chose rhombus EFGH. Used the four equal sides and stopped, without using the equal diagonals. The diagonals of a rhombus with a \\(70^{\\circ}\\) angle are not equal, so equal diagonals take the figure to a square.",
        "misconceptionId": "G8-QUADANGLE:d7-C"
      },
      {
        "text": "kite EFGH",
        "correct": false,
        "feedback": "Chose kite EFGH. Read the four equal sides as two pairs of equal adjacent sides. That is true of EFGH, but it is the general name; four equal sides with equal diagonals is a square.",
        "misconceptionId": "G8-PAIRS:d7-D"
      }
    ],
    "backward": "Stage 8 8Gg.01, the hierarchy of quadrilaterals.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-QUADANGLE:d7-B",
        "description": "Chose rectangle EFGH",
        "rootCause": "Quadrilateral Angle Sum Misused (Equal Angles and 360) — Used the equal diagonals and stopped, without using the four equal sides.",
        "remediation": "A square is a rectangle, but the four equal sides make square the more specific name."
      },
      {
        "misconceptionId": "G8-QUADANGLE:d7-C",
        "description": "Chose rhombus EFGH",
        "rootCause": "Quadrilateral Angle Sum Misused (Equal Angles and 360) — Used the four equal sides and stopped, without using the equal diagonals.",
        "remediation": "The diagonals of a rhombus with a \\(70^{\\circ}\\) angle are not equal, so equal diagonals take the figure to a square."
      },
      {
        "misconceptionId": "G8-PAIRS:d7-D",
        "description": "Chose kite EFGH",
        "rootCause": "Adding in a Good Order Not Used (Method Choice) — Read the four equal sides as two pairs of equal adjacent sides.",
        "remediation": "That is true of EFGH, but it is the general name; four equal sides with equal diagonals is a square."
      }
    ]
  },
  {
    "itemId": "d8",
    "order": 8,
    "cluster": "C2",
    "clusterName": "Angles and sides",
    "question": "In the figure, ABCD is a parallelogram with \\(\\angle DAB = 74^{\\circ}\\). What is ∠ABC, marked \\(x\\)?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 336.831 251.736\" width=\"336.831\" height=\"251.736\" role=\"img\" aria-label=\"A quadrilateral ABCD; angles marked: 74° at A; x at B; AB and CD each marked with one arrow; DA and BC each marked with two arrows. The figure is not drawn to scale.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A quadrilateral ABCD; angles marked: 74° at A; x at B; AB and CD each marked with one arrow; DA and BC each marked with two arrows. The figure is not drawn to scale.</title>\n<polygon class=\"quad\" data-names=\"ABCD\" points=\"76.082,175.853 232.082,175.853 260.749,75.882 104.749,75.882\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<path class=\"par-mark\" d=\"M 147.467 171.72 L 154.082 175.853 L 147.467 179.987\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/>\n<path class=\"par-mark\" d=\"M 176.134 71.749 L 182.749 75.882 L 176.134 80.016\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/>\n<path class=\"par-mark\" d=\"M 96.929 118.149 L 91.132 123.369 L 88.982 115.871\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/>\n<path class=\"par-mark\" d=\"M 95.495 123.148 L 89.699 128.367 L 87.549 120.869\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/>\n<path class=\"par-mark\" d=\"M 252.929 118.149 L 247.132 123.369 L 244.982 115.871\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/>\n<path class=\"par-mark\" d=\"M 251.495 123.148 L 245.699 128.367 L 243.549 120.869\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/>\n<path class=\"angle-arc\" d=\"M 103.382 175.853 A 27.3 27.3 0 0 0 83.607 149.611\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2\"/>\n<text stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" class=\"angle-label\" x=\"114.347\" y=\"147.019\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">74°</text>\n<path class=\"angle-arc\" d=\"M 239.607 149.611 A 27.3 27.3 0 0 0 204.782 175.853\" fill=\"none\" stroke=\"#051230\" stroke-width=\"2.4\" stroke-dasharray=\"7 4\"/>\n<text stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" class=\"angle-label\" x=\"206.732\" y=\"142.213\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">x</text>\n<text class=\"vertex\" x=\"65.7\" y=\"183.677\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">A</text>\n<text class=\"vertex\" x=\"239.906\" y=\"186.236\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">B</text>\n<text class=\"vertex\" x=\"271.131\" y=\"68.059\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">C</text>\n<text class=\"vertex\" x=\"96.925\" y=\"65.5\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">D</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(74^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(74^{\\circ}\\). Took ∠ABC as equal to ∠DAB, but the equal angles of a parallelogram are opposite ones. Adjacent angles lie between parallel sides and add to \\(180^{\\circ}\\), so \\(\\angle ABC = 180^{\\circ} − 74^{\\circ} = 106^{\\circ}\\).",
        "misconceptionId": "G8-QUADNAME:d8-A"
      },
      {
        "text": "\\(143^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(143^{\\circ}\\). Subtracted \\(74^{\\circ}\\) from \\(360^{\\circ}\\) and shared the rest between two angles, \\((360^{\\circ} − 74^{\\circ}) ÷ 2 = 143^{\\circ}\\). That rest belongs to three angles, and \\(\\angle ABC = 180^{\\circ} − 74^{\\circ} = 106^{\\circ}\\).",
        "misconceptionId": "G8-ORDER:d8-B"
      },
      {
        "text": "\\(106^{\\circ}\\)",
        "correct": true,
        "feedback": "Correct. AD ∥ BC, so ∠DAB and ∠ABC are co-interior angles and add to \\(180^{\\circ}\\): \\(\\angle ABC = 180^{\\circ} − 74^{\\circ} = 106^{\\circ}\\)."
      },
      {
        "text": "\\(16^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(16^{\\circ}\\). Subtracted from \\(90^{\\circ}\\), \\(90^{\\circ} − 74^{\\circ} = 16^{\\circ}\\), as if the two angles made a right angle. Adjacent angles of a parallelogram add to \\(180^{\\circ}\\), so \\(\\angle ABC = 180^{\\circ} − 74^{\\circ} = 106^{\\circ}\\).",
        "misconceptionId": "G8-RIGHTASSUME:d8-D"
      }
    ],
    "backward": "Stage 7 7Gg.13, co-interior angles between parallel lines sum to \\(180^{\\circ}\\).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-QUADNAME:d8-A",
        "description": "Chose \\(74^{\\circ}\\)",
        "rootCause": "Quadrilateral Named From the Wrong Property (Parallel and Equal Sides) — Took ∠ABC as equal to ∠DAB, but the equal angles of a parallelogram are opposite ones.",
        "remediation": "Adjacent angles lie between parallel sides and add to \\(180^{\\circ}\\), so \\(\\angle ABC = 180^{\\circ} − 74^{\\circ} = 106^{\\circ}\\)."
      },
      {
        "misconceptionId": "G8-ORDER:d8-B",
        "description": "Chose \\(143^{\\circ}\\)",
        "rootCause": "Numbers Compared or Ordered Incorrectly — Subtracted \\(74^{\\circ}\\) from \\(360^{\\circ}\\) and shared the rest between two angles, \\((360^{\\circ} − 74^{\\circ}) ÷ 2 = 143^{\\circ}\\).",
        "remediation": "That rest belongs to three angles, and \\(\\angle ABC = 180^{\\circ} − 74^{\\circ} = 106^{\\circ}\\)."
      },
      {
        "misconceptionId": "G8-RIGHTASSUME:d8-D",
        "description": "Chose \\(16^{\\circ}\\)",
        "rootCause": "Right Angle Taken Where None Is Given (Angle Total) — Subtracted from \\(90^{\\circ}\\), \\(90^{\\circ} − 74^{\\circ} = 16^{\\circ}\\), as if the two angles made a right angle.",
        "remediation": "Adjacent angles of a parallelogram add to \\(180^{\\circ}\\), so \\(\\angle ABC = 180^{\\circ} − 74^{\\circ} = 106^{\\circ}\\)."
      }
    ]
  },
  {
    "itemId": "d9",
    "order": 9,
    "cluster": "C3",
    "clusterName": "Diagonals",
    "question": "Which one of these statements about the diagonals of a quadrilateral is always true?",
    "options": [
      {
        "text": "The diagonals of a rhombus are equal in length.",
        "correct": false,
        "feedback": "Chose The diagonals of a rhombus are equal in length. Took a rhombus's diagonals as equal because all its sides are equal, but they cross at right angles and are equal only when the rhombus is a square. Equal diagonals belong to a rectangle.",
        "misconceptionId": "G8-QUADNAME:d9-A"
      },
      {
        "text": "The diagonals of a kite bisect each other.",
        "correct": false,
        "feedback": "Chose The diagonals of a kite bisect each other. Took a kite's diagonals to bisect each other, but only one diagonal of a kite is cut in half by the other, unless the kite is a rhombus.",
        "misconceptionId": "G8-QUADNAME:d9-B"
      },
      {
        "text": "The diagonals of a rectangle are equal in length.",
        "correct": true,
        "feedback": "Correct. The two diagonals of a rectangle are equal in length, and each of the other three statements fails for some figure of its family."
      },
      {
        "text": "The diagonals of a rectangle cross at right angles.",
        "correct": false,
        "feedback": "Chose The diagonals of a rectangle cross at right angles. Took a rectangle's diagonals as perpendicular, mixing it up with a rhombus. A rectangle's diagonals are equal and bisect each other, and they cross at right angles only if it is a square.",
        "misconceptionId": "G8-QUADNAME:d9-D"
      }
    ],
    "backward": "Stage 8 8Gg.01 covers which properties each family has.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-QUADNAME:d9-A",
        "description": "Chose The diagonals of a rhombus are equal in length.",
        "rootCause": "Quadrilateral Named From the Wrong Property (Parallel and Equal Sides) — Took a rhombus's diagonals as equal because all its sides are equal, but they cross at right angles and are equal only when the rhombus is a square.",
        "remediation": "Equal diagonals belong to a rectangle."
      },
      {
        "misconceptionId": "G8-QUADNAME:d9-B",
        "description": "Chose The diagonals of a kite bisect each other.",
        "rootCause": "Quadrilateral Named From the Wrong Property (Parallel and Equal Sides) — Took a kite's diagonals to bisect each other, but only one diagonal of a kite is cut in half by the other, unless the kite is a rhombus.",
        "remediation": "Trapezium: exactly one pair of parallel sides. Parallelogram: two pairs. Rhombus: four equal sides. Rectangle: four right angles. Square: both. Kite: two pairs of equal sides next to each other."
      },
      {
        "misconceptionId": "G8-QUADNAME:d9-D",
        "description": "Chose The diagonals of a rectangle cross at right angles.",
        "rootCause": "Quadrilateral Named From the Wrong Property (Parallel and Equal Sides) — Took a rectangle's diagonals as perpendicular, mixing it up with a rhombus.",
        "remediation": "A rectangle's diagonals are equal and bisect each other, and they cross at right angles only if it is a square."
      }
    ]
  },
  {
    "itemId": "d10",
    "order": 10,
    "cluster": "C4",
    "clusterName": "How many measurements fix a quadrilateral",
    "question": "A rhombus has four equal sides. What is the smallest number of measurements that fixes one rhombus?",
    "options": [
      {
        "text": "\\(3\\) measurements",
        "correct": false,
        "feedback": "Chose \\(3\\) measurements. Counted a side, an angle and a diagonal, \\(1 + 1 + 1 = 3\\), though the diagonal follows from the side and the angle. A side and an angle already fix a rhombus.",
        "misconceptionId": "G8-COUNT:d10-A"
      },
      {
        "text": "\\(5\\) measurements",
        "correct": false,
        "feedback": "Chose \\(5\\) measurements. Gave the number for a general quadrilateral, \\(5\\), without using the four equal sides of a rhombus.",
        "misconceptionId": "G8-QUADNAME:d10-B"
      },
      {
        "text": "\\(4\\) measurements",
        "correct": false,
        "feedback": "Chose \\(4\\) measurements. Counted all four sides, \\(1 + 1 + 1 + 1 = 4\\), though the four sides of a rhombus are equal, so one length gives them all.",
        "misconceptionId": "G8-QUADNAME:d10-C"
      },
      {
        "text": "\\(2\\) measurements",
        "correct": true,
        "feedback": "Correct. Four equal sides need one length, \\(1\\) measurement, and one angle fixes the slant, \\(1\\) more, so \\(1 + 1 = 2\\) measurements; the two diagonals also fix a rhombus."
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 7, \\(8\\) or \\(9\\) objective covers how many measurements fix a quadrilateral.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-COUNT:d10-A",
        "description": "Chose \\(3\\) measurements",
        "rootCause": "Counting Off-By-One — Counted a side, an angle and a diagonal, \\(1 + 1 + 1 = 3\\), though the diagonal follows from the side and the angle.",
        "remediation": "A side and an angle already fix a rhombus."
      },
      {
        "misconceptionId": "G8-QUADNAME:d10-B",
        "description": "Chose \\(5\\) measurements",
        "rootCause": "Quadrilateral Named From the Wrong Property (Parallel and Equal Sides) — Gave the number for a general quadrilateral, \\(5\\), without using the four equal sides of a rhombus.",
        "remediation": "Trapezium: exactly one pair of parallel sides. Parallelogram: two pairs. Rhombus: four equal sides. Rectangle: four right angles. Square: both. Kite: two pairs of equal sides next to each other."
      },
      {
        "misconceptionId": "G8-QUADNAME:d10-C",
        "description": "Chose \\(4\\) measurements",
        "rootCause": "Quadrilateral Named From the Wrong Property (Parallel and Equal Sides) — Counted all four sides, \\(1 + 1 + 1 + 1 = 4\\), though the four sides of a rhombus are equal, so one length gives them all.",
        "remediation": "Trapezium: exactly one pair of parallel sides. Parallelogram: two pairs. Rhombus: four equal sides. Rectangle: four right angles. Square: both. Kite: two pairs of equal sides next to each other."
      }
    ]
  },
  {
    "itemId": "d11",
    "order": 11,
    "cluster": "C5",
    "clusterName": "Constructions, described",
    "question": "Quadrilateral PQRS is built in the steps below. After Step 3, which vertices are fixed in position? Step 1: Draw \\(PQ = 7\\) cm. Step 2: At Q draw a ray above PQ making \\(60^{\\circ}\\) with QP using arcs. Step 3: Mark R on the ray with \\(QR = 5\\) cm. Step 4: With centre P and radius \\(6\\) cm draw an arc above PQ. Step 5: With centre R and radius \\(4\\) cm draw an arc meeting the first arc at S.",
    "options": [
      {
        "text": "P, Q, R and S",
        "correct": false,
        "feedback": "Chose P, Q, R and S. Counted all four corners of the named quadrilateral as fixed, but S needs the two arcs of Steps \\(4\\) and \\(5\\), which come after Step 3.",
        "misconceptionId": "G8-STEP:d11-A"
      },
      {
        "text": "P, Q and R",
        "correct": true,
        "feedback": "Correct. Step 1 fixes P and Q, and Step 3 fixes R at \\(5\\) cm from Q on the \\(60^{\\circ}\\) ray; S needs the arcs of Steps \\(4\\) and \\(5\\)."
      },
      {
        "text": "P, Q and S",
        "correct": false,
        "feedback": "Chose P, Q and S. Took the vertex that the later arcs aim at as fixed, but the arc of Step 4 is a single arc and Step 5 has not been done, and R is already fixed by Step 3.",
        "misconceptionId": "G8-STEP:d11-C"
      },
      {
        "text": "only P and Q",
        "correct": false,
        "feedback": "Chose only P and Q. Stopped at the segment drawn in Step 1, but Step 3 marks R on the ray at \\(5\\) cm from Q, and that fixes R as well.",
        "misconceptionId": "G8-STEP:d11-D"
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 7, \\(8\\) or \\(9\\) objective covers what a described construction has fixed after a step.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-STEP:d11-A",
        "description": "Chose P, Q, R and S",
        "rootCause": "Error Location Misidentified — Counted all four corners of the named quadrilateral as fixed, but S needs the two arcs of Steps \\(4\\) and \\(5\\), which come after Step 3.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G8-STEP:d11-C",
        "description": "Chose P, Q and S",
        "rootCause": "Error Location Misidentified — Took the vertex that the later arcs aim at as fixed, but the arc of Step 4 is a single arc and Step 5 has not been done, and R is already fixed by Step 3.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G8-STEP:d11-D",
        "description": "Chose only P and Q",
        "rootCause": "Error Location Misidentified — Stopped at the segment drawn in Step 1, but Step 3 marks R on the ray at \\(5\\) cm from Q, and that fixes R as well.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      }
    ]
  },
  {
    "itemId": "d12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Congruent, similar and symmetric quadrilaterals",
    "question": "In the figure, ABCD is a rhombus that is not a square. What is its order of rotational symmetry?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 362.053 298.89\" width=\"362.053\" height=\"298.89\" role=\"img\" aria-label=\"A polygon ABCD with four sides; a dot at the centre marked O, with a dashed line from O to A and another to C and an arc between them.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A polygon ABCD with four sides; a dot at the centre marked O, with a dashed line from O to A and another to C and an arc between them.</title>\n<polygon class=\"shape\" data-names=\"ABCD\" points=\"76.349,222.741 232.349,222.741 285.704,76.149 129.704,76.149\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<line class=\"rot-ray\" x1=\"181.027\" y1=\"149.445\" x2=\"76.349\" y2=\"222.741\" stroke=\"#bb7125\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<line class=\"rot-ray\" x1=\"181.027\" y1=\"149.445\" x2=\"285.704\" y2=\"76.149\" stroke=\"#bb7125\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<path class=\"rot-arc\" d=\"M 168.248 158.393 A 15.6 15.6 0 0 0 193.805 140.497\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2.4\"/>\n<circle class=\"rot-centre\" cx=\"181.027\" cy=\"149.445\" r=\"3.5\" fill=\"#1f2937\"/>\n<text class=\"vertex\" x=\"173.57\" y=\"138.796\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">O</text>\n<text class=\"vertex\" x=\"65.7\" y=\"230.198\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">A</text>\n<text class=\"vertex\" x=\"239.805\" y=\"233.39\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">B</text>\n<text class=\"vertex\" x=\"296.353\" y=\"68.692\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">C</text>\n<text class=\"vertex\" x=\"122.248\" y=\"65.5\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">D</text>\n</svg></div>",
    "options": [
      {
        "text": "order \\(2\\)",
        "correct": true,
        "feedback": "Correct. A half-turn about O takes A onto C and B onto D, so the rhombus fits onto itself after \\(180^{\\circ}\\), and \\(360^{\\circ} ÷ 180^{\\circ} = 2\\) fits in a full turn. The order is \\(2\\)."
      },
      {
        "text": "order \\(4\\)",
        "correct": false,
        "feedback": "Chose order \\(4\\). Counted the \\(4\\) corners and gave that as the order, but a rhombus that is not a square fits onto itself only twice in a full turn, at the start and after a half-turn. The order is \\(2\\).",
        "misconceptionId": "G8-ORDERROT:d12-B"
      },
      {
        "text": "order \\(1\\)",
        "correct": false,
        "feedback": "Chose order \\(1\\). Took the slanted rhombus as fitting onto itself only after a full turn. A half-turn about O takes A onto C and B onto D, so it fits twice and the order is \\(2\\).",
        "misconceptionId": "G8-ROTATE:d12-C"
      },
      {
        "text": "order \\(8\\)",
        "correct": false,
        "feedback": "Chose order \\(8\\). Added the \\(4\\) corners to the \\(4\\) sides, \\(4 + 4 = 8\\), but the order counts the fits in one full turn, not the parts of the shape. The rhombus fits twice, so the order is \\(2\\).",
        "misconceptionId": "G8-ORDERROT:d12-D"
      }
    ],
    "backward": "Stage 7 7Gg.10 and Stage 8 8Gg.09, order of rotational symmetry.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-ORDERROT:d12-B",
        "description": "Chose order \\(4\\)",
        "rootCause": "Order of Rotational Symmetry Miscounted (Fits in a Full Turn) — Counted the \\(4\\) corners and gave that as the order, but a rhombus that is not a square fits onto itself only twice in a full turn, at the start and after a half-turn.",
        "remediation": "The order is \\(2\\)."
      },
      {
        "misconceptionId": "G8-ROTATE:d12-C",
        "description": "Chose order \\(1\\)",
        "rootCause": "Rotation Turned the Wrong Way or About the Wrong Centre — Took the slanted rhombus as fitting onto itself only after a full turn.",
        "remediation": "A half-turn about O takes A onto C and B onto D, so it fits twice and the order is \\(2\\)."
      },
      {
        "misconceptionId": "G8-ORDERROT:d12-D",
        "description": "Chose order \\(8\\)",
        "rootCause": "Order of Rotational Symmetry Miscounted (Fits in a Full Turn) — Added the \\(4\\) corners to the \\(4\\) sides, \\(4 + 4 = 8\\), but the order counts the fits in one full turn, not the parts of the shape.",
        "remediation": "The rhombus fits twice, so the order is \\(2\\)."
      }
    ]
  },
  {
    "itemId": "d13",
    "order": 13,
    "cluster": "C1",
    "clusterName": "Family and hierarchy",
    "question": "How many of a square, a rectangle, a rhombus, a parallelogram, a kite and an isosceles trapezium are always parallelograms?",
    "options": [
      {
        "text": "\\(2\\) shapes",
        "correct": false,
        "feedback": "Chose \\(2\\) shapes. Counted only the rhombus and the parallelogram and left out the square and the rectangle. A square and a rectangle have two pairs of parallel sides, so they are parallelograms too.",
        "misconceptionId": "G8-QUADNAME:d13-A"
      },
      {
        "text": "\\(3\\) shapes",
        "correct": false,
        "feedback": "Chose \\(3\\) shapes. Counted the rectangle, the rhombus and the parallelogram and left the square out as a family of its own. A square has two pairs of parallel sides, so it is a parallelogram as well.",
        "misconceptionId": "G8-QUADNAME:d13-B"
      },
      {
        "text": "\\(5\\) shapes",
        "correct": false,
        "feedback": "Chose \\(5\\) shapes. Counted the kite as well, because a kite has two pairs of equal sides. A kite with sides \\(5\\) cm and \\(8\\) cm has no parallel sides, so it is not always a parallelogram.",
        "misconceptionId": "G8-QUADNAME:d13-C"
      },
      {
        "text": "\\(4\\) shapes",
        "correct": true,
        "feedback": "Correct. A parallelogram has two pairs of parallel sides. The square, the rectangle, the rhombus and the parallelogram each always have them; the kite and the isosceles trapezium do not, so \\(4\\) shapes."
      }
    ],
    "backward": "Stage 8 8Gg.01, the hierarchy of quadrilaterals.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-QUADNAME:d13-A",
        "description": "Chose \\(2\\) shapes",
        "rootCause": "Quadrilateral Named From the Wrong Property (Parallel and Equal Sides) — Counted only the rhombus and the parallelogram and left out the square and the rectangle.",
        "remediation": "A square and a rectangle have two pairs of parallel sides, so they are parallelograms too."
      },
      {
        "misconceptionId": "G8-QUADNAME:d13-B",
        "description": "Chose \\(3\\) shapes",
        "rootCause": "Quadrilateral Named From the Wrong Property (Parallel and Equal Sides) — Counted the rectangle, the rhombus and the parallelogram and left the square out as a family of its own.",
        "remediation": "A square has two pairs of parallel sides, so it is a parallelogram as well."
      },
      {
        "misconceptionId": "G8-QUADNAME:d13-C",
        "description": "Chose \\(5\\) shapes",
        "rootCause": "Quadrilateral Named From the Wrong Property (Parallel and Equal Sides) — Counted the kite as well, because a kite has two pairs of equal sides.",
        "remediation": "A kite with sides \\(5\\) cm and \\(8\\) cm has no parallel sides, so it is not always a parallelogram."
      }
    ]
  },
  {
    "itemId": "d14",
    "order": 14,
    "cluster": "C2",
    "clusterName": "Angles and sides",
    "question": "A signboard is the parallelogram ABCD with \\(AB = 5\\) cm and \\(BC = 3\\) cm. What is the perimeter of the signboard?",
    "options": [
      {
        "text": "\\(8\\) cm",
        "correct": false,
        "feedback": "Chose \\(8\\) cm. Added the two different sides once, \\(5 + 3 = 8\\), and stopped. The perimeter goes all the way round, and \\(AB = CD\\) and \\(BC = DA\\), so it is \\(2 × 8 = 16\\) cm.",
        "misconceptionId": "G8-QUADANGLE:d14-A"
      },
      {
        "text": "\\(16\\) cm",
        "correct": true,
        "feedback": "Correct. Opposite sides of a parallelogram are equal, so the sides are \\(5\\), \\(3\\), \\(5\\) and \\(3\\): \\(5 + 3 + 5 + 3 = 16\\), so \\(16\\) cm."
      },
      {
        "text": "\\(13\\) cm",
        "correct": false,
        "feedback": "Chose \\(13\\) cm. Added three sides, \\(5 + 5 + 3 = 13\\), and left one \\(3\\) cm side out. All four sides count: \\(5 + 3 + 5 + 3 = 16\\) cm.",
        "misconceptionId": "G8-AREAPERIM:d14-C"
      },
      {
        "text": "\\(32\\) cm",
        "correct": false,
        "feedback": "Chose \\(32\\) cm. Multiplied the sum of the two sides by \\(4\\), \\(8 × 4 = 32\\), after already counting both pairs. Doubling \\(5 + 3 = 8\\) once gives \\(16\\) cm.",
        "misconceptionId": "G8-COUNT:d14-D"
      }
    ],
    "backward": "Stage 8 8Gg.01, a parallelogram has equal opposite sides.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-QUADANGLE:d14-A",
        "description": "Chose \\(8\\) cm",
        "rootCause": "Quadrilateral Angle Sum Misused (Equal Angles and 360) — Added the two different sides once, \\(5 + 3 = 8\\), and stopped.",
        "remediation": "The perimeter goes all the way round, and \\(AB = CD\\) and \\(BC = DA\\), so it is \\(2 × 8 = 16\\) cm."
      },
      {
        "misconceptionId": "G8-AREAPERIM:d14-C",
        "description": "Chose \\(13\\) cm",
        "rootCause": "Area and Perimeter Confused — Added three sides, \\(5 + 5 + 3 = 13\\), and left one \\(3\\) cm side out.",
        "remediation": "All four sides count: \\(5 + 3 + 5 + 3 = 16\\) cm."
      },
      {
        "misconceptionId": "G8-COUNT:d14-D",
        "description": "Chose \\(32\\) cm",
        "rootCause": "Counting Off-By-One — Multiplied the sum of the two sides by \\(4\\), \\(8 × 4 = 32\\), after already counting both pairs.",
        "remediation": "Doubling \\(5 + 3 = 8\\) once gives \\(16\\) cm."
      }
    ]
  },
  {
    "itemId": "d15",
    "order": 15,
    "cluster": "C3",
    "clusterName": "Diagonals",
    "question": "In rectangle ABCD the diagonals meet at O and \\(AC = 16\\) cm. Find the length of OB.",
    "options": [
      {
        "text": "\\(8\\) cm",
        "correct": true,
        "feedback": "Correct. The diagonals of a rectangle are equal, so \\(BD = AC = 16\\) cm, and they bisect each other, so \\(OB = 16 ÷ 2 = 8\\) cm."
      },
      {
        "text": "\\(16\\) cm",
        "correct": false,
        "feedback": "Chose \\(16\\) cm. Used the equal diagonals to get \\(BD = 16\\) cm and gave the whole diagonal as OB. OB is only a part of BD, and the diagonals bisect each other, so \\(OB = 16 ÷ 2 = 8\\) cm.",
        "misconceptionId": "G8-INCOMPLETE:d15-B"
      },
      {
        "text": "\\(4\\) cm",
        "correct": false,
        "feedback": "Chose \\(4\\) cm. Halved AC to get \\(8\\) cm and then halved again, \\(8 ÷ 2 = 4\\) cm. Only one halving is needed, because OB is half of BD and \\(BD = AC\\), so \\(OB = 16 ÷ 2 = 8\\) cm.",
        "misconceptionId": "G8-TRIHALF:d15-C"
      },
      {
        "text": "\\(32\\) cm",
        "correct": false,
        "feedback": "Chose \\(32\\) cm. Added the two equal diagonals, \\(16 + 16 = 32\\) cm, and gave the total as OB. OB is a half of one diagonal, so \\(OB = 16 ÷ 2 = 8\\) cm.",
        "misconceptionId": "G8-TRIHALF:d15-D"
      }
    ],
    "backward": "Stage 8 8Gg.01 covers the equal, bisecting diagonals of a rectangle.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-INCOMPLETE:d15-B",
        "description": "Chose \\(16\\) cm",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Used the equal diagonals to get \\(BD = 16\\) cm and gave the whole diagonal as OB.",
        "remediation": "OB is only a part of BD, and the diagonals bisect each other, so \\(OB = 16 ÷ 2 = 8\\) cm."
      },
      {
        "misconceptionId": "G8-TRIHALF:d15-C",
        "description": "Chose \\(4\\) cm",
        "rootCause": "Triangle Area Not Halved, or Halved Twice — Halved AC to get \\(8\\) cm and then halved again, \\(8 ÷ 2 = 4\\) cm.",
        "remediation": "Only one halving is needed, because OB is half of BD and \\(BD = AC\\), so \\(OB = 16 ÷ 2 = 8\\) cm."
      },
      {
        "misconceptionId": "G8-TRIHALF:d15-D",
        "description": "Chose \\(32\\) cm",
        "rootCause": "Triangle Area Not Halved, or Halved Twice — Added the two equal diagonals, \\(16 + 16 = 32\\) cm, and gave the total as OB.",
        "remediation": "OB is a half of one diagonal, so \\(OB = 16 ÷ 2 = 8\\) cm."
      }
    ]
  },
  {
    "itemId": "d16",
    "order": 16,
    "cluster": "C4",
    "clusterName": "How many measurements fix a quadrilateral",
    "question": "A frame has four rods \\(AB = 6\\) cm, \\(BC = 7\\) cm, \\(CD = 8\\) cm and \\(DA = 9\\) cm, with a fifth rod, the brace \\(BD = 10\\) cm. How many of the five rods are sides of triangle ABD?",
    "options": [
      {
        "text": "\\(2\\) rods",
        "correct": false,
        "feedback": "Chose \\(2\\) rods. Counted AB and DA, \\(1 + 1 = 2\\), and left out the brace BD, which is the third side of triangle ABD.",
        "misconceptionId": "G8-VOLLAYER:d16-A"
      },
      {
        "text": "\\(4\\) rods",
        "correct": false,
        "feedback": "Chose \\(4\\) rods. Counted AB, DA and BD and also BC, \\(3 + 1 = 4\\), because BC touches the triangle at B, though BC is a side of triangle BCD.",
        "misconceptionId": "G8-FACECOUNT:d16-B"
      },
      {
        "text": "\\(3\\) rods",
        "correct": true,
        "feedback": "Correct. Triangle ABD has corners A, B and D, so its sides are AB, DA and the brace BD, which is \\(1 + 1 + 1 = 3\\) rods; BC and CD belong to triangle BCD."
      },
      {
        "text": "\\(5\\) rods",
        "correct": false,
        "feedback": "Chose \\(5\\) rods. Counted every rod in the frame, \\(4 + 1 = 5\\), without asking which of them make up the one triangle ABD.",
        "misconceptionId": "G8-COUNT:d16-D"
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 7, \\(8\\) or \\(9\\) objective covers how a diagonal splits the data of a quadrilateral into two triangles.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-VOLLAYER:d16-A",
        "description": "Chose \\(2\\) rods",
        "rootCause": "Volume Found From Too Few Dimensions (Layers) — Counted AB and DA, \\(1 + 1 = 2\\), and left out the brace BD, which is the third side of triangle ABD.",
        "remediation": "Volume = the base area × the height: one layer of cubes, then as many layers as the height."
      },
      {
        "misconceptionId": "G8-FACECOUNT:d16-B",
        "description": "Chose \\(4\\) rods",
        "rootCause": "Faces of a Cuboid Miscounted (Surface Area) — Counted AB, DA and BD and also BC, \\(3 + 1 = 4\\), because BC touches the triangle at B, though BC is a side of triangle BCD.",
        "remediation": "A cuboid has 6 faces in 3 equal pairs; a closed cube has 6 equal faces. List every pair before adding, and leave out only faces that are hidden or missing."
      },
      {
        "misconceptionId": "G8-COUNT:d16-D",
        "description": "Chose \\(5\\) rods",
        "rootCause": "Counting Off-By-One — Counted every rod in the frame, \\(4 + 1 = 5\\), without asking which of them make up the one triangle ABD.",
        "remediation": "Count with a small case first and decide whether the end points are included."
      }
    ]
  },
  {
    "itemId": "d17",
    "order": 17,
    "cluster": "C5",
    "clusterName": "Constructions, described",
    "question": "A learner draws a line with a point P on it and follows the steps below. What size is ∠QPR? Step 1: With centre P draw an arc cutting the line at Q. Step 2: With centre Q and the same radius draw an arc cutting the first arc at R. Step 3: Draw the ray PR.",
    "options": [
      {
        "text": "\\(\\angle QPR = 90^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(\\angle QPR = 90^{\\circ}\\). Read the two arcs as the start of a perpendicular, but a perpendicular needs arcs from two points of the line with a larger radius. These arcs have radius PQ, so triangle PQR has equal sides and \\(\\angle QPR = 60^{\\circ}\\).",
        "misconceptionId": "G8-CIRCLE:d17-A"
      },
      {
        "text": "\\(\\angle QPR = 30^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(\\angle QPR = 30^{\\circ}\\). Halved the angle, as if the ray PR were a bisector, but no bisecting arcs are drawn. The ray PR goes straight to R, so ∠QPR is the full \\(60^{\\circ}\\).",
        "misconceptionId": "G8-TRIHALF:d17-B"
      },
      {
        "text": "\\(\\angle QPR = 120^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(\\angle QPR = 120^{\\circ}\\). Took the angle between PR and the other half of the line, which is \\(180^{\\circ} − 60^{\\circ} = 120^{\\circ}\\), instead of ∠QPR itself, which is the \\(60^{\\circ}\\) angle at P in the triangle.",
        "misconceptionId": "G8-TRIHALF:d17-C"
      },
      {
        "text": "\\(\\angle QPR = 60^{\\circ}\\)",
        "correct": true,
        "feedback": "Correct. \\(PR = PQ\\) because R is on the first arc, and \\(QR = PQ\\) because the same radius is used at Q, so triangle PQR has three equal sides and each angle is \\(60^{\\circ}\\)."
      }
    ],
    "backward": "Stage 9 Chapter 5, the compass construction of \\(60^{\\circ}\\) by an equilateral triangle.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-CIRCLE:d17-A",
        "description": "Chose \\(\\angle QPR = 90^{\\circ}\\)",
        "rootCause": "Circle Parts Confused (Radius, Diameter, Chord) — Read the two arcs as the start of a perpendicular, but a perpendicular needs arcs from two points of the line with a larger radius.",
        "remediation": "These arcs have radius PQ, so triangle PQR has equal sides and \\(\\angle QPR = 60^{\\circ}\\)."
      },
      {
        "misconceptionId": "G8-TRIHALF:d17-B",
        "description": "Chose \\(\\angle QPR = 30^{\\circ}\\)",
        "rootCause": "Triangle Area Not Halved, or Halved Twice — Halved the angle, as if the ray PR were a bisector, but no bisecting arcs are drawn.",
        "remediation": "The ray PR goes straight to R, so ∠QPR is the full \\(60^{\\circ}\\)."
      },
      {
        "misconceptionId": "G8-TRIHALF:d17-C",
        "description": "Chose \\(\\angle QPR = 120^{\\circ}\\)",
        "rootCause": "Triangle Area Not Halved, or Halved Twice — Took the angle between PR and the other half of the line, which is \\(180^{\\circ} − 60^{\\circ} = 120^{\\circ}\\), instead of ∠QPR itself, which is the \\(60^{\\circ}\\) angle at P in the triangle.",
        "remediation": "A triangle is half of the rectangle with the same base and height: base × height ÷ 2, halving once."
      }
    ]
  },
  {
    "itemId": "d18",
    "order": 18,
    "cluster": "C6",
    "clusterName": "Congruent, similar and symmetric quadrilaterals",
    "question": "Quadrilateral ABCD is congruent to PQRS, with A matching R, B matching S, C matching P and D matching Q. \\(AB = 23\\) cm and \\(CD = 29\\) cm. What is the length of RS?",
    "options": [
      {
        "text": "\\(29\\) cm",
        "correct": false,
        "feedback": "Chose \\(29\\) cm. Matched RS with CD because both are the third and fourth letters of the names. The stem pairs C with P and D with Q, so CD matches PQ, and RS matches \\(AB = 23\\) cm.",
        "misconceptionId": "G8-VOLLAYER:d18-A"
      },
      {
        "text": "\\(52\\) cm",
        "correct": false,
        "feedback": "Chose \\(52\\) cm. Added the two given lengths, \\(23 + 29 = 52\\), but a side of a congruent quadrilateral equals its matching side and is not a sum. RS matches AB, so \\(RS = 23\\) cm.",
        "misconceptionId": "G8-QUADNAME:d18-B"
      },
      {
        "text": "\\(23\\) cm",
        "correct": true,
        "feedback": "Correct. R matches A and S matches B, so RS matches AB, and matching sides of congruent quadrilaterals are equal. \\(RS = 23\\) cm."
      },
      {
        "text": "\\(6\\) cm",
        "correct": false,
        "feedback": "Chose \\(6\\) cm. Subtracted the two given lengths, \\(29 − 23 = 6\\), but congruent sides are equal, not different. RS matches AB, so \\(RS = 23\\) cm.",
        "misconceptionId": "G8-ORDER:d18-D"
      }
    ],
    "backward": "Stage 7 7Gg.02, corresponding sides of congruent shapes.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-VOLLAYER:d18-A",
        "description": "Chose \\(29\\) cm",
        "rootCause": "Volume Found From Too Few Dimensions (Layers) — Matched RS with CD because both are the third and fourth letters of the names.",
        "remediation": "The stem pairs C with P and D with Q, so CD matches PQ, and RS matches \\(AB = 23\\) cm."
      },
      {
        "misconceptionId": "G8-QUADNAME:d18-B",
        "description": "Chose \\(52\\) cm",
        "rootCause": "Quadrilateral Named From the Wrong Property (Parallel and Equal Sides) — Added the two given lengths, \\(23 + 29 = 52\\), but a side of a congruent quadrilateral equals its matching side and is not a sum.",
        "remediation": "RS matches AB, so \\(RS = 23\\) cm."
      },
      {
        "misconceptionId": "G8-ORDER:d18-D",
        "description": "Chose \\(6\\) cm",
        "rootCause": "Numbers Compared or Ordered Incorrectly — Subtracted the two given lengths, \\(29 − 23 = 6\\), but congruent sides are equal, not different.",
        "remediation": "RS matches AB, so \\(RS = 23\\) cm."
      }
    ]
  },
  {
    "itemId": "d19",
    "order": 19,
    "cluster": "C1",
    "clusterName": "Family and hierarchy",
    "question": "Which of a rectangle ABCD, a rhombus EFGH, a kite JKLM and an isosceles trapezium NPQR always has two pairs of parallel sides and four right angles?",
    "options": [
      {
        "text": "rhombus EFGH",
        "correct": false,
        "feedback": "Chose rhombus EFGH. Used the two pairs of parallel sides and stopped, without testing the corners. A rhombus with a \\(70^{\\circ}\\) angle has no right angle, so it does not always have four right angles.",
        "misconceptionId": "G8-POLYNAME:d19-A"
      },
      {
        "text": "rectangle ABCD",
        "correct": true,
        "feedback": "Correct. A rectangle has two pairs of parallel sides and four right angles. The rhombus has no right angle in general, the kite has no parallel sides in general, and the isosceles trapezium, which is not a parallelogram, has only one pair."
      },
      {
        "text": "kite JKLM",
        "correct": false,
        "feedback": "Chose kite JKLM. Took diagonals that cross at right angles as a sign of right angles at the corners. The crossing of the diagonals says nothing about the corners, and a kite does not always have even one pair of parallel sides.",
        "misconceptionId": "G8-POLYNAME:d19-C"
      },
      {
        "text": "isosceles trapezium NPQR",
        "correct": false,
        "feedback": "Chose isosceles trapezium NPQR. Counted its pair of parallel sides as two pairs and its equal legs as right angles. An isosceles trapezium that is not a parallelogram has only one pair of parallel sides and, in general, no right angle.",
        "misconceptionId": "G8-QUADNAME:d19-D"
      }
    ],
    "backward": "Stage 8 8Gg.01, the hierarchy of quadrilaterals.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-POLYNAME:d19-A",
        "description": "Chose rhombus EFGH",
        "rootCause": "Polygon Named by the Wrong Number of Sides — Used the two pairs of parallel sides and stopped, without testing the corners.",
        "remediation": "A rhombus with a \\(70^{\\circ}\\) angle has no right angle, so it does not always have four right angles."
      },
      {
        "misconceptionId": "G8-POLYNAME:d19-C",
        "description": "Chose kite JKLM",
        "rootCause": "Polygon Named by the Wrong Number of Sides — Took diagonals that cross at right angles as a sign of right angles at the corners.",
        "remediation": "The crossing of the diagonals says nothing about the corners, and a kite does not always have even one pair of parallel sides."
      },
      {
        "misconceptionId": "G8-QUADNAME:d19-D",
        "description": "Chose isosceles trapezium NPQR",
        "rootCause": "Quadrilateral Named From the Wrong Property (Parallel and Equal Sides) — Counted its pair of parallel sides as two pairs and its equal legs as right angles.",
        "remediation": "An isosceles trapezium that is not a parallelogram has only one pair of parallel sides and, in general, no right angle."
      }
    ]
  },
  {
    "itemId": "d20",
    "order": 20,
    "cluster": "C2",
    "clusterName": "Angles and sides",
    "question": "Two adjacent angles of a parallelogram are \\((2x + 30)\\)° and \\((3x + 10)\\)°. What is the value of \\(x\\)?",
    "options": [
      {
        "text": "\\(28\\)",
        "correct": true,
        "feedback": "Correct. Adjacent angles add to \\(180^{\\circ}\\), so \\((2x + 30) + (3x + 10) = 180\\), \\(5x + 40 = 180\\), \\(5x = 140\\) and \\(x = 28\\)."
      },
      {
        "text": "\\(20\\)",
        "correct": false,
        "feedback": "Chose \\(20\\). Set the two angles equal, \\(2x + 30 = 3x + 10\\), so \\(x = 20\\), but adjacent angles of a parallelogram are not equal. They add to \\(180^{\\circ}\\), so \\(5x + 40 = 180\\), \\(5x = 140\\) and \\(x = 28\\).",
        "misconceptionId": "G8-QUADNAME:d20-B"
      },
      {
        "text": "\\(64\\)",
        "correct": false,
        "feedback": "Chose \\(64\\). Made the two angles add to \\(360^{\\circ}\\), \\(5x + 40 = 360\\), so \\(x = 64\\). Two adjacent angles of a parallelogram add to \\(180^{\\circ}\\) (all four add to \\(360^{\\circ}\\)), so \\(5x + 40 = 180\\) and \\(x = 28\\).",
        "misconceptionId": "G8-PARALLELPAIR:d20-C"
      },
      {
        "text": "\\(86\\)",
        "correct": false,
        "feedback": "Chose \\(86\\). Found \\(x = 28\\) correctly but gave the first angle, \\(2 × 28 + 30 = 86\\), instead of \\(x\\). The question asks for \\(x\\), which is \\(28\\).",
        "misconceptionId": "G8-WRONGOP:d20-D"
      }
    ],
    "backward": "Stage 7 7Gg.13, co-interior angles between parallel lines sum to \\(180^{\\circ}\\).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-QUADNAME:d20-B",
        "description": "Chose \\(20\\)",
        "rootCause": "Quadrilateral Named From the Wrong Property (Parallel and Equal Sides) — Set the two angles equal, \\(2x + 30 = 3x + 10\\), so \\(x = 20\\), but adjacent angles of a parallelogram are not equal.",
        "remediation": "They add to \\(180^{\\circ}\\), so \\(5x + 40 = 180\\), \\(5x = 140\\) and \\(x = 28\\)."
      },
      {
        "misconceptionId": "G8-PARALLELPAIR:d20-C",
        "description": "Chose \\(64\\)",
        "rootCause": "Angle Pair Misnamed on Parallel Lines (Equal or Adding to 180) — Made the two angles add to \\(360^{\\circ}\\), \\(5x + 40 = 360\\), so \\(x = 64\\).",
        "remediation": "Two adjacent angles of a parallelogram add to \\(180^{\\circ}\\) (all four add to \\(360^{\\circ}\\)), so \\(5x + 40 = 180\\) and \\(x = 28\\)."
      },
      {
        "misconceptionId": "G8-WRONGOP:d20-D",
        "description": "Chose \\(86\\)",
        "rootCause": "Wrong Operation Substituted — Found \\(x = 28\\) correctly but gave the first angle, \\(2 × 28 + 30 = 86\\), instead of \\(x\\).",
        "remediation": "The question asks for \\(x\\), which is \\(28\\)."
      }
    ]
  },
  {
    "itemId": "d21",
    "order": 21,
    "cluster": "C3",
    "clusterName": "Diagonals",
    "question": "In the figure, ABCD is a rhombus with \\(\\angle ABC = 100^{\\circ}\\), and BD is a diagonal. Find ∠ABD.<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 334.406 304.547\" width=\"334.406\" height=\"304.547\" role=\"img\" aria-label=\"A quadrilateral ABCD; angles marked: 100° at B; AB and BC and CD and DA each marked with one tick; a dashed diagonal BD.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A quadrilateral ABCD; angles marked: 100° at B; AB and BC and CD and DA each marked with one tick; a dashed diagonal BD.</title>\n<polygon class=\"quad\" data-names=\"ABCD\" points=\"75.659,229.089 231.659,229.089 258.748,75.459 102.748,75.459\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<line class=\"tick\" x1=\"153.659\" y1=\"224.929\" x2=\"153.659\" y2=\"233.249\" stroke=\"#4b3317\" stroke-width=\"2\"/>\n<line class=\"tick\" x1=\"241.106\" y1=\"151.551\" x2=\"249.3\" y2=\"152.996\" stroke=\"#4b3317\" stroke-width=\"2\"/>\n<line class=\"tick\" x1=\"180.748\" y1=\"79.619\" x2=\"180.748\" y2=\"71.299\" stroke=\"#4b3317\" stroke-width=\"2\"/>\n<line class=\"tick\" x1=\"93.3\" y1=\"152.996\" x2=\"85.106\" y2=\"151.551\" stroke=\"#4b3317\" stroke-width=\"2\"/>\n<line class=\"diagonal\" x1=\"231.659\" y1=\"229.089\" x2=\"102.748\" y2=\"75.459\" stroke=\"#bb7125\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<path class=\"angle-arc\" d=\"M 236.399 202.203 A 27.3 27.3 0 0 0 204.359 229.089\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2\"/>\n<text stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" class=\"angle-label\" x=\"199.837\" y=\"191.166\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">100°</text>\n<text class=\"vertex\" x=\"65.7\" y=\"237.445\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">A</text>\n<text class=\"vertex\" x=\"240.015\" y=\"239.047\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">B</text>\n<text class=\"vertex\" x=\"268.706\" y=\"67.102\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">C</text>\n<text class=\"vertex\" x=\"94.391\" y=\"65.5\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">D</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(80^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(80^{\\circ}\\). Took the adjacent angle, \\(180^{\\circ} − 100^{\\circ} = 80^{\\circ}\\), as ∠ABD, mixing up the angle at A with the half-angle at B. The half-angle at B is \\(100^{\\circ} ÷ 2 = 50^{\\circ}\\).",
        "misconceptionId": "G8-TRIHALF:d21-A"
      },
      {
        "text": "\\(100^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(100^{\\circ}\\). Read ∠ABD as the whole angle at B without halving it. The diagonal BD splits ∠ABC into two equal angles, so \\(\\angle ABD = 100^{\\circ} ÷ 2 = 50^{\\circ}\\).",
        "misconceptionId": "G8-TRIHALF:d21-B"
      },
      {
        "text": "\\(50^{\\circ}\\)",
        "correct": true,
        "feedback": "Correct. The diagonal BD of a rhombus bisects the angle at B, so \\(\\angle ABD = \\angle ABC ÷ 2 = 100^{\\circ} ÷ 2 = 50^{\\circ}\\)."
      },
      {
        "text": "\\(40^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(40^{\\circ}\\). Halved the adjacent angle, \\(80^{\\circ} ÷ 2 = 40^{\\circ}\\), instead of halving the angle at B. The diagonal BD splits ∠ABC, so \\(\\angle ABD = 100^{\\circ} ÷ 2 = 50^{\\circ}\\).",
        "misconceptionId": "G8-OPSWAP:d21-D"
      }
    ],
    "backward": "Stage 8 8Gg.01 covers the diagonals of a rhombus bisecting its angles.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-TRIHALF:d21-A",
        "description": "Chose \\(80^{\\circ}\\)",
        "rootCause": "Triangle Area Not Halved, or Halved Twice — Took the adjacent angle, \\(180^{\\circ} − 100^{\\circ} = 80^{\\circ}\\), as ∠ABD, mixing up the angle at A with the half-angle at B.",
        "remediation": "The half-angle at B is \\(100^{\\circ} ÷ 2 = 50^{\\circ}\\)."
      },
      {
        "misconceptionId": "G8-TRIHALF:d21-B",
        "description": "Chose \\(100^{\\circ}\\)",
        "rootCause": "Triangle Area Not Halved, or Halved Twice — Read ∠ABD as the whole angle at B without halving it.",
        "remediation": "The diagonal BD splits ∠ABC into two equal angles, so \\(\\angle ABD = 100^{\\circ} ÷ 2 = 50^{\\circ}\\)."
      },
      {
        "misconceptionId": "G8-OPSWAP:d21-D",
        "description": "Chose \\(40^{\\circ}\\)",
        "rootCause": "Wrong Operation Substituted — Halved the adjacent angle, \\(80^{\\circ} ÷ 2 = 40^{\\circ}\\), instead of halving the angle at B.",
        "remediation": "The diagonal BD splits ∠ABC, so \\(\\angle ABD = 100^{\\circ} ÷ 2 = 50^{\\circ}\\)."
      }
    ]
  },
  {
    "itemId": "d22",
    "order": 22,
    "cluster": "C4",
    "clusterName": "How many measurements fix a quadrilateral",
    "question": "Quadrilateral ABCD has \\(AB = 7\\) cm, \\(BC = 5\\) cm, \\(CD = 6\\) cm, \\(DA = 4\\) cm and the diagonal \\(AC = 9\\) cm. Do these five measurements fix one quadrilateral?",
    "options": [
      {
        "text": "Yes, because any five measurements fix one quadrilateral",
        "correct": false,
        "feedback": "Chose Yes, because any five measurements fix one quadrilateral. Took any five measurements as enough, but five angles, for example, never fix a size. These five fix ABCD because they build two triangles, not because there are five.",
        "misconceptionId": "G8-QUADNAME:d22-A"
      },
      {
        "text": "No, four sides can swing, and a diagonal does not stop that",
        "correct": false,
        "feedback": "Chose No, four sides can swing, and a diagonal does not stop that. Used the four-rod swing idea on a frame that has a brace, but the diagonal AC makes two triangles, and a triangle cannot change shape. The brace stops the swing.",
        "misconceptionId": "G8-REPEAT:d22-B"
      },
      {
        "text": "No, both diagonals are needed to fix a quadrilateral",
        "correct": false,
        "feedback": "Chose No, both diagonals are needed to fix a quadrilateral. Counted both diagonals as needed, but one diagonal already makes two triangles that fix the quadrilateral, so the second diagonal is not needed.",
        "misconceptionId": "G8-QUADNAME:d22-C"
      },
      {
        "text": "Yes, triangles ABC and ACD can each be built in only one way",
        "correct": true,
        "feedback": "Correct. The diagonal AC splits ABCD into triangle ABC with sides \\(7\\), \\(5\\) and \\(9\\) and triangle ACD with sides \\(6\\), \\(4\\) and \\(9\\). Since \\(7 + 5 = 12\\) is more than \\(9\\) and \\(6 + 4 = 10\\) is more than \\(9\\), both triangles exist, each has one shape, and with B and D on opposite sides of AC the quadrilateral is fixed."
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 7, \\(8\\) or \\(9\\) objective covers how many measurements fix a quadrilateral.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-QUADNAME:d22-A",
        "description": "Chose Yes, because any five measurements fix one quadrilateral",
        "rootCause": "Quadrilateral Named From the Wrong Property (Parallel and Equal Sides) — Took any five measurements as enough, but five angles, for example, never fix a size.",
        "remediation": "These five fix ABCD because they build two triangles, not because there are five."
      },
      {
        "misconceptionId": "G8-REPEAT:d22-B",
        "description": "Chose No, four sides can swing, and a diagonal does not stop that",
        "rootCause": "Repeating Pattern Position Miscounted — Used the four-rod swing idea on a frame that has a brace, but the diagonal AC makes two triangles, and a triangle cannot change shape.",
        "remediation": "The brace stops the swing."
      },
      {
        "misconceptionId": "G8-QUADNAME:d22-C",
        "description": "Chose No, both diagonals are needed to fix a quadrilateral",
        "rootCause": "Quadrilateral Named From the Wrong Property (Parallel and Equal Sides) — Counted both diagonals as needed, but one diagonal already makes two triangles that fix the quadrilateral, so the second diagonal is not needed.",
        "remediation": "Trapezium: exactly one pair of parallel sides. Parallelogram: two pairs. Rhombus: four equal sides. Rectangle: four right angles. Square: both. Kite: two pairs of equal sides next to each other."
      }
    ]
  },
  {
    "itemId": "d23",
    "order": 23,
    "cluster": "C5",
    "clusterName": "Constructions, described",
    "question": "A tile maker must make a rectangular tile. Which of these is the least data that fixes the tile?",
    "options": [
      {
        "text": "two adjacent sides",
        "correct": true,
        "feedback": "Correct. Every angle is \\(90^{\\circ}\\) and opposite sides are equal, so two adjacent sides give both lengths; one length alone leaves many rectangles, so two is the least."
      },
      {
        "text": "three sides",
        "correct": false,
        "feedback": "Chose three sides. Asked for three sides, but the two adjacent sides already fix a rectangle, since opposite sides are equal and every angle is \\(90^{\\circ}\\).",
        "misconceptionId": "G8-QUADNAME:d23-B"
      },
      {
        "text": "one side",
        "correct": false,
        "feedback": "Chose one side. Took a rectangle to be fixed by one length, as a square is, but its two side lengths can differ, so one side leaves many rectangles. A second adjacent side is needed.",
        "misconceptionId": "G8-QUADNAME:d23-C"
      },
      {
        "text": "one diagonal",
        "correct": false,
        "feedback": "Chose one diagonal. Took the diagonal as the only length needed, but many rectangles of different sides share one diagonal length, so a side is needed as well.",
        "misconceptionId": "G8-QUADNAME:d23-D"
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 7, \\(8\\) or \\(9\\) objective covers the least data that fixes a special quadrilateral.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-QUADNAME:d23-B",
        "description": "Chose three sides",
        "rootCause": "Quadrilateral Named From the Wrong Property (Parallel and Equal Sides) — Asked for three sides, but the two adjacent sides already fix a rectangle, since opposite sides are equal and every angle is \\(90^{\\circ}\\).",
        "remediation": "Trapezium: exactly one pair of parallel sides. Parallelogram: two pairs. Rhombus: four equal sides. Rectangle: four right angles. Square: both. Kite: two pairs of equal sides next to each other."
      },
      {
        "misconceptionId": "G8-QUADNAME:d23-C",
        "description": "Chose one side",
        "rootCause": "Quadrilateral Named From the Wrong Property (Parallel and Equal Sides) — Took a rectangle to be fixed by one length, as a square is, but its two side lengths can differ, so one side leaves many rectangles.",
        "remediation": "A second adjacent side is needed."
      },
      {
        "misconceptionId": "G8-QUADNAME:d23-D",
        "description": "Chose one diagonal",
        "rootCause": "Quadrilateral Named From the Wrong Property (Parallel and Equal Sides) — Took the diagonal as the only length needed, but many rectangles of different sides share one diagonal length, so a side is needed as well.",
        "remediation": "Trapezium: exactly one pair of parallel sides. Parallelogram: two pairs. Rhombus: four equal sides. Rectangle: four right angles. Square: both. Kite: two pairs of equal sides next to each other."
      }
    ]
  },
  {
    "itemId": "d24",
    "order": 24,
    "cluster": "C6",
    "clusterName": "Congruent, similar and symmetric quadrilaterals",
    "question": "PQRS is similar to ABCD, with P matching A and Q matching B. \\(AB = 9\\) cm, \\(BC = 6\\) cm and \\(PQ = 18\\) cm. What is the scale factor from ABCD to PQRS?",
    "options": [
      {
        "text": "scale factor \\(3\\)",
        "correct": false,
        "feedback": "Chose scale factor \\(3\\). Divided PQ by BC, \\(18 ÷ 6 = 3\\), but PQ matches AB and not BC. The pair PQ and AB gives \\(18 ÷ 9 = 2\\).",
        "misconceptionId": "G8-FACTORS:d24-A"
      },
      {
        "text": "scale factor \\(2\\)",
        "correct": true,
        "feedback": "Correct. P matches A and Q matches B, so PQ matches AB, and the scale factor is \\(18 ÷ 9 = 2\\)."
      },
      {
        "text": "scale factor \\(4\\)",
        "correct": false,
        "feedback": "Chose scale factor \\(4\\). Found \\(18 ÷ 9 = 2\\) and then squared it, \\(2 × 2 = 4\\), but lengths are multiplied by the scale factor itself. The scale factor is \\(2\\).",
        "misconceptionId": "G8-FACTORS:d24-C"
      },
      {
        "text": "scale factor \\(9\\)",
        "correct": false,
        "feedback": "Chose scale factor \\(9\\). Took the difference of the matching lengths, \\(18 − 9 = 9\\), as the scale factor, but the scale factor is the number the length is multiplied by: \\(18 ÷ 9 = 2\\).",
        "misconceptionId": "G8-VOLLAYER:d24-D"
      }
    ],
    "backward": "Stage 7 7Gp.06 and Stage 8 8Gp.06, a scale factor from matching lengths.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-FACTORS:d24-A",
        "description": "Chose scale factor \\(3\\)",
        "rootCause": "Factor Left Off the List (or a Non-factor Added) — Divided PQ by BC, \\(18 ÷ 6 = 3\\), but PQ matches AB and not BC.",
        "remediation": "The pair PQ and AB gives \\(18 ÷ 9 = 2\\)."
      },
      {
        "misconceptionId": "G8-FACTORS:d24-C",
        "description": "Chose scale factor \\(4\\)",
        "rootCause": "Factor Left Off the List (or a Non-factor Added) — Found \\(18 ÷ 9 = 2\\) and then squared it, \\(2 × 2 = 4\\), but lengths are multiplied by the scale factor itself.",
        "remediation": "The scale factor is \\(2\\)."
      },
      {
        "misconceptionId": "G8-VOLLAYER:d24-D",
        "description": "Chose scale factor \\(9\\)",
        "rootCause": "Volume Found From Too Few Dimensions (Layers) — Took the difference of the matching lengths, \\(18 − 9 = 9\\), as the scale factor, but the scale factor is the number the length is multiplied by: \\(18 ÷ 9 = 2\\).",
        "remediation": "Volume = the base area × the height: one layer of cubes, then as many layers as the height."
      }
    ]
  }
];

const recheckItems = [
  {
    "itemId": "r1",
    "order": 1,
    "cluster": "C1",
    "clusterName": "Family and hierarchy",
    "question": "A quadrilateral has two pairs of parallel sides. Which ONE extra fact makes it certainly a rhombus?",
    "options": [
      {
        "text": "One angle is a right angle.",
        "correct": false,
        "feedback": "Chose One angle is a right angle. Mixed up the rhombus with the rectangle. A parallelogram with a right angle is a rectangle, and a rectangle \\(8\\) cm by \\(5\\) cm has sides that are not all equal.",
        "misconceptionId": "G8-QUADNAME:r1-A"
      },
      {
        "text": "Its diagonals are equal.",
        "correct": false,
        "feedback": "Chose Its diagonals are equal. Took equal diagonals as the mark of a rhombus. Equal diagonals fit a rectangle \\(8\\) cm by \\(5\\) cm, which has two pairs of parallel sides and is not a rhombus.",
        "misconceptionId": "G8-QUADNAME:r1-B"
      },
      {
        "text": "Opposite sides are equal.",
        "correct": false,
        "feedback": "Chose Opposite sides are equal. Took equal opposite sides as the mark of a rhombus. Every parallelogram already has equal opposite sides, so a parallelogram with sides \\(8\\) cm and \\(5\\) cm still fits and is not a rhombus.",
        "misconceptionId": "G8-QUADNAME:r1-C"
      },
      {
        "text": "All four sides are equal.",
        "correct": true,
        "feedback": "Correct. A quadrilateral with two pairs of parallel sides that also has four equal sides is a rhombus."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the minimum properties that force a name.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-QUADNAME:r1-A",
        "description": "Chose One angle is a right angle.",
        "rootCause": "Quadrilateral Named From the Wrong Property (Parallel and Equal Sides) — Mixed up the rhombus with the rectangle.",
        "remediation": "A parallelogram with a right angle is a rectangle, and a rectangle \\(8\\) cm by \\(5\\) cm has sides that are not all equal."
      },
      {
        "misconceptionId": "G8-QUADNAME:r1-B",
        "description": "Chose Its diagonals are equal.",
        "rootCause": "Quadrilateral Named From the Wrong Property (Parallel and Equal Sides) — Took equal diagonals as the mark of a rhombus.",
        "remediation": "Equal diagonals fit a rectangle \\(8\\) cm by \\(5\\) cm, which has two pairs of parallel sides and is not a rhombus."
      },
      {
        "misconceptionId": "G8-QUADNAME:r1-C",
        "description": "Chose Opposite sides are equal.",
        "rootCause": "Quadrilateral Named From the Wrong Property (Parallel and Equal Sides) — Took equal opposite sides as the mark of a rhombus.",
        "remediation": "Every parallelogram already has equal opposite sides, so a parallelogram with sides \\(8\\) cm and \\(5\\) cm still fits and is not a rhombus."
      }
    ]
  },
  {
    "itemId": "r2",
    "order": 2,
    "cluster": "C2",
    "clusterName": "Angles and sides",
    "question": "In the figure, PQRS is a rhombus with \\(\\angle QRS = 146^{\\circ}\\). What is ∠RSP, marked \\(x\\)?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 441.594 243.098\" width=\"441.594\" height=\"243.098\" role=\"img\" aria-label=\"A quadrilateral PQRS; angles marked: 146° at R; x at S; PQ and QR and RS and SP each marked with one tick. The figure is not drawn to scale.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A quadrilateral PQRS; angles marked: 146° at R; x at S; PQ and QR and RS and SP each marked with one tick. The figure is not drawn to scale.</title>\n<polygon class=\"quad\" data-names=\"PQRS\" points=\"207.462,165.166 363.462,165.166 234.132,77.932 78.132,77.932\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<line class=\"tick\" x1=\"285.462\" y1=\"161.006\" x2=\"285.462\" y2=\"169.326\" stroke=\"#4b3317\" stroke-width=\"2\"/>\n<line class=\"tick\" x1=\"296.471\" y1=\"124.998\" x2=\"301.123\" y2=\"118.1\" stroke=\"#4b3317\" stroke-width=\"2\"/>\n<line class=\"tick\" x1=\"156.132\" y1=\"82.092\" x2=\"156.132\" y2=\"73.772\" stroke=\"#4b3317\" stroke-width=\"2\"/>\n<line class=\"tick\" x1=\"145.123\" y1=\"118.1\" x2=\"140.471\" y2=\"124.998\" stroke=\"#4b3317\" stroke-width=\"2\"/>\n<path class=\"angle-arc\" d=\"M 206.832 77.932 A 27.3 27.3 0 0 0 256.765 93.198\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2\"/>\n<text stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" class=\"angle-label\" x=\"221.104\" y=\"120.544\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">146°</text>\n<path class=\"angle-arc\" d=\"M 100.765 93.198 A 27.3 27.3 0 0 0 105.432 77.932\" fill=\"none\" stroke=\"#051230\" stroke-width=\"2.4\" stroke-dasharray=\"7 4\"/>\n<text stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" class=\"angle-label\" x=\"117.914\" y=\"90.095\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">x</text>\n<text class=\"vertex\" x=\"203.661\" y=\"177.598\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">P</text>\n<text class=\"vertex\" x=\"375.894\" y=\"168.967\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">Q</text>\n<text class=\"vertex\" x=\"237.933\" y=\"65.5\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">R</text>\n<text class=\"vertex\" x=\"65.7\" y=\"74.131\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">S</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(146^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(146^{\\circ}\\). Took ∠RSP as equal to ∠QRS, but the equal angles of a rhombus are opposite ones. ∠RSP is adjacent to ∠QRS and adds to it to make \\(180^{\\circ}\\), so \\(\\angle RSP = 180^{\\circ} − 146^{\\circ} = 34^{\\circ}\\).",
        "misconceptionId": "G8-QUADNAME:r2-A"
      },
      {
        "text": "\\(34^{\\circ}\\)",
        "correct": true,
        "feedback": "Correct. A rhombus is a parallelogram, so adjacent angles add to \\(180^{\\circ}\\): \\(\\angle RSP = 180^{\\circ} − 146^{\\circ} = 34^{\\circ}\\)."
      },
      {
        "text": "\\(73^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(73^{\\circ}\\). Halved the given angle, \\(146^{\\circ} ÷ 2 = 73^{\\circ}\\), as if a diagonal split it. ∠RSP is a whole angle of the rhombus next to ∠QRS, so \\(\\angle RSP = 180^{\\circ} − 146^{\\circ} = 34^{\\circ}\\).",
        "misconceptionId": "G8-QUADNAME:r2-C"
      },
      {
        "text": "\\(56^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(56^{\\circ}\\). Took \\(90^{\\circ}\\) away from the given angle, \\(146^{\\circ} − 90^{\\circ} = 56^{\\circ}\\), as if the two angles made a right angle. Adjacent angles of a rhombus add to \\(180^{\\circ}\\), so \\(\\angle RSP = 180^{\\circ} − 146^{\\circ} = 34^{\\circ}\\).",
        "misconceptionId": "G8-RIGHTASSUME:r2-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the adjacent angle of a parallelogram.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-QUADNAME:r2-A",
        "description": "Chose \\(146^{\\circ}\\)",
        "rootCause": "Quadrilateral Named From the Wrong Property (Parallel and Equal Sides) — Took ∠RSP as equal to ∠QRS, but the equal angles of a rhombus are opposite ones. ∠RSP is adjacent to ∠QRS and adds to it to make \\(180^{\\circ}\\), so \\(\\angle RSP = 180^{\\circ} − 146^{\\circ} = 34^{\\circ}\\).",
        "remediation": "Trapezium: exactly one pair of parallel sides. Parallelogram: two pairs. Rhombus: four equal sides. Rectangle: four right angles. Square: both. Kite: two pairs of equal sides next to each other."
      },
      {
        "misconceptionId": "G8-QUADNAME:r2-C",
        "description": "Chose \\(73^{\\circ}\\)",
        "rootCause": "Quadrilateral Named From the Wrong Property (Parallel and Equal Sides) — Halved the given angle, \\(146^{\\circ} ÷ 2 = 73^{\\circ}\\), as if a diagonal split it. ∠RSP is a whole angle of the rhombus next to ∠QRS, so \\(\\angle RSP = 180^{\\circ} − 146^{\\circ} = 34^{\\circ}\\).",
        "remediation": "Trapezium: exactly one pair of parallel sides. Parallelogram: two pairs. Rhombus: four equal sides. Rectangle: four right angles. Square: both. Kite: two pairs of equal sides next to each other."
      },
      {
        "misconceptionId": "G8-RIGHTASSUME:r2-D",
        "description": "Chose \\(56^{\\circ}\\)",
        "rootCause": "Right Angle Taken Where None Is Given (Angle Total) — Took \\(90^{\\circ}\\) away from the given angle, \\(146^{\\circ} − 90^{\\circ} = 56^{\\circ}\\), as if the two angles made a right angle.",
        "remediation": "Adjacent angles of a rhombus add to \\(180^{\\circ}\\), so \\(\\angle RSP = 180^{\\circ} − 146^{\\circ} = 34^{\\circ}\\)."
      }
    ]
  },
  {
    "itemId": "r3",
    "order": 3,
    "cluster": "C3",
    "clusterName": "Diagonals",
    "question": "Four tiles are each named JKLM: a rhombus, a kite, a parallelogram and an isosceles trapezium. Which tile always has diagonals that cross at right angles and bisect each other?",
    "options": [
      {
        "text": "rhombus JKLM",
        "correct": true,
        "feedback": "Correct. The diagonals of a rhombus bisect each other and cross at right angles, and each of the other three tiles lacks one of these."
      },
      {
        "text": "kite JKLM",
        "correct": false,
        "feedback": "Chose kite JKLM. Took a kite's diagonals to bisect each other, because they cross at right angles. Only one diagonal of a kite is cut in half by the other, unless the kite is a rhombus.",
        "misconceptionId": "G8-QUADNAME:r3-B"
      },
      {
        "text": "isosceles trapezium JKLM",
        "correct": false,
        "feedback": "Chose isosceles trapezium JKLM. Read its equal diagonals as a sign of a balanced shape that crosses neatly. The diagonals of an isosceles trapezium do not bisect each other and do not cross at right angles in general.",
        "misconceptionId": "G8-SIGN:r3-C"
      },
      {
        "text": "parallelogram JKLM",
        "correct": false,
        "feedback": "Chose parallelogram JKLM. Took bisecting diagonals as enough and assumed they also cross at right angles. Every parallelogram has bisecting diagonals, but they cross at right angles only when it is a rhombus.",
        "misconceptionId": "G8-QUADNAME:r3-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for deciding which diagonal property belongs to which family.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-QUADNAME:r3-B",
        "description": "Chose kite JKLM",
        "rootCause": "Quadrilateral Named From the Wrong Property (Parallel and Equal Sides) — Took a kite's diagonals to bisect each other, because they cross at right angles.",
        "remediation": "Only one diagonal of a kite is cut in half by the other, unless the kite is a rhombus."
      },
      {
        "misconceptionId": "G8-SIGN:r3-C",
        "description": "Chose isosceles trapezium JKLM",
        "rootCause": "Sign Error (Negative Numbers) — Read its equal diagonals as a sign of a balanced shape that crosses neatly.",
        "remediation": "The diagonals of an isosceles trapezium do not bisect each other and do not cross at right angles in general."
      },
      {
        "misconceptionId": "G8-QUADNAME:r3-D",
        "description": "Chose parallelogram JKLM",
        "rootCause": "Quadrilateral Named From the Wrong Property (Parallel and Equal Sides) — Took bisecting diagonals as enough and assumed they also cross at right angles.",
        "remediation": "Every parallelogram has bisecting diagonals, but they cross at right angles only when it is a rhombus."
      }
    ]
  },
  {
    "itemId": "r4",
    "order": 4,
    "cluster": "C4",
    "clusterName": "How many measurements fix a quadrilateral",
    "question": "A signboard is a kite KLMN with \\(KL = KN\\) and \\(ML = MN\\), where KL and ML are unequal. What is the smallest number of measurements that fixes the kite?",
    "options": [
      {
        "text": "\\(6\\) measurements",
        "correct": false,
        "feedback": "Chose \\(6\\) measurements. Counted all four sides and both diagonals, \\(4 + 2 = 6\\), though the equal sides repeat a length and no diagonal is needed once a side pair and an angle are known.",
        "misconceptionId": "G8-FACECOUNT:r4-A"
      },
      {
        "text": "\\(2\\) measurements",
        "correct": false,
        "feedback": "Chose \\(2\\) measurements. Counted only the two unequal sides, \\(1 + 1 = 2\\), and left out the angle between them. Two lengths alone leave the angle at L free, so a third measurement is needed.",
        "misconceptionId": "G8-COUNT:r4-B"
      },
      {
        "text": "\\(3\\) measurements",
        "correct": true,
        "feedback": "Correct. The kite has two unequal side lengths, KL and ML, which is \\(2\\) measurements, and one angle such as ∠KLM fixes its shape, \\(1\\) more, so \\(2 + 1 = 3\\) measurements."
      },
      {
        "text": "\\(4\\) measurements",
        "correct": false,
        "feedback": "Chose \\(4\\) measurements. Counted the two unequal sides and both diagonals, \\(2 + 2 = 4\\), as if each diagonal added new information, though the two sides and one angle already fix the kite.",
        "misconceptionId": "G8-QUADNAME:r4-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the fewest measurements that fix a rhombus.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-FACECOUNT:r4-A",
        "description": "Chose \\(6\\) measurements",
        "rootCause": "Faces of a Cuboid Miscounted (Surface Area) — Counted all four sides and both diagonals, \\(4 + 2 = 6\\), though the equal sides repeat a length and no diagonal is needed once a side pair and an angle are known.",
        "remediation": "A cuboid has 6 faces in 3 equal pairs; a closed cube has 6 equal faces. List every pair before adding, and leave out only faces that are hidden or missing."
      },
      {
        "misconceptionId": "G8-COUNT:r4-B",
        "description": "Chose \\(2\\) measurements",
        "rootCause": "Counting Off-By-One — Counted only the two unequal sides, \\(1 + 1 = 2\\), and left out the angle between them.",
        "remediation": "Two lengths alone leave the angle at L free, so a third measurement is needed."
      },
      {
        "misconceptionId": "G8-QUADNAME:r4-D",
        "description": "Chose \\(4\\) measurements",
        "rootCause": "Quadrilateral Named From the Wrong Property (Parallel and Equal Sides) — Counted the two unequal sides and both diagonals, \\(2 + 2 = 4\\), as if each diagonal added new information, though the two sides and one angle already fix the kite.",
        "remediation": "Trapezium: exactly one pair of parallel sides. Parallelogram: two pairs. Rhombus: four equal sides. Rectangle: four right angles. Square: both. Kite: two pairs of equal sides next to each other."
      }
    ]
  },
  {
    "itemId": "r5",
    "order": 5,
    "cluster": "C5",
    "clusterName": "Constructions, described",
    "question": "A signboard ABCD is drawn from the steps below. After which step is vertex D first fixed in position? Step 1: Draw \\(BC = 8\\) cm. Step 2: At B draw a perpendicular to BC. Step 3: Mark A on it with \\(BA = 5\\) cm. Step 4: With centre A and radius \\(8\\) cm draw an arc. Step 5: With centre C and radius \\(5\\) cm draw an arc meeting the first arc at D.",
    "options": [
      {
        "text": "Step 3 (mark A on the perpendicular)",
        "correct": false,
        "feedback": "Chose Step 3 (mark A on the perpendicular). Mixed up the neighbouring vertices and gave D the step that fixes A, but Step 3 places A and D is not yet on the page.",
        "misconceptionId": "G8-STEP:r5-A"
      },
      {
        "text": "Step 5 (arc with centre C meets the first arc at D)",
        "correct": true,
        "feedback": "Correct. Step 4 draws one arc, which holds many possible points for D; only Step 5 draws the second arc that meets it at D, so D is fixed after Step 5."
      },
      {
        "text": "Step 4 (arc with centre A)",
        "correct": false,
        "feedback": "Chose Step 4 (arc with centre A). Took the single arc as fixing D, but every point of that arc is \\(8\\) cm from A, so D could still be anywhere on it until a second arc crosses it.",
        "misconceptionId": "G8-CONSTRUCT:r5-C"
      },
      {
        "text": "Step 2 (perpendicular at B)",
        "correct": false,
        "feedback": "Chose Step 2 (perpendicular at B). Counted the line through B as placing the next vertex, but a line holds many points and fixes no vertex by itself.",
        "misconceptionId": "G8-SOLIDPARTS:r5-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding which vertices a described construction has fixed.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-STEP:r5-A",
        "description": "Chose Step 3 (mark A on the perpendicular)",
        "rootCause": "Error Location Misidentified — Mixed up the neighbouring vertices and gave D the step that fixes A, but Step 3 places A and D is not yet on the page.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G8-CONSTRUCT:r5-C",
        "description": "Chose Step 4 (arc with centre A)",
        "rootCause": "Construction Step Misused (Compass Arcs on an Angle) — Took the single arc as fixing D, but every point of that arc is \\(8\\) cm from A, so D could still be anywhere on it until a second arc crosses it.",
        "remediation": "The compass point stays on the centre and the setting is the distance to the pencil. Equal arcs from both ends of a segment give 60°; wider equal arcs from two marks give a perpendicular or a bisector."
      },
      {
        "misconceptionId": "G8-SOLIDPARTS:r5-D",
        "description": "Chose Step 2 (perpendicular at B)",
        "rootCause": "Faces, Edges and Vertices Confused (3D Shapes) — Counted the line through B as placing the next vertex, but a line holds many points and fixes no vertex by itself.",
        "remediation": "A face is a flat surface, an edge is where two faces meet, a vertex is a corner where edges meet. A cuboid has 6 faces, 12 edges, 8 vertices."
      }
    ]
  },
  {
    "itemId": "r6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Congruent, similar and symmetric quadrilaterals",
    "question": "In the figure, ABCD is a kite that is not a rhombus, drawn with one dashed line. What is its order of rotational symmetry?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 259.412 387.204\" width=\"259.412\" height=\"387.204\" role=\"img\" aria-label=\"A polygon ABCD with four sides; a dashed line through A and C.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A polygon ABCD with four sides; a dashed line through A and C.</title>\n<polygon class=\"shape\" data-names=\"ABCD\" points=\"129.706,83.4 78.576,156.422 129.706,303.804 180.836,156.422\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<line class=\"mirror\" x1=\"129.706\" y1=\"60\" x2=\"129.706\" y2=\"327.204\" stroke=\"#bb7125\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<text class=\"vertex\" x=\"129.706\" y=\"70.4\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">A</text>\n<text class=\"vertex\" x=\"65.7\" y=\"154.627\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">B</text>\n<text class=\"vertex\" x=\"129.706\" y=\"316.804\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">C</text>\n<text class=\"vertex\" x=\"193.712\" y=\"154.627\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">D</text>\n</svg></div>",
    "options": [
      {
        "text": "order \\(3\\)",
        "correct": false,
        "feedback": "Chose order \\(3\\). Left out the corner on the dashed line: \\(4 − 1 = 3\\), but the order counts the fits in one full turn, not the corners. A kite that is not a rhombus fits only at the start, so the order is \\(1\\).",
        "misconceptionId": "G8-ORDERROT:r6-A"
      },
      {
        "text": "order \\(2\\)",
        "correct": false,
        "feedback": "Chose order \\(2\\). Counted the two pairs of equal sides as two fits, but turning the kite half-way round does not bring it onto itself. It fits only after the full turn, so the order is \\(1\\).",
        "misconceptionId": "G8-QUADNAME:r6-B"
      },
      {
        "text": "order \\(4\\)",
        "correct": false,
        "feedback": "Chose order \\(4\\). Counted the \\(4\\) corners as the order, but the order counts the fits in one full turn, and this kite fits only at the start. The order is \\(1\\).",
        "misconceptionId": "G8-ORDERROT:r6-C"
      },
      {
        "text": "order \\(1\\)",
        "correct": true,
        "feedback": "Correct. A kite that is not a rhombus does not fit onto itself after a half-turn or any smaller turn, so it fits only after the full turn of \\(360^{\\circ}\\), and the order is \\(1\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the order of rotational symmetry of a rhombus.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-ORDERROT:r6-A",
        "description": "Chose order \\(3\\)",
        "rootCause": "Order of Rotational Symmetry Miscounted (Fits in a Full Turn) — Left out the corner on the dashed line: \\(4 − 1 = 3\\), but the order counts the fits in one full turn, not the corners.",
        "remediation": "A kite that is not a rhombus fits only at the start, so the order is \\(1\\)."
      },
      {
        "misconceptionId": "G8-QUADNAME:r6-B",
        "description": "Chose order \\(2\\)",
        "rootCause": "Quadrilateral Named From the Wrong Property (Parallel and Equal Sides) — Counted the two pairs of equal sides as two fits, but turning the kite half-way round does not bring it onto itself.",
        "remediation": "It fits only after the full turn, so the order is \\(1\\)."
      },
      {
        "misconceptionId": "G8-ORDERROT:r6-C",
        "description": "Chose order \\(4\\)",
        "rootCause": "Order of Rotational Symmetry Miscounted (Fits in a Full Turn) — Counted the \\(4\\) corners as the order, but the order counts the fits in one full turn, and this kite fits only at the start.",
        "remediation": "The order is \\(1\\)."
      }
    ]
  },
  {
    "itemId": "r7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Family and hierarchy",
    "question": "Which of a parallelogram DEFG, a rectangle HJKL, a kite MNPQ and an isosceles trapezium RSTU always has two pairs of equal adjacent sides and perpendicular diagonals?",
    "options": [
      {
        "text": "parallelogram DEFG",
        "correct": false,
        "feedback": "Chose parallelogram DEFG. Took its two pairs of equal opposite sides as two pairs of equal adjacent sides. In a parallelogram with sides \\(8\\) cm and \\(5\\) cm no two adjacent sides are equal, and its diagonals do not cross at right angles.",
        "misconceptionId": "G8-WRONGOP:r7-A"
      },
      {
        "text": "rectangle HJKL",
        "correct": false,
        "feedback": "Chose rectangle HJKL. Took the crossing of its diagonals as a crossing at right angles. The diagonals of a rectangle \\(8\\) cm by \\(5\\) cm cross at an angle that is not \\(90^{\\circ}\\), and no two adjacent sides are equal.",
        "misconceptionId": "G8-QUADNAME:r7-B"
      },
      {
        "text": "kite MNPQ",
        "correct": true,
        "feedback": "Correct. A kite has two pairs of equal adjacent sides and its diagonals cross at right angles; the other three each fail one of the two properties."
      },
      {
        "text": "isosceles trapezium RSTU",
        "correct": false,
        "feedback": "Chose isosceles trapezium RSTU. Took its equal legs as two pairs of equal adjacent sides. It has only one pair of equal sides, the legs, and they are not next to each other, so it does not fit.",
        "misconceptionId": "G8-PAIRS:r7-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the figure with exactly the stated properties.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-WRONGOP:r7-A",
        "description": "Chose parallelogram DEFG",
        "rootCause": "Wrong Operation Substituted — Took its two pairs of equal opposite sides as two pairs of equal adjacent sides.",
        "remediation": "In a parallelogram with sides \\(8\\) cm and \\(5\\) cm no two adjacent sides are equal, and its diagonals do not cross at right angles."
      },
      {
        "misconceptionId": "G8-QUADNAME:r7-B",
        "description": "Chose rectangle HJKL",
        "rootCause": "Quadrilateral Named From the Wrong Property (Parallel and Equal Sides) — Took the crossing of its diagonals as a crossing at right angles.",
        "remediation": "The diagonals of a rectangle \\(8\\) cm by \\(5\\) cm cross at an angle that is not \\(90^{\\circ}\\), and no two adjacent sides are equal."
      },
      {
        "misconceptionId": "G8-PAIRS:r7-D",
        "description": "Chose isosceles trapezium RSTU",
        "rootCause": "Adding in a Good Order Not Used (Method Choice) — Took its equal legs as two pairs of equal adjacent sides.",
        "remediation": "It has only one pair of equal sides, the legs, and they are not next to each other, so it does not fit."
      }
    ]
  },
  {
    "itemId": "r8",
    "order": 8,
    "cluster": "C2",
    "clusterName": "Angles and sides",
    "question": "A tile is a parallelogram. Two of its adjacent angles are \\(x\\)° and \\((3x + 32)\\)°. What is the value of \\(x\\)?",
    "options": [
      {
        "text": "\\(37\\)",
        "correct": true,
        "feedback": "Correct. Adjacent angles of a parallelogram add to \\(180^{\\circ}\\), so \\(x + (3x + 32) = 180\\), \\(4x + 32 = 180\\), \\(4x = 148\\) and \\(x = 37\\)."
      },
      {
        "text": "\\(45\\)",
        "correct": false,
        "feedback": "Chose \\(45\\). Left the \\(32\\) out of the sum, \\(4x = 180\\), so \\(x = 45\\). The \\(32\\) is part of the second angle, so \\(x + (3x + 32) = 180\\), \\(4x + 32 = 180\\), \\(4x = 148\\) and \\(x = 37\\).",
        "misconceptionId": "G8-OTHER:r8-B"
      },
      {
        "text": "\\(53\\)",
        "correct": false,
        "feedback": "Chose \\(53\\). Added the \\(32\\) instead of taking it away, \\(4x = 180 + 32 = 212\\), so \\(x = 53\\). The \\(32\\) is already inside the angles, so \\(4x = 180 − 32 = 148\\) and \\(x = 37\\).",
        "misconceptionId": "G8-OPSWAP:r8-C"
      },
      {
        "text": "\\(143\\)",
        "correct": false,
        "feedback": "Chose \\(143\\). Found \\(x = 37\\) correctly but gave the second angle, \\(3 × 37 + 32 = 143\\), instead of \\(x\\). The question asks for \\(x\\), which is \\(37\\).",
        "misconceptionId": "G8-WRONGOP:r8-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for adjacent angles written in \\(x\\).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-OTHER:r8-B",
        "description": "Chose \\(45\\)",
        "rootCause": "Not Yet Grouped (Grade 8) — Left the \\(32\\) out of the sum, \\(4x = 180\\), so \\(x = 45\\).",
        "remediation": "The \\(32\\) is part of the second angle, so \\(x + (3x + 32) = 180\\), \\(4x + 32 = 180\\), \\(4x = 148\\) and \\(x = 37\\)."
      },
      {
        "misconceptionId": "G8-OPSWAP:r8-C",
        "description": "Chose \\(53\\)",
        "rootCause": "Wrong Operation Substituted — Added the \\(32\\) instead of taking it away, \\(4x = 180 + 32 = 212\\), so \\(x = 53\\).",
        "remediation": "The \\(32\\) is already inside the angles, so \\(4x = 180 − 32 = 148\\) and \\(x = 37\\)."
      },
      {
        "misconceptionId": "G8-WRONGOP:r8-D",
        "description": "Chose \\(143\\)",
        "rootCause": "Wrong Operation Substituted — Found \\(x = 37\\) correctly but gave the second angle, \\(3 × 37 + 32 = 143\\), instead of \\(x\\).",
        "remediation": "The question asks for \\(x\\), which is \\(37\\)."
      }
    ]
  },
  {
    "itemId": "r9",
    "order": 9,
    "cluster": "C3",
    "clusterName": "Diagonals",
    "question": "In the figure, PQRS is a rhombus signboard with \\(\\angle PQR = 110^{\\circ}\\). A rod runs along the diagonal PR. What angle does the rod make with the side PQ?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 362.053 298.89\" width=\"362.053\" height=\"298.89\" role=\"img\" aria-label=\"A quadrilateral PQRS; angles marked: 110° at Q; a dashed diagonal PR.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A quadrilateral PQRS; angles marked: 110° at Q; a dashed diagonal PR.</title>\n<polygon class=\"quad\" data-names=\"PQRS\" points=\"76.349,222.741 232.349,222.741 285.704,76.149 129.704,76.149\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<line class=\"diagonal\" x1=\"76.349\" y1=\"222.741\" x2=\"285.704\" y2=\"76.149\" stroke=\"#bb7125\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<path class=\"angle-arc\" d=\"M 241.686 197.087 A 27.3 27.3 0 0 0 205.049 222.741\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2\"/>\n<text stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" class=\"angle-label\" x=\"204.465\" y=\"182.919\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">110°</text>\n<text class=\"vertex\" x=\"65.7\" y=\"230.198\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">P</text>\n<text class=\"vertex\" x=\"239.805\" y=\"233.39\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">Q</text>\n<text class=\"vertex\" x=\"296.353\" y=\"68.692\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">R</text>\n<text class=\"vertex\" x=\"122.248\" y=\"65.5\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">S</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(55^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(55^{\\circ}\\). Halved the angle at Q, \\(110^{\\circ} ÷ 2 = 55^{\\circ}\\), although the rod PR starts at P and cuts the angle at P in half. The angle at P is \\(180^{\\circ} − 110^{\\circ} = 70^{\\circ}\\), so the rod makes \\(70^{\\circ} ÷ 2 = 35^{\\circ}\\) with PQ.",
        "misconceptionId": "G8-TRIHALF:r9-A"
      },
      {
        "text": "\\(70^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(70^{\\circ}\\). Found the angle at P, \\(180^{\\circ} − 110^{\\circ} = 70^{\\circ}\\), and gave it as the angle with the rod. The diagonal PR splits ∠SPQ into two equal angles, so the angle with PQ is \\(70^{\\circ} ÷ 2 = 35^{\\circ}\\).",
        "misconceptionId": "G8-XNOTANGLE:r9-B"
      },
      {
        "text": "\\(35^{\\circ}\\)",
        "correct": true,
        "feedback": "Correct. Co-interior angles give \\(\\angle SPQ = 180^{\\circ} − 110^{\\circ} = 70^{\\circ}\\), and the diagonal PR of a rhombus bisects the angle at P, so \\(\\angle QPR = 70^{\\circ} ÷ 2 = 35^{\\circ}\\)."
      },
      {
        "text": "\\(20^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(20^{\\circ}\\). Treated the diagonals as crossing at a right angle inside a triangle with the angle \\(70^{\\circ}\\) at P, and took \\(90^{\\circ} − 70^{\\circ} = 20^{\\circ}\\). The angle ∠QPR is half of the angle at P, so it is \\(70^{\\circ} ÷ 2 = 35^{\\circ}\\).",
        "misconceptionId": "G8-RIGHTASSUME:r9-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the angle in a diagonal triangle.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-TRIHALF:r9-A",
        "description": "Chose \\(55^{\\circ}\\)",
        "rootCause": "Triangle Area Not Halved, or Halved Twice — Halved the angle at Q, \\(110^{\\circ} ÷ 2 = 55^{\\circ}\\), although the rod PR starts at P and cuts the angle at P in half.",
        "remediation": "The angle at P is \\(180^{\\circ} − 110^{\\circ} = 70^{\\circ}\\), so the rod makes \\(70^{\\circ} ÷ 2 = 35^{\\circ}\\) with PQ."
      },
      {
        "misconceptionId": "G8-XNOTANGLE:r9-B",
        "description": "Chose \\(70^{\\circ}\\)",
        "rootCause": "Wrong Value Reported (Solved for x Only) — Found the angle at P, \\(180^{\\circ} − 110^{\\circ} = 70^{\\circ}\\), and gave it as the angle with the rod.",
        "remediation": "The diagonal PR splits ∠SPQ into two equal angles, so the angle with PQ is \\(70^{\\circ} ÷ 2 = 35^{\\circ}\\)."
      },
      {
        "misconceptionId": "G8-RIGHTASSUME:r9-D",
        "description": "Chose \\(20^{\\circ}\\)",
        "rootCause": "Right Angle Taken Where None Is Given (Angle Total) — Treated the diagonals as crossing at a right angle inside a triangle with the angle \\(70^{\\circ}\\) at P, and took \\(90^{\\circ} − 70^{\\circ} = 20^{\\circ}\\).",
        "remediation": "The angle ∠QPR is half of the angle at P, so it is \\(70^{\\circ} ÷ 2 = 35^{\\circ}\\)."
      }
    ]
  },
  {
    "itemId": "r10",
    "order": 10,
    "cluster": "C4",
    "clusterName": "How many measurements fix a quadrilateral",
    "question": "A maker joins strips of \\(7\\) cm, \\(8\\) cm, \\(6\\) cm and \\(5\\) cm in order as ABCD, and fixes a \\(9\\) cm brace from A to C. Does the brace make the shape fixed?",
    "options": [
      {
        "text": "No, the brace is longer than every strip, so it cannot fit",
        "correct": false,
        "feedback": "Chose No, the brace is longer than every strip, so it cannot fit. Believed a brace must be shorter than the strips, but a \\(9\\) cm brace beside strips of up to \\(8\\) cm still closes triangles ABC and ACD. Whether it fits depends on the strips on each side adding to more than \\(9\\).",
        "misconceptionId": "G8-ANGLESUM:r10-A"
      },
      {
        "text": "Yes, the strips on each side of the brace close a triangle with it",
        "correct": true,
        "feedback": "Correct. The brace AC makes triangle ABC with sides \\(7\\), \\(8\\) and \\(9\\), and \\(7 + 8 = 15\\) is more than \\(9\\). It makes triangle ACD with sides \\(6\\), \\(5\\) and \\(9\\), and \\(6 + 5 = 11\\) is more than \\(9\\). Both can be built, each in one way, so the shape is fixed."
      },
      {
        "text": "No, because the strips \\(7\\) cm and \\(8\\) cm are too short to close a triangle with the brace",
        "correct": false,
        "feedback": "Chose No, because the strips \\(7\\) cm and \\(8\\) cm are too short to close a triangle with the brace. Read the triangle test backwards: \\(7 + 8 = 15\\) is more than \\(9\\), so strips \\(7\\) and \\(8\\) do close a triangle with the brace. The strips \\(6\\) and \\(5\\) give \\(6 + 5 = 11\\), also more than \\(9\\), so both triangles exist.",
        "misconceptionId": "G8-ANGLESUM:r10-C"
      },
      {
        "text": "No, an angle must be measured as well as five lengths",
        "correct": false,
        "feedback": "Chose No, an angle must be measured as well as five lengths. Took lengths as unable to fix angles, but the three lengths of a triangle do fix its angles. Two such triangles fix the shape with no angle measured.",
        "misconceptionId": "G8-ANGLESUM:r10-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for checking both triangles that a diagonal makes.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-ANGLESUM:r10-A",
        "description": "Chose No, the brace is longer than every strip, so it cannot fit",
        "rootCause": "Angle Total Used Wrongly (Line, Point, Triangle, Quadrilateral) — Believed a brace must be shorter than the strips, but a \\(9\\) cm brace beside strips of up to \\(8\\) cm still closes triangles ABC and ACD.",
        "remediation": "Whether it fits depends on the strips on each side adding to more than \\(9\\)."
      },
      {
        "misconceptionId": "G8-ANGLESUM:r10-C",
        "description": "Chose No, because the strips \\(7\\) cm and \\(8\\) cm are too short to close a triangle with the brace",
        "rootCause": "Angle Total Used Wrongly (Line, Point, Triangle, Quadrilateral) — Read the triangle test backwards: \\(7 + 8 = 15\\) is more than \\(9\\), so strips \\(7\\) and \\(8\\) do close a triangle with the brace.",
        "remediation": "The strips \\(6\\) and \\(5\\) give \\(6 + 5 = 11\\), also more than \\(9\\), so both triangles exist."
      },
      {
        "misconceptionId": "G8-ANGLESUM:r10-D",
        "description": "Chose No, an angle must be measured as well as five lengths",
        "rootCause": "Angle Total Used Wrongly (Line, Point, Triangle, Quadrilateral) — Took lengths as unable to fix angles, but the three lengths of a triangle do fix its angles.",
        "remediation": "Two such triangles fix the shape with no angle measured."
      }
    ]
  },
  {
    "itemId": "r11",
    "order": 11,
    "cluster": "C5",
    "clusterName": "Constructions, described",
    "question": "A carpenter must cut a rhombus-shaped window frame. Which set below has the fewest measurements and still fixes the frame?",
    "options": [
      {
        "text": "two sides",
        "correct": false,
        "feedback": "Chose two sides. Took a rhombus to need two side lengths, but all four sides of a rhombus are equal, so a second side adds nothing and the shape can still lean over.",
        "misconceptionId": "G8-QUADNAME:r11-A"
      },
      {
        "text": "two angles",
        "correct": false,
        "feedback": "Chose two angles. Used the two different angles of a rhombus as the data, but angles give the shape and never the size, so rhombuses of every size fit.",
        "misconceptionId": "G8-QUADNAME:r11-B"
      },
      {
        "text": "one side",
        "correct": false,
        "feedback": "Chose one side. Took the equal sides of a rhombus as enough, but one side length still allows many rhombuses with different angles, so a diagonal or an angle is also needed.",
        "misconceptionId": "G8-QUADNAME:r11-C"
      },
      {
        "text": "one side and one diagonal",
        "correct": true,
        "feedback": "Correct. The side gives the length of every edge and the diagonal fixes how far the frame leans, so the two together fix one rhombus, and one length alone does not."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the least data that fixes a special quadrilateral.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-QUADNAME:r11-A",
        "description": "Chose two sides",
        "rootCause": "Quadrilateral Named From the Wrong Property (Parallel and Equal Sides) — Took a rhombus to need two side lengths, but all four sides of a rhombus are equal, so a second side adds nothing and the shape can still lean over.",
        "remediation": "Trapezium: exactly one pair of parallel sides. Parallelogram: two pairs. Rhombus: four equal sides. Rectangle: four right angles. Square: both. Kite: two pairs of equal sides next to each other."
      },
      {
        "misconceptionId": "G8-QUADNAME:r11-B",
        "description": "Chose two angles",
        "rootCause": "Quadrilateral Named From the Wrong Property (Parallel and Equal Sides) — Used the two different angles of a rhombus as the data, but angles give the shape and never the size, so rhombuses of every size fit.",
        "remediation": "Trapezium: exactly one pair of parallel sides. Parallelogram: two pairs. Rhombus: four equal sides. Rectangle: four right angles. Square: both. Kite: two pairs of equal sides next to each other."
      },
      {
        "misconceptionId": "G8-QUADNAME:r11-C",
        "description": "Chose one side",
        "rootCause": "Quadrilateral Named From the Wrong Property (Parallel and Equal Sides) — Took the equal sides of a rhombus as enough, but one side length still allows many rhombuses with different angles, so a diagonal or an angle is also needed.",
        "remediation": "Trapezium: exactly one pair of parallel sides. Parallelogram: two pairs. Rhombus: four equal sides. Rectangle: four right angles. Square: both. Kite: two pairs of equal sides next to each other."
      }
    ]
  },
  {
    "itemId": "r12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Congruent, similar and symmetric quadrilaterals",
    "question": "WXYZ is a similar copy of ABCD, and WX matches AB. \\(AB = 4\\) cm, \\(BC = 7\\) cm and \\(WX = 12\\) cm. Find the ratio ABCD : WXYZ in simplest form.",
    "options": [
      {
        "text": "\\(1 : 3\\)",
        "correct": true,
        "feedback": "Correct. WX matches AB, so the lengths are \\(4\\) cm and \\(12\\) cm, giving \\(4 : 12\\), and dividing both by \\(4\\) gives \\(1 : 3\\)."
      },
      {
        "text": "\\(3 : 1\\)",
        "correct": false,
        "feedback": "Chose \\(3 : 1\\). Wrote the larger figure first, \\(12 : 4 = 3 : 1\\), but the ratio asked is ABCD to WXYZ, so the smaller figure comes first: \\(4 : 12 = 1 : 3\\).",
        "misconceptionId": "G8-COMPARE:r12-B"
      },
      {
        "text": "\\(1 : 2\\)",
        "correct": false,
        "feedback": "Chose \\(1 : 2\\). Found how much longer WX is, \\((12 − 4) ÷ 4 = 2\\), and wrote \\(1 : 2\\), but the ratio compares whole lengths and not the increase. It is \\(4 : 12 = 1 : 3\\).",
        "misconceptionId": "G8-COMPARE:r12-C"
      },
      {
        "text": "\\(1 : 12\\)",
        "correct": false,
        "feedback": "Chose \\(1 : 12\\). Put the \\(12\\) cm of WX straight against \\(1\\) and ignored the \\(4\\) cm of AB. The sides of ABCD to WXYZ are \\(4 : 12\\), and dividing both by \\(4\\) gives \\(1 : 3\\).",
        "misconceptionId": "G8-INCOMPLETE:r12-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the scale factor of similar quadrilaterals.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-COMPARE:r12-B",
        "description": "Chose \\(3 : 1\\)",
        "rootCause": "Values Not Actually Compared — Wrote the larger figure first, \\(12 : 4 = 3 : 1\\), but the ratio asked is ABCD to WXYZ, so the smaller figure comes first: \\(4 : 12 = 1 : 3\\).",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
      },
      {
        "misconceptionId": "G8-COMPARE:r12-C",
        "description": "Chose \\(1 : 2\\)",
        "rootCause": "Values Not Actually Compared — Found how much longer WX is, \\((12 − 4) ÷ 4 = 2\\), and wrote \\(1 : 2\\), but the ratio compares whole lengths and not the increase.",
        "remediation": "It is \\(4 : 12 = 1 : 3\\)."
      },
      {
        "misconceptionId": "G8-INCOMPLETE:r12-D",
        "description": "Chose \\(1 : 12\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Put the \\(12\\) cm of WX straight against \\(1\\) and ignored the \\(4\\) cm of AB.",
        "remediation": "The sides of ABCD to WXYZ are \\(4 : 12\\), and dividing both by \\(4\\) gives \\(1 : 3\\)."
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
  title: "Quadrilaterals — Core Fluency",
  subtitle: "Grade 8 · Level 1 · Core Fluency",
  description: "The quadrilateral family, angles and sides, diagonals, how many measurements fix a quadrilateral, constructions, and congruent, similar and symmetric quadrilaterals — warm-up, diagnostic, and spaced recheck for core fluency.",
  clusterNames: CLUSTER_NAMES,
  gateReviewHTML: "<p><strong>Warm-up done.</strong> Next comes the diagnostic. It is not a test and it is not timed, so there is no prize for speed. It checks how secure you already are with: the family of quadrilaterals and how they are related, angles and sides, diagonals, how many measurements fix a quadrilateral, constructions described in words, and congruent, similar and symmetric quadrilaterals. Write your working on paper before you choose. A quadrilateral has four sides. Its corners are named in order, so ABCD has sides AB, BC, CD and DA and diagonals AC and BD. ∠ABC is the angle at B. AB ∥ CD means AB is parallel to CD. A trapezium here is a quadrilateral with at least one pair of parallel sides. You do not need a calculator, and you may not use one. Unless a question says otherwise, a quadrilateral ABCD has its corners in order round it and its diagonals inside it, and a shape counts as a special case of every family that contains it (a square is a rectangle and a rhombus, and a rhombus is a parallelogram and a kite). Some questions show a figure: read it carefully. A figure is drawn exactly unless the question says it is not drawn to scale. Some questions show a figure: read it carefully; it is drawn exactly unless the question says it is not to scale.</p><p>You will meet all six topics, mixed together. Take your time.</p>",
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
