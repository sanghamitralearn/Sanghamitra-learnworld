// Quadrilaterals — Grade 8, Level 4 (Speed & Strategy).
// Warm-up, diagnostic and spaced recheck items, converted from
// ch20-quadrilaterals-level-4.json (v4 text bank) by seed/tools/convertG8Json.js.
// Run with: node seed/mathSeedG8Ch20QuadrilateralsL4.js
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const MathChapter = require('../model/MathChapter');
const MathQuestion = require('../model/MathQuestion');

const GRADE = "grade-8";
const GRADE_LABEL = "Grade 8";
const CHAPTER_SLUG = "ch-20-quadrilaterals";
const CHAPTER_NAME = "Quadrilaterals";
const LEVEL = 4;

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
    "cluster": "C3",
    "clusterName": "Diagonals",
    "tier": "H",
    "question": "A tile PQRS has four equal sides, and the diagonal PR makes \\(\\angle QPR = 27^{\\circ}\\). What is the size of ∠PQR?",
    "options": [
      {
        "text": "\\(126^{\\circ}\\)",
        "correct": true,
        "feedback": "Correct. Four equal sides make PQRS a rhombus, so the diagonal PR halves the corner at P and the whole corner is \\(2\\) × \\(27^{\\circ} = 54^{\\circ}\\). Neighbouring corners add to \\(180^{\\circ}\\), so \\(\\angle PQR = 180^{\\circ} − 54^{\\circ} = 126^{\\circ}\\)."
      },
      {
        "text": "\\(54^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(54^{\\circ}\\). Doubled \\(27^{\\circ}\\) to get the corner at P, \\(2\\) × \\(27^{\\circ} = 54^{\\circ}\\), and stopped there. ∠PQR is the next corner, and the two corners add to \\(180^{\\circ}\\), so ∠PQR is not \\(54^{\\circ}\\).",
        "misconceptionId": "G8-POLYNAME:w1-B"
      },
      {
        "text": "\\(153^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(153^{\\circ}\\). Subtracted \\(27^{\\circ}\\) from \\(180^{\\circ}\\), \\(180^{\\circ} − 27^{\\circ} = 153^{\\circ}\\), as if ∠QPR and ∠PQR were neighbouring corners. ∠QPR is only half of the corner at P, so the working has to begin with the doubling.",
        "misconceptionId": "G8-POLYNAME:w1-C"
      },
      {
        "text": "\\(27^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(27^{\\circ}\\). Read the given ∠QPR as the angle asked for. ∠QPR is only part of the corner at P, and ∠PQR is a different corner, so it is not \\(27^{\\circ}\\).",
        "misconceptionId": "G8-POLYNAME:w1-D"
      }
    ],
    "retryHint": "Decide which family has four equal sides, then use what its diagonal does to a corner before you relate neighbouring corners.",
    "backward": "Stage 8 8Gg.01, the hierarchy of quadrilaterals; Stage 7 7Gg.13, co-interior angles between parallel lines add to \\(180^{\\circ}\\).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-POLYNAME:w1-B",
        "description": "Chose \\(54^{\\circ}\\)",
        "rootCause": "Polygon Named by the Wrong Number of Sides — Doubled \\(27^{\\circ}\\) to get the corner at P, \\(2\\) × \\(27^{\\circ} = 54^{\\circ}\\), and stopped there. ∠PQR is the next corner, and the two corners add to \\(180^{\\circ}\\), so ∠PQR is not \\(54^{\\circ}\\).",
        "remediation": "Tri 3, quad 4, penta 5, hexa 6, hepta 7, octa 8, nona 9, deca 10. A polygon is closed and every side is straight; regular means equal sides AND equal angles."
      },
      {
        "misconceptionId": "G8-POLYNAME:w1-C",
        "description": "Chose \\(153^{\\circ}\\)",
        "rootCause": "Polygon Named by the Wrong Number of Sides — Subtracted \\(27^{\\circ}\\) from \\(180^{\\circ}\\), \\(180^{\\circ} − 27^{\\circ} = 153^{\\circ}\\), as if ∠QPR and ∠PQR were neighbouring corners. ∠QPR is only half of the corner at P, so the working has to begin with the doubling.",
        "remediation": "Tri 3, quad 4, penta 5, hexa 6, hepta 7, octa 8, nona 9, deca 10. A polygon is closed and every side is straight; regular means equal sides AND equal angles."
      },
      {
        "misconceptionId": "G8-POLYNAME:w1-D",
        "description": "Chose \\(27^{\\circ}\\)",
        "rootCause": "Polygon Named by the Wrong Number of Sides — Read the given ∠QPR as the angle asked for. ∠QPR is only part of the corner at P, and ∠PQR is a different corner, so it is not \\(27^{\\circ}\\).",
        "remediation": "Tri 3, quad 4, penta 5, hexa 6, hepta 7, octa 8, nona 9, deca 10. A polygon is closed and every side is straight; regular means equal sides AND equal angles."
      }
    ]
  },
  {
    "itemId": "w2",
    "order": 2,
    "cluster": "C6",
    "clusterName": "Congruent, similar and symmetric quadrilaterals",
    "tier": "H",
    "question": "A quadrilateral frame has sides of \\(2\\) cm, \\(3\\) cm, \\(3\\) cm and \\(3\\) cm. It is enlarged with scale factor \\(2\\). What is the perimeter of the enlarged frame?",
    "options": [
      {
        "text": "\\(11\\) cm",
        "correct": false,
        "feedback": "Chose \\(11\\) cm. Found the perimeter of the original frame, \\(2 + 3 + 3 + 3 = 11\\) cm, and did not enlarge it. Every side is doubled, so the perimeter is \\(2 × 11 = 22\\) cm.",
        "misconceptionId": "G8-AREAPERIM:w2-A"
      },
      {
        "text": "\\(22\\) cm",
        "correct": true,
        "feedback": "Correct. The new sides are \\(2 × 2 = 4\\) cm and \\(2 × 3 = 6\\) cm three times, so the perimeter is \\(4 + 6 + 6 + 6 = 22\\) cm."
      },
      {
        "text": "\\(19\\) cm",
        "correct": false,
        "feedback": "Chose \\(19\\) cm. Added the scale factor to each side, \\(4 + 5 + 5 + 5 = 19\\) cm, instead of multiplying. Every side is doubled: \\(4 + 6 + 6 + 6 = 22\\) cm.",
        "misconceptionId": "G8-OPSWAP:w2-C"
      },
      {
        "text": "\\(13\\) cm",
        "correct": false,
        "feedback": "Chose \\(13\\) cm. Doubled only the \\(2\\) cm side, \\(4 + 3 + 3 + 3 = 13\\) cm, and left the \\(3\\) cm sides alone. All four sides are doubled: \\(4 + 6 + 6 + 6 = 22\\) cm.",
        "misconceptionId": "G8-INCOMPLETE:w2-D"
      }
    ],
    "retryHint": "Find the new length of each side after the enlargement, then add all four of the new sides.",
    "backward": "Stage 7 7Gp.06, enlargement by a whole-number scale factor.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-AREAPERIM:w2-A",
        "description": "Chose \\(11\\) cm",
        "rootCause": "Area and Perimeter Confused — Found the perimeter of the original frame, \\(2 + 3 + 3 + 3 = 11\\) cm, and did not enlarge it.",
        "remediation": "Every side is doubled, so the perimeter is \\(2 × 11 = 22\\) cm."
      },
      {
        "misconceptionId": "G8-OPSWAP:w2-C",
        "description": "Chose \\(19\\) cm",
        "rootCause": "Wrong Operation Substituted — Added the scale factor to each side, \\(4 + 5 + 5 + 5 = 19\\) cm, instead of multiplying.",
        "remediation": "Every side is doubled: \\(4 + 6 + 6 + 6 = 22\\) cm."
      },
      {
        "misconceptionId": "G8-INCOMPLETE:w2-D",
        "description": "Chose \\(13\\) cm",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Doubled only the \\(2\\) cm side, \\(4 + 3 + 3 + 3 = 13\\) cm, and left the \\(3\\) cm sides alone.",
        "remediation": "All four sides are doubled: \\(4 + 6 + 6 + 6 = 22\\) cm."
      }
    ]
  },
  {
    "itemId": "w3",
    "order": 3,
    "cluster": "C3",
    "clusterName": "Diagonals",
    "tier": "H",
    "question": "A rectangular folding gate PQRS has two braces, PR and QS, that meet at T. \\(\\angle QPR = 37^{\\circ}\\). Find ∠PTS.",
    "options": [
      {
        "text": "\\(37^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(37^{\\circ}\\). Gave the angle in the question, \\(\\angle QPR = 37^{\\circ}\\), as ∠PTS. That angle is at P, and ∠PTS is where the braces cross, so it takes the working \\(\\angle PTS = 37^{\\circ} + 37^{\\circ} = 74^{\\circ}\\).",
        "misconceptionId": "G8-OPPOSITE:w3-A"
      },
      {
        "text": "\\(106^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(106^{\\circ}\\). Found \\(\\angle PTQ = 180^{\\circ} − 37^{\\circ} − 37^{\\circ} = 106^{\\circ}\\) and gave it as ∠PTS. The angle ∠PTS is on a straight line with ∠PTQ, so \\(\\angle PTS = 180^{\\circ} − 106^{\\circ} = 74^{\\circ}\\).",
        "misconceptionId": "G8-XNOTANGLE:w3-B"
      },
      {
        "text": "\\(74^{\\circ}\\)",
        "correct": true,
        "feedback": "Correct. The braces are the diagonals of a rectangle, so \\(TP = TQ\\) and \\(\\angle TQP = 37^{\\circ}\\). Then \\(\\angle PTQ = 180^{\\circ} − 37^{\\circ} − 37^{\\circ} = 106^{\\circ}\\), and \\(\\angle PTS = 180^{\\circ} − 106^{\\circ} = 74^{\\circ}\\)."
      },
      {
        "text": "\\(90^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(90^{\\circ}\\). Read ∠PTS as if it were a corner of the rectangle, where the angle is \\(90^{\\circ}\\). T is where the braces cross, not a corner, and \\(\\angle PTS = 74^{\\circ}\\).",
        "misconceptionId": "G8-POLYNAME:w3-D"
      }
    ],
    "retryHint": "Name the two equal parts at T, find the base angle of that triangle first, then use the angles on a straight line.",
    "backward": "Stage 8 8Gg.01 covers the equal, bisecting diagonals of a rectangle.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-OPPOSITE:w3-A",
        "description": "Chose \\(37^{\\circ}\\)",
        "rootCause": "Opposite and Neighbouring Angles Confused (Crossing Lines) — Gave the angle in the question, \\(\\angle QPR = 37^{\\circ}\\), as ∠PTS.",
        "remediation": "That angle is at P, and ∠PTS is where the braces cross, so it takes the working \\(\\angle PTS = 37^{\\circ} + 37^{\\circ} = 74^{\\circ}\\)."
      },
      {
        "misconceptionId": "G8-XNOTANGLE:w3-B",
        "description": "Chose \\(106^{\\circ}\\)",
        "rootCause": "Wrong Value Reported (Solved for x Only) — Found \\(\\angle PTQ = 180^{\\circ} − 37^{\\circ} − 37^{\\circ} = 106^{\\circ}\\) and gave it as ∠PTS.",
        "remediation": "The angle ∠PTS is on a straight line with ∠PTQ, so \\(\\angle PTS = 180^{\\circ} − 106^{\\circ} = 74^{\\circ}\\)."
      },
      {
        "misconceptionId": "G8-POLYNAME:w3-D",
        "description": "Chose \\(90^{\\circ}\\)",
        "rootCause": "Polygon Named by the Wrong Number of Sides — Read ∠PTS as if it were a corner of the rectangle, where the angle is \\(90^{\\circ}\\).",
        "remediation": "T is where the braces cross, not a corner, and \\(\\angle PTS = 74^{\\circ}\\)."
      }
    ]
  },
  {
    "itemId": "w4",
    "order": 4,
    "cluster": "C2",
    "clusterName": "Angles and sides",
    "tier": "H",
    "question": "A kite-shaped signboard KLMN has \\(KL = KN = 6\\) cm and a perimeter of \\(32\\) cm. What is the greatest whole-number length that the diagonal KM can have?",
    "options": [
      {
        "text": "\\(4\\) cm",
        "correct": false,
        "feedback": "Chose \\(4\\) cm. Found \\(ML = MN = 10\\) cm but then gave the lower limit, \\(10 − 6 = 4\\), as the greatest length. The diagonal must be more than \\(4\\) cm, and it may be much longer than that.",
        "misconceptionId": "G8-COMPARE:w4-A"
      },
      {
        "text": "\\(10\\) cm",
        "correct": false,
        "feedback": "Chose \\(10\\) cm. Stopped after finding the other sides, \\(32 − 6 − 6 = 20\\) and \\(20 ÷ 2 = 10\\), and offered \\(10\\) as the diagonal. That is the length of ML and MN, not the most that KM can be.",
        "misconceptionId": "G8-REARRANGE:w4-B"
      },
      {
        "text": "\\(16\\) cm",
        "correct": false,
        "feedback": "Chose \\(16\\) cm. Took the sum, \\(6 + 10 = 16\\), as the greatest length, but a diagonal of \\(16\\) cm would lie flat along KL and LM and make no triangle. It must be less than \\(16\\) cm.",
        "misconceptionId": "G8-COMPARE:w4-C"
      },
      {
        "text": "\\(15\\) cm",
        "correct": true,
        "feedback": "Correct. A kite has two pairs of equal adjacent sides, so \\(ML = MN\\) = \\((32 − 6 − 6) ÷ 2 = 10\\) cm. The diagonal KM splits the kite into triangles KLM and KNM with the same sides, and in triangle KLM the side KM must be less than \\(6 + 10 = 16\\). The greatest whole length is \\(15\\) cm."
      }
    ],
    "retryHint": "First find the two other sides from the perimeter, then ask how long KM can be before the sides of triangle KLM cannot reach.",
    "backward": "Extended here beyond Stage 9; no Stage 7, \\(8\\) or \\(9\\) objective covers whether given data can form a quadrilateral.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-COMPARE:w4-A",
        "description": "Chose \\(4\\) cm",
        "rootCause": "Values Not Actually Compared — Found \\(ML = MN = 10\\) cm but then gave the lower limit, \\(10 − 6 = 4\\), as the greatest length.",
        "remediation": "The diagonal must be more than \\(4\\) cm, and it may be much longer than that."
      },
      {
        "misconceptionId": "G8-REARRANGE:w4-B",
        "description": "Chose \\(10\\) cm",
        "rootCause": "Inverse Operations Applied in Wrong Order — Stopped after finding the other sides, \\(32 − 6 − 6 = 20\\) and \\(20 ÷ 2 = 10\\), and offered \\(10\\) as the diagonal.",
        "remediation": "That is the length of ML and MN, not the most that KM can be."
      },
      {
        "misconceptionId": "G8-COMPARE:w4-C",
        "description": "Chose \\(16\\) cm",
        "rootCause": "Values Not Actually Compared — Took the sum, \\(6 + 10 = 16\\), as the greatest length, but a diagonal of \\(16\\) cm would lie flat along KL and LM and make no triangle.",
        "remediation": "It must be less than \\(16\\) cm."
      }
    ]
  },
  {
    "itemId": "w5",
    "order": 5,
    "cluster": "C5",
    "clusterName": "Constructions, described",
    "tier": "H",
    "question": "In quadrilateral PQRS, \\(\\angle QRS = 125^{\\circ}\\) and the other angles are built in the steps below. Find ∠RSP. Step 1: Draw \\(PQ = 6\\) cm. Step 2: At P build a \\(60^{\\circ}\\) angle on PQ with an equilateral triangle, then bisect it, and let PS lie along the bisector. Step 3: At Q build a \\(60^{\\circ}\\) angle on PQ with an equilateral triangle, and let QR lie along its arm. Step 4: Draw RS to meet PS at S.",
    "options": [
      {
        "text": "\\(130^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(130^{\\circ}\\). Took the bisector of \\(60^{\\circ}\\) as \\(45^{\\circ}\\), so \\(\\angle SPQ = 45^{\\circ}\\), and then \\(360^{\\circ} − 45^{\\circ} − 60^{\\circ} − 125^{\\circ} = 130^{\\circ}\\). Bisecting \\(60^{\\circ}\\) gives \\(30^{\\circ}\\).",
        "misconceptionId": "G8-BISECT:w5-A"
      },
      {
        "text": "\\(85^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(85^{\\circ}\\). Doubled the \\(60^{\\circ}\\) at Q to \\(120^{\\circ}\\), as if two equilateral triangles had been built there, and then \\(360^{\\circ} − 30^{\\circ} − 120^{\\circ} − 125^{\\circ} = 85^{\\circ}\\). One equilateral triangle gives \\(\\angle PQR = 60^{\\circ}\\).",
        "misconceptionId": "G8-QUADANGLE:w5-B"
      },
      {
        "text": "\\(115^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(115^{\\circ}\\). Skipped the bisecting, so \\(\\angle SPQ = 60^{\\circ}\\), and then \\(360^{\\circ} − 60^{\\circ} − 60^{\\circ} − 125^{\\circ} = 115^{\\circ}\\). The bisector halves the angle at P to \\(30^{\\circ}\\).",
        "misconceptionId": "G8-BISECT:w5-C"
      },
      {
        "text": "\\(145^{\\circ}\\)",
        "correct": true,
        "feedback": "Correct. \\(\\angle SPQ = 60^{\\circ} ÷ 2 = 30^{\\circ}\\) and \\(\\angle PQR = 60^{\\circ}\\), so \\(\\angle RSP = 360^{\\circ} − 30^{\\circ} − 60^{\\circ} − 125^{\\circ} = 145^{\\circ}\\)."
      }
    ],
    "retryHint": "Write down the size of each angle that the steps build, then use what all four angles of a quadrilateral make together.",
    "backward": "Stage 9 Chapter 5 for the compass angles of \\(30^{\\circ}\\) and \\(60^{\\circ}\\); Stage 7 7Gg.11 for the angles of a quadrilateral summing to \\(360^{\\circ}\\).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-BISECT:w5-A",
        "description": "Chose \\(130^{\\circ}\\)",
        "rootCause": "Bisected Angle Halved or Doubled Wrongly (Angle Bisector) — Took the bisector of \\(60^{\\circ}\\) as \\(45^{\\circ}\\), so \\(\\angle SPQ = 45^{\\circ}\\), and then \\(360^{\\circ} − 45^{\\circ} − 60^{\\circ} − 125^{\\circ} = 130^{\\circ}\\).",
        "remediation": "Bisecting \\(60^{\\circ}\\) gives \\(30^{\\circ}\\)."
      },
      {
        "misconceptionId": "G8-QUADANGLE:w5-B",
        "description": "Chose \\(85^{\\circ}\\)",
        "rootCause": "Quadrilateral Angle Sum Misused (Equal Angles and 360) — Doubled the \\(60^{\\circ}\\) at Q to \\(120^{\\circ}\\), as if two equilateral triangles had been built there, and then \\(360^{\\circ} − 30^{\\circ} − 120^{\\circ} − 125^{\\circ} = 85^{\\circ}\\).",
        "remediation": "One equilateral triangle gives \\(\\angle PQR = 60^{\\circ}\\)."
      },
      {
        "misconceptionId": "G8-BISECT:w5-C",
        "description": "Chose \\(115^{\\circ}\\)",
        "rootCause": "Bisected Angle Halved or Doubled Wrongly (Angle Bisector) — Skipped the bisecting, so \\(\\angle SPQ = 60^{\\circ}\\), and then \\(360^{\\circ} − 60^{\\circ} − 60^{\\circ} − 125^{\\circ} = 115^{\\circ}\\).",
        "remediation": "The bisector halves the angle at P to \\(30^{\\circ}\\)."
      }
    ]
  },
  {
    "itemId": "w6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Congruent, similar and symmetric quadrilaterals",
    "tier": "H",
    "question": "A half-turn about O takes A onto C and B onto D in quadrilateral ABCD. ∠ABC = \\((3x + 22)\\)° and ∠CDA = \\((5x − 8)\\)°. Find ∠DAB.",
    "options": [
      {
        "text": "\\(67^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(67^{\\circ}\\). Found \\(x = 15\\) and \\(\\angle ABC = 3 × 15 + 22 = 67^{\\circ}\\), and stopped there. ∠ABC is not the angle asked: ∠DAB = \\((360^{\\circ} − 67^{\\circ} − 67^{\\circ}) ÷ 2 = 113^{\\circ}\\).",
        "misconceptionId": "G8-QUADANGLE:w6-A"
      },
      {
        "text": "\\(113^{\\circ}\\)",
        "correct": true,
        "feedback": "Correct. B and D swap, so \\(\\angle ABC = \\angle CDA\\) and \\(3x + 22 = 5x − 8\\), so \\(30 = 2x\\) and \\(x = 15\\). Then \\(\\angle ABC = 67^{\\circ}\\) and \\(\\angle CDA = 67^{\\circ}\\), and \\(360^{\\circ} − 67^{\\circ} − 67^{\\circ} = 226^{\\circ}\\), so \\(\\angle DAB = 226^{\\circ} ÷ 2 = 113^{\\circ}\\)."
      },
      {
        "text": "\\(15^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(15^{\\circ}\\). Solved the equation correctly, \\(2x = 30\\), and gave \\(x\\) as the angle. \\(x\\) is only the unknown. \\(\\angle ABC = 3 × 15 + 22 = 67^{\\circ}\\), so \\(\\angle DAB = 113^{\\circ}\\).",
        "misconceptionId": "G8-XNOTANGLE:w6-C"
      },
      {
        "text": "\\(137^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(137^{\\circ}\\). Solved \\(3x + 22 = 5x − 8\\) by taking \\(22 − 8 = 14\\), which gives \\(x = 7\\), \\(\\angle ABC = 43^{\\circ}\\) and \\(180^{\\circ} − 43^{\\circ} = 137^{\\circ}\\). The terms add: \\(22 + 8 = 30\\), so \\(2x = 30\\), \\(x = 15\\) and \\(\\angle DAB = 113^{\\circ}\\).",
        "misconceptionId": "G8-OTHER:w6-D"
      }
    ],
    "retryHint": "The half-turn swaps B with D, so two of the angles are equal. Set them equal, find \\(x\\), then use the angle sum of \\(360^{\\circ}\\).",
    "backward": "Stage 7 7Gg.11, the angles of a quadrilateral sum to \\(360^{\\circ}\\); equal angles from a half-turn symmetry is extended here beyond Stage 9, as no Stage 7, \\(8\\) or \\(9\\) objective covers point symmetry.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-QUADANGLE:w6-A",
        "description": "Chose \\(67^{\\circ}\\)",
        "rootCause": "Quadrilateral Angle Sum Misused (Equal Angles and 360) — Found \\(x = 15\\) and \\(\\angle ABC = 3 × 15 + 22 = 67^{\\circ}\\), and stopped there. ∠ABC is not the angle asked: ∠DAB = \\((360^{\\circ} − 67^{\\circ} − 67^{\\circ}) ÷ 2 = 113^{\\circ}\\).",
        "remediation": "The angles of a quadrilateral add to 360°. Use the equal angles a shape has (kite, rhombus, parallelogram), then take the known angles from 360°."
      },
      {
        "misconceptionId": "G8-XNOTANGLE:w6-C",
        "description": "Chose \\(15^{\\circ}\\)",
        "rootCause": "Wrong Value Reported (Solved for x Only) — Solved the equation correctly, \\(2x = 30\\), and gave \\(x\\) as the angle.",
        "remediation": "\\(x\\) is only the unknown. \\(\\angle ABC = 3 × 15 + 22 = 67^{\\circ}\\), so \\(\\angle DAB = 113^{\\circ}\\)."
      },
      {
        "misconceptionId": "G8-OTHER:w6-D",
        "description": "Chose \\(137^{\\circ}\\)",
        "rootCause": "Not Yet Grouped (Grade 8) — Solved \\(3x + 22 = 5x − 8\\) by taking \\(22 − 8 = 14\\), which gives \\(x = 7\\), \\(\\angle ABC = 43^{\\circ}\\) and \\(180^{\\circ} − 43^{\\circ} = 137^{\\circ}\\).",
        "remediation": "The terms add: \\(22 + 8 = 30\\), so \\(2x = 30\\), \\(x = 15\\) and \\(\\angle DAB = 113^{\\circ}\\)."
      }
    ]
  },
  {
    "itemId": "w7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Family and hierarchy",
    "tier": "H",
    "question": "A quadrilateral has angles, in order around it, of \\(80^{\\circ}\\), \\(80^{\\circ}\\), \\(100^{\\circ}\\) and \\(100^{\\circ}\\). Which ONE of a parallelogram BCDE, a rectangle FGHJ, a rhombus KLMN and an isosceles trapezium PQRS can have these angles?",
    "options": [
      {
        "text": "isosceles trapezium PQRS",
        "correct": true,
        "feedback": "Correct. The angles add up: \\(80^{\\circ} + 80^{\\circ} = 160^{\\circ}\\), \\(100^{\\circ} + 100^{\\circ} = 200^{\\circ}\\), and \\(160^{\\circ} + 200^{\\circ} = 360^{\\circ}\\). Neighbours \\(80^{\\circ}\\) and \\(100^{\\circ}\\) add to \\(180^{\\circ}\\), so one pair of sides is parallel, and the equal base angles fit an isosceles trapezium."
      },
      {
        "text": "rectangle FGHJ",
        "correct": false,
        "feedback": "Chose rectangle FGHJ. Read the pairs of equal angles as right angles. A rectangle needs all four angles to be \\(90^{\\circ}\\), and these are \\(80^{\\circ}\\) and \\(100^{\\circ}\\), so it does not fit.",
        "misconceptionId": "G8-QUADNAME:w7-B"
      },
      {
        "text": "rhombus KLMN",
        "correct": false,
        "feedback": "Chose rhombus KLMN. Matched the two pairs of equal angles to a rhombus. A rhombus has equal opposite angles, and here the opposite angles are \\(80^{\\circ}\\) and \\(100^{\\circ}\\), so it does not fit.",
        "misconceptionId": "G8-QUADNAME:w7-C"
      },
      {
        "text": "parallelogram BCDE",
        "correct": false,
        "feedback": "Chose parallelogram BCDE. Took the equal angles as the equal opposite angles of a parallelogram. Here the opposite angles are \\(80^{\\circ}\\) and \\(100^{\\circ}\\), which are not equal, so a parallelogram does not fit.",
        "misconceptionId": "G8-QUADNAME:w7-D"
      }
    ],
    "retryHint": "Write the angles in order, check which are opposite, and compare each family's rule about opposite and neighbouring angles with them.",
    "backward": "Stage 8 8Gg.01, the hierarchy of quadrilaterals; Stage 7 7Gg.13, co-interior angles add to \\(180^{\\circ}\\).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-QUADNAME:w7-B",
        "description": "Chose rectangle FGHJ",
        "rootCause": "Quadrilateral Named From the Wrong Property (Parallel and Equal Sides) — Read the pairs of equal angles as right angles.",
        "remediation": "A rectangle needs all four angles to be \\(90^{\\circ}\\), and these are \\(80^{\\circ}\\) and \\(100^{\\circ}\\), so it does not fit."
      },
      {
        "misconceptionId": "G8-QUADNAME:w7-C",
        "description": "Chose rhombus KLMN",
        "rootCause": "Quadrilateral Named From the Wrong Property (Parallel and Equal Sides) — Matched the two pairs of equal angles to a rhombus.",
        "remediation": "A rhombus has equal opposite angles, and here the opposite angles are \\(80^{\\circ}\\) and \\(100^{\\circ}\\), so it does not fit."
      },
      {
        "misconceptionId": "G8-QUADNAME:w7-D",
        "description": "Chose parallelogram BCDE",
        "rootCause": "Quadrilateral Named From the Wrong Property (Parallel and Equal Sides) — Took the equal angles as the equal opposite angles of a parallelogram.",
        "remediation": "Here the opposite angles are \\(80^{\\circ}\\) and \\(100^{\\circ}\\), which are not equal, so a parallelogram does not fit."
      }
    ]
  },
  {
    "itemId": "w8",
    "order": 8,
    "cluster": "C6",
    "clusterName": "Congruent, similar and symmetric quadrilaterals",
    "tier": "H",
    "question": "Find the side PQ of a smaller rhombus signboard PQRS, where \\(QS = 8\\) cm matches BD of a larger similar signboard ABCD. ABCD has side \\(9\\) cm and diagonals meeting at O with \\(BO = 6\\) cm.",
    "options": [
      {
        "text": "\\(PQ = 5\\) cm",
        "correct": false,
        "feedback": "Chose \\(PQ = 5\\) cm. Took the drop in the diagonal, \\(12 − 8 = 4\\), and subtracted it from the side, \\(9 − 4 = 5\\), but similar figures shrink by a ratio and not by a fixed amount. The side is \\(9 ÷ 3 × 2 = 6\\) cm.",
        "misconceptionId": "G8-OTHER:w8-A"
      },
      {
        "text": "\\(PQ = 12\\) cm",
        "correct": false,
        "feedback": "Chose \\(PQ = 12\\) cm. Took \\(BO = 6\\) cm as the whole diagonal, so the ratio was \\(6 : 8\\) and the side became \\(9 × 8 ÷ 6 = 12\\). The diagonals bisect each other, so \\(BD = 2 × 6 = 12\\) cm and the ratio is \\(3 : 2\\), giving \\(6\\) cm.",
        "misconceptionId": "G8-BISECT:w8-B"
      },
      {
        "text": "\\(PQ = 6\\) cm",
        "correct": true,
        "feedback": "Correct. The diagonals bisect each other, so \\(BD = 2 × 6 = 12\\) cm. Then BD : \\(QS = 12\\) : \\(8 = 3 : 2\\), and the sides are in the same ratio, so \\(PQ = 9 ÷ 3 × 2 = 6\\) cm."
      },
      {
        "text": "\\(PQ = 18\\) cm",
        "correct": false,
        "feedback": "Chose \\(PQ = 18\\) cm. Multiplied the side by the \\(2\\) of the ratio \\(3 : 2\\), \\(9 × 2 = 18\\), but the side must change in the same ratio as the diagonal: \\(9 ÷ 3 × 2 = 6\\) cm.",
        "misconceptionId": "G8-OTHER:w8-D"
      }
    ],
    "retryHint": "Double BO to get the whole diagonal BD, compare BD with QS, and use that ratio on the side.",
    "backward": "Extended here beyond Stage 9; no Stage 7, \\(8\\) or \\(9\\) objective covers similar quadrilaterals.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-OTHER:w8-A",
        "description": "Chose \\(PQ = 5\\) cm",
        "rootCause": "Not Yet Grouped (Grade 8) — Took the drop in the diagonal, \\(12 − 8 = 4\\), and subtracted it from the side, \\(9 − 4 = 5\\), but similar figures shrink by a ratio and not by a fixed amount.",
        "remediation": "The side is \\(9 ÷ 3 × 2 = 6\\) cm."
      },
      {
        "misconceptionId": "G8-BISECT:w8-B",
        "description": "Chose \\(PQ = 12\\) cm",
        "rootCause": "Bisected Angle Halved or Doubled Wrongly (Angle Bisector) — Took \\(BO = 6\\) cm as the whole diagonal, so the ratio was \\(6 : 8\\) and the side became \\(9 × 8 ÷ 6 = 12\\).",
        "remediation": "The diagonals bisect each other, so \\(BD = 2 × 6 = 12\\) cm and the ratio is \\(3 : 2\\), giving \\(6\\) cm."
      },
      {
        "misconceptionId": "G8-OTHER:w8-D",
        "description": "Chose \\(PQ = 18\\) cm",
        "rootCause": "Not Yet Grouped (Grade 8) — Multiplied the side by the \\(2\\) of the ratio \\(3 : 2\\), \\(9 × 2 = 18\\), but the side must change in the same ratio as the diagonal: \\(9 ÷ 3 × 2 = 6\\) cm.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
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
    "tier": "S",
    "question": "A quadrilateral KLMN has four right angles. What is the most specific name that must be true of it?",
    "options": [
      {
        "text": "square KLMN",
        "correct": false,
        "feedback": "Chose square KLMN. Took four right angles as enough for a square. A square also needs four equal sides, and a rectangle \\(8\\) cm by \\(5\\) cm has four right angles and sides that are not equal.",
        "misconceptionId": "G8-QUADNAME:d1-A"
      },
      {
        "text": "parallelogram KLMN",
        "correct": false,
        "feedback": "Chose parallelogram KLMN. Named the family and stopped before the right angles. A quadrilateral with four right angles is a parallelogram, but it is also a rectangle, which is more specific.",
        "misconceptionId": "G8-QUADNAME:d1-B"
      },
      {
        "text": "rhombus KLMN",
        "correct": false,
        "feedback": "Chose rhombus KLMN. Confused equal angles with equal sides. A rhombus is named by four equal sides, and a rectangle \\(8\\) cm by \\(5\\) cm has four right angles and is not a rhombus.",
        "misconceptionId": "G8-CONSTRUCT:d1-C"
      },
      {
        "text": "rectangle KLMN",
        "correct": true,
        "feedback": "Correct. A quadrilateral with four right angles is a rectangle, and nothing makes its sides equal, so rectangle is the most specific name."
      }
    ],
    "backward": "Stage 8 8Gg.01, the hierarchy of quadrilaterals.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-QUADNAME:d1-A",
        "description": "Chose square KLMN",
        "rootCause": "Quadrilateral Named From the Wrong Property (Parallel and Equal Sides) — Took four right angles as enough for a square.",
        "remediation": "A square also needs four equal sides, and a rectangle \\(8\\) cm by \\(5\\) cm has four right angles and sides that are not equal."
      },
      {
        "misconceptionId": "G8-QUADNAME:d1-B",
        "description": "Chose parallelogram KLMN",
        "rootCause": "Quadrilateral Named From the Wrong Property (Parallel and Equal Sides) — Named the family and stopped before the right angles.",
        "remediation": "A quadrilateral with four right angles is a parallelogram, but it is also a rectangle, which is more specific."
      },
      {
        "misconceptionId": "G8-CONSTRUCT:d1-C",
        "description": "Chose rhombus KLMN",
        "rootCause": "Construction Step Misused (Compass Arcs on an Angle) — Confused equal angles with equal sides.",
        "remediation": "A rhombus is named by four equal sides, and a rectangle \\(8\\) cm by \\(5\\) cm has four right angles and is not a rhombus."
      }
    ]
  },
  {
    "itemId": "d2",
    "order": 2,
    "cluster": "C2",
    "clusterName": "Angles and sides",
    "tier": "C",
    "question": "A kite frame ABCD has \\(AB = AD\\) and \\(CB = CD\\). \\(\\angle DAB = 100^{\\circ}\\) and \\(\\angle BCD = 72^{\\circ}\\). What is ∠ABC?",
    "options": [
      {
        "text": "\\(94^{\\circ}\\)",
        "correct": true,
        "feedback": "Correct. \\(\\angle ABC = \\angle CDA\\), so \\(2\\) × \\(\\angle ABC = 360^{\\circ} − 100^{\\circ} − 72^{\\circ} = 188^{\\circ}\\), and \\(\\angle ABC = 188^{\\circ} ÷ 2 = 94^{\\circ}\\)."
      },
      {
        "text": "\\(80^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(80^{\\circ}\\). Took ∠DAB and ∠BCD as the equal pair, both \\(100^{\\circ}\\), so \\((360^{\\circ} − 100^{\\circ} − 100^{\\circ}) ÷ 2 = 80^{\\circ}\\). A kite's equal angles are ∠ABC and ∠CDA, so ∠ABC = \\((360^{\\circ} − 100^{\\circ} − 72^{\\circ}) ÷ 2 = 94^{\\circ}\\).",
        "misconceptionId": "G8-PAIRS:d2-B"
      },
      {
        "text": "\\(108^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(108^{\\circ}\\). Subtracted ∠BCD from \\(180^{\\circ}\\), \\(180^{\\circ} − 72^{\\circ} = 108^{\\circ}\\), as if ∠ABC and ∠BCD were co-interior angles. A kite has no parallel sides, so ∠ABC = \\((360^{\\circ} − 100^{\\circ} − 72^{\\circ}) ÷ 2 = 94^{\\circ}\\).",
        "misconceptionId": "G8-PARALLELPAIR:d2-C"
      },
      {
        "text": "\\(130^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(130^{\\circ}\\). Shared \\(360^{\\circ} − 100^{\\circ} = 260^{\\circ}\\) between ∠ABC and ∠CDA, \\(260^{\\circ} ÷ 2 = 130^{\\circ}\\), and left \\(\\angle BCD = 72^{\\circ}\\) out. It is taken away too: \\((260^{\\circ} − 72^{\\circ}) ÷ 2 = 94^{\\circ}\\).",
        "misconceptionId": "G8-ORDER:d2-D"
      }
    ],
    "backward": "Stage 7 7Gg.11, the angle sum of a quadrilateral; a kite's equal angles are extended here beyond Stage 9, as no Stage 7, \\(8\\) or \\(9\\) objective covers them.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-PAIRS:d2-B",
        "description": "Chose \\(80^{\\circ}\\)",
        "rootCause": "Adding in a Good Order Not Used (Method Choice) — Took ∠DAB and ∠BCD as the equal pair, both \\(100^{\\circ}\\), so \\((360^{\\circ} − 100^{\\circ} − 100^{\\circ}) ÷ 2 = 80^{\\circ}\\).",
        "remediation": "A kite's equal angles are ∠ABC and ∠CDA, so ∠ABC = \\((360^{\\circ} − 100^{\\circ} − 72^{\\circ}) ÷ 2 = 94^{\\circ}\\)."
      },
      {
        "misconceptionId": "G8-PARALLELPAIR:d2-C",
        "description": "Chose \\(108^{\\circ}\\)",
        "rootCause": "Angle Pair Misnamed on Parallel Lines (Equal or Adding to 180) — Subtracted ∠BCD from \\(180^{\\circ}\\), \\(180^{\\circ} − 72^{\\circ} = 108^{\\circ}\\), as if ∠ABC and ∠BCD were co-interior angles.",
        "remediation": "A kite has no parallel sides, so ∠ABC = \\((360^{\\circ} − 100^{\\circ} − 72^{\\circ}) ÷ 2 = 94^{\\circ}\\)."
      },
      {
        "misconceptionId": "G8-ORDER:d2-D",
        "description": "Chose \\(130^{\\circ}\\)",
        "rootCause": "Numbers Compared or Ordered Incorrectly — Shared \\(360^{\\circ} − 100^{\\circ} = 260^{\\circ}\\) between ∠ABC and ∠CDA, \\(260^{\\circ} ÷ 2 = 130^{\\circ}\\), and left \\(\\angle BCD = 72^{\\circ}\\) out.",
        "remediation": "It is taken away too: \\((260^{\\circ} − 72^{\\circ}) ÷ 2 = 94^{\\circ}\\)."
      }
    ]
  },
  {
    "itemId": "d3",
    "order": 3,
    "cluster": "C3",
    "clusterName": "Diagonals",
    "tier": "T",
    "question": "In the figure, ABCD is a rhombus with diagonals \\(AC = 30\\) cm and \\(BD = 16\\) cm. Find the length of one side.<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 397.248 283.491\" width=\"397.248\" height=\"283.491\" role=\"img\" aria-label=\"A quadrilateral ABCD; dashed diagonals AC and BD; a right-angle square where the diagonals cross.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A quadrilateral ABCD; dashed diagonals AC and BD; a right-angle square where the diagonals cross.</title>\n<polygon class=\"quad\" data-names=\"ABCD\" points=\"77.171,206.521 233.171,206.521 320.077,76.971 164.077,76.971\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<line class=\"diagonal\" x1=\"77.171\" y1=\"206.521\" x2=\"320.077\" y2=\"76.971\" stroke=\"#bb7125\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<line class=\"diagonal\" x1=\"233.171\" y1=\"206.521\" x2=\"164.077\" y2=\"76.971\" stroke=\"#bb7125\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<path class=\"right-angle\" d=\"M 188.071 147.374 L 193.699 157.927 L 204.252 152.299\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2\"/>\n<text class=\"vertex\" x=\"65.7\" y=\"212.638\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">A</text>\n<text class=\"vertex\" x=\"239.288\" y=\"217.991\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">B</text>\n<text class=\"vertex\" x=\"331.548\" y=\"70.853\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">C</text>\n<text class=\"vertex\" x=\"157.959\" y=\"65.5\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">D</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(34\\) cm",
        "correct": false,
        "feedback": "Chose \\(34\\) cm. Used the whole diagonals as the legs, because \\(16^{2} + 30^{2} = 1\\,156 = 34^{2}\\). The legs of the right triangle are the half-diagonals \\(8\\) cm and \\(15\\) cm, so the side is \\(17\\) cm.",
        "misconceptionId": "G8-CONSTRUCT:d3-A"
      },
      {
        "text": "\\(17\\) cm",
        "correct": true,
        "feedback": "Correct. The diagonals bisect each other at right angles, so the halves are \\(30 ÷ 2 = 15\\) cm and \\(16 ÷ 2 = 8\\) cm. Each side is the hypotenuse with legs \\(8\\) cm and \\(15\\) cm, so \\(8^{2} + 15^{2} = 64 + 225 = 289 = 17^{2}\\) and the side is \\(17\\) cm."
      },
      {
        "text": "\\(23\\) cm",
        "correct": false,
        "feedback": "Chose \\(23\\) cm. Added the half-diagonals, \\(8 + 15 = 23\\), as the side. A side is the hypotenuse of the right triangle with legs \\(8\\) cm and \\(15\\) cm, so \\(8^{2} + 15^{2} = 289 = 17^{2}\\) and the side is \\(17\\) cm.",
        "misconceptionId": "G8-TRIHALF:d3-C"
      },
      {
        "text": "\\(15\\) cm",
        "correct": false,
        "feedback": "Chose \\(15\\) cm. Took the longer half-diagonal as the side, as if the side were half a diagonal. The side is the hypotenuse of the right triangle on both halves, \\(8\\) cm and \\(15\\) cm, so it is \\(17\\) cm.",
        "misconceptionId": "G8-BISECT:d3-D"
      }
    ],
    "backward": "Bridge to Stage 9 Chapter 5, Pythagoras' theorem with whole-number triples.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-CONSTRUCT:d3-A",
        "description": "Chose \\(34\\) cm",
        "rootCause": "Construction Step Misused (Compass Arcs on an Angle) — Used the whole diagonals as the legs, because \\(16^{2} + 30^{2} = 1\\,156 = 34^{2}\\).",
        "remediation": "The legs of the right triangle are the half-diagonals \\(8\\) cm and \\(15\\) cm, so the side is \\(17\\) cm."
      },
      {
        "misconceptionId": "G8-TRIHALF:d3-C",
        "description": "Chose \\(23\\) cm",
        "rootCause": "Triangle Area Not Halved, or Halved Twice — Added the half-diagonals, \\(8 + 15 = 23\\), as the side.",
        "remediation": "A side is the hypotenuse of the right triangle with legs \\(8\\) cm and \\(15\\) cm, so \\(8^{2} + 15^{2} = 289 = 17^{2}\\) and the side is \\(17\\) cm."
      },
      {
        "misconceptionId": "G8-BISECT:d3-D",
        "description": "Chose \\(15\\) cm",
        "rootCause": "Bisected Angle Halved or Doubled Wrongly (Angle Bisector) — Took the longer half-diagonal as the side, as if the side were half a diagonal.",
        "remediation": "The side is the hypotenuse of the right triangle on both halves, \\(8\\) cm and \\(15\\) cm, so it is \\(17\\) cm."
      }
    ]
  },
  {
    "itemId": "d4",
    "order": 4,
    "cluster": "C4",
    "clusterName": "How many measurements fix a quadrilateral",
    "tier": "S",
    "question": "A quadrilateral has no parallel sides, no equal sides and no right angles. What is the smallest number of measurements that can fix it?",
    "options": [
      {
        "text": "\\(4\\) measurements",
        "correct": false,
        "feedback": "Chose \\(4\\) measurements. Took the four sides as fixing the quadrilateral, but four sides leave the angles free, as in a swinging frame. A fifth measurement, such as a diagonal, is needed.",
        "misconceptionId": "G8-QUADNAME:d4-A"
      },
      {
        "text": "\\(6\\) measurements",
        "correct": false,
        "feedback": "Chose \\(6\\) measurements. Counted four sides and both diagonals, \\(4 + 2 = 6\\), though one diagonal is already enough to make the two triangles.",
        "misconceptionId": "G8-FACECOUNT:d4-B"
      },
      {
        "text": "\\(5\\) measurements",
        "correct": true,
        "feedback": "Correct. With no special property to use, four measurements leave a corner free to swing, while five can fix it, for example four sides and a diagonal that make two triangles. So the least is \\(5\\) measurements."
      },
      {
        "text": "\\(8\\) measurements",
        "correct": false,
        "feedback": "Chose \\(8\\) measurements. Counted all four sides and all four angles, \\(4 + 4 = 8\\), though far fewer measurements fix the quadrilateral.",
        "misconceptionId": "G8-QUADNAME:d4-D"
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 7, \\(8\\) or \\(9\\) objective covers how many measurements fix a quadrilateral.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-QUADNAME:d4-A",
        "description": "Chose \\(4\\) measurements",
        "rootCause": "Quadrilateral Named From the Wrong Property (Parallel and Equal Sides) — Took the four sides as fixing the quadrilateral, but four sides leave the angles free, as in a swinging frame.",
        "remediation": "A fifth measurement, such as a diagonal, is needed."
      },
      {
        "misconceptionId": "G8-FACECOUNT:d4-B",
        "description": "Chose \\(6\\) measurements",
        "rootCause": "Faces of a Cuboid Miscounted (Surface Area) — Counted four sides and both diagonals, \\(4 + 2 = 6\\), though one diagonal is already enough to make the two triangles.",
        "remediation": "A cuboid has 6 faces in 3 equal pairs; a closed cube has 6 equal faces. List every pair before adding, and leave out only faces that are hidden or missing."
      },
      {
        "misconceptionId": "G8-QUADNAME:d4-D",
        "description": "Chose \\(8\\) measurements",
        "rootCause": "Quadrilateral Named From the Wrong Property (Parallel and Equal Sides) — Counted all four sides and all four angles, \\(4 + 4 = 8\\), though far fewer measurements fix the quadrilateral.",
        "remediation": "Trapezium: exactly one pair of parallel sides. Parallelogram: two pairs. Rhombus: four equal sides. Rectangle: four right angles. Square: both. Kite: two pairs of equal sides next to each other."
      }
    ]
  },
  {
    "itemId": "d5",
    "order": 5,
    "cluster": "C5",
    "clusterName": "Constructions, described",
    "tier": "C",
    "question": "At a point O on a line OX, the steps below are followed. What size is ∠YOW? Step 1: With arcs build \\(\\angle XOY = 60^{\\circ}\\) above the line. Step 2: With arcs build OW perpendicular to OX, also above the line.",
    "options": [
      {
        "text": "\\(\\angle YOW = 90^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(\\angle YOW = 90^{\\circ}\\). Took the right angle built in Step 2 as the answer, but that angle is ∠XOW, measured from OX, and ∠YOW is the part of it beyond OY.",
        "misconceptionId": "G8-STEP:d5-A"
      },
      {
        "text": "\\(\\angle YOW = 30^{\\circ}\\)",
        "correct": true,
        "feedback": "Correct. Both rays are above the line and measured from OX, at \\(60^{\\circ}\\) and at \\(90^{\\circ}\\), so \\(\\angle YOW = 90^{\\circ} − 60^{\\circ} = 30^{\\circ}\\)."
      },
      {
        "text": "\\(\\angle YOW = 60^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(\\angle YOW = 60^{\\circ}\\). Took the \\(60^{\\circ}\\) angle built in Step 1 as the answer, but that is ∠XOY, and ∠YOW lies between OY and OW.",
        "misconceptionId": "G8-STEP:d5-C"
      },
      {
        "text": "\\(\\angle YOW = 150^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(\\angle YOW = 150^{\\circ}\\). Added the two built angles, \\(60^{\\circ} + 90^{\\circ} = 150^{\\circ}\\), but both are measured from OX on the same side, so ∠YOW is their difference.",
        "misconceptionId": "G8-OTHER:d5-D"
      }
    ],
    "backward": "Stage 9 Chapter 5 for the compass angles of \\(60^{\\circ}\\) and \\(90^{\\circ}\\).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-STEP:d5-A",
        "description": "Chose \\(\\angle YOW = 90^{\\circ}\\)",
        "rootCause": "Error Location Misidentified — Took the right angle built in Step 2 as the answer, but that angle is ∠XOW, measured from OX, and ∠YOW is the part of it beyond OY.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G8-STEP:d5-C",
        "description": "Chose \\(\\angle YOW = 60^{\\circ}\\)",
        "rootCause": "Error Location Misidentified — Took the \\(60^{\\circ}\\) angle built in Step 1 as the answer, but that is ∠XOY, and ∠YOW lies between OY and OW.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G8-OTHER:d5-D",
        "description": "Chose \\(\\angle YOW = 150^{\\circ}\\)",
        "rootCause": "Not Yet Grouped (Grade 8) — Added the two built angles, \\(60^{\\circ} + 90^{\\circ} = 150^{\\circ}\\), but both are measured from OX on the same side, so ∠YOW is their difference.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "d6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Congruent, similar and symmetric quadrilaterals",
    "tier": "H",
    "question": "In the figure, ABCD is a kite with \\(AB = AD\\) and \\(CB = CD\\). Kite PQRS is similar to it, with P matching A, Q matching B, R matching C and S matching D. \\(\\angle DAB = 74^{\\circ}\\) and \\(\\angle BCD = 48^{\\circ}\\). What is ∠PSR?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 284.102 383.701\" width=\"284.102\" height=\"383.701\" role=\"img\" aria-label=\"A quadrilateral ABCD; angles marked: 74° at A; AB and DA each marked with one tick; BC and CD each marked with two ticks.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A quadrilateral ABCD; angles marked: 74° at A; AB and DA each marked with one tick; BC and CD each marked with two ticks.</title>\n<polygon class=\"quad\" data-names=\"ABCD\" points=\"142.051,78.5 78.616,162.68 142.051,305.201 205.485,162.68\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<line class=\"tick\" x1=\"113.656\" y1=\"123.094\" x2=\"107.011\" y2=\"118.087\" stroke=\"#4b3317\" stroke-width=\"2\"/>\n<line class=\"tick\" x1=\"170.446\" y1=\"123.094\" x2=\"177.091\" y2=\"118.087\" stroke=\"#4b3317\" stroke-width=\"2\"/>\n<line class=\"tick\" x1=\"113.077\" y1=\"229.874\" x2=\"105.476\" y2=\"233.257\" stroke=\"#4b3317\" stroke-width=\"2\"/>\n<line class=\"tick\" x1=\"115.191\" y1=\"234.624\" x2=\"107.59\" y2=\"238.008\" stroke=\"#4b3317\" stroke-width=\"2\"/>\n<line class=\"tick\" x1=\"168.91\" y1=\"234.624\" x2=\"176.511\" y2=\"238.008\" stroke=\"#4b3317\" stroke-width=\"2\"/>\n<line class=\"tick\" x1=\"171.025\" y1=\"229.874\" x2=\"178.626\" y2=\"233.257\" stroke=\"#4b3317\" stroke-width=\"2\"/>\n<path class=\"angle-arc\" d=\"M 125.621 100.303 A 27.3 27.3 0 0 0 158.48 100.303\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2\"/>\n<text stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" class=\"angle-label\" x=\"142.051\" y=\"120.1\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">74°</text>\n<text class=\"vertex\" x=\"142.051\" y=\"65.5\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">A</text>\n<text class=\"vertex\" x=\"65.7\" y=\"161.208\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">B</text>\n<text class=\"vertex\" x=\"142.051\" y=\"318.201\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">C</text>\n<text class=\"vertex\" x=\"218.402\" y=\"161.208\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">D</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(74^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(74^{\\circ}\\). Read ∠PSR as the angle at P, the first letter, and matched it to ∠DAB. The angle is at S, the middle letter, and S matches D, so \\(\\angle PSR = \\angle ADC = 119^{\\circ}\\).",
        "misconceptionId": "G8-ANGLENAME:d6-A"
      },
      {
        "text": "\\(106^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(106^{\\circ}\\). Treated the kite as a parallelogram and took \\(180^{\\circ} − 74^{\\circ} = 106^{\\circ}\\) for the angle next to A. A kite has equal angles at B and D, so each is \\((360^{\\circ} − 74^{\\circ} − 48^{\\circ}) ÷ 2 = 119^{\\circ}\\).",
        "misconceptionId": "G8-QUADNAME:d6-B"
      },
      {
        "text": "\\(238^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(238^{\\circ}\\). Found \\(360^{\\circ} − 74^{\\circ} − 48^{\\circ} = 238^{\\circ}\\) and did not share it between the two equal angles. Each of ∠ABC and ∠ADC is \\(238^{\\circ} ÷ 2 = 119^{\\circ}\\).",
        "misconceptionId": "G8-QUADANGLE:d6-C"
      },
      {
        "text": "\\(119^{\\circ}\\)",
        "correct": true,
        "feedback": "Correct. A kite has equal angles at B and D, so \\(\\angle ABC = \\angle ADC\\) and \\(360^{\\circ} − 74^{\\circ} − 48^{\\circ} = 238^{\\circ}\\), which gives \\(238^{\\circ} ÷ 2 = 119^{\\circ}\\) each. S matches D, and similar quadrilaterals have equal matching angles, so \\(\\angle PSR = \\angle ADC = 119^{\\circ}\\)."
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 7, \\(8\\) or \\(9\\) objective covers similar quadrilaterals.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-ANGLENAME:d6-A",
        "description": "Chose \\(74^{\\circ}\\)",
        "rootCause": "Angle Named With the Wrong Vertex (Middle Letter) — Read ∠PSR as the angle at P, the first letter, and matched it to ∠DAB.",
        "remediation": "The angle is at S, the middle letter, and S matches D, so \\(\\angle PSR = \\angle ADC = 119^{\\circ}\\)."
      },
      {
        "misconceptionId": "G8-QUADNAME:d6-B",
        "description": "Chose \\(106^{\\circ}\\)",
        "rootCause": "Quadrilateral Named From the Wrong Property (Parallel and Equal Sides) — Treated the kite as a parallelogram and took \\(180^{\\circ} − 74^{\\circ} = 106^{\\circ}\\) for the angle next to A.",
        "remediation": "A kite has equal angles at B and D, so each is \\((360^{\\circ} − 74^{\\circ} − 48^{\\circ}) ÷ 2 = 119^{\\circ}\\)."
      },
      {
        "misconceptionId": "G8-QUADANGLE:d6-C",
        "description": "Chose \\(238^{\\circ}\\)",
        "rootCause": "Quadrilateral Angle Sum Misused (Equal Angles and 360) — Found \\(360^{\\circ} − 74^{\\circ} − 48^{\\circ} = 238^{\\circ}\\) and did not share it between the two equal angles.",
        "remediation": "Each of ∠ABC and ∠ADC is \\(238^{\\circ} ÷ 2 = 119^{\\circ}\\)."
      }
    ]
  },
  {
    "itemId": "d7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Family and hierarchy",
    "tier": "C",
    "question": "In the figure, arrows mark parallel sides and ticks mark equal sides. WXYZ has exactly one pair of parallel sides. What is the most specific name for WXYZ that the marks guarantee?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 310.324 200.596\" width=\"310.324\" height=\"200.596\" role=\"img\" aria-label=\"A quadrilateral WXYZ; ZW and XY each marked with one tick; WX and YZ each marked with one arrow.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A quadrilateral WXYZ; ZW and XY each marked with one tick; WX and YZ each marked with one arrow.</title>\n<polygon class=\"quad\" data-names=\"WXYZ\" points=\"77.162,128.962 233.162,128.962 198.495,76.962 111.828,76.962\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<line class=\"tick\" x1=\"97.956\" y1=\"105.269\" x2=\"91.034\" y2=\"100.654\" stroke=\"#4b3317\" stroke-width=\"2\"/>\n<line class=\"tick\" x1=\"212.367\" y1=\"105.269\" x2=\"219.29\" y2=\"100.654\" stroke=\"#4b3317\" stroke-width=\"2\"/>\n<path class=\"par-mark\" d=\"M 148.547 124.828 L 155.162 128.962 L 148.547 133.095\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/>\n<path class=\"par-mark\" d=\"M 148.547 72.828 L 155.162 76.962 L 148.547 81.095\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/>\n<text class=\"vertex\" x=\"65.7\" y=\"135.096\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">W</text>\n<text class=\"vertex\" x=\"244.624\" y=\"135.096\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">X</text>\n<text class=\"vertex\" x=\"204.629\" y=\"65.5\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">Y</text>\n<text class=\"vertex\" x=\"105.694\" y=\"65.5\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">Z</text>\n</svg></div>",
    "options": [
      {
        "text": "isosceles trapezium WXYZ",
        "correct": true,
        "feedback": "Correct. WX ∥ ZY is the only pair of parallel sides, so WXYZ is a trapezium, and its other two sides ZW and XY are equal, so it is an isosceles trapezium."
      },
      {
        "text": "trapezium WXYZ",
        "correct": false,
        "feedback": "Chose trapezium WXYZ. Used the parallel marks only and ignored the ticks. WXYZ is a trapezium, but its other two sides are also equal, which makes it an isosceles trapezium.",
        "misconceptionId": "G8-INCOMPLETE:d7-B"
      },
      {
        "text": "kite WXYZ",
        "correct": false,
        "feedback": "Chose kite WXYZ. Took the pair of equal sides as the equal sides of a kite. The equal sides ZW and XY are opposite, not adjacent, so the figure is not a kite.",
        "misconceptionId": "G8-QUADNAME:d7-C"
      },
      {
        "text": "parallelogram WXYZ",
        "correct": false,
        "feedback": "Chose parallelogram WXYZ. Read the equal sides ZW and XY as the second pair of parallel opposite sides. The stem says there is exactly one pair of parallel sides, so WXYZ is not a parallelogram.",
        "misconceptionId": "G8-WRONGOP:d7-D"
      }
    ],
    "backward": "Stage 8 8Gg.01, the hierarchy of quadrilaterals.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-INCOMPLETE:d7-B",
        "description": "Chose trapezium WXYZ",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Used the parallel marks only and ignored the ticks.",
        "remediation": "WXYZ is a trapezium, but its other two sides are also equal, which makes it an isosceles trapezium."
      },
      {
        "misconceptionId": "G8-QUADNAME:d7-C",
        "description": "Chose kite WXYZ",
        "rootCause": "Quadrilateral Named From the Wrong Property (Parallel and Equal Sides) — Took the pair of equal sides as the equal sides of a kite.",
        "remediation": "The equal sides ZW and XY are opposite, not adjacent, so the figure is not a kite."
      },
      {
        "misconceptionId": "G8-WRONGOP:d7-D",
        "description": "Chose parallelogram WXYZ",
        "rootCause": "Wrong Operation Substituted — Read the equal sides ZW and XY as the second pair of parallel opposite sides.",
        "remediation": "The stem says there is exactly one pair of parallel sides, so WXYZ is not a parallelogram."
      }
    ]
  },
  {
    "itemId": "d8",
    "order": 8,
    "cluster": "C2",
    "clusterName": "Angles and sides",
    "tier": "C",
    "question": "In the figure, ABCD is a parallelogram. ∠DAB and ∠BCD together make \\(124^{\\circ}\\). What is ∠ABC, marked \\(x\\)?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 370.718 268.07\" width=\"370.718\" height=\"268.07\" role=\"img\" aria-label=\"A quadrilateral ABCD; angles marked: x at B; AB and CD each marked with one arrow; DA and BC each marked with two arrows. The figure is not drawn to scale.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A quadrilateral ABCD; angles marked: x at B; AB and CD each marked with one arrow; DA and BC each marked with two arrows. The figure is not drawn to scale.</title>\n<polygon class=\"quad\" data-names=\"ABCD\" points=\"76.843,191.426 232.843,191.426 293.874,76.643 137.874,76.643\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<path class=\"par-mark\" d=\"M 148.228 187.293 L 154.843 191.426 L 148.228 195.56\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/>\n<path class=\"par-mark\" d=\"M 209.26 72.51 L 215.874 76.643 L 209.26 80.777\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/>\n<path class=\"par-mark\" d=\"M 115.334 127.839 L 108.579 131.739 L 108.035 123.958\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/>\n<path class=\"par-mark\" d=\"M 112.893 132.43 L 106.138 136.33 L 105.594 128.549\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/>\n<path class=\"par-mark\" d=\"M 271.334 127.839 L 264.579 131.739 L 264.035 123.958\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/>\n<path class=\"par-mark\" d=\"M 268.893 132.43 L 262.138 136.33 L 261.594 128.549\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/>\n<path class=\"angle-arc\" d=\"M 245.66 167.322 A 27.3 27.3 0 0 0 205.543 191.426\" fill=\"none\" stroke=\"#051230\" stroke-width=\"2.4\" stroke-dasharray=\"7 4\"/>\n<text stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" class=\"angle-label\" x=\"211.237\" y=\"155.468\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">x</text>\n<text class=\"vertex\" x=\"65.7\" y=\"198.122\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">A</text>\n<text class=\"vertex\" x=\"239.539\" y=\"202.57\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">B</text>\n<text class=\"vertex\" x=\"305.018\" y=\"69.948\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">C</text>\n<text class=\"vertex\" x=\"131.179\" y=\"65.5\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">D</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(56^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(56^{\\circ}\\). Subtracted the total from \\(180^{\\circ}\\), \\(180^{\\circ} − 124^{\\circ} = 56^{\\circ}\\), as if \\(124^{\\circ}\\) were one angle. The \\(124^{\\circ}\\) is the total of two equal angles, so \\(\\angle DAB = 62^{\\circ}\\) and \\(\\angle ABC = 180^{\\circ} − 62^{\\circ} = 118^{\\circ}\\).",
        "misconceptionId": "G8-QUADANGLE:d8-A"
      },
      {
        "text": "\\(62^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(62^{\\circ}\\). Halved the total, \\(124^{\\circ} ÷ 2 = 62^{\\circ}\\), to get ∠DAB and stopped there. ∠ABC is the next angle round and adds to ∠DAB to make \\(180^{\\circ}\\), so \\(\\angle ABC = 180^{\\circ} − 62^{\\circ} = 118^{\\circ}\\).",
        "misconceptionId": "G8-TRIHALF:d8-B"
      },
      {
        "text": "\\(118^{\\circ}\\)",
        "correct": true,
        "feedback": "Correct. ∠DAB and ∠BCD are opposite and equal, so each is \\(124^{\\circ} ÷ 2 = 62^{\\circ}\\). ∠ABC is adjacent to ∠DAB, so \\(\\angle ABC = 180^{\\circ} − 62^{\\circ} = 118^{\\circ}\\)."
      },
      {
        "text": "\\(124^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(124^{\\circ}\\). Took the given total as ∠ABC. The \\(124^{\\circ}\\) is the sum of ∠DAB and ∠BCD, not one angle, and \\(\\angle ABC = 180^{\\circ} − 62^{\\circ} = 118^{\\circ}\\).",
        "misconceptionId": "G8-OTHER:d8-D"
      }
    ],
    "backward": "Stage 7 7Gg.13 for the co-interior angles; Stage 8 8Gg.01 for the equal opposite angles of a parallelogram.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-QUADANGLE:d8-A",
        "description": "Chose \\(56^{\\circ}\\)",
        "rootCause": "Quadrilateral Angle Sum Misused (Equal Angles and 360) — Subtracted the total from \\(180^{\\circ}\\), \\(180^{\\circ} − 124^{\\circ} = 56^{\\circ}\\), as if \\(124^{\\circ}\\) were one angle.",
        "remediation": "The \\(124^{\\circ}\\) is the total of two equal angles, so \\(\\angle DAB = 62^{\\circ}\\) and \\(\\angle ABC = 180^{\\circ} − 62^{\\circ} = 118^{\\circ}\\)."
      },
      {
        "misconceptionId": "G8-TRIHALF:d8-B",
        "description": "Chose \\(62^{\\circ}\\)",
        "rootCause": "Triangle Area Not Halved, or Halved Twice — Halved the total, \\(124^{\\circ} ÷ 2 = 62^{\\circ}\\), to get ∠DAB and stopped there. ∠ABC is the next angle round and adds to ∠DAB to make \\(180^{\\circ}\\), so \\(\\angle ABC = 180^{\\circ} − 62^{\\circ} = 118^{\\circ}\\).",
        "remediation": "A triangle is half of the rectangle with the same base and height: base × height ÷ 2, halving once."
      },
      {
        "misconceptionId": "G8-OTHER:d8-D",
        "description": "Chose \\(124^{\\circ}\\)",
        "rootCause": "Not Yet Grouped (Grade 8) — Took the given total as ∠ABC.",
        "remediation": "The \\(124^{\\circ}\\) is the sum of ∠DAB and ∠BCD, not one angle, and \\(\\angle ABC = 180^{\\circ} − 62^{\\circ} = 118^{\\circ}\\)."
      }
    ]
  },
  {
    "itemId": "d9",
    "order": 9,
    "cluster": "C3",
    "clusterName": "Diagonals",
    "tier": "S",
    "question": "A tile shop sells kites, rectangles, parallelograms and isosceles trapeziums. Which statement about their diagonals is always true?",
    "options": [
      {
        "text": "The diagonals of every parallelogram are equal in length.",
        "correct": false,
        "feedback": "Chose The diagonals of every parallelogram are equal in length. Judged the statement by a rectangle, whose diagonals are equal, and did not test a rhombus. The diagonals of a rhombus are not equal unless it is a square.",
        "misconceptionId": "G8-QUADNAME:d9-A"
      },
      {
        "text": "The diagonals of every kite cross at right angles.",
        "correct": true,
        "feedback": "Correct. The diagonals of every kite cross at right angles, although only one of them is cut in half."
      },
      {
        "text": "The diagonals of every isosceles trapezium bisect each other.",
        "correct": false,
        "feedback": "Chose The diagonals of every isosceles trapezium bisect each other. Read the equal diagonals of an isosceles trapezium as bisecting each other. They are equal, but each is not cut in half by the other.",
        "misconceptionId": "G8-QUADNAME:d9-C"
      },
      {
        "text": "The diagonals of every rectangle cross at right angles.",
        "correct": false,
        "feedback": "Chose The diagonals of every rectangle cross at right angles. Took a rectangle's diagonals as perpendicular, mixing it up with a rhombus. They cross at right angles only if the rectangle is a square.",
        "misconceptionId": "G8-QUADNAME:d9-D"
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 7, \\(8\\) or \\(9\\) objective covers the diagonal properties of a kite.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-QUADNAME:d9-A",
        "description": "Chose The diagonals of every parallelogram are equal in length.",
        "rootCause": "Quadrilateral Named From the Wrong Property (Parallel and Equal Sides) — Judged the statement by a rectangle, whose diagonals are equal, and did not test a rhombus.",
        "remediation": "The diagonals of a rhombus are not equal unless it is a square."
      },
      {
        "misconceptionId": "G8-QUADNAME:d9-C",
        "description": "Chose The diagonals of every isosceles trapezium bisect each other.",
        "rootCause": "Quadrilateral Named From the Wrong Property (Parallel and Equal Sides) — Read the equal diagonals of an isosceles trapezium as bisecting each other.",
        "remediation": "They are equal, but each is not cut in half by the other."
      },
      {
        "misconceptionId": "G8-QUADNAME:d9-D",
        "description": "Chose The diagonals of every rectangle cross at right angles.",
        "rootCause": "Quadrilateral Named From the Wrong Property (Parallel and Equal Sides) — Took a rectangle's diagonals as perpendicular, mixing it up with a rhombus.",
        "remediation": "They cross at right angles only if the rectangle is a square."
      }
    ]
  },
  {
    "itemId": "d10",
    "order": 10,
    "cluster": "C4",
    "clusterName": "How many measurements fix a quadrilateral",
    "tier": "C",
    "question": "A quadrilateral ABCD has \\(AB = 8\\) cm, \\(BC = 6\\) cm and \\(CD = 5\\) cm, with \\(\\angle ABC = 70^{\\circ}\\) and \\(\\angle BCD = 100^{\\circ}\\). Do these five measurements fix one quadrilateral?",
    "options": [
      {
        "text": "Yes, each angle lies between two given sides, so A, B, C and D are placed one after another",
        "correct": true,
        "feedback": "Correct. Draw \\(BC = 6\\) cm, then A lies \\(8\\) cm from B along the ray at \\(\\angle ABC = 70^{\\circ}\\), and D lies \\(5\\) cm from C along the ray at \\(\\angle BCD = 100^{\\circ}\\). Each point is placed by a side and the angle next to it, so one quadrilateral is fixed."
      },
      {
        "text": "No, a diagonal is needed to close the quadrilateral",
        "correct": false,
        "feedback": "Chose No, a diagonal is needed to close the quadrilateral. Took a diagonal as required, but joining A to D closes the quadrilateral and its length then follows from the data. No measurement of a diagonal is needed.",
        "misconceptionId": "G8-QUADNAME:d10-B"
      },
      {
        "text": "No, two angles give the shape only, so the size stays free",
        "correct": false,
        "feedback": "Chose No, two angles give the shape only, so the size stays free. Treated the angles as leaving the size free, but three sides are given as well, so the size is fixed.",
        "misconceptionId": "G8-AREAPERIM:d10-C"
      },
      {
        "text": "Yes, because any five measurements fix one quadrilateral",
        "correct": false,
        "feedback": "Chose Yes, because any five measurements fix one quadrilateral. Treated the number five as the reason, though five angles never fix a size. These five work because each point is placed by a side and the angle next to it.",
        "misconceptionId": "G8-QUADNAME:d10-D"
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 7, \\(8\\) or \\(9\\) objective covers how many measurements fix a quadrilateral.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-QUADNAME:d10-B",
        "description": "Chose No, a diagonal is needed to close the quadrilateral",
        "rootCause": "Quadrilateral Named From the Wrong Property (Parallel and Equal Sides) — Took a diagonal as required, but joining A to D closes the quadrilateral and its length then follows from the data.",
        "remediation": "No measurement of a diagonal is needed."
      },
      {
        "misconceptionId": "G8-AREAPERIM:d10-C",
        "description": "Chose No, two angles give the shape only, so the size stays free",
        "rootCause": "Area and Perimeter Confused — Treated the angles as leaving the size free, but three sides are given as well, so the size is fixed.",
        "remediation": "Perimeter is the distance round the edge, in cm or m. Area is the space inside, counted in squares, cm² or m²."
      },
      {
        "misconceptionId": "G8-QUADNAME:d10-D",
        "description": "Chose Yes, because any five measurements fix one quadrilateral",
        "rootCause": "Quadrilateral Named From the Wrong Property (Parallel and Equal Sides) — Treated the number five as the reason, though five angles never fix a size.",
        "remediation": "These five work because each point is placed by a side and the angle next to it."
      }
    ]
  },
  {
    "itemId": "d11",
    "order": 11,
    "cluster": "C5",
    "clusterName": "Constructions, described",
    "tier": "C",
    "question": "A kite ABCD with \\(AB = AD\\) and \\(CB = CD\\) is built in the steps below. Once Steps \\(1\\) to \\(3\\) are done, which side lengths of the finished kite can already be found? Step 1: Draw \\(AC = 9\\) cm. Step 2: With centre A and radius \\(5\\) cm draw an arc above AC. Step 3: With centre C and radius \\(7\\) cm draw an arc meeting it at B. Step 4: Mark D below AC as the mirror image of B, and join the four sides.",
    "options": [
      {
        "text": "\\(AD = 7\\) cm and \\(CD = 5\\) cm",
        "correct": false,
        "feedback": "Chose \\(AD = 7\\) cm and \\(CD = 5\\) cm. Took opposite sides of the kite as equal, so \\(AD = CB\\) and \\(CD = AB\\), as in a parallelogram. In a kite the equal sides are adjacent: \\(AD = AB\\) and \\(CD = CB\\).",
        "misconceptionId": "G8-QUADNAME:d11-A"
      },
      {
        "text": "\\(AD = 7\\) cm and \\(CD = 7\\) cm",
        "correct": false,
        "feedback": "Chose \\(AD = 7\\) cm and \\(CD = 7\\) cm. Gave both unknown sides the radius of the last arc, but only the sides at C are \\(7\\) cm; the side AD is equal to AB, which is \\(5\\) cm.",
        "misconceptionId": "G8-CIRCLE:d11-B"
      },
      {
        "text": "\\(AD = 5\\) cm and \\(CD = 5\\) cm",
        "correct": false,
        "feedback": "Chose \\(AD = 5\\) cm and \\(CD = 5\\) cm. Took all four sides as equal, as in a rhombus, but the sides at C are \\(CB = CD = 7\\) cm and not \\(5\\) cm.",
        "misconceptionId": "G8-QUADNAME:d11-C"
      },
      {
        "text": "\\(AD = 5\\) cm and \\(CD = 7\\) cm",
        "correct": true,
        "feedback": "Correct. \\(AB = 5\\) cm from Step 2 and \\(CB = 7\\) cm from Step 3, and a kite has \\(AD = AB\\) and \\(CD = CB\\), so \\(AD = 5\\) cm and \\(CD = 7\\) cm."
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 7, \\(8\\) or \\(9\\) objective covers what a described construction of a kite has fixed after a step.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-QUADNAME:d11-A",
        "description": "Chose \\(AD = 7\\) cm and \\(CD = 5\\) cm",
        "rootCause": "Quadrilateral Named From the Wrong Property (Parallel and Equal Sides) — Took opposite sides of the kite as equal, so \\(AD = CB\\) and \\(CD = AB\\), as in a parallelogram.",
        "remediation": "In a kite the equal sides are adjacent: \\(AD = AB\\) and \\(CD = CB\\)."
      },
      {
        "misconceptionId": "G8-CIRCLE:d11-B",
        "description": "Chose \\(AD = 7\\) cm and \\(CD = 7\\) cm",
        "rootCause": "Circle Parts Confused (Radius, Diameter, Chord) — Gave both unknown sides the radius of the last arc, but only the sides at C are \\(7\\) cm; the side AD is equal to AB, which is \\(5\\) cm.",
        "remediation": "A radius runs from the centre to the circle; a diameter goes right across through the centre and is twice the radius, the longest chord; a chord joins two points on the circle; a tangent touches it at one point."
      },
      {
        "misconceptionId": "G8-QUADNAME:d11-C",
        "description": "Chose \\(AD = 5\\) cm and \\(CD = 5\\) cm",
        "rootCause": "Quadrilateral Named From the Wrong Property (Parallel and Equal Sides) — Took all four sides as equal, as in a rhombus, but the sides at C are \\(CB = CD = 7\\) cm and not \\(5\\) cm.",
        "remediation": "Trapezium: exactly one pair of parallel sides. Parallelogram: two pairs. Rhombus: four equal sides. Rectangle: four right angles. Square: both. Kite: two pairs of equal sides next to each other."
      }
    ]
  },
  {
    "itemId": "d12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Congruent, similar and symmetric quadrilaterals",
    "tier": "H",
    "question": "Rhombus ABCD, which is not a square, is enlarged by scale factor \\(3\\) to PQRS. Which ONE statement about PQRS is true?",
    "options": [
      {
        "text": "PQRS has \\(6\\) lines of symmetry",
        "correct": false,
        "feedback": "Chose PQRS has \\(6\\) lines of symmetry. Multiplied the \\(2\\) lines of symmetry of ABCD by the scale factor, \\(2 × 3 = 6\\), but an enlargement changes lengths and not the symmetry. PQRS is a rhombus with \\(2\\) lines.",
        "misconceptionId": "G8-LINESYM:d12-A"
      },
      {
        "text": "Every angle of PQRS is \\(3\\) times the matching angle of ABCD",
        "correct": false,
        "feedback": "Chose Every angle of PQRS is \\(3\\) times the matching angle of ABCD. Multiplied the angles by the scale factor, but an enlargement leaves every angle unchanged. The matching angles are equal.",
        "misconceptionId": "G8-FACTORS:d12-B"
      },
      {
        "text": "PQRS has the same order of rotational symmetry as ABCD",
        "correct": true,
        "feedback": "Correct. An enlargement multiplies lengths by \\(3\\) and leaves angles unchanged, so PQRS is a rhombus that is not a square, and it fits onto itself after a half-turn, as ABCD does. Both have order \\(2\\)."
      },
      {
        "text": "PQRS is congruent to ABCD",
        "correct": false,
        "feedback": "Chose PQRS is congruent to ABCD. Took the enlarged copy as the same figure because its angles are unchanged. Its sides are \\(3\\) times as long, so the matching sides are not equal and the figures are not congruent.",
        "misconceptionId": "G8-WRONGOP:d12-D"
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 7, \\(8\\) or \\(9\\) objective covers similar quadrilaterals.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-LINESYM:d12-A",
        "description": "Chose PQRS has \\(6\\) lines of symmetry",
        "rootCause": "Lines of Symmetry Miscounted (Folds That Match) — Multiplied the \\(2\\) lines of symmetry of ABCD by the scale factor, \\(2 × 3 = 6\\), but an enlargement changes lengths and not the symmetry.",
        "remediation": "PQRS is a rhombus with \\(2\\) lines."
      },
      {
        "misconceptionId": "G8-FACTORS:d12-B",
        "description": "Chose Every angle of PQRS is \\(3\\) times the matching angle of ABCD",
        "rootCause": "Factor Left Off the List (or a Non-factor Added) — Multiplied the angles by the scale factor, but an enlargement leaves every angle unchanged.",
        "remediation": "The matching angles are equal."
      },
      {
        "misconceptionId": "G8-WRONGOP:d12-D",
        "description": "Chose PQRS is congruent to ABCD",
        "rootCause": "Wrong Operation Substituted — Took the enlarged copy as the same figure because its angles are unchanged.",
        "remediation": "Its sides are \\(3\\) times as long, so the matching sides are not equal and the figures are not congruent."
      }
    ]
  },
  {
    "itemId": "d13",
    "order": 13,
    "cluster": "C1",
    "clusterName": "Family and hierarchy",
    "tier": "T",
    "question": "Which of a rectangle BCDE, a square FGHJ, a rhombus KLMN and a kite PQRS always has four equal sides but does not always have four right angles?",
    "options": [
      {
        "text": "rectangle BCDE",
        "correct": false,
        "feedback": "Chose rectangle BCDE. Swapped the two properties. A rectangle always has four right angles and does not always have four equal sides, which is the opposite of what the stem asks.",
        "misconceptionId": "G8-SWAP:d13-A"
      },
      {
        "text": "square FGHJ",
        "correct": false,
        "feedback": "Chose square FGHJ. Used the four equal sides, but a square also always has four right angles, so it fails \"does not always have four right angles\". The square satisfies the first property and breaks the second.",
        "misconceptionId": "G8-QUADNAME:d13-B"
      },
      {
        "text": "rhombus KLMN",
        "correct": true,
        "feedback": "Correct. A rhombus always has four equal sides, and a rhombus with a \\(70^{\\circ}\\) angle has no right angle, so it does not always have four right angles."
      },
      {
        "text": "kite PQRS",
        "correct": false,
        "feedback": "Chose kite PQRS. Took its two pairs of equal sides as four equal sides. A kite with sides \\(5\\) cm and \\(8\\) cm has sides of two lengths, so it does not always have four equal sides.",
        "misconceptionId": "G8-PAIRS:d13-D"
      }
    ],
    "backward": "Stage 8 8Gg.01, the hierarchy of quadrilaterals.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-SWAP:d13-A",
        "description": "Chose rectangle BCDE",
        "rootCause": "Values Swapped (Order Confused) — Swapped the two properties.",
        "remediation": "A rectangle always has four right angles and does not always have four equal sides, which is the opposite of what the stem asks."
      },
      {
        "misconceptionId": "G8-QUADNAME:d13-B",
        "description": "Chose square FGHJ",
        "rootCause": "Quadrilateral Named From the Wrong Property (Parallel and Equal Sides) — Used the four equal sides, but a square also always has four right angles, so it fails \"does not always have four right angles\".",
        "remediation": "The square satisfies the first property and breaks the second."
      },
      {
        "misconceptionId": "G8-PAIRS:d13-D",
        "description": "Chose kite PQRS",
        "rootCause": "Adding in a Good Order Not Used (Method Choice) — Took its two pairs of equal sides as four equal sides.",
        "remediation": "A kite with sides \\(5\\) cm and \\(8\\) cm has sides of two lengths, so it does not always have four equal sides."
      }
    ]
  },
  {
    "itemId": "d14",
    "order": 14,
    "cluster": "C2",
    "clusterName": "Angles and sides",
    "tier": "T",
    "question": "Three angles of a quadrilateral are in the ratio \\(3 : 4 : 5\\) and the fourth angle is \\(48^{\\circ}\\). What is the largest angle?",
    "options": [
      {
        "text": "\\(130^{\\circ}\\)",
        "correct": true,
        "feedback": "Correct. The three ratio angles share \\(360^{\\circ} − 48^{\\circ} = 312^{\\circ}\\). The ratio has \\(3 + 4 + 5 = 12\\) parts, so one part is \\(312^{\\circ} ÷ 12 = 26^{\\circ}\\) and the largest angle is \\(5\\) × \\(26^{\\circ} = 130^{\\circ}\\)."
      },
      {
        "text": "\\(55^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(55^{\\circ}\\). Shared \\(180^{\\circ}\\) instead of \\(360^{\\circ}\\), \\((180^{\\circ} − 48^{\\circ}) ÷ 12 = 11^{\\circ}\\), then \\(5\\) × \\(11^{\\circ} = 55^{\\circ}\\). The four angles of a quadrilateral total \\(360^{\\circ}\\), so one part is \\(26^{\\circ}\\) and the largest angle is \\(130^{\\circ}\\).",
        "misconceptionId": "G8-WRONGOP:d14-B"
      },
      {
        "text": "\\(26^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(26^{\\circ}\\). Gave one part, \\((360^{\\circ} − 48^{\\circ}) ÷ 12 = 26^{\\circ}\\), as the angle. The largest angle is \\(5\\) parts, \\(5\\) × \\(26^{\\circ} = 130^{\\circ}\\).",
        "misconceptionId": "G8-BISECT:d14-C"
      },
      {
        "text": "\\(150^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(150^{\\circ}\\). Shared \\(360^{\\circ}\\) without taking off the fourth angle, \\(360^{\\circ} ÷ 12 = 30^{\\circ}\\), then \\(5\\) × \\(30^{\\circ} = 150^{\\circ}\\). The \\(48^{\\circ}\\) angle is part of the \\(360^{\\circ}\\), so the three share \\(312^{\\circ}\\) and the largest is \\(130^{\\circ}\\).",
        "misconceptionId": "G8-INCOMPLETE:d14-D"
      }
    ],
    "backward": "Stage 7 7Gg.11, the angle sum of a quadrilateral; sharing it in a ratio is extended here beyond Stage 9, as no Stage 7, \\(8\\) or \\(9\\) objective covers it.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-WRONGOP:d14-B",
        "description": "Chose \\(55^{\\circ}\\)",
        "rootCause": "Wrong Operation Substituted — Shared \\(180^{\\circ}\\) instead of \\(360^{\\circ}\\), \\((180^{\\circ} − 48^{\\circ}) ÷ 12 = 11^{\\circ}\\), then \\(5\\) × \\(11^{\\circ} = 55^{\\circ}\\).",
        "remediation": "The four angles of a quadrilateral total \\(360^{\\circ}\\), so one part is \\(26^{\\circ}\\) and the largest angle is \\(130^{\\circ}\\)."
      },
      {
        "misconceptionId": "G8-BISECT:d14-C",
        "description": "Chose \\(26^{\\circ}\\)",
        "rootCause": "Bisected Angle Halved or Doubled Wrongly (Angle Bisector) — Gave one part, \\((360^{\\circ} − 48^{\\circ}) ÷ 12 = 26^{\\circ}\\), as the angle.",
        "remediation": "The largest angle is \\(5\\) parts, \\(5\\) × \\(26^{\\circ} = 130^{\\circ}\\)."
      },
      {
        "misconceptionId": "G8-INCOMPLETE:d14-D",
        "description": "Chose \\(150^{\\circ}\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Shared \\(360^{\\circ}\\) without taking off the fourth angle, \\(360^{\\circ} ÷ 12 = 30^{\\circ}\\), then \\(5\\) × \\(30^{\\circ} = 150^{\\circ}\\).",
        "remediation": "The \\(48^{\\circ}\\) angle is part of the \\(360^{\\circ}\\), so the three share \\(312^{\\circ}\\) and the largest is \\(130^{\\circ}\\)."
      }
    ]
  },
  {
    "itemId": "d15",
    "order": 15,
    "cluster": "C3",
    "clusterName": "Diagonals",
    "tier": "T",
    "question": "In the figure, ABCD is a rectangle with \\(AB = 10\\) cm. Its diagonals meet at O and \\(AO = 13\\) cm. Find the length of the diagonal BD.<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 214.785 315.992\" width=\"214.785\" height=\"315.992\" role=\"img\" aria-label=\"A quadrilateral ABCD; sides labelled: AB is 10 cm; dashed diagonals AC and BD.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A quadrilateral ABCD; sides labelled: AB is 10 cm; dashed diagonals AC and BD.</title>\n<polygon class=\"quad\" data-names=\"ABCD\" points=\"74.892,230.692 139.892,230.692 139.892,74.692 74.892,74.692\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<line class=\"diagonal\" x1=\"74.892\" y1=\"230.692\" x2=\"139.892\" y2=\"74.692\" stroke=\"#bb7125\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<line class=\"diagonal\" x1=\"139.892\" y1=\"230.692\" x2=\"74.892\" y2=\"74.692\" stroke=\"#bb7125\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<text class=\"side-label\" x=\"107.392\" y=\"250.492\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">10 cm</text>\n<text class=\"vertex\" x=\"65.7\" y=\"239.885\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">A</text>\n<text class=\"vertex\" x=\"149.085\" y=\"239.885\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">B</text>\n<text class=\"vertex\" x=\"149.085\" y=\"65.5\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">C</text>\n<text class=\"vertex\" x=\"65.7\" y=\"65.5\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">D</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(13\\) cm",
        "correct": false,
        "feedback": "Chose \\(13\\) cm. Gave AO, which is only half of the diagonal AC, as the diagonal BD. The diagonals are equal and bisect each other, so \\(BD = AC = 2 × 13 = 26\\) cm.",
        "misconceptionId": "G8-TRIHALF:d15-A"
      },
      {
        "text": "\\(23\\) cm",
        "correct": false,
        "feedback": "Chose \\(23\\) cm. Added the side AB to AO, \\(10 + 13 = 23\\) cm, mixing a side with half a diagonal. The side AB is not part of the diagonal, so \\(BD = AC = 2 × 13 = 26\\) cm.",
        "misconceptionId": "G8-BISECT:d15-B"
      },
      {
        "text": "\\(20\\) cm",
        "correct": false,
        "feedback": "Chose \\(20\\) cm. Took the side AB as the half-diagonal and doubled it, \\(10 × 2 = 20\\) cm, reading a side as part of the diagonal. The half-diagonal is \\(AO = 13\\) cm, so \\(BD = 13 × 2 = 26\\) cm.",
        "misconceptionId": "G8-TRIHALF:d15-C"
      },
      {
        "text": "\\(26\\) cm",
        "correct": true,
        "feedback": "Correct. The diagonals of a rectangle bisect each other and are equal, so \\(AC = 2 × AO = 2 × 13 = 26\\) cm and \\(BD = AC = 26\\) cm. The side \\(AB = 10\\) cm is not needed."
      }
    ],
    "backward": "Stage 8 8Gg.01 covers the equal, bisecting diagonals of a rectangle.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-TRIHALF:d15-A",
        "description": "Chose \\(13\\) cm",
        "rootCause": "Triangle Area Not Halved, or Halved Twice — Gave AO, which is only half of the diagonal AC, as the diagonal BD.",
        "remediation": "The diagonals are equal and bisect each other, so \\(BD = AC = 2 × 13 = 26\\) cm."
      },
      {
        "misconceptionId": "G8-BISECT:d15-B",
        "description": "Chose \\(23\\) cm",
        "rootCause": "Bisected Angle Halved or Doubled Wrongly (Angle Bisector) — Added the side AB to AO, \\(10 + 13 = 23\\) cm, mixing a side with half a diagonal.",
        "remediation": "The side AB is not part of the diagonal, so \\(BD = AC = 2 × 13 = 26\\) cm."
      },
      {
        "misconceptionId": "G8-TRIHALF:d15-C",
        "description": "Chose \\(20\\) cm",
        "rootCause": "Triangle Area Not Halved, or Halved Twice — Took the side AB as the half-diagonal and doubled it, \\(10 × 2 = 20\\) cm, reading a side as part of the diagonal.",
        "remediation": "The half-diagonal is \\(AO = 13\\) cm, so \\(BD = 13 × 2 = 26\\) cm."
      }
    ]
  },
  {
    "itemId": "d16",
    "order": 16,
    "cluster": "C4",
    "clusterName": "How many measurements fix a quadrilateral",
    "tier": "H",
    "question": "A quadrilateral ABCD has \\(AB = 5\\) cm, \\(BC = 9\\) cm and \\(CD = 6\\) cm, and its diagonals are \\(AC = 12\\) cm and \\(BD = 16\\) cm. Can these five measurements form a quadrilateral?",
    "options": [
      {
        "text": "Yes, because each diagonal is shorter than the three sides added together",
        "correct": false,
        "feedback": "Chose Yes, because each diagonal is shorter than the three sides added together. Added the three sides, \\(5 + 9 + 6 = 20\\), and found each diagonal is below it. That rule belongs to four sides, and a diagonal has to fit inside one triangle, with the two sides next to it.",
        "misconceptionId": "G8-AREAPERIM:d16-A"
      },
      {
        "text": "No, because triangle BCD cannot be built, as \\(9\\) cm + \\(6\\) cm is less than \\(16\\) cm",
        "correct": true,
        "feedback": "Correct. The diagonal AC makes triangle ABC with sides \\(5\\), \\(9\\) and \\(12\\), and \\(5 + 9 = 14\\) is more than \\(12\\), so it exists. The diagonal BD makes triangle BCD with sides \\(9\\), \\(6\\) and \\(16\\), and \\(9 + 6 = 15\\) is less than \\(16\\), so it cannot be built, and no quadrilateral has these measurements."
      },
      {
        "text": "Yes, because triangle ABC can be built, as \\(5\\) cm + \\(9\\) cm is more than \\(12\\) cm",
        "correct": false,
        "feedback": "Chose Yes, because triangle ABC can be built, as \\(5\\) cm + \\(9\\) cm is more than \\(12\\) cm. Checked only the triangle of the first diagonal, where \\(5 + 9 = 14\\) is more than \\(12\\), and never tested triangle BCD. That triangle fails because \\(9 + 6 = 15\\) is less than \\(16\\).",
        "misconceptionId": "G8-INCOMPLETE:d16-C"
      },
      {
        "text": "No, because the two diagonals, \\(12\\) cm and \\(16\\) cm, are not equal",
        "correct": false,
        "feedback": "Chose No, because the two diagonals, \\(12\\) cm and \\(16\\) cm, are not equal. Gave the right verdict for a wrong reason, since only a rectangle, a square or an isosceles trapezium must have equal diagonals, and a parallelogram that is not a rectangle does not. The fault is that triangle BCD cannot be built.",
        "misconceptionId": "G8-QUADNAME:d16-D"
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 7, \\(8\\) or \\(9\\) objective covers whether given data can form a quadrilateral.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-AREAPERIM:d16-A",
        "description": "Chose Yes, because each diagonal is shorter than the three sides added together",
        "rootCause": "Area and Perimeter Confused — Added the three sides, \\(5 + 9 + 6 = 20\\), and found each diagonal is below it.",
        "remediation": "That rule belongs to four sides, and a diagonal has to fit inside one triangle, with the two sides next to it."
      },
      {
        "misconceptionId": "G8-INCOMPLETE:d16-C",
        "description": "Chose Yes, because triangle ABC can be built, as \\(5\\) cm + \\(9\\) cm is more than \\(12\\) cm",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Checked only the triangle of the first diagonal, where \\(5 + 9 = 14\\) is more than \\(12\\), and never tested triangle BCD.",
        "remediation": "That triangle fails because \\(9 + 6 = 15\\) is less than \\(16\\)."
      },
      {
        "misconceptionId": "G8-QUADNAME:d16-D",
        "description": "Chose No, because the two diagonals, \\(12\\) cm and \\(16\\) cm, are not equal",
        "rootCause": "Quadrilateral Named From the Wrong Property (Parallel and Equal Sides) — Gave the right verdict for a wrong reason, since only a rectangle, a square or an isosceles trapezium must have equal diagonals, and a parallelogram that is not a rectangle does not.",
        "remediation": "The fault is that triangle BCD cannot be built."
      }
    ]
  },
  {
    "itemId": "d17",
    "order": 17,
    "cluster": "C5",
    "clusterName": "Constructions, described",
    "tier": "H",
    "question": "A learner wants quadrilateral PQRS with \\(PQ = 8\\) cm, \\(\\angle SPQ = 30^{\\circ}\\), \\(\\angle PQR = 90^{\\circ}\\) and \\(\\angle QRS = 110^{\\circ}\\), and works as below to find ∠RSP. Which line contains the first mistake? Line \\(1\\): Bisecting the \\(60^{\\circ}\\) of an equilateral triangle at P gives \\(\\angle SPQ = 30^{\\circ}\\). Line \\(2\\): An equilateral triangle on PQ at Q gives \\(\\angle PQR = 90^{\\circ}\\). Line \\(3\\): \\(\\angle SPQ + \\angle PQR + \\angle QRS = 30^{\\circ} + 90^{\\circ} + 110^{\\circ} = 230^{\\circ}\\). Line \\(4\\): \\(\\angle RSP = 360^{\\circ} − 230^{\\circ} = 130^{\\circ}\\).",
    "options": [
      {
        "text": "Line \\(2\\) (An equilateral triangle on PQ at Q gives \\(\\angle PQR = 90^{\\circ}\\))",
        "correct": true,
        "feedback": "Correct. The three angles of an equilateral triangle are \\(60^{\\circ}\\), so it gives \\(\\angle PQR = 60^{\\circ}\\) and not \\(90^{\\circ}\\); a right angle needs a perpendicular. Lines \\(3\\) and \\(4\\) are true sums for the angles the learner wants."
      },
      {
        "text": "Line \\(3\\) (\\(\\angle SPQ + \\angle PQR + \\angle QRS = 30^{\\circ} + 90^{\\circ} + 110^{\\circ} = 230^{\\circ}\\))",
        "correct": false,
        "feedback": "Chose Line \\(3\\) (\\(\\angle SPQ + \\angle PQR + \\angle QRS = 30^{\\circ} + 90^{\\circ} + 110^{\\circ} = 230^{\\circ}\\)). Re-added the three angles and doubted the total, but \\(30^{\\circ} + 90^{\\circ} + 110^{\\circ} = 230^{\\circ}\\), so Line \\(3\\) is correct.",
        "misconceptionId": "G8-ANGLESUM:d17-B"
      },
      {
        "text": "Line \\(4\\) (\\(\\angle RSP = 360^{\\circ} − 230^{\\circ} = 130^{\\circ}\\))",
        "correct": false,
        "feedback": "Chose Line \\(4\\) (\\(\\angle RSP = 360^{\\circ} − 230^{\\circ} = 130^{\\circ}\\)). Checked the last subtraction, but \\(360^{\\circ} − 230^{\\circ} = 130^{\\circ}\\), so Line \\(4\\) is correct.",
        "misconceptionId": "G8-OTHER:d17-C"
      },
      {
        "text": "Line \\(1\\) (Bisecting the \\(60^{\\circ}\\) of an equilateral triangle at P gives \\(\\angle SPQ = 30^{\\circ}\\))",
        "correct": false,
        "feedback": "Chose Line \\(1\\) (Bisecting the \\(60^{\\circ}\\) of an equilateral triangle at P gives \\(\\angle SPQ = 30^{\\circ}\\)). Took the bisector of \\(60^{\\circ}\\) as \\(45^{\\circ}\\), so doubted Line \\(1\\), but half of \\(60^{\\circ}\\) is \\(30^{\\circ}\\), and Line \\(1\\) is correct.",
        "misconceptionId": "G8-TRIHALF:d17-D"
      }
    ],
    "backward": "Stage 9 Chapter 5 for the compass angles of \\(60^{\\circ}\\) and \\(90^{\\circ}\\).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-ANGLESUM:d17-B",
        "description": "Chose Line \\(3\\) (\\(\\angle SPQ + \\angle PQR + \\angle QRS = 30^{\\circ} + 90^{\\circ} + 110^{\\circ} = 230^{\\circ}\\))",
        "rootCause": "Angle Total Used Wrongly (Line, Point, Triangle, Quadrilateral) — Re-added the three angles and doubted the total, but \\(30^{\\circ} + 90^{\\circ} + 110^{\\circ} = 230^{\\circ}\\), so Line \\(3\\) is correct.",
        "remediation": "Angles on a straight line add to 180°, round a point to 360°, in a triangle to 180° and in a quadrilateral to 360°. Take every given angle off the right total."
      },
      {
        "misconceptionId": "G8-OTHER:d17-C",
        "description": "Chose Line \\(4\\) (\\(\\angle RSP = 360^{\\circ} − 230^{\\circ} = 130^{\\circ}\\))",
        "rootCause": "Not Yet Grouped (Grade 8) — Checked the last subtraction, but \\(360^{\\circ} − 230^{\\circ} = 130^{\\circ}\\), so Line \\(4\\) is correct.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G8-TRIHALF:d17-D",
        "description": "Chose Line \\(1\\) (Bisecting the \\(60^{\\circ}\\) of an equilateral triangle at P gives \\(\\angle SPQ = 30^{\\circ}\\))",
        "rootCause": "Triangle Area Not Halved, or Halved Twice — Took the bisector of \\(60^{\\circ}\\) as \\(45^{\\circ}\\), so doubted Line \\(1\\), but half of \\(60^{\\circ}\\) is \\(30^{\\circ}\\), and Line \\(1\\) is correct.",
        "remediation": "A triangle is half of the rectangle with the same base and height: base × height ÷ 2, halving once."
      }
    ]
  },
  {
    "itemId": "d18",
    "order": 18,
    "cluster": "C6",
    "clusterName": "Congruent, similar and symmetric quadrilaterals",
    "tier": "H",
    "question": "An enlargement from centre O with scale factor \\(4\\) maps ABCD onto PQRS. PQ is \\(12\\) cm longer than AB, and QR is \\(21\\) cm longer than BC. What is \\(AB + BC\\)?",
    "options": [
      {
        "text": "\\(33\\) cm",
        "correct": false,
        "feedback": "Chose \\(33\\) cm. Added the two increases, \\(12 + 21 = 33\\), and gave that as the answer. The increases are \\(3\\) times the original lengths, so \\(AB + BC = 33 ÷ 3 = 11\\) cm.",
        "misconceptionId": "G8-BISECT:d18-A"
      },
      {
        "text": "\\(25\\) cm",
        "correct": false,
        "feedback": "Chose \\(25\\) cm. Subtracted the scale factor from each increase, \\((12 − 4) + (21 − 4) = 25\\), but \\(PQ − AB\\) is \\(4\\) × \\(AB − AB = 3 × AB\\). So \\(AB = 12 ÷ 3 = 4\\) cm, \\(BC = 21 ÷ 3 = 7\\) cm and the total is \\(11\\) cm.",
        "misconceptionId": "G8-FACTORS:d18-B"
      },
      {
        "text": "\\(11\\) cm",
        "correct": true,
        "feedback": "Correct. \\(PQ = 4 × AB\\), so \\(PQ − AB = 3 × AB = 12\\) and \\(AB = 12 ÷ 3 = 4\\) cm. Likewise \\(3\\) × \\(BC = 21\\) and \\(BC = 7\\) cm, so \\(AB + BC = 4 + 7 = 11\\) cm."
      },
      {
        "text": "\\(4\\) cm",
        "correct": false,
        "feedback": "Chose \\(4\\) cm. Found \\(AB = 12 ÷ 3 = 4\\) cm and gave it as the answer. The question asks for \\(AB + BC\\), and \\(BC = 21 ÷ 3 = 7\\) cm, so the total is \\(4 + 7 = 11\\) cm.",
        "misconceptionId": "G8-XNOTANGLE:d18-D"
      }
    ],
    "backward": "Stage 7 7Gp.06 and Stage 8 8Gp.06, image lengths after an enlargement, here worked back from the increase.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-BISECT:d18-A",
        "description": "Chose \\(33\\) cm",
        "rootCause": "Bisected Angle Halved or Doubled Wrongly (Angle Bisector) — Added the two increases, \\(12 + 21 = 33\\), and gave that as the answer.",
        "remediation": "The increases are \\(3\\) times the original lengths, so \\(AB + BC = 33 ÷ 3 = 11\\) cm."
      },
      {
        "misconceptionId": "G8-FACTORS:d18-B",
        "description": "Chose \\(25\\) cm",
        "rootCause": "Factor Left Off the List (or a Non-factor Added) — Subtracted the scale factor from each increase, \\((12 − 4) + (21 − 4) = 25\\), but \\(PQ − AB\\) is \\(4\\) × \\(AB − AB = 3 × AB\\).",
        "remediation": "So \\(AB = 12 ÷ 3 = 4\\) cm, \\(BC = 21 ÷ 3 = 7\\) cm and the total is \\(11\\) cm."
      },
      {
        "misconceptionId": "G8-XNOTANGLE:d18-D",
        "description": "Chose \\(4\\) cm",
        "rootCause": "Wrong Value Reported (Solved for x Only) — Found \\(AB = 12 ÷ 3 = 4\\) cm and gave it as the answer.",
        "remediation": "The question asks for \\(AB + BC\\), and \\(BC = 21 ÷ 3 = 7\\) cm, so the total is \\(4 + 7 = 11\\) cm."
      }
    ]
  },
  {
    "itemId": "d19",
    "order": 19,
    "cluster": "C1",
    "clusterName": "Family and hierarchy",
    "tier": "H",
    "question": "Which line contains the first mistake? Working: Task: Dev lists which of a square, a rectangle, a rhombus, a kite and an isosceles trapezium always have equal diagonals Line \\(1\\): A square and a rectangle always have equal diagonals Line \\(2\\): An isosceles trapezium also always has equal diagonals Line \\(3\\): A rhombus has four equal sides, so its diagonals are equal as well Line \\(4\\): So four of the five figures always have equal diagonals, and only the kite does not",
    "options": [
      {
        "text": "Line \\(1\\) (A square and a rectangle always have equal diagonals)",
        "correct": false,
        "feedback": "Chose Line \\(1\\) (A square and a rectangle always have equal diagonals). Mixed up equal diagonals with perpendicular diagonals and doubted that a rectangle's diagonals are equal. The diagonals of a rectangle are always equal, and a square is a rectangle, so line \\(1\\) is true.",
        "misconceptionId": "G8-QUADNAME:d19-A"
      },
      {
        "text": "Line \\(2\\) (An isosceles trapezium also always has equal diagonals)",
        "correct": false,
        "feedback": "Chose Line \\(2\\) (An isosceles trapezium also always has equal diagonals). Doubted it because its parallel sides have different lengths. Its equal legs and its line of symmetry make the two diagonals equal, so line \\(2\\) is true.",
        "misconceptionId": "G8-QUADNAME:d19-B"
      },
      {
        "text": "Line \\(4\\) (So four of the five figures always have equal diagonals, and only the kite does not)",
        "correct": false,
        "feedback": "Chose Line \\(4\\) (So four of the five figures always have equal diagonals, and only the kite does not). Placed the mistake one line late. Given line \\(3\\), the count of four figures follows, so the error is already in line \\(3\\).",
        "misconceptionId": "G8-QUADNAME:d19-C"
      },
      {
        "text": "Line \\(3\\) (A rhombus has four equal sides, so its diagonals are equal as well)",
        "correct": true,
        "feedback": "Correct. A rhombus with a \\(70^{\\circ}\\) angle has four equal sides and diagonals of different lengths. Four equal sides do not give equal diagonals, so line \\(3\\) is the first false line."
      }
    ],
    "backward": "Stage 8 8Gg.01, the hierarchy of quadrilaterals.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-QUADNAME:d19-A",
        "description": "Chose Line \\(1\\) (A square and a rectangle always have equal diagonals)",
        "rootCause": "Quadrilateral Named From the Wrong Property (Parallel and Equal Sides) — Mixed up equal diagonals with perpendicular diagonals and doubted that a rectangle's diagonals are equal.",
        "remediation": "The diagonals of a rectangle are always equal, and a square is a rectangle, so line \\(1\\) is true."
      },
      {
        "misconceptionId": "G8-QUADNAME:d19-B",
        "description": "Chose Line \\(2\\) (An isosceles trapezium also always has equal diagonals)",
        "rootCause": "Quadrilateral Named From the Wrong Property (Parallel and Equal Sides) — Doubted it because its parallel sides have different lengths.",
        "remediation": "Its equal legs and its line of symmetry make the two diagonals equal, so line \\(2\\) is true."
      },
      {
        "misconceptionId": "G8-QUADNAME:d19-C",
        "description": "Chose Line \\(4\\) (So four of the five figures always have equal diagonals, and only the kite does not)",
        "rootCause": "Quadrilateral Named From the Wrong Property (Parallel and Equal Sides) — Placed the mistake one line late.",
        "remediation": "Given line \\(3\\), the count of four figures follows, so the error is already in line \\(3\\)."
      }
    ]
  },
  {
    "itemId": "d20",
    "order": 20,
    "cluster": "C2",
    "clusterName": "Angles and sides",
    "tier": "H",
    "question": "In parallelogram ABCD, ∠DAB = \\((3x + 10)\\)° and ∠ABC = \\((2x + 20)\\)°. A learner finds ∠BCD. Which line contains the first mistake? Line \\(1\\): \\(\\angle DAB + \\angle ABC = 180^{\\circ}\\) Line \\(2\\): \\(5x + 30 = 180\\), so \\(x = 30\\) Line \\(3\\): \\(\\angle DAB = 3 × 30 + 10 = 100^{\\circ}\\) Line \\(4\\): \\(\\angle BCD = 180^{\\circ} − 100^{\\circ} = 80^{\\circ}\\)",
    "options": [
      {
        "text": "Line \\(1\\) (\\(\\angle DAB + \\angle ABC = 180^{\\circ}\\))",
        "correct": false,
        "feedback": "Chose Line \\(1\\) (\\(\\angle DAB + \\angle ABC = 180^{\\circ}\\)). Doubted that the two angles add to \\(180^{\\circ}\\), expecting \\(360^{\\circ}\\). ∠DAB and ∠ABC are adjacent angles between parallel sides, so they add to \\(180^{\\circ}\\) and Line \\(1\\) is correct.",
        "misconceptionId": "G8-QUADNAME:d20-A"
      },
      {
        "text": "Line \\(4\\) (\\(\\angle BCD = 180^{\\circ} − 100^{\\circ} = 80^{\\circ}\\))",
        "correct": true,
        "feedback": "Correct. ∠BCD is opposite ∠DAB, so it equals it: \\(\\angle BCD = 100^{\\circ}\\). Line \\(4\\) treated ∠BCD as adjacent to ∠DAB and subtracted from \\(180^{\\circ}\\), but ∠BCD is adjacent to \\(\\angle ABC = 2 × 30 + 20 = 80^{\\circ}\\), and \\(180^{\\circ} − 80^{\\circ} = 100^{\\circ}\\)."
      },
      {
        "text": "Line \\(3\\) (\\(\\angle DAB = 3 × 30 + 10 = 100^{\\circ}\\))",
        "correct": false,
        "feedback": "Chose Line \\(3\\) (\\(\\angle DAB = 3 × 30 + 10 = 100^{\\circ}\\)). Doubted the substitution, but \\(3 × 30 + 10 = 90 + 10 = 100^{\\circ}\\), so Line \\(3\\) is correct for \\(x = 30\\).",
        "misconceptionId": "G8-OTHER:d20-C"
      },
      {
        "text": "Line \\(2\\) (\\(5x + 30 = 180\\), so \\(x = 30\\))",
        "correct": false,
        "feedback": "Chose Line \\(2\\) (\\(5x + 30 = 180\\), so \\(x = 30\\)). Doubted the solving, but \\(5x = 180 − 30 = 150\\) gives \\(x = 30\\), so Line \\(2\\) is correct.",
        "misconceptionId": "G8-OTHER:d20-D"
      }
    ],
    "backward": "Stage 7 7Gg.13 for the co-interior angles; Stage 8 8Gg.01 for the equal opposite angles of a parallelogram.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-QUADNAME:d20-A",
        "description": "Chose Line \\(1\\) (\\(\\angle DAB + \\angle ABC = 180^{\\circ}\\))",
        "rootCause": "Quadrilateral Named From the Wrong Property (Parallel and Equal Sides) — Doubted that the two angles add to \\(180^{\\circ}\\), expecting \\(360^{\\circ}\\). ∠DAB and ∠ABC are adjacent angles between parallel sides, so they add to \\(180^{\\circ}\\) and Line \\(1\\) is correct.",
        "remediation": "Trapezium: exactly one pair of parallel sides. Parallelogram: two pairs. Rhombus: four equal sides. Rectangle: four right angles. Square: both. Kite: two pairs of equal sides next to each other."
      },
      {
        "misconceptionId": "G8-OTHER:d20-C",
        "description": "Chose Line \\(3\\) (\\(\\angle DAB = 3 × 30 + 10 = 100^{\\circ}\\))",
        "rootCause": "Not Yet Grouped (Grade 8) — Doubted the substitution, but \\(3 × 30 + 10 = 90 + 10 = 100^{\\circ}\\), so Line \\(3\\) is correct for \\(x = 30\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G8-OTHER:d20-D",
        "description": "Chose Line \\(2\\) (\\(5x + 30 = 180\\), so \\(x = 30\\))",
        "rootCause": "Not Yet Grouped (Grade 8) — Doubted the solving, but \\(5x = 180 − 30 = 150\\) gives \\(x = 30\\), so Line \\(2\\) is correct.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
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
    "question": "Exactly one of a rectangle STUV, a rhombus WXYZ, a kite FGHJ and an isosceles trapezium BCDE has equal diagonals every time and is never a parallelogram. Which is it?",
    "options": [
      {
        "text": "rhombus WXYZ",
        "correct": false,
        "feedback": "Chose rhombus WXYZ. Took diagonals that cross at right angles as equal diagonals. A rhombus with a \\(70^{\\circ}\\) corner has unequal diagonals, and a rhombus is a parallelogram, so it fails twice.",
        "misconceptionId": "G8-QUADNAME:r1-A"
      },
      {
        "text": "rectangle STUV",
        "correct": false,
        "feedback": "Chose rectangle STUV. Used the equal diagonals and missed \"never a parallelogram\". A rectangle has two pairs of parallel sides, so it is always a parallelogram.",
        "misconceptionId": "G8-QUADNAME:r1-B"
      },
      {
        "text": "isosceles trapezium BCDE",
        "correct": true,
        "feedback": "Correct. An isosceles trapezium always has equal diagonals, and it is defined with equal legs and only one pair of parallel sides, so it is not a parallelogram. The rectangle and the rhombus are parallelograms, and the kite does not always have equal diagonals."
      },
      {
        "text": "kite FGHJ",
        "correct": false,
        "feedback": "Chose kite FGHJ. Took the crossing of its diagonals as a reason for them to be equal. A kite with sides \\(5\\) cm and \\(8\\) cm has diagonals of different lengths, and a kite that is a rhombus is a parallelogram.",
        "misconceptionId": "G8-OPPOSITE:r1-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the figure with exactly the stated properties.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-QUADNAME:r1-A",
        "description": "Chose rhombus WXYZ",
        "rootCause": "Quadrilateral Named From the Wrong Property (Parallel and Equal Sides) — Took diagonals that cross at right angles as equal diagonals.",
        "remediation": "A rhombus with a \\(70^{\\circ}\\) corner has unequal diagonals, and a rhombus is a parallelogram, so it fails twice."
      },
      {
        "misconceptionId": "G8-QUADNAME:r1-B",
        "description": "Chose rectangle STUV",
        "rootCause": "Quadrilateral Named From the Wrong Property (Parallel and Equal Sides) — Used the equal diagonals and missed \"never a parallelogram\".",
        "remediation": "A rectangle has two pairs of parallel sides, so it is always a parallelogram."
      },
      {
        "misconceptionId": "G8-OPPOSITE:r1-D",
        "description": "Chose kite FGHJ",
        "rootCause": "Opposite and Neighbouring Angles Confused (Crossing Lines) — Took the crossing of its diagonals as a reason for them to be equal.",
        "remediation": "A kite with sides \\(5\\) cm and \\(8\\) cm has diagonals of different lengths, and a kite that is a rhombus is a parallelogram."
      }
    ]
  },
  {
    "itemId": "r2",
    "order": 2,
    "cluster": "C2",
    "clusterName": "Angles and sides",
    "question": "A folding gate frame has two angles of \\(80^{\\circ}\\) and \\(90^{\\circ}\\). Its other two angles are in the ratio \\(2 : 3\\). What is the smallest angle of the frame?",
    "options": [
      {
        "text": "\\(112^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(112^{\\circ}\\). Left the \\(90^{\\circ}\\) angle out, \\(360^{\\circ} − 80^{\\circ} = 280^{\\circ}\\), \\(280^{\\circ} ÷ 5 = 56^{\\circ}\\), then \\(2\\) × \\(56^{\\circ} = 112^{\\circ}\\). Both given angles are taken away: \\(190^{\\circ} ÷ 5 = 38^{\\circ}\\) and \\(2\\) × \\(38^{\\circ} = 76^{\\circ}\\).",
        "misconceptionId": "G8-COMPOUND:r2-A"
      },
      {
        "text": "\\(114^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(114^{\\circ}\\). Gave the larger of the two ratio angles, \\(3\\) × \\(38^{\\circ} = 114^{\\circ}\\), instead of the smallest. The smallest angle has \\(2\\) parts: \\(2\\) × \\(38^{\\circ} = 76^{\\circ}\\).",
        "misconceptionId": "G8-COMPARE:r2-B"
      },
      {
        "text": "\\(95^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(95^{\\circ}\\). Shared \\(190^{\\circ}\\) equally between the two angles, \\(190^{\\circ} ÷ 2 = 95^{\\circ}\\), and ignored the ratio \\(2 : 3\\). The ratio has \\(5\\) parts, so one part is \\(38^{\\circ}\\) and the smallest angle is \\(2\\) × \\(38^{\\circ} = 76^{\\circ}\\).",
        "misconceptionId": "G8-INCOMPLETE:r2-C"
      },
      {
        "text": "\\(76^{\\circ}\\)",
        "correct": true,
        "feedback": "Correct. The other two angles share \\(360^{\\circ} − 80^{\\circ} − 90^{\\circ} = 190^{\\circ}\\). The ratio has \\(2 + 3 = 5\\) parts, so one part is \\(190^{\\circ} ÷ 5 = 38^{\\circ}\\), and the smallest angle is \\(2\\) × \\(38^{\\circ} = 76^{\\circ}\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for angles in a ratio.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-COMPOUND:r2-A",
        "description": "Chose \\(112^{\\circ}\\)",
        "rootCause": "Compound Shape Part Added or Taken Away Wrongly (Area) — Left the \\(90^{\\circ}\\) angle out, \\(360^{\\circ} − 80^{\\circ} = 280^{\\circ}\\), \\(280^{\\circ} ÷ 5 = 56^{\\circ}\\), then \\(2\\) × \\(56^{\\circ} = 112^{\\circ}\\).",
        "remediation": "Both given angles are taken away: \\(190^{\\circ} ÷ 5 = 38^{\\circ}\\) and \\(2\\) × \\(38^{\\circ} = 76^{\\circ}\\)."
      },
      {
        "misconceptionId": "G8-COMPARE:r2-B",
        "description": "Chose \\(114^{\\circ}\\)",
        "rootCause": "Values Not Actually Compared — Gave the larger of the two ratio angles, \\(3\\) × \\(38^{\\circ} = 114^{\\circ}\\), instead of the smallest.",
        "remediation": "The smallest angle has \\(2\\) parts: \\(2\\) × \\(38^{\\circ} = 76^{\\circ}\\)."
      },
      {
        "misconceptionId": "G8-INCOMPLETE:r2-C",
        "description": "Chose \\(95^{\\circ}\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Shared \\(190^{\\circ}\\) equally between the two angles, \\(190^{\\circ} ÷ 2 = 95^{\\circ}\\), and ignored the ratio \\(2 : 3\\).",
        "remediation": "The ratio has \\(5\\) parts, so one part is \\(38^{\\circ}\\) and the smallest angle is \\(2\\) × \\(38^{\\circ} = 76^{\\circ}\\)."
      }
    ]
  },
  {
    "itemId": "r3",
    "order": 3,
    "cluster": "C3",
    "clusterName": "Diagonals",
    "question": "In the figure, PQRS is a kite with \\(PQ = PS\\) and \\(RQ = RS\\), so PR is its line of symmetry. The diagonals cross at right angles at T, with \\(QS = 8\\) cm and \\(PT = 3\\) cm. Find the length of PQ.<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 283.277 347.073\" width=\"283.277\" height=\"347.073\" role=\"img\" aria-label=\"A quadrilateral PQRS; PQ and SP each marked with one tick; QR and RS each marked with two ticks; dashed diagonals PR and QS; a right-angle square where the diagonals cross.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A quadrilateral PQRS; PQ and SP each marked with one tick; QR and RS each marked with two ticks; dashed diagonals PR and QS; a right-angle square where the diagonals cross.</title>\n<polygon class=\"quad\" data-names=\"PQRS\" points=\"141.638,78.5 78.281,126.018 141.638,268.573 204.996,126.018\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<line class=\"tick\" x1=\"112.456\" y1=\"105.587\" x2=\"107.464\" y2=\"98.931\" stroke=\"#4b3317\" stroke-width=\"2\"/>\n<line class=\"tick\" x1=\"170.821\" y1=\"105.587\" x2=\"175.813\" y2=\"98.931\" stroke=\"#4b3317\" stroke-width=\"2\"/>\n<line class=\"tick\" x1=\"112.705\" y1=\"193.23\" x2=\"105.102\" y2=\"196.609\" stroke=\"#4b3317\" stroke-width=\"2\"/>\n<line class=\"tick\" x1=\"114.817\" y1=\"197.982\" x2=\"107.214\" y2=\"201.361\" stroke=\"#4b3317\" stroke-width=\"2\"/>\n<line class=\"tick\" x1=\"168.46\" y1=\"197.982\" x2=\"176.063\" y2=\"201.361\" stroke=\"#4b3317\" stroke-width=\"2\"/>\n<line class=\"tick\" x1=\"170.572\" y1=\"193.23\" x2=\"178.175\" y2=\"196.609\" stroke=\"#4b3317\" stroke-width=\"2\"/>\n<line class=\"diagonal\" x1=\"141.638\" y1=\"78.5\" x2=\"141.638\" y2=\"268.573\" stroke=\"#bb7125\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<line class=\"diagonal\" x1=\"78.281\" y1=\"126.018\" x2=\"204.996\" y2=\"126.018\" stroke=\"#bb7125\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<path class=\"right-angle\" d=\"M 141.638 114.058 L 129.678 114.058 L 129.678 126.018\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2\"/>\n<text class=\"vertex\" x=\"141.638\" y=\"65.5\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">P</text>\n<text class=\"vertex\" x=\"65.7\" y=\"122.745\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">Q</text>\n<text class=\"vertex\" x=\"141.638\" y=\"281.573\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">R</text>\n<text class=\"vertex\" x=\"217.577\" y=\"122.745\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">S</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(5\\) cm",
        "correct": true,
        "feedback": "Correct. PR is the line of symmetry, so T is the midpoint of QS and \\(QT = 8 ÷ 2 = 4\\) cm. Triangle PTQ has a right angle at T with legs \\(3\\) cm and \\(4\\) cm, so PQ² = \\(3^{2} + 4^{2} = 25\\) and \\(PQ = 5\\) cm."
      },
      {
        "text": "\\(11\\) cm",
        "correct": false,
        "feedback": "Chose \\(11\\) cm. Added PT and the whole diagonal QS, \\(3 + 8 = 11\\), as the side. The side is the hypotenuse of the right triangle with legs \\(PT = 3\\) cm and \\(QT = 8 ÷ 2 = 4\\) cm, so \\(PQ = 5\\) cm.",
        "misconceptionId": "G8-CONSTRUCT:r3-B"
      },
      {
        "text": "\\(7\\) cm",
        "correct": false,
        "feedback": "Chose \\(7\\) cm. Halved QS correctly to \\(4\\) cm but then added the legs, \\(3 + 4 = 7\\), as the side. The side is the hypotenuse, so PQ² = \\(3^{2} + 4^{2} = 25\\) and \\(PQ = 5\\) cm.",
        "misconceptionId": "G8-TRIHALF:r3-C"
      },
      {
        "text": "\\(4\\) cm",
        "correct": false,
        "feedback": "Chose \\(4\\) cm. Took the half-diagonal \\(QT = 4\\) cm as the side PQ. PQ is the hypotenuse of triangle PTQ, so it is longer than either leg, and \\(PQ = 5\\) cm.",
        "misconceptionId": "G8-TRIHALF:r3-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for halving a diagonal and finding a side from half-diagonals.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-CONSTRUCT:r3-B",
        "description": "Chose \\(11\\) cm",
        "rootCause": "Construction Step Misused (Compass Arcs on an Angle) — Added PT and the whole diagonal QS, \\(3 + 8 = 11\\), as the side.",
        "remediation": "The side is the hypotenuse of the right triangle with legs \\(PT = 3\\) cm and \\(QT = 8 ÷ 2 = 4\\) cm, so \\(PQ = 5\\) cm."
      },
      {
        "misconceptionId": "G8-TRIHALF:r3-C",
        "description": "Chose \\(7\\) cm",
        "rootCause": "Triangle Area Not Halved, or Halved Twice — Halved QS correctly to \\(4\\) cm but then added the legs, \\(3 + 4 = 7\\), as the side.",
        "remediation": "The side is the hypotenuse, so PQ² = \\(3^{2} + 4^{2} = 25\\) and \\(PQ = 5\\) cm."
      },
      {
        "misconceptionId": "G8-TRIHALF:r3-D",
        "description": "Chose \\(4\\) cm",
        "rootCause": "Triangle Area Not Halved, or Halved Twice — Took the half-diagonal \\(QT = 4\\) cm as the side PQ.",
        "remediation": "PQ is the hypotenuse of triangle PTQ, so it is longer than either leg, and \\(PQ = 5\\) cm."
      }
    ]
  },
  {
    "itemId": "r4",
    "order": 4,
    "cluster": "C3",
    "clusterName": "Diagonals",
    "question": "In the figure, PQRS is a rectangle with \\(PQ = 12\\) cm. Its diagonals meet at T and the diagonal \\(QS = 28\\) cm. Find the length of TR.<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 223.782 315.992\" width=\"223.782\" height=\"315.992\" role=\"img\" aria-label=\"A quadrilateral PQRS; sides labelled: PQ is 12 cm; dashed diagonals PR and QS.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A quadrilateral PQRS; sides labelled: PQ is 12 cm; dashed diagonals PR and QS.</title>\n<polygon class=\"quad\" data-names=\"PQRS\" points=\"74.892,230.692 148.89,230.692 148.89,74.692 74.892,74.692\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<line class=\"diagonal\" x1=\"74.892\" y1=\"230.692\" x2=\"148.89\" y2=\"74.692\" stroke=\"#bb7125\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<line class=\"diagonal\" x1=\"148.89\" y1=\"230.692\" x2=\"74.892\" y2=\"74.692\" stroke=\"#bb7125\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<text class=\"side-label\" x=\"111.891\" y=\"250.492\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">12 cm</text>\n<text class=\"vertex\" x=\"65.7\" y=\"239.885\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">P</text>\n<text class=\"vertex\" x=\"158.082\" y=\"239.885\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">Q</text>\n<text class=\"vertex\" x=\"158.082\" y=\"65.5\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">R</text>\n<text class=\"vertex\" x=\"65.7\" y=\"65.5\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">S</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(28\\) cm",
        "correct": false,
        "feedback": "Chose \\(28\\) cm. Gave the whole diagonal as TR, forgetting that T is the meeting point and TR is only a part of the diagonal PR. The diagonals bisect each other and \\(PR = QS = 28\\) cm, so \\(TR = 28 ÷ 2 = 14\\) cm.",
        "misconceptionId": "G8-INCOMPLETE:r4-A"
      },
      {
        "text": "\\(14\\) cm",
        "correct": true,
        "feedback": "Correct. The diagonals of a rectangle are equal, so \\(PR = QS = 28\\) cm, and they bisect each other, so \\(TR = 28 ÷ 2 = 14\\) cm. The side \\(PQ = 12\\) cm is not needed."
      },
      {
        "text": "\\(7\\) cm",
        "correct": false,
        "feedback": "Chose \\(7\\) cm. Halved QS to \\(14\\) cm and then halved again, \\(14 ÷ 2 = 7\\) cm. Only one halving is needed, because \\(PR = QS\\) and TR is half of PR, so \\(TR = 28 ÷ 2 = 14\\) cm.",
        "misconceptionId": "G8-TRIHALF:r4-C"
      },
      {
        "text": "\\(16\\) cm",
        "correct": false,
        "feedback": "Chose \\(16\\) cm. Took the side away from the diagonal, \\(28 − 12 = 16\\) cm, as TR. The side PQ is not part of the diagonal, so \\(TR = 28 ÷ 2 = 14\\) cm.",
        "misconceptionId": "G8-OTHER:r4-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding a length from the equal, bisecting diagonals of a rectangle.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-INCOMPLETE:r4-A",
        "description": "Chose \\(28\\) cm",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Gave the whole diagonal as TR, forgetting that T is the meeting point and TR is only a part of the diagonal PR.",
        "remediation": "The diagonals bisect each other and \\(PR = QS = 28\\) cm, so \\(TR = 28 ÷ 2 = 14\\) cm."
      },
      {
        "misconceptionId": "G8-TRIHALF:r4-C",
        "description": "Chose \\(7\\) cm",
        "rootCause": "Triangle Area Not Halved, or Halved Twice — Halved QS to \\(14\\) cm and then halved again, \\(14 ÷ 2 = 7\\) cm.",
        "remediation": "Only one halving is needed, because \\(PR = QS\\) and TR is half of PR, so \\(TR = 28 ÷ 2 = 14\\) cm."
      },
      {
        "misconceptionId": "G8-OTHER:r4-D",
        "description": "Chose \\(16\\) cm",
        "rootCause": "Not Yet Grouped (Grade 8) — Took the side away from the diagonal, \\(28 − 12 = 16\\) cm, as TR.",
        "remediation": "The side PQ is not part of the diagonal, so \\(TR = 28 ÷ 2 = 14\\) cm."
      }
    ]
  },
  {
    "itemId": "r5",
    "order": 5,
    "cluster": "C4",
    "clusterName": "How many measurements fix a quadrilateral",
    "question": "A gate maker joins bars of \\(12\\) cm, \\(7\\) cm, \\(9\\) cm and \\(10\\) cm in order as ABCD and fixes a \\(17\\) cm brace from A to C. Can such a gate be made?",
    "options": [
      {
        "text": "No, because the longest side, \\(12\\) cm, is not less than the other three sides together",
        "correct": false,
        "feedback": "Chose No, because the longest side, \\(12\\) cm, is not less than the other three sides together. Compared the longest side with the others the wrong way round: \\(7 + 9 + 10 = 26\\) is more than \\(12\\), so the four sides do close. The brace triangles ABC and ACD are the ones to test, and both exist.",
        "misconceptionId": "G8-FACECOUNT:r5-A"
      },
      {
        "text": "No, because the brace is longer than two sides added, \\(7\\) cm + \\(9\\) cm = \\(16\\) cm",
        "correct": false,
        "feedback": "Chose No, because the brace is longer than two sides added, \\(7\\) cm + \\(9\\) cm = \\(16\\) cm. Added BC and CD, which are not two sides of one triangle with AC. The triangles are ABC and ACD, and each has its own two sides.",
        "misconceptionId": "G8-ANGLESUM:r5-B"
      },
      {
        "text": "No, because triangle ACD cannot be built, as \\(9\\) cm + \\(10\\) cm is less than \\(17\\) cm",
        "correct": false,
        "feedback": "Chose No, because triangle ACD cannot be built, as \\(9\\) cm + \\(10\\) cm is less than \\(17\\) cm. Read the test backwards: \\(9 + 10 = 19\\) is more than \\(17\\), so triangle ACD can be built.",
        "misconceptionId": "G8-ANGLESUM:r5-C"
      },
      {
        "text": "Yes, because triangles ABC and ACD can both be built on the brace",
        "correct": true,
        "feedback": "Correct. The brace AC makes triangle ABC with sides \\(12\\), \\(7\\) and \\(17\\), and \\(12 + 7 = 19\\) is more than \\(17\\). It also makes triangle ACD with sides \\(9\\), \\(10\\) and \\(17\\), and \\(9 + 10 = 19\\) is more than \\(17\\). Both triangles can be built, so the data form a quadrilateral."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for testing the triangles that the diagonals of a quadrilateral make.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-FACECOUNT:r5-A",
        "description": "Chose No, because the longest side, \\(12\\) cm, is not less than the other three sides together",
        "rootCause": "Faces of a Cuboid Miscounted (Surface Area) — Compared the longest side with the others the wrong way round: \\(7 + 9 + 10 = 26\\) is more than \\(12\\), so the four sides do close.",
        "remediation": "The brace triangles ABC and ACD are the ones to test, and both exist."
      },
      {
        "misconceptionId": "G8-ANGLESUM:r5-B",
        "description": "Chose No, because the brace is longer than two sides added, \\(7\\) cm + \\(9\\) cm = \\(16\\) cm",
        "rootCause": "Angle Total Used Wrongly (Line, Point, Triangle, Quadrilateral) — Added BC and CD, which are not two sides of one triangle with AC.",
        "remediation": "The triangles are ABC and ACD, and each has its own two sides."
      },
      {
        "misconceptionId": "G8-ANGLESUM:r5-C",
        "description": "Chose No, because triangle ACD cannot be built, as \\(9\\) cm + \\(10\\) cm is less than \\(17\\) cm",
        "rootCause": "Angle Total Used Wrongly (Line, Point, Triangle, Quadrilateral) — Read the test backwards: \\(9 + 10 = 19\\) is more than \\(17\\), so triangle ACD can be built.",
        "remediation": "Angles on a straight line add to 180°, round a point to 360°, in a triangle to 180° and in a quadrilateral to 360°. Take every given angle off the right total."
      }
    ]
  },
  {
    "itemId": "r6",
    "order": 6,
    "cluster": "C5",
    "clusterName": "Constructions, described",
    "question": "A learner wants quadrilateral ABCD with \\(\\angle DAB = 120^{\\circ}\\), \\(\\angle ABC = 90^{\\circ}\\) and \\(\\angle BCD = 100^{\\circ}\\), and works as below to find ∠CDA. Which line contains the first mistake? Line \\(1\\): A perpendicular at B gives \\(\\angle ABC = 90^{\\circ}\\). Line \\(2\\): Two \\(60^{\\circ}\\) angles built side by side at A make a \\(120^{\\circ}\\) angle. Line \\(3\\): So \\(\\angle DAB = 60^{\\circ}\\). Line \\(4\\): \\(\\angle CDA = 360^{\\circ} − 60^{\\circ} − 90^{\\circ} − 100^{\\circ} = 110^{\\circ}\\).",
    "options": [
      {
        "text": "Line \\(2\\) (Two \\(60^{\\circ}\\) angles built side by side at A make a \\(120^{\\circ}\\) angle)",
        "correct": false,
        "feedback": "Chose Line \\(2\\) (Two \\(60^{\\circ}\\) angles built side by side at A make a \\(120^{\\circ}\\) angle). Doubted that a compass can build \\(120^{\\circ}\\), but \\(60^{\\circ} + 60^{\\circ} = 120^{\\circ}\\) with two equilateral arcs side by side, so Line \\(2\\) is correct.",
        "misconceptionId": "G8-CONSTRUCT:r6-A"
      },
      {
        "text": "Line \\(3\\) (So \\(\\angle DAB = 60^{\\circ}\\))",
        "correct": true,
        "feedback": "Correct. Line \\(2\\) says the angle at A is \\(120^{\\circ}\\), so Line \\(3\\) takes only one of the two \\(60^{\\circ}\\) angles. \\(\\angle DAB = 60^{\\circ} + 60^{\\circ} = 120^{\\circ}\\), and then \\(\\angle CDA = 360^{\\circ} − 120^{\\circ} − 90^{\\circ} − 100^{\\circ} = 50^{\\circ}\\)."
      },
      {
        "text": "Line \\(1\\) (A perpendicular at B gives \\(\\angle ABC = 90^{\\circ}\\))",
        "correct": false,
        "feedback": "Chose Line \\(1\\) (A perpendicular at B gives \\(\\angle ABC = 90^{\\circ}\\)). Doubted the perpendicular, but a perpendicular makes a right angle, so Line \\(1\\) is correct.",
        "misconceptionId": "G8-RIGHTASSUME:r6-C"
      },
      {
        "text": "Line \\(4\\) (\\(\\angle CDA = 360^{\\circ} − 60^{\\circ} − 90^{\\circ} − 100^{\\circ} = 110^{\\circ}\\))",
        "correct": false,
        "feedback": "Chose Line \\(4\\) (\\(\\angle CDA = 360^{\\circ} − 60^{\\circ} − 90^{\\circ} − 100^{\\circ} = 110^{\\circ}\\)). Blamed the last line because the answer looks large, but \\(360^{\\circ} − 60^{\\circ} − 90^{\\circ} − 100^{\\circ} = 110^{\\circ}\\), so Line \\(4\\) is a true sum for the angle in Line \\(3\\). The fault is earlier.",
        "misconceptionId": "G8-OTHER:r6-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the first wrong step of a described construction.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-CONSTRUCT:r6-A",
        "description": "Chose Line \\(2\\) (Two \\(60^{\\circ}\\) angles built side by side at A make a \\(120^{\\circ}\\) angle)",
        "rootCause": "Construction Step Misused (Compass Arcs on an Angle) — Doubted that a compass can build \\(120^{\\circ}\\), but \\(60^{\\circ} + 60^{\\circ} = 120^{\\circ}\\) with two equilateral arcs side by side, so Line \\(2\\) is correct.",
        "remediation": "The compass point stays on the centre and the setting is the distance to the pencil. Equal arcs from both ends of a segment give 60°; wider equal arcs from two marks give a perpendicular or a bisector."
      },
      {
        "misconceptionId": "G8-RIGHTASSUME:r6-C",
        "description": "Chose Line \\(1\\) (A perpendicular at B gives \\(\\angle ABC = 90^{\\circ}\\))",
        "rootCause": "Right Angle Taken Where None Is Given (Angle Total) — Doubted the perpendicular, but a perpendicular makes a right angle, so Line \\(1\\) is correct.",
        "remediation": "Use a right angle only when the figure marks it or the words say perpendicular. A straight line is 180°, two right angles, not one."
      },
      {
        "misconceptionId": "G8-OTHER:r6-D",
        "description": "Chose Line \\(4\\) (\\(\\angle CDA = 360^{\\circ} − 60^{\\circ} − 90^{\\circ} − 100^{\\circ} = 110^{\\circ}\\))",
        "rootCause": "Not Yet Grouped (Grade 8) — Blamed the last line because the answer looks large, but \\(360^{\\circ} − 60^{\\circ} − 90^{\\circ} − 100^{\\circ} = 110^{\\circ}\\), so Line \\(4\\) is a true sum for the angle in Line \\(3\\).",
        "remediation": "The fault is earlier."
      }
    ]
  },
  {
    "itemId": "r7",
    "order": 7,
    "cluster": "C6",
    "clusterName": "Congruent, similar and symmetric quadrilaterals",
    "question": "In the figure, WXYZ is a kite. Kite STUV is a similar copy, with S matching W, T matching X, U matching Y and \\(V\\) matching Z. What is ∠TSV?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 258.097 348.652\" width=\"258.097\" height=\"348.652\" role=\"img\" aria-label=\"A quadrilateral WXYZ; angles marked: 112° at X; 38° at Y; WX and ZW each marked with one tick; XY and YZ each marked with two ticks.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A quadrilateral WXYZ; angles marked: 112° at X; 38° at Y; WX and ZW each marked with one tick; XY and YZ each marked with two ticks.</title>\n<polygon class=\"quad\" data-names=\"WXYZ\" points=\"129.049,78.5 78.257,122.652 129.049,270.152 179.84,122.652\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<line class=\"tick\" x1=\"106.382\" y1=\"103.716\" x2=\"100.924\" y2=\"97.437\" stroke=\"#4b3317\" stroke-width=\"2\"/>\n<line class=\"tick\" x1=\"151.715\" y1=\"103.716\" x2=\"157.174\" y2=\"97.437\" stroke=\"#4b3317\" stroke-width=\"2\"/>\n<line class=\"tick\" x1=\"106.74\" y1=\"192.59\" x2=\"98.873\" y2=\"195.298\" stroke=\"#4b3317\" stroke-width=\"2\"/>\n<line class=\"tick\" x1=\"108.433\" y1=\"197.506\" x2=\"100.566\" y2=\"200.215\" stroke=\"#4b3317\" stroke-width=\"2\"/>\n<line class=\"tick\" x1=\"149.664\" y1=\"197.506\" x2=\"157.531\" y2=\"200.215\" stroke=\"#4b3317\" stroke-width=\"2\"/>\n<line class=\"tick\" x1=\"151.358\" y1=\"192.59\" x2=\"159.224\" y2=\"195.298\" stroke=\"#4b3317\" stroke-width=\"2\"/>\n<path class=\"angle-arc\" d=\"M 87.146 148.465 A 27.3 27.3 0 0 0 98.861 104.742\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2\"/>\n<text stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" class=\"angle-label\" x=\"128.718\" y=\"136.173\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">112°</text>\n<path class=\"angle-arc\" d=\"M 137.937 244.34 A 27.3 27.3 0 0 0 120.16 244.34\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2\"/>\n<text stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" class=\"angle-label\" x=\"129.049\" y=\"228.552\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">38°</text>\n<text class=\"vertex\" x=\"129.049\" y=\"65.5\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">W</text>\n<text class=\"vertex\" x=\"65.7\" y=\"119.288\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">X</text>\n<text class=\"vertex\" x=\"129.049\" y=\"283.152\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">Y</text>\n<text class=\"vertex\" x=\"192.397\" y=\"119.288\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">Z</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(98^{\\circ}\\)",
        "correct": true,
        "feedback": "Correct. A kite has equal angles at X and Z, so \\(\\angle XWZ = 360^{\\circ} − 112^{\\circ} − 112^{\\circ} − 38^{\\circ} = 98^{\\circ}\\). S matches W, and similar quadrilaterals have equal matching angles, so \\(\\angle TSV = 98^{\\circ}\\)."
      },
      {
        "text": "\\(210^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(210^{\\circ}\\). Left one of the two equal angles out of the angle sum: \\(360^{\\circ} − 112^{\\circ} − 38^{\\circ} = 210^{\\circ}\\), but X and Z both count, so \\(360^{\\circ} − 112^{\\circ} − 112^{\\circ} − 38^{\\circ} = 98^{\\circ}\\).",
        "misconceptionId": "G8-QUADANGLE:r7-B"
      },
      {
        "text": "\\(112^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(112^{\\circ}\\). Matched the angle with the wrong corner of the original kite: the \\(112^{\\circ}\\) at X belongs to T, not S, and S matches W, so \\(\\angle TSV = \\angle XWZ = 98^{\\circ}\\).",
        "misconceptionId": "G8-POLYNAME:r7-C"
      },
      {
        "text": "\\(161^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(161^{\\circ}\\). Split the remainder into two parts: \\(322^{\\circ} ÷ 2 = 161^{\\circ}\\), but three angles share that remainder and two of them are \\(112^{\\circ}\\), so \\(\\angle XWZ = 360^{\\circ} − 224^{\\circ} − 38^{\\circ} = 98^{\\circ}\\).",
        "misconceptionId": "G8-REMAINDER:r7-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for an angle of a similar kite.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-QUADANGLE:r7-B",
        "description": "Chose \\(210^{\\circ}\\)",
        "rootCause": "Quadrilateral Angle Sum Misused (Equal Angles and 360) — Left one of the two equal angles out of the angle sum: \\(360^{\\circ} − 112^{\\circ} − 38^{\\circ} = 210^{\\circ}\\), but X and Z both count, so \\(360^{\\circ} − 112^{\\circ} − 112^{\\circ} − 38^{\\circ} = 98^{\\circ}\\).",
        "remediation": "The angles of a quadrilateral add to 360°. Use the equal angles a shape has (kite, rhombus, parallelogram), then take the known angles from 360°."
      },
      {
        "misconceptionId": "G8-POLYNAME:r7-C",
        "description": "Chose \\(112^{\\circ}\\)",
        "rootCause": "Polygon Named by the Wrong Number of Sides — Matched the angle with the wrong corner of the original kite: the \\(112^{\\circ}\\) at X belongs to T, not S, and S matches W, so \\(\\angle TSV = \\angle XWZ = 98^{\\circ}\\).",
        "remediation": "Tri 3, quad 4, penta 5, hexa 6, hepta 7, octa 8, nona 9, deca 10. A polygon is closed and every side is straight; regular means equal sides AND equal angles."
      },
      {
        "misconceptionId": "G8-REMAINDER:r7-D",
        "description": "Chose \\(161^{\\circ}\\)",
        "rootCause": "Remainder Dropped or Misplaced (Division) — Split the remainder into two parts: \\(322^{\\circ} ÷ 2 = 161^{\\circ}\\), but three angles share that remainder and two of them are \\(112^{\\circ}\\), so \\(\\angle XWZ = 360^{\\circ} − 224^{\\circ} − 38^{\\circ} = 98^{\\circ}\\).",
        "remediation": "Write the whole-number answer, then the leftover as r; decide from the story whether the leftover needs one more group."
      }
    ]
  },
  {
    "itemId": "r8",
    "order": 8,
    "cluster": "C6",
    "clusterName": "Congruent, similar and symmetric quadrilaterals",
    "question": "A tile ABCD shaped like a rectangle that is not a square is copied as tile PQRS by an enlargement with scale factor \\(2\\). Which ONE of these statements is true?",
    "options": [
      {
        "text": "PQRS has rotational order \\(4\\)",
        "correct": false,
        "feedback": "Chose PQRS has rotational order \\(4\\). Scaled the turn symmetry up with the lengths: order \\(2\\) times the factor \\(2\\) gives \\(4\\), but an enlargement changes only lengths, so the order stays \\(2\\) for PQRS.",
        "misconceptionId": "G8-ORDERROT:r8-A"
      },
      {
        "text": "PQRS has no line of symmetry",
        "correct": false,
        "feedback": "Chose PQRS has no line of symmetry. Assumed the bigger copy loses its mirror lines, but an enlargement keeps every angle and the sides in one ratio, so the \\(2\\) lines through midpoints of opposite sides remain.",
        "misconceptionId": "G8-LINESYM:r8-B"
      },
      {
        "text": "PQRS has the same number of lines of symmetry as ABCD",
        "correct": true,
        "feedback": "Correct. An enlargement multiplies lengths but keeps every angle and the ratio of the sides, so PQRS is a rectangle that is not a square and has \\(2\\) lines of symmetry, as ABCD does."
      },
      {
        "text": "PQRS is a rhombus",
        "correct": false,
        "feedback": "Chose PQRS is a rhombus. Judged that a copy turns into a different kind of figure, but the copy of a rectangle has four right angles and unequal adjacent sides, so it is still a rectangle that is not a square.",
        "misconceptionId": "G8-ROTATE:r8-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the symmetry of an enlarged rhombus.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-ORDERROT:r8-A",
        "description": "Chose PQRS has rotational order \\(4\\)",
        "rootCause": "Order of Rotational Symmetry Miscounted (Fits in a Full Turn) — Scaled the turn symmetry up with the lengths: order \\(2\\) times the factor \\(2\\) gives \\(4\\), but an enlargement changes only lengths, so the order stays \\(2\\) for PQRS.",
        "remediation": "The order counts how many times a shape fits onto itself in one full turn, including the full turn itself: order = 360° ÷ the smallest turn that fits. A shape that fits only after a full turn has order 1."
      },
      {
        "misconceptionId": "G8-LINESYM:r8-B",
        "description": "Chose PQRS has no line of symmetry",
        "rootCause": "Lines of Symmetry Miscounted (Folds That Match) — Assumed the bigger copy loses its mirror lines, but an enlargement keeps every angle and the sides in one ratio, so the \\(2\\) lines through midpoints of opposite sides remain.",
        "remediation": "A line of symmetry is a fold that lays one half exactly on the other. Test every fold through the centre: a regular polygon with n sides has n lines; a rectangle has 2; a parallelogram has none."
      },
      {
        "misconceptionId": "G8-ROTATE:r8-D",
        "description": "Chose PQRS is a rhombus",
        "rootCause": "Rotation Turned the Wrong Way or About the Wrong Centre — Judged that a copy turns into a different kind of figure, but the copy of a rectangle has four right angles and unequal adjacent sides, so it is still a rectangle that is not a square.",
        "remediation": "Clockwise follows a clock's hands. About the origin, a quarter turn clockwise sends (x, y) to (y, −x), anticlockwise to (−y, x), and a half turn to (−x, −y). About a vertex, turn the steps from that vertex."
      }
    ]
  },
  {
    "itemId": "r9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Angles and sides",
    "question": "In the figure, PQRS is a rhombus. ∠PQR is \\(44^{\\circ}\\) larger than ∠SPQ. What is ∠PQR, marked \\(x\\)?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 367.394 297.196\" width=\"367.394\" height=\"297.196\" role=\"img\" aria-label=\"A quadrilateral PQRS; angles marked: x at Q; PQ and QR and RS and SP each marked with one tick. The figure is not drawn to scale.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A quadrilateral PQRS; angles marked: x at Q; PQ and QR and RS and SP each marked with one tick. The figure is not drawn to scale.</title>\n<polygon class=\"quad\" data-names=\"PQRS\" points=\"76.477,220.918 232.477,220.918 290.916,76.277 134.916,76.277\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<line class=\"tick\" x1=\"154.477\" y1=\"216.758\" x2=\"154.477\" y2=\"225.078\" stroke=\"#4b3317\" stroke-width=\"2\"/>\n<line class=\"tick\" x1=\"257.84\" y1=\"147.039\" x2=\"265.554\" y2=\"150.156\" stroke=\"#4b3317\" stroke-width=\"2\"/>\n<line class=\"tick\" x1=\"212.916\" y1=\"80.437\" x2=\"212.916\" y2=\"72.117\" stroke=\"#4b3317\" stroke-width=\"2\"/>\n<line class=\"tick\" x1=\"109.554\" y1=\"150.156\" x2=\"101.84\" y2=\"147.039\" stroke=\"#4b3317\" stroke-width=\"2\"/>\n<path class=\"angle-arc\" d=\"M 242.704 195.606 A 27.3 27.3 0 0 0 205.177 220.918\" fill=\"none\" stroke=\"#051230\" stroke-width=\"2.4\" stroke-dasharray=\"7 4\"/>\n<text stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" class=\"angle-label\" x=\"208.965\" y=\"186.06\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">x</text>\n<text class=\"vertex\" x=\"65.7\" y=\"228.188\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">P</text>\n<text class=\"vertex\" x=\"239.747\" y=\"231.696\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">Q</text>\n<text class=\"vertex\" x=\"301.694\" y=\"69.008\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">R</text>\n<text class=\"vertex\" x=\"127.647\" y=\"65.5\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">S</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(68^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(68^{\\circ}\\). Found the smaller angle, ∠SPQ = \\((180^{\\circ} − 44^{\\circ}) ÷ 2 = 68^{\\circ}\\), instead of ∠PQR. ∠PQR is \\(44^{\\circ}\\) larger, so \\(\\angle PQR = 68^{\\circ} + 44^{\\circ} = 112^{\\circ}\\).",
        "misconceptionId": "G8-COMPARE:r9-A"
      },
      {
        "text": "\\(112^{\\circ}\\)",
        "correct": true,
        "feedback": "Correct. ∠SPQ and ∠PQR are adjacent, so they add to \\(180^{\\circ}\\). Taking the \\(44^{\\circ}\\) away leaves \\(180^{\\circ} − 44^{\\circ} = 136^{\\circ}\\), shared equally gives \\(\\angle SPQ = 68^{\\circ}\\), and \\(\\angle PQR = 68^{\\circ} + 44^{\\circ} = 112^{\\circ}\\)."
      },
      {
        "text": "\\(92^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(92^{\\circ}\\). Subtracted the difference twice from \\(180^{\\circ}\\), \\(180^{\\circ} − 44^{\\circ} − 44^{\\circ} = 92^{\\circ}\\). The two angles add to \\(180^{\\circ}\\) and differ by \\(44^{\\circ}\\), so ∠PQR = \\((180^{\\circ} + 44^{\\circ}) ÷ 2 = 112^{\\circ}\\).",
        "misconceptionId": "G8-DOUBLE:r9-C"
      },
      {
        "text": "\\(136^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(136^{\\circ}\\). Subtracted the difference from \\(180^{\\circ}\\) and did not halve, \\(180^{\\circ} − 44^{\\circ} = 136^{\\circ}\\). That \\(136^{\\circ}\\) is two equal angles of \\(68^{\\circ}\\), and \\(\\angle PQR = 68^{\\circ} + 44^{\\circ} = 112^{\\circ}\\).",
        "misconceptionId": "G8-TRIHALF:r9-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the angles of a parallelogram.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-COMPARE:r9-A",
        "description": "Chose \\(68^{\\circ}\\)",
        "rootCause": "Values Not Actually Compared — Found the smaller angle, ∠SPQ = \\((180^{\\circ} − 44^{\\circ}) ÷ 2 = 68^{\\circ}\\), instead of ∠PQR. ∠PQR is \\(44^{\\circ}\\) larger, so \\(\\angle PQR = 68^{\\circ} + 44^{\\circ} = 112^{\\circ}\\).",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
      },
      {
        "misconceptionId": "G8-DOUBLE:r9-C",
        "description": "Chose \\(92^{\\circ}\\)",
        "rootCause": "Number Counted Twice or Left Out — Subtracted the difference twice from \\(180^{\\circ}\\), \\(180^{\\circ} − 44^{\\circ} − 44^{\\circ} = 92^{\\circ}\\).",
        "remediation": "The two angles add to \\(180^{\\circ}\\) and differ by \\(44^{\\circ}\\), so ∠PQR = \\((180^{\\circ} + 44^{\\circ}) ÷ 2 = 112^{\\circ}\\)."
      },
      {
        "misconceptionId": "G8-TRIHALF:r9-D",
        "description": "Chose \\(136^{\\circ}\\)",
        "rootCause": "Triangle Area Not Halved, or Halved Twice — Subtracted the difference from \\(180^{\\circ}\\) and did not halve, \\(180^{\\circ} − 44^{\\circ} = 136^{\\circ}\\).",
        "remediation": "That \\(136^{\\circ}\\) is two equal angles of \\(68^{\\circ}\\), and \\(\\angle PQR = 68^{\\circ} + 44^{\\circ} = 112^{\\circ}\\)."
      }
    ]
  },
  {
    "itemId": "r10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Constructions, described",
    "question": "A craftsman marks a point K on a straight edge KL and follows the steps below. What size is ∠MKN? Step 1: With arcs build KM perpendicular to KL, above the edge. Step 2: With arcs build \\(\\angle LKN = 60^{\\circ}\\) below the edge.",
    "options": [
      {
        "text": "\\(\\angle MKN = 30^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(\\angle MKN = 30^{\\circ}\\). Subtracted the two angles, \\(90^{\\circ} − 60^{\\circ} = 30^{\\circ}\\), as if both rays were on the same side of the edge, but KM is above it and KN is below it, so the angles add.",
        "misconceptionId": "G8-AREAPERIM:r10-A"
      },
      {
        "text": "\\(\\angle MKN = 90^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(\\angle MKN = 90^{\\circ}\\). Took the right angle built in Step 1 as the answer, but that is ∠MKL, and ∠MKN also takes in the \\(60^{\\circ}\\) below the edge.",
        "misconceptionId": "G8-STEP:r10-B"
      },
      {
        "text": "\\(\\angle MKN = 150^{\\circ}\\)",
        "correct": true,
        "feedback": "Correct. KM is at \\(90^{\\circ}\\) above the edge and KN is at \\(60^{\\circ}\\) below it, on opposite sides of KL, so \\(\\angle MKN = 90^{\\circ} + 60^{\\circ} = 150^{\\circ}\\)."
      },
      {
        "text": "\\(\\angle MKN = 120^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(\\angle MKN = 120^{\\circ}\\). Took the supplement of the \\(60^{\\circ}\\) angle, \\(180^{\\circ} − 60^{\\circ} = 120^{\\circ}\\), as if KN continued the edge, but KN is a ray at \\(60^{\\circ}\\) from KL and ∠MKN is the sum \\(90^{\\circ} + 60^{\\circ}\\).",
        "misconceptionId": "G8-AREAPERIM:r10-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for combining two compass-built angles at one point.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-AREAPERIM:r10-A",
        "description": "Chose \\(\\angle MKN = 30^{\\circ}\\)",
        "rootCause": "Area and Perimeter Confused — Subtracted the two angles, \\(90^{\\circ} − 60^{\\circ} = 30^{\\circ}\\), as if both rays were on the same side of the edge, but KM is above it and KN is below it, so the angles add.",
        "remediation": "Perimeter is the distance round the edge, in cm or m. Area is the space inside, counted in squares, cm² or m²."
      },
      {
        "misconceptionId": "G8-STEP:r10-B",
        "description": "Chose \\(\\angle MKN = 90^{\\circ}\\)",
        "rootCause": "Error Location Misidentified — Took the right angle built in Step 1 as the answer, but that is ∠MKL, and ∠MKN also takes in the \\(60^{\\circ}\\) below the edge.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G8-AREAPERIM:r10-D",
        "description": "Chose \\(\\angle MKN = 120^{\\circ}\\)",
        "rootCause": "Area and Perimeter Confused — Took the supplement of the \\(60^{\\circ}\\) angle, \\(180^{\\circ} − 60^{\\circ} = 120^{\\circ}\\), as if KN continued the edge, but KN is a ray at \\(60^{\\circ}\\) from KL and ∠MKN is the sum \\(90^{\\circ} + 60^{\\circ}\\).",
        "remediation": "Perimeter is the distance round the edge, in cm or m. Area is the space inside, counted in squares, cm² or m²."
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
  title: "Quadrilaterals — Speed & Strategy",
  subtitle: "Grade 8 · Level 4 · Speed & Strategy · Olympiad Simulation",
  description: "A 30-minute timed diagnostic mixing Speed, Core, Hard and Trap items across every quadrilaterals cluster.",
  clusterNames: CLUSTER_NAMES,
  gateReviewHTML: "<p><strong>Warm-up done.</strong> The first 16 diagnostic questions are timed: you have 30 minutes for them. Some are quick; others take two or three steps, so plan your time. Some look routine but hide a common pitfall: read each question carefully before you answer. Some questions involve deciding which statement about quadrilaterals is always, or not always, true. The last 4 diagnostic questions are challenge questions (some involve finding the first mistake in a worked solution) and are not timed. The re-check questions after the diagnostic are not timed either. If a question is eating your time, make your best choice and move on. The timed block is a stretch: finishing every question in the time is not expected. A quadrilateral has four sides. Its corners are named in order, so ABCD has sides AB, BC, CD and DA and diagonals AC and BD. ∠ABC is the angle at B. AB ∥ CD means AB is parallel to CD. A trapezium here is a quadrilateral with at least one pair of parallel sides. You do not need a calculator, and you may not use one. Unless a question says otherwise, a quadrilateral ABCD has its corners in order round it and its diagonals inside it, and a shape counts as a special case of every family that contains it (a square is a rectangle and a rhombus, and a rhombus is a parallelogram and a kite). Some questions show a figure: read it carefully. A figure is drawn exactly unless the question says it is not drawn to scale. Some questions show a figure: read it carefully; it is drawn exactly unless the question says it is not to scale.</p><p>You will meet all six topics, mixed together. The clock starts when you continue, and it stops after question 16.</p>",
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
