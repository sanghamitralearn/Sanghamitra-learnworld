// Quadrilaterals — Grade 8, Level 3 (Synthesis).
// Warm-up, diagnostic and spaced recheck items, converted from
// ch20-quadrilaterals-level-3.json (v4 text bank) by seed/tools/convertG8Json.js.
// Run with: node seed/mathSeedG8Ch20QuadrilateralsL3.js
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const MathChapter = require('../model/MathChapter');
const MathQuestion = require('../model/MathQuestion');

const GRADE = "grade-8";
const GRADE_LABEL = "Grade 8";
const CHAPTER_SLUG = "ch-20-quadrilaterals";
const CHAPTER_NAME = "Quadrilaterals";
const LEVEL = 3;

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
    "question": "Which line contains the first mistake? Working: Task: Arjun names quadrilateral JKLM, which has two pairs of parallel sides and four right angles Line \\(1\\): Two pairs of parallel sides make JKLM a parallelogram Line \\(2\\): A parallelogram with four right angles is a rhombus Line \\(3\\): A rhombus has four equal sides, so JKLM has four equal sides Line \\(4\\): So JKLM is also a kite, because a rhombus is a kite",
    "options": [
      {
        "text": "Line \\(1\\) (Two pairs of parallel sides make JKLM a parallelogram)",
        "correct": false,
        "feedback": "Chose Line \\(1\\) (Two pairs of parallel sides make JKLM a parallelogram). Doubted the name because JKLM has right angles as well. Two pairs of parallel sides are what make a parallelogram, so line \\(1\\) is true.",
        "misconceptionId": "G8-QUADNAME:w1-A"
      },
      {
        "text": "Line \\(3\\) (A rhombus has four equal sides, so JKLM has four equal sides)",
        "correct": false,
        "feedback": "Chose Line \\(3\\) (A rhombus has four equal sides, so JKLM has four equal sides). Placed the mistake one line late. Line \\(3\\) follows from line \\(2\\) as printed, because a rhombus does have four equal sides.",
        "misconceptionId": "G8-QUADNAME:w1-B"
      },
      {
        "text": "Line \\(2\\) (A parallelogram with four right angles is a rhombus)",
        "correct": true,
        "feedback": "Correct. A parallelogram with four right angles is a rectangle, and a rectangle \\(8\\) cm by \\(5\\) cm is not a rhombus. Line \\(2\\) is the first false line."
      },
      {
        "text": "Line \\(4\\) (So JKLM is also a kite, because a rhombus is a kite)",
        "correct": false,
        "feedback": "Chose Line \\(4\\) (So JKLM is also a kite, because a rhombus is a kite). Doubted that a rhombus is a kite. A rhombus has two pairs of equal adjacent sides, so it is a kite, and line \\(4\\) follows from line \\(3\\).",
        "misconceptionId": "G8-QUADNAME:w1-D"
      }
    ],
    "retryHint": "Read each line on its own against the family tree and decide whether the line is true before you look at the line after it.",
    "backward": "Stage 8 8Gg.01, the hierarchy of quadrilaterals.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-QUADNAME:w1-A",
        "description": "Chose Line \\(1\\) (Two pairs of parallel sides make JKLM a parallelogram)",
        "rootCause": "Quadrilateral Named From the Wrong Property (Parallel and Equal Sides) — Doubted the name because JKLM has right angles as well.",
        "remediation": "Two pairs of parallel sides are what make a parallelogram, so line \\(1\\) is true."
      },
      {
        "misconceptionId": "G8-QUADNAME:w1-B",
        "description": "Chose Line \\(3\\) (A rhombus has four equal sides, so JKLM has four equal sides)",
        "rootCause": "Quadrilateral Named From the Wrong Property (Parallel and Equal Sides) — Placed the mistake one line late.",
        "remediation": "Line \\(3\\) follows from line \\(2\\) as printed, because a rhombus does have four equal sides."
      },
      {
        "misconceptionId": "G8-QUADNAME:w1-D",
        "description": "Chose Line \\(4\\) (So JKLM is also a kite, because a rhombus is a kite)",
        "rootCause": "Quadrilateral Named From the Wrong Property (Parallel and Equal Sides) — Doubted that a rhombus is a kite.",
        "remediation": "A rhombus has two pairs of equal adjacent sides, so it is a kite, and line \\(4\\) follows from line \\(3\\)."
      }
    ]
  },
  {
    "itemId": "w2",
    "order": 2,
    "cluster": "C2",
    "clusterName": "Angles and sides",
    "question": "A kite ABCD has \\(AB = AD\\) and \\(CB = CD\\). \\(\\angle DAB = 74^{\\circ}\\) and \\(\\angle ABC = 120^{\\circ}\\). What is ∠BCD?",
    "options": [
      {
        "text": "\\(166^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(166^{\\circ}\\). Subtracted ∠DAB and ∠ABC from \\(360^{\\circ}\\), \\(360^{\\circ} − 74^{\\circ} − 120^{\\circ} = 166^{\\circ}\\), and left ∠CDA out. \\(\\angle CDA = 120^{\\circ}\\) is taken away as well: \\(166^{\\circ} − 120^{\\circ} = 46^{\\circ}\\).",
        "misconceptionId": "G8-COMPOUND:w2-A"
      },
      {
        "text": "\\(60^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(60^{\\circ}\\). Subtracted ∠ABC from \\(180^{\\circ}\\), \\(180^{\\circ} − 120^{\\circ} = 60^{\\circ}\\), as if ∠ABC and ∠BCD were co-interior angles. A kite has no parallel sides, and its angles total \\(360^{\\circ}\\): \\(\\angle BCD = 360^{\\circ} − 74^{\\circ} − 120^{\\circ} − 120^{\\circ} = 46^{\\circ}\\).",
        "misconceptionId": "G8-PARALLELPAIR:w2-B"
      },
      {
        "text": "\\(74^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(74^{\\circ}\\). Took ∠BCD as equal to ∠DAB, the two angles where the equal sides meet. A kite's equal angles are ∠ABC and ∠CDA, so \\(\\angle BCD = 360^{\\circ} − 74^{\\circ} − 120^{\\circ} − 120^{\\circ} = 46^{\\circ}\\).",
        "misconceptionId": "G8-QUADANGLE:w2-C"
      },
      {
        "text": "\\(46^{\\circ}\\)",
        "correct": true,
        "feedback": "Correct. A kite's equal angles are ∠ABC and ∠CDA, so \\(\\angle CDA = 120^{\\circ}\\), and \\(\\angle BCD = 360^{\\circ} − 74^{\\circ} − 120^{\\circ} − 120^{\\circ} = 46^{\\circ}\\)."
      }
    ],
    "retryHint": "Name the pair of equal angles in a kite, then use what the four angles of a quadrilateral add up to.",
    "backward": "Stage 7 7Gg.11, the angle sum of a quadrilateral; a kite's equal angles are extended here beyond Stage 9, as no Stage 7, \\(8\\) or \\(9\\) objective covers them.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-COMPOUND:w2-A",
        "description": "Chose \\(166^{\\circ}\\)",
        "rootCause": "Compound Shape Part Added or Taken Away Wrongly (Area) — Subtracted ∠DAB and ∠ABC from \\(360^{\\circ}\\), \\(360^{\\circ} − 74^{\\circ} − 120^{\\circ} = 166^{\\circ}\\), and left ∠CDA out.",
        "remediation": "\\(\\angle CDA = 120^{\\circ}\\) is taken away as well: \\(166^{\\circ} − 120^{\\circ} = 46^{\\circ}\\)."
      },
      {
        "misconceptionId": "G8-PARALLELPAIR:w2-B",
        "description": "Chose \\(60^{\\circ}\\)",
        "rootCause": "Angle Pair Misnamed on Parallel Lines (Equal or Adding to 180) — Subtracted ∠ABC from \\(180^{\\circ}\\), \\(180^{\\circ} − 120^{\\circ} = 60^{\\circ}\\), as if ∠ABC and ∠BCD were co-interior angles.",
        "remediation": "A kite has no parallel sides, and its angles total \\(360^{\\circ}\\): \\(\\angle BCD = 360^{\\circ} − 74^{\\circ} − 120^{\\circ} − 120^{\\circ} = 46^{\\circ}\\)."
      },
      {
        "misconceptionId": "G8-QUADANGLE:w2-C",
        "description": "Chose \\(74^{\\circ}\\)",
        "rootCause": "Quadrilateral Angle Sum Misused (Equal Angles and 360) — Took ∠BCD as equal to ∠DAB, the two angles where the equal sides meet.",
        "remediation": "A kite's equal angles are ∠ABC and ∠CDA, so \\(\\angle BCD = 360^{\\circ} − 74^{\\circ} − 120^{\\circ} − 120^{\\circ} = 46^{\\circ}\\)."
      }
    ]
  },
  {
    "itemId": "w3",
    "order": 3,
    "cluster": "C3",
    "clusterName": "Diagonals",
    "question": "Parallelogram EFGH is not a rectangle. Which ONE fact about diagonals is true for every rectangle but false for EFGH?",
    "options": [
      {
        "text": "The diagonals are equal in length.",
        "correct": true,
        "feedback": "Correct. Every rectangle has equal diagonals, and a parallelogram that is not a rectangle does not, so this fact separates them."
      },
      {
        "text": "The diagonals cross at right angles.",
        "correct": false,
        "feedback": "Chose The diagonals cross at right angles. Took perpendicular diagonals as the mark of a rectangle, mixing it up with a rhombus. A rectangle's diagonals cross at right angles only if it is a square, so the fact is not true for every rectangle.",
        "misconceptionId": "G8-QUADNAME:w3-B"
      },
      {
        "text": "The diagonals meet inside the shape.",
        "correct": false,
        "feedback": "Chose The diagonals meet inside the shape. Used a fact that holds for both a rectangle and a parallelogram, so it is true for EFGH as well. It cannot separate the two.",
        "misconceptionId": "G8-QUADNAME:w3-C"
      },
      {
        "text": "The diagonals bisect each other.",
        "correct": false,
        "feedback": "Chose The diagonals bisect each other. Took bisecting diagonals as a rectangle mark, but every parallelogram has them, so the fact is true for EFGH as well. Equal diagonals are true for a rectangle only.",
        "misconceptionId": "G8-QUADNAME:w3-D"
      }
    ],
    "retryHint": "Write down what is true of the diagonals of both figures, then choose the fact that only the rectangle always has.",
    "backward": "Stage 8 8Gg.01 covers which properties each family has.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-QUADNAME:w3-B",
        "description": "Chose The diagonals cross at right angles.",
        "rootCause": "Quadrilateral Named From the Wrong Property (Parallel and Equal Sides) — Took perpendicular diagonals as the mark of a rectangle, mixing it up with a rhombus.",
        "remediation": "A rectangle's diagonals cross at right angles only if it is a square, so the fact is not true for every rectangle."
      },
      {
        "misconceptionId": "G8-QUADNAME:w3-C",
        "description": "Chose The diagonals meet inside the shape.",
        "rootCause": "Quadrilateral Named From the Wrong Property (Parallel and Equal Sides) — Used a fact that holds for both a rectangle and a parallelogram, so it is true for EFGH as well.",
        "remediation": "It cannot separate the two."
      },
      {
        "misconceptionId": "G8-QUADNAME:w3-D",
        "description": "Chose The diagonals bisect each other.",
        "rootCause": "Quadrilateral Named From the Wrong Property (Parallel and Equal Sides) — Took bisecting diagonals as a rectangle mark, but every parallelogram has them, so the fact is true for EFGH as well.",
        "remediation": "Equal diagonals are true for a rectangle only."
      }
    ]
  },
  {
    "itemId": "w4",
    "order": 4,
    "cluster": "C4",
    "clusterName": "How many measurements fix a quadrilateral",
    "question": "A carpenter measures a frame JKLM and finds \\(JK = 12\\) cm, \\(KL = 9\\) cm and \\(LM = 10\\) cm, with diagonals \\(JL = 15\\) cm and \\(KM = 14\\) cm. Do these five measurements fix one frame?",
    "options": [
      {
        "text": "No, a frame needs all four sides measured before it is fixed",
        "correct": false,
        "feedback": "Chose No, a frame needs all four sides measured before it is fixed. Took the fourth side as needed, but four sides alone leave the corners free to swing. Three sides and two diagonals build two triangles, which fix the frame.",
        "misconceptionId": "G8-POLYNAME:w4-A"
      },
      {
        "text": "Yes, each diagonal closes a triangle with two sides, and the two triangles fix the frame",
        "correct": true,
        "feedback": "Correct. Triangle JKL has sides \\(12\\), \\(9\\) and \\(15\\), and \\(12 + 9 = 21\\) is more than \\(15\\). Triangle KLM has sides \\(9\\), \\(10\\) and \\(14\\), and \\(9 + 10 = 19\\) is more than \\(14\\). Both exist and stand on KL, so the frame is fixed."
      },
      {
        "text": "No, the diagonals give lengths but leave the corner angles free",
        "correct": false,
        "feedback": "Chose No, the diagonals give lengths but leave the corner angles free. Treated a diagonal like a side of a swinging frame, but each diagonal closes a triangle, and a triangle's three lengths fix its angles.",
        "misconceptionId": "G8-ANGLESUM:w4-C"
      },
      {
        "text": "Yes, because any five measurements are enough",
        "correct": false,
        "feedback": "Chose Yes, because any five measurements are enough. Called any five measurements enough, but a set of five angles can never fix the size, so the count alone does not decide. Here it is the two triangles that fix the frame.",
        "misconceptionId": "G8-ANGLESUM:w4-D"
      }
    ],
    "retryHint": "Name the two triangles that the diagonals make with the side KL, and test each one with its three lengths.",
    "backward": "Extended here beyond Stage 9; no Stage 7, \\(8\\) or \\(9\\) objective covers how many measurements fix a quadrilateral.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-POLYNAME:w4-A",
        "description": "Chose No, a frame needs all four sides measured before it is fixed",
        "rootCause": "Polygon Named by the Wrong Number of Sides — Took the fourth side as needed, but four sides alone leave the corners free to swing.",
        "remediation": "Three sides and two diagonals build two triangles, which fix the frame."
      },
      {
        "misconceptionId": "G8-ANGLESUM:w4-C",
        "description": "Chose No, the diagonals give lengths but leave the corner angles free",
        "rootCause": "Angle Total Used Wrongly (Line, Point, Triangle, Quadrilateral) — Treated a diagonal like a side of a swinging frame, but each diagonal closes a triangle, and a triangle's three lengths fix its angles.",
        "remediation": "Angles on a straight line add to 180°, round a point to 360°, in a triangle to 180° and in a quadrilateral to 360°. Take every given angle off the right total."
      },
      {
        "misconceptionId": "G8-ANGLESUM:w4-D",
        "description": "Chose Yes, because any five measurements are enough",
        "rootCause": "Angle Total Used Wrongly (Line, Point, Triangle, Quadrilateral) — Called any five measurements enough, but a set of five angles can never fix the size, so the count alone does not decide.",
        "remediation": "Here it is the two triangles that fix the frame."
      }
    ]
  },
  {
    "itemId": "w5",
    "order": 5,
    "cluster": "C5",
    "clusterName": "Constructions, described",
    "question": "A kite ABCD with \\(AB = AD = 4\\) cm, \\(CB = CD = 6\\) cm and diagonal \\(AC = 7\\) cm is built in Steps \\(1\\), \\(2\\) and \\(4\\). What should Step 3 be? Step 1: Draw \\(AC = 7\\) cm. Step 2: With centre A and radius \\(4\\) cm and centre C and radius \\(6\\) cm draw arcs above AC meeting at B. Step 3: The missing step. Step 4: Join AB, BC, CD and DA.",
    "options": [
      {
        "text": "With centre A radius \\(6\\) cm and centre C radius \\(4\\) cm, draw arcs below AC meeting at D",
        "correct": false,
        "feedback": "Chose With centre A radius \\(6\\) cm and centre C radius \\(4\\) cm, draw arcs below AC meeting at D. Swapped the two radii between the centres, so the arcs meet at a point \\(6\\) cm from A and \\(4\\) cm from C, which is not D.",
        "misconceptionId": "G8-CIRCLE:w5-A"
      },
      {
        "text": "With centre A radius \\(4\\) cm and centre C radius \\(4\\) cm, draw arcs below AC meeting at D",
        "correct": false,
        "feedback": "Chose With centre A radius \\(4\\) cm and centre C radius \\(4\\) cm, draw arcs below AC meeting at D. Gave both arcs the radius \\(4\\) cm, as in a rhombus, but CD is \\(6\\) cm in this kite, so the arc from C needs radius \\(6\\) cm.",
        "misconceptionId": "G8-CIRCLE:w5-B"
      },
      {
        "text": "With centre A radius \\(4\\) cm and centre C radius \\(6\\) cm, draw arcs below AC meeting at D",
        "correct": true,
        "feedback": "Correct. \\(AD = 4\\) cm and \\(CD = 6\\) cm, so D is \\(4\\) cm from A and \\(6\\) cm from C, and it lies on the other side of AC from B."
      },
      {
        "text": "With centre A radius \\(4\\) cm and centre C radius \\(6\\) cm, draw arcs above AC meeting again at B",
        "correct": false,
        "feedback": "Chose With centre A radius \\(4\\) cm and centre C radius \\(6\\) cm, draw arcs above AC meeting again at B. Drew the arcs on the same side of AC as before, so they meet at B again and give no new vertex.",
        "misconceptionId": "G8-SOLIDPARTS:w5-D"
      }
    ],
    "retryHint": "Match each centre to the side that joins it to D, then decide which side of AC the new arcs belong on.",
    "backward": "Extended here beyond Stage 9; no Stage 7, \\(8\\) or \\(9\\) objective covers the construction of a kite from its sides and a diagonal.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-CIRCLE:w5-A",
        "description": "Chose With centre A radius \\(6\\) cm and centre C radius \\(4\\) cm, draw arcs below AC meeting at D",
        "rootCause": "Circle Parts Confused (Radius, Diameter, Chord) — Swapped the two radii between the centres, so the arcs meet at a point \\(6\\) cm from A and \\(4\\) cm from C, which is not D.",
        "remediation": "A radius runs from the centre to the circle; a diameter goes right across through the centre and is twice the radius, the longest chord; a chord joins two points on the circle; a tangent touches it at one point."
      },
      {
        "misconceptionId": "G8-CIRCLE:w5-B",
        "description": "Chose With centre A radius \\(4\\) cm and centre C radius \\(4\\) cm, draw arcs below AC meeting at D",
        "rootCause": "Circle Parts Confused (Radius, Diameter, Chord) — Gave both arcs the radius \\(4\\) cm, as in a rhombus, but CD is \\(6\\) cm in this kite, so the arc from C needs radius \\(6\\) cm.",
        "remediation": "A radius runs from the centre to the circle; a diameter goes right across through the centre and is twice the radius, the longest chord; a chord joins two points on the circle; a tangent touches it at one point."
      },
      {
        "misconceptionId": "G8-SOLIDPARTS:w5-D",
        "description": "Chose With centre A radius \\(4\\) cm and centre C radius \\(6\\) cm, draw arcs above AC meeting again at B",
        "rootCause": "Faces, Edges and Vertices Confused (3D Shapes) — Drew the arcs on the same side of AC as before, so they meet at B again and give no new vertex.",
        "remediation": "A face is a flat surface, an edge is where two faces meet, a vertex is a corner where edges meet. A cuboid has 6 faces, 12 edges, 8 vertices."
      }
    ]
  },
  {
    "itemId": "w6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Congruent, similar and symmetric quadrilaterals",
    "question": "A notice board is a rectangle that is not a square. What are its order of rotational symmetry and its number of lines of symmetry?",
    "options": [
      {
        "text": "order \\(2\\) and \\(0\\) lines",
        "correct": false,
        "feedback": "Chose order \\(2\\) and \\(0\\) lines. Treated the rectangle like a slanted parallelogram, which has no line of symmetry. A rectangle folds along the \\(2\\) lines through midpoints of opposite sides, so the answer is order \\(2\\) and \\(2\\) lines.",
        "misconceptionId": "G8-LINESYM:w6-A"
      },
      {
        "text": "order \\(4\\) and \\(4\\) lines",
        "correct": false,
        "feedback": "Chose order \\(4\\) and \\(4\\) lines. Took the rectangle as a square, which has order \\(4\\) and \\(4\\) lines. A rectangle that is not a square has order \\(2\\) and \\(2\\) lines.",
        "misconceptionId": "G8-ORDERROT:w6-B"
      },
      {
        "text": "order \\(1\\) and \\(2\\) lines",
        "correct": false,
        "feedback": "Chose order \\(1\\) and \\(2\\) lines. Took the rectangle as fitting onto itself only after a full turn. A half-turn also fits it, so the order is \\(2\\), with \\(2\\) lines.",
        "misconceptionId": "G8-ROTATE:w6-C"
      },
      {
        "text": "order \\(2\\) and \\(2\\) lines",
        "correct": true,
        "feedback": "Correct. A half-turn about the centre fits the rectangle onto itself, so the order is \\(2\\), and the \\(2\\) lines through midpoints of opposite sides are its lines of symmetry."
      }
    ],
    "retryHint": "Turn a paper rectangle half-way round about its centre to see if it fits, then fold it to find the mirror lines.",
    "backward": "Stage 7 7Gg.10 and Stage 8 8Gg.09, lines of symmetry and order of rotation.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-LINESYM:w6-A",
        "description": "Chose order \\(2\\) and \\(0\\) lines",
        "rootCause": "Lines of Symmetry Miscounted (Folds That Match) — Treated the rectangle like a slanted parallelogram, which has no line of symmetry.",
        "remediation": "A rectangle folds along the \\(2\\) lines through midpoints of opposite sides, so the answer is order \\(2\\) and \\(2\\) lines."
      },
      {
        "misconceptionId": "G8-ORDERROT:w6-B",
        "description": "Chose order \\(4\\) and \\(4\\) lines",
        "rootCause": "Order of Rotational Symmetry Miscounted (Fits in a Full Turn) — Took the rectangle as a square, which has order \\(4\\) and \\(4\\) lines.",
        "remediation": "A rectangle that is not a square has order \\(2\\) and \\(2\\) lines."
      },
      {
        "misconceptionId": "G8-ROTATE:w6-C",
        "description": "Chose order \\(1\\) and \\(2\\) lines",
        "rootCause": "Rotation Turned the Wrong Way or About the Wrong Centre — Took the rectangle as fitting onto itself only after a full turn.",
        "remediation": "A half-turn also fits it, so the order is \\(2\\), with \\(2\\) lines."
      }
    ]
  },
  {
    "itemId": "w7",
    "order": 7,
    "cluster": "C2",
    "clusterName": "Angles and sides",
    "question": "In kite PQRS, \\(PQ = PS\\) and \\(RQ = RS\\). The diagonal PR is drawn, \\(\\angle SPQ = 62^{\\circ}\\) and \\(\\angle PQR = 115^{\\circ}\\). Find ∠QRS.",
    "options": [
      {
        "text": "\\(68^{\\circ}\\)",
        "correct": true,
        "feedback": "Correct. PR bisects ∠SPQ, so \\(\\angle QPR = 62^{\\circ} ÷ 2 = 31^{\\circ}\\). In triangle PQR, \\(\\angle QRP = 180^{\\circ} − 115^{\\circ} − 31^{\\circ} = 34^{\\circ}\\), and PR bisects ∠QRS, so \\(\\angle QRS = 34^{\\circ} × 2 = 68^{\\circ}\\)."
      },
      {
        "text": "\\(62^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(62^{\\circ}\\). Took ∠QRS as equal to ∠SPQ, as if opposite angles of a kite were equal. In this kite \\(\\angle QRS = 360^{\\circ} − 62^{\\circ} − 115^{\\circ} − 115^{\\circ} = 68^{\\circ}\\).",
        "misconceptionId": "G8-QUADNAME:w7-B"
      },
      {
        "text": "\\(65^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(65^{\\circ}\\). Took \\(180^{\\circ} − 115^{\\circ} = 65^{\\circ}\\) as ∠QRS, treating ∠R as the co-interior partner of ∠Q. A kite has no parallel sides, so \\(\\angle QRS = 360^{\\circ} − 62^{\\circ} − 115^{\\circ} − 115^{\\circ} = 68^{\\circ}\\).",
        "misconceptionId": "G8-PARALLELPAIR:w7-C"
      },
      {
        "text": "\\(34^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(34^{\\circ}\\). Found \\(\\angle QRP = 34^{\\circ}\\) in triangle PQR and gave that half-angle as ∠QRS without doubling it. PR splits ∠QRS into two equal angles, so \\(\\angle QRS = 34^{\\circ} × 2 = 68^{\\circ}\\).",
        "misconceptionId": "G8-INCOMPLETE:w7-D"
      }
    ],
    "retryHint": "Find the angle in the small triangle that the diagonal makes first, then use the kite's symmetry for the angle you want.",
    "backward": "Stage 7 7Gg.11 covers the angle sum of a quadrilateral used to check this.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-QUADNAME:w7-B",
        "description": "Chose \\(62^{\\circ}\\)",
        "rootCause": "Quadrilateral Named From the Wrong Property (Parallel and Equal Sides) — Took ∠QRS as equal to ∠SPQ, as if opposite angles of a kite were equal.",
        "remediation": "In this kite \\(\\angle QRS = 360^{\\circ} − 62^{\\circ} − 115^{\\circ} − 115^{\\circ} = 68^{\\circ}\\)."
      },
      {
        "misconceptionId": "G8-PARALLELPAIR:w7-C",
        "description": "Chose \\(65^{\\circ}\\)",
        "rootCause": "Angle Pair Misnamed on Parallel Lines (Equal or Adding to 180) — Took \\(180^{\\circ} − 115^{\\circ} = 65^{\\circ}\\) as ∠QRS, treating ∠R as the co-interior partner of ∠Q.",
        "remediation": "A kite has no parallel sides, so \\(\\angle QRS = 360^{\\circ} − 62^{\\circ} − 115^{\\circ} − 115^{\\circ} = 68^{\\circ}\\)."
      },
      {
        "misconceptionId": "G8-INCOMPLETE:w7-D",
        "description": "Chose \\(34^{\\circ}\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Found \\(\\angle QRP = 34^{\\circ}\\) in triangle PQR and gave that half-angle as ∠QRS without doubling it.",
        "remediation": "PR splits ∠QRS into two equal angles, so \\(\\angle QRS = 34^{\\circ} × 2 = 68^{\\circ}\\)."
      }
    ]
  },
  {
    "itemId": "w8",
    "order": 8,
    "cluster": "C6",
    "clusterName": "Congruent, similar and symmetric quadrilaterals",
    "question": "Quadrilateral ABCD has sides \\(3\\) cm, \\(4\\) cm, \\(5\\) cm and \\(6\\) cm. PQRS is similar to it, and its longest side is \\(10\\) cm. What is the ratio of the perimeter of ABCD to the perimeter of PQRS?",
    "options": [
      {
        "text": "\\(5 : 3\\)",
        "correct": false,
        "feedback": "Chose \\(5 : 3\\). Wrote the larger perimeter first, but the ratio asked is ABCD to PQRS, so ABCD comes first. The perimeters are \\(18\\) cm and \\(30\\) cm, and \\(18 : 30 = 3 : 5\\).",
        "misconceptionId": "G8-AREAPERIM:w8-A"
      },
      {
        "text": "\\(3 : 5\\)",
        "correct": true,
        "feedback": "Correct. The longest sides are \\(6\\) cm and \\(10\\) cm, so the sides are in the ratio \\(6 : 10 = 3 : 5\\). Perimeters of similar quadrilaterals are in the same ratio, so the ratio is \\(3 : 5\\)."
      },
      {
        "text": "\\(1 : 4\\)",
        "correct": false,
        "feedback": "Chose \\(1 : 4\\). Took the difference of the longest sides, \\(10 − 6 = 4\\), and wrote \\(1 : 4\\), but similar figures are compared by a ratio and not by a difference. The ratio is \\(6 : 10 = 3 : 5\\).",
        "misconceptionId": "G8-COMPARE:w8-C"
      },
      {
        "text": "\\(9 : 25\\)",
        "correct": false,
        "feedback": "Chose \\(9 : 25\\). Squared the ratio of the longest sides, \\(3 : 5\\) becoming \\(9 : 25\\), but perimeters are in the same ratio as the sides. The ratio is \\(3 : 5\\).",
        "misconceptionId": "G8-AREAPERIM:w8-D"
      }
    ],
    "retryHint": "Match the longest sides to get the ratio of the sides, then think about how a perimeter changes with the sides.",
    "backward": "Extended here beyond Stage 9; no Stage 7, \\(8\\) or \\(9\\) objective covers similar quadrilaterals.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-AREAPERIM:w8-A",
        "description": "Chose \\(5 : 3\\)",
        "rootCause": "Area and Perimeter Confused — Wrote the larger perimeter first, but the ratio asked is ABCD to PQRS, so ABCD comes first.",
        "remediation": "The perimeters are \\(18\\) cm and \\(30\\) cm, and \\(18 : 30 = 3 : 5\\)."
      },
      {
        "misconceptionId": "G8-COMPARE:w8-C",
        "description": "Chose \\(1 : 4\\)",
        "rootCause": "Values Not Actually Compared — Took the difference of the longest sides, \\(10 − 6 = 4\\), and wrote \\(1 : 4\\), but similar figures are compared by a ratio and not by a difference.",
        "remediation": "The ratio is \\(6 : 10 = 3 : 5\\)."
      },
      {
        "misconceptionId": "G8-AREAPERIM:w8-D",
        "description": "Chose \\(9 : 25\\)",
        "rootCause": "Area and Perimeter Confused — Squared the ratio of the longest sides, \\(3 : 5\\) becoming \\(9 : 25\\), but perimeters are in the same ratio as the sides.",
        "remediation": "The ratio is \\(3 : 5\\)."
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
    "question": "Quadrilateral ABCD has four equal sides, and the diagonal AC makes \\(\\angle BAC = 33^{\\circ}\\). What is the size of ∠ABC?",
    "options": [
      {
        "text": "\\(33^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(33^{\\circ}\\). Read the given ∠BAC as the angle asked for. ∠BAC is only part of the corner at A, and ∠ABC is a different corner, so it is not \\(33^{\\circ}\\).",
        "misconceptionId": "G8-POLYNAME:d1-A"
      },
      {
        "text": "\\(114^{\\circ}\\)",
        "correct": true,
        "feedback": "Correct. Four equal sides make ABCD a rhombus, so the diagonal AC halves the corner at A and \\(\\angle BAD = 2 × 33^{\\circ} = 66^{\\circ}\\). Adjacent angles of a parallelogram add to \\(180^{\\circ}\\), so \\(\\angle ABC = 180^{\\circ} − 66^{\\circ} = 114^{\\circ}\\)."
      },
      {
        "text": "\\(147^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(147^{\\circ}\\). Subtracted \\(33^{\\circ}\\) from \\(180^{\\circ}\\), \\(180^{\\circ} − 33^{\\circ} = 147^{\\circ}\\), as if ∠BAC and ∠ABC were adjacent corners. ∠BAC is only half of the corner at A, so the working has to begin with the doubling to \\(66^{\\circ}\\).",
        "misconceptionId": "G8-POLYNAME:d1-C"
      },
      {
        "text": "\\(66^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(66^{\\circ}\\). Doubled \\(33^{\\circ}\\) to get the corner at A, \\(2\\) × \\(33^{\\circ} = 66^{\\circ}\\), and stopped there. ∠ABC is the next corner, and adjacent corners add to \\(180^{\\circ}\\), so \\(\\angle ABC = 180^{\\circ} − 66^{\\circ} = 114^{\\circ}\\).",
        "misconceptionId": "G8-POLYNAME:d1-D"
      }
    ],
    "backward": "Stage 8 8Gg.01, the hierarchy of quadrilaterals; Stage 7 7Gg.13, co-interior angles between parallel lines add to \\(180^{\\circ}\\).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-POLYNAME:d1-A",
        "description": "Chose \\(33^{\\circ}\\)",
        "rootCause": "Polygon Named by the Wrong Number of Sides — Read the given ∠BAC as the angle asked for. ∠BAC is only part of the corner at A, and ∠ABC is a different corner, so it is not \\(33^{\\circ}\\).",
        "remediation": "Tri 3, quad 4, penta 5, hexa 6, hepta 7, octa 8, nona 9, deca 10. A polygon is closed and every side is straight; regular means equal sides AND equal angles."
      },
      {
        "misconceptionId": "G8-POLYNAME:d1-C",
        "description": "Chose \\(147^{\\circ}\\)",
        "rootCause": "Polygon Named by the Wrong Number of Sides — Subtracted \\(33^{\\circ}\\) from \\(180^{\\circ}\\), \\(180^{\\circ} − 33^{\\circ} = 147^{\\circ}\\), as if ∠BAC and ∠ABC were adjacent corners. ∠BAC is only half of the corner at A, so the working has to begin with the doubling to \\(66^{\\circ}\\).",
        "remediation": "Tri 3, quad 4, penta 5, hexa 6, hepta 7, octa 8, nona 9, deca 10. A polygon is closed and every side is straight; regular means equal sides AND equal angles."
      },
      {
        "misconceptionId": "G8-POLYNAME:d1-D",
        "description": "Chose \\(66^{\\circ}\\)",
        "rootCause": "Polygon Named by the Wrong Number of Sides — Doubled \\(33^{\\circ}\\) to get the corner at A, \\(2\\) × \\(33^{\\circ} = 66^{\\circ}\\), and stopped there. ∠ABC is the next corner, and adjacent corners add to \\(180^{\\circ}\\), so \\(\\angle ABC = 180^{\\circ} − 66^{\\circ} = 114^{\\circ}\\).",
        "remediation": "Tri 3, quad 4, penta 5, hexa 6, hepta 7, octa 8, nona 9, deca 10. A polygon is closed and every side is straight; regular means equal sides AND equal angles."
      }
    ]
  },
  {
    "itemId": "d2",
    "order": 2,
    "cluster": "C2",
    "clusterName": "Angles and sides",
    "question": "In the figure, ABCD is a rhombus with diagonals AC and BD. ∠CAB = \\((x + 19)\\)° and ∠ABC = \\((3x + 2)\\)°. What is ∠CBD?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 317.297 305.635\" width=\"317.297\" height=\"305.635\" role=\"img\" aria-label=\"A quadrilateral ABCD; AB and BC and CD and DA each marked with one tick; dashed diagonals AC and BD.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A quadrilateral ABCD; AB and BC and CD and DA each marked with one tick; dashed diagonals AC and BD.</title>\n<polygon class=\"quad\" data-names=\"ABCD\" points=\"86.09,230.628 242.09,230.628 231.208,75.008 75.208,75.008\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<line class=\"tick\" x1=\"164.09\" y1=\"226.468\" x2=\"164.09\" y2=\"234.788\" stroke=\"#4b3317\" stroke-width=\"2\"/>\n<line class=\"tick\" x1=\"232.499\" y1=\"153.108\" x2=\"240.798\" y2=\"152.527\" stroke=\"#4b3317\" stroke-width=\"2\"/>\n<line class=\"tick\" x1=\"153.208\" y1=\"79.168\" x2=\"153.208\" y2=\"70.848\" stroke=\"#4b3317\" stroke-width=\"2\"/>\n<line class=\"tick\" x1=\"84.798\" y1=\"152.527\" x2=\"76.499\" y2=\"153.108\" stroke=\"#4b3317\" stroke-width=\"2\"/>\n<line class=\"diagonal\" x1=\"86.09\" y1=\"230.628\" x2=\"231.208\" y2=\"75.008\" stroke=\"#bb7125\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<line class=\"diagonal\" x1=\"242.09\" y1=\"230.628\" x2=\"75.208\" y2=\"75.008\" stroke=\"#bb7125\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<text class=\"vertex\" x=\"77.224\" y=\"240.135\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">A</text>\n<text class=\"vertex\" x=\"251.597\" y=\"239.494\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">B</text>\n<text class=\"vertex\" x=\"240.074\" y=\"65.5\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">C</text>\n<text class=\"vertex\" x=\"65.7\" y=\"66.142\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">D</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(43^{\\circ}\\)",
        "correct": true,
        "feedback": "Correct. A diagonal of a rhombus bisects the angle it passes through, so \\(\\angle DAB = 2\\) × \\((x + 19)\\). Adjacent angles add to \\(180^{\\circ}\\): \\(2x + 38 + 3x + 2 = 180\\), \\(5x + 40 = 180\\), \\(x = 28\\). Then \\(\\angle ABC = 3 × 28 + 2 = 86^{\\circ}\\), and BD bisects it, so \\(\\angle CBD = 86^{\\circ} ÷ 2 = 43^{\\circ}\\)."
      },
      {
        "text": "\\(86^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(86^{\\circ}\\). Stopped at \\(\\angle ABC = 3 × 28 + 2 = 86^{\\circ}\\), without halving it. The diagonal BD bisects ∠ABC, so \\(\\angle CBD = 86^{\\circ} ÷ 2 = 43^{\\circ}\\).",
        "misconceptionId": "G8-TRIHALF:d2-B"
      },
      {
        "text": "\\(47^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(47^{\\circ}\\). Gave \\(\\angle CAB = 28 + 19 = 47^{\\circ}\\), the half-angle at A, instead of the angle at B. ∠CBD is half of \\(\\angle ABC = 86^{\\circ}\\), so \\(\\angle CBD = 43^{\\circ}\\).",
        "misconceptionId": "G8-TRIHALF:d2-C"
      },
      {
        "text": "\\(28^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(28^{\\circ}\\). Found \\(x = 28\\) correctly but gave \\(x\\) as the angle. ∠CBD is half of \\(\\angle ABC = 3 × 28 + 2 = 86^{\\circ}\\), so \\(\\angle CBD = 43^{\\circ}\\).",
        "misconceptionId": "G8-TRIHALF:d2-D"
      }
    ],
    "backward": "Stage 7 7Gg.13 for the co-interior angles; Stage 8 8Gg.01 for the diagonals of a rhombus bisecting its angles.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-TRIHALF:d2-B",
        "description": "Chose \\(86^{\\circ}\\)",
        "rootCause": "Triangle Area Not Halved, or Halved Twice — Stopped at \\(\\angle ABC = 3 × 28 + 2 = 86^{\\circ}\\), without halving it.",
        "remediation": "The diagonal BD bisects ∠ABC, so \\(\\angle CBD = 86^{\\circ} ÷ 2 = 43^{\\circ}\\)."
      },
      {
        "misconceptionId": "G8-TRIHALF:d2-C",
        "description": "Chose \\(47^{\\circ}\\)",
        "rootCause": "Triangle Area Not Halved, or Halved Twice — Gave \\(\\angle CAB = 28 + 19 = 47^{\\circ}\\), the half-angle at A, instead of the angle at B. ∠CBD is half of \\(\\angle ABC = 86^{\\circ}\\), so \\(\\angle CBD = 43^{\\circ}\\).",
        "remediation": "A triangle is half of the rectangle with the same base and height: base × height ÷ 2, halving once."
      },
      {
        "misconceptionId": "G8-TRIHALF:d2-D",
        "description": "Chose \\(28^{\\circ}\\)",
        "rootCause": "Triangle Area Not Halved, or Halved Twice — Found \\(x = 28\\) correctly but gave \\(x\\) as the angle. ∠CBD is half of \\(\\angle ABC = 3 × 28 + 2 = 86^{\\circ}\\), so \\(\\angle CBD = 43^{\\circ}\\).",
        "remediation": "A triangle is half of the rectangle with the same base and height: base × height ÷ 2, halving once."
      }
    ]
  },
  {
    "itemId": "d3",
    "order": 3,
    "cluster": "C3",
    "clusterName": "Diagonals",
    "question": "In the figure, ABCD is a rhombus with diagonals \\(AC = 8\\) cm and \\(BD = 6\\) cm. A larger rhombus is similar to ABCD with scale factor \\(4\\). Find the length of one side of the larger rhombus.<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 351.88 301.56\" width=\"351.88\" height=\"301.56\" role=\"img\" aria-label=\"A quadrilateral ABCD; dashed diagonals AC and BD; a right-angle square where the diagonals cross.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A quadrilateral ABCD; dashed diagonals AC and BD; a right-angle square where the diagonals cross.</title>\n<polygon class=\"quad\" data-names=\"ABCD\" points=\"76.1,225.66 232.1,225.66 275.78,75.9 119.78,75.9\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<line class=\"diagonal\" x1=\"76.1\" y1=\"225.66\" x2=\"275.78\" y2=\"75.9\" stroke=\"#bb7125\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<line class=\"diagonal\" x1=\"232.1\" y1=\"225.66\" x2=\"119.78\" y2=\"75.9\" stroke=\"#bb7125\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<path class=\"right-angle\" d=\"M 166.372 157.956 L 173.548 167.524 L 183.116 160.348\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2\"/>\n<text class=\"vertex\" x=\"65.7\" y=\"233.46\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">A</text>\n<text class=\"vertex\" x=\"239.9\" y=\"236.06\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">B</text>\n<text class=\"vertex\" x=\"286.18\" y=\"68.1\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">C</text>\n<text class=\"vertex\" x=\"111.98\" y=\"65.5\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">D</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(5\\) cm",
        "correct": false,
        "feedback": "Chose \\(5\\) cm. Found the side of ABCD, \\(5\\) cm, and stopped, giving the side of the original rhombus. The larger rhombus has every length multiplied by the scale factor, so its side is \\(5 × 4 = 20\\) cm.",
        "misconceptionId": "G8-QUADNAME:d3-A"
      },
      {
        "text": "\\(28\\) cm",
        "correct": false,
        "feedback": "Chose \\(28\\) cm. Added the half-diagonals, \\(3 + 4 = 7\\), as the side of ABCD and multiplied by the scale factor, \\(7 × 4 = 28\\) cm. The side of ABCD is the hypotenuse with legs \\(3\\) cm and \\(4\\) cm, so it is \\(5\\) cm and the larger side is \\(5 × 4 = 20\\) cm.",
        "misconceptionId": "G8-TRIHALF:d3-B"
      },
      {
        "text": "\\(40\\) cm",
        "correct": false,
        "feedback": "Chose \\(40\\) cm. Used the whole diagonals as the legs, which gives \\(10\\) cm for the side of ABCD, and then multiplied by the scale factor, \\(10 × 4 = 40\\) cm. The legs are the half-diagonals \\(3\\) cm and \\(4\\) cm, so the side is \\(5\\) cm and the larger side is \\(20\\) cm.",
        "misconceptionId": "G8-FACTORS:d3-C"
      },
      {
        "text": "\\(20\\) cm",
        "correct": true,
        "feedback": "Correct. The halves are \\(8 ÷ 2 = 4\\) cm and \\(6 ÷ 2 = 3\\) cm, so the side of ABCD is \\(5\\) cm \\((3^{2} + 4^{2} = 25 = 5^{2})\\). Lengths of a similar rhombus are multiplied by the scale factor, so the larger side is \\(5 × 4 = 20\\) cm."
      }
    ],
    "backward": "Bridge to Stage 9 Chapter 5, Pythagoras' theorem with whole-number triples; Stage 7 7Gp.06 covers lengths multiplying by a whole-number scale factor.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-QUADNAME:d3-A",
        "description": "Chose \\(5\\) cm",
        "rootCause": "Quadrilateral Named From the Wrong Property (Parallel and Equal Sides) — Found the side of ABCD, \\(5\\) cm, and stopped, giving the side of the original rhombus.",
        "remediation": "The larger rhombus has every length multiplied by the scale factor, so its side is \\(5 × 4 = 20\\) cm."
      },
      {
        "misconceptionId": "G8-TRIHALF:d3-B",
        "description": "Chose \\(28\\) cm",
        "rootCause": "Triangle Area Not Halved, or Halved Twice — Added the half-diagonals, \\(3 + 4 = 7\\), as the side of ABCD and multiplied by the scale factor, \\(7 × 4 = 28\\) cm.",
        "remediation": "The side of ABCD is the hypotenuse with legs \\(3\\) cm and \\(4\\) cm, so it is \\(5\\) cm and the larger side is \\(5 × 4 = 20\\) cm."
      },
      {
        "misconceptionId": "G8-FACTORS:d3-C",
        "description": "Chose \\(40\\) cm",
        "rootCause": "Factor Left Off the List (or a Non-factor Added) — Used the whole diagonals as the legs, which gives \\(10\\) cm for the side of ABCD, and then multiplied by the scale factor, \\(10 × 4 = 40\\) cm.",
        "remediation": "The legs are the half-diagonals \\(3\\) cm and \\(4\\) cm, so the side is \\(5\\) cm and the larger side is \\(20\\) cm."
      }
    ]
  },
  {
    "itemId": "d4",
    "order": 4,
    "cluster": "C4",
    "clusterName": "How many measurements fix a quadrilateral",
    "question": "Kite ABCD has \\(AB = AD = 7\\) cm and a perimeter of \\(38\\) cm. What is the greatest whole-number length that the diagonal AC can have?",
    "options": [
      {
        "text": "\\(5\\) cm",
        "correct": false,
        "feedback": "Chose \\(5\\) cm. Found \\(CB = CD = 12\\) cm but then gave the lower limit, \\(12 − 7 = 5\\), as the greatest length. The diagonal must be more than \\(5\\) cm, and it may be much longer than that.",
        "misconceptionId": "G8-COMPARE:d4-A"
      },
      {
        "text": "\\(12\\) cm",
        "correct": false,
        "feedback": "Chose \\(12\\) cm. Stopped after finding the unequal sides, \\(38 − 7 − 7 = 24\\) and \\(24 ÷ 2 = 12\\), and offered \\(12\\) as the diagonal. That is the length of CB and CD, not the most that AC can be.",
        "misconceptionId": "G8-CONSTRUCT:d4-B"
      },
      {
        "text": "\\(18\\) cm",
        "correct": true,
        "feedback": "Correct. A kite has two pairs of equal adjacent sides, so \\(CB = CD\\) = \\((38 − 7 − 7) ÷ 2 = 12\\) cm. The diagonal AC splits the kite into triangles ABC and ADC, which are the same, and in triangle ABC the side AC must be less than \\(7 + 12 = 19\\). The greatest whole length is \\(18\\) cm."
      },
      {
        "text": "\\(19\\) cm",
        "correct": false,
        "feedback": "Chose \\(19\\) cm. Took the sum, \\(7 + 12 = 19\\), as the greatest length, but a diagonal of \\(19\\) cm would lie flat along AB and BC and make no triangle. It must be less than \\(19\\) cm.",
        "misconceptionId": "G8-COMPARE:d4-D"
      }
    ],
    "backward": "Stage 8 8Gg.01, a kite has two pairs of equal adjacent sides; the perimeter step and the limit on a diagonal are extended here beyond Stage 9; no Stage 7, \\(8\\) or \\(9\\) objective covers whether given data can form a quadrilateral.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-COMPARE:d4-A",
        "description": "Chose \\(5\\) cm",
        "rootCause": "Values Not Actually Compared — Found \\(CB = CD = 12\\) cm but then gave the lower limit, \\(12 − 7 = 5\\), as the greatest length.",
        "remediation": "The diagonal must be more than \\(5\\) cm, and it may be much longer than that."
      },
      {
        "misconceptionId": "G8-CONSTRUCT:d4-B",
        "description": "Chose \\(12\\) cm",
        "rootCause": "Construction Step Misused (Compass Arcs on an Angle) — Stopped after finding the unequal sides, \\(38 − 7 − 7 = 24\\) and \\(24 ÷ 2 = 12\\), and offered \\(12\\) as the diagonal.",
        "remediation": "That is the length of CB and CD, not the most that AC can be."
      },
      {
        "misconceptionId": "G8-COMPARE:d4-D",
        "description": "Chose \\(19\\) cm",
        "rootCause": "Values Not Actually Compared — Took the sum, \\(7 + 12 = 19\\), as the greatest length, but a diagonal of \\(19\\) cm would lie flat along AB and BC and make no triangle.",
        "remediation": "It must be less than \\(19\\) cm."
      }
    ]
  },
  {
    "itemId": "d5",
    "order": 5,
    "cluster": "C5",
    "clusterName": "Constructions, described",
    "question": "Quadrilateral ABCD is drawn in the steps below, and \\(\\angle BCD = 80^{\\circ}\\). Find ∠CDA. Step 1: Draw \\(AB = 7\\) cm. Step 2: At A build two \\(60^{\\circ}\\) angles side by side on AB with arcs, and let AD lie along the outer ray. Step 3: At B draw a perpendicular to AB, and let BC lie along it. Step 4: Draw CD to meet AD at D.",
    "options": [
      {
        "text": "\\(130^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(130^{\\circ}\\). Took the two \\(60^{\\circ}\\) angles at A as one \\(60^{\\circ}\\) angle, so \\(\\angle DAB = 60^{\\circ}\\), and then \\(360^{\\circ} − 60^{\\circ} − 90^{\\circ} − 80^{\\circ} = 130^{\\circ}\\). The two angles side by side make \\(\\angle DAB = 120^{\\circ}\\).",
        "misconceptionId": "G8-OPPOSITE:d5-A"
      },
      {
        "text": "\\(160^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(160^{\\circ}\\). Left out the right angle at B and used \\(360^{\\circ} − 120^{\\circ} − 80^{\\circ} = 160^{\\circ}\\). The four angles are \\(120^{\\circ}\\), \\(90^{\\circ}\\), \\(80^{\\circ}\\) and ∠CDA, and all four are needed.",
        "misconceptionId": "G8-INCOMPLETE:d5-B"
      },
      {
        "text": "\\(70^{\\circ}\\)",
        "correct": true,
        "feedback": "Correct. \\(\\angle DAB = 60^{\\circ} + 60^{\\circ} = 120^{\\circ}\\) and \\(\\angle ABC = 90^{\\circ}\\), so \\(\\angle CDA = 360^{\\circ} − 120^{\\circ} − 90^{\\circ} − 80^{\\circ} = 70^{\\circ}\\)."
      },
      {
        "text": "\\(100^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(100^{\\circ}\\). Took the perpendicular at B as built from a \\(60^{\\circ}\\) angle, so \\(\\angle ABC = 60^{\\circ}\\), and then \\(360^{\\circ} − 120^{\\circ} − 60^{\\circ} − 80^{\\circ} = 100^{\\circ}\\). A perpendicular makes \\(\\angle ABC = 90^{\\circ}\\).",
        "misconceptionId": "G8-OTHER:d5-D"
      }
    ],
    "backward": "Stage 9 Chapter 5 for the compass angles of \\(60^{\\circ}\\) and \\(90^{\\circ}\\); Stage 7 7Gg.11 for the angles of a quadrilateral summing to \\(360^{\\circ}\\).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-OPPOSITE:d5-A",
        "description": "Chose \\(130^{\\circ}\\)",
        "rootCause": "Opposite and Neighbouring Angles Confused (Crossing Lines) — Took the two \\(60^{\\circ}\\) angles at A as one \\(60^{\\circ}\\) angle, so \\(\\angle DAB = 60^{\\circ}\\), and then \\(360^{\\circ} − 60^{\\circ} − 90^{\\circ} − 80^{\\circ} = 130^{\\circ}\\).",
        "remediation": "The two angles side by side make \\(\\angle DAB = 120^{\\circ}\\)."
      },
      {
        "misconceptionId": "G8-INCOMPLETE:d5-B",
        "description": "Chose \\(160^{\\circ}\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Left out the right angle at B and used \\(360^{\\circ} − 120^{\\circ} − 80^{\\circ} = 160^{\\circ}\\).",
        "remediation": "The four angles are \\(120^{\\circ}\\), \\(90^{\\circ}\\), \\(80^{\\circ}\\) and ∠CDA, and all four are needed."
      },
      {
        "misconceptionId": "G8-OTHER:d5-D",
        "description": "Chose \\(100^{\\circ}\\)",
        "rootCause": "Not Yet Grouped (Grade 8) — Took the perpendicular at B as built from a \\(60^{\\circ}\\) angle, so \\(\\angle ABC = 60^{\\circ}\\), and then \\(360^{\\circ} − 120^{\\circ} − 60^{\\circ} − 80^{\\circ} = 100^{\\circ}\\).",
        "remediation": "A perpendicular makes \\(\\angle ABC = 90^{\\circ}\\)."
      }
    ]
  },
  {
    "itemId": "d6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Congruent, similar and symmetric quadrilaterals",
    "question": "In the figure, a half-turn about O takes A onto C and B onto D. ∠BAD = \\((3x + 10)\\)° and ∠BCD = \\((5x − 40)\\)°. Find ∠ABC.<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 314.339 238.973\" width=\"314.339\" height=\"238.973\" role=\"img\" aria-label=\"A polygon ABCD with four sides; a dot at the centre marked O, with a dashed line from O to A and another to C and an arc between them marked 180°.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A polygon ABCD with four sides; a dot at the centre marked O, with a dashed line from O to A and another to C and an arc between them marked 180°.</title>\n<polygon class=\"shape\" data-names=\"ABCD\" points=\"75.285,163.888 231.285,163.888 239.054,75.085 83.054,75.085\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<line class=\"rot-ray\" x1=\"157.169\" y1=\"119.486\" x2=\"75.285\" y2=\"163.888\" stroke=\"#bb7125\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<line class=\"rot-ray\" x1=\"157.169\" y1=\"119.486\" x2=\"239.054\" y2=\"75.085\" stroke=\"#bb7125\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<path class=\"rot-arc\" d=\"M 143.456 126.923 A 15.6 15.6 0 0 0 170.883 112.05\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2.4\"/>\n<circle class=\"rot-centre\" cx=\"157.169\" cy=\"119.486\" r=\"3.5\" fill=\"#1f2937\"/>\n<text class=\"rot-label\" x=\"174.132\" y=\"150.769\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">180°</text>\n<text class=\"vertex\" x=\"150.972\" y=\"108.058\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">O</text>\n<text class=\"vertex\" x=\"65.7\" y=\"172.671\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">A</text>\n<text class=\"vertex\" x=\"240.067\" y=\"173.473\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">B</text>\n<text class=\"vertex\" x=\"248.639\" y=\"66.302\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">C</text>\n<text class=\"vertex\" x=\"74.271\" y=\"65.5\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">D</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(95^{\\circ}\\)",
        "correct": true,
        "feedback": "Correct. The half-turn takes A onto C, so \\(\\angle BAD = \\angle BCD\\) and \\(3x + 10 = 5x − 40\\), so \\(50 = 2x\\) and \\(x = 25\\). Then \\(\\angle BAD = 3 × 25 + 10 = 85^{\\circ}\\) and \\(\\angle BCD = 85^{\\circ}\\). B and D also swap, so \\(\\angle ABC = \\angle CDA\\) and \\(360^{\\circ} − 85^{\\circ} − 85^{\\circ} = 190^{\\circ}\\), so \\(\\angle ABC = 190^{\\circ} ÷ 2 = 95^{\\circ}\\)."
      },
      {
        "text": "\\(125^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(125^{\\circ}\\). Solved \\(3x + 10 = 5x − 40\\) by taking \\(40 − 10 = 30\\), which gives \\(x = 15\\), \\(\\angle BAD = 55^{\\circ}\\) and \\(180^{\\circ} − 55^{\\circ} = 125^{\\circ}\\). The terms add: \\(10 + 40 = 50\\), so \\(2x = 50\\), \\(x = 25\\) and \\(\\angle ABC = 95^{\\circ}\\).",
        "misconceptionId": "G8-OTHER:d6-B"
      },
      {
        "text": "\\(25^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(25^{\\circ}\\). Solved the equation correctly, \\(2x = 50\\), and gave \\(x\\) as the angle. \\(x\\) is only the unknown. \\(\\angle BAD = 3 × 25 + 10 = 85^{\\circ}\\), so \\(\\angle ABC = 95^{\\circ}\\).",
        "misconceptionId": "G8-XNOTANGLE:d6-C"
      },
      {
        "text": "\\(85^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(85^{\\circ}\\). Found \\(x = 25\\) and \\(\\angle BAD = 3 × 25 + 10 = 85^{\\circ}\\), and stopped there. ∠BAD is not the angle asked: ∠ABC = \\((360^{\\circ} − 85^{\\circ} − 85^{\\circ}) ÷ 2 = 95^{\\circ}\\).",
        "misconceptionId": "G8-QUADANGLE:d6-D"
      }
    ],
    "backward": "Stage 7 7Gg.11, the angles of a quadrilateral sum to \\(360^{\\circ}\\); equal angles from a half-turn symmetry is extended here beyond Stage 9, as no Stage 7, \\(8\\) or \\(9\\) objective covers point symmetry.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-OTHER:d6-B",
        "description": "Chose \\(125^{\\circ}\\)",
        "rootCause": "Not Yet Grouped (Grade 8) — Solved \\(3x + 10 = 5x − 40\\) by taking \\(40 − 10 = 30\\), which gives \\(x = 15\\), \\(\\angle BAD = 55^{\\circ}\\) and \\(180^{\\circ} − 55^{\\circ} = 125^{\\circ}\\).",
        "remediation": "The terms add: \\(10 + 40 = 50\\), so \\(2x = 50\\), \\(x = 25\\) and \\(\\angle ABC = 95^{\\circ}\\)."
      },
      {
        "misconceptionId": "G8-XNOTANGLE:d6-C",
        "description": "Chose \\(25^{\\circ}\\)",
        "rootCause": "Wrong Value Reported (Solved for x Only) — Solved the equation correctly, \\(2x = 50\\), and gave \\(x\\) as the angle.",
        "remediation": "\\(x\\) is only the unknown. \\(\\angle BAD = 3 × 25 + 10 = 85^{\\circ}\\), so \\(\\angle ABC = 95^{\\circ}\\)."
      },
      {
        "misconceptionId": "G8-QUADANGLE:d6-D",
        "description": "Chose \\(85^{\\circ}\\)",
        "rootCause": "Quadrilateral Angle Sum Misused (Equal Angles and 360) — Found \\(x = 25\\) and \\(\\angle BAD = 3 × 25 + 10 = 85^{\\circ}\\), and stopped there. ∠BAD is not the angle asked: ∠ABC = \\((360^{\\circ} − 85^{\\circ} − 85^{\\circ}) ÷ 2 = 95^{\\circ}\\).",
        "remediation": "The angles of a quadrilateral add to 360°. Use the equal angles a shape has (kite, rhombus, parallelogram), then take the known angles from 360°."
      }
    ]
  },
  {
    "itemId": "d7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Family and hierarchy",
    "question": "Which ONE of a rectangle KLMN, a rhombus PQRS, a kite TUVW and an isosceles trapezium XYZA can have angles, in order around it, of \\(70^{\\circ}\\), \\(70^{\\circ}\\), \\(110^{\\circ}\\) and \\(110^{\\circ}\\)?",
    "options": [
      {
        "text": "kite TUVW",
        "correct": false,
        "feedback": "Chose kite TUVW. Took the two equal neighbouring angles as the equal pair of a kite. A kite's equal angles are opposite each other, and here the opposite angles are \\(70^{\\circ}\\) and \\(110^{\\circ}\\), so no kite fits.",
        "misconceptionId": "G8-QUADNAME:d7-A"
      },
      {
        "text": "isosceles trapezium XYZA",
        "correct": true,
        "feedback": "Correct. The angles add up: \\(70^{\\circ} + 70^{\\circ} = 140^{\\circ}\\), \\(110^{\\circ} + 110^{\\circ} = 220^{\\circ}\\), and \\(140^{\\circ} + 220^{\\circ} = 360^{\\circ}\\). Opposite angles are \\(70^{\\circ}\\) and \\(110^{\\circ}\\), not equal, so the figure is not a rectangle, rhombus or kite. Neighbouring angles \\(70^{\\circ} + 110^{\\circ} = 180^{\\circ}\\), so one pair of sides is parallel, and the equal base angles fit an isosceles trapezium."
      },
      {
        "text": "rhombus PQRS",
        "correct": false,
        "feedback": "Chose rhombus PQRS. Matched the two pairs of equal angles to a rhombus. A rhombus has equal opposite angles, but here the opposite angles are \\(70^{\\circ}\\) and \\(110^{\\circ}\\), so a rhombus does not fit.",
        "misconceptionId": "G8-QUADNAME:d7-C"
      },
      {
        "text": "rectangle KLMN",
        "correct": false,
        "feedback": "Chose rectangle KLMN. Read the pairs of equal angles as right angles. The angles \\(70^{\\circ}\\) and \\(110^{\\circ}\\) are not \\(90^{\\circ}\\), and a rectangle needs all four angles to be \\(90^{\\circ}\\), so it does not fit.",
        "misconceptionId": "G8-QUADNAME:d7-D"
      }
    ],
    "backward": "Stage 8 8Gg.01, the hierarchy of quadrilaterals; Stage 7 7Gg.11, the angles of a quadrilateral add to \\(360^{\\circ}\\); Stage 7 7Gg.13, co-interior angles add to \\(180^{\\circ}\\).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-QUADNAME:d7-A",
        "description": "Chose kite TUVW",
        "rootCause": "Quadrilateral Named From the Wrong Property (Parallel and Equal Sides) — Took the two equal neighbouring angles as the equal pair of a kite.",
        "remediation": "A kite's equal angles are opposite each other, and here the opposite angles are \\(70^{\\circ}\\) and \\(110^{\\circ}\\), so no kite fits."
      },
      {
        "misconceptionId": "G8-QUADNAME:d7-C",
        "description": "Chose rhombus PQRS",
        "rootCause": "Quadrilateral Named From the Wrong Property (Parallel and Equal Sides) — Matched the two pairs of equal angles to a rhombus.",
        "remediation": "A rhombus has equal opposite angles, but here the opposite angles are \\(70^{\\circ}\\) and \\(110^{\\circ}\\), so a rhombus does not fit."
      },
      {
        "misconceptionId": "G8-QUADNAME:d7-D",
        "description": "Chose rectangle KLMN",
        "rootCause": "Quadrilateral Named From the Wrong Property (Parallel and Equal Sides) — Read the pairs of equal angles as right angles.",
        "remediation": "The angles \\(70^{\\circ}\\) and \\(110^{\\circ}\\) are not \\(90^{\\circ}\\), and a rectangle needs all four angles to be \\(90^{\\circ}\\), so it does not fit."
      }
    ]
  },
  {
    "itemId": "d8",
    "order": 8,
    "cluster": "C2",
    "clusterName": "Angles and sides",
    "question": "PQRS is an enlargement of the parallelogram ABCD in the figure, with scale factor \\(2\\). What is the perimeter of PQRS?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 355.449 259.177\" width=\"355.449\" height=\"259.177\" role=\"img\" aria-label=\"A quadrilateral ABCD; sides labelled: AB is 6 cm; BC is 4 cm.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A quadrilateral ABCD; sides labelled: AB is 6 cm; BC is 4 cm.</title>\n<polygon class=\"quad\" data-names=\"ABCD\" points=\"76.349,173.877 232.349,173.877 267.919,76.149 111.919,76.149\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<text class=\"side-label\" x=\"154.349\" y=\"193.677\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">6 cm</text>\n<text class=\"side-label\" x=\"279.459\" y=\"135.686\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">4 cm</text>\n<text class=\"vertex\" x=\"65.7\" y=\"181.334\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">A</text>\n<text class=\"vertex\" x=\"239.805\" y=\"184.526\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">B</text>\n<text class=\"vertex\" x=\"278.568\" y=\"68.692\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">C</text>\n<text class=\"vertex\" x=\"104.463\" y=\"65.5\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">D</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(20\\) cm",
        "correct": false,
        "feedback": "Chose \\(20\\) cm. Found the perimeter of ABCD, \\(2 × (6 + 4) = 20\\) cm, and did not enlarge it. PQRS has every length doubled, so its perimeter is \\(2 × 20 = 40\\) cm.",
        "misconceptionId": "G8-AREAPERIM:d8-A"
      },
      {
        "text": "\\(28\\) cm",
        "correct": false,
        "feedback": "Chose \\(28\\) cm. Added the scale factor to each side, so \\(PQ = 8\\) cm and \\(QR = 6\\) cm, giving \\(2 × (8 + 6) = 28\\) cm. An enlargement multiplies lengths: \\(PQ = 12\\) cm, \\(QR = 8\\) cm, and the perimeter is \\(40\\) cm.",
        "misconceptionId": "G8-FACTORS:d8-B"
      },
      {
        "text": "\\(32\\) cm",
        "correct": false,
        "feedback": "Chose \\(32\\) cm. Doubled only AB, so \\(PQ = 12\\) cm and \\(QR = 4\\) cm, and added \\(2 × (12 + 4) = 32\\) cm. Every side is doubled, \\(QR = 8\\) cm, and \\(2 × (12 + 8) = 40\\) cm.",
        "misconceptionId": "G8-INCOMPLETE:d8-C"
      },
      {
        "text": "\\(40\\) cm",
        "correct": true,
        "feedback": "Correct. The sides of PQRS are \\(2 × 6 = 12\\) cm and \\(2 × 4 = 8\\) cm, and opposite sides are equal, so the perimeter is \\(2 × (12 + 8) = 40\\) cm."
      }
    ],
    "backward": "Stage 7 7Gp.06, enlargement by a whole-number scale factor; Stage 8 8Gg.01, a parallelogram has equal opposite sides.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-AREAPERIM:d8-A",
        "description": "Chose \\(20\\) cm",
        "rootCause": "Area and Perimeter Confused — Found the perimeter of ABCD, \\(2 × (6 + 4) = 20\\) cm, and did not enlarge it.",
        "remediation": "PQRS has every length doubled, so its perimeter is \\(2 × 20 = 40\\) cm."
      },
      {
        "misconceptionId": "G8-FACTORS:d8-B",
        "description": "Chose \\(28\\) cm",
        "rootCause": "Factor Left Off the List (or a Non-factor Added) — Added the scale factor to each side, so \\(PQ = 8\\) cm and \\(QR = 6\\) cm, giving \\(2 × (8 + 6) = 28\\) cm.",
        "remediation": "An enlargement multiplies lengths: \\(PQ = 12\\) cm, \\(QR = 8\\) cm, and the perimeter is \\(40\\) cm."
      },
      {
        "misconceptionId": "G8-INCOMPLETE:d8-C",
        "description": "Chose \\(32\\) cm",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Doubled only AB, so \\(PQ = 12\\) cm and \\(QR = 4\\) cm, and added \\(2 × (12 + 4) = 32\\) cm.",
        "remediation": "Every side is doubled, \\(QR = 8\\) cm, and \\(2 × (12 + 8) = 40\\) cm."
      }
    ]
  },
  {
    "itemId": "d9",
    "order": 9,
    "cluster": "C3",
    "clusterName": "Diagonals",
    "question": "In the figure, ABCD is a rectangle whose diagonals meet at O, and \\(\\angle CAB = 31^{\\circ}\\). Find ∠BOC.<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 305.785 243.119\" width=\"305.785\" height=\"243.119\" role=\"img\" aria-label=\"A quadrilateral ABCD; dashed diagonals AC and BD.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A quadrilateral ABCD; dashed diagonals AC and BD.</title>\n<polygon class=\"quad\" data-names=\"ABCD\" points=\"74.892,168.427 230.892,168.427 230.892,74.692 74.892,74.692\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<line class=\"diagonal\" x1=\"74.892\" y1=\"168.427\" x2=\"230.892\" y2=\"74.692\" stroke=\"#bb7125\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<line class=\"diagonal\" x1=\"230.892\" y1=\"168.427\" x2=\"74.892\" y2=\"74.692\" stroke=\"#bb7125\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<text class=\"vertex\" x=\"65.7\" y=\"177.619\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">A</text>\n<text class=\"vertex\" x=\"240.085\" y=\"177.619\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">B</text>\n<text class=\"vertex\" x=\"240.085\" y=\"65.5\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">C</text>\n<text class=\"vertex\" x=\"65.7\" y=\"65.5\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">D</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(31^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(31^{\\circ}\\). Gave the angle in the question, \\(\\angle CAB = 31^{\\circ}\\), as ∠BOC. That angle is at A, and ∠BOC is where the diagonals cross, so it takes the working \\(\\angle BOC = 31^{\\circ} + 31^{\\circ} = 62^{\\circ}\\).",
        "misconceptionId": "G8-OPPOSITE:d9-A"
      },
      {
        "text": "\\(90^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(90^{\\circ}\\). Took a rectangle's diagonals as perpendicular, so \\(\\angle BOC = 90^{\\circ}\\). A rectangle's diagonals cross at right angles only if it is a square, and here \\(\\angle BOC = 62^{\\circ}\\).",
        "misconceptionId": "G8-QUADNAME:d9-B"
      },
      {
        "text": "\\(118^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(118^{\\circ}\\). Found \\(\\angle AOB = 180^{\\circ} − 31^{\\circ} − 31^{\\circ} = 118^{\\circ}\\) and gave it as ∠BOC. The angle ∠BOC is on a straight line with ∠AOB, so \\(\\angle BOC = 180^{\\circ} − 118^{\\circ} = 62^{\\circ}\\).",
        "misconceptionId": "G8-XNOTANGLE:d9-C"
      },
      {
        "text": "\\(62^{\\circ}\\)",
        "correct": true,
        "feedback": "Correct. The diagonals of a rectangle are equal and bisect each other, so \\(OA = OB\\) and \\(\\angle OBA = \\angle OAB = 31^{\\circ}\\). In triangle AOB, \\(\\angle AOB = 180^{\\circ} − 31^{\\circ} − 31^{\\circ} = 118^{\\circ}\\), and \\(\\angle BOC = 180^{\\circ} − 118^{\\circ} = 62^{\\circ}\\)."
      }
    ],
    "backward": "Stage 8 8Gg.01 covers the equal, bisecting diagonals of a rectangle; Stage 7 7Gg.13 covers angles on a straight line; extended here beyond Stage 9; no Stage 7, \\(8\\) or \\(9\\) objective covers the equal base angles of an isosceles triangle.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-OPPOSITE:d9-A",
        "description": "Chose \\(31^{\\circ}\\)",
        "rootCause": "Opposite and Neighbouring Angles Confused (Crossing Lines) — Gave the angle in the question, \\(\\angle CAB = 31^{\\circ}\\), as ∠BOC.",
        "remediation": "That angle is at A, and ∠BOC is where the diagonals cross, so it takes the working \\(\\angle BOC = 31^{\\circ} + 31^{\\circ} = 62^{\\circ}\\)."
      },
      {
        "misconceptionId": "G8-QUADNAME:d9-B",
        "description": "Chose \\(90^{\\circ}\\)",
        "rootCause": "Quadrilateral Named From the Wrong Property (Parallel and Equal Sides) — Took a rectangle's diagonals as perpendicular, so \\(\\angle BOC = 90^{\\circ}\\).",
        "remediation": "A rectangle's diagonals cross at right angles only if it is a square, and here \\(\\angle BOC = 62^{\\circ}\\)."
      },
      {
        "misconceptionId": "G8-XNOTANGLE:d9-C",
        "description": "Chose \\(118^{\\circ}\\)",
        "rootCause": "Wrong Value Reported (Solved for x Only) — Found \\(\\angle AOB = 180^{\\circ} − 31^{\\circ} − 31^{\\circ} = 118^{\\circ}\\) and gave it as ∠BOC.",
        "remediation": "The angle ∠BOC is on a straight line with ∠AOB, so \\(\\angle BOC = 180^{\\circ} − 118^{\\circ} = 62^{\\circ}\\)."
      }
    ]
  },
  {
    "itemId": "d10",
    "order": 10,
    "cluster": "C4",
    "clusterName": "How many measurements fix a quadrilateral",
    "question": "A student will construct quadrilateral ABCD step by step, with arcs, from one of four sets of five measurements. Which set does NOT lead to exactly one quadrilateral?",
    "options": [
      {
        "text": "\\(AB = 5\\) cm, \\(BC = 6\\) cm, \\(CD = 4\\) cm, \\(\\angle ABC = 90^{\\circ}\\) and \\(\\angle BCD = 100^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(AB = 5\\) cm, \\(BC = 6\\) cm, \\(CD = 4\\) cm, \\(\\angle ABC = 90^{\\circ}\\) and \\(\\angle BCD = 100^{\\circ}\\). Took three sides and two angles as too few to fix a figure. The two angles lie between the sides in turn, so B, C, A and D are drawn one after another, and the set fixes ABCD.",
        "misconceptionId": "G8-AREAPERIM:d10-A"
      },
      {
        "text": "\\(AB = 6\\) cm, \\(BC = 7\\) cm, \\(CD = 5\\) cm, \\(AC = 9\\) cm and \\(BD = 10\\) cm",
        "correct": false,
        "feedback": "Chose \\(AB = 6\\) cm, \\(BC = 7\\) cm, \\(CD = 5\\) cm, \\(AC = 9\\) cm and \\(BD = 10\\) cm. Took two diagonals as one too many. Triangle ABC has sides \\(6\\), \\(7\\) and \\(9\\) and triangle BCD has sides \\(7\\), \\(5\\) and \\(10\\), and \\(6 + 7 = 13\\) and \\(7 + 5 = 12\\) beat \\(9\\) and \\(10\\), so the set fixes ABCD.",
        "misconceptionId": "G8-COUNT:d10-B"
      },
      {
        "text": "\\(AB = 8\\) cm, \\(BC = 5\\) cm, \\(CD = 6\\) cm, \\(DA = 4\\) cm and \\(AC = 14\\) cm",
        "correct": true,
        "feedback": "Correct. To build triangle ABC on \\(AC = 14\\) cm, the arcs of \\(8\\) cm about A and \\(5\\) cm about C must meet, but \\(8 + 5 = 13\\) is less than \\(14\\), so they miss and the construction fails. No quadrilateral exists, so the set does not give exactly one. The other sets build."
      },
      {
        "text": "\\(AB = 6\\) cm, \\(BC = 7\\) cm, \\(\\angle DAB = 90^{\\circ}\\), \\(\\angle ABC = 100^{\\circ}\\) and \\(\\angle BCD = 80^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(AB = 6\\) cm, \\(BC = 7\\) cm, \\(\\angle DAB = 90^{\\circ}\\), \\(\\angle ABC = 100^{\\circ}\\) and \\(\\angle BCD = 80^{\\circ}\\). Took three angles as leaving the size free. Two adjacent sides are given as well, so the arcs and rays meet at one point D, and the set fixes ABCD.",
        "misconceptionId": "G8-ANGLESUM:d10-D"
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 7, \\(8\\) or \\(9\\) objective covers how many measurements fix a quadrilateral or its construction.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-AREAPERIM:d10-A",
        "description": "Chose \\(AB = 5\\) cm, \\(BC = 6\\) cm, \\(CD = 4\\) cm, \\(\\angle ABC = 90^{\\circ}\\) and \\(\\angle BCD = 100^{\\circ}\\)",
        "rootCause": "Area and Perimeter Confused — Took three sides and two angles as too few to fix a figure.",
        "remediation": "The two angles lie between the sides in turn, so B, C, A and D are drawn one after another, and the set fixes ABCD."
      },
      {
        "misconceptionId": "G8-COUNT:d10-B",
        "description": "Chose \\(AB = 6\\) cm, \\(BC = 7\\) cm, \\(CD = 5\\) cm, \\(AC = 9\\) cm and \\(BD = 10\\) cm",
        "rootCause": "Counting Off-By-One — Took two diagonals as one too many.",
        "remediation": "Triangle ABC has sides \\(6\\), \\(7\\) and \\(9\\) and triangle BCD has sides \\(7\\), \\(5\\) and \\(10\\), and \\(6 + 7 = 13\\) and \\(7 + 5 = 12\\) beat \\(9\\) and \\(10\\), so the set fixes ABCD."
      },
      {
        "misconceptionId": "G8-ANGLESUM:d10-D",
        "description": "Chose \\(AB = 6\\) cm, \\(BC = 7\\) cm, \\(\\angle DAB = 90^{\\circ}\\), \\(\\angle ABC = 100^{\\circ}\\) and \\(\\angle BCD = 80^{\\circ}\\)",
        "rootCause": "Angle Total Used Wrongly (Line, Point, Triangle, Quadrilateral) — Took three angles as leaving the size free.",
        "remediation": "Two adjacent sides are given as well, so the arcs and rays meet at one point D, and the set fixes ABCD."
      }
    ]
  },
  {
    "itemId": "d11",
    "order": 11,
    "cluster": "C5",
    "clusterName": "Constructions, described",
    "question": "A quadrilateral ABCD is to have \\(AB = BC = 6\\) cm, \\(\\angle ABC = 60^{\\circ}\\), \\(CD = 4\\) cm and \\(DA = 11\\) cm. Steps \\(1\\) to \\(3\\) are done. Do the arcs of Step 4 meet, so that the construction fixes D? Step 1: Draw \\(AB = 6\\) cm. Step 2: At B build a \\(60^{\\circ}\\) angle with arcs and mark C with \\(BC = 6\\) cm. Step 3: Join AC. Step 4: With centre A radius \\(11\\) cm and centre C radius \\(4\\) cm draw arcs to meet at D.",
    "options": [
      {
        "text": "No: \\(AC = 6\\) cm, and \\(6\\) cm + \\(4\\) cm is less than \\(11\\) cm, so the arcs cannot meet",
        "correct": true,
        "feedback": "Correct. \\(AB = BC\\) and \\(\\angle ABC = 60^{\\circ}\\), so the other two angles are \\((180^{\\circ} − 60^{\\circ}) ÷ 2 = 60^{\\circ}\\) each and triangle ABC is equilateral, giving \\(AC = 6\\) cm. The arcs for D meet only if \\(6\\) cm + \\(4\\) cm is more than \\(11\\) cm, and \\(10\\) is less than \\(11\\)."
      },
      {
        "text": "Yes: \\(AC = 12\\) cm, and \\(4\\) cm + \\(11\\) cm is more than \\(12\\) cm, so the arcs meet",
        "correct": false,
        "feedback": "Chose Yes: \\(AC = 12\\) cm, and \\(4\\) cm + \\(11\\) cm is more than \\(12\\) cm, so the arcs meet. Added AB and BC to get AC, \\(6 + 6 = 12\\), but triangle ABC has equal sides AB and BC with a \\(60^{\\circ}\\) angle between them, so it is equilateral and \\(AC = 6\\) cm.",
        "misconceptionId": "G8-ORDER:d11-B"
      },
      {
        "text": "No: a \\(60^{\\circ}\\) angle at B is not enough to fix the position of C",
        "correct": false,
        "feedback": "Chose No: a \\(60^{\\circ}\\) angle at B is not enough to fix the position of C. Reached the right verdict from a false reason, because the angle at B and the length \\(BC = 6\\) cm fix C exactly, and the arcs fail for another reason.",
        "misconceptionId": "G8-VOLLAYER:d11-C"
      },
      {
        "text": "Yes: two arcs drawn from two points always meet",
        "correct": false,
        "feedback": "Chose Yes: two arcs drawn from two points always meet. Took any two arcs as certain to cross, but arcs meet only when the sum of the two radii is more than the distance between the centres, and here \\(4 + 6 = 10\\) is less than \\(11\\).",
        "misconceptionId": "G8-CIRCLE:d11-D"
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 7, \\(8\\) or \\(9\\) objective covers whether the arcs of a described construction meet.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-ORDER:d11-B",
        "description": "Chose Yes: \\(AC = 12\\) cm, and \\(4\\) cm + \\(11\\) cm is more than \\(12\\) cm, so the arcs meet",
        "rootCause": "Numbers Compared or Ordered Incorrectly — Added AB and BC to get AC, \\(6 + 6 = 12\\), but triangle ABC has equal sides AB and BC with a \\(60^{\\circ}\\) angle between them, so it is equilateral and \\(AC = 6\\) cm.",
        "remediation": "Compare the number of digits first, then the digits place by place from the left."
      },
      {
        "misconceptionId": "G8-VOLLAYER:d11-C",
        "description": "Chose No: a \\(60^{\\circ}\\) angle at B is not enough to fix the position of C",
        "rootCause": "Volume Found From Too Few Dimensions (Layers) — Reached the right verdict from a false reason, because the angle at B and the length \\(BC = 6\\) cm fix C exactly, and the arcs fail for another reason.",
        "remediation": "Volume = the base area × the height: one layer of cubes, then as many layers as the height."
      },
      {
        "misconceptionId": "G8-CIRCLE:d11-D",
        "description": "Chose Yes: two arcs drawn from two points always meet",
        "rootCause": "Circle Parts Confused (Radius, Diameter, Chord) — Took any two arcs as certain to cross, but arcs meet only when the sum of the two radii is more than the distance between the centres, and here \\(4 + 6 = 10\\) is less than \\(11\\).",
        "remediation": "A radius runs from the centre to the circle; a diameter goes right across through the centre and is twice the radius, the longest chord; a chord joins two points on the circle; a tangent touches it at one point."
      }
    ]
  },
  {
    "itemId": "d12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Congruent, similar and symmetric quadrilaterals",
    "question": "Rhombus ABCD, which is not a square, has side \\(4\\) cm. PQRS is similar to ABCD with scale factor \\(3\\). Which ONE of these statements about PQRS is true?",
    "options": [
      {
        "text": "PQRS has \\(2\\) lines of symmetry and a perimeter of \\(28\\) cm",
        "correct": false,
        "feedback": "Chose PQRS has \\(2\\) lines of symmetry and a perimeter of \\(28\\) cm. Added the scale factor to each side: \\(4 + 3 = 7\\) and \\(4 × 7 = 28\\), but similar figures multiply the sides, so each side is \\(4 × 3 = 12\\) cm and the perimeter is \\(4 × 12 = 48\\) cm.",
        "misconceptionId": "G8-AREAPERIM:d12-A"
      },
      {
        "text": "PQRS has \\(2\\) lines of symmetry and a perimeter of \\(48\\) cm",
        "correct": true,
        "feedback": "Correct. A rhombus has four equal sides, so ABCD has perimeter \\(4 × 4 = 16\\) cm and PQRS has \\(16 × 3 = 48\\) cm. A rhombus that is not a square has \\(2\\) lines of symmetry, and an enlargement keeps them."
      },
      {
        "text": "PQRS has \\(2\\) lines of symmetry and a perimeter of \\(16\\) cm",
        "correct": false,
        "feedback": "Chose PQRS has \\(2\\) lines of symmetry and a perimeter of \\(16\\) cm. Found the perimeter of ABCD and stopped: \\(4 × 4 = 16\\), but PQRS is \\(3\\) times as big, so its perimeter is \\(16 × 3 = 48\\) cm.",
        "misconceptionId": "G8-AREAPERIM:d12-C"
      },
      {
        "text": "PQRS has \\(4\\) lines of symmetry and a perimeter of \\(48\\) cm",
        "correct": false,
        "feedback": "Chose PQRS has \\(4\\) lines of symmetry and a perimeter of \\(48\\) cm. Gave the rhombus the lines of a square: only a square has \\(4\\), and a rhombus that is not a square has \\(2\\), which an enlargement keeps.",
        "misconceptionId": "G8-QUADNAME:d12-D"
      }
    ],
    "backward": "Stage 7 7Gg.10, lines of symmetry; Stage 7 7Gp.06 and Stage 8 8Gp.06, lengths after an enlargement.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-AREAPERIM:d12-A",
        "description": "Chose PQRS has \\(2\\) lines of symmetry and a perimeter of \\(28\\) cm",
        "rootCause": "Area and Perimeter Confused — Added the scale factor to each side: \\(4 + 3 = 7\\) and \\(4 × 7 = 28\\), but similar figures multiply the sides, so each side is \\(4 × 3 = 12\\) cm and the perimeter is \\(4 × 12 = 48\\) cm.",
        "remediation": "Perimeter is the distance round the edge, in cm or m. Area is the space inside, counted in squares, cm² or m²."
      },
      {
        "misconceptionId": "G8-AREAPERIM:d12-C",
        "description": "Chose PQRS has \\(2\\) lines of symmetry and a perimeter of \\(16\\) cm",
        "rootCause": "Area and Perimeter Confused — Found the perimeter of ABCD and stopped: \\(4 × 4 = 16\\), but PQRS is \\(3\\) times as big, so its perimeter is \\(16 × 3 = 48\\) cm.",
        "remediation": "Perimeter is the distance round the edge, in cm or m. Area is the space inside, counted in squares, cm² or m²."
      },
      {
        "misconceptionId": "G8-QUADNAME:d12-D",
        "description": "Chose PQRS has \\(4\\) lines of symmetry and a perimeter of \\(48\\) cm",
        "rootCause": "Quadrilateral Named From the Wrong Property (Parallel and Equal Sides) — Gave the rhombus the lines of a square: only a square has \\(4\\), and a rhombus that is not a square has \\(2\\), which an enlargement keeps.",
        "remediation": "Trapezium: exactly one pair of parallel sides. Parallelogram: two pairs. Rhombus: four equal sides. Rectangle: four right angles. Square: both. Kite: two pairs of equal sides next to each other."
      }
    ]
  },
  {
    "itemId": "d13",
    "order": 13,
    "cluster": "C1",
    "clusterName": "Family and hierarchy",
    "question": "Which ONE of these statements about quadrilaterals with a \\(70^{\\circ}\\) corner is NOT always true?",
    "options": [
      {
        "text": "In every rhombus with a \\(70^{\\circ}\\) corner, one diagonal makes \\(35^{\\circ}\\) with a side.",
        "correct": false,
        "feedback": "Chose In every rhombus with a \\(70^{\\circ}\\) corner, one diagonal makes \\(35^{\\circ}\\) with a side. Doubted that a diagonal halves the corner. A diagonal of a rhombus bisects the corner it joins, so the diagonal from the \\(70^{\\circ}\\) corner makes \\(70^{\\circ} ÷ 2 = 35^{\\circ}\\) with a side, and the statement is always true.",
        "misconceptionId": "G8-LINESYM:d13-A"
      },
      {
        "text": "In every parallelogram with a \\(70^{\\circ}\\) corner, two corners are \\(110^{\\circ}\\).",
        "correct": false,
        "feedback": "Chose In every parallelogram with a \\(70^{\\circ}\\) corner, two corners are \\(110^{\\circ}\\). Forgot that neighbouring corners add to \\(180^{\\circ}\\). The two neighbours of the \\(70^{\\circ}\\) corner are \\(180^{\\circ} − 70^{\\circ} = 110^{\\circ}\\) each, so two corners are \\(110^{\\circ}\\) every time.",
        "misconceptionId": "G8-POLYNAME:d13-B"
      },
      {
        "text": "In every kite with a \\(70^{\\circ}\\) corner, the opposite corner is also \\(70^{\\circ}\\).",
        "correct": true,
        "feedback": "Correct. A kite's equal angles are the pair that is not between the equal sides. If the \\(70^{\\circ}\\) corner is in that pair, its opposite corner is \\(70^{\\circ}\\) too, but the \\(70^{\\circ}\\) corner may be the other kind. A kite with corners \\(70^{\\circ}\\), \\(100^{\\circ}\\), \\(90^{\\circ}\\) and \\(100^{\\circ}\\) has \\(70^{\\circ} + 100^{\\circ} = 170^{\\circ}\\), \\(170^{\\circ} + 90^{\\circ} = 260^{\\circ}\\) and \\(260^{\\circ} + 100^{\\circ} = 360^{\\circ}\\), and its corner opposite the \\(70^{\\circ}\\) corner is \\(90^{\\circ}\\)."
      },
      {
        "text": "In every isosceles trapezium with a \\(70^{\\circ}\\) corner, a second corner is also \\(70^{\\circ}\\).",
        "correct": false,
        "feedback": "Chose In every isosceles trapezium with a \\(70^{\\circ}\\) corner, a second corner is also \\(70^{\\circ}\\). Doubted that the base angles are equal. The equal legs give equal base angles, so the \\(70^{\\circ}\\) corner has a partner of \\(70^{\\circ}\\) at the other end of its parallel side, and the statement is always true.",
        "misconceptionId": "G8-PERIMEXPR:d13-D"
      }
    ],
    "backward": "Stage 8 8Gg.01, the hierarchy of quadrilaterals; Stage 7 7Gg.11, the angles of a quadrilateral add to \\(360^{\\circ}\\).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-LINESYM:d13-A",
        "description": "Chose In every rhombus with a \\(70^{\\circ}\\) corner, one diagonal makes \\(35^{\\circ}\\) with a side.",
        "rootCause": "Lines of Symmetry Miscounted (Folds That Match) — Doubted that a diagonal halves the corner.",
        "remediation": "A diagonal of a rhombus bisects the corner it joins, so the diagonal from the \\(70^{\\circ}\\) corner makes \\(70^{\\circ} ÷ 2 = 35^{\\circ}\\) with a side, and the statement is always true."
      },
      {
        "misconceptionId": "G8-POLYNAME:d13-B",
        "description": "Chose In every parallelogram with a \\(70^{\\circ}\\) corner, two corners are \\(110^{\\circ}\\).",
        "rootCause": "Polygon Named by the Wrong Number of Sides — Forgot that neighbouring corners add to \\(180^{\\circ}\\).",
        "remediation": "The two neighbours of the \\(70^{\\circ}\\) corner are \\(180^{\\circ} − 70^{\\circ} = 110^{\\circ}\\) each, so two corners are \\(110^{\\circ}\\) every time."
      },
      {
        "misconceptionId": "G8-PERIMEXPR:d13-D",
        "description": "Chose In every isosceles trapezium with a \\(70^{\\circ}\\) corner, a second corner is also \\(70^{\\circ}\\).",
        "rootCause": "Perimeter Built From the Wrong Number of Sides — Doubted that the base angles are equal.",
        "remediation": "The equal legs give equal base angles, so the \\(70^{\\circ}\\) corner has a partner of \\(70^{\\circ}\\) at the other end of its parallel side, and the statement is always true."
      }
    ]
  },
  {
    "itemId": "d14",
    "order": 14,
    "cluster": "C2",
    "clusterName": "Angles and sides",
    "question": "In kite ABCD, \\(AB = AD\\) and \\(CB = CD\\), \\(\\angle DAB = 70^{\\circ}\\) and \\(\\angle BCD = 90^{\\circ}\\). A learner finds ∠ABC. Which line contains the first mistake? Line \\(1\\): \\(\\angle ABC = \\angle CDA\\) Line \\(2\\): \\(\\angle ABC + \\angle CDA = 180^{\\circ} − 70^{\\circ} − 90^{\\circ} = 20^{\\circ}\\) Line \\(3\\): \\(\\angle ABC = 20^{\\circ} ÷ 2 = 10^{\\circ}\\) Line \\(4\\): \\(10^{\\circ} + 10^{\\circ} + 70^{\\circ} + 90^{\\circ} = 180^{\\circ}\\)",
    "options": [
      {
        "text": "Line \\(1\\) (\\(\\angle ABC = \\angle CDA\\))",
        "correct": false,
        "feedback": "Chose Line \\(1\\) (\\(\\angle ABC = \\angle CDA\\)). Doubted the equal angles, expecting the equal pair to be at A and C. A kite's equal angles lie between the unequal sides, which are ∠ABC and ∠CDA, so Line \\(1\\) is correct.",
        "misconceptionId": "G8-PAIRS:d14-A"
      },
      {
        "text": "Line \\(2\\) (\\(\\angle ABC + \\angle CDA = 180^{\\circ} − 70^{\\circ} − 90^{\\circ} = 20^{\\circ}\\))",
        "correct": true,
        "feedback": "Correct. Line \\(2\\) uses \\(180^{\\circ}\\), but the four angles of a quadrilateral total \\(360^{\\circ}\\): \\(\\angle ABC + \\angle CDA = 360^{\\circ} − 70^{\\circ} − 90^{\\circ} = 200^{\\circ}\\). Lines \\(3\\) and \\(4\\) follow from Line \\(2\\), so Line \\(2\\) is the first mistake, and \\(\\angle ABC = 200^{\\circ} ÷ 2 = 100^{\\circ}\\)."
      },
      {
        "text": "Line \\(3\\) (\\(\\angle ABC = 20^{\\circ} ÷ 2 = 10^{\\circ}\\))",
        "correct": false,
        "feedback": "Chose Line \\(3\\) (\\(\\angle ABC = 20^{\\circ} ÷ 2 = 10^{\\circ}\\)). Blamed the small angle \\(10^{\\circ}\\), but \\(20^{\\circ} ÷ 2 = 10^{\\circ}\\) is correct for the \\(20^{\\circ}\\) written in Line \\(2\\). The wrong total was already written in Line \\(2\\).",
        "misconceptionId": "G8-ARITH:d14-C"
      },
      {
        "text": "Line \\(4\\) (\\(10^{\\circ} + 10^{\\circ} + 70^{\\circ} + 90^{\\circ} = 180^{\\circ}\\))",
        "correct": false,
        "feedback": "Chose Line \\(4\\) (\\(10^{\\circ} + 10^{\\circ} + 70^{\\circ} + 90^{\\circ} = 180^{\\circ}\\)). Blamed the check because a quadrilateral should total \\(360^{\\circ}\\), but \\(10^{\\circ} + 10^{\\circ} + 70^{\\circ} + 90^{\\circ} = 180^{\\circ}\\) is added correctly. The \\(180^{\\circ}\\) came from the wrong total in Line \\(2\\).",
        "misconceptionId": "G8-QUADNAME:d14-D"
      }
    ],
    "backward": "Stage 7 7Gg.11, the angle sum of a quadrilateral; a kite's equal angles are extended here beyond Stage 9, as no Stage 7, \\(8\\) or \\(9\\) objective covers them.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-PAIRS:d14-A",
        "description": "Chose Line \\(1\\) (\\(\\angle ABC = \\angle CDA\\))",
        "rootCause": "Adding in a Good Order Not Used (Method Choice) — Doubted the equal angles, expecting the equal pair to be at A and C.",
        "remediation": "A kite's equal angles lie between the unequal sides, which are ∠ABC and ∠CDA, so Line \\(1\\) is correct."
      },
      {
        "misconceptionId": "G8-ARITH:d14-C",
        "description": "Chose Line \\(3\\) (\\(\\angle ABC = 20^{\\circ} ÷ 2 = 10^{\\circ}\\))",
        "rootCause": "Computation Error — Blamed the small angle \\(10^{\\circ}\\), but \\(20^{\\circ} ÷ 2 = 10^{\\circ}\\) is correct for the \\(20^{\\circ}\\) written in Line \\(2\\).",
        "remediation": "The wrong total was already written in Line \\(2\\)."
      },
      {
        "misconceptionId": "G8-QUADNAME:d14-D",
        "description": "Chose Line \\(4\\) (\\(10^{\\circ} + 10^{\\circ} + 70^{\\circ} + 90^{\\circ} = 180^{\\circ}\\))",
        "rootCause": "Quadrilateral Named From the Wrong Property (Parallel and Equal Sides) — Blamed the check because a quadrilateral should total \\(360^{\\circ}\\), but \\(10^{\\circ} + 10^{\\circ} + 70^{\\circ} + 90^{\\circ} = 180^{\\circ}\\) is added correctly.",
        "remediation": "The \\(180^{\\circ}\\) came from the wrong total in Line \\(2\\)."
      }
    ]
  },
  {
    "itemId": "d15",
    "order": 15,
    "cluster": "C3",
    "clusterName": "Diagonals",
    "question": "A diagonal property is one of these: equal diagonals, diagonals that bisect each other, diagonals at right angles, or diagonals that bisect the angles. Which ONE statement is NOT always true?",
    "options": [
      {
        "text": "A rectangle has every diagonal property that a rhombus has.",
        "correct": true,
        "feedback": "Correct. A rhombus's diagonals cross at right angles and bisect its angles, and a rectangle's diagonals do neither unless it is a square, so some rectangles lack a rhombus's properties."
      },
      {
        "text": "A square has every diagonal property that a rhombus has.",
        "correct": false,
        "feedback": "Chose A square has every diagonal property that a rhombus has. Doubted it because a square's diagonals are equal while a rhombus's are not, mixing up having a property with lacking one. A square is a rhombus, so it has all of a rhombus's diagonal properties.",
        "misconceptionId": "G8-QUADNAME:d15-B"
      },
      {
        "text": "A rhombus has every diagonal property that a kite has.",
        "correct": false,
        "feedback": "Chose A rhombus has every diagonal property that a kite has. Took the kite as a figure outside the rhombus family and doubted that they share a property. A rhombus is a kite, so it has the kite's perpendicular diagonals.",
        "misconceptionId": "G8-QUADNAME:d15-C"
      },
      {
        "text": "A square has every diagonal property that a rectangle has.",
        "correct": false,
        "feedback": "Chose A square has every diagonal property that a rectangle has. Doubted it because a square's diagonals also cross at right angles, as if extra properties took the old ones away. A square is a rectangle, so it keeps all of a rectangle's diagonal properties.",
        "misconceptionId": "G8-QUADNAME:d15-D"
      }
    ],
    "backward": "Stage 8 8Gg.01 covers the family tree and which properties each family has.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-QUADNAME:d15-B",
        "description": "Chose A square has every diagonal property that a rhombus has.",
        "rootCause": "Quadrilateral Named From the Wrong Property (Parallel and Equal Sides) — Doubted it because a square's diagonals are equal while a rhombus's are not, mixing up having a property with lacking one.",
        "remediation": "A square is a rhombus, so it has all of a rhombus's diagonal properties."
      },
      {
        "misconceptionId": "G8-QUADNAME:d15-C",
        "description": "Chose A rhombus has every diagonal property that a kite has.",
        "rootCause": "Quadrilateral Named From the Wrong Property (Parallel and Equal Sides) — Took the kite as a figure outside the rhombus family and doubted that they share a property.",
        "remediation": "A rhombus is a kite, so it has the kite's perpendicular diagonals."
      },
      {
        "misconceptionId": "G8-QUADNAME:d15-D",
        "description": "Chose A square has every diagonal property that a rectangle has.",
        "rootCause": "Quadrilateral Named From the Wrong Property (Parallel and Equal Sides) — Doubted it because a square's diagonals also cross at right angles, as if extra properties took the old ones away.",
        "remediation": "A square is a rectangle, so it keeps all of a rectangle's diagonal properties."
      }
    ]
  },
  {
    "itemId": "d16",
    "order": 16,
    "cluster": "C4",
    "clusterName": "How many measurements fix a quadrilateral",
    "question": "A student argues that \\(AB = 6\\) cm, \\(BC = 8\\) cm, \\(\\angle ABC = 80^{\\circ}\\), \\(\\angle BCD = 100^{\\circ}\\) and \\(\\angle CDA = 70^{\\circ}\\) fix one quadrilateral ABCD. Which line contains the first mistake? Line \\(1\\): ∠DAB is the fourth angle of ABCD Line \\(2\\): \\(\\angle DAB = 360^{\\circ} − 80^{\\circ} − 100^{\\circ} − 70^{\\circ} = 100^{\\circ}\\) Line \\(3\\): AB, BC and the angles at A, B and C are now known Line \\(4\\): Two adjacent sides and three angles fix one quadrilateral, so ABCD is fixed",
    "options": [
      {
        "text": "Line \\(1\\) (∠DAB is the fourth angle of ABCD)",
        "correct": false,
        "feedback": "Chose Line \\(1\\) (∠DAB is the fourth angle of ABCD). Doubted naming ∠DAB as the fourth angle, but the angles at B, C and D are given, so the one left is ∠DAB. The slip comes later, in the sum.",
        "misconceptionId": "G8-ARITH:d16-A"
      },
      {
        "text": "Line \\(4\\) (Two adjacent sides and three angles fix one quadrilateral, so ABCD is fixed)",
        "correct": false,
        "feedback": "Chose Line \\(4\\) (Two adjacent sides and three angles fix one quadrilateral, so ABCD is fixed). Doubted the rule, but two adjacent sides with three angles do fix a quadrilateral. The first mistake is the sum in Line \\(2\\).",
        "misconceptionId": "G8-QUADNAME:d16-B"
      },
      {
        "text": "Line \\(3\\) (AB, BC and the angles at A, B and C are now known)",
        "correct": false,
        "feedback": "Chose Line \\(3\\) (AB, BC and the angles at A, B and C are now known). Blamed saying the angles at A, B and C are known, but that follows from Line \\(2\\) as written. The first slip is the sum in Line \\(2\\).",
        "misconceptionId": "G8-ARITH:d16-C"
      },
      {
        "text": "Line \\(2\\) (\\(\\angle DAB = 360^{\\circ} − 80^{\\circ} − 100^{\\circ} − 70^{\\circ} = 100^{\\circ}\\))",
        "correct": true,
        "feedback": "Correct. The sum is the first mistake: \\(80^{\\circ} + 100^{\\circ} + 70^{\\circ} = 250^{\\circ}\\) and \\(360^{\\circ} − 250^{\\circ} = 110^{\\circ}\\), so \\(\\angle DAB = 110^{\\circ}\\), not \\(100^{\\circ}\\). Lines \\(3\\) and \\(4\\) follow from Line \\(2\\) as written, and two adjacent sides with three angles do fix a quadrilateral."
      }
    ],
    "backward": "Stage 7 7Gg.11 for the angle sum of a quadrilateral; that two adjacent sides and three angles fix one quadrilateral is extended here beyond Stage 9; no Stage 7, \\(8\\) or \\(9\\) objective covers it.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-ARITH:d16-A",
        "description": "Chose Line \\(1\\) (∠DAB is the fourth angle of ABCD)",
        "rootCause": "Computation Error — Doubted naming ∠DAB as the fourth angle, but the angles at B, C and D are given, so the one left is ∠DAB.",
        "remediation": "The slip comes later, in the sum."
      },
      {
        "misconceptionId": "G8-QUADNAME:d16-B",
        "description": "Chose Line \\(4\\) (Two adjacent sides and three angles fix one quadrilateral, so ABCD is fixed)",
        "rootCause": "Quadrilateral Named From the Wrong Property (Parallel and Equal Sides) — Doubted the rule, but two adjacent sides with three angles do fix a quadrilateral.",
        "remediation": "The first mistake is the sum in Line \\(2\\)."
      },
      {
        "misconceptionId": "G8-ARITH:d16-C",
        "description": "Chose Line \\(3\\) (AB, BC and the angles at A, B and C are now known)",
        "rootCause": "Computation Error — Blamed saying the angles at A, B and C are known, but that follows from Line \\(2\\) as written.",
        "remediation": "The first slip is the sum in Line \\(2\\)."
      }
    ]
  },
  {
    "itemId": "d17",
    "order": 17,
    "cluster": "C5",
    "clusterName": "Constructions, described",
    "question": "A rhombus ABCD with side \\(6\\) cm is built in the steps below. Which pair gives the length of diagonal AC and the size of ∠BAD? Step 1: Draw \\(BC = 6\\) cm. Step 2: With centres B and C and radius \\(6\\) cm draw arcs above BC meeting at A. Step 3: With centres A and C and radius \\(6\\) cm draw arcs meeting at D, on the other side of AC from B. Step 4: Join AB, CD and DA.",
    "options": [
      {
        "text": "\\(AC = 6\\) cm and \\(\\angle BAD = 120^{\\circ}\\)",
        "correct": true,
        "feedback": "Correct. Triangle ABC has \\(AB = BC = AC = 6\\) cm, so \\(AC = 6\\) cm and \\(\\angle ABC = 60^{\\circ}\\). Adjacent angles of a rhombus sum to \\(180^{\\circ}\\), so \\(\\angle BAD = 180^{\\circ} − 60^{\\circ} = 120^{\\circ}\\)."
      },
      {
        "text": "\\(AC = 6\\) cm and \\(\\angle BAD = 90^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(AC = 6\\) cm and \\(\\angle BAD = 90^{\\circ}\\). Took the \\(60^{\\circ}\\) angle of the equilateral triangle as a right angle, so that adjacent angles shared \\(180^{\\circ}\\) as \\(90^{\\circ}\\) each. \\(\\angle ABC = 60^{\\circ}\\) makes \\(\\angle BAD = 180^{\\circ} − 60^{\\circ} = 120^{\\circ}\\).",
        "misconceptionId": "G8-RIGHTASSUME:d17-B"
      },
      {
        "text": "\\(AC = 12\\) cm and \\(\\angle BAD = 120^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(AC = 12\\) cm and \\(\\angle BAD = 120^{\\circ}\\). Added the two sides BC and CD to get the diagonal, \\(6 + 6 = 12\\), but AC is the third side of triangle ABC, which has equal sides. \\(AC = 6\\) cm.",
        "misconceptionId": "G8-AREAPERIM:d17-C"
      },
      {
        "text": "\\(AC = 6\\) cm and \\(\\angle BAD = 60^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(AC = 6\\) cm and \\(\\angle BAD = 60^{\\circ}\\). Took the adjacent angle as equal to ∠ABC, but only opposite angles of a rhombus are equal. Adjacent angles sum to \\(180^{\\circ}\\), so \\(\\angle BAD = 180^{\\circ} − 60^{\\circ} = 120^{\\circ}\\).",
        "misconceptionId": "G8-QUADNAME:d17-D"
      }
    ],
    "backward": "Stage 7 7Gg.13 for co-interior angles summing to \\(180^{\\circ}\\); extended here beyond Stage 9; no Stage 7, \\(8\\) or \\(9\\) objective covers the construction of a rhombus from arcs.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-RIGHTASSUME:d17-B",
        "description": "Chose \\(AC = 6\\) cm and \\(\\angle BAD = 90^{\\circ}\\)",
        "rootCause": "Right Angle Taken Where None Is Given (Angle Total) — Took the \\(60^{\\circ}\\) angle of the equilateral triangle as a right angle, so that adjacent angles shared \\(180^{\\circ}\\) as \\(90^{\\circ}\\) each.",
        "remediation": "\\(\\angle ABC = 60^{\\circ}\\) makes \\(\\angle BAD = 180^{\\circ} − 60^{\\circ} = 120^{\\circ}\\)."
      },
      {
        "misconceptionId": "G8-AREAPERIM:d17-C",
        "description": "Chose \\(AC = 12\\) cm and \\(\\angle BAD = 120^{\\circ}\\)",
        "rootCause": "Area and Perimeter Confused — Added the two sides BC and CD to get the diagonal, \\(6 + 6 = 12\\), but AC is the third side of triangle ABC, which has equal sides.",
        "remediation": "\\(AC = 6\\) cm."
      },
      {
        "misconceptionId": "G8-QUADNAME:d17-D",
        "description": "Chose \\(AC = 6\\) cm and \\(\\angle BAD = 60^{\\circ}\\)",
        "rootCause": "Quadrilateral Named From the Wrong Property (Parallel and Equal Sides) — Took the adjacent angle as equal to ∠ABC, but only opposite angles of a rhombus are equal.",
        "remediation": "Adjacent angles sum to \\(180^{\\circ}\\), so \\(\\angle BAD = 180^{\\circ} − 60^{\\circ} = 120^{\\circ}\\)."
      }
    ]
  },
  {
    "itemId": "d18",
    "order": 18,
    "cluster": "C6",
    "clusterName": "Congruent, similar and symmetric quadrilaterals",
    "question": "Rhombus ABCD has side \\(14\\) cm, and its diagonals meet at O with \\(AO = 8\\) cm. Rhombus PQRS is similar to ABCD, with PR matching AC and \\(PR = 40\\) cm. What is the side of PQRS?",
    "options": [
      {
        "text": "\\(38\\) cm",
        "correct": false,
        "feedback": "Chose \\(38\\) cm. Found that the diagonal grew by \\(40 − 16 = 24\\) and added that to the side, \\(14 + 24 = 38\\), but similar figures grow by a scale factor and not by a fixed amount. The side is \\(14 × 5 ÷ 2 = 35\\) cm.",
        "misconceptionId": "G8-FACTORS:d18-A"
      },
      {
        "text": "\\(28\\) cm",
        "correct": false,
        "feedback": "Chose \\(28\\) cm. Read the ratio \\(2 : 5\\) and multiplied the side by the first number, \\(14 × 2 = 28\\), but the side must grow in the same ratio as the diagonal: \\(14 ÷ 2 × 5 = 35\\) cm.",
        "misconceptionId": "G8-OTHER:d18-B"
      },
      {
        "text": "\\(70\\) cm",
        "correct": false,
        "feedback": "Chose \\(70\\) cm. Took \\(AO = 8\\) cm as the whole diagonal, so the ratio was \\(8 : 40 = 1 : 5\\) and the side became \\(14 × 5 = 70\\). The diagonals bisect each other, so \\(AC = 2 × 8 = 16\\) cm and the ratio is \\(2 : 5\\), giving \\(35\\) cm.",
        "misconceptionId": "G8-BISECT:d18-C"
      },
      {
        "text": "\\(35\\) cm",
        "correct": true,
        "feedback": "Correct. The diagonals of a rhombus bisect each other, so \\(AC = 2 × 8 = 16\\) cm. Then AC : \\(PR = 16\\) : \\(40 = 2 : 5\\), and the sides are in the same ratio, so the side is \\(14 ÷ 2 × 5 = 35\\) cm."
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 7, \\(8\\) or \\(9\\) objective covers similar quadrilaterals.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-FACTORS:d18-A",
        "description": "Chose \\(38\\) cm",
        "rootCause": "Factor Left Off the List (or a Non-factor Added) — Found that the diagonal grew by \\(40 − 16 = 24\\) and added that to the side, \\(14 + 24 = 38\\), but similar figures grow by a scale factor and not by a fixed amount.",
        "remediation": "The side is \\(14 × 5 ÷ 2 = 35\\) cm."
      },
      {
        "misconceptionId": "G8-OTHER:d18-B",
        "description": "Chose \\(28\\) cm",
        "rootCause": "Not Yet Grouped (Grade 8) — Read the ratio \\(2 : 5\\) and multiplied the side by the first number, \\(14 × 2 = 28\\), but the side must grow in the same ratio as the diagonal: \\(14 ÷ 2 × 5 = 35\\) cm.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G8-BISECT:d18-C",
        "description": "Chose \\(70\\) cm",
        "rootCause": "Bisected Angle Halved or Doubled Wrongly (Angle Bisector) — Took \\(AO = 8\\) cm as the whole diagonal, so the ratio was \\(8 : 40 = 1 : 5\\) and the side became \\(14 × 5 = 70\\).",
        "remediation": "The diagonals bisect each other, so \\(AC = 2 × 8 = 16\\) cm and the ratio is \\(2 : 5\\), giving \\(35\\) cm."
      }
    ]
  },
  {
    "itemId": "d19",
    "order": 19,
    "cluster": "C1",
    "clusterName": "Family and hierarchy",
    "question": "Which ONE of these statements about quadrilaterals is always true?",
    "options": [
      {
        "text": "Sides of \\(3\\) cm, \\(4\\) cm, \\(5\\) cm and \\(13\\) cm can form a quadrilateral.",
        "correct": false,
        "feedback": "Chose Sides of \\(3\\) cm, \\(4\\) cm, \\(5\\) cm and \\(13\\) cm can form a quadrilateral. Compared \\(13\\) cm with each shorter side one at a time and never added them. The other three sides add to \\(12\\) cm, since \\(3 + 4 = 7\\) and \\(7 + 5 = 12\\), and \\(12\\) is less than \\(13\\), so the sides cannot close up.",
        "misconceptionId": "G8-COMPARE:d19-A"
      },
      {
        "text": "A parallelogram with sides \\(8\\) cm and \\(5\\) cm and one angle of \\(70^{\\circ}\\) can be drawn in only one way, with corners \\(70^{\\circ}\\), \\(110^{\\circ}\\), \\(70^{\\circ}\\) and \\(110^{\\circ}\\).",
        "correct": true,
        "feedback": "Correct. Two sides and the angle between them are \\(3\\) measurements, which fix a parallelogram. Neighbouring corners add to \\(180^{\\circ}\\), so the neighbour of the \\(70^{\\circ}\\) corner is \\(180^{\\circ} − 70^{\\circ} = 110^{\\circ}\\), and opposite corners are equal, giving \\(70^{\\circ}\\), \\(110^{\\circ}\\), \\(70^{\\circ}\\) and \\(110^{\\circ}\\)."
      },
      {
        "text": "A rectangle with a perimeter of \\(30\\) cm can be drawn in only one way.",
        "correct": false,
        "feedback": "Chose A rectangle with a perimeter of \\(30\\) cm can be drawn in only one way. Counted the perimeter as enough, but it is one measurement and a rectangle needs two. A rectangle \\(10\\) cm by \\(5\\) cm has \\(10 + 5 = 15\\) and one \\(9\\) cm by \\(6\\) cm has \\(9 + 6 = 15\\), and both have a perimeter of \\(30\\) cm.",
        "misconceptionId": "G8-QUADNAME:d19-C"
      },
      {
        "text": "A square with a perimeter of \\(28\\) cm can be drawn in only one way, and its side is \\(14\\) cm.",
        "correct": false,
        "feedback": "Chose A square with a perimeter of \\(28\\) cm can be drawn in only one way, and its side is \\(14\\) cm. Divided the perimeter by \\(2\\), \\(28 ÷ 2 = 14\\), as if it were two sides. A square has four equal sides, so its side is \\(28 ÷ 4 = 7\\) cm, not \\(14\\) cm.",
        "misconceptionId": "G8-AREAPERIM:d19-D"
      }
    ],
    "backward": "Stage 8 8Gg.01, the hierarchy of quadrilaterals; extended here beyond Stage 9; no Stage 7, \\(8\\) or \\(9\\) objective covers how many measurements fix a quadrilateral.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-COMPARE:d19-A",
        "description": "Chose Sides of \\(3\\) cm, \\(4\\) cm, \\(5\\) cm and \\(13\\) cm can form a quadrilateral.",
        "rootCause": "Values Not Actually Compared — Compared \\(13\\) cm with each shorter side one at a time and never added them.",
        "remediation": "The other three sides add to \\(12\\) cm, since \\(3 + 4 = 7\\) and \\(7 + 5 = 12\\), and \\(12\\) is less than \\(13\\), so the sides cannot close up."
      },
      {
        "misconceptionId": "G8-QUADNAME:d19-C",
        "description": "Chose A rectangle with a perimeter of \\(30\\) cm can be drawn in only one way.",
        "rootCause": "Quadrilateral Named From the Wrong Property (Parallel and Equal Sides) — Counted the perimeter as enough, but it is one measurement and a rectangle needs two.",
        "remediation": "A rectangle \\(10\\) cm by \\(5\\) cm has \\(10 + 5 = 15\\) and one \\(9\\) cm by \\(6\\) cm has \\(9 + 6 = 15\\), and both have a perimeter of \\(30\\) cm."
      },
      {
        "misconceptionId": "G8-AREAPERIM:d19-D",
        "description": "Chose A square with a perimeter of \\(28\\) cm can be drawn in only one way, and its side is \\(14\\) cm.",
        "rootCause": "Area and Perimeter Confused — Divided the perimeter by \\(2\\), \\(28 ÷ 2 = 14\\), as if it were two sides.",
        "remediation": "A square has four equal sides, so its side is \\(28 ÷ 4 = 7\\) cm, not \\(14\\) cm."
      }
    ]
  },
  {
    "itemId": "d20",
    "order": 20,
    "cluster": "C2",
    "clusterName": "Angles and sides",
    "question": "In the figure, ABCD is an isosceles trapezium with AB ∥ DC and \\(AD = BC\\). \\(\\angle ADC = 120^{\\circ}\\) and \\(\\angle DBA = 38^{\\circ}\\). What is ∠ACB?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 309.917 232.752\" width=\"309.917\" height=\"232.752\" role=\"img\" aria-label=\"A quadrilateral ABCD; angles marked: 120° at D; DA and BC each marked with one tick; AB and CD each marked with one arrow; a dashed diagonal BD.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A quadrilateral ABCD; angles marked: 120° at D; DA and BC each marked with one tick; AB and CD each marked with one arrow; a dashed diagonal BD.</title>\n<polygon class=\"quad\" data-names=\"ABCD\" points=\"76.958,160.752 232.958,160.752 184.465,76.758 125.452,76.758\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<line class=\"tick\" x1=\"104.808\" y1=\"120.835\" x2=\"97.602\" y2=\"116.675\" stroke=\"#4b3317\" stroke-width=\"2\"/>\n<line class=\"tick\" x1=\"205.109\" y1=\"120.835\" x2=\"212.314\" y2=\"116.675\" stroke=\"#4b3317\" stroke-width=\"2\"/>\n<path class=\"par-mark\" d=\"M 148.344 156.619 L 154.958 160.752 L 148.344 164.885\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/>\n<path class=\"par-mark\" d=\"M 148.344 72.625 L 154.958 76.758 L 148.344 80.892\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/>\n<line class=\"diagonal\" x1=\"232.958\" y1=\"160.752\" x2=\"125.452\" y2=\"76.758\" stroke=\"#bb7125\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<path class=\"angle-arc\" d=\"M 111.802 100.401 A 27.3 27.3 0 0 0 152.752 76.758\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2\"/>\n<text stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" class=\"angle-label\" x=\"149.258\" y=\"117.992\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">120°</text>\n<text class=\"vertex\" x=\"65.7\" y=\"167.252\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">A</text>\n<text class=\"vertex\" x=\"244.217\" y=\"167.252\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">B</text>\n<text class=\"vertex\" x=\"190.965\" y=\"65.5\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">C</text>\n<text class=\"vertex\" x=\"118.952\" y=\"65.5\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">D</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(22^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(22^{\\circ}\\). Took ∠ABC as \\(120^{\\circ}\\), the same as ∠ADC, so \\(180^{\\circ} − 120^{\\circ} − 38^{\\circ} = 22^{\\circ}\\). The equal base angles of an isosceles trapezium are \\(\\angle ABC = \\angle DAB = 60^{\\circ}\\), so \\(\\angle ACB = 180^{\\circ} − 60^{\\circ} − 38^{\\circ} = 82^{\\circ}\\).",
        "misconceptionId": "G8-QUADNAME:d20-A"
      },
      {
        "text": "\\(98^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(98^{\\circ}\\). Added ∠ABC and the \\(38^{\\circ}\\) angle, \\(60^{\\circ} + 38^{\\circ} = 98^{\\circ}\\), and stopped. That is the sum of two angles of triangle ABC, and the third angle is what is left of \\(180^{\\circ}\\): \\(180^{\\circ} − 98^{\\circ} = 82^{\\circ}\\).",
        "misconceptionId": "G8-QUADANGLE:d20-B"
      },
      {
        "text": "\\(82^{\\circ}\\)",
        "correct": true,
        "feedback": "Correct. AB ∥ DC, so \\(\\angle DAB = 180^{\\circ} − 120^{\\circ} = 60^{\\circ}\\), and the base angles are equal, so \\(\\angle ABC = 60^{\\circ}\\). The trapezium is symmetrical, so the reflection swaps A with B and D with C, and \\(\\angle CAB = \\angle DBA = 38^{\\circ}\\). In triangle ABC, \\(\\angle ACB = 180^{\\circ} − 60^{\\circ} − 38^{\\circ} = 82^{\\circ}\\)."
      },
      {
        "text": "\\(142^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(142^{\\circ}\\). Used only the \\(38^{\\circ}\\) angle, \\(180^{\\circ} − 38^{\\circ} = 142^{\\circ}\\), and ignored \\(\\angle ABC = 60^{\\circ}\\). Triangle ABC has three angles, so \\(\\angle ACB = 180^{\\circ} − 60^{\\circ} − 38^{\\circ} = 82^{\\circ}\\).",
        "misconceptionId": "G8-INCOMPLETE:d20-D"
      }
    ],
    "backward": "Stage 7 7Gg.13 for the co-interior angles; Stage 9 Chapter 5, angle calculations, for the angles of a triangle; the equal base angles and the symmetry of an isosceles trapezium are extended here beyond Stage 9, as no Stage 7, \\(8\\) or \\(9\\) objective covers them.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-QUADNAME:d20-A",
        "description": "Chose \\(22^{\\circ}\\)",
        "rootCause": "Quadrilateral Named From the Wrong Property (Parallel and Equal Sides) — Took ∠ABC as \\(120^{\\circ}\\), the same as ∠ADC, so \\(180^{\\circ} − 120^{\\circ} − 38^{\\circ} = 22^{\\circ}\\).",
        "remediation": "The equal base angles of an isosceles trapezium are \\(\\angle ABC = \\angle DAB = 60^{\\circ}\\), so \\(\\angle ACB = 180^{\\circ} − 60^{\\circ} − 38^{\\circ} = 82^{\\circ}\\)."
      },
      {
        "misconceptionId": "G8-QUADANGLE:d20-B",
        "description": "Chose \\(98^{\\circ}\\)",
        "rootCause": "Quadrilateral Angle Sum Misused (Equal Angles and 360) — Added ∠ABC and the \\(38^{\\circ}\\) angle, \\(60^{\\circ} + 38^{\\circ} = 98^{\\circ}\\), and stopped.",
        "remediation": "That is the sum of two angles of triangle ABC, and the third angle is what is left of \\(180^{\\circ}\\): \\(180^{\\circ} − 98^{\\circ} = 82^{\\circ}\\)."
      },
      {
        "misconceptionId": "G8-INCOMPLETE:d20-D",
        "description": "Chose \\(142^{\\circ}\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Used only the \\(38^{\\circ}\\) angle, \\(180^{\\circ} − 38^{\\circ} = 142^{\\circ}\\), and ignored \\(\\angle ABC = 60^{\\circ}\\).",
        "remediation": "Triangle ABC has three angles, so \\(\\angle ACB = 180^{\\circ} − 60^{\\circ} − 38^{\\circ} = 82^{\\circ}\\)."
      }
    ]
  },
  {
    "itemId": "d21",
    "order": 21,
    "cluster": "C3",
    "clusterName": "Diagonals",
    "question": "In the figure, ABCD has exactly two lines of symmetry. Which ONE fact about its diagonals would show that ABCD is a rhombus?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 305.785 292.385\" width=\"305.785\" height=\"292.385\" role=\"img\" aria-label=\"A quadrilateral ABCD.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A quadrilateral ABCD.</title>\n<polygon class=\"quad\" data-names=\"ABCD\" points=\"74.892,217.692 230.892,217.692 230.892,74.692 74.892,74.692\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<text class=\"vertex\" x=\"65.7\" y=\"226.885\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">A</text>\n<text class=\"vertex\" x=\"240.085\" y=\"226.885\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">B</text>\n<text class=\"vertex\" x=\"240.085\" y=\"65.5\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">C</text>\n<text class=\"vertex\" x=\"65.7\" y=\"65.5\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">D</text>\n</svg></div>",
    "options": [
      {
        "text": "The diagonals are equal in length.",
        "correct": false,
        "feedback": "Chose The diagonals are equal in length. Picked the fact that shows the rectangle instead of the rhombus. A figure with two lines of symmetry and equal diagonals is a rectangle, so this fact shows the other candidate.",
        "misconceptionId": "G8-QUADNAME:d21-A"
      },
      {
        "text": "A diagonal cuts the angles at its ends in half.",
        "correct": true,
        "feedback": "Correct. Exactly two lines of symmetry leave a rectangle or a rhombus (a kite has \\(1\\) line, a parallelogram \\(0\\) and a square \\(4\\)). A rhombus's diagonals cut its angles in half and a rectangle's do not, so this fact shows a rhombus."
      },
      {
        "text": "The diagonals bisect each other.",
        "correct": false,
        "feedback": "Chose The diagonals bisect each other. Took bisecting diagonals as a rhombus mark, but both a rectangle and a rhombus have them, so the fact cannot show which one ABCD is.",
        "misconceptionId": "G8-QUADNAME:d21-C"
      },
      {
        "text": "The diagonals divide ABCD into four triangles.",
        "correct": false,
        "feedback": "Chose The diagonals divide ABCD into four triangles. Used a fact that holds for any quadrilateral with straight sides and both diagonals inside, so a rectangle has it too and it cannot show a rhombus.",
        "misconceptionId": "G8-POLYNAME:d21-D"
      }
    ],
    "backward": "Stage 7 7Gg.10 covers counting lines of symmetry; Stage 8 8Gg.01 covers the diagonals of a rhombus.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-QUADNAME:d21-A",
        "description": "Chose The diagonals are equal in length.",
        "rootCause": "Quadrilateral Named From the Wrong Property (Parallel and Equal Sides) — Picked the fact that shows the rectangle instead of the rhombus.",
        "remediation": "A figure with two lines of symmetry and equal diagonals is a rectangle, so this fact shows the other candidate."
      },
      {
        "misconceptionId": "G8-QUADNAME:d21-C",
        "description": "Chose The diagonals bisect each other.",
        "rootCause": "Quadrilateral Named From the Wrong Property (Parallel and Equal Sides) — Took bisecting diagonals as a rhombus mark, but both a rectangle and a rhombus have them, so the fact cannot show which one ABCD is.",
        "remediation": "Trapezium: exactly one pair of parallel sides. Parallelogram: two pairs. Rhombus: four equal sides. Rectangle: four right angles. Square: both. Kite: two pairs of equal sides next to each other."
      },
      {
        "misconceptionId": "G8-POLYNAME:d21-D",
        "description": "Chose The diagonals divide ABCD into four triangles.",
        "rootCause": "Polygon Named by the Wrong Number of Sides — Used a fact that holds for any quadrilateral with straight sides and both diagonals inside, so a rectangle has it too and it cannot show a rhombus.",
        "remediation": "Tri 3, quad 4, penta 5, hexa 6, hepta 7, octa 8, nona 9, deca 10. A polygon is closed and every side is straight; regular means equal sides AND equal angles."
      }
    ]
  },
  {
    "itemId": "d22",
    "order": 22,
    "cluster": "C4",
    "clusterName": "How many measurements fix a quadrilateral",
    "question": "A quadrilateral has four equal sides and four equal angles. How many more measurements does a general quadrilateral need than this one?",
    "options": [
      {
        "text": "\\(4\\) measurements",
        "correct": true,
        "feedback": "Correct. Four equal angles add to \\(360^{\\circ}\\), so each is \\(90^{\\circ}\\), and with four equal sides it is a square. A square is fixed by its side, \\(1\\) measurement, and a general quadrilateral needs \\(5\\), so \\(5 − 1 = 4\\) more."
      },
      {
        "text": "\\(3\\) measurements",
        "correct": false,
        "feedback": "Chose \\(3\\) measurements. Named the quadrilateral a rhombus because of its four equal sides, which needs \\(2\\), and worked out \\(5 − 2 = 3\\). The four equal angles make it a square, which needs \\(1\\).",
        "misconceptionId": "G8-QUADNAME:d22-B"
      },
      {
        "text": "\\(5\\) measurements",
        "correct": false,
        "feedback": "Chose \\(5\\) measurements. Gave the number for a general quadrilateral, \\(5\\), and did not take away what the named quadrilateral needs. It needs some measurements too, so the difference is smaller.",
        "misconceptionId": "G8-QUADNAME:d22-C"
      },
      {
        "text": "\\(2\\) measurements",
        "correct": false,
        "feedback": "Chose \\(2\\) measurements. Named the quadrilateral from its right angles as a rectangle and gave its own \\(2\\) measurements, instead of the difference. A square needs \\(1\\), and \\(5 − 1 = 4\\).",
        "misconceptionId": "G8-QUADNAME:d22-D"
      }
    ],
    "backward": "Stage 8 8Gg.01 for naming a square from its properties; how many measurements fix it is extended here beyond Stage 9; no Stage 7, \\(8\\) or \\(9\\) objective covers it.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-QUADNAME:d22-B",
        "description": "Chose \\(3\\) measurements",
        "rootCause": "Quadrilateral Named From the Wrong Property (Parallel and Equal Sides) — Named the quadrilateral a rhombus because of its four equal sides, which needs \\(2\\), and worked out \\(5 − 2 = 3\\).",
        "remediation": "The four equal angles make it a square, which needs \\(1\\)."
      },
      {
        "misconceptionId": "G8-QUADNAME:d22-C",
        "description": "Chose \\(5\\) measurements",
        "rootCause": "Quadrilateral Named From the Wrong Property (Parallel and Equal Sides) — Gave the number for a general quadrilateral, \\(5\\), and did not take away what the named quadrilateral needs.",
        "remediation": "It needs some measurements too, so the difference is smaller."
      },
      {
        "misconceptionId": "G8-QUADNAME:d22-D",
        "description": "Chose \\(2\\) measurements",
        "rootCause": "Quadrilateral Named From the Wrong Property (Parallel and Equal Sides) — Named the quadrilateral from its right angles as a rectangle and gave its own \\(2\\) measurements, instead of the difference.",
        "remediation": "A square needs \\(1\\), and \\(5 − 1 = 4\\)."
      }
    ]
  },
  {
    "itemId": "d23",
    "order": 23,
    "cluster": "C5",
    "clusterName": "Constructions, described",
    "question": "A learner builds quadrilateral ABCD with \\(AB = 4\\) cm, \\(BC = 6\\) cm, \\(\\angle ABC = 90^{\\circ}\\), \\(CD = 5\\) cm and \\(DA = 7\\) cm, with no corner pointing inwards. Which line contains the first mistake? Line \\(1\\): \\(BC = 6\\) cm is drawn, with a perpendicular at B. Line \\(2\\): A is marked on the perpendicular with \\(BA = 4\\) cm. Line \\(3\\): D is the meeting point of the arcs, \\(7\\) cm from A and \\(5\\) cm from C, on the same side of AC as B. Line \\(4\\): \\(AD = 7\\) cm and \\(CD = 5\\) cm, so ABCD is drawn.",
    "options": [
      {
        "text": "Line \\(2\\) (A is marked on the perpendicular with \\(BA = 4\\) cm)",
        "correct": false,
        "feedback": "Chose Line \\(2\\) (A is marked on the perpendicular with \\(BA = 4\\) cm). Doubted the length BA, but \\(AB = 4\\) cm is given, so marking A at \\(4\\) cm from B along the perpendicular is correct.",
        "misconceptionId": "G8-VOLLAYER:d23-A"
      },
      {
        "text": "Line \\(4\\) (\\(AD = 7\\) cm and \\(CD = 5\\) cm, so ABCD is drawn)",
        "correct": false,
        "feedback": "Chose Line \\(4\\) (\\(AD = 7\\) cm and \\(CD = 5\\) cm, so ABCD is drawn). Placed the fault one step late, because both lengths in Line \\(4\\) are true of either meeting point of the arcs. The wrong choice was made in Line \\(3\\).",
        "misconceptionId": "G8-PERIMEXPR:d23-B"
      },
      {
        "text": "Line \\(3\\) (D is the meeting point of the arcs, \\(7\\) cm from A and \\(5\\) cm from C, on the same side of AC as B)",
        "correct": true,
        "feedback": "Correct. The arcs meet at two points, and for a quadrilateral with no inward corner D must lie on the opposite side of AC from B. Line \\(3\\) takes the point on B's side."
      },
      {
        "text": "Line \\(1\\) (\\(BC = 6\\) cm is drawn, with a perpendicular at B)",
        "correct": false,
        "feedback": "Chose Line \\(1\\) (\\(BC = 6\\) cm is drawn, with a perpendicular at B). Doubted starting with BC, but \\(BC = 6\\) cm and \\(\\angle ABC = 90^{\\circ}\\) are given, so Line \\(1\\) is a correct start.",
        "misconceptionId": "G8-OTHER:d23-D"
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 7, \\(8\\) or \\(9\\) objective covers choosing between the two meeting points of a described construction.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-VOLLAYER:d23-A",
        "description": "Chose Line \\(2\\) (A is marked on the perpendicular with \\(BA = 4\\) cm)",
        "rootCause": "Volume Found From Too Few Dimensions (Layers) — Doubted the length BA, but \\(AB = 4\\) cm is given, so marking A at \\(4\\) cm from B along the perpendicular is correct.",
        "remediation": "Volume = the base area × the height: one layer of cubes, then as many layers as the height."
      },
      {
        "misconceptionId": "G8-PERIMEXPR:d23-B",
        "description": "Chose Line \\(4\\) (\\(AD = 7\\) cm and \\(CD = 5\\) cm, so ABCD is drawn)",
        "rootCause": "Perimeter Built From the Wrong Number of Sides — Placed the fault one step late, because both lengths in Line \\(4\\) are true of either meeting point of the arcs.",
        "remediation": "The wrong choice was made in Line \\(3\\)."
      },
      {
        "misconceptionId": "G8-OTHER:d23-D",
        "description": "Chose Line \\(1\\) (\\(BC = 6\\) cm is drawn, with a perpendicular at B)",
        "rootCause": "Not Yet Grouped (Grade 8) — Doubted starting with BC, but \\(BC = 6\\) cm and \\(\\angle ABC = 90^{\\circ}\\) are given, so Line \\(1\\) is a correct start.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "d24",
    "order": 24,
    "cluster": "C6",
    "clusterName": "Congruent, similar and symmetric quadrilaterals",
    "question": "In the figure, ABCD is a rhombus with \\(\\angle DAB = 60^{\\circ}\\) and diagonal \\(BD = 4\\) cm. An enlargement by scale factor \\(2\\) about O maps ABCD onto PQRS. What is the perimeter of PQRS?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 387.917 288.617\" width=\"387.917\" height=\"288.617\" role=\"img\" aria-label=\"A quadrilateral ABCD; angles marked: 60° at A; a dashed diagonal BD.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A quadrilateral ABCD; angles marked: 60° at A; a dashed diagonal BD.</title>\n<polygon class=\"quad\" data-names=\"ABCD\" points=\"76.958,211.858 232.958,211.858 310.958,76.758 154.958,76.758\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<line class=\"diagonal\" x1=\"232.958\" y1=\"211.858\" x2=\"154.958\" y2=\"76.758\" stroke=\"#bb7125\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<path class=\"angle-arc\" d=\"M 104.258 211.858 A 27.3 27.3 0 0 0 90.608 188.216\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2\"/>\n<text stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" class=\"angle-label\" x=\"118.72\" y=\"187.747\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">60°</text>\n<text class=\"vertex\" x=\"65.7\" y=\"218.358\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">A</text>\n<text class=\"vertex\" x=\"239.458\" y=\"223.117\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">B</text>\n<text class=\"vertex\" x=\"322.217\" y=\"70.258\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">C</text>\n<text class=\"vertex\" x=\"148.458\" y=\"65.5\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">D</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(16\\) cm",
        "correct": false,
        "feedback": "Chose \\(16\\) cm. Found the side of ABCD, \\(4\\) cm, and its perimeter \\(4 × 4 = 16\\), and did not enlarge. The sides of PQRS are \\(4 × 2 = 8\\) cm, so its perimeter is \\(4 × 8 = 32\\) cm.",
        "misconceptionId": "G8-AREAPERIM:d24-A"
      },
      {
        "text": "\\(24\\) cm",
        "correct": false,
        "feedback": "Chose \\(24\\) cm. Added the scale factor to the side, \\(4 + 2 = 6\\), and took \\(4 × 6 = 24\\), but an enlargement multiplies lengths. The side of PQRS is \\(4 × 2 = 8\\) cm and its perimeter is \\(32\\) cm.",
        "misconceptionId": "G8-WRONGOP:d24-B"
      },
      {
        "text": "\\(64\\) cm",
        "correct": false,
        "feedback": "Chose \\(64\\) cm. Found the perimeter of ABCD, \\(16\\) cm, and multiplied it by \\(2\\) twice, \\(16 × 2 × 2 = 64\\), using the square of the scale factor. The perimeter is enlarged once: \\(16 × 2 = 32\\) cm.",
        "misconceptionId": "G8-AREAPERIM:d24-C"
      },
      {
        "text": "\\(32\\) cm",
        "correct": true,
        "feedback": "Correct. \\(AB = AD\\) and \\(\\angle DAB = 60^{\\circ}\\), so \\(\\angle ABD = \\angle ADB\\) = \\((180^{\\circ} − 60^{\\circ}) ÷ 2 = 60^{\\circ}\\), triangle ABD is equilateral and \\(AB = BD = 4\\) cm. The sides of PQRS are \\(4 × 2 = 8\\) cm, and the perimeter is \\(4 × 8 = 32\\) cm."
      }
    ],
    "backward": "Stage 7 7Gp.06 and Stage 8 8Gp.06, image lengths after an enlargement; the equilateral triangle in a \\(60^{\\circ}\\) rhombus is extended here beyond Stage 9, as no Stage 7, \\(8\\) or \\(9\\) objective covers it.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-AREAPERIM:d24-A",
        "description": "Chose \\(16\\) cm",
        "rootCause": "Area and Perimeter Confused — Found the side of ABCD, \\(4\\) cm, and its perimeter \\(4 × 4 = 16\\), and did not enlarge.",
        "remediation": "The sides of PQRS are \\(4 × 2 = 8\\) cm, so its perimeter is \\(4 × 8 = 32\\) cm."
      },
      {
        "misconceptionId": "G8-WRONGOP:d24-B",
        "description": "Chose \\(24\\) cm",
        "rootCause": "Wrong Operation Substituted — Added the scale factor to the side, \\(4 + 2 = 6\\), and took \\(4 × 6 = 24\\), but an enlargement multiplies lengths.",
        "remediation": "The side of PQRS is \\(4 × 2 = 8\\) cm and its perimeter is \\(32\\) cm."
      },
      {
        "misconceptionId": "G8-AREAPERIM:d24-C",
        "description": "Chose \\(64\\) cm",
        "rootCause": "Area and Perimeter Confused — Found the perimeter of ABCD, \\(16\\) cm, and multiplied it by \\(2\\) twice, \\(16 × 2 × 2 = 64\\), using the square of the scale factor.",
        "remediation": "The perimeter is enlarged once: \\(16 × 2 = 32\\) cm."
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
    "question": "A pupil tests four claims about quadrilaterals that each have a side or a diagonal of a stated length. Which ONE claim is NOT always true?",
    "options": [
      {
        "text": "In every parallelogram with a side of \\(6\\) cm, another side is also \\(6\\) cm.",
        "correct": false,
        "feedback": "Chose In every parallelogram with a side of \\(6\\) cm, another side is also \\(6\\) cm. Thought only a rhombus repeats a side length. A parallelogram has equal opposite sides, so the side opposite the \\(6\\) cm side is \\(6\\) cm.",
        "misconceptionId": "G8-QUADNAME:r1-A"
      },
      {
        "text": "Every rhombus with a side of \\(6\\) cm has a perimeter of \\(24\\) cm.",
        "correct": false,
        "feedback": "Chose Every rhombus with a side of \\(6\\) cm has a perimeter of \\(24\\) cm. Added the side to the number of sides, \\(6 + 4 = 10\\), and so judged \\(24\\) cm wrong. Four equal sides of \\(6\\) cm give \\(6 × 4 = 24\\), so the claim is always true.",
        "misconceptionId": "G8-QUADNAME:r1-B"
      },
      {
        "text": "In every rectangle with a diagonal of \\(12\\) cm, the other diagonal is also \\(12\\) cm.",
        "correct": false,
        "feedback": "Chose In every rectangle with a diagonal of \\(12\\) cm, the other diagonal is also \\(12\\) cm. Mixed up equal diagonals with perpendicular diagonals and thought the other diagonal could differ. Every rectangle has equal diagonals, so the other is \\(12\\) cm too.",
        "misconceptionId": "G8-QUADNAME:r1-C"
      },
      {
        "text": "In every kite with a side of \\(6\\) cm, the opposite side is also \\(6\\) cm.",
        "correct": true,
        "feedback": "Correct. In a kite the equal sides are next to each other. A kite with sides \\(6\\) cm, \\(9\\) cm, \\(9\\) cm and \\(6\\) cm has the side opposite a \\(6\\) cm side equal to \\(9\\) cm, so the claim fails; only the rhombus has opposite sides equal."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the statement that is not always true.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-QUADNAME:r1-A",
        "description": "Chose In every parallelogram with a side of \\(6\\) cm, another side is also \\(6\\) cm.",
        "rootCause": "Quadrilateral Named From the Wrong Property (Parallel and Equal Sides) — Thought only a rhombus repeats a side length.",
        "remediation": "A parallelogram has equal opposite sides, so the side opposite the \\(6\\) cm side is \\(6\\) cm."
      },
      {
        "misconceptionId": "G8-QUADNAME:r1-B",
        "description": "Chose Every rhombus with a side of \\(6\\) cm has a perimeter of \\(24\\) cm.",
        "rootCause": "Quadrilateral Named From the Wrong Property (Parallel and Equal Sides) — Added the side to the number of sides, \\(6 + 4 = 10\\), and so judged \\(24\\) cm wrong.",
        "remediation": "Four equal sides of \\(6\\) cm give \\(6 × 4 = 24\\), so the claim is always true."
      },
      {
        "misconceptionId": "G8-QUADNAME:r1-C",
        "description": "Chose In every rectangle with a diagonal of \\(12\\) cm, the other diagonal is also \\(12\\) cm.",
        "rootCause": "Quadrilateral Named From the Wrong Property (Parallel and Equal Sides) — Mixed up equal diagonals with perpendicular diagonals and thought the other diagonal could differ.",
        "remediation": "Every rectangle has equal diagonals, so the other is \\(12\\) cm too."
      }
    ]
  },
  {
    "itemId": "r2",
    "order": 2,
    "cluster": "C2",
    "clusterName": "Angles and sides",
    "question": "A tile PQRS in the figure is a rhombus. Its diagonal PR makes ∠QPR = \\((2x + 11)\\)°, and the opposite corner is ∠QRS = \\((5x + 1)\\)°. What is ∠RQS?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 351.164 301.721\" width=\"351.164\" height=\"301.721\" role=\"img\" aria-label=\"A quadrilateral PQRS; PQ and QR and RS and SP each marked with one tick; dashed diagonals PR and QS.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A quadrilateral PQRS; PQ and QR and RS and SP each marked with one tick; dashed diagonals PR and QS.</title>\n<polygon class=\"quad\" data-names=\"PQRS\" points=\"119.082,225.839 275.082,225.839 232.082,75.882 76.082,75.882\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<line class=\"tick\" x1=\"197.082\" y1=\"221.679\" x2=\"197.082\" y2=\"229.999\" stroke=\"#4b3317\" stroke-width=\"2\"/>\n<line class=\"tick\" x1=\"249.583\" y1=\"152.007\" x2=\"257.581\" y2=\"149.714\" stroke=\"#4b3317\" stroke-width=\"2\"/>\n<line class=\"tick\" x1=\"154.082\" y1=\"80.042\" x2=\"154.082\" y2=\"71.722\" stroke=\"#4b3317\" stroke-width=\"2\"/>\n<line class=\"tick\" x1=\"101.581\" y1=\"149.714\" x2=\"93.583\" y2=\"152.007\" stroke=\"#4b3317\" stroke-width=\"2\"/>\n<line class=\"diagonal\" x1=\"119.082\" y1=\"225.839\" x2=\"232.082\" y2=\"75.882\" stroke=\"#bb7125\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<line class=\"diagonal\" x1=\"275.082\" y1=\"225.839\" x2=\"76.082\" y2=\"75.882\" stroke=\"#bb7125\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<text class=\"vertex\" x=\"111.258\" y=\"236.221\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">P</text>\n<text class=\"vertex\" x=\"285.464\" y=\"233.663\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">Q</text>\n<text class=\"vertex\" x=\"239.906\" y=\"65.5\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">R</text>\n<text class=\"vertex\" x=\"65.7\" y=\"68.059\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">S</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(106^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(106^{\\circ}\\). Found \\(\\angle SPQ = 4 × 21 + 22 = 106^{\\circ}\\), the angle at P, instead of the angle at Q. \\(\\angle PQR = 180^{\\circ} − 106^{\\circ} = 74^{\\circ}\\), and \\(\\angle RQS = 74^{\\circ} ÷ 2 = 37^{\\circ}\\).",
        "misconceptionId": "G8-WRONGOP:r2-A"
      },
      {
        "text": "\\(37^{\\circ}\\)",
        "correct": true,
        "feedback": "Correct. The diagonal PR bisects ∠SPQ, so \\(\\angle SPQ = 2\\) × \\((2x + 11) = 4x + 22\\), and opposite angles of a rhombus are equal, so \\(4x + 22 = 5x + 1\\) and \\(x = 21\\). Then \\(\\angle SPQ = 4 × 21 + 22 = 106^{\\circ}\\), the adjacent angle is \\(\\angle PQR = 180^{\\circ} − 106^{\\circ} = 74^{\\circ}\\), and QS bisects it, so \\(\\angle RQS = 74^{\\circ} ÷ 2 = 37^{\\circ}\\)."
      },
      {
        "text": "\\(53^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(53^{\\circ}\\). Halved ∠SPQ, \\(106^{\\circ} ÷ 2 = 53^{\\circ}\\), on the wrong side of the rhombus. ∠RQS belongs to the angle at Q: \\(\\angle PQR = 180^{\\circ} − 106^{\\circ} = 74^{\\circ}\\), and QS bisects it, so \\(\\angle RQS = 74^{\\circ} ÷ 2 = 37^{\\circ}\\).",
        "misconceptionId": "G8-QUADNAME:r2-C"
      },
      {
        "text": "\\(148^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(148^{\\circ}\\). Doubled ∠PQR instead of halving it, \\(2\\) × \\(74^{\\circ} = 148^{\\circ}\\). A diagonal splits an angle into two equal parts, so \\(\\angle RQS = 74^{\\circ} ÷ 2 = 37^{\\circ}\\).",
        "misconceptionId": "G8-OPSWAP:r2-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for angles written in \\(x\\) on a rhombus.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-WRONGOP:r2-A",
        "description": "Chose \\(106^{\\circ}\\)",
        "rootCause": "Wrong Operation Substituted — Found \\(\\angle SPQ = 4 × 21 + 22 = 106^{\\circ}\\), the angle at P, instead of the angle at Q.",
        "remediation": "\\(\\angle PQR = 180^{\\circ} − 106^{\\circ} = 74^{\\circ}\\), and \\(\\angle RQS = 74^{\\circ} ÷ 2 = 37^{\\circ}\\)."
      },
      {
        "misconceptionId": "G8-QUADNAME:r2-C",
        "description": "Chose \\(53^{\\circ}\\)",
        "rootCause": "Quadrilateral Named From the Wrong Property (Parallel and Equal Sides) — Halved ∠SPQ, \\(106^{\\circ} ÷ 2 = 53^{\\circ}\\), on the wrong side of the rhombus. ∠RQS belongs to the angle at Q: \\(\\angle PQR = 180^{\\circ} − 106^{\\circ} = 74^{\\circ}\\), and QS bisects it, so \\(\\angle RQS = 74^{\\circ} ÷ 2 = 37^{\\circ}\\).",
        "remediation": "Trapezium: exactly one pair of parallel sides. Parallelogram: two pairs. Rhombus: four equal sides. Rectangle: four right angles. Square: both. Kite: two pairs of equal sides next to each other."
      },
      {
        "misconceptionId": "G8-OPSWAP:r2-D",
        "description": "Chose \\(148^{\\circ}\\)",
        "rootCause": "Wrong Operation Substituted — Doubled ∠PQR instead of halving it, \\(2\\) × \\(74^{\\circ} = 148^{\\circ}\\).",
        "remediation": "A diagonal splits an angle into two equal parts, so \\(\\angle RQS = 74^{\\circ} ÷ 2 = 37^{\\circ}\\)."
      }
    ]
  },
  {
    "itemId": "r3",
    "order": 3,
    "cluster": "C3",
    "clusterName": "Diagonals",
    "question": "A tile maker enlarges the rhombus tile in the figure by scale factor \\(5\\) for a floor design. The tile has diagonals \\(AC = 24\\) cm and \\(BD = 10\\) cm. How long is one side of the enlarged rhombus?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 421.246 265.769\" width=\"421.246\" height=\"265.769\" role=\"img\" aria-label=\"A quadrilateral ABCD; dashed diagonals AC and BD; a right-angle square where the diagonals cross.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A quadrilateral ABCD; dashed diagonals AC and BD; a right-angle square where the diagonals cross.</title>\n<polygon class=\"quad\" data-names=\"ABCD\" points=\"77.7,188.269 233.7,188.269 343.546,77.5 187.546,77.5\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<line class=\"diagonal\" x1=\"77.7\" y1=\"188.269\" x2=\"343.546\" y2=\"77.5\" stroke=\"#bb7125\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<line class=\"diagonal\" x1=\"233.7\" y1=\"188.269\" x2=\"187.546\" y2=\"77.5\" stroke=\"#bb7125\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<path class=\"right-angle\" d=\"M 199.583 137.485 L 204.183 148.525 L 215.223 143.925\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2\"/>\n<text class=\"vertex\" x=\"65.7\" y=\"193.269\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">A</text>\n<text class=\"vertex\" x=\"238.7\" y=\"200.269\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">B</text>\n<text class=\"vertex\" x=\"355.546\" y=\"72.5\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">C</text>\n<text class=\"vertex\" x=\"182.546\" y=\"65.5\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">D</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(18\\) cm",
        "correct": false,
        "feedback": "Chose \\(18\\) cm. Found the side of the tile, \\(13\\) cm, and then added the scale factor, \\(13 + 5 = 18\\) cm, instead of multiplying. Enlarging by a scale factor multiplies every length, so the side is \\(13 × 5 = 65\\) cm.",
        "misconceptionId": "G8-OPSWAP:r3-A"
      },
      {
        "text": "\\(26\\) cm",
        "correct": false,
        "feedback": "Chose \\(26\\) cm. Joined the whole diagonals as the legs of a right triangle, \\(10^{2} + 24^{2} = 676 = 26^{2}\\), and never enlarged. The legs are the halves \\(5\\) cm and \\(12\\) cm, so the tile side is \\(13\\) cm and the enlarged side is \\(13 × 5 = 65\\) cm.",
        "misconceptionId": "G8-CONSTRUCT:r3-B"
      },
      {
        "text": "\\(65\\) cm",
        "correct": true,
        "feedback": "Correct. The halves are \\(24 ÷ 2 = 12\\) cm and \\(10 ÷ 2 = 5\\) cm, so the tile side is \\(13\\) cm \\((5^{2} + 12^{2} = 169 = 13^{2})\\). Multiplying by the scale factor gives \\(13 × 5 = 65\\) cm."
      },
      {
        "text": "\\(60\\) cm",
        "correct": false,
        "feedback": "Chose \\(60\\) cm. Read the longer half-diagonal, \\(12\\) cm, as the side of the tile and enlarged it, \\(12 × 5 = 60\\) cm. The side slants across from one half-diagonal to the other, so it is \\(13\\) cm and the enlarged side is \\(13 × 5 = 65\\) cm.",
        "misconceptionId": "G8-BISECT:r3-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for linking half-diagonals and a side with a whole-number triple.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-OPSWAP:r3-A",
        "description": "Chose \\(18\\) cm",
        "rootCause": "Wrong Operation Substituted — Found the side of the tile, \\(13\\) cm, and then added the scale factor, \\(13 + 5 = 18\\) cm, instead of multiplying.",
        "remediation": "Enlarging by a scale factor multiplies every length, so the side is \\(13 × 5 = 65\\) cm."
      },
      {
        "misconceptionId": "G8-CONSTRUCT:r3-B",
        "description": "Chose \\(26\\) cm",
        "rootCause": "Construction Step Misused (Compass Arcs on an Angle) — Joined the whole diagonals as the legs of a right triangle, \\(10^{2} + 24^{2} = 676 = 26^{2}\\), and never enlarged.",
        "remediation": "The legs are the halves \\(5\\) cm and \\(12\\) cm, so the tile side is \\(13\\) cm and the enlarged side is \\(13 × 5 = 65\\) cm."
      },
      {
        "misconceptionId": "G8-BISECT:r3-D",
        "description": "Chose \\(60\\) cm",
        "rootCause": "Bisected Angle Halved or Doubled Wrongly (Angle Bisector) — Read the longer half-diagonal, \\(12\\) cm, as the side of the tile and enlarged it, \\(12 × 5 = 60\\) cm.",
        "remediation": "The side slants across from one half-diagonal to the other, so it is \\(13\\) cm and the enlarged side is \\(13 × 5 = 65\\) cm."
      }
    ]
  },
  {
    "itemId": "r4",
    "order": 4,
    "cluster": "C4",
    "clusterName": "How many measurements fix a quadrilateral",
    "question": "Four pupils each plan to draw quadrilateral ABCD from five measurements, using a ruler, compasses and a protractor. Exactly one plan can never be completed. Which plan is it?",
    "options": [
      {
        "text": "\\(AB = 9\\) cm, \\(BC = 12\\) cm, \\(CD = 8\\) cm, \\(AC = 15\\) cm and \\(BD = 21\\) cm",
        "correct": true,
        "feedback": "Correct. The diagonals make triangle ABC with sides \\(9\\), \\(12\\) and \\(15\\), which can be built since \\(9 + 12 = 21\\) is more than \\(15\\), and triangle BCD with sides \\(12\\), \\(8\\) and \\(21\\), which cannot since \\(12 + 8 = 20\\) is less than \\(21\\). The arcs for D miss each other, so the drawing cannot be completed."
      },
      {
        "text": "\\(AB = 11\\) cm, \\(BC = 9\\) cm, \\(CD = 10\\) cm, \\(DA = 8\\) cm and \\(BD = 12\\) cm",
        "correct": false,
        "feedback": "Chose \\(AB = 11\\) cm, \\(BC = 9\\) cm, \\(CD = 10\\) cm, \\(DA = 8\\) cm and \\(BD = 12\\) cm. Took the diagonal BD as useless without the other diagonal. Triangle ABD has sides \\(11\\), \\(8\\) and \\(12\\) and triangle BCD has sides \\(9\\), \\(10\\) and \\(12\\), and \\(11 + 8 = 19\\) and \\(9 + 10 = 19\\) both beat \\(12\\), so BD alone is enough.",
        "misconceptionId": "G8-INCOMPLETE:r4-B"
      },
      {
        "text": "\\(AB = 6\\) cm, \\(BC = 9\\) cm, \\(CD = 7\\) cm, \\(\\angle ABC = 80^{\\circ}\\) and \\(\\angle BCD = 110^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(AB = 6\\) cm, \\(BC = 9\\) cm, \\(CD = 7\\) cm, \\(\\angle ABC = 80^{\\circ}\\) and \\(\\angle BCD = 110^{\\circ}\\). Added the two angles, \\(80^{\\circ} + 110^{\\circ} = 190^{\\circ}\\), and took a total above \\(180^{\\circ}\\) as impossible. That limit belongs to angles on a straight line, and here the angles lie between the sides in turn, so the plan builds one quadrilateral.",
        "misconceptionId": "G8-ROTATE:r4-C"
      },
      {
        "text": "\\(AB = 7\\) cm, \\(BC = 10\\) cm, \\(\\angle DAB = 100^{\\circ}\\), \\(\\angle ABC = 85^{\\circ}\\) and \\(\\angle BCD = 90^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(AB = 7\\) cm, \\(BC = 10\\) cm, \\(\\angle DAB = 100^{\\circ}\\), \\(\\angle ABC = 85^{\\circ}\\) and \\(\\angle BCD = 90^{\\circ}\\). Thought the fourth angle ∠CDA had to be given as well. The three angles add to \\(100^{\\circ} + 85^{\\circ} + 90^{\\circ} = 275^{\\circ}\\), so \\(\\angle CDA = 360^{\\circ} − 275^{\\circ} = 85^{\\circ}\\) follows, and two adjacent sides with three angles fix one quadrilateral.",
        "misconceptionId": "G8-QUADNAME:r4-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the set of five that does not fix a quadrilateral.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-INCOMPLETE:r4-B",
        "description": "Chose \\(AB = 11\\) cm, \\(BC = 9\\) cm, \\(CD = 10\\) cm, \\(DA = 8\\) cm and \\(BD = 12\\) cm",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Took the diagonal BD as useless without the other diagonal.",
        "remediation": "Triangle ABD has sides \\(11\\), \\(8\\) and \\(12\\) and triangle BCD has sides \\(9\\), \\(10\\) and \\(12\\), and \\(11 + 8 = 19\\) and \\(9 + 10 = 19\\) both beat \\(12\\), so BD alone is enough."
      },
      {
        "misconceptionId": "G8-ROTATE:r4-C",
        "description": "Chose \\(AB = 6\\) cm, \\(BC = 9\\) cm, \\(CD = 7\\) cm, \\(\\angle ABC = 80^{\\circ}\\) and \\(\\angle BCD = 110^{\\circ}\\)",
        "rootCause": "Rotation Turned the Wrong Way or About the Wrong Centre — Added the two angles, \\(80^{\\circ} + 110^{\\circ} = 190^{\\circ}\\), and took a total above \\(180^{\\circ}\\) as impossible.",
        "remediation": "That limit belongs to angles on a straight line, and here the angles lie between the sides in turn, so the plan builds one quadrilateral."
      },
      {
        "misconceptionId": "G8-QUADNAME:r4-D",
        "description": "Chose \\(AB = 7\\) cm, \\(BC = 10\\) cm, \\(\\angle DAB = 100^{\\circ}\\), \\(\\angle ABC = 85^{\\circ}\\) and \\(\\angle BCD = 90^{\\circ}\\)",
        "rootCause": "Quadrilateral Named From the Wrong Property (Parallel and Equal Sides) — Thought the fourth angle ∠CDA had to be given as well.",
        "remediation": "The three angles add to \\(100^{\\circ} + 85^{\\circ} + 90^{\\circ} = 275^{\\circ}\\), so \\(\\angle CDA = 360^{\\circ} − 275^{\\circ} = 85^{\\circ}\\) follows, and two adjacent sides with three angles fix one quadrilateral."
      }
    ]
  },
  {
    "itemId": "r5",
    "order": 5,
    "cluster": "C5",
    "clusterName": "Constructions, described",
    "question": "A gate frame PQRS is to have \\(PQ = QR = 9\\) cm, \\(RS = 5\\) cm and \\(SP = 6\\) cm, with S on the side of PR away from Q. Steps \\(1\\) to \\(3\\) are done. Do the arcs of Step 4 meet, so that the construction fixes S? Step 1: Draw \\(PQ = 9\\) cm. Step 2: At P and at Q build \\(60^{\\circ}\\) angles above PQ with arcs, and let their arms meet at R. Step 3: Join PR and QR. Step 4: With centre P radius \\(6\\) cm and centre R radius \\(5\\) cm draw arcs to meet at S.",
    "options": [
      {
        "text": "Yes: \\(PR = 9\\) cm, and \\(5\\) cm + \\(6\\) cm is more than \\(9\\) cm, so the arcs meet",
        "correct": true,
        "feedback": "Correct. The angles at P and Q are \\(60^{\\circ}\\), so the angle at R is \\(180^{\\circ} − 60^{\\circ} − 60^{\\circ} = 60^{\\circ}\\) and triangle PQR is equilateral, giving \\(PR = 9\\) cm. Then \\(5\\) cm + \\(6\\) cm = \\(11\\) cm is more than \\(9\\) cm, so the arcs meet."
      },
      {
        "text": "No: \\(5\\) cm is less than \\(PR = 9\\) cm, so the arc from R cannot reach the arc from P",
        "correct": false,
        "feedback": "Chose No: \\(5\\) cm is less than \\(PR = 9\\) cm, so the arc from R cannot reach the arc from P. Compared one radius with the distance between the centres, but the two radii add: \\(5 + 6 = 11\\) is more than \\(9\\), so the arcs overlap and meet.",
        "misconceptionId": "G8-CIRCLE:r5-B"
      },
      {
        "text": "No: \\(5\\) cm + \\(6\\) cm is not equal to \\(PR = 9\\) cm, so the arcs cannot meet",
        "correct": false,
        "feedback": "Chose No: \\(5\\) cm + \\(6\\) cm is not equal to \\(PR = 9\\) cm, so the arcs cannot meet. Tested for equality of the radii sum and the distance, \\(5 + 6 = 11\\), but arcs meet whenever the sum is more than the distance, and \\(11\\) is more than \\(9\\).",
        "misconceptionId": "G8-CIRCLE:r5-C"
      },
      {
        "text": "No: two arcs from P and R meet at two points, so S is not fixed",
        "correct": false,
        "feedback": "Chose No: two arcs from P and R meet at two points, so S is not fixed. Counted the two meeting points as a failure, but one lies on each side of PR and the frame takes the stated one, so S is fixed.",
        "misconceptionId": "G8-COUNT:r5-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for deciding whether the arcs of a construction meet.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-CIRCLE:r5-B",
        "description": "Chose No: \\(5\\) cm is less than \\(PR = 9\\) cm, so the arc from R cannot reach the arc from P",
        "rootCause": "Circle Parts Confused (Radius, Diameter, Chord) — Compared one radius with the distance between the centres, but the two radii add: \\(5 + 6 = 11\\) is more than \\(9\\), so the arcs overlap and meet.",
        "remediation": "A radius runs from the centre to the circle; a diameter goes right across through the centre and is twice the radius, the longest chord; a chord joins two points on the circle; a tangent touches it at one point."
      },
      {
        "misconceptionId": "G8-CIRCLE:r5-C",
        "description": "Chose No: \\(5\\) cm + \\(6\\) cm is not equal to \\(PR = 9\\) cm, so the arcs cannot meet",
        "rootCause": "Circle Parts Confused (Radius, Diameter, Chord) — Tested for equality of the radii sum and the distance, \\(5 + 6 = 11\\), but arcs meet whenever the sum is more than the distance, and \\(11\\) is more than \\(9\\).",
        "remediation": "A radius runs from the centre to the circle; a diameter goes right across through the centre and is twice the radius, the longest chord; a chord joins two points on the circle; a tangent touches it at one point."
      },
      {
        "misconceptionId": "G8-COUNT:r5-D",
        "description": "Chose No: two arcs from P and R meet at two points, so S is not fixed",
        "rootCause": "Counting Off-By-One — Counted the two meeting points as a failure, but one lies on each side of PR and the frame takes the stated one, so S is fixed.",
        "remediation": "Count with a small case first and decide whether the end points are included."
      }
    ]
  },
  {
    "itemId": "r6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Congruent, similar and symmetric quadrilaterals",
    "question": "A rectangle tile ABCD that is not a square measures \\(3\\) cm by \\(5\\) cm. A similar tile PQRS is made with scale factor \\(2\\). Which ONE statement about PQRS is true?",
    "options": [
      {
        "text": "PQRS has rotational order \\(2\\) and a perimeter of \\(64\\) cm",
        "correct": false,
        "feedback": "Chose PQRS has rotational order \\(2\\) and a perimeter of \\(64\\) cm. Doubled twice for the perimeter: \\(16 × 2 × 2 = 64\\), but only the lengths are doubled once, so the perimeter is \\(16 × 2 = 32\\) cm.",
        "misconceptionId": "G8-AREAPERIM:r6-A"
      },
      {
        "text": "PQRS has rotational order \\(2\\) and a perimeter of \\(32\\) cm",
        "correct": true,
        "feedback": "Correct. ABCD has perimeter \\(2 × (3 + 5) = 16\\) cm, so PQRS has \\(16 × 2 = 32\\) cm. A rectangle that is not a square has rotational order \\(2\\), and an enlargement keeps it."
      },
      {
        "text": "PQRS has rotational order \\(4\\) and a perimeter of \\(32\\) cm",
        "correct": false,
        "feedback": "Chose PQRS has rotational order \\(4\\) and a perimeter of \\(32\\) cm. Gave the rectangle the order of a square: only a square fits after each quarter-turn, and a rectangle that is not a square has order \\(2\\).",
        "misconceptionId": "G8-ORDERROT:r6-C"
      },
      {
        "text": "PQRS has rotational order \\(1\\) and a perimeter of \\(32\\) cm",
        "correct": false,
        "feedback": "Chose PQRS has rotational order \\(1\\) and a perimeter of \\(32\\) cm. Took the rectangle for a shape with no turn symmetry: a half-turn about its centre fits it onto itself, so the order is \\(2\\) and the order stays \\(2\\) after enlarging.",
        "misconceptionId": "G8-ORDERROT:r6-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the symmetry and perimeter of an enlarged rhombus.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-AREAPERIM:r6-A",
        "description": "Chose PQRS has rotational order \\(2\\) and a perimeter of \\(64\\) cm",
        "rootCause": "Area and Perimeter Confused — Doubled twice for the perimeter: \\(16 × 2 × 2 = 64\\), but only the lengths are doubled once, so the perimeter is \\(16 × 2 = 32\\) cm.",
        "remediation": "Perimeter is the distance round the edge, in cm or m. Area is the space inside, counted in squares, cm² or m²."
      },
      {
        "misconceptionId": "G8-ORDERROT:r6-C",
        "description": "Chose PQRS has rotational order \\(4\\) and a perimeter of \\(32\\) cm",
        "rootCause": "Order of Rotational Symmetry Miscounted (Fits in a Full Turn) — Gave the rectangle the order of a square: only a square fits after each quarter-turn, and a rectangle that is not a square has order \\(2\\).",
        "remediation": "The order counts how many times a shape fits onto itself in one full turn, including the full turn itself: order = 360° ÷ the smallest turn that fits. A shape that fits only after a full turn has order 1."
      },
      {
        "misconceptionId": "G8-ORDERROT:r6-D",
        "description": "Chose PQRS has rotational order \\(1\\) and a perimeter of \\(32\\) cm",
        "rootCause": "Order of Rotational Symmetry Miscounted (Fits in a Full Turn) — Took the rectangle for a shape with no turn symmetry: a half-turn about its centre fits it onto itself, so the order is \\(2\\) and the order stays \\(2\\) after enlarging.",
        "remediation": "The order counts how many times a shape fits onto itself in one full turn, including the full turn itself: order = 360° ÷ the smallest turn that fits. A shape that fits only after a full turn has order 1."
      }
    ]
  },
  {
    "itemId": "r7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Family and hierarchy",
    "question": "A craftsman wants one exact frame from as few measurements as possible. Which of these claims about frames holds in every case?",
    "options": [
      {
        "text": "A rhombus with a diagonal of \\(10\\) cm makes exactly one frame.",
        "correct": false,
        "feedback": "Chose A rhombus with a diagonal of \\(10\\) cm makes exactly one frame. Used one diagonal and forgot that a rhombus needs a second measurement. A narrow rhombus and a wide one can share a diagonal of \\(10\\) cm, so the frame is not fixed.",
        "misconceptionId": "G8-QUADNAME:r7-A"
      },
      {
        "text": "Corners of \\(60^{\\circ}\\), \\(80^{\\circ}\\), \\(100^{\\circ}\\) and \\(130^{\\circ}\\) can be the four corners of a frame.",
        "correct": false,
        "feedback": "Chose Corners of \\(60^{\\circ}\\), \\(80^{\\circ}\\), \\(100^{\\circ}\\) and \\(130^{\\circ}\\) can be the four corners of a frame. Never added the corners. \\(60^{\\circ} + 80^{\\circ} = 140^{\\circ}\\), \\(140^{\\circ} + 100^{\\circ} = 240^{\\circ}\\) and \\(240^{\\circ} + 130^{\\circ} = 370^{\\circ}\\), but the four corners of a frame add to \\(360^{\\circ}\\), so they cannot fit.",
        "misconceptionId": "G8-POLYNAME:r7-B"
      },
      {
        "text": "A rectangle with sides \\(8\\) cm and \\(6\\) cm makes exactly one frame, and its perimeter is \\(28\\) cm.",
        "correct": true,
        "feedback": "Correct. A rectangle has four right angles and equal opposite sides, so its length \\(8\\) cm and breadth \\(6\\) cm, \\(2\\) measurements, fix every side and angle. Its perimeter is \\(8 + 6 = 14\\), then \\(14 × 2 = 28\\) cm."
      },
      {
        "text": "A kite with sides \\(5\\) cm and \\(8\\) cm makes exactly one frame.",
        "correct": false,
        "feedback": "Chose A kite with sides \\(5\\) cm and \\(8\\) cm makes exactly one frame. Used the two side lengths and left out the angle between the equal sides. The kite can open to different angles, so a third measurement is needed.",
        "misconceptionId": "G8-INCOMPLETE:r7-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the measurements that fix a quadrilateral.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-QUADNAME:r7-A",
        "description": "Chose A rhombus with a diagonal of \\(10\\) cm makes exactly one frame.",
        "rootCause": "Quadrilateral Named From the Wrong Property (Parallel and Equal Sides) — Used one diagonal and forgot that a rhombus needs a second measurement.",
        "remediation": "A narrow rhombus and a wide one can share a diagonal of \\(10\\) cm, so the frame is not fixed."
      },
      {
        "misconceptionId": "G8-POLYNAME:r7-B",
        "description": "Chose Corners of \\(60^{\\circ}\\), \\(80^{\\circ}\\), \\(100^{\\circ}\\) and \\(130^{\\circ}\\) can be the four corners of a frame.",
        "rootCause": "Polygon Named by the Wrong Number of Sides — Never added the corners.",
        "remediation": "\\(60^{\\circ} + 80^{\\circ} = 140^{\\circ}\\), \\(140^{\\circ} + 100^{\\circ} = 240^{\\circ}\\) and \\(240^{\\circ} + 130^{\\circ} = 370^{\\circ}\\), but the four corners of a frame add to \\(360^{\\circ}\\), so they cannot fit."
      },
      {
        "misconceptionId": "G8-INCOMPLETE:r7-D",
        "description": "Chose A kite with sides \\(5\\) cm and \\(8\\) cm makes exactly one frame.",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Used the two side lengths and left out the angle between the equal sides.",
        "remediation": "The kite can open to different angles, so a third measurement is needed."
      }
    ]
  },
  {
    "itemId": "r8",
    "order": 8,
    "cluster": "C2",
    "clusterName": "Angles and sides",
    "question": "In kite ABCD, \\(AB = AD\\) and \\(CB = CD\\), \\(\\angle ABC = 110^{\\circ}\\) and \\(\\angle BCD = 60^{\\circ}\\). A learner finds ∠DAB. Which line contains the first mistake? Line \\(1\\): \\(\\angle CDA = \\angle ABC = 110^{\\circ}\\) Line \\(2\\): \\(110^{\\circ} + 110^{\\circ} + 60^{\\circ} = 280^{\\circ}\\) Line \\(3\\): \\(\\angle DAB = 280^{\\circ} − 180^{\\circ} = 100^{\\circ}\\) Line \\(4\\): \\(100^{\\circ} − 60^{\\circ} = 40^{\\circ}\\)",
    "options": [
      {
        "text": "Line \\(1\\) (\\(\\angle CDA = \\angle ABC = 110^{\\circ}\\))",
        "correct": false,
        "feedback": "Chose Line \\(1\\) (\\(\\angle CDA = \\angle ABC = 110^{\\circ}\\)). Expected ∠CDA to match ∠DAB, as in a parallelogram. A kite's equal angles lie between the unequal sides, which are ∠ABC and ∠CDA, so Line \\(1\\) is correct.",
        "misconceptionId": "G8-QUADNAME:r8-A"
      },
      {
        "text": "Line \\(2\\) (\\(110^{\\circ} + 110^{\\circ} + 60^{\\circ} = 280^{\\circ}\\))",
        "correct": false,
        "feedback": "Chose Line \\(2\\) (\\(110^{\\circ} + 110^{\\circ} + 60^{\\circ} = 280^{\\circ}\\)). Doubted that only three angles are added, expecting all four. ∠DAB is the unknown, so the three known angles add to \\(280^{\\circ}\\) and Line \\(2\\) is correct.",
        "misconceptionId": "G8-INCOMPLETE:r8-B"
      },
      {
        "text": "Line \\(4\\) (\\(100^{\\circ} − 60^{\\circ} = 40^{\\circ}\\))",
        "correct": false,
        "feedback": "Chose Line \\(4\\) (\\(100^{\\circ} − 60^{\\circ} = 40^{\\circ}\\)). Blamed the last line because \\(40^{\\circ}\\) looks an odd result, but \\(100^{\\circ} − 60^{\\circ} = 40^{\\circ}\\) is subtracted correctly for the values above. The error began in Line \\(3\\).",
        "misconceptionId": "G8-PARITY:r8-C"
      },
      {
        "text": "Line \\(3\\) (\\(\\angle DAB = 280^{\\circ} − 180^{\\circ} = 100^{\\circ}\\))",
        "correct": true,
        "feedback": "Correct. The four angles of a quadrilateral total \\(360^{\\circ}\\), so Line \\(3\\) should read \\(\\angle DAB = 360^{\\circ} − 280^{\\circ} = 80^{\\circ}\\); it used \\(180^{\\circ}\\) and took the difference. Line \\(4\\) only subtracts the values written before it."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the first mistake in an angle chain.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-QUADNAME:r8-A",
        "description": "Chose Line \\(1\\) (\\(\\angle CDA = \\angle ABC = 110^{\\circ}\\))",
        "rootCause": "Quadrilateral Named From the Wrong Property (Parallel and Equal Sides) — Expected ∠CDA to match ∠DAB, as in a parallelogram.",
        "remediation": "A kite's equal angles lie between the unequal sides, which are ∠ABC and ∠CDA, so Line \\(1\\) is correct."
      },
      {
        "misconceptionId": "G8-INCOMPLETE:r8-B",
        "description": "Chose Line \\(2\\) (\\(110^{\\circ} + 110^{\\circ} + 60^{\\circ} = 280^{\\circ}\\))",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Doubted that only three angles are added, expecting all four. ∠DAB is the unknown, so the three known angles add to \\(280^{\\circ}\\) and Line \\(2\\) is correct.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G8-PARITY:r8-C",
        "description": "Chose Line \\(4\\) (\\(100^{\\circ} − 60^{\\circ} = 40^{\\circ}\\))",
        "rootCause": "Odd or Even Judged by the Wrong Digit — Blamed the last line because \\(40^{\\circ}\\) looks an odd result, but \\(100^{\\circ} − 60^{\\circ} = 40^{\\circ}\\) is subtracted correctly for the values above.",
        "remediation": "The error began in Line \\(3\\)."
      }
    ]
  },
  {
    "itemId": "r9",
    "order": 9,
    "cluster": "C3",
    "clusterName": "Diagonals",
    "question": "A signboard maker lists four claims about diagonals. A claim is not always true if some figure of that kind makes it false. Which ONE claim is NOT always true?",
    "options": [
      {
        "text": "Every kite has diagonals that bisect its angles.",
        "correct": true,
        "feedback": "Correct. In a kite only the diagonal through the corners where the equal sides meet bisects the angles at its ends, and the other diagonal bisects none, so a kite does not always have diagonals that bisect its angles."
      },
      {
        "text": "Every square has diagonals that cross at right angles and are equal.",
        "correct": false,
        "feedback": "Chose Every square has diagonals that cross at right angles and are equal. Took the two facts as belonging to different figures, perpendicular to the rhombus and equal to the rectangle. A square is both, so it has both and the claim is always true.",
        "misconceptionId": "G8-QUADNAME:r9-B"
      },
      {
        "text": "Every rhombus has diagonals that bisect its angles.",
        "correct": false,
        "feedback": "Chose Every rhombus has diagonals that bisect its angles. Took angle-bisecting diagonals as a fact about squares only. Each diagonal of a rhombus cuts the angles at its ends in half, so the claim is always true.",
        "misconceptionId": "G8-INCOMPLETE:r9-C"
      },
      {
        "text": "Every rectangle has diagonals that bisect each other and are equal.",
        "correct": false,
        "feedback": "Chose Every rectangle has diagonals that bisect each other and are equal. Doubted that both facts hold together, as if equal diagonals could not bisect each other. A rectangle's diagonals are equal and bisect each other, so the claim is always true.",
        "misconceptionId": "G8-BISECT:r9-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding which diagonal statement is not always true.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-QUADNAME:r9-B",
        "description": "Chose Every square has diagonals that cross at right angles and are equal.",
        "rootCause": "Quadrilateral Named From the Wrong Property (Parallel and Equal Sides) — Took the two facts as belonging to different figures, perpendicular to the rhombus and equal to the rectangle.",
        "remediation": "A square is both, so it has both and the claim is always true."
      },
      {
        "misconceptionId": "G8-INCOMPLETE:r9-C",
        "description": "Chose Every rhombus has diagonals that bisect its angles.",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Took angle-bisecting diagonals as a fact about squares only.",
        "remediation": "Each diagonal of a rhombus cuts the angles at its ends in half, so the claim is always true."
      },
      {
        "misconceptionId": "G8-BISECT:r9-D",
        "description": "Chose Every rectangle has diagonals that bisect each other and are equal.",
        "rootCause": "Bisected Angle Halved or Doubled Wrongly (Angle Bisector) — Doubted that both facts hold together, as if equal diagonals could not bisect each other.",
        "remediation": "A rectangle's diagonals are equal and bisect each other, so the claim is always true."
      }
    ]
  },
  {
    "itemId": "r10",
    "order": 10,
    "cluster": "C4",
    "clusterName": "How many measurements fix a quadrilateral",
    "question": "A student argues that \\(AB = 7\\) cm, \\(BC = 9\\) cm, \\(\\angle DAB = 95^{\\circ}\\), \\(\\angle ABC = 85^{\\circ}\\) and \\(\\angle BCD = 110^{\\circ}\\) fix one quadrilateral ABCD. Which line contains the first mistake? Line \\(1\\): ∠DAB, ∠ABC and ∠BCD are all known Line \\(2\\): They add to \\(95^{\\circ} + 85^{\\circ} + 110^{\\circ} = 290^{\\circ}\\) Line \\(3\\): So \\(\\angle CDA = 360^{\\circ} − 290^{\\circ} = 80^{\\circ}\\) Line \\(4\\): So AB, BC and these three angles fix one quadrilateral",
    "options": [
      {
        "text": "Line \\(1\\) (∠DAB, ∠ABC and ∠BCD are all known)",
        "correct": false,
        "feedback": "Chose Line \\(1\\) (∠DAB, ∠ABC and ∠BCD are all known). Doubted that the three angles are known, but all three are given in the question, so Line \\(1\\) is true.",
        "misconceptionId": "G8-ANGLESUM:r10-A"
      },
      {
        "text": "Line \\(2\\) (They add to \\(95^{\\circ} + 85^{\\circ} + 110^{\\circ} = 290^{\\circ}\\))",
        "correct": false,
        "feedback": "Chose Line \\(2\\) (They add to \\(95^{\\circ} + 85^{\\circ} + 110^{\\circ} = 290^{\\circ}\\)). Suspected the addition, but \\(95^{\\circ} + 85^{\\circ} = 180^{\\circ}\\) and \\(180^{\\circ} + 110^{\\circ} = 290^{\\circ}\\), so Line \\(2\\) is true.",
        "misconceptionId": "G8-OTHER:r10-B"
      },
      {
        "text": "Line \\(3\\) (So \\(\\angle CDA = 360^{\\circ} − 290^{\\circ} = 80^{\\circ}\\))",
        "correct": true,
        "feedback": "Correct. Line \\(3\\) is the first mistake: \\(360^{\\circ} − 290^{\\circ} = 70^{\\circ}\\), so \\(\\angle CDA = 70^{\\circ}\\), not \\(80^{\\circ}\\). Lines \\(1\\) and \\(2\\) are true, and Line \\(4\\) holds whatever the fourth angle is."
      },
      {
        "text": "Line \\(4\\) (So AB, BC and these three angles fix one quadrilateral)",
        "correct": false,
        "feedback": "Chose Line \\(4\\) (So AB, BC and these three angles fix one quadrilateral). Rejected the conclusion, but two adjacent sides with three angles fix one quadrilateral, so it is sound. The slip is the subtraction two lines earlier.",
        "misconceptionId": "G8-QUADNAME:r10-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the first mistake in a uniqueness argument.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-ANGLESUM:r10-A",
        "description": "Chose Line \\(1\\) (∠DAB, ∠ABC and ∠BCD are all known)",
        "rootCause": "Angle Total Used Wrongly (Line, Point, Triangle, Quadrilateral) — Doubted that the three angles are known, but all three are given in the question, so Line \\(1\\) is true.",
        "remediation": "Angles on a straight line add to 180°, round a point to 360°, in a triangle to 180° and in a quadrilateral to 360°. Take every given angle off the right total."
      },
      {
        "misconceptionId": "G8-OTHER:r10-B",
        "description": "Chose Line \\(2\\) (They add to \\(95^{\\circ} + 85^{\\circ} + 110^{\\circ} = 290^{\\circ}\\))",
        "rootCause": "Not Yet Grouped (Grade 8) — Suspected the addition, but \\(95^{\\circ} + 85^{\\circ} = 180^{\\circ}\\) and \\(180^{\\circ} + 110^{\\circ} = 290^{\\circ}\\), so Line \\(2\\) is true.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G8-QUADNAME:r10-D",
        "description": "Chose Line \\(4\\) (So AB, BC and these three angles fix one quadrilateral)",
        "rootCause": "Quadrilateral Named From the Wrong Property (Parallel and Equal Sides) — Rejected the conclusion, but two adjacent sides with three angles fix one quadrilateral, so it is sound.",
        "remediation": "The slip is the subtraction two lines earlier."
      }
    ]
  },
  {
    "itemId": "r11",
    "order": 11,
    "cluster": "C5",
    "clusterName": "Constructions, described",
    "question": "A learner builds parallelogram ABCD with \\(BC = 7\\) cm, \\(AB = 5\\) cm and \\(\\angle ABC = 60^{\\circ}\\). Which line contains the first mistake? Line \\(1\\): \\(BC = 7\\) cm is drawn, and A is marked with \\(\\angle ABC = 60^{\\circ}\\) and \\(BA = 5\\) cm. Line \\(2\\): D is the meeting point of arcs \\(7\\) cm from A and \\(5\\) cm from C, on the same side of AC as B. Line \\(3\\): CD and DA are joined. Line \\(4\\): So \\(AD = 7\\) cm and \\(CD = 5\\) cm, equal to the opposite sides.",
    "options": [
      {
        "text": "Line \\(4\\) (So \\(AD = 7\\) cm and \\(CD = 5\\) cm, equal to the opposite sides)",
        "correct": false,
        "feedback": "Chose Line \\(4\\) (So \\(AD = 7\\) cm and \\(CD = 5\\) cm, equal to the opposite sides). Doubted that opposite sides can be equal, but \\(AD = BC = 7\\) cm and \\(CD = AB = 5\\) cm are the equal opposite sides of a parallelogram, so Line \\(4\\) is correct.",
        "misconceptionId": "G8-QUADNAME:r11-A"
      },
      {
        "text": "Line \\(2\\) (D is the meeting point of arcs \\(7\\) cm from A and \\(5\\) cm from C, on the same side of AC as B)",
        "correct": true,
        "feedback": "Correct. The arcs meet at two points, and a parallelogram ABCD needs D on the opposite side of AC from B. Line \\(2\\) takes the point on B's side, so the quadrilateral does not close as a parallelogram."
      },
      {
        "text": "Line \\(3\\) (CD and DA are joined)",
        "correct": false,
        "feedback": "Chose Line \\(3\\) (CD and DA are joined). Blamed the joining of the sides, but joining CD and DA is the right last drawing step for either meeting point, so Line \\(3\\) is correct.",
        "misconceptionId": "G8-STEPCOUNT:r11-C"
      },
      {
        "text": "Line \\(1\\) (\\(BC = 7\\) cm is drawn, and A is marked with \\(\\angle ABC = 60^{\\circ}\\) and \\(BA = 5\\) cm)",
        "correct": false,
        "feedback": "Chose Line \\(1\\) (\\(BC = 7\\) cm is drawn, and A is marked with \\(\\angle ABC = 60^{\\circ}\\) and \\(BA = 5\\) cm). Doubted that arcs can give a \\(60^{\\circ}\\) angle, but an equilateral triangle on BC gives \\(60^{\\circ}\\), so Line \\(1\\) is correct.",
        "misconceptionId": "G8-CONSTRUCT:r11-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for choosing between the two meeting points of arcs.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-QUADNAME:r11-A",
        "description": "Chose Line \\(4\\) (So \\(AD = 7\\) cm and \\(CD = 5\\) cm, equal to the opposite sides)",
        "rootCause": "Quadrilateral Named From the Wrong Property (Parallel and Equal Sides) — Doubted that opposite sides can be equal, but \\(AD = BC = 7\\) cm and \\(CD = AB = 5\\) cm are the equal opposite sides of a parallelogram, so Line \\(4\\) is correct.",
        "remediation": "Trapezium: exactly one pair of parallel sides. Parallelogram: two pairs. Rhombus: four equal sides. Rectangle: four right angles. Square: both. Kite: two pairs of equal sides next to each other."
      },
      {
        "misconceptionId": "G8-STEPCOUNT:r11-C",
        "description": "Chose Line \\(3\\) (CD and DA are joined)",
        "rootCause": "Counting Pattern Step Misapplied — Blamed the joining of the sides, but joining CD and DA is the right last drawing step for either meeting point, so Line \\(3\\) is correct.",
        "remediation": "Find the size of one step, check the direction (up or down), and count the steps one at a time."
      },
      {
        "misconceptionId": "G8-CONSTRUCT:r11-D",
        "description": "Chose Line \\(1\\) (\\(BC = 7\\) cm is drawn, and A is marked with \\(\\angle ABC = 60^{\\circ}\\) and \\(BA = 5\\) cm)",
        "rootCause": "Construction Step Misused (Compass Arcs on an Angle) — Doubted that arcs can give a \\(60^{\\circ}\\) angle, but an equilateral triangle on BC gives \\(60^{\\circ}\\), so Line \\(1\\) is correct.",
        "remediation": "The compass point stays on the centre and the setting is the distance to the pencil. Equal arcs from both ends of a segment give 60°; wider equal arcs from two marks give a perpendicular or a bisector."
      }
    ]
  },
  {
    "itemId": "r12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Congruent, similar and symmetric quadrilaterals",
    "question": "A rhombus tile ABCD with \\(\\angle DAB = 60^{\\circ}\\) is enlarged by scale factor \\(3\\) about O to the rhombus PQRS in the figure. The shorter diagonal QS is \\(15\\) cm. What is the perimeter of ABCD?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 387.917 288.617\" width=\"387.917\" height=\"288.617\" role=\"img\" aria-label=\"A quadrilateral PQRS; angles marked: 60° at P; a dashed diagonal QS.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A quadrilateral PQRS; angles marked: 60° at P; a dashed diagonal QS.</title>\n<polygon class=\"quad\" data-names=\"PQRS\" points=\"76.958,211.858 232.958,211.858 310.958,76.758 154.958,76.758\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<line class=\"diagonal\" x1=\"232.958\" y1=\"211.858\" x2=\"154.958\" y2=\"76.758\" stroke=\"#bb7125\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<path class=\"angle-arc\" d=\"M 104.258 211.858 A 27.3 27.3 0 0 0 90.608 188.216\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2\"/>\n<text stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" class=\"angle-label\" x=\"118.72\" y=\"187.747\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">60°</text>\n<text class=\"vertex\" x=\"65.7\" y=\"218.358\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">P</text>\n<text class=\"vertex\" x=\"239.458\" y=\"223.117\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">Q</text>\n<text class=\"vertex\" x=\"322.217\" y=\"70.258\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">R</text>\n<text class=\"vertex\" x=\"148.458\" y=\"65.5\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">S</text>\n</svg></div>",
    "options": [
      {
        "text": "perimeter \\(60\\) cm",
        "correct": false,
        "feedback": "Chose perimeter \\(60\\) cm. Found the perimeter of PQRS, \\(4 × 15 = 60\\), and did not shrink back to ABCD. The perimeter of ABCD is \\(60 ÷ 3 = 20\\) cm.",
        "misconceptionId": "G8-AREAPERIM:r12-A"
      },
      {
        "text": "perimeter \\(10\\) cm",
        "correct": false,
        "feedback": "Chose perimeter \\(10\\) cm. Doubled the side of ABCD, \\(2 × 5 = 10\\), as though a rhombus had two sides. A rhombus has four equal sides, so the perimeter is \\(4 × 5 = 20\\) cm.",
        "misconceptionId": "G8-QUADNAME:r12-B"
      },
      {
        "text": "perimeter \\(5\\) cm",
        "correct": false,
        "feedback": "Chose perimeter \\(5\\) cm. Found the side of ABCD, \\(15 ÷ 3 = 5\\), and gave it as the perimeter. The perimeter takes all four sides: \\(4 × 5 = 20\\) cm.",
        "misconceptionId": "G8-AREAPERIM:r12-C"
      },
      {
        "text": "perimeter \\(20\\) cm",
        "correct": true,
        "feedback": "Correct. The enlargement leaves \\(\\angle SPQ = 60^{\\circ}\\), so triangle PQS is equilateral and \\(PQ = QS = 15\\) cm. Then \\(AB = 15 ÷ 3 = 5\\) cm and the perimeter of ABCD is \\(4 × 5 = 20\\) cm."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the perimeter of an enlarged rhombus.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-AREAPERIM:r12-A",
        "description": "Chose perimeter \\(60\\) cm",
        "rootCause": "Area and Perimeter Confused — Found the perimeter of PQRS, \\(4 × 15 = 60\\), and did not shrink back to ABCD.",
        "remediation": "The perimeter of ABCD is \\(60 ÷ 3 = 20\\) cm."
      },
      {
        "misconceptionId": "G8-QUADNAME:r12-B",
        "description": "Chose perimeter \\(10\\) cm",
        "rootCause": "Quadrilateral Named From the Wrong Property (Parallel and Equal Sides) — Doubled the side of ABCD, \\(2 × 5 = 10\\), as though a rhombus had two sides.",
        "remediation": "A rhombus has four equal sides, so the perimeter is \\(4 × 5 = 20\\) cm."
      },
      {
        "misconceptionId": "G8-AREAPERIM:r12-C",
        "description": "Chose perimeter \\(5\\) cm",
        "rootCause": "Area and Perimeter Confused — Found the side of ABCD, \\(15 ÷ 3 = 5\\), and gave it as the perimeter.",
        "remediation": "The perimeter takes all four sides: \\(4 × 5 = 20\\) cm."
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
  title: "Quadrilaterals — Synthesis",
  subtitle: "Grade 8 · Level 3 · Synthesis",
  description: "The quadrilateral family, angles and sides, diagonals, how many measurements fix a quadrilateral, constructions, and congruent, similar and symmetric quadrilaterals — warm-up, diagnostic, and spaced recheck for synthesis.",
  clusterNames: CLUSTER_NAMES,
  gateReviewHTML: "<p><strong>Warm-up done.</strong> This level joins ideas together, including finding the first mistake in a worked solution and deciding which statement about quadrilaterals is always, or not always, true. Many questions join two ideas, so write your working before you choose. It is untimed. A quadrilateral has four sides. Its corners are named in order, so ABCD has sides AB, BC, CD and DA and diagonals AC and BD. ∠ABC is the angle at B. AB ∥ CD means AB is parallel to CD. A trapezium here is a quadrilateral with at least one pair of parallel sides. You do not need a calculator, and you may not use one. Unless a question says otherwise, a quadrilateral ABCD has its corners in order round it and its diagonals inside it, and a shape counts as a special case of every family that contains it (a square is a rectangle and a rhombus, and a rhombus is a parallelogram and a kite). Some questions show a figure: read it carefully. A figure is drawn exactly unless the question says it is not drawn to scale. Some questions show a figure: read it carefully; it is drawn exactly unless the question says it is not to scale.</p><p>You will meet all six topics, mixed together. Take your time.</p>",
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
