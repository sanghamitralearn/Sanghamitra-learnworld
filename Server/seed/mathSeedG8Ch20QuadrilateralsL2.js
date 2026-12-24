// Quadrilaterals — Grade 8, Level 2 (Advanced Core).
// Warm-up, diagnostic and spaced recheck items, converted from
// ch20-quadrilaterals-level-2.json (v4 text bank) by seed/tools/convertG8Json.js.
// Run with: node seed/mathSeedG8Ch20QuadrilateralsL2.js
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const MathChapter = require('../model/MathChapter');
const MathQuestion = require('../model/MathQuestion');

const GRADE = "grade-8";
const GRADE_LABEL = "Grade 8";
const CHAPTER_SLUG = "ch-20-quadrilaterals";
const CHAPTER_NAME = "Quadrilaterals";
const LEVEL = 2;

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
    "question": "In quadrilateral EFGH, \\(EF = EH = 6\\) cm and \\(GF = GH = 9\\) cm. What is the most specific name for EFGH?",
    "options": [
      {
        "text": "parallelogram EFGH",
        "correct": false,
        "feedback": "Chose parallelogram EFGH. Took the two pairs of equal sides as pairs of opposite sides. The equal sides EF and EH are next to each other, and a parallelogram has its equal sides opposite.",
        "misconceptionId": "G8-WRONGOP:w1-A"
      },
      {
        "text": "trapezium EFGH",
        "correct": false,
        "feedback": "Chose trapezium EFGH. Looked for a pair of parallel sides and named the figure by the broadest name. Nothing says any sides are parallel, and the two pairs of equal adjacent sides give a more specific name.",
        "misconceptionId": "G8-QUADNAME:w1-B"
      },
      {
        "text": "kite EFGH",
        "correct": true,
        "feedback": "Correct. \\(EF = EH\\) and \\(GF = GH\\) are two pairs of equal adjacent sides, and \\(6\\) cm and \\(9\\) cm differ, so the sides are not all equal. The most specific name is kite."
      },
      {
        "text": "rhombus EFGH",
        "correct": false,
        "feedback": "Chose rhombus EFGH. Read the two pairs of equal sides as four equal sides. \\(EF = 6\\) cm and \\(GF = 9\\) cm are different lengths, so the four sides are not equal.",
        "misconceptionId": "G8-PAIRS:w1-D"
      }
    ],
    "retryHint": "Write down which sides are equal and whether the equal sides are next to each other or opposite. Then ask whether all four lengths agree.",
    "backward": "Stage 8 8Gg.01, the hierarchy of quadrilaterals.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-WRONGOP:w1-A",
        "description": "Chose parallelogram EFGH",
        "rootCause": "Wrong Operation Substituted — Took the two pairs of equal sides as pairs of opposite sides.",
        "remediation": "The equal sides EF and EH are next to each other, and a parallelogram has its equal sides opposite."
      },
      {
        "misconceptionId": "G8-QUADNAME:w1-B",
        "description": "Chose trapezium EFGH",
        "rootCause": "Quadrilateral Named From the Wrong Property (Parallel and Equal Sides) — Looked for a pair of parallel sides and named the figure by the broadest name.",
        "remediation": "Nothing says any sides are parallel, and the two pairs of equal adjacent sides give a more specific name."
      },
      {
        "misconceptionId": "G8-PAIRS:w1-D",
        "description": "Chose rhombus EFGH",
        "rootCause": "Adding in a Good Order Not Used (Method Choice) — Read the two pairs of equal sides as four equal sides.",
        "remediation": "\\(EF = 6\\) cm and \\(GF = 9\\) cm are different lengths, so the four sides are not equal."
      }
    ]
  },
  {
    "itemId": "w2",
    "order": 2,
    "cluster": "C2",
    "clusterName": "Angles and sides",
    "question": "A tile is a quadrilateral with three angles of \\(96^{\\circ}\\), \\(105^{\\circ}\\) and \\(110^{\\circ}\\). What is its fourth angle?",
    "options": [
      {
        "text": "\\(49^{\\circ}\\)",
        "correct": true,
        "feedback": "Correct. The three angles add to \\(96^{\\circ} + 105^{\\circ} + 110^{\\circ} = 311^{\\circ}\\), and all four angles total \\(360^{\\circ}\\), so the fourth angle is \\(360^{\\circ} − 311^{\\circ} = 49^{\\circ}\\)."
      },
      {
        "text": "\\(131^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(131^{\\circ}\\). Took the four angles to total \\(180^{\\circ}\\) and found the difference, \\(311^{\\circ} − 180^{\\circ} = 131^{\\circ}\\), but the four angles of a quadrilateral total \\(360^{\\circ}\\). The fourth angle is \\(360^{\\circ} − 311^{\\circ} = 49^{\\circ}\\).",
        "misconceptionId": "G8-QUADNAME:w2-B"
      },
      {
        "text": "\\(154^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(154^{\\circ}\\). Subtracted only two of the angles, \\(360^{\\circ} − 96^{\\circ} − 110^{\\circ} = 154^{\\circ}\\), and left the \\(105^{\\circ}\\) angle out. All three given angles are taken away: \\(360^{\\circ} − 311^{\\circ} = 49^{\\circ}\\).",
        "misconceptionId": "G8-INCOMPLETE:w2-C"
      },
      {
        "text": "\\(90^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(90^{\\circ}\\). Shared the total equally, \\(360^{\\circ} ÷ 4 = 90^{\\circ}\\), as if every angle were a right angle. Three angles are given and none is \\(90^{\\circ}\\), so the fourth is \\(360^{\\circ} − 311^{\\circ} = 49^{\\circ}\\).",
        "misconceptionId": "G8-RIGHTASSUME:w2-D"
      }
    ],
    "retryHint": "Add the three angles you are given, then find how much more is needed to reach the total of all four angles.",
    "backward": "Stage 7 7Gg.11, the angle sum of a quadrilateral.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-QUADNAME:w2-B",
        "description": "Chose \\(131^{\\circ}\\)",
        "rootCause": "Quadrilateral Named From the Wrong Property (Parallel and Equal Sides) — Took the four angles to total \\(180^{\\circ}\\) and found the difference, \\(311^{\\circ} − 180^{\\circ} = 131^{\\circ}\\), but the four angles of a quadrilateral total \\(360^{\\circ}\\).",
        "remediation": "The fourth angle is \\(360^{\\circ} − 311^{\\circ} = 49^{\\circ}\\)."
      },
      {
        "misconceptionId": "G8-INCOMPLETE:w2-C",
        "description": "Chose \\(154^{\\circ}\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Subtracted only two of the angles, \\(360^{\\circ} − 96^{\\circ} − 110^{\\circ} = 154^{\\circ}\\), and left the \\(105^{\\circ}\\) angle out.",
        "remediation": "All three given angles are taken away: \\(360^{\\circ} − 311^{\\circ} = 49^{\\circ}\\)."
      },
      {
        "misconceptionId": "G8-RIGHTASSUME:w2-D",
        "description": "Chose \\(90^{\\circ}\\)",
        "rootCause": "Right Angle Taken Where None Is Given (Angle Total) — Shared the total equally, \\(360^{\\circ} ÷ 4 = 90^{\\circ}\\), as if every angle were a right angle.",
        "remediation": "Three angles are given and none is \\(90^{\\circ}\\), so the fourth is \\(360^{\\circ} − 311^{\\circ} = 49^{\\circ}\\)."
      }
    ]
  },
  {
    "itemId": "w3",
    "order": 3,
    "cluster": "C3",
    "clusterName": "Diagonals",
    "question": "The diagonals of quadrilateral HJKL bisect each other and cross at right angles, but they are not equal. What is the most specific name for HJKL?",
    "options": [
      {
        "text": "rectangle HJKL",
        "correct": false,
        "feedback": "Chose rectangle HJKL. Matched the bisecting diagonals to a rectangle and overlooked that the stem says they are not equal. A rectangle's diagonals are always equal, so HJKL, with unequal perpendicular bisecting diagonals, is a rhombus.",
        "misconceptionId": "G8-QUADNAME:w3-A"
      },
      {
        "text": "kite HJKL",
        "correct": false,
        "feedback": "Chose kite HJKL. Took the perpendicular diagonals as the kite's mark and forgot that both diagonals bisect each other here, while only one diagonal of a kite is cut in half. A rhombus is the most specific name.",
        "misconceptionId": "G8-QUADNAME:w3-B"
      },
      {
        "text": "square HJKL",
        "correct": false,
        "feedback": "Chose square HJKL. Took bisecting diagonals that cross at right angles as a square, but a square's diagonals are equal and these are not. Unequal perpendicular bisecting diagonals make a rhombus.",
        "misconceptionId": "G8-QUADNAME:w3-C"
      },
      {
        "text": "rhombus HJKL",
        "correct": true,
        "feedback": "Correct. Diagonals that bisect each other and cross at right angles belong to a rhombus or a square, and a square's diagonals are equal, so HJKL is a rhombus."
      }
    ],
    "retryHint": "List what each diagonal mark says about the diagonals, then pick the family whose diagonals always have all of those marks and not the equal ones.",
    "backward": "Stage 8 8Gg.01 covers which properties each family has.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-QUADNAME:w3-A",
        "description": "Chose rectangle HJKL",
        "rootCause": "Quadrilateral Named From the Wrong Property (Parallel and Equal Sides) — Matched the bisecting diagonals to a rectangle and overlooked that the stem says they are not equal.",
        "remediation": "A rectangle's diagonals are always equal, so HJKL, with unequal perpendicular bisecting diagonals, is a rhombus."
      },
      {
        "misconceptionId": "G8-QUADNAME:w3-B",
        "description": "Chose kite HJKL",
        "rootCause": "Quadrilateral Named From the Wrong Property (Parallel and Equal Sides) — Took the perpendicular diagonals as the kite's mark and forgot that both diagonals bisect each other here, while only one diagonal of a kite is cut in half.",
        "remediation": "A rhombus is the most specific name."
      },
      {
        "misconceptionId": "G8-QUADNAME:w3-C",
        "description": "Chose square HJKL",
        "rootCause": "Quadrilateral Named From the Wrong Property (Parallel and Equal Sides) — Took bisecting diagonals that cross at right angles as a square, but a square's diagonals are equal and these are not.",
        "remediation": "Unequal perpendicular bisecting diagonals make a rhombus."
      }
    ]
  },
  {
    "itemId": "w4",
    "order": 4,
    "cluster": "C4",
    "clusterName": "How many measurements fix a quadrilateral",
    "question": "A folding gate has four bars of \\(30\\) cm, \\(20\\) cm, \\(30\\) cm and \\(20\\) cm, hinged at the corners. It is pushed sideways. Which statement is correct?",
    "options": [
      {
        "text": "The bar lengths and the corner angles both stay the same",
        "correct": false,
        "feedback": "Chose The bar lengths and the corner angles both stay the same. Took the four bar lengths as fixing the gate, but the hinges still turn, and the corner angles change when the gate is pushed.",
        "misconceptionId": "G8-ROTATE:w4-A"
      },
      {
        "text": "The bar lengths stay the same, and the corner angles change",
        "correct": true,
        "feedback": "Correct. A metal bar keeps its length, but the hinges let each corner turn, so the corner angles change while the lengths stay."
      },
      {
        "text": "The bar lengths change, and the corner angles stay the same",
        "correct": false,
        "feedback": "Chose The bar lengths change, and the corner angles stay the same. Reversed the two ideas: the bars are rigid and cannot stretch, while the hinges are the parts that turn.",
        "misconceptionId": "G8-ROTATE:w4-C"
      },
      {
        "text": "The bar lengths and the corner angles both change",
        "correct": false,
        "feedback": "Chose The bar lengths and the corner angles both change. Let the bars stretch as well as turn, but a metal bar keeps its length, so only the angles change.",
        "misconceptionId": "G8-ROTATE:w4-D"
      }
    ],
    "retryHint": "Picture the gate being pushed sideways: a metal bar cannot grow, so ask what turns at each hinge.",
    "backward": "Extended here beyond Stage 9; no Stage 7, \\(8\\) or \\(9\\) objective covers how many measurements fix a quadrilateral.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-ROTATE:w4-A",
        "description": "Chose The bar lengths and the corner angles both stay the same",
        "rootCause": "Rotation Turned the Wrong Way or About the Wrong Centre — Took the four bar lengths as fixing the gate, but the hinges still turn, and the corner angles change when the gate is pushed.",
        "remediation": "Clockwise follows a clock's hands. About the origin, a quarter turn clockwise sends (x, y) to (y, −x), anticlockwise to (−y, x), and a half turn to (−x, −y). About a vertex, turn the steps from that vertex."
      },
      {
        "misconceptionId": "G8-ROTATE:w4-C",
        "description": "Chose The bar lengths change, and the corner angles stay the same",
        "rootCause": "Rotation Turned the Wrong Way or About the Wrong Centre — Reversed the two ideas: the bars are rigid and cannot stretch, while the hinges are the parts that turn.",
        "remediation": "Clockwise follows a clock's hands. About the origin, a quarter turn clockwise sends (x, y) to (y, −x), anticlockwise to (−y, x), and a half turn to (−x, −y). About a vertex, turn the steps from that vertex."
      },
      {
        "misconceptionId": "G8-ROTATE:w4-D",
        "description": "Chose The bar lengths and the corner angles both change",
        "rootCause": "Rotation Turned the Wrong Way or About the Wrong Centre — Let the bars stretch as well as turn, but a metal bar keeps its length, so only the angles change.",
        "remediation": "Clockwise follows a clock's hands. About the origin, a quarter turn clockwise sends (x, y) to (y, −x), anticlockwise to (−y, x), and a half turn to (−x, −y). About a vertex, turn the steps from that vertex."
      }
    ]
  },
  {
    "itemId": "w5",
    "order": 5,
    "cluster": "C5",
    "clusterName": "Constructions, described",
    "question": "A learner draws rectangle WXYZ with \\(WX = 9\\) cm and \\(XY = 5\\) cm. The steps for drawing it are shuffled, and each step may use only points already drawn. Which step comes first? Step 1: At W draw a perpendicular to WX and mark Z with \\(WZ = 5\\) cm. Step 2: Join XY and YZ. Step 3: Draw \\(WX = 9\\) cm. Step 4: With centre Z and radius \\(9\\) cm draw an arc. Step 5: With centre X and radius \\(5\\) cm draw an arc cutting the first arc at Y.",
    "options": [
      {
        "text": "Step 4 (arc centre Z, radius \\(9\\) cm)",
        "correct": false,
        "feedback": "Chose Step 4 (arc centre Z, radius \\(9\\) cm). Started with an arc, but Z is not yet on the page, so there is no centre to put the compass point on.",
        "misconceptionId": "G8-CIRCLE:w5-A"
      },
      {
        "text": "Step 2 (join XY and YZ)",
        "correct": false,
        "feedback": "Chose Step 2 (join XY and YZ). Began by joining sides, but X, Y and Z are not placed until the earlier steps, so nothing can be joined yet.",
        "misconceptionId": "G8-STEPCOUNT:w5-B"
      },
      {
        "text": "Step 1 (perpendicular at W, mark Z)",
        "correct": false,
        "feedback": "Chose Step 1 (perpendicular at W, mark Z). Began with the right angle at W, but a perpendicular to WX needs WX to be drawn already.",
        "misconceptionId": "G8-RIGHTASSUME:w5-C"
      },
      {
        "text": "Step 3 (draw \\(WX = 9\\) cm)",
        "correct": true,
        "feedback": "Correct. Step 3 draws \\(WX = 9\\) cm and so places W and X; every other step uses W, X, Z or Y, which only exist after it."
      }
    ],
    "retryHint": "Look for the one step whose points are all given in the stem or drawn by the step itself.",
    "backward": "Extended here beyond Stage 9; no Stage 7, \\(8\\) or \\(9\\) objective covers the order of a described quadrilateral construction.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-CIRCLE:w5-A",
        "description": "Chose Step 4 (arc centre Z, radius \\(9\\) cm)",
        "rootCause": "Circle Parts Confused (Radius, Diameter, Chord) — Started with an arc, but Z is not yet on the page, so there is no centre to put the compass point on.",
        "remediation": "A radius runs from the centre to the circle; a diameter goes right across through the centre and is twice the radius, the longest chord; a chord joins two points on the circle; a tangent touches it at one point."
      },
      {
        "misconceptionId": "G8-STEPCOUNT:w5-B",
        "description": "Chose Step 2 (join XY and YZ)",
        "rootCause": "Counting Pattern Step Misapplied — Began by joining sides, but X, Y and Z are not placed until the earlier steps, so nothing can be joined yet.",
        "remediation": "Find the size of one step, check the direction (up or down), and count the steps one at a time."
      },
      {
        "misconceptionId": "G8-RIGHTASSUME:w5-C",
        "description": "Chose Step 1 (perpendicular at W, mark Z)",
        "rootCause": "Right Angle Taken Where None Is Given (Angle Total) — Began with the right angle at W, but a perpendicular to WX needs WX to be drawn already.",
        "remediation": "Use a right angle only when the figure marks it or the words say perpendicular. A straight line is 180°, two right angles, not one."
      }
    ]
  },
  {
    "itemId": "w6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Congruent, similar and symmetric quadrilaterals",
    "question": "A signboard is a rhombus that is not a square. How many mirror lines, each making one half the reflection of the other half, can be drawn on it?",
    "options": [
      {
        "text": "\\(0\\) mirrors",
        "correct": false,
        "feedback": "Chose \\(0\\) mirrors. Treated the slanted rhombus like a parallelogram, which has no mirror line. A rhombus has its two diagonals as mirror lines, so it has \\(2\\) mirrors.",
        "misconceptionId": "G8-LINESYM:w6-A"
      },
      {
        "text": "\\(4\\) mirrors",
        "correct": false,
        "feedback": "Chose \\(4\\) mirrors. Counted the rhombus as a square, which has \\(4\\) mirror lines. A rhombus that is not a square has only its \\(2\\) diagonals as mirror lines.",
        "misconceptionId": "G8-LINESYM:w6-B"
      },
      {
        "text": "\\(2\\) mirrors",
        "correct": true,
        "feedback": "Correct. Each diagonal of a rhombus makes one half the reflection of the other, and no other line does, so there are \\(2\\) mirrors."
      },
      {
        "text": "\\(3\\) mirrors",
        "correct": false,
        "feedback": "Chose \\(3\\) mirrors. Counted the two diagonals and one line through midpoints of opposite sides, \\(2 + 1 = 3\\), but that midpoint line does not fold the rhombus onto itself. There are \\(2\\) mirrors.",
        "misconceptionId": "G8-LINESYM:w6-D"
      }
    ],
    "retryHint": "Cut out a rhombus that is not a square, fold it along each diagonal and along a line through midpoints of opposite sides, and see which folds fit.",
    "backward": "Stage 7 7Gg.10, counting lines of symmetry.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-LINESYM:w6-A",
        "description": "Chose \\(0\\) mirrors",
        "rootCause": "Lines of Symmetry Miscounted (Folds That Match) — Treated the slanted rhombus like a parallelogram, which has no mirror line.",
        "remediation": "A rhombus has its two diagonals as mirror lines, so it has \\(2\\) mirrors."
      },
      {
        "misconceptionId": "G8-LINESYM:w6-B",
        "description": "Chose \\(4\\) mirrors",
        "rootCause": "Lines of Symmetry Miscounted (Folds That Match) — Counted the rhombus as a square, which has \\(4\\) mirror lines.",
        "remediation": "A rhombus that is not a square has only its \\(2\\) diagonals as mirror lines."
      },
      {
        "misconceptionId": "G8-LINESYM:w6-D",
        "description": "Chose \\(3\\) mirrors",
        "rootCause": "Lines of Symmetry Miscounted (Folds That Match) — Counted the two diagonals and one line through midpoints of opposite sides, \\(2 + 1 = 3\\), but that midpoint line does not fold the rhombus onto itself.",
        "remediation": "There are \\(2\\) mirrors."
      }
    ]
  },
  {
    "itemId": "w7",
    "order": 7,
    "cluster": "C2",
    "clusterName": "Angles and sides",
    "question": "A kite has two sides of \\(11\\) cm and two sides of \\(6\\) cm. What is its perimeter?",
    "options": [
      {
        "text": "\\(34\\) cm",
        "correct": true,
        "feedback": "Correct. The four sides are \\(11\\), \\(11\\), \\(6\\) and \\(6\\), so the perimeter is \\(11 + 11 + 6 + 6 = 34\\), so \\(34\\) cm."
      },
      {
        "text": "\\(22\\) cm",
        "correct": false,
        "feedback": "Chose \\(22\\) cm. Added only the two long sides, \\(11 + 11 = 22\\), and left both \\(6\\) cm sides out. All four sides count: \\(11 + 11 + 6 + 6 = 34\\) cm.",
        "misconceptionId": "G8-INCOMPLETE:w7-B"
      },
      {
        "text": "\\(17\\) cm",
        "correct": false,
        "feedback": "Chose \\(17\\) cm. Added the two different sides once, \\(11 + 6 = 17\\), and stopped. The perimeter goes all the way round, and a kite has two sides of each length, so it is \\(2 × 17 = 34\\) cm.",
        "misconceptionId": "G8-QUADANGLE:w7-C"
      },
      {
        "text": "\\(28\\) cm",
        "correct": false,
        "feedback": "Chose \\(28\\) cm. Added three sides, \\(11 + 11 + 6 = 28\\), and left one \\(6\\) cm side out. All four sides count: \\(11 + 11 + 6 + 6 = 34\\) cm.",
        "misconceptionId": "G8-AREAPERIM:w7-D"
      }
    ],
    "retryHint": "Write down the length of each of the four sides of the kite, using the equal sides, and then add all four.",
    "backward": "Stage 8 8Gg.01, a kite has two pairs of equal adjacent sides.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-INCOMPLETE:w7-B",
        "description": "Chose \\(22\\) cm",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Added only the two long sides, \\(11 + 11 = 22\\), and left both \\(6\\) cm sides out.",
        "remediation": "All four sides count: \\(11 + 11 + 6 + 6 = 34\\) cm."
      },
      {
        "misconceptionId": "G8-QUADANGLE:w7-C",
        "description": "Chose \\(17\\) cm",
        "rootCause": "Quadrilateral Angle Sum Misused (Equal Angles and 360) — Added the two different sides once, \\(11 + 6 = 17\\), and stopped.",
        "remediation": "The perimeter goes all the way round, and a kite has two sides of each length, so it is \\(2 × 17 = 34\\) cm."
      },
      {
        "misconceptionId": "G8-AREAPERIM:w7-D",
        "description": "Chose \\(28\\) cm",
        "rootCause": "Area and Perimeter Confused — Added three sides, \\(11 + 11 + 6 = 28\\), and left one \\(6\\) cm side out.",
        "remediation": "All four sides count: \\(11 + 11 + 6 + 6 = 34\\) cm."
      }
    ]
  },
  {
    "itemId": "w8",
    "order": 8,
    "cluster": "C5",
    "clusterName": "Constructions, described",
    "question": "A line has a point O on it, and the steps below are followed. What size is ∠ROP? Step 1: With centre O draw arcs cutting the line at P and Q. Step 2: With centres P and Q and a larger radius draw arcs meeting at R. Step 3: Draw the ray OR.",
    "options": [
      {
        "text": "\\(\\angle ROP = 45^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(\\angle ROP = 45^{\\circ}\\). Halved a right angle, as if OR were already a bisector, but no right angle has been drawn before OR. The ray OR itself makes the right angle.",
        "misconceptionId": "G8-TRIHALF:w8-A"
      },
      {
        "text": "\\(\\angle ROP = 90^{\\circ}\\)",
        "correct": true,
        "feedback": "Correct. O is the middle of PQ, and R is as far from P as from Q, so OR is the perpendicular bisector of PQ and \\(\\angle ROP = 90^{\\circ}\\)."
      },
      {
        "text": "\\(\\angle ROP = 120^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(\\angle ROP = 120^{\\circ}\\). Added two \\(60^{\\circ}\\) angles on the line, but nothing here builds a \\(60^{\\circ}\\) angle, and a straight line is \\(180^{\\circ}\\), not a sum of two \\(60^{\\circ}\\) angles.",
        "misconceptionId": "G8-ANGLESUM:w8-C"
      },
      {
        "text": "\\(\\angle ROP = 60^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(\\angle ROP = 60^{\\circ}\\). Read the equal arcs as an equilateral triangle, but the arcs from P and Q have a radius larger than OP, so triangle OPR is not equilateral.",
        "misconceptionId": "G8-CIRCLE:w8-D"
      }
    ],
    "retryHint": "Ask what the arcs of equal radius from P and from Q tell you about where R lies compared with O.",
    "backward": "Stage 9 Chapter 5, the compass construction of \\(90^{\\circ}\\).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-TRIHALF:w8-A",
        "description": "Chose \\(\\angle ROP = 45^{\\circ}\\)",
        "rootCause": "Triangle Area Not Halved, or Halved Twice — Halved a right angle, as if OR were already a bisector, but no right angle has been drawn before OR.",
        "remediation": "The ray OR itself makes the right angle."
      },
      {
        "misconceptionId": "G8-ANGLESUM:w8-C",
        "description": "Chose \\(\\angle ROP = 120^{\\circ}\\)",
        "rootCause": "Angle Total Used Wrongly (Line, Point, Triangle, Quadrilateral) — Added two \\(60^{\\circ}\\) angles on the line, but nothing here builds a \\(60^{\\circ}\\) angle, and a straight line is \\(180^{\\circ}\\), not a sum of two \\(60^{\\circ}\\) angles.",
        "remediation": "Angles on a straight line add to 180°, round a point to 360°, in a triangle to 180° and in a quadrilateral to 360°. Take every given angle off the right total."
      },
      {
        "misconceptionId": "G8-CIRCLE:w8-D",
        "description": "Chose \\(\\angle ROP = 60^{\\circ}\\)",
        "rootCause": "Circle Parts Confused (Radius, Diameter, Chord) — Read the equal arcs as an equilateral triangle, but the arcs from P and Q have a radius larger than OP, so triangle OPR is not equilateral.",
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
    "clusterName": "Family and hierarchy",
    "question": "Which ONE of these statements is always true?",
    "options": [
      {
        "text": "Every rectangle is a square.",
        "correct": false,
        "feedback": "Chose Every rectangle is a square. Read the family tree backwards. Every square is a rectangle, but a rectangle \\(8\\) cm by \\(5\\) cm has unequal sides, so it is not a square.",
        "misconceptionId": "G8-QUADNAME:d1-A"
      },
      {
        "text": "Every kite is a parallelogram.",
        "correct": false,
        "feedback": "Chose Every kite is a parallelogram. Judged it on the rhombus, which is a kite and a parallelogram. A kite with sides \\(5\\) cm and \\(8\\) cm has no parallel sides, so it is not a parallelogram.",
        "misconceptionId": "G8-QUADNAME:d1-B"
      },
      {
        "text": "Every rhombus is a kite.",
        "correct": true,
        "feedback": "Correct. A rhombus has four equal sides, so it has two pairs of equal adjacent sides, which makes it a kite. Each other statement fails for one family: a rectangle \\(8\\) cm by \\(5\\) cm, a kite with no parallel sides, a rhombus with a \\(70^{\\circ}\\) angle."
      },
      {
        "text": "Every parallelogram has equal diagonals.",
        "correct": false,
        "feedback": "Chose Every parallelogram has equal diagonals. Judged it on the rectangle, whose diagonals are equal. A rhombus with a \\(70^{\\circ}\\) angle is a parallelogram whose diagonals are not equal.",
        "misconceptionId": "G8-QUADNAME:d1-D"
      }
    ],
    "backward": "Stage 8 8Gg.01, the hierarchy of quadrilaterals.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-QUADNAME:d1-A",
        "description": "Chose Every rectangle is a square.",
        "rootCause": "Quadrilateral Named From the Wrong Property (Parallel and Equal Sides) — Read the family tree backwards.",
        "remediation": "Every square is a rectangle, but a rectangle \\(8\\) cm by \\(5\\) cm has unequal sides, so it is not a square."
      },
      {
        "misconceptionId": "G8-QUADNAME:d1-B",
        "description": "Chose Every kite is a parallelogram.",
        "rootCause": "Quadrilateral Named From the Wrong Property (Parallel and Equal Sides) — Judged it on the rhombus, which is a kite and a parallelogram.",
        "remediation": "A kite with sides \\(5\\) cm and \\(8\\) cm has no parallel sides, so it is not a parallelogram."
      },
      {
        "misconceptionId": "G8-QUADNAME:d1-D",
        "description": "Chose Every parallelogram has equal diagonals.",
        "rootCause": "Quadrilateral Named From the Wrong Property (Parallel and Equal Sides) — Judged it on the rectangle, whose diagonals are equal.",
        "remediation": "A rhombus with a \\(70^{\\circ}\\) angle is a parallelogram whose diagonals are not equal."
      }
    ]
  },
  {
    "itemId": "d2",
    "order": 2,
    "cluster": "C2",
    "clusterName": "Angles and sides",
    "question": "In the figure, ABCD is a kite with \\(AB = AD\\) and \\(CB = CD\\). \\(\\angle DAB = 65^{\\circ}\\) and \\(\\angle ABC = 105^{\\circ}\\). What is ∠BCD, marked \\(x\\)?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 324.939 380.04\" width=\"324.939\" height=\"380.04\" role=\"img\" aria-label=\"A quadrilateral ABCD; angles marked: 65° at A; 105° at B; x at C; AB and DA each marked with one tick; BC and CD each marked with two ticks. The figure is not drawn to scale.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A quadrilateral ABCD; angles marked: 65° at A; 105° at B; x at C; AB and DA each marked with one tick; BC and CD each marked with two ticks. The figure is not drawn to scale.</title>\n<polygon class=\"quad\" data-names=\"ABCD\" points=\"162.469,78.5 78.651,210.069 162.469,301.54 246.288,210.069\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<line class=\"tick\" x1=\"124.068\" y1=\"146.52\" x2=\"117.051\" y2=\"142.049\" stroke=\"#4b3317\" stroke-width=\"2\"/>\n<line class=\"tick\" x1=\"200.87\" y1=\"146.52\" x2=\"207.887\" y2=\"142.049\" stroke=\"#4b3317\" stroke-width=\"2\"/>\n<line class=\"tick\" x1=\"121.87\" y1=\"251.077\" x2=\"115.736\" y2=\"256.698\" stroke=\"#4b3317\" stroke-width=\"2\"/>\n<line class=\"tick\" x1=\"125.384\" y1=\"254.911\" x2=\"119.249\" y2=\"260.532\" stroke=\"#4b3317\" stroke-width=\"2\"/>\n<line class=\"tick\" x1=\"199.555\" y1=\"254.911\" x2=\"205.689\" y2=\"260.532\" stroke=\"#4b3317\" stroke-width=\"2\"/>\n<line class=\"tick\" x1=\"203.068\" y1=\"251.077\" x2=\"209.202\" y2=\"256.698\" stroke=\"#4b3317\" stroke-width=\"2\"/>\n<path class=\"angle-arc\" d=\"M 147.801 101.525 A 27.3 27.3 0 0 0 177.138 101.525\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2\"/>\n<text stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" class=\"angle-label\" x=\"162.469\" y=\"120.1\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">65°</text>\n<path class=\"angle-arc\" d=\"M 97.094 230.197 A 27.3 27.3 0 0 0 93.319 187.044\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2\"/>\n<text stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" class=\"angle-label\" x=\"130.268\" y=\"205.553\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">105°</text>\n<path class=\"angle-arc\" d=\"M 180.913 281.413 A 27.3 27.3 0 0 0 144.026 281.413\" fill=\"none\" stroke=\"#051230\" stroke-width=\"2.4\" stroke-dasharray=\"7 4\"/>\n<text stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" class=\"angle-label\" x=\"162.469\" y=\"259.94\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">x</text>\n<text class=\"vertex\" x=\"162.469\" y=\"65.5\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">A</text>\n<text class=\"vertex\" x=\"65.7\" y=\"211.202\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">B</text>\n<text class=\"vertex\" x=\"162.469\" y=\"314.54\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">C</text>\n<text class=\"vertex\" x=\"259.239\" y=\"211.202\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">D</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(65^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(65^{\\circ}\\). Took ∠BCD as equal to ∠DAB, the two angles where the equal sides meet. A kite's equal angles are ∠ABC and ∠CDA, between the unequal sides, so \\(\\angle BCD = 360^{\\circ} − 65^{\\circ} − 105^{\\circ} − 105^{\\circ} = 85^{\\circ}\\).",
        "misconceptionId": "G8-QUADANGLE:d2-A"
      },
      {
        "text": "\\(85^{\\circ}\\)",
        "correct": true,
        "feedback": "Correct. A kite's equal angles are ∠ABC and ∠CDA, so \\(\\angle CDA = 105^{\\circ}\\), and \\(\\angle BCD = 360^{\\circ} − 65^{\\circ} − 105^{\\circ} − 105^{\\circ} = 85^{\\circ}\\)."
      },
      {
        "text": "\\(75^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(75^{\\circ}\\). Subtracted ∠ABC from \\(180^{\\circ}\\), \\(180^{\\circ} − 105^{\\circ} = 75^{\\circ}\\), as if ∠ABC and ∠BCD were co-interior angles. A kite has no parallel sides, and its angles total \\(360^{\\circ}\\): \\(\\angle BCD = 360^{\\circ} − 65^{\\circ} − 105^{\\circ} − 105^{\\circ} = 85^{\\circ}\\).",
        "misconceptionId": "G8-PARALLELPAIR:d2-C"
      },
      {
        "text": "\\(150^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(150^{\\circ}\\). Subtracted only the equal pair from \\(360^{\\circ}\\), \\(360^{\\circ} − 105^{\\circ} − 105^{\\circ} = 150^{\\circ}\\), and left ∠DAB out. That \\(150^{\\circ}\\) is shared by ∠DAB and ∠BCD, so \\(\\angle BCD = 150^{\\circ} − 65^{\\circ} = 85^{\\circ}\\).",
        "misconceptionId": "G8-INCOMPLETE:d2-D"
      }
    ],
    "backward": "Stage 7 7Gg.11, the angle sum of a quadrilateral; a kite's equal angles are extended here beyond Stage 9, as no Stage 7, \\(8\\) or \\(9\\) objective covers them.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-QUADANGLE:d2-A",
        "description": "Chose \\(65^{\\circ}\\)",
        "rootCause": "Quadrilateral Angle Sum Misused (Equal Angles and 360) — Took ∠BCD as equal to ∠DAB, the two angles where the equal sides meet.",
        "remediation": "A kite's equal angles are ∠ABC and ∠CDA, between the unequal sides, so \\(\\angle BCD = 360^{\\circ} − 65^{\\circ} − 105^{\\circ} − 105^{\\circ} = 85^{\\circ}\\)."
      },
      {
        "misconceptionId": "G8-PARALLELPAIR:d2-C",
        "description": "Chose \\(75^{\\circ}\\)",
        "rootCause": "Angle Pair Misnamed on Parallel Lines (Equal or Adding to 180) — Subtracted ∠ABC from \\(180^{\\circ}\\), \\(180^{\\circ} − 105^{\\circ} = 75^{\\circ}\\), as if ∠ABC and ∠BCD were co-interior angles.",
        "remediation": "A kite has no parallel sides, and its angles total \\(360^{\\circ}\\): \\(\\angle BCD = 360^{\\circ} − 65^{\\circ} − 105^{\\circ} − 105^{\\circ} = 85^{\\circ}\\)."
      },
      {
        "misconceptionId": "G8-INCOMPLETE:d2-D",
        "description": "Chose \\(150^{\\circ}\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Subtracted only the equal pair from \\(360^{\\circ}\\), \\(360^{\\circ} − 105^{\\circ} − 105^{\\circ} = 150^{\\circ}\\), and left ∠DAB out.",
        "remediation": "That \\(150^{\\circ}\\) is shared by ∠DAB and ∠BCD, so \\(\\angle BCD = 150^{\\circ} − 65^{\\circ} = 85^{\\circ}\\)."
      }
    ]
  },
  {
    "itemId": "d3",
    "order": 3,
    "cluster": "C3",
    "clusterName": "Diagonals",
    "question": "In the figure, ABCD is a kite with \\(AB = AD\\) and \\(CB = CD\\), and it is not a rhombus. Which ONE fact about diagonals is true for every rhombus but false for ABCD?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 269.054 382.499\" width=\"269.054\" height=\"382.499\" role=\"img\" aria-label=\"A quadrilateral ABCD; AB and DA each marked with one tick; BC and CD each marked with two ticks; dashed diagonals AC and BD.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A quadrilateral ABCD; AB and DA each marked with one tick; BC and CD each marked with two ticks; dashed diagonals AC and BD.</title>\n<polygon class=\"quad\" data-names=\"ABCD\" points=\"134.527,78.5 78.603,158.367 134.527,303.999 190.451,158.367\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<line class=\"tick\" x1=\"109.973\" y1=\"120.82\" x2=\"103.157\" y2=\"116.048\" stroke=\"#4b3317\" stroke-width=\"2\"/>\n<line class=\"tick\" x1=\"159.081\" y1=\"120.82\" x2=\"165.896\" y2=\"116.048\" stroke=\"#4b3317\" stroke-width=\"2\"/>\n<line class=\"tick\" x1=\"109.516\" y1=\"227.265\" x2=\"101.749\" y2=\"230.247\" stroke=\"#4b3317\" stroke-width=\"2\"/>\n<line class=\"tick\" x1=\"111.381\" y1=\"232.119\" x2=\"103.614\" y2=\"235.102\" stroke=\"#4b3317\" stroke-width=\"2\"/>\n<line class=\"tick\" x1=\"157.673\" y1=\"232.119\" x2=\"165.44\" y2=\"235.102\" stroke=\"#4b3317\" stroke-width=\"2\"/>\n<line class=\"tick\" x1=\"159.537\" y1=\"227.265\" x2=\"167.304\" y2=\"230.247\" stroke=\"#4b3317\" stroke-width=\"2\"/>\n<line class=\"diagonal\" x1=\"134.527\" y1=\"78.5\" x2=\"134.527\" y2=\"303.999\" stroke=\"#bb7125\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<line class=\"diagonal\" x1=\"78.603\" y1=\"158.367\" x2=\"190.451\" y2=\"158.367\" stroke=\"#bb7125\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<text class=\"vertex\" x=\"134.527\" y=\"65.5\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">A</text>\n<text class=\"vertex\" x=\"65.7\" y=\"156.784\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">B</text>\n<text class=\"vertex\" x=\"134.527\" y=\"316.999\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">C</text>\n<text class=\"vertex\" x=\"203.354\" y=\"156.784\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">D</text>\n</svg></div>",
    "options": [
      {
        "text": "The diagonals cross at right angles.",
        "correct": false,
        "feedback": "Chose The diagonals cross at right angles. Took perpendicular diagonals as the rhombus mark, but every kite has perpendicular diagonals too, so the fact is true for ABCD as well. Among kites, only the rhombus has both diagonals cut in half.",
        "misconceptionId": "G8-QUADNAME:d3-A"
      },
      {
        "text": "One diagonal cuts the angles at its ends in half.",
        "correct": false,
        "feedback": "Chose One diagonal cuts the angles at its ends in half. Took the angle-cutting diagonal as a rhombus-only fact, but the diagonal AC through the corners where the equal sides meet does this in every kite, so the fact is true for ABCD as well.",
        "misconceptionId": "G8-POLYNAME:d3-B"
      },
      {
        "text": "The diagonals are equal in length.",
        "correct": false,
        "feedback": "Chose The diagonals are equal in length. Took a rhombus's diagonals as equal. They are equal only in the special case of a square, so the fact is not true for every rhombus.",
        "misconceptionId": "G8-QUADNAME:d3-C"
      },
      {
        "text": "Both diagonals are cut in half where they cross.",
        "correct": true,
        "feedback": "Correct. In a rhombus each diagonal is cut in half by the other, but in a kite that is not a rhombus only BD is cut in half by AC and AC is not cut in half."
      }
    ],
    "backward": "Stage 8 8Gg.01 covers the diagonals of a rhombus; the diagonal properties of a kite are extended here beyond Stage 9, as no Stage 7, \\(8\\) or \\(9\\) objective covers them.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-QUADNAME:d3-A",
        "description": "Chose The diagonals cross at right angles.",
        "rootCause": "Quadrilateral Named From the Wrong Property (Parallel and Equal Sides) — Took perpendicular diagonals as the rhombus mark, but every kite has perpendicular diagonals too, so the fact is true for ABCD as well.",
        "remediation": "Among kites, only the rhombus has both diagonals cut in half."
      },
      {
        "misconceptionId": "G8-POLYNAME:d3-B",
        "description": "Chose One diagonal cuts the angles at its ends in half.",
        "rootCause": "Polygon Named by the Wrong Number of Sides — Took the angle-cutting diagonal as a rhombus-only fact, but the diagonal AC through the corners where the equal sides meet does this in every kite, so the fact is true for ABCD as well.",
        "remediation": "Tri 3, quad 4, penta 5, hexa 6, hepta 7, octa 8, nona 9, deca 10. A polygon is closed and every side is straight; regular means equal sides AND equal angles."
      },
      {
        "misconceptionId": "G8-QUADNAME:d3-C",
        "description": "Chose The diagonals are equal in length.",
        "rootCause": "Quadrilateral Named From the Wrong Property (Parallel and Equal Sides) — Took a rhombus's diagonals as equal.",
        "remediation": "They are equal only in the special case of a square, so the fact is not true for every rhombus."
      }
    ]
  },
  {
    "itemId": "d4",
    "order": 4,
    "cluster": "C4",
    "clusterName": "How many measurements fix a quadrilateral",
    "question": "Quadrilateral PQRS has \\(PQ = 6\\) cm, \\(QR = 8\\) cm and \\(RS = 5\\) cm, and its diagonals are \\(PR = 9\\) cm and \\(QS = 10\\) cm. Do these five measurements fix one quadrilateral?",
    "options": [
      {
        "text": "Yes, triangles PQR and QRS can each be built on QR in only one way",
        "correct": true,
        "feedback": "Correct. Triangle PQR has sides \\(6\\), \\(8\\) and \\(9\\), and \\(6 + 8 = 14\\) is more than \\(9\\). Triangle QRS has sides \\(8\\), \\(5\\) and \\(10\\), and \\(8 + 5 = 13\\) is more than \\(10\\). Both triangles exist and stand on QR, with P and S on the same side, so one quadrilateral is fixed."
      },
      {
        "text": "No, a quadrilateral is fixed only when all four sides are given",
        "correct": false,
        "feedback": "Chose No, a quadrilateral is fixed only when all four sides are given. Took the fourth side as needed, but four sides alone leave the angles free. Here three sides and two diagonals build two triangles, which fix everything.",
        "misconceptionId": "G8-AREAPERIM:d4-B"
      },
      {
        "text": "No, a diagonal gives a length only, so the angles stay free",
        "correct": false,
        "feedback": "Chose No, a diagonal gives a length only, so the angles stay free. Treated a diagonal like a side of the swinging frame, but each diagonal closes a triangle, and the three lengths of a triangle fix its angles.",
        "misconceptionId": "G8-ANGLESUM:d4-C"
      },
      {
        "text": "Yes, because any five measurements fix one quadrilateral",
        "correct": false,
        "feedback": "Chose Yes, because any five measurements fix one quadrilateral. Took any five as enough, but five angles never fix a size. These five work because they build two triangles.",
        "misconceptionId": "G8-QUADNAME:d4-D"
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 7, \\(8\\) or \\(9\\) objective covers how many measurements fix a quadrilateral.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-AREAPERIM:d4-B",
        "description": "Chose No, a quadrilateral is fixed only when all four sides are given",
        "rootCause": "Area and Perimeter Confused — Took the fourth side as needed, but four sides alone leave the angles free.",
        "remediation": "Here three sides and two diagonals build two triangles, which fix everything."
      },
      {
        "misconceptionId": "G8-ANGLESUM:d4-C",
        "description": "Chose No, a diagonal gives a length only, so the angles stay free",
        "rootCause": "Angle Total Used Wrongly (Line, Point, Triangle, Quadrilateral) — Treated a diagonal like a side of the swinging frame, but each diagonal closes a triangle, and the three lengths of a triangle fix its angles.",
        "remediation": "Angles on a straight line add to 180°, round a point to 360°, in a triangle to 180° and in a quadrilateral to 360°. Take every given angle off the right total."
      },
      {
        "misconceptionId": "G8-QUADNAME:d4-D",
        "description": "Chose Yes, because any five measurements fix one quadrilateral",
        "rootCause": "Quadrilateral Named From the Wrong Property (Parallel and Equal Sides) — Took any five as enough, but five angles never fix a size.",
        "remediation": "These five work because they build two triangles."
      }
    ]
  },
  {
    "itemId": "d5",
    "order": 5,
    "cluster": "C5",
    "clusterName": "Constructions, described",
    "question": "Quadrilateral ABCD has \\(AB = 7\\) cm, \\(BC = 5\\) cm, \\(\\angle ABC = 90^{\\circ}\\), \\(CD = 6\\) cm and \\(DA = 8\\) cm. Steps \\(1\\) to \\(3\\) are done, and D is on the side of AC away from B. Which pair of arcs in Steps \\(4\\) and \\(5\\) fixes D? Step 1: Draw \\(AB = 7\\) cm. Step 2: At B draw a perpendicular to AB. Step 3: Mark C on it with \\(BC = 5\\) cm.",
    "options": [
      {
        "text": "centre A radius \\(6\\) cm and centre C radius \\(8\\) cm",
        "correct": false,
        "feedback": "Chose centre A radius \\(6\\) cm and centre C radius \\(8\\) cm. Swapped the two radii, so the arcs meet at a point \\(6\\) cm from A and \\(8\\) cm from C, which is not D. \\(DA = 8\\) cm needs radius \\(8\\) cm at A.",
        "misconceptionId": "G8-CIRCLE:d5-A"
      },
      {
        "text": "centre B radius \\(8\\) cm and centre C radius \\(6\\) cm",
        "correct": false,
        "feedback": "Chose centre B radius \\(8\\) cm and centre C radius \\(6\\) cm. Drew the first arc from the wrong centre, B, but D is a neighbour of A and C, not of B. The sides at D are DA and CD, so the centres are A and C.",
        "misconceptionId": "G8-CIRCLE:d5-B"
      },
      {
        "text": "centre A radius \\(8\\) cm and centre C radius \\(6\\) cm",
        "correct": true,
        "feedback": "Correct. D is joined to A and to C, so one arc has centre A and radius \\(DA = 8\\) cm and the other has centre C and radius \\(CD = 6\\) cm."
      },
      {
        "text": "centre A radius \\(7\\) cm and centre C radius \\(5\\) cm",
        "correct": false,
        "feedback": "Chose centre A radius \\(7\\) cm and centre C radius \\(5\\) cm. Reused the radii of Steps \\(1\\) and \\(3\\), which are AB and BC, but those sides are already drawn. The new arcs need \\(DA = 8\\) cm and \\(CD = 6\\) cm.",
        "misconceptionId": "G8-CIRCLE:d5-D"
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 7, \\(8\\) or \\(9\\) objective covers where the next vertex of a described construction lies.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-CIRCLE:d5-A",
        "description": "Chose centre A radius \\(6\\) cm and centre C radius \\(8\\) cm",
        "rootCause": "Circle Parts Confused (Radius, Diameter, Chord) — Swapped the two radii, so the arcs meet at a point \\(6\\) cm from A and \\(8\\) cm from C, which is not D.",
        "remediation": "\\(DA = 8\\) cm needs radius \\(8\\) cm at A."
      },
      {
        "misconceptionId": "G8-CIRCLE:d5-B",
        "description": "Chose centre B radius \\(8\\) cm and centre C radius \\(6\\) cm",
        "rootCause": "Circle Parts Confused (Radius, Diameter, Chord) — Drew the first arc from the wrong centre, B, but D is a neighbour of A and C, not of B.",
        "remediation": "The sides at D are DA and CD, so the centres are A and C."
      },
      {
        "misconceptionId": "G8-CIRCLE:d5-D",
        "description": "Chose centre A radius \\(7\\) cm and centre C radius \\(5\\) cm",
        "rootCause": "Circle Parts Confused (Radius, Diameter, Chord) — Reused the radii of Steps \\(1\\) and \\(3\\), which are AB and BC, but those sides are already drawn.",
        "remediation": "The new arcs need \\(DA = 8\\) cm and \\(CD = 6\\) cm."
      }
    ]
  },
  {
    "itemId": "d6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Congruent, similar and symmetric quadrilaterals",
    "question": "An enlargement from centre O with scale factor \\(2\\) maps quadrilateral ABCD onto PQRS. \\(AB = 3\\) cm and \\(BC = 4\\) cm. What are the lengths of PQ and QR?",
    "options": [
      {
        "text": "\\(5\\) cm and \\(6\\) cm",
        "correct": false,
        "feedback": "Chose \\(5\\) cm and \\(6\\) cm. Added the scale factor to each length, \\(3 + 2 = 5\\) and \\(4 + 2 = 6\\), but an enlargement multiplies the lengths. \\(PQ = 3 × 2 = 6\\) cm and \\(QR = 4 × 2 = 8\\) cm.",
        "misconceptionId": "G8-VOLLAYER:d6-A"
      },
      {
        "text": "\\(3\\) cm and \\(4\\) cm",
        "correct": false,
        "feedback": "Chose \\(3\\) cm and \\(4\\) cm. Copied the original lengths and did not apply the scale factor. Each length is multiplied by \\(2\\), so \\(PQ = 3 × 2 = 6\\) cm and \\(QR = 4 × 2 = 8\\) cm.",
        "misconceptionId": "G8-FACTORS:d6-B"
      },
      {
        "text": "\\(6\\) cm and \\(4\\) cm",
        "correct": false,
        "feedback": "Chose \\(6\\) cm and \\(4\\) cm. Multiplied AB by the scale factor, \\(3 × 2 = 6\\), and left BC as it was. Every side is multiplied, so \\(QR = 4 × 2 = 8\\) cm.",
        "misconceptionId": "G8-FACTORS:d6-C"
      },
      {
        "text": "\\(6\\) cm and \\(8\\) cm",
        "correct": true,
        "feedback": "Correct. An enlargement multiplies every length by the scale factor, so \\(PQ = 3 × 2 = 6\\) cm and \\(QR = 4 × 2 = 8\\) cm."
      }
    ],
    "backward": "Stage 7 7Gp.06 and Stage 8 8Gp.06, image lengths after an enlargement.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-VOLLAYER:d6-A",
        "description": "Chose \\(5\\) cm and \\(6\\) cm",
        "rootCause": "Volume Found From Too Few Dimensions (Layers) — Added the scale factor to each length, \\(3 + 2 = 5\\) and \\(4 + 2 = 6\\), but an enlargement multiplies the lengths.",
        "remediation": "\\(PQ = 3 × 2 = 6\\) cm and \\(QR = 4 × 2 = 8\\) cm."
      },
      {
        "misconceptionId": "G8-FACTORS:d6-B",
        "description": "Chose \\(3\\) cm and \\(4\\) cm",
        "rootCause": "Factor Left Off the List (or a Non-factor Added) — Copied the original lengths and did not apply the scale factor.",
        "remediation": "Each length is multiplied by \\(2\\), so \\(PQ = 3 × 2 = 6\\) cm and \\(QR = 4 × 2 = 8\\) cm."
      },
      {
        "misconceptionId": "G8-FACTORS:d6-C",
        "description": "Chose \\(6\\) cm and \\(4\\) cm",
        "rootCause": "Factor Left Off the List (or a Non-factor Added) — Multiplied AB by the scale factor, \\(3 × 2 = 6\\), and left BC as it was.",
        "remediation": "Every side is multiplied, so \\(QR = 4 × 2 = 8\\) cm."
      }
    ]
  },
  {
    "itemId": "d7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Family and hierarchy",
    "question": "Which ONE of these statements is NOT always true?",
    "options": [
      {
        "text": "Every kite has a pair of parallel sides.",
        "correct": true,
        "feedback": "Correct. A kite with sides \\(5\\) cm and \\(8\\) cm has no pair of parallel sides, so the statement fails. Only the kite that is a rhombus has parallel sides."
      },
      {
        "text": "Every square has equal diagonals.",
        "correct": false,
        "feedback": "Chose Every square has equal diagonals. Doubted it because a square is also a rhombus, whose diagonals are not equal. A square is a rectangle, and every rectangle has equal diagonals, so this is always true.",
        "misconceptionId": "G8-QUADNAME:d7-B"
      },
      {
        "text": "Every rhombus is a parallelogram.",
        "correct": false,
        "feedback": "Chose Every rhombus is a parallelogram. Read the hierarchy backwards. A rhombus has two pairs of parallel sides, so every rhombus is a parallelogram and the statement is always true.",
        "misconceptionId": "G8-QUADNAME:d7-C"
      },
      {
        "text": "Every rectangle has diagonals that bisect each other.",
        "correct": false,
        "feedback": "Chose Every rectangle has diagonals that bisect each other. Mixed up bisecting with crossing at right angles. The diagonals of a rectangle always bisect each other, and they cross at right angles only in a square, so the statement is always true.",
        "misconceptionId": "G8-QUADNAME:d7-D"
      }
    ],
    "backward": "Stage 8 8Gg.01, the hierarchy of quadrilaterals.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-QUADNAME:d7-B",
        "description": "Chose Every square has equal diagonals.",
        "rootCause": "Quadrilateral Named From the Wrong Property (Parallel and Equal Sides) — Doubted it because a square is also a rhombus, whose diagonals are not equal.",
        "remediation": "A square is a rectangle, and every rectangle has equal diagonals, so this is always true."
      },
      {
        "misconceptionId": "G8-QUADNAME:d7-C",
        "description": "Chose Every rhombus is a parallelogram.",
        "rootCause": "Quadrilateral Named From the Wrong Property (Parallel and Equal Sides) — Read the hierarchy backwards.",
        "remediation": "A rhombus has two pairs of parallel sides, so every rhombus is a parallelogram and the statement is always true."
      },
      {
        "misconceptionId": "G8-QUADNAME:d7-D",
        "description": "Chose Every rectangle has diagonals that bisect each other.",
        "rootCause": "Quadrilateral Named From the Wrong Property (Parallel and Equal Sides) — Mixed up bisecting with crossing at right angles.",
        "remediation": "The diagonals of a rectangle always bisect each other, and they cross at right angles only in a square, so the statement is always true."
      }
    ]
  },
  {
    "itemId": "d8",
    "order": 8,
    "cluster": "C2",
    "clusterName": "Angles and sides",
    "question": "In the figure, ABCD is a trapezium with AB ∥ DC, \\(\\angle DAB = 65^{\\circ}\\) and \\(\\angle ABC = 80^{\\circ}\\). What is the largest angle of the trapezium?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 308.323 228.32\" width=\"308.323\" height=\"228.32\" role=\"img\" aria-label=\"A quadrilateral ABCD; angles marked: 65° at A; 80° at B; AB and CD each marked with one arrow.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A quadrilateral ABCD; angles marked: 65° at A; 80° at B; AB and CD each marked with one arrow.</title>\n<polygon class=\"quad\" data-names=\"ABCD\" points=\"76.664,154.464 232.664,154.464 218.911,76.464 113.035,76.464\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<path class=\"par-mark\" d=\"M 148.049 150.331 L 154.664 154.464 L 148.049 158.597\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/>\n<path class=\"par-mark\" d=\"M 159.358 72.331 L 165.973 76.464 L 159.358 80.597\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/>\n<path class=\"angle-arc\" d=\"M 103.964 154.464 A 27.3 27.3 0 0 0 88.201 129.722\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2\"/>\n<text stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" class=\"angle-label\" x=\"117.261\" y=\"128.601\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">65°</text>\n<path class=\"angle-arc\" d=\"M 227.924 127.579 A 27.3 27.3 0 0 0 205.364 154.464\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2\"/>\n<text stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" class=\"angle-label\" x=\"196.111\" y=\"123.792\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">80°</text>\n<text class=\"vertex\" x=\"65.7\" y=\"161.449\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">A</text>\n<text class=\"vertex\" x=\"242.623\" y=\"162.82\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">B</text>\n<text class=\"vertex\" x=\"227.267\" y=\"66.505\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">C</text>\n<text class=\"vertex\" x=\"106.051\" y=\"65.5\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">D</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(80^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(80^{\\circ}\\). Took each angle on DC as equal to its neighbour on AB, so \\(\\angle CDA = 65^{\\circ}\\) and \\(\\angle BCD = 80^{\\circ}\\), and picked the largest, \\(80^{\\circ}\\). Co-interior angles add to \\(180^{\\circ}\\), so \\(\\angle CDA = 180^{\\circ} − 65^{\\circ} = 115^{\\circ}\\).",
        "misconceptionId": "G8-OPPOSITE:d8-A"
      },
      {
        "text": "\\(115^{\\circ}\\)",
        "correct": true,
        "feedback": "Correct. AB ∥ DC, so co-interior angles add to \\(180^{\\circ}\\): \\(\\angle CDA = 180^{\\circ} − 65^{\\circ} = 115^{\\circ}\\) and \\(\\angle BCD = 180^{\\circ} − 80^{\\circ} = 100^{\\circ}\\). The largest is \\(115^{\\circ}\\)."
      },
      {
        "text": "\\(100^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(100^{\\circ}\\). Found only ∠BCD, \\(180^{\\circ} − 80^{\\circ} = 100^{\\circ}\\), and stopped. \\(\\angle CDA = 180^{\\circ} − 65^{\\circ} = 115^{\\circ}\\) is larger, so the largest angle is \\(115^{\\circ}\\).",
        "misconceptionId": "G8-QUADANGLE:d8-C"
      },
      {
        "text": "\\(145^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(145^{\\circ}\\). Added the two given angles, \\(65^{\\circ} + 80^{\\circ} = 145^{\\circ}\\). Those two angles are not partners: each one has a co-interior partner on DC, and the largest is \\(\\angle CDA = 180^{\\circ} − 65^{\\circ} = 115^{\\circ}\\).",
        "misconceptionId": "G8-THIRDANGLE:d8-D"
      }
    ],
    "backward": "Stage 7 7Gg.13, co-interior angles between parallel lines sum to \\(180^{\\circ}\\).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-OPPOSITE:d8-A",
        "description": "Chose \\(80^{\\circ}\\)",
        "rootCause": "Opposite and Neighbouring Angles Confused (Crossing Lines) — Took each angle on DC as equal to its neighbour on AB, so \\(\\angle CDA = 65^{\\circ}\\) and \\(\\angle BCD = 80^{\\circ}\\), and picked the largest, \\(80^{\\circ}\\).",
        "remediation": "Co-interior angles add to \\(180^{\\circ}\\), so \\(\\angle CDA = 180^{\\circ} − 65^{\\circ} = 115^{\\circ}\\)."
      },
      {
        "misconceptionId": "G8-QUADANGLE:d8-C",
        "description": "Chose \\(100^{\\circ}\\)",
        "rootCause": "Quadrilateral Angle Sum Misused (Equal Angles and 360) — Found only ∠BCD, \\(180^{\\circ} − 80^{\\circ} = 100^{\\circ}\\), and stopped.",
        "remediation": "\\(\\angle CDA = 180^{\\circ} − 65^{\\circ} = 115^{\\circ}\\) is larger, so the largest angle is \\(115^{\\circ}\\)."
      },
      {
        "misconceptionId": "G8-THIRDANGLE:d8-D",
        "description": "Chose \\(145^{\\circ}\\)",
        "rootCause": "Third Angle Not Taken From the Total (Angle Sum) — Added the two given angles, \\(65^{\\circ} + 80^{\\circ} = 145^{\\circ}\\).",
        "remediation": "Those two angles are not partners: each one has a co-interior partner on DC, and the largest is \\(\\angle CDA = 180^{\\circ} − 65^{\\circ} = 115^{\\circ}\\)."
      }
    ]
  },
  {
    "itemId": "d9",
    "order": 9,
    "cluster": "C3",
    "clusterName": "Diagonals",
    "question": "In the figure, the diagonals of ABCD bisect each other and cross at right angles, and \\(\\angle DAB = 70^{\\circ}\\). What is the most specific name for ABCD?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 362.053 298.89\" width=\"362.053\" height=\"298.89\" role=\"img\" aria-label=\"A quadrilateral ABCD; angles marked: 70° at A; dashed diagonals AC and BD; each half of AC marked with one tick; each half of BD marked with two ticks; a right-angle square where the diagonals cross.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A quadrilateral ABCD; angles marked: 70° at A; dashed diagonals AC and BD; each half of AC marked with one tick; each half of BD marked with two ticks; a right-angle square where the diagonals cross.</title>\n<polygon class=\"quad\" data-names=\"ABCD\" points=\"76.349,222.741 232.349,222.741 285.704,76.149 129.704,76.149\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<line class=\"diagonal\" x1=\"76.349\" y1=\"222.741\" x2=\"285.704\" y2=\"76.149\" stroke=\"#bb7125\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<line class=\"diagonal\" x1=\"232.349\" y1=\"222.741\" x2=\"129.704\" y2=\"76.149\" stroke=\"#bb7125\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<line class=\"diag-tick\" x1=\"126.302\" y1=\"182.685\" x2=\"131.074\" y2=\"189.501\" stroke=\"#4b3317\" stroke-width=\"2\"/>\n<line class=\"diag-tick\" x1=\"230.979\" y1=\"109.389\" x2=\"235.751\" y2=\"116.205\" stroke=\"#4b3317\" stroke-width=\"2\"/>\n<line class=\"diag-tick\" x1=\"204.771\" y1=\"190.609\" x2=\"211.587\" y2=\"185.837\" stroke=\"#4b3317\" stroke-width=\"2\"/>\n<line class=\"diag-tick\" x1=\"201.789\" y1=\"186.349\" x2=\"208.604\" y2=\"181.577\" stroke=\"#4b3317\" stroke-width=\"2\"/>\n<line class=\"diag-tick\" x1=\"153.449\" y1=\"117.313\" x2=\"160.264\" y2=\"112.541\" stroke=\"#4b3317\" stroke-width=\"2\"/>\n<line class=\"diag-tick\" x1=\"150.466\" y1=\"113.053\" x2=\"157.282\" y2=\"108.281\" stroke=\"#4b3317\" stroke-width=\"2\"/>\n<path class=\"angle-arc\" d=\"M 103.649 222.741 A 27.3 27.3 0 0 0 85.686 197.087\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2\"/>\n<text stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" class=\"angle-label\" x=\"115.686\" y=\"195.197\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">70°</text>\n<path class=\"right-angle\" d=\"M 171.229 156.305 L 178.089 166.102 L 187.887 159.242\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2\"/>\n<text class=\"vertex\" x=\"65.7\" y=\"230.198\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">A</text>\n<text class=\"vertex\" x=\"239.805\" y=\"233.39\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">B</text>\n<text class=\"vertex\" x=\"296.353\" y=\"68.692\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">C</text>\n<text class=\"vertex\" x=\"122.248\" y=\"65.5\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">D</text>\n</svg></div>",
    "options": [
      {
        "text": "rhombus ABCD",
        "correct": true,
        "feedback": "Correct. Diagonals that bisect each other and cross at right angles belong to a rhombus or a square, and \\(\\angle DAB = 70^{\\circ}\\) is not \\(90^{\\circ}\\), so ABCD is a rhombus."
      },
      {
        "text": "kite ABCD",
        "correct": false,
        "feedback": "Chose kite ABCD. Took a kite's diagonals to bisect each other, but only one diagonal of a kite is cut in half by the other. Both diagonals here bisect each other, which points to a rhombus.",
        "misconceptionId": "G8-QUADNAME:d9-B"
      },
      {
        "text": "rectangle ABCD",
        "correct": false,
        "feedback": "Chose rectangle ABCD. Read the right-angle mark where the diagonals cross as a right angle at a corner of the shape. A rectangle has four right angles, but \\(\\angle DAB = 70^{\\circ}\\), so ABCD is a rhombus.",
        "misconceptionId": "G8-POLYNAME:d9-C"
      },
      {
        "text": "square ABCD",
        "correct": false,
        "feedback": "Chose square ABCD. Took bisecting diagonals that cross at right angles as a square and did not use the angle of \\(70^{\\circ}\\). A square has four right angles, so \\(\\angle DAB = 70^{\\circ}\\) rules it out and leaves a rhombus.",
        "misconceptionId": "G8-QUADNAME:d9-D"
      }
    ],
    "backward": "Stage 8 8Gg.01 covers which properties each family has.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-QUADNAME:d9-B",
        "description": "Chose kite ABCD",
        "rootCause": "Quadrilateral Named From the Wrong Property (Parallel and Equal Sides) — Took a kite's diagonals to bisect each other, but only one diagonal of a kite is cut in half by the other.",
        "remediation": "Both diagonals here bisect each other, which points to a rhombus."
      },
      {
        "misconceptionId": "G8-POLYNAME:d9-C",
        "description": "Chose rectangle ABCD",
        "rootCause": "Polygon Named by the Wrong Number of Sides — Read the right-angle mark where the diagonals cross as a right angle at a corner of the shape.",
        "remediation": "A rectangle has four right angles, but \\(\\angle DAB = 70^{\\circ}\\), so ABCD is a rhombus."
      },
      {
        "misconceptionId": "G8-QUADNAME:d9-D",
        "description": "Chose square ABCD",
        "rootCause": "Quadrilateral Named From the Wrong Property (Parallel and Equal Sides) — Took bisecting diagonals that cross at right angles as a square and did not use the angle of \\(70^{\\circ}\\).",
        "remediation": "A square has four right angles, so \\(\\angle DAB = 70^{\\circ}\\) rules it out and leaves a rhombus."
      }
    ]
  },
  {
    "itemId": "d10",
    "order": 10,
    "cluster": "C4",
    "clusterName": "How many measurements fix a quadrilateral",
    "question": "Four sets of five measurements are given for a quadrilateral ABCD. Exactly one set does NOT fix one quadrilateral. Which set is it?",
    "options": [
      {
        "text": "\\(AB = 9\\) cm, \\(BC = 5\\) cm, \\(CD = 8\\) cm, \\(DA = 6\\) cm and \\(AC = 11\\) cm",
        "correct": false,
        "feedback": "Chose \\(AB = 9\\) cm, \\(BC = 5\\) cm, \\(CD = 8\\) cm, \\(DA = 6\\) cm and \\(AC = 11\\) cm. Treated the diagonal as a length that leaves the angles free. Triangle ABC has sides \\(9\\), \\(5\\) and \\(11\\) and triangle ACD has sides \\(8\\), \\(6\\) and \\(11\\), and both exist, so the set fixes ABCD.",
        "misconceptionId": "G8-ANGLESUM:d10-A"
      },
      {
        "text": "\\(AB = 8\\) cm, \\(\\angle DAB = 80^{\\circ}\\), \\(\\angle ABC = 95^{\\circ}\\), \\(\\angle BCD = 110^{\\circ}\\) and \\(\\angle CDA = 75^{\\circ}\\)",
        "correct": true,
        "feedback": "Correct. The four angles \\(80^{\\circ}\\), \\(95^{\\circ}\\), \\(110^{\\circ}\\) and \\(75^{\\circ}\\) add to \\(360^{\\circ}\\), so they give only three independent facts, and with one side that makes four measurements. Four measurements cannot fix a quadrilateral; a larger copy has the same angles."
      },
      {
        "text": "\\(AB = 5\\) cm, \\(BC = 7\\) cm, \\(CD = 6\\) cm, \\(AC = 9\\) cm and \\(BD = 8\\) cm",
        "correct": false,
        "feedback": "Chose \\(AB = 5\\) cm, \\(BC = 7\\) cm, \\(CD = 6\\) cm, \\(AC = 9\\) cm and \\(BD = 8\\) cm. Took all four sides as needed, and only three are given. Triangle ABC has sides \\(5\\), \\(7\\) and \\(9\\) and triangle BCD has sides \\(7\\), \\(6\\) and \\(8\\), and both exist, so the set fixes ABCD.",
        "misconceptionId": "G8-FACECOUNT:d10-C"
      },
      {
        "text": "\\(AB = 6\\) cm, \\(BC = 9\\) cm, \\(\\angle DAB = 80^{\\circ}\\), \\(\\angle ABC = 100^{\\circ}\\) and \\(\\angle BCD = 75^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(AB = 6\\) cm, \\(BC = 9\\) cm, \\(\\angle DAB = 80^{\\circ}\\), \\(\\angle ABC = 100^{\\circ}\\) and \\(\\angle BCD = 75^{\\circ}\\). Saw three angles and took the set as angle data, which would leave the size free. Two adjacent sides are given as well, and two adjacent sides with three angles fix one quadrilateral.",
        "misconceptionId": "G8-ANGLESUM:d10-D"
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 7, \\(8\\) or \\(9\\) objective covers how many measurements fix a quadrilateral.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-ANGLESUM:d10-A",
        "description": "Chose \\(AB = 9\\) cm, \\(BC = 5\\) cm, \\(CD = 8\\) cm, \\(DA = 6\\) cm and \\(AC = 11\\) cm",
        "rootCause": "Angle Total Used Wrongly (Line, Point, Triangle, Quadrilateral) — Treated the diagonal as a length that leaves the angles free.",
        "remediation": "Triangle ABC has sides \\(9\\), \\(5\\) and \\(11\\) and triangle ACD has sides \\(8\\), \\(6\\) and \\(11\\), and both exist, so the set fixes ABCD."
      },
      {
        "misconceptionId": "G8-FACECOUNT:d10-C",
        "description": "Chose \\(AB = 5\\) cm, \\(BC = 7\\) cm, \\(CD = 6\\) cm, \\(AC = 9\\) cm and \\(BD = 8\\) cm",
        "rootCause": "Faces of a Cuboid Miscounted (Surface Area) — Took all four sides as needed, and only three are given.",
        "remediation": "Triangle ABC has sides \\(5\\), \\(7\\) and \\(9\\) and triangle BCD has sides \\(7\\), \\(6\\) and \\(8\\), and both exist, so the set fixes ABCD."
      },
      {
        "misconceptionId": "G8-ANGLESUM:d10-D",
        "description": "Chose \\(AB = 6\\) cm, \\(BC = 9\\) cm, \\(\\angle DAB = 80^{\\circ}\\), \\(\\angle ABC = 100^{\\circ}\\) and \\(\\angle BCD = 75^{\\circ}\\)",
        "rootCause": "Angle Total Used Wrongly (Line, Point, Triangle, Quadrilateral) — Saw three angles and took the set as angle data, which would leave the size free.",
        "remediation": "Two adjacent sides are given as well, and two adjacent sides with three angles fix one quadrilateral."
      }
    ]
  },
  {
    "itemId": "d11",
    "order": 11,
    "cluster": "C5",
    "clusterName": "Constructions, described",
    "question": "A rhombus ABCD with side \\(5\\) cm and diagonal \\(AC = 6\\) cm is built in Steps \\(1\\), \\(2\\) and \\(4\\). What should Step 3 be? Step 1: Draw \\(AC = 6\\) cm. Step 2: With centres A and C and radius \\(5\\) cm draw arcs above AC meeting at B. Step 3: The missing step. Step 4: Join AB, BC, CD and DA.",
    "options": [
      {
        "text": "With centres A and C and radius \\(6\\) cm, draw arcs below AC meeting at D",
        "correct": false,
        "feedback": "Chose With centres A and C and radius \\(6\\) cm, draw arcs below AC meeting at D. Took the diagonal as the radius, but the arcs for D must be a side long, \\(5\\) cm, since DA and DC are sides of the rhombus.",
        "misconceptionId": "G8-CIRCLE:d11-A"
      },
      {
        "text": "With centres A and C and radius \\(5\\) cm, draw arcs above AC meeting again at B",
        "correct": false,
        "feedback": "Chose With centres A and C and radius \\(5\\) cm, draw arcs above AC meeting again at B. Drew the arcs on the same side of AC as before, so they meet at B again and no new vertex appears. D must lie below AC.",
        "misconceptionId": "G8-SOLIDPARTS:d11-B"
      },
      {
        "text": "With centres B and C and radius \\(5\\) cm, draw arcs below AC meeting at D",
        "correct": false,
        "feedback": "Chose With centres B and C and radius \\(5\\) cm, draw arcs below AC meeting at D. Used B as a centre in place of A, so the arcs meet at a point \\(5\\) cm from B and from C, which is not \\(5\\) cm from A. D must be \\(5\\) cm from A and C.",
        "misconceptionId": "G8-CIRCLE:d11-C"
      },
      {
        "text": "With centres A and C and radius \\(5\\) cm, draw arcs below AC meeting at D",
        "correct": true,
        "feedback": "Correct. All four sides of a rhombus are \\(5\\) cm, so D is \\(5\\) cm from A and from C, and it lies on the other side of AC from B."
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 7, \\(8\\) or \\(9\\) objective covers the construction of a rhombus from a side and a diagonal.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-CIRCLE:d11-A",
        "description": "Chose With centres A and C and radius \\(6\\) cm, draw arcs below AC meeting at D",
        "rootCause": "Circle Parts Confused (Radius, Diameter, Chord) — Took the diagonal as the radius, but the arcs for D must be a side long, \\(5\\) cm, since DA and DC are sides of the rhombus.",
        "remediation": "A radius runs from the centre to the circle; a diameter goes right across through the centre and is twice the radius, the longest chord; a chord joins two points on the circle; a tangent touches it at one point."
      },
      {
        "misconceptionId": "G8-SOLIDPARTS:d11-B",
        "description": "Chose With centres A and C and radius \\(5\\) cm, draw arcs above AC meeting again at B",
        "rootCause": "Faces, Edges and Vertices Confused (3D Shapes) — Drew the arcs on the same side of AC as before, so they meet at B again and no new vertex appears.",
        "remediation": "D must lie below AC."
      },
      {
        "misconceptionId": "G8-CIRCLE:d11-C",
        "description": "Chose With centres B and C and radius \\(5\\) cm, draw arcs below AC meeting at D",
        "rootCause": "Circle Parts Confused (Radius, Diameter, Chord) — Used B as a centre in place of A, so the arcs meet at a point \\(5\\) cm from B and from C, which is not \\(5\\) cm from A.",
        "remediation": "D must be \\(5\\) cm from A and C."
      }
    ]
  },
  {
    "itemId": "d12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Congruent, similar and symmetric quadrilaterals",
    "question": "In the figure, ABCD is a parallelogram that is not a rectangle or a rhombus. What are its order of rotational symmetry and its number of lines of symmetry?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 347.002 243.206\" width=\"347.002\" height=\"243.206\" role=\"img\" aria-label=\"A polygon ABCD with four sides; a dashed line through the midpoint of AB and the midpoint of CD; a dot at the centre marked O, with a dashed line from O to A and another to C and an arc between them.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A polygon ABCD with four sides; a dashed line through the midpoint of AB and the midpoint of CD; a dot at the centre marked O, with a dashed line from O to A and another to C and an arc between them.</title>\n<polygon class=\"shape\" data-names=\"ABCD\" points=\"76.664,161.998 232.664,161.998 270.337,81.208 114.337,81.208\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<line class=\"mirror\" x1=\"144.775\" y1=\"183.206\" x2=\"202.227\" y2=\"60\" stroke=\"#bb7125\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<line class=\"rot-ray\" x1=\"173.501\" y1=\"121.603\" x2=\"76.664\" y2=\"161.998\" stroke=\"#bb7125\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<line class=\"rot-ray\" x1=\"173.501\" y1=\"121.603\" x2=\"270.337\" y2=\"81.208\" stroke=\"#bb7125\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<path class=\"rot-arc\" d=\"M 159.103 127.609 A 15.6 15.6 0 0 0 187.898 115.597\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2.4\"/>\n<circle class=\"rot-centre\" cx=\"173.501\" cy=\"121.603\" r=\"3.5\" fill=\"#1f2937\"/>\n<text class=\"vertex\" x=\"168.496\" y=\"109.605\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">O</text>\n<text class=\"vertex\" x=\"65.7\" y=\"168.983\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">A</text>\n<text class=\"vertex\" x=\"239.649\" y=\"172.963\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">B</text>\n<text class=\"vertex\" x=\"281.302\" y=\"74.223\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">C</text>\n<text class=\"vertex\" x=\"107.353\" y=\"70.244\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">D</text>\n</svg></div>",
    "options": [
      {
        "text": "order \\(2\\) and \\(2\\) lines",
        "correct": false,
        "feedback": "Chose order \\(2\\) and \\(2\\) lines. Counted the dashed line and a diagonal as mirror lines, but folding a slanted parallelogram along either leaves the halves unmatched. It has no line of symmetry, so the answer is order \\(2\\) and \\(0\\) lines.",
        "misconceptionId": "G8-LINESYM:d12-A"
      },
      {
        "text": "order \\(1\\) and \\(0\\) lines",
        "correct": false,
        "feedback": "Chose order \\(1\\) and \\(0\\) lines. Took the slanted parallelogram as fitting onto itself only after a full turn. A half-turn about O takes A onto C and B onto D, so the order is \\(2\\), and with \\(0\\) lines the answer is order \\(2\\) and \\(0\\) lines.",
        "misconceptionId": "G8-ROTATE:d12-B"
      },
      {
        "text": "order \\(2\\) and \\(0\\) lines",
        "correct": true,
        "feedback": "Correct. A half-turn about O takes A onto C and B onto D, so the order is \\(2\\), and the dashed line and the diagonals are not mirror lines, so it has \\(0\\) lines."
      },
      {
        "text": "order \\(4\\) and \\(0\\) lines",
        "correct": false,
        "feedback": "Chose order \\(4\\) and \\(0\\) lines. Counted the \\(4\\) corners as the order, but the parallelogram fits onto itself only at the start and after a half-turn. The order is \\(2\\), with \\(0\\) lines.",
        "misconceptionId": "G8-ORDERROT:d12-D"
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 7, \\(8\\) or \\(9\\) objective covers point symmetry by name.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-LINESYM:d12-A",
        "description": "Chose order \\(2\\) and \\(2\\) lines",
        "rootCause": "Lines of Symmetry Miscounted (Folds That Match) — Counted the dashed line and a diagonal as mirror lines, but folding a slanted parallelogram along either leaves the halves unmatched.",
        "remediation": "It has no line of symmetry, so the answer is order \\(2\\) and \\(0\\) lines."
      },
      {
        "misconceptionId": "G8-ROTATE:d12-B",
        "description": "Chose order \\(1\\) and \\(0\\) lines",
        "rootCause": "Rotation Turned the Wrong Way or About the Wrong Centre — Took the slanted parallelogram as fitting onto itself only after a full turn.",
        "remediation": "A half-turn about O takes A onto C and B onto D, so the order is \\(2\\), and with \\(0\\) lines the answer is order \\(2\\) and \\(0\\) lines."
      },
      {
        "misconceptionId": "G8-ORDERROT:d12-D",
        "description": "Chose order \\(4\\) and \\(0\\) lines",
        "rootCause": "Order of Rotational Symmetry Miscounted (Fits in a Full Turn) — Counted the \\(4\\) corners as the order, but the parallelogram fits onto itself only at the start and after a half-turn.",
        "remediation": "The order is \\(2\\), with \\(0\\) lines."
      }
    ]
  },
  {
    "itemId": "d13",
    "order": 13,
    "cluster": "C1",
    "clusterName": "Family and hierarchy",
    "question": "Which line contains the first mistake? Working: Task: Meera names quadrilateral PQRS, which has four equal sides and one right angle Line \\(1\\): Four equal sides make PQRS a rhombus Line \\(2\\): A rhombus is a parallelogram, so PQRS has two pairs of parallel sides Line \\(3\\): A rhombus with a right angle is a rectangle that is not a square Line \\(4\\): So the most specific name for PQRS is rectangle",
    "options": [
      {
        "text": "Line \\(1\\) (Four equal sides make PQRS a rhombus)",
        "correct": false,
        "feedback": "Chose Line \\(1\\) (Four equal sides make PQRS a rhombus). Doubted the name because PQRS has a right angle, as if a rhombus could not have one. A square is a rhombus, so four equal sides do make a rhombus, and line \\(1\\) is true.",
        "misconceptionId": "G8-QUADNAME:d13-A"
      },
      {
        "text": "Line \\(2\\) (A rhombus is a parallelogram, so PQRS has two pairs of parallel sides)",
        "correct": false,
        "feedback": "Chose Line \\(2\\) (A rhombus is a parallelogram, so PQRS has two pairs of parallel sides). Doubted that a rhombus is a parallelogram because its sides are all equal. Both pairs of opposite sides are parallel, so line \\(2\\) is true.",
        "misconceptionId": "G8-QUADNAME:d13-B"
      },
      {
        "text": "Line \\(4\\) (So the most specific name for PQRS is rectangle)",
        "correct": false,
        "feedback": "Chose Line \\(4\\) (So the most specific name for PQRS is rectangle). Placed the mistake one line late. Line \\(4\\) follows from line \\(3\\) as printed, and the error is already in line \\(3\\), where the square is missed.",
        "misconceptionId": "G8-QUADNAME:d13-C"
      },
      {
        "text": "Line \\(3\\) (A rhombus with a right angle is a rectangle that is not a square)",
        "correct": true,
        "feedback": "Correct. A rhombus with a right angle has four equal sides and four right angles, so it is a square, not a rectangle that is not a square. Line \\(3\\) is the first false line."
      }
    ],
    "backward": "Stage 8 8Gg.01, the hierarchy of quadrilaterals.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-QUADNAME:d13-A",
        "description": "Chose Line \\(1\\) (Four equal sides make PQRS a rhombus)",
        "rootCause": "Quadrilateral Named From the Wrong Property (Parallel and Equal Sides) — Doubted the name because PQRS has a right angle, as if a rhombus could not have one.",
        "remediation": "A square is a rhombus, so four equal sides do make a rhombus, and line \\(1\\) is true."
      },
      {
        "misconceptionId": "G8-QUADNAME:d13-B",
        "description": "Chose Line \\(2\\) (A rhombus is a parallelogram, so PQRS has two pairs of parallel sides)",
        "rootCause": "Quadrilateral Named From the Wrong Property (Parallel and Equal Sides) — Doubted that a rhombus is a parallelogram because its sides are all equal.",
        "remediation": "Both pairs of opposite sides are parallel, so line \\(2\\) is true."
      },
      {
        "misconceptionId": "G8-QUADNAME:d13-C",
        "description": "Chose Line \\(4\\) (So the most specific name for PQRS is rectangle)",
        "rootCause": "Quadrilateral Named From the Wrong Property (Parallel and Equal Sides) — Placed the mistake one line late.",
        "remediation": "Line \\(4\\) follows from line \\(3\\) as printed, and the error is already in line \\(3\\), where the square is missed."
      }
    ]
  },
  {
    "itemId": "d14",
    "order": 14,
    "cluster": "C2",
    "clusterName": "Angles and sides",
    "question": "The angles of a quadrilateral are in the ratio \\(2 : 3 : 5 : 8\\). What is the largest angle?",
    "options": [
      {
        "text": "\\(20^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(20^{\\circ}\\). Divided \\(360^{\\circ}\\) by the ratio total, \\(360^{\\circ} ÷ 18 = 20^{\\circ}\\), and gave one part as the angle. The largest angle is \\(8\\) parts, \\(8\\) × \\(20^{\\circ} = 160^{\\circ}\\).",
        "misconceptionId": "G8-BISECT:d14-A"
      },
      {
        "text": "\\(80^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(80^{\\circ}\\). Divided \\(180^{\\circ}\\) instead of \\(360^{\\circ}\\) by the ratio total, \\(180^{\\circ} ÷ 18 = 10^{\\circ}\\), then \\(8\\) × \\(10^{\\circ} = 80^{\\circ}\\). The four angles total \\(360^{\\circ}\\), so one part is \\(20^{\\circ}\\) and the largest angle is \\(160^{\\circ}\\).",
        "misconceptionId": "G8-WRONGOP:d14-B"
      },
      {
        "text": "\\(160^{\\circ}\\)",
        "correct": true,
        "feedback": "Correct. The ratio has \\(2 + 3 + 5 + 8 = 18\\) parts, so one part is \\(360^{\\circ} ÷ 18 = 20^{\\circ}\\), and the largest angle is \\(8\\) × \\(20^{\\circ} = 160^{\\circ}\\)."
      },
      {
        "text": "\\(144^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(144^{\\circ}\\). Multiplied \\(8\\) by the ratio total, \\(8 × 18 = 144\\), instead of by the size of one part. One part is \\(360^{\\circ} ÷ 18 = 20^{\\circ}\\), so the largest angle is \\(8\\) × \\(20^{\\circ} = 160^{\\circ}\\).",
        "misconceptionId": "G8-WRONGOP:d14-D"
      }
    ],
    "backward": "Stage 7 7Gg.11, the angle sum of a quadrilateral; sharing it in a ratio is extended here beyond Stage 9, as no Stage 7, \\(8\\) or \\(9\\) objective covers it.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-BISECT:d14-A",
        "description": "Chose \\(20^{\\circ}\\)",
        "rootCause": "Bisected Angle Halved or Doubled Wrongly (Angle Bisector) — Divided \\(360^{\\circ}\\) by the ratio total, \\(360^{\\circ} ÷ 18 = 20^{\\circ}\\), and gave one part as the angle.",
        "remediation": "The largest angle is \\(8\\) parts, \\(8\\) × \\(20^{\\circ} = 160^{\\circ}\\)."
      },
      {
        "misconceptionId": "G8-WRONGOP:d14-B",
        "description": "Chose \\(80^{\\circ}\\)",
        "rootCause": "Wrong Operation Substituted — Divided \\(180^{\\circ}\\) instead of \\(360^{\\circ}\\) by the ratio total, \\(180^{\\circ} ÷ 18 = 10^{\\circ}\\), then \\(8\\) × \\(10^{\\circ} = 80^{\\circ}\\).",
        "remediation": "The four angles total \\(360^{\\circ}\\), so one part is \\(20^{\\circ}\\) and the largest angle is \\(160^{\\circ}\\)."
      },
      {
        "misconceptionId": "G8-WRONGOP:d14-D",
        "description": "Chose \\(144^{\\circ}\\)",
        "rootCause": "Wrong Operation Substituted — Multiplied \\(8\\) by the ratio total, \\(8 × 18 = 144\\), instead of by the size of one part.",
        "remediation": "One part is \\(360^{\\circ} ÷ 18 = 20^{\\circ}\\), so the largest angle is \\(8\\) × \\(20^{\\circ} = 160^{\\circ}\\)."
      }
    ]
  },
  {
    "itemId": "d15",
    "order": 15,
    "cluster": "C3",
    "clusterName": "Diagonals",
    "question": "In the figure, ABCD is a kite with \\(AB = AD\\) and \\(CB = CD\\), \\(\\angle DAB = 84^{\\circ}\\) and \\(\\angle ABC = 110^{\\circ}\\). Find ∠BCD.<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 303.681 376.078\" width=\"303.681\" height=\"376.078\" role=\"img\" aria-label=\"A quadrilateral ABCD; angles marked: 84° at A; 110° at B; AB and DA each marked with one tick; BC and CD each marked with two ticks; a dashed diagonal AC.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A quadrilateral ABCD; angles marked: 84° at A; 110° at B; AB and DA each marked with one tick; BC and CD each marked with two ticks; a dashed diagonal AC.</title>\n<polygon class=\"quad\" data-names=\"ABCD\" points=\"151.841,78.5 78.603,159.838 151.841,297.578 225.078,159.838\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<line class=\"tick\" x1=\"118.313\" y1=\"121.953\" x2=\"112.13\" y2=\"116.386\" stroke=\"#4b3317\" stroke-width=\"2\"/>\n<line class=\"tick\" x1=\"185.368\" y1=\"121.953\" x2=\"191.551\" y2=\"116.386\" stroke=\"#4b3317\" stroke-width=\"2\"/>\n<line class=\"tick\" x1=\"117.674\" y1=\"224.46\" x2=\"110.328\" y2=\"228.366\" stroke=\"#4b3317\" stroke-width=\"2\"/>\n<line class=\"tick\" x1=\"120.116\" y1=\"229.051\" x2=\"112.769\" y2=\"232.957\" stroke=\"#4b3317\" stroke-width=\"2\"/>\n<line class=\"tick\" x1=\"183.566\" y1=\"229.051\" x2=\"190.912\" y2=\"232.957\" stroke=\"#4b3317\" stroke-width=\"2\"/>\n<line class=\"tick\" x1=\"186.007\" y1=\"224.46\" x2=\"193.353\" y2=\"228.366\" stroke=\"#4b3317\" stroke-width=\"2\"/>\n<line class=\"diagonal\" x1=\"151.841\" y1=\"78.5\" x2=\"151.841\" y2=\"297.578\" stroke=\"#bb7125\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<path class=\"angle-arc\" d=\"M 133.573 98.788 A 27.3 27.3 0 0 0 170.108 98.788\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2\"/>\n<text stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" class=\"angle-label\" x=\"151.841\" y=\"120.1\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">84°</text>\n<path class=\"angle-arc\" d=\"M 91.42 183.943 A 27.3 27.3 0 0 0 96.87 139.551\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2\"/>\n<text stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" class=\"angle-label\" x=\"130.159\" y=\"166.169\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">110°</text>\n<text class=\"vertex\" x=\"151.841\" y=\"65.5\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">A</text>\n<text class=\"vertex\" x=\"65.7\" y=\"158.254\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">B</text>\n<text class=\"vertex\" x=\"151.841\" y=\"310.578\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">C</text>\n<text class=\"vertex\" x=\"237.981\" y=\"158.254\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">D</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(56^{\\circ}\\)",
        "correct": true,
        "feedback": "Correct. The diagonal AC bisects ∠DAB, so \\(\\angle BAC = 84^{\\circ} ÷ 2 = 42^{\\circ}\\). In triangle ABC, \\(\\angle BCA = 180^{\\circ} − 110^{\\circ} − 42^{\\circ} = 28^{\\circ}\\), and AC bisects ∠BCD, so \\(\\angle BCD = 28^{\\circ} × 2 = 56^{\\circ}\\); the angle sum \\(360^{\\circ} − 84^{\\circ} − 110^{\\circ} − 110^{\\circ} = 56^{\\circ}\\) agrees."
      },
      {
        "text": "\\(84^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(84^{\\circ}\\). Took ∠BCD as equal to ∠DAB, as if opposite angles of a kite were equal. That is a parallelogram rule, and in this kite \\(\\angle BCD = 360^{\\circ} − 84^{\\circ} − 110^{\\circ} − 110^{\\circ} = 56^{\\circ}\\).",
        "misconceptionId": "G8-QUADNAME:d15-B"
      },
      {
        "text": "\\(28^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(28^{\\circ}\\). Found \\(\\angle BCA = 28^{\\circ}\\) in triangle ABC and gave that half-angle as ∠BCD without doubling it. The diagonal AC splits ∠BCD into two equal angles, so \\(\\angle BCD = 28^{\\circ} × 2 = 56^{\\circ}\\).",
        "misconceptionId": "G8-INCOMPLETE:d15-C"
      },
      {
        "text": "\\(70^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(70^{\\circ}\\). Took \\(180^{\\circ} − 110^{\\circ} = 70^{\\circ}\\) as ∠BCD, treating ∠C as the co-interior partner of ∠B. In a kite the sides are not parallel, so the angles follow the angle sum: \\(\\angle BCD = 360^{\\circ} − 84^{\\circ} − 110^{\\circ} − 110^{\\circ} = 56^{\\circ}\\).",
        "misconceptionId": "G8-PARALLELPAIR:d15-D"
      }
    ],
    "backward": "Stage 7 7Gg.11 covers the angle sum used in the check; the diagonal of a kite bisecting the angles at its ends is extended here beyond Stage 9, as no Stage 7, \\(8\\) or \\(9\\) objective covers it.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-QUADNAME:d15-B",
        "description": "Chose \\(84^{\\circ}\\)",
        "rootCause": "Quadrilateral Named From the Wrong Property (Parallel and Equal Sides) — Took ∠BCD as equal to ∠DAB, as if opposite angles of a kite were equal.",
        "remediation": "That is a parallelogram rule, and in this kite \\(\\angle BCD = 360^{\\circ} − 84^{\\circ} − 110^{\\circ} − 110^{\\circ} = 56^{\\circ}\\)."
      },
      {
        "misconceptionId": "G8-INCOMPLETE:d15-C",
        "description": "Chose \\(28^{\\circ}\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Found \\(\\angle BCA = 28^{\\circ}\\) in triangle ABC and gave that half-angle as ∠BCD without doubling it.",
        "remediation": "The diagonal AC splits ∠BCD into two equal angles, so \\(\\angle BCD = 28^{\\circ} × 2 = 56^{\\circ}\\)."
      },
      {
        "misconceptionId": "G8-PARALLELPAIR:d15-D",
        "description": "Chose \\(70^{\\circ}\\)",
        "rootCause": "Angle Pair Misnamed on Parallel Lines (Equal or Adding to 180) — Took \\(180^{\\circ} − 110^{\\circ} = 70^{\\circ}\\) as ∠BCD, treating ∠C as the co-interior partner of ∠B.",
        "remediation": "In a kite the sides are not parallel, so the angles follow the angle sum: \\(\\angle BCD = 360^{\\circ} − 84^{\\circ} − 110^{\\circ} − 110^{\\circ} = 56^{\\circ}\\)."
      }
    ]
  },
  {
    "itemId": "d16",
    "order": 16,
    "cluster": "C4",
    "clusterName": "How many measurements fix a quadrilateral",
    "question": "A quadrilateral ABCD is to have \\(AB = 4\\) cm, \\(BC = 6\\) cm, \\(CD = 7\\) cm, \\(DA = 5\\) cm and diagonal \\(AC = 11\\) cm. Can these five measurements form a quadrilateral?",
    "options": [
      {
        "text": "Yes, because the longest side, \\(7\\) cm, is less than the other three sides together",
        "correct": false,
        "feedback": "Chose Yes, because the longest side, \\(7\\) cm, is less than the other three sides together. Checked the four sides alone, \\(4 + 6 + 5 = 15\\) is more than \\(7\\), and ignored the diagonal. The diagonal \\(11\\) cm must also fit with the sides in each triangle.",
        "misconceptionId": "G8-FACECOUNT:d16-A"
      },
      {
        "text": "No, because triangle ABC cannot be built, as \\(4\\) cm + \\(6\\) cm is less than \\(11\\) cm",
        "correct": true,
        "feedback": "Correct. The diagonal AC splits ABCD into triangles ABC and ACD. Triangle ABC has sides \\(4\\), \\(6\\) and \\(11\\), and \\(4 + 6 = 10\\) is less than \\(11\\), so it cannot be built, and no quadrilateral has these measurements."
      },
      {
        "text": "No, because a diagonal must be shorter than every side, and \\(11\\) cm is not",
        "correct": false,
        "feedback": "Chose No, because a diagonal must be shorter than every side, and \\(11\\) cm is not. Gave the right verdict for a wrong reason, since a diagonal may be longer than every side, as in a rectangle where the diagonal is longer than both sides. The fault is in triangle ABC.",
        "misconceptionId": "G8-QUADNAME:d16-C"
      },
      {
        "text": "Yes, because a diagonal always makes two triangles that can be built",
        "correct": false,
        "feedback": "Chose Yes, because a diagonal always makes two triangles that can be built. Took a diagonal as enough without testing a triangle on each side of it. Triangle ABC fails because \\(4 + 6 = 10\\) is less than \\(11\\).",
        "misconceptionId": "G8-INCOMPLETE:d16-D"
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 7, \\(8\\) or \\(9\\) objective covers whether given data can form a quadrilateral.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-FACECOUNT:d16-A",
        "description": "Chose Yes, because the longest side, \\(7\\) cm, is less than the other three sides together",
        "rootCause": "Faces of a Cuboid Miscounted (Surface Area) — Checked the four sides alone, \\(4 + 6 + 5 = 15\\) is more than \\(7\\), and ignored the diagonal.",
        "remediation": "The diagonal \\(11\\) cm must also fit with the sides in each triangle."
      },
      {
        "misconceptionId": "G8-QUADNAME:d16-C",
        "description": "Chose No, because a diagonal must be shorter than every side, and \\(11\\) cm is not",
        "rootCause": "Quadrilateral Named From the Wrong Property (Parallel and Equal Sides) — Gave the right verdict for a wrong reason, since a diagonal may be longer than every side, as in a rectangle where the diagonal is longer than both sides.",
        "remediation": "The fault is in triangle ABC."
      },
      {
        "misconceptionId": "G8-INCOMPLETE:d16-D",
        "description": "Chose Yes, because a diagonal always makes two triangles that can be built",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Took a diagonal as enough without testing a triangle on each side of it.",
        "remediation": "Triangle ABC fails because \\(4 + 6 = 10\\) is less than \\(11\\)."
      }
    ]
  },
  {
    "itemId": "d17",
    "order": 17,
    "cluster": "C5",
    "clusterName": "Constructions, described",
    "question": "A rhombus PQRS is built in the steps below. What is the perimeter of the finished rhombus? Step 1: Draw \\(PR = 10\\) cm. Step 2: With centres P and R and radius \\(7\\) cm draw arcs above PR meeting at Q. Step 3: Join PQ and QR. Step 4: With the same radius and centres P and R draw arcs below PR meeting at S, then join PS and SR.",
    "options": [
      {
        "text": "\\(14\\) cm",
        "correct": false,
        "feedback": "Chose \\(14\\) cm. Added only the two sides drawn so far, \\(7 + 7 = 14\\), but the finished rhombus has four sides. The other two are also \\(7\\) cm, so the perimeter is \\(4 × 7 = 28\\) cm.",
        "misconceptionId": "G8-QUADNAME:d17-A"
      },
      {
        "text": "\\(40\\) cm",
        "correct": false,
        "feedback": "Chose \\(40\\) cm. Multiplied the diagonal by \\(4\\), \\(4 × 10 = 40\\), as if PR were a side, but PR is a diagonal and the side is \\(7\\) cm. The perimeter is \\(4 × 7 = 28\\) cm.",
        "misconceptionId": "G8-AREAPERIM:d17-B"
      },
      {
        "text": "\\(24\\) cm",
        "correct": false,
        "feedback": "Chose \\(24\\) cm. Added the three lines drawn so far, \\(7 + 7 + 10 = 24\\), which is the perimeter of triangle PQR and not of the rhombus. The perimeter is \\(4 × 7 = 28\\) cm.",
        "misconceptionId": "G8-QUADNAME:d17-C"
      },
      {
        "text": "\\(28\\) cm",
        "correct": true,
        "feedback": "Correct. \\(PQ = QR = 7\\) cm from Step 2, and a rhombus has four equal sides, so the perimeter is \\(4 × 7 = 28\\) cm."
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 7, \\(8\\) or \\(9\\) objective covers what a described construction of a rhombus has fixed after a step.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-QUADNAME:d17-A",
        "description": "Chose \\(14\\) cm",
        "rootCause": "Quadrilateral Named From the Wrong Property (Parallel and Equal Sides) — Added only the two sides drawn so far, \\(7 + 7 = 14\\), but the finished rhombus has four sides.",
        "remediation": "The other two are also \\(7\\) cm, so the perimeter is \\(4 × 7 = 28\\) cm."
      },
      {
        "misconceptionId": "G8-AREAPERIM:d17-B",
        "description": "Chose \\(40\\) cm",
        "rootCause": "Area and Perimeter Confused — Multiplied the diagonal by \\(4\\), \\(4 × 10 = 40\\), as if PR were a side, but PR is a diagonal and the side is \\(7\\) cm.",
        "remediation": "The perimeter is \\(4 × 7 = 28\\) cm."
      },
      {
        "misconceptionId": "G8-QUADNAME:d17-C",
        "description": "Chose \\(24\\) cm",
        "rootCause": "Quadrilateral Named From the Wrong Property (Parallel and Equal Sides) — Added the three lines drawn so far, \\(7 + 7 + 10 = 24\\), which is the perimeter of triangle PQR and not of the rhombus.",
        "remediation": "The perimeter is \\(4 × 7 = 28\\) cm."
      }
    ]
  },
  {
    "itemId": "d18",
    "order": 18,
    "cluster": "C6",
    "clusterName": "Congruent, similar and symmetric quadrilaterals",
    "question": "Quadrilateral ABCD has sides \\(3\\) cm, \\(4\\) cm, \\(5\\) cm and \\(7\\) cm. Quadrilateral PQRS is similar to it, and its longest side is \\(14\\) cm. What is the perimeter of PQRS?",
    "options": [
      {
        "text": "\\(76\\) cm",
        "correct": false,
        "feedback": "Chose \\(76\\) cm. Doubled the perimeter of ABCD twice, \\(19 × 2 × 2 = 76\\), using the square of the scale factor. Perimeters are in the same ratio as the sides, so the perimeter is \\(19 × 2 = 38\\) cm.",
        "misconceptionId": "G8-AREAPERIM:d18-A"
      },
      {
        "text": "\\(38\\) cm",
        "correct": true,
        "feedback": "Correct. The longest sides are \\(7\\) cm and \\(14\\) cm, so the scale factor is \\(14 ÷ 7 = 2\\). The perimeter of ABCD is \\(3 + 4 + 5 + 7 = 19\\) cm, so PQRS has \\(19 × 2 = 38\\) cm."
      },
      {
        "text": "\\(27\\) cm",
        "correct": false,
        "feedback": "Chose \\(27\\) cm. Added the scale factor to each side, \\(5 + 6 + 7 + 9 = 27\\), instead of multiplying. Each side is doubled, so the perimeter is \\(6 + 8 + 10 + 14 = 38\\) cm.",
        "misconceptionId": "G8-OPSWAP:d18-C"
      },
      {
        "text": "\\(26\\) cm",
        "correct": false,
        "feedback": "Chose \\(26\\) cm. Changed only the longest side to \\(14\\) cm and kept the other sides, \\(3 + 4 + 5 + 14 = 26\\), but every side is multiplied by \\(2\\). The perimeter is \\(19 × 2 = 38\\) cm.",
        "misconceptionId": "G8-INCOMPLETE:d18-D"
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 7, \\(8\\) or \\(9\\) objective covers similar quadrilaterals.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-AREAPERIM:d18-A",
        "description": "Chose \\(76\\) cm",
        "rootCause": "Area and Perimeter Confused — Doubled the perimeter of ABCD twice, \\(19 × 2 × 2 = 76\\), using the square of the scale factor.",
        "remediation": "Perimeters are in the same ratio as the sides, so the perimeter is \\(19 × 2 = 38\\) cm."
      },
      {
        "misconceptionId": "G8-OPSWAP:d18-C",
        "description": "Chose \\(27\\) cm",
        "rootCause": "Wrong Operation Substituted — Added the scale factor to each side, \\(5 + 6 + 7 + 9 = 27\\), instead of multiplying.",
        "remediation": "Each side is doubled, so the perimeter is \\(6 + 8 + 10 + 14 = 38\\) cm."
      },
      {
        "misconceptionId": "G8-INCOMPLETE:d18-D",
        "description": "Chose \\(26\\) cm",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Changed only the longest side to \\(14\\) cm and kept the other sides, \\(3 + 4 + 5 + 14 = 26\\), but every side is multiplied by \\(2\\).",
        "remediation": "The perimeter is \\(19 × 2 = 38\\) cm."
      }
    ]
  },
  {
    "itemId": "d19",
    "order": 19,
    "cluster": "C1",
    "clusterName": "Family and hierarchy",
    "question": "In the figure, sides with the same number of arrows are parallel. What is the most specific name for EFGH that the marks guarantee?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 305.785 246.885\" width=\"305.785\" height=\"246.885\" role=\"img\" aria-label=\"A quadrilateral EFGH; angles marked: a right-angle square at E; EF and GH each marked with one arrow; HE and FG each marked with two arrows.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A quadrilateral EFGH; angles marked: a right-angle square at E; EF and GH each marked with one arrow; HE and FG each marked with two arrows.</title>\n<polygon class=\"quad\" data-names=\"EFGH\" points=\"74.892,172.192 230.892,172.192 230.892,74.692 74.892,74.692\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<path class=\"par-mark\" d=\"M 146.278 168.059 L 152.892 172.192 L 146.278 176.326\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/>\n<path class=\"par-mark\" d=\"M 146.278 70.559 L 152.892 74.692 L 146.278 78.826\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/>\n<path class=\"par-mark\" d=\"M 79.026 114.228 L 74.892 120.842 L 70.759 114.228\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/>\n<path class=\"par-mark\" d=\"M 79.026 119.428 L 74.892 126.042 L 70.759 119.428\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/>\n<path class=\"par-mark\" d=\"M 235.026 114.228 L 230.892 120.842 L 226.759 114.228\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/>\n<path class=\"par-mark\" d=\"M 235.026 119.428 L 230.892 126.042 L 226.759 119.428\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/>\n<path class=\"right-angle\" d=\"M 86.852 172.192 L 86.852 160.232 L 74.892 160.232\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2\"/>\n<text class=\"vertex\" x=\"65.7\" y=\"181.385\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">E</text>\n<text class=\"vertex\" x=\"240.085\" y=\"181.385\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">F</text>\n<text class=\"vertex\" x=\"240.085\" y=\"65.5\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">G</text>\n<text class=\"vertex\" x=\"65.7\" y=\"65.5\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">H</text>\n</svg></div>",
    "options": [
      {
        "text": "rectangle EFGH",
        "correct": true,
        "feedback": "Correct. Both pairs of opposite sides are parallel, so EFGH is a parallelogram, and a parallelogram with a right angle at E is a rectangle. No sides are marked equal, so rectangle is the most specific name."
      },
      {
        "text": "rhombus EFGH",
        "correct": false,
        "feedback": "Chose rhombus EFGH. Read the two sets of arrows as marks for equal sides. Arrows mark parallel sides, no side is marked equal to another, and a rhombus has no right angle in general.",
        "misconceptionId": "G8-NUMLINE:d19-B"
      },
      {
        "text": "parallelogram EFGH",
        "correct": false,
        "feedback": "Chose parallelogram EFGH. Used the arrows only and ignored the right-angle mark. A parallelogram with a right angle has four right angles, so the more specific name rectangle is guaranteed.",
        "misconceptionId": "G8-INCOMPLETE:d19-C"
      },
      {
        "text": "square EFGH",
        "correct": false,
        "feedback": "Chose square EFGH. Took the right angle as enough for a square. No sides are marked equal, so a square is not guaranteed, and a rectangle with sides of different lengths has the same marks.",
        "misconceptionId": "G8-SQUARE:d19-D"
      }
    ],
    "backward": "Stage 8 8Gg.01, the hierarchy of quadrilaterals.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-NUMLINE:d19-B",
        "description": "Chose rhombus EFGH",
        "rootCause": "Number Line Reading Error — Read the two sets of arrows as marks for equal sides.",
        "remediation": "Arrows mark parallel sides, no side is marked equal to another, and a rhombus has no right angle in general."
      },
      {
        "misconceptionId": "G8-INCOMPLETE:d19-C",
        "description": "Chose parallelogram EFGH",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Used the arrows only and ignored the right-angle mark.",
        "remediation": "A parallelogram with a right angle has four right angles, so the more specific name rectangle is guaranteed."
      },
      {
        "misconceptionId": "G8-SQUARE:d19-D",
        "description": "Chose square EFGH",
        "rootCause": "Square Number Confused — Took the right angle as enough for a square.",
        "remediation": "No sides are marked equal, so a square is not guaranteed, and a rectangle with sides of different lengths has the same marks."
      }
    ]
  },
  {
    "itemId": "d20",
    "order": 20,
    "cluster": "C2",
    "clusterName": "Angles and sides",
    "question": "In the figure, ABCD is a parallelogram with ∠DAB : \\(\\angle ABC = 2\\) : \\(7\\). What is ∠DAB, marked \\(x\\)?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 380.119 212.732\" width=\"380.119\" height=\"212.732\" role=\"img\" aria-label=\"A quadrilateral ABCD; angles marked: x at A; AB and CD each marked with one arrow; DA and BC each marked with two arrows. The figure is not drawn to scale.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A quadrilateral ABCD; angles marked: x at A; AB and CD each marked with one arrow; DA and BC each marked with two arrows. The figure is not drawn to scale.</title>\n<polygon class=\"quad\" data-names=\"ABCD\" points=\"77.916,135.016 233.916,135.016 302.203,77.716 146.203,77.716\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<path class=\"par-mark\" d=\"M 149.301 130.883 L 155.916 135.016 L 149.301 139.149\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/>\n<path class=\"par-mark\" d=\"M 217.589 73.583 L 224.203 77.716 L 217.589 81.849\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/>\n<path class=\"par-mark\" d=\"M 121.776 103.609 L 114.051 104.695 L 116.462 97.276\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/>\n<path class=\"par-mark\" d=\"M 117.792 106.952 L 110.068 108.037 L 112.478 100.619\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/>\n<path class=\"par-mark\" d=\"M 277.776 103.609 L 270.051 104.695 L 272.462 97.276\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/>\n<path class=\"par-mark\" d=\"M 273.792 106.952 L 266.068 108.037 L 268.478 100.619\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/>\n<path class=\"angle-arc\" d=\"M 105.216 135.016 A 27.3 27.3 0 0 0 98.829 117.468\" fill=\"none\" stroke=\"#051230\" stroke-width=\"2.4\" stroke-dasharray=\"7 4\"/>\n<text stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" class=\"angle-label\" x=\"117.007\" y=\"120.788\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">x</text>\n<text class=\"vertex\" x=\"65.7\" y=\"139.462\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">A</text>\n<text class=\"vertex\" x=\"238.362\" y=\"147.232\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">B</text>\n<text class=\"vertex\" x=\"314.419\" y=\"73.27\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">C</text>\n<text class=\"vertex\" x=\"141.757\" y=\"65.5\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">D</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(20^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(20^{\\circ}\\). Divided \\(180^{\\circ}\\) by the ratio total, \\(180^{\\circ} ÷ 9 = 20^{\\circ}\\), and gave one part as ∠DAB. ∠DAB is \\(2\\) parts, \\(2\\) × \\(20^{\\circ} = 40^{\\circ}\\).",
        "misconceptionId": "G8-BISECT:d20-A"
      },
      {
        "text": "\\(80^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(80^{\\circ}\\). Shared \\(360^{\\circ}\\) instead of \\(180^{\\circ}\\), \\(360^{\\circ} ÷ 9 = 40^{\\circ}\\), then \\(2\\) × \\(40^{\\circ} = 80^{\\circ}\\). Adjacent angles of a parallelogram add to \\(180^{\\circ}\\), not \\(360^{\\circ}\\), so \\(\\angle DAB = 40^{\\circ}\\).",
        "misconceptionId": "G8-WRONGOP:d20-B"
      },
      {
        "text": "\\(40^{\\circ}\\)",
        "correct": true,
        "feedback": "Correct. ∠DAB and ∠ABC are adjacent, so they add to \\(180^{\\circ}\\). The ratio has \\(2 + 7 = 9\\) parts, one part is \\(180^{\\circ} ÷ 9 = 20^{\\circ}\\), and \\(\\angle DAB = 2 × 20^{\\circ} = 40^{\\circ}\\)."
      },
      {
        "text": "\\(140^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(140^{\\circ}\\). Found ∠ABC, the \\(7\\)-part angle, \\(7\\) × \\(20^{\\circ} = 140^{\\circ}\\), instead of ∠DAB. The question asks for ∠DAB, the \\(2\\)-part angle, \\(2\\) × \\(20^{\\circ} = 40^{\\circ}\\).",
        "misconceptionId": "G8-WRONGOP:d20-D"
      }
    ],
    "backward": "Stage 7 7Gg.13, co-interior angles between parallel lines sum to \\(180^{\\circ}\\); sharing \\(180^{\\circ}\\) in a ratio is extended here beyond Stage 9, as no Stage 7, \\(8\\) or \\(9\\) objective covers it.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-BISECT:d20-A",
        "description": "Chose \\(20^{\\circ}\\)",
        "rootCause": "Bisected Angle Halved or Doubled Wrongly (Angle Bisector) — Divided \\(180^{\\circ}\\) by the ratio total, \\(180^{\\circ} ÷ 9 = 20^{\\circ}\\), and gave one part as ∠DAB. ∠DAB is \\(2\\) parts, \\(2\\) × \\(20^{\\circ} = 40^{\\circ}\\).",
        "remediation": "A bisector splits an angle into two equal halves: half = whole ÷ 2, and whole = half × 2. Check which one the question gives and which it asks for."
      },
      {
        "misconceptionId": "G8-WRONGOP:d20-B",
        "description": "Chose \\(80^{\\circ}\\)",
        "rootCause": "Wrong Operation Substituted — Shared \\(360^{\\circ}\\) instead of \\(180^{\\circ}\\), \\(360^{\\circ} ÷ 9 = 40^{\\circ}\\), then \\(2\\) × \\(40^{\\circ} = 80^{\\circ}\\).",
        "remediation": "Adjacent angles of a parallelogram add to \\(180^{\\circ}\\), not \\(360^{\\circ}\\), so \\(\\angle DAB = 40^{\\circ}\\)."
      },
      {
        "misconceptionId": "G8-WRONGOP:d20-D",
        "description": "Chose \\(140^{\\circ}\\)",
        "rootCause": "Wrong Operation Substituted — Found ∠ABC, the \\(7\\)-part angle, \\(7\\) × \\(20^{\\circ} = 140^{\\circ}\\), instead of ∠DAB.",
        "remediation": "The question asks for ∠DAB, the \\(2\\)-part angle, \\(2\\) × \\(20^{\\circ} = 40^{\\circ}\\)."
      }
    ]
  },
  {
    "itemId": "d21",
    "order": 21,
    "cluster": "C3",
    "clusterName": "Diagonals",
    "question": "A statement is not always true if some quadrilateral of that family makes it false. Which ONE of these statements about diagonals is NOT always true?",
    "options": [
      {
        "text": "In every rhombus, the diagonals cross at right angles.",
        "correct": false,
        "feedback": "Chose In every rhombus, the diagonals cross at right angles. Took the unequal diagonals of a rhombus to mean they cannot cross at right angles. They cross at right angles in every rhombus, so this statement is always true.",
        "misconceptionId": "G8-QUADNAME:d21-A"
      },
      {
        "text": "In every rectangle, the diagonals bisect each other.",
        "correct": false,
        "feedback": "Chose In every rectangle, the diagonals bisect each other. Took a rectangle's diagonals as equal but not bisecting. A rectangle is a parallelogram, so its diagonals always bisect each other and the statement is always true.",
        "misconceptionId": "G8-QUADNAME:d21-B"
      },
      {
        "text": "In every kite, the diagonals cross at right angles.",
        "correct": false,
        "feedback": "Chose In every kite, the diagonals cross at right angles. Doubted it because only one diagonal of a kite is cut in half, mixing up being bisected with being perpendicular. The diagonals of every kite cross at right angles, so the statement is always true.",
        "misconceptionId": "G8-QUADNAME:d21-C"
      },
      {
        "text": "In every parallelogram, the diagonals are equal in length.",
        "correct": true,
        "feedback": "Correct. A rectangle has equal diagonals, but a rhombus is a parallelogram whose diagonals are equal only if it is a square, so a rhombus with sides \\(5\\) cm and diagonals \\(6\\) cm and \\(8\\) cm makes the statement false."
      }
    ],
    "backward": "Stage 8 8Gg.01 covers which properties each family has.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-QUADNAME:d21-A",
        "description": "Chose In every rhombus, the diagonals cross at right angles.",
        "rootCause": "Quadrilateral Named From the Wrong Property (Parallel and Equal Sides) — Took the unequal diagonals of a rhombus to mean they cannot cross at right angles.",
        "remediation": "They cross at right angles in every rhombus, so this statement is always true."
      },
      {
        "misconceptionId": "G8-QUADNAME:d21-B",
        "description": "Chose In every rectangle, the diagonals bisect each other.",
        "rootCause": "Quadrilateral Named From the Wrong Property (Parallel and Equal Sides) — Took a rectangle's diagonals as equal but not bisecting.",
        "remediation": "A rectangle is a parallelogram, so its diagonals always bisect each other and the statement is always true."
      },
      {
        "misconceptionId": "G8-QUADNAME:d21-C",
        "description": "Chose In every kite, the diagonals cross at right angles.",
        "rootCause": "Quadrilateral Named From the Wrong Property (Parallel and Equal Sides) — Doubted it because only one diagonal of a kite is cut in half, mixing up being bisected with being perpendicular.",
        "remediation": "The diagonals of every kite cross at right angles, so the statement is always true."
      }
    ]
  },
  {
    "itemId": "d22",
    "order": 22,
    "cluster": "C4",
    "clusterName": "How many measurements fix a quadrilateral",
    "question": "A student argues that four rods \\(AB = 5\\) cm, \\(BC = 6\\) cm, \\(CD = 7\\) cm and \\(DA = 4\\) cm, joined by pins, fix one quadrilateral ABCD. Which line contains the first mistake? Line \\(1\\): The longest rod, \\(7\\) cm, is less than \\(5 + 6 + 4 = 15\\) cm, so the rods close Line \\(2\\): A rod keeps its length when the corners turn Line \\(3\\): So no corner can turn, because every side is fixed Line \\(4\\): So four sides fix one quadrilateral",
    "options": [
      {
        "text": "Line \\(1\\) (The longest rod, \\(7\\) cm, is less than \\(5 + 6 + 4 = 15\\) cm, so the rods close)",
        "correct": false,
        "feedback": "Chose Line \\(1\\) (The longest rod, \\(7\\) cm, is less than \\(5 + 6 + 4 = 15\\) cm, so the rods close). Doubted that the rods close, but \\(5 + 6 + 4 = 15\\) is more than \\(7\\), so four rods of these lengths can join into a frame and Line \\(1\\) is true.",
        "misconceptionId": "G8-TRIINEQ:d22-A"
      },
      {
        "text": "Line \\(2\\) (A rod keeps its length when the corners turn)",
        "correct": false,
        "feedback": "Chose Line \\(2\\) (A rod keeps its length when the corners turn). Doubted that a rod keeps its length, but a rod does not stretch when the pins turn, so Line \\(2\\) is true. The slip comes later.",
        "misconceptionId": "G8-ROTATE:d22-B"
      },
      {
        "text": "Line \\(3\\) (So no corner can turn, because every side is fixed)",
        "correct": true,
        "feedback": "Correct. Line \\(3\\) is the first mistake: the rods keep their lengths, but the pins let each corner turn, so the angles can change and the shape with them. Four sides do not fix a quadrilateral. Lines \\(1\\) and \\(2\\) are true, and Line \\(4\\) follows from Line \\(3\\) as written."
      },
      {
        "text": "Line \\(4\\) (So four sides fix one quadrilateral)",
        "correct": false,
        "feedback": "Chose Line \\(4\\) (So four sides fix one quadrilateral). Blamed the conclusion, which is false, but it follows from Line \\(3\\) as written. The first mistake is one line earlier, in Line \\(3\\).",
        "misconceptionId": "G8-STEP:d22-D"
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 7, \\(8\\) or \\(9\\) objective covers how many measurements fix a quadrilateral.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-TRIINEQ:d22-A",
        "description": "Chose Line \\(1\\) (The longest rod, \\(7\\) cm, is less than \\(5 + 6 + 4 = 15\\) cm, so the rods close)",
        "rootCause": "Triangle Side Rule Misapplied (Two Shorter Sides Must Total More) — Doubted that the rods close, but \\(5 + 6 + 4 = 15\\) is more than \\(7\\), so four rods of these lengths can join into a frame and Line \\(1\\) is true.",
        "remediation": "Three lengths make a triangle only if the two shorter ones add to more than the longest. The third side lies between the difference and the sum of the other two."
      },
      {
        "misconceptionId": "G8-ROTATE:d22-B",
        "description": "Chose Line \\(2\\) (A rod keeps its length when the corners turn)",
        "rootCause": "Rotation Turned the Wrong Way or About the Wrong Centre — Doubted that a rod keeps its length, but a rod does not stretch when the pins turn, so Line \\(2\\) is true.",
        "remediation": "The slip comes later."
      },
      {
        "misconceptionId": "G8-STEP:d22-D",
        "description": "Chose Line \\(4\\) (So four sides fix one quadrilateral)",
        "rootCause": "Error Location Misidentified — Blamed the conclusion, which is false, but it follows from Line \\(3\\) as written.",
        "remediation": "The first mistake is one line earlier, in Line \\(3\\)."
      }
    ]
  },
  {
    "itemId": "d23",
    "order": 23,
    "cluster": "C5",
    "clusterName": "Constructions, described",
    "question": "A learner builds kite ABCD with \\(AB = AD = 5\\) cm, \\(CB = CD = 7\\) cm and \\(AC = 8\\) cm. Which line contains the first mistake? Line \\(1\\): \\(AC = 8\\) cm is drawn. Line \\(2\\): An arc with centre A and radius \\(5\\) cm is drawn above AC. Line \\(3\\): An arc with centre C and radius \\(5\\) cm meets it at B. Line \\(4\\): Arcs of \\(5\\) cm from A and from C, below AC, meet at D.",
    "options": [
      {
        "text": "Line \\(3\\) (An arc with centre C and radius \\(5\\) cm meets it at B)",
        "correct": true,
        "feedback": "Correct. \\(CB = 7\\) cm, so the arc from C that fixes B must have radius \\(7\\) cm, not \\(5\\) cm. Line \\(3\\) used \\(5\\) cm, and Line \\(4\\) only repeats that radius."
      },
      {
        "text": "Line \\(1\\) (\\(AC = 8\\) cm is drawn)",
        "correct": false,
        "feedback": "Chose Line \\(1\\) (\\(AC = 8\\) cm is drawn). Doubted the base, but the diagonal AC is given as \\(8\\) cm, so Line \\(1\\) is correct.",
        "misconceptionId": "G8-PERIMEXPR:d23-B"
      },
      {
        "text": "Line \\(4\\) (Arcs of \\(5\\) cm from A and from C, below AC, meet at D)",
        "correct": false,
        "feedback": "Chose Line \\(4\\) (Arcs of \\(5\\) cm from A and from C, below AC, meet at D). Blamed the last line because the kite it gives looks wrong, but Line \\(4\\) repeats the radius that Line \\(3\\) put in. The fault was already made in Line \\(3\\).",
        "misconceptionId": "G8-CIRCLE:d23-C"
      },
      {
        "text": "Line \\(2\\) (An arc with centre A and radius \\(5\\) cm is drawn above AC)",
        "correct": false,
        "feedback": "Chose Line \\(2\\) (An arc with centre A and radius \\(5\\) cm is drawn above AC). Thought the arc from A should have radius \\(7\\) cm, mixing up which side is which, but \\(AB = 5\\) cm, so Line \\(2\\) is correct.",
        "misconceptionId": "G8-CIRCLE:d23-D"
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 7, \\(8\\) or \\(9\\) objective covers finding the first wrong step of a described construction.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-PERIMEXPR:d23-B",
        "description": "Chose Line \\(1\\) (\\(AC = 8\\) cm is drawn)",
        "rootCause": "Perimeter Built From the Wrong Number of Sides — Doubted the base, but the diagonal AC is given as \\(8\\) cm, so Line \\(1\\) is correct.",
        "remediation": "Sketch the shape and write every side on it: a rectangle has two lengths and two widths, an isosceles triangle two equal sides and one base."
      },
      {
        "misconceptionId": "G8-CIRCLE:d23-C",
        "description": "Chose Line \\(4\\) (Arcs of \\(5\\) cm from A and from C, below AC, meet at D)",
        "rootCause": "Circle Parts Confused (Radius, Diameter, Chord) — Blamed the last line because the kite it gives looks wrong, but Line \\(4\\) repeats the radius that Line \\(3\\) put in.",
        "remediation": "The fault was already made in Line \\(3\\)."
      },
      {
        "misconceptionId": "G8-CIRCLE:d23-D",
        "description": "Chose Line \\(2\\) (An arc with centre A and radius \\(5\\) cm is drawn above AC)",
        "rootCause": "Circle Parts Confused (Radius, Diameter, Chord) — Thought the arc from A should have radius \\(7\\) cm, mixing up which side is which, but \\(AB = 5\\) cm, so Line \\(2\\) is correct.",
        "remediation": "A radius runs from the centre to the circle; a diameter goes right across through the centre and is twice the radius, the longest chord; a chord joins two points on the circle; a tangent touches it at one point."
      }
    ]
  },
  {
    "itemId": "d24",
    "order": 24,
    "cluster": "C6",
    "clusterName": "Congruent, similar and symmetric quadrilaterals",
    "question": "A copy of the same size counts as similar. Which ONE of these statements about two quadrilaterals is true?",
    "options": [
      {
        "text": "Any two similar quadrilaterals are congruent",
        "correct": false,
        "feedback": "Chose Any two similar quadrilaterals are congruent. Judged from a pair of identical copies, which are similar and congruent. A quadrilateral and its enlargement by scale factor \\(2\\) are similar but not congruent, so the statement fails.",
        "misconceptionId": "G8-PAIRS:d24-A"
      },
      {
        "text": "Any two congruent quadrilaterals are similar",
        "correct": true,
        "feedback": "Correct. Congruent quadrilaterals have all matching sides and angles equal, so the angles are equal and the sides are in the ratio \\(1 : 1\\), which is a scale factor of \\(1\\)."
      },
      {
        "text": "Any two quadrilaterals with equal corresponding sides are similar",
        "correct": false,
        "feedback": "Chose Any two quadrilaterals with equal corresponding sides are similar. Judged from two identical copies, which are similar. A rhombus with angle \\(70^{\\circ}\\) and a rhombus with angle \\(90^{\\circ}\\) and the same side lengths have equal sides but unequal angles, so they are not similar.",
        "misconceptionId": "G8-QUADNAME:d24-C"
      },
      {
        "text": "Any two quadrilaterals with equal angles are similar",
        "correct": false,
        "feedback": "Chose Any two quadrilaterals with equal angles are similar. Judged from two squares, which are similar. A rectangle \\(2\\) cm by \\(4\\) cm and a rectangle \\(2\\) cm by \\(6\\) cm have equal angles, but their sides are not in one ratio, so they are not similar.",
        "misconceptionId": "G8-SQUARE:d24-D"
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 7, \\(8\\) or \\(9\\) objective covers similar quadrilaterals.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-PAIRS:d24-A",
        "description": "Chose Any two similar quadrilaterals are congruent",
        "rootCause": "Adding in a Good Order Not Used (Method Choice) — Judged from a pair of identical copies, which are similar and congruent.",
        "remediation": "A quadrilateral and its enlargement by scale factor \\(2\\) are similar but not congruent, so the statement fails."
      },
      {
        "misconceptionId": "G8-QUADNAME:d24-C",
        "description": "Chose Any two quadrilaterals with equal corresponding sides are similar",
        "rootCause": "Quadrilateral Named From the Wrong Property (Parallel and Equal Sides) — Judged from two identical copies, which are similar.",
        "remediation": "A rhombus with angle \\(70^{\\circ}\\) and a rhombus with angle \\(90^{\\circ}\\) and the same side lengths have equal sides but unequal angles, so they are not similar."
      },
      {
        "misconceptionId": "G8-SQUARE:d24-D",
        "description": "Chose Any two quadrilaterals with equal angles are similar",
        "rootCause": "Square Number Confused — Judged from two squares, which are similar.",
        "remediation": "A rectangle \\(2\\) cm by \\(4\\) cm and a rectangle \\(2\\) cm by \\(6\\) cm have equal angles, but their sides are not in one ratio, so they are not similar."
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
    "question": "A pupil makes four claims, each starting from a property of a quadrilateral. Which claim is true for every quadrilateral with that property?",
    "options": [
      {
        "text": "A quadrilateral with four equal sides always has four right angles.",
        "correct": false,
        "feedback": "Chose A quadrilateral with four equal sides always has four right angles. Took equal sides as a sign of equal corners. A rhombus with a \\(70^{\\circ}\\) angle has four equal sides and no right angle, so the claim fails.",
        "misconceptionId": "G8-POLYNAME:r1-A"
      },
      {
        "text": "A quadrilateral with four right angles always has two pairs of parallel sides.",
        "correct": true,
        "feedback": "Correct. Four right angles make the figure a rectangle or a square, and both have two pairs of parallel sides, so the claim holds for every such quadrilateral. Each other claim has a counterexample from a different family."
      },
      {
        "text": "A quadrilateral with perpendicular diagonals is always a rhombus.",
        "correct": false,
        "feedback": "Chose A quadrilateral with perpendicular diagonals is always a rhombus. Took crossing at right angles as the mark of a rhombus alone. A kite with sides \\(5\\) cm and \\(8\\) cm also has perpendicular diagonals and is not a rhombus, so the claim fails.",
        "misconceptionId": "G8-QUADNAME:r1-C"
      },
      {
        "text": "A quadrilateral with equal diagonals is always a rectangle.",
        "correct": false,
        "feedback": "Chose A quadrilateral with equal diagonals is always a rectangle. Took equal diagonals as the mark of a rectangle alone. An isosceles trapezium also has equal diagonals and is not a rectangle, so the claim fails.",
        "misconceptionId": "G8-QUADNAME:r1-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the statement that is always true.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-POLYNAME:r1-A",
        "description": "Chose A quadrilateral with four equal sides always has four right angles.",
        "rootCause": "Polygon Named by the Wrong Number of Sides — Took equal sides as a sign of equal corners.",
        "remediation": "A rhombus with a \\(70^{\\circ}\\) angle has four equal sides and no right angle, so the claim fails."
      },
      {
        "misconceptionId": "G8-QUADNAME:r1-C",
        "description": "Chose A quadrilateral with perpendicular diagonals is always a rhombus.",
        "rootCause": "Quadrilateral Named From the Wrong Property (Parallel and Equal Sides) — Took crossing at right angles as the mark of a rhombus alone.",
        "remediation": "A kite with sides \\(5\\) cm and \\(8\\) cm also has perpendicular diagonals and is not a rhombus, so the claim fails."
      },
      {
        "misconceptionId": "G8-QUADNAME:r1-D",
        "description": "Chose A quadrilateral with equal diagonals is always a rectangle.",
        "rootCause": "Quadrilateral Named From the Wrong Property (Parallel and Equal Sides) — Took equal diagonals as the mark of a rectangle alone.",
        "remediation": "An isosceles trapezium also has equal diagonals and is not a rectangle, so the claim fails."
      }
    ]
  },
  {
    "itemId": "r2",
    "order": 2,
    "cluster": "C2",
    "clusterName": "Angles and sides",
    "question": "In the figure, PQ ∥ SR. Corner S is \\(\\angle RSP = 128^{\\circ}\\) and the opposite corner Q is \\(\\angle PQR = 80^{\\circ}\\). How big is the smallest angle of PQRS?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 309.043 229.04\" width=\"309.043\" height=\"229.04\" role=\"img\" aria-label=\"A quadrilateral PQRS; angles marked: 128° at S; 80° at Q; PQ and RS each marked with one arrow.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A quadrilateral PQRS; angles marked: 128° at S; 80° at Q; PQ and RS each marked with one arrow.</title>\n<polygon class=\"quad\" data-names=\"PQRS\" points=\"77.384,155.184 233.384,155.184 219.63,77.184 138.324,77.184\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<path class=\"par-mark\" d=\"M 148.77 151.051 L 155.384 155.184 L 148.77 159.318\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/>\n<path class=\"par-mark\" d=\"M 172.362 73.051 L 178.977 77.184 L 172.362 81.318\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/>\n<path class=\"angle-arc\" d=\"M 121.517 98.697 A 27.3 27.3 0 0 0 165.624 77.184\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2\"/>\n<text stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" class=\"angle-label\" x=\"158.813\" y=\"119.193\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">128°</text>\n<path class=\"angle-arc\" d=\"M 228.643 128.299 A 27.3 27.3 0 0 0 206.084 155.184\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2\"/>\n<text stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" class=\"angle-label\" x=\"196.831\" y=\"124.512\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">80°</text>\n<text class=\"vertex\" x=\"65.7\" y=\"160.883\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">P</text>\n<text class=\"vertex\" x=\"243.343\" y=\"163.54\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">Q</text>\n<text class=\"vertex\" x=\"227.986\" y=\"67.226\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">R</text>\n<text class=\"vertex\" x=\"132.625\" y=\"65.5\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">S</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(28^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(28^{\\circ}\\). Added the two marked angles and took away \\(180^{\\circ}\\), \\(128^{\\circ} + 80^{\\circ} − 180^{\\circ} = 28^{\\circ}\\), as if the four angles totalled \\(180^{\\circ}\\). The unknown angles are co-interior partners of the marked ones: \\(180^{\\circ} − 128^{\\circ} = 52^{\\circ}\\) and \\(180^{\\circ} − 80^{\\circ} = 100^{\\circ}\\).",
        "misconceptionId": "G8-COMPOUND:r2-A"
      },
      {
        "text": "\\(48^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(48^{\\circ}\\). Subtracted the two marked angles, \\(128^{\\circ} − 80^{\\circ} = 48^{\\circ}\\). The smallest angle is not their difference: each marked angle has a co-interior partner, \\(180^{\\circ} − 128^{\\circ} = 52^{\\circ}\\) and \\(180^{\\circ} − 80^{\\circ} = 100^{\\circ}\\).",
        "misconceptionId": "G8-PARALLELPAIR:r2-B"
      },
      {
        "text": "\\(152^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(152^{\\circ}\\). Subtracted both marked angles from \\(360^{\\circ}\\), \\(360^{\\circ} − 128^{\\circ} − 80^{\\circ} = 152^{\\circ}\\), which is the total of the two unknown angles, not the smallest. Each unknown angle is a co-interior partner: \\(180^{\\circ} − 128^{\\circ} = 52^{\\circ}\\) and \\(180^{\\circ} − 80^{\\circ} = 100^{\\circ}\\).",
        "misconceptionId": "G8-PARALLELPAIR:r2-C"
      },
      {
        "text": "\\(52^{\\circ}\\)",
        "correct": true,
        "feedback": "Correct. PQ ∥ SR, so co-interior angles add to \\(180^{\\circ}\\): \\(\\angle SPQ = 180^{\\circ} − 128^{\\circ} = 52^{\\circ}\\) and \\(\\angle QRS = 180^{\\circ} − 80^{\\circ} = 100^{\\circ}\\). The four angles are \\(52^{\\circ}\\), \\(80^{\\circ}\\), \\(100^{\\circ}\\) and \\(128^{\\circ}\\), so the smallest is \\(52^{\\circ}\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the angles of a trapezium.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-COMPOUND:r2-A",
        "description": "Chose \\(28^{\\circ}\\)",
        "rootCause": "Compound Shape Part Added or Taken Away Wrongly (Area) — Added the two marked angles and took away \\(180^{\\circ}\\), \\(128^{\\circ} + 80^{\\circ} − 180^{\\circ} = 28^{\\circ}\\), as if the four angles totalled \\(180^{\\circ}\\).",
        "remediation": "The unknown angles are co-interior partners of the marked ones: \\(180^{\\circ} − 128^{\\circ} = 52^{\\circ}\\) and \\(180^{\\circ} − 80^{\\circ} = 100^{\\circ}\\)."
      },
      {
        "misconceptionId": "G8-PARALLELPAIR:r2-B",
        "description": "Chose \\(48^{\\circ}\\)",
        "rootCause": "Angle Pair Misnamed on Parallel Lines (Equal or Adding to 180) — Subtracted the two marked angles, \\(128^{\\circ} − 80^{\\circ} = 48^{\\circ}\\).",
        "remediation": "The smallest angle is not their difference: each marked angle has a co-interior partner, \\(180^{\\circ} − 128^{\\circ} = 52^{\\circ}\\) and \\(180^{\\circ} − 80^{\\circ} = 100^{\\circ}\\)."
      },
      {
        "misconceptionId": "G8-PARALLELPAIR:r2-C",
        "description": "Chose \\(152^{\\circ}\\)",
        "rootCause": "Angle Pair Misnamed on Parallel Lines (Equal or Adding to 180) — Subtracted both marked angles from \\(360^{\\circ}\\), \\(360^{\\circ} − 128^{\\circ} − 80^{\\circ} = 152^{\\circ}\\), which is the total of the two unknown angles, not the smallest.",
        "remediation": "Each unknown angle is a co-interior partner: \\(180^{\\circ} − 128^{\\circ} = 52^{\\circ}\\) and \\(180^{\\circ} − 80^{\\circ} = 100^{\\circ}\\)."
      }
    ]
  },
  {
    "itemId": "r3",
    "order": 3,
    "cluster": "C3",
    "clusterName": "Diagonals",
    "question": "In the figure, the diagonals of PQRS are equal and bisect each other, with \\(PQ = 8\\) cm and \\(QR = 6\\) cm. What is the most specific name for PQRS?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 337.172 276.992\" width=\"337.172\" height=\"276.992\" role=\"img\" aria-label=\"A quadrilateral PQRS; sides labelled: PQ is 8 cm; QR is 6 cm; dashed diagonals PR and QS; each half of PR and QS marked with one tick.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A quadrilateral PQRS; sides labelled: PQ is 8 cm; QR is 6 cm; dashed diagonals PR and QS; each half of PR and QS marked with one tick.</title>\n<polygon class=\"quad\" data-names=\"PQRS\" points=\"74.892,191.692 230.892,191.692 230.892,74.692 74.892,74.692\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<line class=\"diagonal\" x1=\"74.892\" y1=\"191.692\" x2=\"230.892\" y2=\"74.692\" stroke=\"#bb7125\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<line class=\"diagonal\" x1=\"230.892\" y1=\"191.692\" x2=\"74.892\" y2=\"74.692\" stroke=\"#bb7125\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<line class=\"diag-tick\" x1=\"111.396\" y1=\"159.114\" x2=\"116.388\" y2=\"165.77\" stroke=\"#4b3317\" stroke-width=\"2\"/>\n<line class=\"diag-tick\" x1=\"189.396\" y1=\"100.614\" x2=\"194.388\" y2=\"107.27\" stroke=\"#4b3317\" stroke-width=\"2\"/>\n<line class=\"diag-tick\" x1=\"189.396\" y1=\"165.77\" x2=\"194.388\" y2=\"159.114\" stroke=\"#4b3317\" stroke-width=\"2\"/>\n<line class=\"diag-tick\" x1=\"111.396\" y1=\"107.27\" x2=\"116.388\" y2=\"100.614\" stroke=\"#4b3317\" stroke-width=\"2\"/>\n<text class=\"side-label\" x=\"152.892\" y=\"211.492\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">8 cm</text>\n<text class=\"side-label\" x=\"261.182\" y=\"133.192\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">6 cm</text>\n<text class=\"vertex\" x=\"65.7\" y=\"200.885\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">P</text>\n<text class=\"vertex\" x=\"240.085\" y=\"200.885\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">Q</text>\n<text class=\"vertex\" x=\"240.085\" y=\"65.5\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">R</text>\n<text class=\"vertex\" x=\"65.7\" y=\"65.5\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">S</text>\n</svg></div>",
    "options": [
      {
        "text": "rhombus PQRS",
        "correct": false,
        "feedback": "Chose rhombus PQRS. Matched the bisecting diagonals to a rhombus and overlooked that a rhombus has four equal sides, while \\(PQ = 8\\) cm and \\(QR = 6\\) cm differ. The diagonals here are equal as well, so PQRS is a rectangle.",
        "misconceptionId": "G8-QUADNAME:r3-A"
      },
      {
        "text": "square PQRS",
        "correct": false,
        "feedback": "Chose square PQRS. Took equal bisecting diagonals as a square and did not use the two different sides, \\(8\\) cm and \\(6\\) cm. A square has four equal sides, so PQRS is a rectangle.",
        "misconceptionId": "G8-PERIMEXPR:r3-B"
      },
      {
        "text": "rectangle PQRS",
        "correct": true,
        "feedback": "Correct. Diagonals that are equal and bisect each other belong to a rectangle or a square, and \\(PQ = 8\\) cm is not equal to \\(QR = 6\\) cm, so a square is ruled out and PQRS is a rectangle."
      },
      {
        "text": "isosceles trapezium PQRS",
        "correct": false,
        "feedback": "Chose isosceles trapezium PQRS. Read the equal diagonals as the mark of an isosceles trapezium and overlooked that its diagonals do not bisect each other. These diagonals do bisect each other, so PQRS is a rectangle.",
        "misconceptionId": "G8-QUADNAME:r3-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for naming a figure from its diagonal marks.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-QUADNAME:r3-A",
        "description": "Chose rhombus PQRS",
        "rootCause": "Quadrilateral Named From the Wrong Property (Parallel and Equal Sides) — Matched the bisecting diagonals to a rhombus and overlooked that a rhombus has four equal sides, while \\(PQ = 8\\) cm and \\(QR = 6\\) cm differ.",
        "remediation": "The diagonals here are equal as well, so PQRS is a rectangle."
      },
      {
        "misconceptionId": "G8-PERIMEXPR:r3-B",
        "description": "Chose square PQRS",
        "rootCause": "Perimeter Built From the Wrong Number of Sides — Took equal bisecting diagonals as a square and did not use the two different sides, \\(8\\) cm and \\(6\\) cm.",
        "remediation": "A square has four equal sides, so PQRS is a rectangle."
      },
      {
        "misconceptionId": "G8-QUADNAME:r3-D",
        "description": "Chose isosceles trapezium PQRS",
        "rootCause": "Quadrilateral Named From the Wrong Property (Parallel and Equal Sides) — Read the equal diagonals as the mark of an isosceles trapezium and overlooked that its diagonals do not bisect each other.",
        "remediation": "These diagonals do bisect each other, so PQRS is a rectangle."
      }
    ]
  },
  {
    "itemId": "r4",
    "order": 4,
    "cluster": "C4",
    "clusterName": "How many measurements fix a quadrilateral",
    "question": "A teacher writes five measurements on each of four cards for a quadrilateral frame ABCD. A pupil must rebuild the frame from one card alone. Which card can NOT give exactly one frame?",
    "options": [
      {
        "text": "\\(AB = 14\\) cm, \\(BC = 9\\) cm, \\(CD = 12\\) cm, \\(DA = 7\\) cm and \\(AC = 22\\) cm",
        "correct": true,
        "feedback": "Correct. Triangle ABC has sides \\(14\\), \\(9\\) and \\(22\\), and \\(14 + 9 = 23\\) is more than \\(22\\), so it exists. Triangle ACD has sides \\(12\\), \\(7\\) and \\(22\\), and \\(12 + 7 = 19\\) is less than \\(22\\), so it cannot be built and no frame fits this card."
      },
      {
        "text": "\\(AB = 11\\) cm, \\(BC = 9\\) cm, \\(CD = 10\\) cm, \\(\\angle ABC = 85^{\\circ}\\) and \\(\\angle BCD = 100^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(AB = 11\\) cm, \\(BC = 9\\) cm, \\(CD = 10\\) cm, \\(\\angle ABC = 85^{\\circ}\\) and \\(\\angle BCD = 100^{\\circ}\\). Added the two angles, \\(85^{\\circ} + 100^{\\circ} = 185^{\\circ}\\), and took a total above \\(180^{\\circ}\\) as impossible. Here the angles lie between the sides in turn, so A and D are placed and one frame comes out.",
        "misconceptionId": "G8-ROTATE:r4-B"
      },
      {
        "text": "\\(AB = 9\\) cm, \\(BC = 7\\) cm, \\(CD = 8\\) cm, \\(DA = 6\\) cm and \\(\\angle ABC = 70^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(AB = 9\\) cm, \\(BC = 7\\) cm, \\(CD = 8\\) cm, \\(DA = 6\\) cm and \\(\\angle ABC = 70^{\\circ}\\). Held to the four-rod swing idea, so thought an angle cannot stop it. The angle at B fixes AC, and then D is placed by CD and DA, so one frame comes out.",
        "misconceptionId": "G8-OTHER:r4-C"
      },
      {
        "text": "\\(AB = 13\\) cm, \\(BC = 12\\) cm, \\(CD = 11\\) cm, \\(AC = 20\\) cm and \\(BD = 16\\) cm",
        "correct": false,
        "feedback": "Chose \\(AB = 13\\) cm, \\(BC = 12\\) cm, \\(CD = 11\\) cm, \\(AC = 20\\) cm and \\(BD = 16\\) cm. Judged the diagonals \\(20\\) cm and \\(16\\) cm too long because each is longer than every side. Triangle ABC has sides \\(13\\), \\(12\\) and \\(20\\) and triangle BCD has sides \\(12\\), \\(11\\) and \\(16\\), and both exist, so one frame comes out.",
        "misconceptionId": "G8-UNITS:r4-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the set of five that does not fix a quadrilateral.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-ROTATE:r4-B",
        "description": "Chose \\(AB = 11\\) cm, \\(BC = 9\\) cm, \\(CD = 10\\) cm, \\(\\angle ABC = 85^{\\circ}\\) and \\(\\angle BCD = 100^{\\circ}\\)",
        "rootCause": "Rotation Turned the Wrong Way or About the Wrong Centre — Added the two angles, \\(85^{\\circ} + 100^{\\circ} = 185^{\\circ}\\), and took a total above \\(180^{\\circ}\\) as impossible.",
        "remediation": "Here the angles lie between the sides in turn, so A and D are placed and one frame comes out."
      },
      {
        "misconceptionId": "G8-OTHER:r4-C",
        "description": "Chose \\(AB = 9\\) cm, \\(BC = 7\\) cm, \\(CD = 8\\) cm, \\(DA = 6\\) cm and \\(\\angle ABC = 70^{\\circ}\\)",
        "rootCause": "Not Yet Grouped (Grade 8) — Held to the four-rod swing idea, so thought an angle cannot stop it.",
        "remediation": "The angle at B fixes AC, and then D is placed by CD and DA, so one frame comes out."
      },
      {
        "misconceptionId": "G8-UNITS:r4-D",
        "description": "Chose \\(AB = 13\\) cm, \\(BC = 12\\) cm, \\(CD = 11\\) cm, \\(AC = 20\\) cm and \\(BD = 16\\) cm",
        "rootCause": "Unit Conversion Error — Judged the diagonals \\(20\\) cm and \\(16\\) cm too long because each is longer than every side.",
        "remediation": "Triangle ABC has sides \\(13\\), \\(12\\) and \\(20\\) and triangle BCD has sides \\(12\\), \\(11\\) and \\(16\\), and both exist, so one frame comes out."
      }
    ]
  },
  {
    "itemId": "r5",
    "order": 5,
    "cluster": "C5",
    "clusterName": "Constructions, described",
    "question": "Quadrilateral JKLM has \\(JK = 6\\) cm, \\(KL = 8\\) cm, \\(LM = 5\\) cm, \\(MJ = 7\\) cm and diagonal \\(JL = 9\\) cm, with no corner pointing inwards. Steps \\(1\\) to \\(3\\) are done. Which pair of arcs in Steps \\(4\\) and \\(5\\) fixes M? Step 1: Draw \\(JL = 9\\) cm. Step 2: With centre J radius \\(6\\) cm and centre L radius \\(8\\) cm draw arcs above JL meeting at K. Step 3: Join JK and KL.",
    "options": [
      {
        "text": "centre J radius \\(5\\) cm and centre L radius \\(7\\) cm, below JL",
        "correct": false,
        "feedback": "Chose centre J radius \\(5\\) cm and centre L radius \\(7\\) cm, below JL. Swapped the two radii, so the arcs meet at a point \\(5\\) cm from J and \\(7\\) cm from L, which is not M. \\(MJ = 7\\) cm needs radius \\(7\\) cm at J.",
        "misconceptionId": "G8-CIRCLE:r5-A"
      },
      {
        "text": "centre J radius \\(7\\) cm and centre L radius \\(5\\) cm, below JL",
        "correct": true,
        "feedback": "Correct. M is joined to J and to L, so one arc has centre J and radius \\(MJ = 7\\) cm and the other has centre L and radius \\(LM = 5\\) cm, and with no inward corner M is below JL, away from K."
      },
      {
        "text": "centre J radius \\(7\\) cm and centre L radius \\(5\\) cm, above JL",
        "correct": false,
        "feedback": "Chose centre J radius \\(7\\) cm and centre L radius \\(5\\) cm, above JL. Took the other meeting point of the correct arcs, on the same side of JL as K, but a quadrilateral with no inward corner needs M on the opposite side of JL from K.",
        "misconceptionId": "G8-POLYNAME:r5-C"
      },
      {
        "text": "centre J radius \\(9\\) cm and centre L radius \\(5\\) cm, below JL",
        "correct": false,
        "feedback": "Chose centre J radius \\(9\\) cm and centre L radius \\(5\\) cm, below JL. Used the diagonal \\(JL = 9\\) cm as a radius, but JL is already drawn and the side \\(MJ = 7\\) cm is the length that joins M to J.",
        "misconceptionId": "G8-CIRCLE:r5-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the arcs that fix the next vertex.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-CIRCLE:r5-A",
        "description": "Chose centre J radius \\(5\\) cm and centre L radius \\(7\\) cm, below JL",
        "rootCause": "Circle Parts Confused (Radius, Diameter, Chord) — Swapped the two radii, so the arcs meet at a point \\(5\\) cm from J and \\(7\\) cm from L, which is not M.",
        "remediation": "\\(MJ = 7\\) cm needs radius \\(7\\) cm at J."
      },
      {
        "misconceptionId": "G8-POLYNAME:r5-C",
        "description": "Chose centre J radius \\(7\\) cm and centre L radius \\(5\\) cm, above JL",
        "rootCause": "Polygon Named by the Wrong Number of Sides — Took the other meeting point of the correct arcs, on the same side of JL as K, but a quadrilateral with no inward corner needs M on the opposite side of JL from K.",
        "remediation": "Tri 3, quad 4, penta 5, hexa 6, hepta 7, octa 8, nona 9, deca 10. A polygon is closed and every side is straight; regular means equal sides AND equal angles."
      },
      {
        "misconceptionId": "G8-CIRCLE:r5-D",
        "description": "Chose centre J radius \\(9\\) cm and centre L radius \\(5\\) cm, below JL",
        "rootCause": "Circle Parts Confused (Radius, Diameter, Chord) — Used the diagonal \\(JL = 9\\) cm as a radius, but JL is already drawn and the side \\(MJ = 7\\) cm is the length that joins M to J.",
        "remediation": "A radius runs from the centre to the circle; a diameter goes right across through the centre and is twice the radius, the longest chord; a chord joins two points on the circle; a tangent touches it at one point."
      }
    ]
  },
  {
    "itemId": "r6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Congruent, similar and symmetric quadrilaterals",
    "question": "A signboard PQRS is an enlargement of a model ABCD from centre O with scale factor \\(4\\). On the signboard, \\(PQ = 24\\) cm and \\(QR = 36\\) cm. What are the lengths of AB and BC on the model?",
    "options": [
      {
        "text": "\\(6\\) cm and \\(9\\) cm",
        "correct": true,
        "feedback": "Correct. The signboard is the model multiplied by \\(4\\), so \\(AB = 24 ÷ 4 = 6\\) cm and \\(BC = 36 ÷ 4 = 9\\) cm."
      },
      {
        "text": "\\(96\\) cm and \\(144\\) cm",
        "correct": false,
        "feedback": "Chose \\(96\\) cm and \\(144\\) cm. Went the wrong way and made the model even bigger than the signboard: \\(24 × 4 = 96\\) and \\(36 × 4 = 144\\), but the model is the smaller figure, so \\(24 ÷ 4 = 6\\) and \\(36 ÷ 4 = 9\\).",
        "misconceptionId": "G8-COMPARE:r6-B"
      },
      {
        "text": "\\(20\\) cm and \\(32\\) cm",
        "correct": false,
        "feedback": "Chose \\(20\\) cm and \\(32\\) cm. Took the factor away from both signboard lengths: \\(24 − 4 = 20\\) and \\(36 − 4 = 32\\), but undoing a multiplication needs a division, so \\(24 ÷ 4 = 6\\) and \\(36 ÷ 4 = 9\\).",
        "misconceptionId": "G8-FACTORS:r6-C"
      },
      {
        "text": "\\(6\\) cm and \\(36\\) cm",
        "correct": false,
        "feedback": "Chose \\(6\\) cm and \\(36\\) cm. Stopped after the first side and read QR off unchanged: \\(24 ÷ 4 = 6\\), but BC is also \\(4\\) times smaller than QR, so \\(BC = 36 ÷ 4 = 9\\) cm.",
        "misconceptionId": "G8-COMPARE:r6-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the image lengths after an enlargement.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-COMPARE:r6-B",
        "description": "Chose \\(96\\) cm and \\(144\\) cm",
        "rootCause": "Values Not Actually Compared — Went the wrong way and made the model even bigger than the signboard: \\(24 × 4 = 96\\) and \\(36 × 4 = 144\\), but the model is the smaller figure, so \\(24 ÷ 4 = 6\\) and \\(36 ÷ 4 = 9\\).",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
      },
      {
        "misconceptionId": "G8-FACTORS:r6-C",
        "description": "Chose \\(20\\) cm and \\(32\\) cm",
        "rootCause": "Factor Left Off the List (or a Non-factor Added) — Took the factor away from both signboard lengths: \\(24 − 4 = 20\\) and \\(36 − 4 = 32\\), but undoing a multiplication needs a division, so \\(24 ÷ 4 = 6\\) and \\(36 ÷ 4 = 9\\).",
        "remediation": "List factors in pairs (1 × 20, 2 × 10, 4 × 5); a factor divides exactly, with nothing left over."
      },
      {
        "misconceptionId": "G8-COMPARE:r6-D",
        "description": "Chose \\(6\\) cm and \\(36\\) cm",
        "rootCause": "Values Not Actually Compared — Stopped after the first side and read QR off unchanged: \\(24 ÷ 4 = 6\\), but BC is also \\(4\\) times smaller than QR, so \\(BC = 36 ÷ 4 = 9\\) cm.",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
      }
    ]
  },
  {
    "itemId": "r7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Family and hierarchy",
    "question": "A pupil lists four claims, each starting from a property of a quadrilateral. Which ONE claim is NOT always true?",
    "options": [
      {
        "text": "A quadrilateral with four equal sides has perpendicular diagonals.",
        "correct": false,
        "feedback": "Chose A quadrilateral with four equal sides has perpendicular diagonals. Doubted it because the diagonals of a square are also equal. Four equal sides make a rhombus or a square, and the diagonals of both cross at right angles, so the claim always holds.",
        "misconceptionId": "G8-SQUARE:r7-A"
      },
      {
        "text": "A quadrilateral with two pairs of parallel sides has equal opposite sides.",
        "correct": false,
        "feedback": "Chose A quadrilateral with two pairs of parallel sides has equal opposite sides. Thought only a rectangle has equal opposite sides. Every parallelogram has them, including a leaning one with sides \\(8\\) cm and \\(5\\) cm, so the claim always holds.",
        "misconceptionId": "G8-QUADNAME:r7-B"
      },
      {
        "text": "A quadrilateral with four right angles has equal diagonals.",
        "correct": false,
        "feedback": "Chose A quadrilateral with four right angles has equal diagonals. Remembered only that a rhombus has unequal diagonals. Four right angles make a rectangle or a square, and both have equal diagonals, so the claim always holds.",
        "misconceptionId": "G8-QUADNAME:r7-C"
      },
      {
        "text": "A quadrilateral with two pairs of equal sides (opposite or adjacent) has two pairs of equal angles.",
        "correct": true,
        "feedback": "Correct. A kite with sides \\(5\\) cm and \\(8\\) cm has two pairs of equal sides, the equal sides being adjacent, but only one pair of equal angles, so the claim fails for the kite."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the statement that is not always true.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-SQUARE:r7-A",
        "description": "Chose A quadrilateral with four equal sides has perpendicular diagonals.",
        "rootCause": "Square Number Confused — Doubted it because the diagonals of a square are also equal.",
        "remediation": "Four equal sides make a rhombus or a square, and the diagonals of both cross at right angles, so the claim always holds."
      },
      {
        "misconceptionId": "G8-QUADNAME:r7-B",
        "description": "Chose A quadrilateral with two pairs of parallel sides has equal opposite sides.",
        "rootCause": "Quadrilateral Named From the Wrong Property (Parallel and Equal Sides) — Thought only a rectangle has equal opposite sides.",
        "remediation": "Every parallelogram has them, including a leaning one with sides \\(8\\) cm and \\(5\\) cm, so the claim always holds."
      },
      {
        "misconceptionId": "G8-QUADNAME:r7-C",
        "description": "Chose A quadrilateral with four right angles has equal diagonals.",
        "rootCause": "Quadrilateral Named From the Wrong Property (Parallel and Equal Sides) — Remembered only that a rhombus has unequal diagonals.",
        "remediation": "Four right angles make a rectangle or a square, and both have equal diagonals, so the claim always holds."
      }
    ]
  },
  {
    "itemId": "r8",
    "order": 8,
    "cluster": "C2",
    "clusterName": "Angles and sides",
    "question": "A window has four angles ∠DAB, ∠ABC, ∠BCD and ∠CDA in the ratio \\(4 : 7 : 10 : 15\\). What is ∠BCD?",
    "options": [
      {
        "text": "\\(10^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(10^{\\circ}\\). Gave one part as the angle, \\(360^{\\circ} ÷ 36 = 10^{\\circ}\\). ∠BCD has \\(10\\) parts, so \\(\\angle BCD = 10 × 10^{\\circ} = 100^{\\circ}\\).",
        "misconceptionId": "G8-BISECT:r8-A"
      },
      {
        "text": "\\(36^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(36^{\\circ}\\). Divided \\(360^{\\circ}\\) by \\(10\\), \\(360^{\\circ} ÷ 10 = 36^{\\circ}\\), using ∠BCD's own term instead of the ratio total \\(36\\). One part is \\(360^{\\circ} ÷ 36 = 10^{\\circ}\\), so \\(\\angle BCD = 10 × 10^{\\circ} = 100^{\\circ}\\).",
        "misconceptionId": "G8-WRONGOP:r8-B"
      },
      {
        "text": "\\(100^{\\circ}\\)",
        "correct": true,
        "feedback": "Correct. The ratio has \\(4 + 7 + 10 + 15 = 36\\) parts, one part is \\(360^{\\circ} ÷ 36 = 10^{\\circ}\\), and ∠BCD has \\(10\\) parts: \\(10\\) × \\(10^{\\circ} = 100^{\\circ}\\)."
      },
      {
        "text": "\\(150^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(150^{\\circ}\\). Read the last term of the ratio, \\(15\\) × \\(10^{\\circ} = 150^{\\circ}\\), which belongs to ∠CDA, not ∠BCD. ∠BCD is the third angle, \\(10\\) parts, so \\(10\\) × \\(10^{\\circ} = 100^{\\circ}\\).",
        "misconceptionId": "G8-VOLLAYER:r8-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for angles in a ratio.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-BISECT:r8-A",
        "description": "Chose \\(10^{\\circ}\\)",
        "rootCause": "Bisected Angle Halved or Doubled Wrongly (Angle Bisector) — Gave one part as the angle, \\(360^{\\circ} ÷ 36 = 10^{\\circ}\\). ∠BCD has \\(10\\) parts, so \\(\\angle BCD = 10 × 10^{\\circ} = 100^{\\circ}\\).",
        "remediation": "A bisector splits an angle into two equal halves: half = whole ÷ 2, and whole = half × 2. Check which one the question gives and which it asks for."
      },
      {
        "misconceptionId": "G8-WRONGOP:r8-B",
        "description": "Chose \\(36^{\\circ}\\)",
        "rootCause": "Wrong Operation Substituted — Divided \\(360^{\\circ}\\) by \\(10\\), \\(360^{\\circ} ÷ 10 = 36^{\\circ}\\), using ∠BCD's own term instead of the ratio total \\(36\\).",
        "remediation": "One part is \\(360^{\\circ} ÷ 36 = 10^{\\circ}\\), so \\(\\angle BCD = 10 × 10^{\\circ} = 100^{\\circ}\\)."
      },
      {
        "misconceptionId": "G8-VOLLAYER:r8-D",
        "description": "Chose \\(150^{\\circ}\\)",
        "rootCause": "Volume Found From Too Few Dimensions (Layers) — Read the last term of the ratio, \\(15\\) × \\(10^{\\circ} = 150^{\\circ}\\), which belongs to ∠CDA, not ∠BCD. ∠BCD is the third angle, \\(10\\) parts, so \\(10\\) × \\(10^{\\circ} = 100^{\\circ}\\).",
        "remediation": "Volume = the base area × the height: one layer of cubes, then as many layers as the height."
      }
    ]
  },
  {
    "itemId": "r9",
    "order": 9,
    "cluster": "C3",
    "clusterName": "Diagonals",
    "question": "A tile maker tests four claims about the diagonals of tiles. A claim is not always true if some tile of that kind makes it false. Which ONE claim is NOT always true?",
    "options": [
      {
        "text": "Every parallelogram has diagonals that bisect each other.",
        "correct": false,
        "feedback": "Chose Every parallelogram has diagonals that bisect each other. Took bisecting diagonals as a fact about rectangles and rhombuses only. The diagonals bisect each other in every parallelogram, so the claim is always true.",
        "misconceptionId": "G8-QUADNAME:r9-A"
      },
      {
        "text": "Every square has diagonals that bisect its angles.",
        "correct": false,
        "feedback": "Chose Every square has diagonals that bisect its angles. Took angle-bisecting diagonals as a rhombus-only fact, forgetting that a square is a rhombus. Each diagonal of a square cuts its corner angles into two \\(45^{\\circ}\\) angles, so the claim is always true.",
        "misconceptionId": "G8-QUADNAME:r9-B"
      },
      {
        "text": "Every isosceles trapezium has equal diagonals.",
        "correct": false,
        "feedback": "Chose Every isosceles trapezium has equal diagonals. Took equal diagonals as a rectangle-only fact. An isosceles trapezium has equal legs and equal diagonals, so the claim is always true.",
        "misconceptionId": "G8-QUADNAME:r9-C"
      },
      {
        "text": "Every kite has diagonals that bisect each other.",
        "correct": true,
        "feedback": "Correct. A rhombus is a kite and its diagonals bisect each other, which makes the claim look true, but a kite that is not a rhombus has one diagonal that is not cut in half."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding which diagonal statement is not always true.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-QUADNAME:r9-A",
        "description": "Chose Every parallelogram has diagonals that bisect each other.",
        "rootCause": "Quadrilateral Named From the Wrong Property (Parallel and Equal Sides) — Took bisecting diagonals as a fact about rectangles and rhombuses only.",
        "remediation": "The diagonals bisect each other in every parallelogram, so the claim is always true."
      },
      {
        "misconceptionId": "G8-QUADNAME:r9-B",
        "description": "Chose Every square has diagonals that bisect its angles.",
        "rootCause": "Quadrilateral Named From the Wrong Property (Parallel and Equal Sides) — Took angle-bisecting diagonals as a rhombus-only fact, forgetting that a square is a rhombus.",
        "remediation": "Each diagonal of a square cuts its corner angles into two \\(45^{\\circ}\\) angles, so the claim is always true."
      },
      {
        "misconceptionId": "G8-QUADNAME:r9-C",
        "description": "Chose Every isosceles trapezium has equal diagonals.",
        "rootCause": "Quadrilateral Named From the Wrong Property (Parallel and Equal Sides) — Took equal diagonals as a rectangle-only fact.",
        "remediation": "An isosceles trapezium has equal legs and equal diagonals, so the claim is always true."
      }
    ]
  },
  {
    "itemId": "r10",
    "order": 10,
    "cluster": "C4",
    "clusterName": "How many measurements fix a quadrilateral",
    "question": "A student argues that \\(AB = 10\\) cm, \\(\\angle DAB = 85^{\\circ}\\), \\(\\angle ABC = 90^{\\circ}\\), \\(\\angle BCD = 105^{\\circ}\\) and \\(\\angle CDA = 80^{\\circ}\\) fix one quadrilateral ABCD. Which line contains the first mistake? Line \\(1\\): The four angles add to \\(85^{\\circ} + 90^{\\circ} + 105^{\\circ} + 80^{\\circ} = 360^{\\circ}\\) Line \\(2\\): Four angles fix the shape of ABCD Line \\(3\\): \\(AB = 10\\) cm then fixes the size Line \\(4\\): So the five measurements fix one quadrilateral",
    "options": [
      {
        "text": "Line \\(1\\) (The four angles add to \\(85^{\\circ} + 90^{\\circ} + 105^{\\circ} + 80^{\\circ} = 360^{\\circ}\\))",
        "correct": false,
        "feedback": "Chose Line \\(1\\) (The four angles add to \\(85^{\\circ} + 90^{\\circ} + 105^{\\circ} + 80^{\\circ} = 360^{\\circ}\\)). Rechecked the addition: \\(85^{\\circ} + 90^{\\circ} = 175^{\\circ}\\), \\(175^{\\circ} + 105^{\\circ} = 280^{\\circ}\\) and \\(280^{\\circ} + 80^{\\circ} = 360^{\\circ}\\), so Line \\(1\\) is true.",
        "misconceptionId": "G8-ANGLESUM:r10-A"
      },
      {
        "text": "Line \\(3\\) (\\(AB = 10\\) cm then fixes the size)",
        "correct": false,
        "feedback": "Chose Line \\(3\\) (\\(AB = 10\\) cm then fixes the size). Doubted that one side gives the size, but once the shape is fixed a single length does fix the size, so Line \\(3\\) follows from Line \\(2\\) as written. The slip is earlier.",
        "misconceptionId": "G8-AREAUNIT:r10-B"
      },
      {
        "text": "Line \\(2\\) (Four angles fix the shape of ABCD)",
        "correct": true,
        "feedback": "Correct. Line \\(2\\) is the first mistake: the four angles add to \\(360^{\\circ}\\), so they give only three independent facts, and different shapes share the same four angles. Line \\(1\\) is true, Line \\(3\\) would hold if the shape were fixed, and Line \\(4\\) follows from Line \\(2\\) as written."
      },
      {
        "text": "Line \\(4\\) (So the five measurements fix one quadrilateral)",
        "correct": false,
        "feedback": "Chose Line \\(4\\) (So the five measurements fix one quadrilateral). Blamed the conclusion, which is false, but it comes from Lines \\(2\\) and \\(3\\) as written. The first mistake is earlier, in Line \\(2\\).",
        "misconceptionId": "G8-STEP:r10-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the first mistake in a uniqueness argument.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-ANGLESUM:r10-A",
        "description": "Chose Line \\(1\\) (The four angles add to \\(85^{\\circ} + 90^{\\circ} + 105^{\\circ} + 80^{\\circ} = 360^{\\circ}\\))",
        "rootCause": "Angle Total Used Wrongly (Line, Point, Triangle, Quadrilateral) — Rechecked the addition: \\(85^{\\circ} + 90^{\\circ} = 175^{\\circ}\\), \\(175^{\\circ} + 105^{\\circ} = 280^{\\circ}\\) and \\(280^{\\circ} + 80^{\\circ} = 360^{\\circ}\\), so Line \\(1\\) is true.",
        "remediation": "Angles on a straight line add to 180°, round a point to 360°, in a triangle to 180° and in a quadrilateral to 360°. Take every given angle off the right total."
      },
      {
        "misconceptionId": "G8-AREAUNIT:r10-B",
        "description": "Chose Line \\(3\\) (\\(AB = 10\\) cm then fixes the size)",
        "rootCause": "Area Unit Converted With a Length Conversion (cm², m², ha) — Doubted that one side gives the size, but once the shape is fixed a single length does fix the size, so Line \\(3\\) follows from Line \\(2\\) as written.",
        "remediation": "The slip is earlier."
      },
      {
        "misconceptionId": "G8-STEP:r10-D",
        "description": "Chose Line \\(4\\) (So the five measurements fix one quadrilateral)",
        "rootCause": "Error Location Misidentified — Blamed the conclusion, which is false, but it comes from Lines \\(2\\) and \\(3\\) as written.",
        "remediation": "The first mistake is earlier, in Line \\(2\\)."
      }
    ]
  },
  {
    "itemId": "r11",
    "order": 11,
    "cluster": "C5",
    "clusterName": "Constructions, described",
    "question": "A learner builds rhombus PQRS with side \\(6\\) cm and diagonal \\(PR = 9\\) cm. Which line contains the first mistake? Line \\(1\\): \\(PR = 9\\) cm is drawn. Line \\(2\\): Arcs of radius \\(9\\) cm from P and from R meet above PR at Q. Line \\(3\\): Arcs of radius \\(9\\) cm from P and from R meet below PR at S. Line \\(4\\): PQ, QR, RS and SP are joined, giving four equal sides.",
    "options": [
      {
        "text": "Line \\(3\\) (Arcs of radius \\(9\\) cm from P and from R meet below PR at S)",
        "correct": false,
        "feedback": "Chose Line \\(3\\) (Arcs of radius \\(9\\) cm from P and from R meet below PR at S). Placed the fault one step late, because Line \\(3\\) repeats the radius that Line \\(2\\) used. The radius was already wrong in Line \\(2\\), so Line \\(3\\) is only consistent with it.",
        "misconceptionId": "G8-CIRCLE:r11-A"
      },
      {
        "text": "Line \\(2\\) (Arcs of radius \\(9\\) cm from P and from R meet above PR at Q)",
        "correct": true,
        "feedback": "Correct. The arcs that fix Q must be as long as a side, \\(6\\) cm, and \\(9\\) cm is the diagonal, so Line \\(2\\) uses the wrong radius. Lines \\(3\\) and \\(4\\) only follow from it."
      },
      {
        "text": "Line \\(4\\) (PQ, QR, RS and SP are joined, giving four equal sides)",
        "correct": false,
        "feedback": "Chose Line \\(4\\) (PQ, QR, RS and SP are joined, giving four equal sides). Doubted the joined sides, but the radius of Line \\(2\\) and Line \\(3\\) makes all four sides equal, so Line \\(4\\) is true for that working. The error came earlier.",
        "misconceptionId": "G8-CIRCLE:r11-C"
      },
      {
        "text": "Line \\(1\\) (\\(PR = 9\\) cm is drawn)",
        "correct": false,
        "feedback": "Chose Line \\(1\\) (\\(PR = 9\\) cm is drawn). Thought a rhombus must start from a side and not a diagonal, but a diagonal of \\(9\\) cm is given and drawing it first is a fine start.",
        "misconceptionId": "G8-QUADNAME:r11-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for choosing the radius of the arc that fixes a vertex.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-CIRCLE:r11-A",
        "description": "Chose Line \\(3\\) (Arcs of radius \\(9\\) cm from P and from R meet below PR at S)",
        "rootCause": "Circle Parts Confused (Radius, Diameter, Chord) — Placed the fault one step late, because Line \\(3\\) repeats the radius that Line \\(2\\) used.",
        "remediation": "The radius was already wrong in Line \\(2\\), so Line \\(3\\) is only consistent with it."
      },
      {
        "misconceptionId": "G8-CIRCLE:r11-C",
        "description": "Chose Line \\(4\\) (PQ, QR, RS and SP are joined, giving four equal sides)",
        "rootCause": "Circle Parts Confused (Radius, Diameter, Chord) — Doubted the joined sides, but the radius of Line \\(2\\) and Line \\(3\\) makes all four sides equal, so Line \\(4\\) is true for that working.",
        "remediation": "The error came earlier."
      },
      {
        "misconceptionId": "G8-QUADNAME:r11-D",
        "description": "Chose Line \\(1\\) (\\(PR = 9\\) cm is drawn)",
        "rootCause": "Quadrilateral Named From the Wrong Property (Parallel and Equal Sides) — Thought a rhombus must start from a side and not a diagonal, but a diagonal of \\(9\\) cm is given and drawing it first is a fine start.",
        "remediation": "Trapezium: exactly one pair of parallel sides. Parallelogram: two pairs. Rhombus: four equal sides. Rectangle: four right angles. Square: both. Kite: two pairs of equal sides next to each other."
      }
    ]
  },
  {
    "itemId": "r12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Congruent, similar and symmetric quadrilaterals",
    "question": "Rectangle ABCD has sides \\(3\\) cm and \\(6\\) cm. Which ONE of these statements about rectangles is true?",
    "options": [
      {
        "text": "Every rectangle with sides \\(6\\) cm and \\(12\\) cm is similar to ABCD",
        "correct": true,
        "feedback": "Correct. A rectangle with sides \\(6\\) cm and \\(12\\) cm has all angles \\(90^{\\circ}\\) and sides in the ratio \\(6 : 12 = 3 : 6 = 1 : 2\\), so it is ABCD enlarged by scale factor \\(2\\)."
      },
      {
        "text": "Every rectangle with sides \\(6\\) cm and \\(9\\) cm is similar to ABCD",
        "correct": false,
        "feedback": "Chose Every rectangle with sides \\(6\\) cm and \\(9\\) cm is similar to ABCD. Matched the \\(6\\) cm sides and ignored the other side. The ratios are \\(3 : 6 = 1 : 2\\) and \\(6 : 9 = 2 : 3\\), which differ, so it is not similar.",
        "misconceptionId": "G8-INCOMPLETE:r12-B"
      },
      {
        "text": "Every rectangle with a \\(3\\) cm side is similar to ABCD",
        "correct": false,
        "feedback": "Chose Every rectangle with a \\(3\\) cm side is similar to ABCD. Matched one side of \\(3\\) cm and took the rest to follow. A rectangle \\(3\\) cm by \\(4\\) cm has a \\(3\\) cm side, but \\(3 : 4\\) is not \\(3 : 6\\), so it is not similar.",
        "misconceptionId": "G8-QUADNAME:r12-C"
      },
      {
        "text": "Every rectangle with perimeter \\(18\\) cm is congruent to ABCD",
        "correct": false,
        "feedback": "Chose Every rectangle with perimeter \\(18\\) cm is congruent to ABCD. Took the same perimeter, \\(2 × (3 + 6) = 18\\), as proof of the same shape. A rectangle \\(4\\) cm by \\(5\\) cm also has perimeter \\(2 × (4 + 5) = 18\\) but is not congruent to ABCD.",
        "misconceptionId": "G8-AREAPERIM:r12-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for claims about similar and congruent quadrilaterals.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-INCOMPLETE:r12-B",
        "description": "Chose Every rectangle with sides \\(6\\) cm and \\(9\\) cm is similar to ABCD",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Matched the \\(6\\) cm sides and ignored the other side.",
        "remediation": "The ratios are \\(3 : 6 = 1 : 2\\) and \\(6 : 9 = 2 : 3\\), which differ, so it is not similar."
      },
      {
        "misconceptionId": "G8-QUADNAME:r12-C",
        "description": "Chose Every rectangle with a \\(3\\) cm side is similar to ABCD",
        "rootCause": "Quadrilateral Named From the Wrong Property (Parallel and Equal Sides) — Matched one side of \\(3\\) cm and took the rest to follow.",
        "remediation": "A rectangle \\(3\\) cm by \\(4\\) cm has a \\(3\\) cm side, but \\(3 : 4\\) is not \\(3 : 6\\), so it is not similar."
      },
      {
        "misconceptionId": "G8-AREAPERIM:r12-D",
        "description": "Chose Every rectangle with perimeter \\(18\\) cm is congruent to ABCD",
        "rootCause": "Area and Perimeter Confused — Took the same perimeter, \\(2 × (3 + 6) = 18\\), as proof of the same shape.",
        "remediation": "A rectangle \\(4\\) cm by \\(5\\) cm also has perimeter \\(2 × (4 + 5) = 18\\) but is not congruent to ABCD."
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
  title: "Quadrilaterals — Advanced Core",
  subtitle: "Grade 8 · Level 2 · Advanced Core",
  description: "The quadrilateral family, angles and sides, diagonals, how many measurements fix a quadrilateral, constructions, and congruent, similar and symmetric quadrilaterals — warm-up, diagnostic, and spaced recheck for advanced core.",
  clusterNames: CLUSTER_NAMES,
  gateReviewHTML: "<p><strong>Warm-up done.</strong> This level goes one step further than Level 1: the same six topics, with more questions that need two steps. It is untimed. Write your working on paper before you choose. A quadrilateral has four sides. Its corners are named in order, so ABCD has sides AB, BC, CD and DA and diagonals AC and BD. ∠ABC is the angle at B. AB ∥ CD means AB is parallel to CD. A trapezium here is a quadrilateral with at least one pair of parallel sides. You do not need a calculator, and you may not use one. Unless a question says otherwise, a quadrilateral ABCD has its corners in order round it and its diagonals inside it, and a shape counts as a special case of every family that contains it (a square is a rectangle and a rhombus, and a rhombus is a parallelogram and a kite). Some questions show a figure: read it carefully. A figure is drawn exactly unless the question says it is not drawn to scale. Some questions show a figure: read it carefully; it is drawn exactly unless the question says it is not to scale.</p><p>You will meet all six topics, mixed together. Take your time.</p>",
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
