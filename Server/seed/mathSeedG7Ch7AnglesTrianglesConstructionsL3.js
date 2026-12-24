// Angles, Triangles and Constructions — Grade 7, Level 3 (Synthesis).
// Warm-up, diagnostic and spaced recheck items, converted from
// ch07-angles-triangles-constructions-level-3.json (v4 text bank) by seed/tools/convertG7Json.js.
// Run with: node seed/mathSeedG7Ch7AnglesTrianglesConstructionsL3.js
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const MathChapter = require('../model/MathChapter');
const MathQuestion = require('../model/MathQuestion');

const GRADE = "grade-7";
const GRADE_LABEL = "Grade 7";
const CHAPTER_SLUG = "ch-7-angles-triangles-constructions";
const CHAPTER_NAME = "Angles, Triangles and Constructions";
const LEVEL = 3;

const CLUSTER_NAMES = {
  "C1": "Angle pairs and angles on a line",
  "C2": "Parallel lines and a transversal",
  "C3": "Angles in a triangle",
  "C4": "Sides, altitudes and medians",
  "C5": "Congruent triangles",
  "C6": "Constructions"
};

const warmupItems = [
  {
    "itemId": "w1",
    "order": 1,
    "cluster": "C1",
    "clusterName": "Angle pairs and angles on a line",
    "question": "On straight line PT, ∠PQR is \\(80^{\\circ}\\) and ∠RQS is \\(75^{\\circ}\\). Find ∠SQT.",
    "options": [
      {
        "text": "\\(100^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(100^{\\circ}\\). Took only the \\(80^{\\circ}\\) angle from the straight angle \\((180 − 80 = 100)\\) and left out ∠RQS; both known angles must go, \\(100 − 75 = 25\\).",
        "misconceptionId": "G7-ANGLETYPE:w1-A"
      },
      {
        "text": "\\(155^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(155^{\\circ}\\). Added the two known angles \\((80 + 75 = 155)\\) and stopped; ∠SQT is what remains of the straight angle, \\(180 − 155 = 25\\).",
        "misconceptionId": "G7-ANGLETYPE:w1-B"
      },
      {
        "text": "\\(25^{\\circ}\\)",
        "correct": true,
        "feedback": "Correct. The three angles make \\(180^{\\circ}\\): \\(80 + 75 = 155\\), and \\(180 − 155 = 25^{\\circ}\\)."
      },
      {
        "text": "\\(30^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(30^{\\circ}\\). Took away the \\(80^{\\circ}\\) and then only the \\(70\\) of \\(75\\) (\\(180 − 80 = 100\\) and \\(100 − 70 = 30\\)), leaving the \\(5\\) behind; the full \\(75\\) must go, \\(100 − 75 = 25\\).",
        "misconceptionId": "G7-INCOMPLETE:w1-D"
      }
    ],
    "retryHint": "Add the two known angles first, then see how much of the straight line is left.",
    "backward": "No Stage 7 source covers angles that fill a straight line; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-ANGLETYPE:w1-A",
        "description": "Chose \\(100^{\\circ}\\)",
        "rootCause": "Angle Type Misjudged (Acute, Obtuse, Reflex) — Took only the \\(80^{\\circ}\\) angle from the straight angle \\((180 − 80 = 100)\\) and left out ∠RQS; both known angles must go, \\(100 − 75 = 25\\).",
        "remediation": "Acute is under 90°, right is 90°, obtuse is between 90° and 180°, straight is 180°, reflex is between 180° and 360°, complete is 360°."
      },
      {
        "misconceptionId": "G7-ANGLETYPE:w1-B",
        "description": "Chose \\(155^{\\circ}\\)",
        "rootCause": "Angle Type Misjudged (Acute, Obtuse, Reflex) — Added the two known angles \\((80 + 75 = 155)\\) and stopped; ∠SQT is what remains of the straight angle, \\(180 − 155 = 25\\).",
        "remediation": "Acute is under 90°, right is 90°, obtuse is between 90° and 180°, straight is 180°, reflex is between 180° and 360°, complete is 360°."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:w1-D",
        "description": "Chose \\(30^{\\circ}\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Took away the \\(80^{\\circ}\\) and then only the \\(70\\) of \\(75\\) (\\(180 − 80 = 100\\) and \\(100 − 70 = 30\\)), leaving the \\(5\\) behind; the full \\(75\\) must go, \\(100 − 75 = 25\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "w2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Sides, altitudes and medians",
    "question": "Two sides are \\(6\\) cm and \\(11\\) cm. Which length can the third side be?",
    "options": [
      {
        "text": "\\(5\\) cm",
        "correct": false,
        "feedback": "Chose \\(5\\) cm. Subtracted the sides \\((11 − 6 = 5)\\) and picked that lower limit itself; with \\(5\\) cm the sides total \\(6 + 5 = 11\\), which only lies flat, so the third side must be longer than \\(5\\) cm.",
        "misconceptionId": "G7-TRIINEQ:w2-A"
      },
      {
        "text": "\\(17\\) cm",
        "correct": false,
        "feedback": "Chose \\(17\\) cm. Added the sides \\((6 + 11 = 17)\\) and picked that upper limit itself; with \\(17\\) cm the sides lie flat, so the third side must be shorter than \\(17\\) cm.",
        "misconceptionId": "G7-TRIINEQ:w2-B"
      },
      {
        "text": "\\(66\\) cm",
        "correct": false,
        "feedback": "Chose \\(66\\) cm. Multiplied the two sides \\((6 × 11 = 66)\\) instead of adding them; the third side must be shorter than \\(6 + 11 = 17\\).",
        "misconceptionId": "G7-OPSWAP:w2-C"
      },
      {
        "text": "\\(8\\) cm",
        "correct": true,
        "feedback": "Correct. The third side lies between \\(11 − 6 = 5\\) and \\(6 + 11 = 17\\), and \\(8\\) is between them; \\(6 + 8 = 14\\) is greater than \\(11\\)."
      }
    ],
    "retryHint": "Find the sum and the difference of the two given sides; the third side lies strictly between them.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-TRIINEQ:w2-A",
        "description": "Chose \\(5\\) cm",
        "rootCause": "Triangle Side Rule Misapplied (Two Shorter Sides Must Total More) — Subtracted the sides \\((11 − 6 = 5)\\) and picked that lower limit itself; with \\(5\\) cm the sides total \\(6 + 5 = 11\\), which only lies flat, so the third side must be longer than \\(5\\) cm.",
        "remediation": "Three lengths make a triangle only if the two shorter ones add to more than the longest. The third side lies between the difference and the sum of the other two."
      },
      {
        "misconceptionId": "G7-TRIINEQ:w2-B",
        "description": "Chose \\(17\\) cm",
        "rootCause": "Triangle Side Rule Misapplied (Two Shorter Sides Must Total More) — Added the sides \\((6 + 11 = 17)\\) and picked that upper limit itself; with \\(17\\) cm the sides lie flat, so the third side must be shorter than \\(17\\) cm.",
        "remediation": "Three lengths make a triangle only if the two shorter ones add to more than the longest. The third side lies between the difference and the sum of the other two."
      },
      {
        "misconceptionId": "G7-OPSWAP:w2-C",
        "description": "Chose \\(66\\) cm",
        "rootCause": "Wrong Operation Substituted — Multiplied the two sides \\((6 × 11 = 66)\\) instead of adding them; the third side must be shorter than \\(6 + 11 = 17\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "w3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Parallel lines and a transversal",
    "question": "A transversal cuts AB ∥ CD. Co-interior angles: one is \\(70^{\\circ}\\). Find the other.",
    "options": [
      {
        "text": "\\(110^{\\circ}\\)",
        "correct": true,
        "feedback": "Correct. Co-interior angles on parallel lines add to \\(180^{\\circ}\\), so the other is \\(180 − 70 = 110^{\\circ}\\)."
      },
      {
        "text": "\\(20^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(20^{\\circ}\\). Subtracted from a right angle, \\(90 − 70 = 20^{\\circ}\\), using the complement. Co-interior angles add to \\(180^{\\circ}\\), so the other is \\(180 − 70 = 110^{\\circ}\\).",
        "misconceptionId": "G7-RIGHTASSUME:w3-B"
      },
      {
        "text": "\\(70^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(70^{\\circ}\\). Took co-interior angles as equal, so repeated the given angle. Co-interior angles add to \\(180^{\\circ}\\), so the other is \\(180 − 70 = 110^{\\circ}\\).",
        "misconceptionId": "G7-PARALLELPAIR:w3-C"
      },
      {
        "text": "\\(90^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(90^{\\circ}\\). Split \\(180^{\\circ}\\) into two equal halves, \\(180 ÷ 2 = 90^{\\circ}\\), and ignored the given \\(70^{\\circ}\\). Co-interior angles add to \\(180^{\\circ}\\) but need not be equal; the other is \\(180 − 70 = 110^{\\circ}\\).",
        "misconceptionId": "G7-BISECT:w3-D"
      }
    ],
    "retryHint": "Say which side of the transversal each angle is on and whether it is between the lines, then decide how the pair compares.",
    "backward": "Angles on parallel lines, transversals and intersecting lines, from Stage 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-RIGHTASSUME:w3-B",
        "description": "Chose \\(20^{\\circ}\\)",
        "rootCause": "Right Angle Taken Where None Is Given (Angle Total) — Subtracted from a right angle, \\(90 − 70 = 20^{\\circ}\\), using the complement.",
        "remediation": "Co-interior angles add to \\(180^{\\circ}\\), so the other is \\(180 − 70 = 110^{\\circ}\\)."
      },
      {
        "misconceptionId": "G7-PARALLELPAIR:w3-C",
        "description": "Chose \\(70^{\\circ}\\)",
        "rootCause": "Angle Pair Misnamed on Parallel Lines (Equal or Adding to 180) — Took co-interior angles as equal, so repeated the given angle.",
        "remediation": "Co-interior angles add to \\(180^{\\circ}\\), so the other is \\(180 − 70 = 110^{\\circ}\\)."
      },
      {
        "misconceptionId": "G7-BISECT:w3-D",
        "description": "Chose \\(90^{\\circ}\\)",
        "rootCause": "Bisected Angle Halved or Doubled Wrongly (Angle Bisector) — Split \\(180^{\\circ}\\) into two equal halves, \\(180 ÷ 2 = 90^{\\circ}\\), and ignored the given \\(70^{\\circ}\\).",
        "remediation": "Co-interior angles add to \\(180^{\\circ}\\) but need not be equal; the other is \\(180 − 70 = 110^{\\circ}\\)."
      }
    ]
  },
  {
    "itemId": "w4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Congruent triangles",
    "question": "triangle KLM ≅ triangle STU. KL equals ST, LM equals TU, ∠KLM equals ∠STU. Which criterion?",
    "options": [
      {
        "text": "AAA: ∠KLM equals ∠STU, ∠LKM equals ∠TSU and ∠KML equals ∠TUS",
        "correct": false,
        "feedback": "Chose AAA: ∠KLM equals ∠STU, ∠LKM equals ∠TSU and ∠KML equals ∠TUS. Listed three equal angles and called AAA a criterion, but only one angle is given, and AAA is not a criterion at all.",
        "misconceptionId": "G7-CONGRUENCE:w4-A"
      },
      {
        "text": "SAS: KL equals ST, LM equals TU and ∠KLM equals ∠STU",
        "correct": true,
        "feedback": "Correct. Two sides KL and LM are equal, and ∠KLM lies between them, so SAS applies."
      },
      {
        "text": "SSS: KL equals ST, LM equals TU and KM equals SU",
        "correct": false,
        "feedback": "Chose SSS: KL equals ST, LM equals TU and KM equals SU. Added KM equals SU, a third side that is not given, and used SSS; only two sides are given.",
        "misconceptionId": "G7-CONGRUENCE:w4-C"
      },
      {
        "text": "ASA: ∠KLM equals ∠STU, KL equals ST and ∠LKM equals ∠TSU",
        "correct": false,
        "feedback": "Chose ASA: ∠KLM equals ∠STU, KL equals ST and ∠LKM equals ∠TSU. Added ∠LKM equals ∠TSU, a second angle that is not given, and used ASA; only one angle is given.",
        "misconceptionId": "G7-CONGRUENCE:w4-D"
      }
    ],
    "retryHint": "Mark each given equality on a sketch, then ask which parts sit next to the given angle.",
    "backward": "Extended here beyond Stage 8: choosing the criterion from a list of equalities.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-CONGRUENCE:w4-A",
        "description": "Chose AAA: ∠KLM equals ∠STU, ∠LKM equals ∠TSU and ∠KML equals ∠TUS",
        "rootCause": "Congruence Condition Misread (SSS, SAS, ASA, RHS Shape) — Listed three equal angles and called AAA a criterion, but only one angle is given, and AAA is not a criterion at all.",
        "remediation": "SSS: three sides; SAS: two sides and the angle between them; ASA: two angles and the side between them; RHS: right angle, hypotenuse and a side. SSA and AAA do not prove congruence."
      },
      {
        "misconceptionId": "G7-CONGRUENCE:w4-C",
        "description": "Chose SSS: KL equals ST, LM equals TU and KM equals SU",
        "rootCause": "Congruence Condition Misread (SSS, SAS, ASA, RHS Shape) — Added KM equals SU, a third side that is not given, and used SSS; only two sides are given.",
        "remediation": "SSS: three sides; SAS: two sides and the angle between them; ASA: two angles and the side between them; RHS: right angle, hypotenuse and a side. SSA and AAA do not prove congruence."
      },
      {
        "misconceptionId": "G7-CONGRUENCE:w4-D",
        "description": "Chose ASA: ∠KLM equals ∠STU, KL equals ST and ∠LKM equals ∠TSU",
        "rootCause": "Congruence Condition Misread (SSS, SAS, ASA, RHS Shape) — Added ∠LKM equals ∠TSU, a second angle that is not given, and used ASA; only one angle is given.",
        "remediation": "SSS: three sides; SAS: two sides and the angle between them; ASA: two angles and the side between them; RHS: right angle, hypotenuse and a side. SSA and AAA do not prove congruence."
      }
    ]
  },
  {
    "itemId": "w5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Angles in a triangle",
    "question": "In triangle ABC, AB equals AC and ∠ABC is \\(39^{\\circ}\\). Find ∠BAC.",
    "options": [
      {
        "text": "\\(78^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(78^{\\circ}\\). Added the two equal base angles \\((39 + 39 = 78)\\) and stopped; ∠BAC is what is left of \\(180\\): \\(180 − 78 = 102\\).",
        "misconceptionId": "G7-THIRDANGLE:w5-A"
      },
      {
        "text": "\\(141^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(141^{\\circ}\\). Subtracted only one base angle from \\(180^{\\circ}\\) \\((180 − 39 = 141)\\); both base angles come off: \\(180 − 78 = 102\\).",
        "misconceptionId": "G7-THIRDANGLE:w5-B"
      },
      {
        "text": "\\(102^{\\circ}\\)",
        "correct": true,
        "feedback": "Correct. AB equals AC, so ∠ACB and ∠ABC are both \\(39^{\\circ}\\), and ∠BAC is \\(180 − 39 − 39 = 102^{\\circ}\\)."
      },
      {
        "text": "\\(39^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(39^{\\circ}\\). Took ∠BAC equal to ∠ABC \\((39^{\\circ})\\) as if all three angles were equal; only the base angles are equal here, and ∠BAC is \\(180 − 78 = 102\\).",
        "misconceptionId": "G7-THIRDANGLE:w5-D"
      }
    ],
    "retryHint": "AB equals AC makes two equal base angles; write both, add them, then see what is left of \\(180^{\\circ}\\).",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-THIRDANGLE:w5-A",
        "description": "Chose \\(78^{\\circ}\\)",
        "rootCause": "Third Angle Not Taken From the Total (Angle Sum) — Added the two equal base angles \\((39 + 39 = 78)\\) and stopped; ∠BAC is what is left of \\(180\\): \\(180 − 78 = 102\\).",
        "remediation": "The angles of a triangle add to 180°: add the known angles, then take the total away from 180°."
      },
      {
        "misconceptionId": "G7-THIRDANGLE:w5-B",
        "description": "Chose \\(141^{\\circ}\\)",
        "rootCause": "Third Angle Not Taken From the Total (Angle Sum) — Subtracted only one base angle from \\(180^{\\circ}\\) \\((180 − 39 = 141)\\); both base angles come off: \\(180 − 78 = 102\\).",
        "remediation": "The angles of a triangle add to 180°: add the known angles, then take the total away from 180°."
      },
      {
        "misconceptionId": "G7-THIRDANGLE:w5-D",
        "description": "Chose \\(39^{\\circ}\\)",
        "rootCause": "Third Angle Not Taken From the Total (Angle Sum) — Took ∠BAC equal to ∠ABC \\((39^{\\circ})\\) as if all three angles were equal; only the base angles are equal here, and ∠BAC is \\(180 − 78 = 102\\).",
        "remediation": "The angles of a triangle add to 180°: add the known angles, then take the total away from 180°."
      }
    ]
  },
  {
    "itemId": "w6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Constructions",
    "question": "\\(MN = 7\\) cm is drawn. \\(NP = 9\\) cm and \\(PM = 11\\) cm. Where is the \\(11\\) cm arc centred?",
    "options": [
      {
        "text": "Point N, the end of \\(NP = 9\\) cm",
        "correct": false,
        "feedback": "Chose Point N, the end of \\(NP = 9\\) cm. Centred the arc on the end of the side already drawn from point N; the \\(11\\) cm arc is for PM, so it is centred where PM starts, point M.",
        "misconceptionId": "G7-CONSTRUCT:w6-A"
      },
      {
        "text": "Point P, the third vertex",
        "correct": false,
        "feedback": "Chose Point P, the third vertex. Centred the arc on the vertex still to be found; the arc is what finds point P, so it needs a centre already drawn.",
        "misconceptionId": "G7-CONSTRUCT:w6-B"
      },
      {
        "text": "The middle of MN",
        "correct": false,
        "feedback": "Chose The middle of MN. Used the middle of the base \\(MN = 7\\) cm as the centre; each arc is centred at an end of the base, not its middle.",
        "misconceptionId": "G7-CONSTRUCT:w6-C"
      },
      {
        "text": "Point M, the end of \\(PM = 11\\) cm",
        "correct": true,
        "feedback": "Correct. \\(PM = 11\\) cm joins point P to point M, so the \\(11\\) cm arc is centred at point M, and the \\(9\\) cm arc at point N."
      }
    ],
    "retryHint": "Name the side the arc measures, then ask which end of the base that side starts from.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-CONSTRUCT:w6-A",
        "description": "Chose Point N, the end of \\(NP = 9\\) cm",
        "rootCause": "Construction Step Misused (Compass Arcs on an Angle) — Centred the arc on the end of the side already drawn from point N; the \\(11\\) cm arc is for PM, so it is centred where PM starts, point M.",
        "remediation": "The compass point stays on the centre and the setting is the distance to the pencil. Equal arcs from both ends of a segment give 60°; wider equal arcs from two marks give a perpendicular or a bisector."
      },
      {
        "misconceptionId": "G7-CONSTRUCT:w6-B",
        "description": "Chose Point P, the third vertex",
        "rootCause": "Construction Step Misused (Compass Arcs on an Angle) — Centred the arc on the vertex still to be found; the arc is what finds point P, so it needs a centre already drawn.",
        "remediation": "The compass point stays on the centre and the setting is the distance to the pencil. Equal arcs from both ends of a segment give 60°; wider equal arcs from two marks give a perpendicular or a bisector."
      },
      {
        "misconceptionId": "G7-CONSTRUCT:w6-C",
        "description": "Chose The middle of MN",
        "rootCause": "Construction Step Misused (Compass Arcs on an Angle) — Used the middle of the base \\(MN = 7\\) cm as the centre; each arc is centred at an end of the base, not its middle.",
        "remediation": "The compass point stays on the centre and the setting is the distance to the pencil. Equal arcs from both ends of a segment give 60°; wider equal arcs from two marks give a perpendicular or a bisector."
      }
    ]
  },
  {
    "itemId": "w7",
    "order": 7,
    "cluster": "C3",
    "clusterName": "Angles in a triangle",
    "question": "Triangle ABC is equilateral. D is on BC and ∠ADC is \\(93^{\\circ}\\). Find ∠BAD.",
    "options": [
      {
        "text": "\\(33^{\\circ}\\)",
        "correct": true,
        "feedback": "Correct. ∠ABD is \\(60^{\\circ}\\), and ∠ADC is exterior to triangle ABD, so ∠BAD is \\(93 − 60 = 33^{\\circ}\\)."
      },
      {
        "text": "\\(87^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(87^{\\circ}\\). Found ∠ADB, the angle on the line BC with ∠ADC \\((180 − 93 = 87)\\), instead of ∠BAD; ∠BAD is \\(180 − 87 − 60 = 33\\).",
        "misconceptionId": "G7-WRONGOP:w7-B"
      },
      {
        "text": "\\(153^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(153^{\\circ}\\). Added the \\(60^{\\circ}\\) angle to ∠ADC \\((93 + 60 = 153)\\) instead of taking it away; the exterior angle is the larger one, so ∠BAD is \\(93 − 60 = 33\\).",
        "misconceptionId": "G7-OPSWAP:w7-C"
      },
      {
        "text": "\\(27^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(27^{\\circ}\\). Subtracted \\(60\\) from ∠ADB \\((87 − 60 = 27)\\) without using the angle sum of \\(180^{\\circ}\\); ∠BAD is \\(180 − 87 − 60 = 33\\).",
        "misconceptionId": "G7-INCOMPLETE:w7-D"
      }
    ],
    "retryHint": "Write down the angle at B, then decide whether the given angle at D is inside the small triangle or outside it.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-WRONGOP:w7-B",
        "description": "Chose \\(87^{\\circ}\\)",
        "rootCause": "Wrong Operation Substituted — Found ∠ADB, the angle on the line BC with ∠ADC \\((180 − 93 = 87)\\), instead of ∠BAD; ∠BAD is \\(180 − 87 − 60 = 33\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G7-OPSWAP:w7-C",
        "description": "Chose \\(153^{\\circ}\\)",
        "rootCause": "Wrong Operation Substituted — Added the \\(60^{\\circ}\\) angle to ∠ADC \\((93 + 60 = 153)\\) instead of taking it away; the exterior angle is the larger one, so ∠BAD is \\(93 − 60 = 33\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:w7-D",
        "description": "Chose \\(27^{\\circ}\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Subtracted \\(60\\) from ∠ADB \\((87 − 60 = 27)\\) without using the angle sum of \\(180^{\\circ}\\); ∠BAD is \\(180 − 87 − 60 = 33\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "w8",
    "order": 8,
    "cluster": "C6",
    "clusterName": "Constructions",
    "question": "Arcs of \\(8\\) cm from both ends of \\(PQ = 20\\) cm. Do they meet, and why?",
    "options": [
      {
        "text": "Yes: \\(8\\) cm is less than \\(20\\) cm",
        "correct": false,
        "feedback": "Chose Yes: \\(8\\) cm is less than \\(20\\) cm. Compared the width with the whole length \\(20\\) cm only; the arcs meet only if the width is more than half, \\(20 ÷ 2 = 10\\), and \\(8\\) is less.",
        "misconceptionId": "G7-CONSTRUCT:w8-A"
      },
      {
        "text": "No: \\(8\\) cm is less than half of \\(20\\) cm",
        "correct": true,
        "feedback": "Correct. Half of \\(20\\) cm is \\(10\\) cm, and \\(8\\) cm is less than \\(10\\) cm, so the two arcs fall short of each other and do not meet."
      },
      {
        "text": "No: \\(8\\) cm is not equal to \\(20\\) cm",
        "correct": false,
        "feedback": "Chose No: \\(8\\) cm is not equal to \\(20\\) cm. Thought the width must equal the length \\(20\\) cm; the right test is against half the length, \\(10\\) cm, and \\(8\\) is below it.",
        "misconceptionId": "G7-BISECT:w8-C"
      },
      {
        "text": "Yes: both arcs have the same width \\(8\\) cm",
        "correct": false,
        "feedback": "Chose Yes: both arcs have the same width \\(8\\) cm. Took equal widths as enough; equal widths cross only when each is more than half the length, \\(10\\) cm, and \\(8\\) is not.",
        "misconceptionId": "G7-BISECT:w8-D"
      }
    ],
    "retryHint": "Find half of PQ and compare the compass width with it.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-CONSTRUCT:w8-A",
        "description": "Chose Yes: \\(8\\) cm is less than \\(20\\) cm",
        "rootCause": "Construction Step Misused (Compass Arcs on an Angle) — Compared the width with the whole length \\(20\\) cm only; the arcs meet only if the width is more than half, \\(20 ÷ 2 = 10\\), and \\(8\\) is less.",
        "remediation": "The compass point stays on the centre and the setting is the distance to the pencil. Equal arcs from both ends of a segment give 60°; wider equal arcs from two marks give a perpendicular or a bisector."
      },
      {
        "misconceptionId": "G7-BISECT:w8-C",
        "description": "Chose No: \\(8\\) cm is not equal to \\(20\\) cm",
        "rootCause": "Bisected Angle Halved or Doubled Wrongly (Angle Bisector) — Thought the width must equal the length \\(20\\) cm; the right test is against half the length, \\(10\\) cm, and \\(8\\) is below it.",
        "remediation": "A bisector splits an angle into two equal halves: half = whole ÷ 2, and whole = half × 2. Check which one the question gives and which it asks for."
      },
      {
        "misconceptionId": "G7-BISECT:w8-D",
        "description": "Chose Yes: both arcs have the same width \\(8\\) cm",
        "rootCause": "Bisected Angle Halved or Doubled Wrongly (Angle Bisector) — Took equal widths as enough; equal widths cross only when each is more than half the length, \\(10\\) cm, and \\(8\\) is not.",
        "remediation": "A bisector splits an angle into two equal halves: half = whole ÷ 2, and whole = half × 2. Check which one the question gives and which it asks for."
      }
    ]
  }
];

const diagnosticItems = [
  {
    "itemId": "d1",
    "order": 1,
    "cluster": "C1",
    "clusterName": "Angle pairs and angles on a line",
    "question": "AB and CD cross at O. ∠AOC is \\((3x + 11)\\)°, ∠BOD is \\((4x − 13)\\)°. Find ∠AOD.",
    "options": [
      {
        "text": "\\(83^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(83^{\\circ}\\). Found \\(x = 24\\) and gave ∠AOC, \\(3 × 24 + 11 = 83\\); but ∠AOD lies next to ∠AOC on line CD, so it is \\(180 − 83 = 97^{\\circ}\\).",
        "misconceptionId": "G7-XNOTANGLE:d1-A"
      },
      {
        "text": "\\(97^{\\circ}\\)",
        "correct": true,
        "feedback": "Correct. Vertically opposite angles are equal: \\(3x + 11 = 4x − 13\\), so \\(x = 24\\) and \\(\\angle AOC = 3 × 24 + 11 = 83^{\\circ}\\); ∠AOD is next to it on line CD, so \\(\\angle AOD = 180 − 83 = 97^{\\circ}\\)."
      },
      {
        "text": "\\(24^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(24^{\\circ}\\). Set the opposite angles equal and solved \\(3x + 11 = 4x − 13\\) to get \\(x = 24\\), but gave \\(x\\) as the answer; ∠AOD is an angle, \\(180 − (3 × 24 + 11) = 97^{\\circ}\\).",
        "misconceptionId": "G7-OPPOSITE:d1-C"
      },
      {
        "text": "\\(91^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(91^{\\circ}\\). Added the two given angles to \\(180^{\\circ}\\) (\\(7x − 2 = 180\\), so \\(x = 26\\)) as if they were neighbours, then took \\(180 − 89 = 91\\); ∠AOC and ∠BOD are vertically opposite, so they are equal and \\(x = 24\\).",
        "misconceptionId": "G7-OPPOSITE:d1-D"
      }
    ],
    "backward": "Angles on parallel lines, transversals and intersecting lines, from Stage 7.",
    "forward": "Level 3 D19 reverses the order, a line-sum equation first and then the vertically opposite angle.",
    "misconceptions": [
      {
        "misconceptionId": "G7-XNOTANGLE:d1-A",
        "description": "Chose \\(83^{\\circ}\\)",
        "rootCause": "Wrong Value Reported (Solved for x Only) — Found \\(x = 24\\) and gave ∠AOC, \\(3 × 24 + 11 = 83\\); but ∠AOD lies next to ∠AOC on line CD, so it is \\(180 − 83 = 97^{\\circ}\\).",
        "remediation": "After solving for x, put x back into the expression the question asks about."
      },
      {
        "misconceptionId": "G7-OPPOSITE:d1-C",
        "description": "Chose \\(24^{\\circ}\\)",
        "rootCause": "Opposite and Neighbouring Angles Confused (Crossing Lines) — Set the opposite angles equal and solved \\(3x + 11 = 4x − 13\\) to get \\(x = 24\\), but gave \\(x\\) as the answer; ∠AOD is an angle, \\(180 − (3 × 24 + 11) = 97^{\\circ}\\).",
        "remediation": "Where two lines cross, opposite angles are equal and neighbouring angles (sharing an arm on a straight line) add to 180°."
      },
      {
        "misconceptionId": "G7-OPPOSITE:d1-D",
        "description": "Chose \\(91^{\\circ}\\)",
        "rootCause": "Opposite and Neighbouring Angles Confused (Crossing Lines) — Added the two given angles to \\(180^{\\circ}\\) (\\(7x − 2 = 180\\), so \\(x = 26\\)) as if they were neighbours, then took \\(180 − 89 = 91\\); ∠AOC and ∠BOD are vertically opposite, so they are equal and \\(x = 24\\).",
        "remediation": "Where two lines cross, opposite angles are equal and neighbouring angles (sharing an arm on a straight line) add to 180°."
      }
    ]
  },
  {
    "itemId": "d2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Sides, altitudes and medians",
    "question": "\\(AB = AC = 14\\) cm and the perimeter is \\(48\\) cm. AD is the altitude. Which is true?",
    "options": [
      {
        "text": "\\(BD = 10\\) cm and \\(\\angle ADB = 90^{\\circ}\\)",
        "correct": true,
        "feedback": "Correct. The perimeter gives \\(BC = 48 − 14 − 14 = 20\\); \\(AB = AC\\), so the altitude AD meets BC at its midpoint, \\(BD = 20 ÷ 2 = 10\\) cm, and \\(\\angle ADB = 90^{\\circ}\\)."
      },
      {
        "text": "\\(BD = 10\\) cm, but ∠ADB is not \\(90^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(BD = 10\\) cm, but ∠ADB is not \\(90^{\\circ}\\). Treated AD as only a median, which need not be perpendicular; AD is the altitude, so it is perpendicular to BC and \\(\\angle ADB = 90^{\\circ}\\).",
        "misconceptionId": "G7-RIGHTASSUME:d2-B"
      },
      {
        "text": "\\(BD = 17\\) cm and \\(\\angle ADB = 90^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(BD = 17\\) cm and \\(\\angle ADB = 90^{\\circ}\\). Took away only one equal side \\((48 − 14 = 34)\\) and halved that \\((34 ÷ 2 = 17)\\); both equal sides come off, so \\(BC = 48 − 14 − 14 = 20\\) and \\(BD = 20 ÷ 2 = 10\\).",
        "misconceptionId": "G7-CONSTRUCT:d2-C"
      },
      {
        "text": "\\(BD = 20\\) cm and \\(\\angle ADB = 90^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(BD = 20\\) cm and \\(\\angle ADB = 90^{\\circ}\\). Found \\(BC = 48 − 14 − 14 = 20\\) and took BD as the whole base; in an isosceles triangle the altitude lands at the midpoint, so \\(BD = 20 ÷ 2 = 10\\) cm.",
        "misconceptionId": "G7-ALTMED:d2-D"
      }
    ],
    "backward": "Extended here beyond Stage 8: the altitude of an isosceles triangle.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-RIGHTASSUME:d2-B",
        "description": "Chose \\(BD = 10\\) cm, but ∠ADB is not \\(90^{\\circ}\\)",
        "rootCause": "Right Angle Taken Where None Is Given (Angle Total) — Treated AD as only a median, which need not be perpendicular; AD is the altitude, so it is perpendicular to BC and \\(\\angle ADB = 90^{\\circ}\\).",
        "remediation": "Use a right angle only when the figure marks it or the words say perpendicular. A straight line is 180°, two right angles, not one."
      },
      {
        "misconceptionId": "G7-CONSTRUCT:d2-C",
        "description": "Chose \\(BD = 17\\) cm and \\(\\angle ADB = 90^{\\circ}\\)",
        "rootCause": "Construction Step Misused (Compass Arcs on an Angle) — Took away only one equal side \\((48 − 14 = 34)\\) and halved that \\((34 ÷ 2 = 17)\\); both equal sides come off, so \\(BC = 48 − 14 − 14 = 20\\) and \\(BD = 20 ÷ 2 = 10\\).",
        "remediation": "The compass point stays on the centre and the setting is the distance to the pencil. Equal arcs from both ends of a segment give 60°; wider equal arcs from two marks give a perpendicular or a bisector."
      },
      {
        "misconceptionId": "G7-ALTMED:d2-D",
        "description": "Chose \\(BD = 20\\) cm and \\(\\angle ADB = 90^{\\circ}\\)",
        "rootCause": "Altitude, Median and Side Confused (Lines in a Triangle Geometry) — Found \\(BC = 48 − 14 − 14 = 20\\) and took BD as the whole base; in an isosceles triangle the altitude lands at the midpoint, so \\(BD = 20 ÷ 2 = 10\\) cm.",
        "remediation": "An altitude meets the opposite side at 90°; a median goes to the midpoint of the opposite side."
      }
    ]
  },
  {
    "itemId": "d3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Parallel lines and a transversal",
    "question": "Are the two lines parallel, and why?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 313.246 256.562\" width=\"313.246\" height=\"256.562\" role=\"img\" aria-label=\"Two straight lines, with no mark on either saying whether they are parallel, are cut by a straight line at P on the first and Q on the second; marked: (x + 20)° upper left at P; (2x + 10)° lower left at P; 70° upper left at Q. The figure is not drawn to scale.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>Two straight lines, with no mark on either saying whether they are parallel, are cut by a straight line at P on the first and Q on the second; marked: (x + 20)° upper left at P; (2x + 10)° lower left at P; 70° upper left at Q. The figure is not drawn to scale.</title>\n<line class=\"ray\" x1=\"80.819\" y1=\"102.714\" x2=\"252.419\" y2=\"102.714\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"60\" y1=\"159.914\" x2=\"231.6\" y2=\"159.914\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"132.461\" y1=\"196.562\" x2=\"179.958\" y2=\"66.066\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<path class=\"angle-arc\" d=\"M 193.919 102.714 A 27.3 27.3 0 0 0 175.956 77.06\" fill=\"none\" stroke=\"#051230\" stroke-width=\"2.4\" stroke-dasharray=\"7 4\"/>\n<text class=\"angle-label\" x=\"219.766\" y=\"65.5\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">(x + 20)°</text>\n<path class=\"angle-arc\" d=\"M 157.282 128.367 A 27.3 27.3 0 0 0 193.919 102.714\" fill=\"none\" stroke=\"#051230\" stroke-width=\"2.4\" stroke-dasharray=\"7 4\"/>\n<text class=\"angle-label\" x=\"201.273\" y=\"152.205\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">(2x + 10)°</text>\n<path class=\"angle-arc\" d=\"M 173.1 159.914 A 27.3 27.3 0 0 0 155.137 134.26\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2\"/>\n<text class=\"angle-label\" x=\"185.137\" y=\"132.369\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">70°</text>\n</svg></div>",
    "options": [
      {
        "text": "No: \\(x = 10\\), and the co-interior angles \\(30^{\\circ}\\) and \\(70^{\\circ}\\) do not add to \\(180^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose No: \\(x = 10\\), and the co-interior angles \\(30^{\\circ}\\) and \\(70^{\\circ}\\) do not add to \\(180^{\\circ}\\). Set the two angles at P equal, \\(x + 20 = 2x + 10\\), so \\(x = 10\\) and \\(2x + 10 = 30\\). They lie on a straight line, so they add to \\(180^{\\circ}\\): \\(3x + 30 = 180\\), \\(x = 50\\), and the co-interior angles are \\(110^{\\circ}\\) and \\(70^{\\circ}\\), which add to \\(180^{\\circ}\\).",
        "misconceptionId": "G7-PARALLELPAIR:d3-A"
      },
      {
        "text": "Yes: \\(x = 50\\), and the two angles at P are a linear pair, adding to \\(180^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose Yes: \\(x = 50\\), and the two angles at P are a linear pair, adding to \\(180^{\\circ}\\). Accepted the straight-line sum \\(70 + 110 = 180^{\\circ}\\) as the proof, but that sum holds for any two lines. The test is the co-interior pair: \\(110^{\\circ}\\) and \\(70^{\\circ}\\) add to \\(180^{\\circ}\\), so the lines are parallel.",
        "misconceptionId": "G7-ALWAYSTRUE:d3-B"
      },
      {
        "text": "No: \\(x = 20\\), and the co-interior angles \\(50^{\\circ}\\) and \\(70^{\\circ}\\) do not add to \\(180^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose No: \\(x = 20\\), and the co-interior angles \\(50^{\\circ}\\) and \\(70^{\\circ}\\) do not add to \\(180^{\\circ}\\). Set the line sum to \\(90^{\\circ}\\) instead of \\(180^{\\circ}\\): \\(3x + 30 = 90\\) gives \\(x = 20\\) and \\(2x + 10 = 50\\). A straight line is \\(180^{\\circ}\\): \\(3x + 30 = 180\\), \\(x = 50\\), and the co-interior angles \\(110^{\\circ}\\) and \\(70^{\\circ}\\) add to \\(180^{\\circ}\\).",
        "misconceptionId": "G7-WRONGOP:d3-C"
      },
      {
        "text": "Yes: \\(x = 50\\), and the co-interior angles are \\(110^{\\circ}\\) and \\(70^{\\circ}\\), adding to \\(180^{\\circ}\\)",
        "correct": true,
        "feedback": "Correct. The two angles at P lie on a straight line: \\((x + 20) + (2x + 10) = 3x + 30 = 180\\), so \\(x = 50\\). Then \\(2x + 10 = 110^{\\circ}\\), which is co-interior with \\(70^{\\circ}\\), and \\(110 + 70 = 180^{\\circ}\\), so the lines are parallel."
      }
    ],
    "backward": "No Stage 7 source covers testing for parallel lines after finding \\(x\\) from a line sum; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-PARALLELPAIR:d3-A",
        "description": "Chose No: \\(x = 10\\), and the co-interior angles \\(30^{\\circ}\\) and \\(70^{\\circ}\\) do not add to \\(180^{\\circ}\\)",
        "rootCause": "Angle Pair Misnamed on Parallel Lines (Equal or Adding to 180) — Set the two angles at P equal, \\(x + 20 = 2x + 10\\), so \\(x = 10\\) and \\(2x + 10 = 30\\).",
        "remediation": "They lie on a straight line, so they add to \\(180^{\\circ}\\): \\(3x + 30 = 180\\), \\(x = 50\\), and the co-interior angles are \\(110^{\\circ}\\) and \\(70^{\\circ}\\), which add to \\(180^{\\circ}\\)."
      },
      {
        "misconceptionId": "G7-ALWAYSTRUE:d3-B",
        "description": "Chose Yes: \\(x = 50\\), and the two angles at P are a linear pair, adding to \\(180^{\\circ}\\)",
        "rootCause": "Statement Judged True or False From Too Few Cases (Not Checked) — Accepted the straight-line sum \\(70 + 110 = 180^{\\circ}\\) as the proof, but that sum holds for any two lines.",
        "remediation": "The test is the co-interior pair: \\(110^{\\circ}\\) and \\(70^{\\circ}\\) add to \\(180^{\\circ}\\), so the lines are parallel."
      },
      {
        "misconceptionId": "G7-WRONGOP:d3-C",
        "description": "Chose No: \\(x = 20\\), and the co-interior angles \\(50^{\\circ}\\) and \\(70^{\\circ}\\) do not add to \\(180^{\\circ}\\)",
        "rootCause": "Wrong Operation Substituted — Set the line sum to \\(90^{\\circ}\\) instead of \\(180^{\\circ}\\): \\(3x + 30 = 90\\) gives \\(x = 20\\) and \\(2x + 10 = 50\\).",
        "remediation": "A straight line is \\(180^{\\circ}\\): \\(3x + 30 = 180\\), \\(x = 50\\), and the co-interior angles \\(110^{\\circ}\\) and \\(70^{\\circ}\\) add to \\(180^{\\circ}\\)."
      }
    ]
  },
  {
    "itemId": "d4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Congruent triangles",
    "question": "Which extra fact makes triangle ABC ≅ triangle PQR?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 426.565 309.471\" width=\"426.565\" height=\"309.471\" role=\"img\" aria-label=\"Two triangles side by side, the first on the left: triangle ABC; AB each marked with one tick; BC each marked with two ticks; the second on the right: triangle PQR; PQ each marked with one tick; QR each marked with two ticks.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>Two triangles side by side, the first on the left: triangle ABC; AB each marked with one tick; BC each marked with two ticks; the second on the right: triangle PQR; PQ each marked with one tick; QR each marked with two ticks.</title>\n<polygon class=\"tri\" data-names=\"ABC\" points=\"76.544,232.89 193.544,232.89 159.419,100.725\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<polygon class=\"tri\" data-names=\"PQR\" points=\"354.067,232.89 248.029,183.444 334.813,78.083\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<line class=\"tick\" x1=\"135.044\" y1=\"228.73\" x2=\"135.044\" y2=\"237.05\" stroke=\"#4b3317\" stroke-width=\"2\"/>\n<line class=\"tick\" x1=\"173.103\" y1=\"170.365\" x2=\"181.159\" y2=\"168.285\" stroke=\"#4b3317\" stroke-width=\"2\"/>\n<line class=\"tick\" x1=\"171.803\" y1=\"165.33\" x2=\"179.859\" y2=\"163.25\" stroke=\"#4b3317\" stroke-width=\"2\"/>\n<line class=\"tick\" x1=\"299.29\" y1=\"211.937\" x2=\"302.807\" y2=\"204.397\" stroke=\"#4b3317\" stroke-width=\"2\"/>\n<line class=\"tick\" x1=\"286.557\" y1=\"130.126\" x2=\"292.979\" y2=\"135.415\" stroke=\"#4b3317\" stroke-width=\"2\"/>\n<line class=\"tick\" x1=\"289.863\" y1=\"126.112\" x2=\"296.285\" y2=\"131.401\" stroke=\"#4b3317\" stroke-width=\"2\"/>\n<text class=\"vertex\" x=\"65.7\" y=\"240.061\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\">A</text>\n<text class=\"vertex\" x=\"203.329\" y=\"241.448\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\">B</text>\n<text class=\"vertex\" x=\"161.777\" y=\"87.94\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\">C</text>\n<text class=\"vertex\" x=\"360.865\" y=\"243.971\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\">P</text>\n<text class=\"vertex\" x=\"235.544\" y=\"187.064\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\">Q</text>\n<text class=\"vertex\" x=\"338.079\" y=\"65.5\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\">R</text>\n</svg></div>",
    "options": [
      {
        "text": "∠BAC equals ∠QPR",
        "correct": false,
        "feedback": "Chose ∠BAC equals ∠QPR. Took the angle at A, but it is not between the marked sides AB and BC; two sides and a non-included angle prove nothing.",
        "misconceptionId": "G7-ORDER:d4-A"
      },
      {
        "text": "∠BAC equals ∠QRP",
        "correct": false,
        "feedback": "Chose ∠BAC equals ∠QRP. Paired the angle at A with the angle at R, crossing the letters; A pairs with P, and even then ∠BAC is not between AB and BC.",
        "misconceptionId": "G7-ANGLENAME:d4-B"
      },
      {
        "text": "∠ABC equals ∠PQR",
        "correct": true,
        "feedback": "Correct. The marked sides are AB and BC, and ∠ABC lies between them, so ∠ABC equals ∠PQR gives SAS."
      },
      {
        "text": "∠BCA equals ∠QRP",
        "correct": false,
        "feedback": "Chose ∠BCA equals ∠QRP. Took the angle at C, which lies at the end of BC but not between AB and BC, so it gives only SSA and proves nothing.",
        "misconceptionId": "G7-CONGRUENCE:d4-D"
      }
    ],
    "backward": "Extended here beyond Stage 8: choosing the extra fact that completes a criterion.",
    "forward": "Level 4 D4 asks which extra fact completes ASA.",
    "misconceptions": [
      {
        "misconceptionId": "G7-ORDER:d4-A",
        "description": "Chose ∠BAC equals ∠QPR",
        "rootCause": "Numbers Compared or Ordered Incorrectly — Took the angle at A, but it is not between the marked sides AB and BC; two sides and a non-included angle prove nothing.",
        "remediation": "Compare the number of digits first, then the digits place by place from the left."
      },
      {
        "misconceptionId": "G7-ANGLENAME:d4-B",
        "description": "Chose ∠BAC equals ∠QRP",
        "rootCause": "Angle Named With the Wrong Vertex (Middle Letter) — Paired the angle at A with the angle at R, crossing the letters; A pairs with P, and even then ∠BAC is not between AB and BC.",
        "remediation": "In ∠ABC the middle letter B is the vertex and BA, BC are the arms. The two arm letters may be swapped, but the vertex always stays in the middle."
      },
      {
        "misconceptionId": "G7-CONGRUENCE:d4-D",
        "description": "Chose ∠BCA equals ∠QRP",
        "rootCause": "Congruence Condition Misread (SSS, SAS, ASA, RHS Shape) — Took the angle at C, which lies at the end of BC but not between AB and BC, so it gives only SSA and proves nothing.",
        "remediation": "SSS: three sides; SAS: two sides and the angle between them; ASA: two angles and the side between them; RHS: right angle, hypotenuse and a side. SSA and AAA do not prove congruence."
      }
    ]
  },
  {
    "itemId": "d5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Angles in a triangle",
    "question": "\\(AB = BC\\). Find ∠ABC.<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 325.722 193.069\" width=\"325.722\" height=\"193.069\" role=\"img\" aria-label=\"A triangle ABC, with A at the left, B at the right and C at the top, and its base extended beyond B; marked: (x + 9)° at A; (4x − 6)° outside the triangle on the right. The figure is not drawn to scale.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A triangle ABC, with A at the left, B at the right and C at the top, and its base extended beyond B; marked: (x + 9)° at A; (4x − 6)° outside the triangle on the right. The figure is not drawn to scale.</title>\n<line class=\"ray\" x1=\"60\" y1=\"133.069\" x2=\"169.2\" y2=\"133.069\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"169.2\" y1=\"133.069\" x2=\"250.351\" y2=\"60\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"250.351\" y1=\"60\" x2=\"60\" y2=\"133.069\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"169.2\" y1=\"133.069\" x2=\"213.4\" y2=\"133.069\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<path class=\"angle-arc\" d=\"M 87.3 133.069 A 27.3 27.3 0 0 0 85.487 123.286\" fill=\"none\" stroke=\"#051230\" stroke-width=\"2.4\" stroke-dasharray=\"7 4\"/>\n<text class=\"angle-label\" x=\"123.019\" y=\"121.389\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">(x + 9)°</text>\n<path class=\"angle-arc\" d=\"M 196.5 133.069 A 27.3 27.3 0 0 0 189.488 114.802\" fill=\"none\" stroke=\"#051230\" stroke-width=\"2.4\" stroke-dasharray=\"7 4\"/>\n<text class=\"angle-label\" x=\"232.242\" y=\"108.869\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">(4x − 6)°</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(144^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(144^{\\circ}\\). Dropped the \\(−6\\) when solving (\\(4x = 2x + 18\\), so \\(x = 9\\)), giving base angles \\(9 + 9 = 18\\) and \\(\\angle ABC = 180 − 18 − 18 = 144\\); the \\(−6\\) stays: \\(4x − 6 = 2x + 18\\), so \\(x = 12\\).",
        "misconceptionId": "G7-CONSTDROP:d5-A"
      },
      {
        "text": "\\(42^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(42^{\\circ}\\). Gave the exterior angle at B \\((4 × 12 − 6 = 42)\\) instead of ∠ABC; the exterior angle lies outside, and ∠ABC is \\(180 − 42 = 138\\).",
        "misconceptionId": "G7-EXTANGLE:d5-B"
      },
      {
        "text": "\\(138^{\\circ}\\)",
        "correct": true,
        "feedback": "Correct. \\(AB = BC\\) makes \\(\\angle BAC = \\angle ACB\\), and the exterior angle at B is their sum: \\(4x − 6 = (x + 9) + (x + 9)\\), so \\(2x = 24\\) and \\(x = 12\\). Each base angle is \\(21^{\\circ}\\), so \\(\\angle ABC = 180 − 21 − 21 = 138^{\\circ}\\)."
      },
      {
        "text": "\\(159^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(159^{\\circ}\\). Took away only one base angle \\((180 − 21 = 159)\\) and forgot that ∠ACB is also \\(21^{\\circ}\\); ∠ABC is \\(180 − 21 − 21 = 138\\).",
        "misconceptionId": "G7-THIRDANGLE:d5-D"
      }
    ],
    "backward": "No Stage 7 source covers an isosceles triangle joined to an exterior angle in \\(x\\); new at Stage 8.",
    "forward": "Level 4 D5 asks for an angle from an exterior angle and a difference of \\(24^{\\circ}\\).",
    "misconceptions": [
      {
        "misconceptionId": "G7-CONSTDROP:d5-A",
        "description": "Chose \\(144^{\\circ}\\)",
        "rootCause": "Terms Ignored When Collecting (Constants Dropped) — Dropped the \\(−6\\) when solving (\\(4x = 2x + 18\\), so \\(x = 9\\)), giving base angles \\(9 + 9 = 18\\) and \\(\\angle ABC = 180 − 18 − 18 = 144\\); the \\(−6\\) stays: \\(4x − 6 = 2x + 18\\), so \\(x = 12\\).",
        "remediation": "Collect the x terms and the number terms separately; then undo each operation, dividing at the end."
      },
      {
        "misconceptionId": "G7-EXTANGLE:d5-B",
        "description": "Chose \\(42^{\\circ}\\)",
        "rootCause": "Exterior Angle Rule Misused (Triangle Angle) — Gave the exterior angle at B \\((4 × 12 − 6 = 42)\\) instead of ∠ABC; the exterior angle lies outside, and ∠ABC is \\(180 − 42 = 138\\).",
        "remediation": "An exterior angle of a triangle equals the sum of the two opposite interior angles."
      },
      {
        "misconceptionId": "G7-THIRDANGLE:d5-D",
        "description": "Chose \\(159^{\\circ}\\)",
        "rootCause": "Third Angle Not Taken From the Total (Angle Sum) — Took away only one base angle \\((180 − 21 = 159)\\) and forgot that ∠ACB is also \\(21^{\\circ}\\); ∠ABC is \\(180 − 21 − 21 = 138\\).",
        "remediation": "The angles of a triangle add to 180°: add the known angles, then take the total away from 180°."
      }
    ]
  },
  {
    "itemId": "d6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Constructions",
    "question": "Which data gives exactly one triangle?",
    "options": [
      {
        "text": "\\(AB = 7\\) cm, \\(BC = 5\\) cm, \\(\\angle ABC = 40^{\\circ}\\)",
        "correct": true,
        "feedback": "Correct. \\(\\angle ABC = 40^{\\circ}\\) is between \\(AB = 7\\) cm and \\(BC = 5\\) cm, which is SAS, and SAS fixes exactly one triangle."
      },
      {
        "text": "\\(\\angle ABC = 40^{\\circ}\\), \\(\\angle BCA = 60^{\\circ}\\), \\(\\angle CAB = 80^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(\\angle ABC = 40^{\\circ}\\), \\(\\angle BCA = 60^{\\circ}\\), \\(\\angle CAB = 80^{\\circ}\\). Counted three angles as enough because \\(40 + 60 + 80 = 180\\); angles fix only the shape, so triangles of many sizes fit.",
        "misconceptionId": "G7-INCOMPLETE:d6-B"
      },
      {
        "text": "\\(AB = 7\\) cm, \\(AC = 5\\) cm, \\(\\angle ABC = 40^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(AB = 7\\) cm, \\(AC = 5\\) cm, \\(\\angle ABC = 40^{\\circ}\\). Read the angle as lying between the two sides (SAS); ∠ABC is at point B, not between AB and AC, so this is SSA and the \\(5\\) cm arc can cut the ray twice.",
        "misconceptionId": "G7-CONGRUENCE:d6-C"
      },
      {
        "text": "\\(AB = 4\\) cm, \\(BC = 5\\) cm, \\(CA = 11\\) cm",
        "correct": false,
        "feedback": "Chose \\(AB = 4\\) cm, \\(BC = 5\\) cm, \\(CA = 11\\) cm. Took any three lengths as enough for SSS without testing \\(4 + 5 = 9\\) against \\(11\\); \\(9\\) is less than \\(11\\), so the arcs cannot meet and there is no triangle.",
        "misconceptionId": "G7-CONGRUENCE:d6-D"
      }
    ],
    "backward": "Extended here beyond Stage 8: telling which data fixes exactly one triangle.",
    "forward": "Level 4 D18 asks whether two angles and a side give a triangle.",
    "misconceptions": [
      {
        "misconceptionId": "G7-INCOMPLETE:d6-B",
        "description": "Chose \\(\\angle ABC = 40^{\\circ}\\), \\(\\angle BCA = 60^{\\circ}\\), \\(\\angle CAB = 80^{\\circ}\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Counted three angles as enough because \\(40 + 60 + 80 = 180\\); angles fix only the shape, so triangles of many sizes fit.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G7-CONGRUENCE:d6-C",
        "description": "Chose \\(AB = 7\\) cm, \\(AC = 5\\) cm, \\(\\angle ABC = 40^{\\circ}\\)",
        "rootCause": "Congruence Condition Misread (SSS, SAS, ASA, RHS Shape) — Read the angle as lying between the two sides (SAS); ∠ABC is at point B, not between AB and AC, so this is SSA and the \\(5\\) cm arc can cut the ray twice.",
        "remediation": "SSS: three sides; SAS: two sides and the angle between them; ASA: two angles and the side between them; RHS: right angle, hypotenuse and a side. SSA and AAA do not prove congruence."
      },
      {
        "misconceptionId": "G7-CONGRUENCE:d6-D",
        "description": "Chose \\(AB = 4\\) cm, \\(BC = 5\\) cm, \\(CA = 11\\) cm",
        "rootCause": "Congruence Condition Misread (SSS, SAS, ASA, RHS Shape) — Took any three lengths as enough for SSS without testing \\(4 + 5 = 9\\) against \\(11\\); \\(9\\) is less than \\(11\\), so the arcs cannot meet and there is no triangle.",
        "remediation": "SSS: three sides; SAS: two sides and the angle between them; ASA: two angles and the side between them; RHS: right angle, hypotenuse and a side. SSA and AAA do not prove congruence."
      }
    ]
  },
  {
    "itemId": "d7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Angle pairs and angles on a line",
    "question": "AB, CD cross at O. ∠AOC is \\((2x + 20)\\)°, ∠BOC is \\((x + 40)\\)°. First wrong step? Step 1: ∠AOC equals ∠BOC, as the lines cross at O. Step 2: \\(2x + 20 = x + 40\\), so \\(x = 20\\). Step 3: ∠AOC is \\(2 × 20 + 20 = 60^{\\circ}\\).",
    "options": [
      {
        "text": "Step 2: \\(2x + 20 = x + 40\\), so \\(x = 20\\)",
        "correct": false,
        "feedback": "Chose Step 2: \\(2x + 20 = x + 40\\), so \\(x = 20\\). Moved the terms with the wrong sign \\((2x − x = 40 + 20)\\), got \\(x = 60\\) and called Step 2 wrong; subtracting \\(x\\) and \\(20\\) from both sides gives \\(x = 40 − 20 = 20\\), so Step 2 follows from Step 1.",
        "misconceptionId": "G7-STEP:d7-A"
      },
      {
        "text": "Step 1: ∠AOC equals ∠BOC, as the lines cross at O",
        "correct": true,
        "feedback": "Correct. ∠AOC and ∠BOC are neighbours on line AB, so they add to \\(180^{\\circ}\\) and are not equal: \\(2x + 20 + x + 40 = 180\\), so \\(3x = 120\\) and \\(x = 40\\)."
      },
      {
        "text": "Step 3: ∠AOC is \\(2 × 20 + 20 = 60^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose Step 3: ∠AOC is \\(2 × 20 + 20 = 60^{\\circ}\\). Read \\(x = 20\\) as the size of the angle, so expected ∠AOC is \\(20^{\\circ}\\); but ∠AOC is \\((2x + 20)\\)°, so with \\(x = 20\\) it is \\(2 × 20 + 20 = 60^{\\circ}\\), and Step 3 follows from Step 2.",
        "misconceptionId": "G7-STEP:d7-C"
      },
      {
        "text": "No step is wrong",
        "correct": false,
        "feedback": "Chose No step is wrong. Checked that each line follows from the one before and did not test Step 1; ∠AOC and ∠BOC are neighbours on line AB, so the working should start \\(2x + 20 + x + 40 = 180\\).",
        "misconceptionId": "G7-STEP:d7-D"
      }
    ],
    "backward": "Angles on parallel lines, transversals and intersecting lines, from Stage 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-STEP:d7-A",
        "description": "Chose Step 2: \\(2x + 20 = x + 40\\), so \\(x = 20\\)",
        "rootCause": "Error Location Misidentified — Moved the terms with the wrong sign \\((2x − x = 40 + 20)\\), got \\(x = 60\\) and called Step 2 wrong; subtracting \\(x\\) and \\(20\\) from both sides gives \\(x = 40 − 20 = 20\\), so Step 2 follows from Step 1.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G7-STEP:d7-C",
        "description": "Chose Step 3: ∠AOC is \\(2 × 20 + 20 = 60^{\\circ}\\)",
        "rootCause": "Error Location Misidentified — Read \\(x = 20\\) as the size of the angle, so expected ∠AOC is \\(20^{\\circ}\\); but ∠AOC is \\((2x + 20)\\)°, so with \\(x = 20\\) it is \\(2 × 20 + 20 = 60^{\\circ}\\), and Step 3 follows from Step 2.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G7-STEP:d7-D",
        "description": "Chose No step is wrong",
        "rootCause": "Error Location Misidentified — Checked that each line follows from the one before and did not test Step 1; ∠AOC and ∠BOC are neighbours on line AB, so the working should start \\(2x + 20 + x + 40 = 180\\).",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      }
    ]
  },
  {
    "itemId": "d8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Sides, altitudes and medians",
    "question": "Medians AD and BE meet at point G. \\(BC = 14\\) cm. Which is true?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 251.903 275.582\" width=\"251.903\" height=\"275.582\" role=\"img\" aria-label=\"A triangle ABC; a dashed line from A to D on the opposite side, with one tick on each half of that side; a dashed line from B to E on the opposite side, with one tick on each half of that side.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A triangle ABC; a dashed line from A to D on the opposite side, with one tick on each half of that side; a dashed line from B to E on the opposite side, with one tick on each half of that side.</title>\n<polygon class=\"tri\" data-names=\"ABC\" points=\"74.88,200.172 175.166,200.172 78.594,77.656\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<line class=\"cevian\" x1=\"74.88\" y1=\"200.172\" x2=\"126.88\" y2=\"138.914\" stroke=\"#bb7125\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<line class=\"cevian\" x1=\"175.166\" y1=\"200.172\" x2=\"76.737\" y2=\"138.914\" stroke=\"#bb7125\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<line class=\"mid-tick\" x1=\"147.756\" y1=\"172.118\" x2=\"154.29\" y2=\"166.967\" stroke=\"#4b3317\" stroke-width=\"2\"/>\n<line class=\"mid-tick\" x1=\"99.47\" y1=\"110.86\" x2=\"106.004\" y2=\"105.71\" stroke=\"#4b3317\" stroke-width=\"2\"/>\n<line class=\"mid-tick\" x1=\"81.824\" y1=\"108.411\" x2=\"73.508\" y2=\"108.159\" stroke=\"#4b3317\" stroke-width=\"2\"/>\n<line class=\"mid-tick\" x1=\"79.967\" y1=\"169.669\" x2=\"71.65\" y2=\"169.417\" stroke=\"#4b3317\" stroke-width=\"2\"/>\n<text class=\"vertex\" x=\"135.293\" y=\"129.003\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\">D</text>\n<text class=\"vertex\" x=\"65.7\" y=\"132.045\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\">E</text>\n<text class=\"vertex\" x=\"66.467\" y=\"210.082\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\">A</text>\n<text class=\"vertex\" x=\"186.203\" y=\"207.04\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\">B</text>\n<text class=\"vertex\" x=\"73.987\" y=\"65.5\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\">C</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(CD = 14\\) cm, and the median from C passes through G",
        "correct": false,
        "feedback": "Chose \\(CD = 14\\) cm, and the median from C passes through G. Took CD as the whole side \\(BC = 14\\) cm; D is the midpoint of BC, so \\(CD = 14 ÷ 2 = 7\\) cm.",
        "misconceptionId": "G7-ALTMED:d8-A"
      },
      {
        "text": "\\(CD = 7\\) cm, and G is the midpoint of AD",
        "correct": false,
        "feedback": "Chose \\(CD = 7\\) cm, and G is the midpoint of AD. Took the centroid G as the midpoint of the median AD; G is only where the medians cross, and it is not the midpoint of AD.",
        "misconceptionId": "G7-OPPOSITE:d8-B"
      },
      {
        "text": "\\(CD = 7\\) cm, and the median from C is perpendicular to AB",
        "correct": false,
        "feedback": "Chose \\(CD = 7\\) cm, and the median from C is perpendicular to AB. Took the median as perpendicular to the side it reaches; a median goes to the midpoint and need not meet AB at \\(90^{\\circ}\\).",
        "misconceptionId": "G7-ALTMED:d8-C"
      },
      {
        "text": "\\(CD = 7\\) cm, and the median from C passes through G",
        "correct": true,
        "feedback": "Correct. D is the midpoint of BC, so \\(CD = 14 ÷ 2 = 7\\) cm; the three medians meet at one point, so the median from C also passes through G."
      }
    ],
    "backward": "Extended here beyond Stage 8: the median and the centroid.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-ALTMED:d8-A",
        "description": "Chose \\(CD = 14\\) cm, and the median from C passes through G",
        "rootCause": "Altitude, Median and Side Confused (Lines in a Triangle Geometry) — Took CD as the whole side \\(BC = 14\\) cm; D is the midpoint of BC, so \\(CD = 14 ÷ 2 = 7\\) cm.",
        "remediation": "An altitude meets the opposite side at 90°; a median goes to the midpoint of the opposite side."
      },
      {
        "misconceptionId": "G7-OPPOSITE:d8-B",
        "description": "Chose \\(CD = 7\\) cm, and G is the midpoint of AD",
        "rootCause": "Opposite and Neighbouring Angles Confused (Crossing Lines) — Took the centroid G as the midpoint of the median AD; G is only where the medians cross, and it is not the midpoint of AD.",
        "remediation": "Where two lines cross, opposite angles are equal and neighbouring angles (sharing an arm on a straight line) add to 180°."
      },
      {
        "misconceptionId": "G7-ALTMED:d8-C",
        "description": "Chose \\(CD = 7\\) cm, and the median from C is perpendicular to AB",
        "rootCause": "Altitude, Median and Side Confused (Lines in a Triangle Geometry) — Took the median as perpendicular to the side it reaches; a median goes to the midpoint and need not meet AB at \\(90^{\\circ}\\).",
        "remediation": "An altitude meets the opposite side at 90°; a median goes to the midpoint of the opposite side."
      }
    ]
  },
  {
    "itemId": "d9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Parallel lines and a transversal",
    "question": "In triangle ABC, PQ ∥ BC through A, P nearer B. \\(\\angle PAB = 56^{\\circ}\\), \\(\\angle BAC = 41^{\\circ}\\). Find ∠ACB.",
    "options": [
      {
        "text": "\\(56^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(56^{\\circ}\\). Found \\(\\angle ABC = 56^{\\circ}\\) from the alternate angles and gave it as ∠ACB. That is the angle at B; the angle sum gives \\(\\angle ACB = 180 − 56 − 41 = 83^{\\circ}\\).",
        "misconceptionId": "G7-PARALLELPAIR:d9-A"
      },
      {
        "text": "\\(15^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(15^{\\circ}\\). Took ∠PAB and ∠ABC as co-interior, so \\(\\angle ABC = 180 − 56 = 124^{\\circ}\\), and then \\(180 − 124 − 41 = 15^{\\circ}\\). They are alternate angles, so \\(\\angle ABC = 56^{\\circ}\\) and \\(\\angle ACB = 180 − 56 − 41 = 83^{\\circ}\\).",
        "misconceptionId": "G7-PARALLELPAIR:d9-B"
      },
      {
        "text": "\\(97^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(97^{\\circ}\\). Added the two given angles, \\(56 + 41 = 97\\), and stopped. The angle sum of the triangle is \\(180^{\\circ}\\), so \\(\\angle ACB = 180 − 56 − 41 = 83^{\\circ}\\), with \\(\\angle ABC = 56^{\\circ}\\) from the alternate angles.",
        "misconceptionId": "G7-THIRDANGLE:d9-C"
      },
      {
        "text": "\\(83^{\\circ}\\)",
        "correct": true,
        "feedback": "Correct. PQ ∥ BC, so \\(\\angle ABC = \\angle PAB = 56^{\\circ}\\) (alternate angles); the angle sum of triangle ABC gives \\(\\angle ACB = 180 − 56 − 41 = 83^{\\circ}\\)."
      }
    ],
    "backward": "No Stage 7 source covers a chase from alternate angles to a triangle angle sum; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-PARALLELPAIR:d9-A",
        "description": "Chose \\(56^{\\circ}\\)",
        "rootCause": "Angle Pair Misnamed on Parallel Lines (Equal or Adding to 180) — Found \\(\\angle ABC = 56^{\\circ}\\) from the alternate angles and gave it as ∠ACB.",
        "remediation": "That is the angle at B; the angle sum gives \\(\\angle ACB = 180 − 56 − 41 = 83^{\\circ}\\)."
      },
      {
        "misconceptionId": "G7-PARALLELPAIR:d9-B",
        "description": "Chose \\(15^{\\circ}\\)",
        "rootCause": "Angle Pair Misnamed on Parallel Lines (Equal or Adding to 180) — Took ∠PAB and ∠ABC as co-interior, so \\(\\angle ABC = 180 − 56 = 124^{\\circ}\\), and then \\(180 − 124 − 41 = 15^{\\circ}\\).",
        "remediation": "They are alternate angles, so \\(\\angle ABC = 56^{\\circ}\\) and \\(\\angle ACB = 180 − 56 − 41 = 83^{\\circ}\\)."
      },
      {
        "misconceptionId": "G7-THIRDANGLE:d9-C",
        "description": "Chose \\(97^{\\circ}\\)",
        "rootCause": "Third Angle Not Taken From the Total (Angle Sum) — Added the two given angles, \\(56 + 41 = 97\\), and stopped.",
        "remediation": "The angle sum of the triangle is \\(180^{\\circ}\\), so \\(\\angle ACB = 180 − 56 − 41 = 83^{\\circ}\\), with \\(\\angle ABC = 56^{\\circ}\\) from the alternate angles."
      }
    ]
  },
  {
    "itemId": "d10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Congruent triangles",
    "question": "Which data does not prove triangle ABC ≅ triangle PQR?",
    "options": [
      {
        "text": "AB and PQ are \\(5\\) cm, BC and QR are \\(7\\) cm, AC and PR are \\(8\\) cm",
        "correct": false,
        "feedback": "Chose AB and PQ are \\(5\\) cm, BC and QR are \\(7\\) cm, AC and PR are \\(8\\) cm. Doubted three equal sides, but SSS always proves congruence, so this data is enough.",
        "misconceptionId": "G7-CONGRUENCE:d10-A"
      },
      {
        "text": "AB and PQ are \\(5\\) cm, BC and QR are \\(7\\) cm, ∠ABC and ∠PQR are \\(40^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose AB and PQ are \\(5\\) cm, BC and QR are \\(7\\) cm, ∠ABC and ∠PQR are \\(40^{\\circ}\\). Read ∠ABC as not between AB and BC, but the angle at B sits between them, so this is SAS and it proves congruence.",
        "misconceptionId": "G7-CONGRUENCE:d10-B"
      },
      {
        "text": "∠BAC and ∠QPR are \\(60^{\\circ}\\), AC and PR are \\(8\\) cm, BC and QR are \\(7\\) cm",
        "correct": true,
        "feedback": "Correct. The \\(60^{\\circ}\\) angle at A is not between AC and BC, so this is SSA: two sides and an angle that is not between them do not fix the triangle, so the data does not prove congruence."
      },
      {
        "text": "∠BAC and ∠QPR are \\(60^{\\circ}\\), AB and PQ are \\(5\\) cm, ∠ABC and ∠PQR are \\(70^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose ∠BAC and ∠QPR are \\(60^{\\circ}\\), AB and PQ are \\(5\\) cm, ∠ABC and ∠PQR are \\(70^{\\circ}\\). Doubted ASA because the side AB seemed not to touch both angles, but AB joins A and B, so this is ASA and it proves congruence.",
        "misconceptionId": "G7-CONGRUENCE:d10-D"
      }
    ],
    "backward": "Extended here beyond Stage 8: finding data that does not prove congruence.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-CONGRUENCE:d10-A",
        "description": "Chose AB and PQ are \\(5\\) cm, BC and QR are \\(7\\) cm, AC and PR are \\(8\\) cm",
        "rootCause": "Congruence Condition Misread (SSS, SAS, ASA, RHS Shape) — Doubted three equal sides, but SSS always proves congruence, so this data is enough.",
        "remediation": "SSS: three sides; SAS: two sides and the angle between them; ASA: two angles and the side between them; RHS: right angle, hypotenuse and a side. SSA and AAA do not prove congruence."
      },
      {
        "misconceptionId": "G7-CONGRUENCE:d10-B",
        "description": "Chose AB and PQ are \\(5\\) cm, BC and QR are \\(7\\) cm, ∠ABC and ∠PQR are \\(40^{\\circ}\\)",
        "rootCause": "Congruence Condition Misread (SSS, SAS, ASA, RHS Shape) — Read ∠ABC as not between AB and BC, but the angle at B sits between them, so this is SAS and it proves congruence.",
        "remediation": "SSS: three sides; SAS: two sides and the angle between them; ASA: two angles and the side between them; RHS: right angle, hypotenuse and a side. SSA and AAA do not prove congruence."
      },
      {
        "misconceptionId": "G7-CONGRUENCE:d10-D",
        "description": "Chose ∠BAC and ∠QPR are \\(60^{\\circ}\\), AB and PQ are \\(5\\) cm, ∠ABC and ∠PQR are \\(70^{\\circ}\\)",
        "rootCause": "Congruence Condition Misread (SSS, SAS, ASA, RHS Shape) — Doubted ASA because the side AB seemed not to touch both angles, but AB joins A and B, so this is ASA and it proves congruence.",
        "remediation": "SSS: three sides; SAS: two sides and the angle between them; ASA: two angles and the side between them; RHS: right angle, hypotenuse and a side. SSA and AAA do not prove congruence."
      }
    ]
  },
  {
    "itemId": "d11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Angles in a triangle",
    "question": "Find the angle marked \\(x\\).<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 308.914 324.663\" width=\"308.914\" height=\"324.663\" role=\"img\" aria-label=\"A triangle ABC; angles marked: 78° at A; AB and CA each marked with one tick; side BC is produced beyond C with the outside angle marked x. The figure is not drawn to scale.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A triangle ABC; angles marked: 78° at A; AB and CA each marked with one tick; side BC is produced beyond C with the outside angle marked x. The figure is not drawn to scale.</title>\n<polygon class=\"tri\" data-names=\"ABC\" points=\"75.803,250.982 231.803,250.982 108.237,98.391\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<line class=\"produce\" x1=\"108.237\" y1=\"98.391\" x2=\"77.149\" y2=\"60\" stroke=\"#4b3317\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<line class=\"tick\" x1=\"153.803\" y1=\"246.822\" x2=\"153.803\" y2=\"255.142\" stroke=\"#4b3317\" stroke-width=\"2\"/>\n<line class=\"tick\" x1=\"96.089\" y1=\"175.551\" x2=\"87.951\" y2=\"173.822\" stroke=\"#4b3317\" stroke-width=\"2\"/>\n<path class=\"angle-arc\" d=\"M 103.103 250.982 A 27.3 27.3 0 0 0 81.479 224.279\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2\"/>\n<text class=\"angle-label\" x=\"112.94\" y=\"220.909\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">78°</text>\n<path class=\"angle-arc\" d=\"M 91.057 77.175 A 27.3 27.3 0 0 0 102.561 125.094\" fill=\"none\" stroke=\"#051230\" stroke-width=\"2.4\" stroke-dasharray=\"7 4\"/>\n<text class=\"angle-label\" x=\"67.787\" y=\"108.102\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">x</text>\n<text class=\"vertex\" x=\"65.7\" y=\"259.163\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\">A</text>\n<text class=\"vertex\" x=\"243.214\" y=\"257.21\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\">B</text>\n<text class=\"vertex\" x=\"104.517\" y=\"85.935\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\">C</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(129^{\\circ}\\)",
        "correct": true,
        "feedback": "Correct. The ticks give AB equals AC, so ∠ACB is \\((180 − 78) ÷ 2 = 51^{\\circ}\\), and the marked angle is on a straight line with it: \\(180 − 51 = 129\\)."
      },
      {
        "text": "\\(51^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(51^{\\circ}\\). Found the base angle at C \\(((180 − 78) ÷ 2 = 51)\\) and stopped; the marked angle is outside the triangle, and \\(180 − 51 = 129\\).",
        "misconceptionId": "G7-THIRDANGLE:d11-B"
      },
      {
        "text": "\\(141^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(141^{\\circ}\\). Halved the apex \\((78 ÷ 2 = 39)\\) as the base angle and subtracted it from \\(180^{\\circ}\\) \\((180 − 39 = 141)\\); the base angle is \\((180 − 78) ÷ 2 = 51\\).",
        "misconceptionId": "G7-BISECT:d11-C"
      },
      {
        "text": "\\(102^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(102^{\\circ}\\). Subtracted the apex from \\(180^{\\circ}\\) \\((180 − 78 = 102)\\) and stopped, without sharing it between the two base angles or finding the outside angle; the outside angle is \\(129^{\\circ}\\).",
        "misconceptionId": "G7-THIRDANGLE:d11-D"
      }
    ],
    "backward": "No Stage 7 source covers an isosceles base angle joined to an exterior angle; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-THIRDANGLE:d11-B",
        "description": "Chose \\(51^{\\circ}\\)",
        "rootCause": "Third Angle Not Taken From the Total (Angle Sum) — Found the base angle at C \\(((180 − 78) ÷ 2 = 51)\\) and stopped; the marked angle is outside the triangle, and \\(180 − 51 = 129\\).",
        "remediation": "The angles of a triangle add to 180°: add the known angles, then take the total away from 180°."
      },
      {
        "misconceptionId": "G7-BISECT:d11-C",
        "description": "Chose \\(141^{\\circ}\\)",
        "rootCause": "Bisected Angle Halved or Doubled Wrongly (Angle Bisector) — Halved the apex \\((78 ÷ 2 = 39)\\) as the base angle and subtracted it from \\(180^{\\circ}\\) \\((180 − 39 = 141)\\); the base angle is \\((180 − 78) ÷ 2 = 51\\).",
        "remediation": "A bisector splits an angle into two equal halves: half = whole ÷ 2, and whole = half × 2. Check which one the question gives and which it asks for."
      },
      {
        "misconceptionId": "G7-THIRDANGLE:d11-D",
        "description": "Chose \\(102^{\\circ}\\)",
        "rootCause": "Third Angle Not Taken From the Total (Angle Sum) — Subtracted the apex from \\(180^{\\circ}\\) \\((180 − 78 = 102)\\) and stopped, without sharing it between the two base angles or finding the outside angle; the outside angle is \\(129^{\\circ}\\).",
        "remediation": "The angles of a triangle add to 180°: add the known angles, then take the total away from 180°."
      }
    ]
  },
  {
    "itemId": "d12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Constructions",
    "question": "Dev says any three lengths build a triangle. Which data disproves this?",
    "options": [
      {
        "text": "\\(AB = 6\\) cm, \\(BC = 7\\) cm, \\(CA = 12\\) cm",
        "correct": false,
        "feedback": "Chose \\(AB = 6\\) cm, \\(BC = 7\\) cm, \\(CA = 12\\) cm. Compared \\(6 + 7 = 13\\) with \\(12\\) the wrong way round; the two shorter sides must be MORE than the longest, and \\(13\\) is more than \\(12\\), so a triangle exists.",
        "misconceptionId": "G7-TRIINEQ:d12-A"
      },
      {
        "text": "\\(AB = 9\\) cm, \\(BC = 4\\) cm, \\(CA = 16\\) cm",
        "correct": true,
        "feedback": "Correct. The two shorter sides give \\(9 + 4 = 13\\), which is less than \\(16\\), so the arcs cannot meet and no triangle exists."
      },
      {
        "text": "\\(AB = 5\\) cm, \\(BC = 12\\) cm, \\(CA = 13\\) cm",
        "correct": false,
        "feedback": "Chose \\(AB = 5\\) cm, \\(BC = 12\\) cm, \\(CA = 13\\) cm. Judged the sides too different, \\(12 − 5 = 7\\); the test is the sum, and \\(5 + 12 = 17\\) is more than \\(13\\), so a triangle exists.",
        "misconceptionId": "G7-ANGLESUM:d12-C"
      },
      {
        "text": "\\(AB = 9\\) cm, \\(BC = 9\\) cm, \\(CA = 9\\) cm",
        "correct": false,
        "feedback": "Chose \\(AB = 9\\) cm, \\(BC = 9\\) cm, \\(CA = 9\\) cm. Doubted equal lengths; \\(9 + 9 = 18\\) is more than \\(9\\), so the arcs meet and an equilateral triangle exists.",
        "misconceptionId": "G7-CONSTRUCT:d12-D"
      }
    ],
    "backward": "Extended here beyond Stage 8: a counterexample to every three lengths forming a triangle.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-TRIINEQ:d12-A",
        "description": "Chose \\(AB = 6\\) cm, \\(BC = 7\\) cm, \\(CA = 12\\) cm",
        "rootCause": "Triangle Side Rule Misapplied (Two Shorter Sides Must Total More) — Compared \\(6 + 7 = 13\\) with \\(12\\) the wrong way round; the two shorter sides must be MORE than the longest, and \\(13\\) is more than \\(12\\), so a triangle exists.",
        "remediation": "Three lengths make a triangle only if the two shorter ones add to more than the longest. The third side lies between the difference and the sum of the other two."
      },
      {
        "misconceptionId": "G7-ANGLESUM:d12-C",
        "description": "Chose \\(AB = 5\\) cm, \\(BC = 12\\) cm, \\(CA = 13\\) cm",
        "rootCause": "Angle Total Used Wrongly (Line, Point, Triangle, Quadrilateral) — Judged the sides too different, \\(12 − 5 = 7\\); the test is the sum, and \\(5 + 12 = 17\\) is more than \\(13\\), so a triangle exists.",
        "remediation": "Angles on a straight line add to 180°, round a point to 360°, in a triangle to 180° and in a quadrilateral to 360°. Take every given angle off the right total."
      },
      {
        "misconceptionId": "G7-CONSTRUCT:d12-D",
        "description": "Chose \\(AB = 9\\) cm, \\(BC = 9\\) cm, \\(CA = 9\\) cm",
        "rootCause": "Construction Step Misused (Compass Arcs on an Angle) — Doubted equal lengths; \\(9 + 9 = 18\\) is more than \\(9\\), so the arcs meet and an equilateral triangle exists.",
        "remediation": "The compass point stays on the centre and the setting is the distance to the pencil. Equal arcs from both ends of a segment give 60°; wider equal arcs from two marks give a perpendicular or a bisector."
      }
    ]
  },
  {
    "itemId": "d13",
    "order": 13,
    "cluster": "C1",
    "clusterName": "Angle pairs and angles on a line",
    "question": "An angle is \\(20^{\\circ}\\) more than its complement. Find the angle.",
    "options": [
      {
        "text": "\\(35^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(35^{\\circ}\\). Found the complement \\((90 − 55 = 35)\\) and gave it instead of the angle itself; the angle is \\(20\\) more than its complement, \\(35 + 20 = 55\\).",
        "misconceptionId": "G7-COMPSUPP:d13-A"
      },
      {
        "text": "\\(100^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(100^{\\circ}\\). Made the angle and its complement add to \\(180^{\\circ}\\) \\((2 × 100 = 180 + 20)\\), as for a supplement; a complement pair adds to \\(90^{\\circ}\\), so \\(2 × 55 = 90 + 20\\).",
        "misconceptionId": "G7-COMPSUPP:d13-B"
      },
      {
        "text": "\\(55^{\\circ}\\)",
        "correct": true,
        "feedback": "Correct. Call the complement \\(x\\)°, so the angle is \\((x + 20)\\)° and \\(x + (x + 20) = 90\\), giving \\(2x = 70\\) and \\(x = 35\\); the angle is \\(35 + 20 = 55^{\\circ}\\)."
      },
      {
        "text": "\\(45^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(45^{\\circ}\\). Halved the total \\((90 ÷ 2 = 45)\\) and ignored the \\(20\\); the two angles differ by \\(20\\), so the larger sits half of that, \\(10\\), above \\(45\\), and \\(45 + 10 = 55\\).",
        "misconceptionId": "G7-BISECT:d13-D"
      }
    ],
    "backward": "No Stage 7 source covers finding an angle from its comparison with its complement; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-COMPSUPP:d13-A",
        "description": "Chose \\(35^{\\circ}\\)",
        "rootCause": "Complementary and Supplementary Angles Confused — Found the complement \\((90 − 55 = 35)\\) and gave it instead of the angle itself; the angle is \\(20\\) more than its complement, \\(35 + 20 = 55\\).",
        "remediation": "Complementary angles add to 90°; supplementary angles (and angles on a straight line) add to 180°."
      },
      {
        "misconceptionId": "G7-COMPSUPP:d13-B",
        "description": "Chose \\(100^{\\circ}\\)",
        "rootCause": "Complementary and Supplementary Angles Confused — Made the angle and its complement add to \\(180^{\\circ}\\) \\((2 × 100 = 180 + 20)\\), as for a supplement; a complement pair adds to \\(90^{\\circ}\\), so \\(2 × 55 = 90 + 20\\).",
        "remediation": "Complementary angles add to 90°; supplementary angles (and angles on a straight line) add to 180°."
      },
      {
        "misconceptionId": "G7-BISECT:d13-D",
        "description": "Chose \\(45^{\\circ}\\)",
        "rootCause": "Bisected Angle Halved or Doubled Wrongly (Angle Bisector) — Halved the total \\((90 ÷ 2 = 45)\\) and ignored the \\(20\\); the two angles differ by \\(20\\), so the larger sits half of that, \\(10\\), above \\(45\\), and \\(45 + 10 = 55\\).",
        "remediation": "A bisector splits an angle into two equal halves: half = whole ÷ 2, and whole = half × 2. Check which one the question gives and which it asks for."
      }
    ]
  },
  {
    "itemId": "d14",
    "order": 14,
    "cluster": "C4",
    "clusterName": "Sides, altitudes and medians",
    "question": "An isosceles triangle has two sides \\(3\\) cm and \\(10\\) cm. Find the third side.",
    "options": [
      {
        "text": "\\(3\\) cm",
        "correct": false,
        "feedback": "Chose \\(3\\) cm. Repeated the short side (\\(3\\) cm, \\(3\\) cm, \\(10\\) cm) without testing it; \\(3 + 3 = 6\\) is not greater than \\(10\\), so those sides cannot meet.",
        "misconceptionId": "G7-OPPOSITE:d14-A"
      },
      {
        "text": "\\(10\\) cm",
        "correct": true,
        "feedback": "Correct. The third side is \\(3\\) cm or \\(10\\) cm; \\(3 + 3 = 6\\) is not greater than \\(10\\), so \\(3\\) fails, and \\(3 + 10 = 13\\) is greater than \\(10\\), so \\(10\\) works."
      },
      {
        "text": "\\(13\\) cm",
        "correct": false,
        "feedback": "Chose \\(13\\) cm. Added the two sides \\((3 + 10 = 13)\\) and used the total as the third side; an isosceles triangle needs the third side to equal \\(3\\) cm or \\(10\\) cm, and \\(13\\) equals neither.",
        "misconceptionId": "G7-ANGLESUM:d14-C"
      },
      {
        "text": "\\(7\\) cm",
        "correct": false,
        "feedback": "Chose \\(7\\) cm. Subtracted the sides \\((10 − 3 = 7)\\) and used the difference as the third side; \\(7\\) equals neither given side, so the triangle would not be isosceles.",
        "misconceptionId": "G7-ANGLESUM:d14-D"
      }
    ],
    "backward": "Extended here beyond Stage 8: the range of the third side.",
    "forward": "Level 4 D2 uses the same sum test again.",
    "misconceptions": [
      {
        "misconceptionId": "G7-OPPOSITE:d14-A",
        "description": "Chose \\(3\\) cm",
        "rootCause": "Opposite and Neighbouring Angles Confused (Crossing Lines) — Repeated the short side (\\(3\\) cm, \\(3\\) cm, \\(10\\) cm) without testing it; \\(3 + 3 = 6\\) is not greater than \\(10\\), so those sides cannot meet.",
        "remediation": "Where two lines cross, opposite angles are equal and neighbouring angles (sharing an arm on a straight line) add to 180°."
      },
      {
        "misconceptionId": "G7-ANGLESUM:d14-C",
        "description": "Chose \\(13\\) cm",
        "rootCause": "Angle Total Used Wrongly (Line, Point, Triangle, Quadrilateral) — Added the two sides \\((3 + 10 = 13)\\) and used the total as the third side; an isosceles triangle needs the third side to equal \\(3\\) cm or \\(10\\) cm, and \\(13\\) equals neither.",
        "remediation": "Angles on a straight line add to 180°, round a point to 360°, in a triangle to 180° and in a quadrilateral to 360°. Take every given angle off the right total."
      },
      {
        "misconceptionId": "G7-ANGLESUM:d14-D",
        "description": "Chose \\(7\\) cm",
        "rootCause": "Angle Total Used Wrongly (Line, Point, Triangle, Quadrilateral) — Subtracted the sides \\((10 − 3 = 7)\\) and used the difference as the third side; \\(7\\) equals neither given side, so the triangle would not be isosceles.",
        "remediation": "Angles on a straight line add to 180°, round a point to 360°, in a triangle to 180° and in a quadrilateral to 360°. Take every given angle off the right total."
      }
    ]
  },
  {
    "itemId": "d15",
    "order": 15,
    "cluster": "C2",
    "clusterName": "Parallel lines and a transversal",
    "question": "AB ∥ CD. Find the size of each marked angle.<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 342.874 250.586\" width=\"342.874\" height=\"250.586\" role=\"img\" aria-label=\"Two parallel lines, each marked with a single arrow, are cut by a straight line at P on the upper parallel and Q on the lower; marked: (3x − 4)° upper left at P; (x + 36)° lower right at Q. The figure is not drawn to scale.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>Two parallel lines, each marked with a single arrow, are cut by a straight line at P on the upper parallel and Q on the lower; marked: (3x − 4)° upper left at P; (x + 36)° lower right at Q. The figure is not drawn to scale.</title>\n<line class=\"ray\" x1=\"104.928\" y1=\"96.693\" x2=\"276.528\" y2=\"96.693\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"66.346\" y1=\"153.893\" x2=\"237.946\" y2=\"153.893\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"130.337\" y1=\"186.226\" x2=\"212.536\" y2=\"64.361\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<path class=\"par-mark\" d=\"M 184.113 92.56 L 190.728 96.693 L 184.113 100.827\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/>\n<path class=\"par-mark\" d=\"M 145.531 149.76 L 152.146 153.893 L 145.531 158.027\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/>\n<path class=\"angle-arc\" d=\"M 218.028 96.693 A 27.3 27.3 0 0 0 205.994 74.06\" fill=\"none\" stroke=\"#051230\" stroke-width=\"2.4\" stroke-dasharray=\"7 4\"/>\n<text class=\"angle-label\" x=\"249.394\" y=\"65.5\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">(3x − 4)°</text>\n<path class=\"angle-arc\" d=\"M 124.846 153.893 A 27.3 27.3 0 0 0 136.88 176.526\" fill=\"none\" stroke=\"#051230\" stroke-width=\"2.4\" stroke-dasharray=\"7 4\"/>\n<text class=\"angle-label\" x=\"93.48\" y=\"185.086\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">(x + 36)°</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(56^{\\circ}\\)",
        "correct": true,
        "feedback": "Correct. The angle vertically opposite \\(3x − 4\\) corresponds to \\(x + 36\\), so the two are equal: \\(3x − 4 = x + 36\\), \\(2x = 40\\), \\(x = 20\\), and each angle is \\(20 + 36 = 56^{\\circ}\\)."
      },
      {
        "text": "\\(20^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(20^{\\circ}\\). Found \\(x = 20\\) and gave it as the angle. \\(x\\) is only the letter; each marked angle is \\(3 × 20 − 4 = 56^{\\circ}\\), and \\(20 + 36 = 56^{\\circ}\\) too.",
        "misconceptionId": "G7-XNOTANGLE:d15-B"
      },
      {
        "text": "\\(52^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(52^{\\circ}\\). Moved the \\(−4\\) across with the wrong sign, \\(3x = x + 32\\), so \\(x = 16\\) and \\(x + 36 = 52\\). Adding \\(4\\) to both sides gives \\(3x = x + 40\\), so \\(x = 20\\) and each angle is \\(56^{\\circ}\\).",
        "misconceptionId": "G7-SIGN:d15-C"
      },
      {
        "text": "\\(107^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(107^{\\circ}\\). Took the two marked angles as adding to \\(180^{\\circ}\\): \\(4x + 32 = 180\\), so \\(x = 37\\) and \\(3x − 4 = 107\\). The angle opposite one marked angle corresponds to the other, so they are equal: \\(3x − 4 = x + 36\\) gives \\(x = 20\\) and \\(56^{\\circ}\\).",
        "misconceptionId": "G7-OPPOSITE:d15-D"
      }
    ],
    "backward": "No Stage 7 source covers a chase through vertically opposite and corresponding angles with an equation in \\(x\\); new at Stage 8.",
    "forward": "Level 4 D19 chases two linked angles through the same facts.",
    "misconceptions": [
      {
        "misconceptionId": "G7-XNOTANGLE:d15-B",
        "description": "Chose \\(20^{\\circ}\\)",
        "rootCause": "Wrong Value Reported (Solved for x Only) — Found \\(x = 20\\) and gave it as the angle.",
        "remediation": "\\(x\\) is only the letter; each marked angle is \\(3 × 20 − 4 = 56^{\\circ}\\), and \\(20 + 36 = 56^{\\circ}\\) too."
      },
      {
        "misconceptionId": "G7-SIGN:d15-C",
        "description": "Chose \\(52^{\\circ}\\)",
        "rootCause": "Sign Error (Negative Numbers) — Moved the \\(−4\\) across with the wrong sign, \\(3x = x + 32\\), so \\(x = 16\\) and \\(x + 36 = 52\\).",
        "remediation": "Adding \\(4\\) to both sides gives \\(3x = x + 40\\), so \\(x = 20\\) and each angle is \\(56^{\\circ}\\)."
      },
      {
        "misconceptionId": "G7-OPPOSITE:d15-D",
        "description": "Chose \\(107^{\\circ}\\)",
        "rootCause": "Opposite and Neighbouring Angles Confused (Crossing Lines) — Took the two marked angles as adding to \\(180^{\\circ}\\): \\(4x + 32 = 180\\), so \\(x = 37\\) and \\(3x − 4 = 107\\).",
        "remediation": "The angle opposite one marked angle corresponds to the other, so they are equal: \\(3x − 4 = x + 36\\) gives \\(x = 20\\) and \\(56^{\\circ}\\)."
      }
    ]
  },
  {
    "itemId": "d16",
    "order": 16,
    "cluster": "C5",
    "clusterName": "Congruent triangles",
    "question": "triangle ABC ≅ triangle QRP. Find the perimeter of triangle ABC.<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 491.748 301.02\" width=\"491.748\" height=\"301.02\" role=\"img\" aria-label=\"Two triangles side by side, the first on the left: triangle ABC; sides labelled: AB is (2x + 1) cm; the second on the right: triangle QRP; sides labelled: QR is (x + 5) cm; PQ is (3x − 4) cm; RP is 7 cm. The figure is not drawn to scale.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>Two triangles side by side, the first on the left: triangle ABC; sides labelled: AB is (2x + 1) cm; the second on the right: triangle QRP; sides labelled: QR is (x + 5) cm; PQ is (3x − 4) cm; RP is 7 cm. The figure is not drawn to scale.</title>\n<polygon class=\"tri\" data-names=\"ABC\" points=\"77.703,215.72 233.703,215.72 170.147,112.364\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<polygon class=\"tri\" data-names=\"QRP\" points=\"309.918,215.72 410.193,96.217 290.165,78.468\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<text class=\"side-label\" x=\"155.703\" y=\"235.52\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">(2x + 1) cm</text>\n<text class=\"vertex\" x=\"65.7\" y=\"220.713\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\">A</text>\n<text class=\"vertex\" x=\"245.465\" y=\"221.257\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\">B</text>\n<text class=\"vertex\" x=\"171.947\" y=\"99.489\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\">C</text>\n<text class=\"side-label\" x=\"395.178\" y=\"185.44\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">(x + 5) cm</text>\n<text class=\"side-label\" x=\"245.169\" y=\"154.991\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">(3x − 4) cm</text>\n<text class=\"side-label\" x=\"353.409\" y=\"65.5\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">7 cm</text>\n<text class=\"vertex\" x=\"306.028\" y=\"228.124\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\">Q</text>\n<text class=\"vertex\" x=\"421.995\" y=\"90.766\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\">R</text>\n<text class=\"vertex\" x=\"281.459\" y=\"68.813\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\">P</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(28\\) cm",
        "correct": false,
        "feedback": "Chose \\(28\\) cm. Equated AB with PQ, \\(2x + 1 = 3x − 4\\), so \\(x = 5\\); then AB is \\(11\\), CA is \\(10\\) and BC is \\(7\\), which add to \\(28\\), but AB pairs with QR, not PQ.",
        "misconceptionId": "G7-PAIRS:d16-A"
      },
      {
        "text": "\\(27\\) cm",
        "correct": false,
        "feedback": "Chose \\(27\\) cm. Found that AB is \\(9\\) and tripled it, \\(3 × 9 = 27\\), treating the triangle as equilateral, but the sides are \\(9\\), \\(7\\) and \\(8\\).",
        "misconceptionId": "G7-ANGLESUM:d16-B"
      },
      {
        "text": "\\(16\\) cm",
        "correct": false,
        "feedback": "Chose \\(16\\) cm. Added only AB and BC, \\(9 + 7 = 16\\), leaving out the side CA; a perimeter needs all three sides.",
        "misconceptionId": "G7-INCOMPLETE:d16-C"
      },
      {
        "text": "\\(24\\) cm",
        "correct": true,
        "feedback": "Correct. A pairs with Q and B with R, so AB equals QR: \\(2x + 1 = x + 5\\) gives \\(x = 4\\); AB is \\(9\\), CA is \\(3x − 4\\), which is \\(8\\), BC is \\(7\\), and \\(9 + 8 + 7 = 24\\) cm."
      }
    ],
    "backward": "Congruent shapes have equal corresponding sides and angles, from Stage 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-PAIRS:d16-A",
        "description": "Chose \\(28\\) cm",
        "rootCause": "Adding in a Good Order Not Used (Method Choice) — Equated AB with PQ, \\(2x + 1 = 3x − 4\\), so \\(x = 5\\); then AB is \\(11\\), CA is \\(10\\) and BC is \\(7\\), which add to \\(28\\), but AB pairs with QR, not PQ.",
        "remediation": "Look for numbers that make 10 or 100 together and add those first; pick the method that suits the numbers."
      },
      {
        "misconceptionId": "G7-ANGLESUM:d16-B",
        "description": "Chose \\(27\\) cm",
        "rootCause": "Angle Total Used Wrongly (Line, Point, Triangle, Quadrilateral) — Found that AB is \\(9\\) and tripled it, \\(3 × 9 = 27\\), treating the triangle as equilateral, but the sides are \\(9\\), \\(7\\) and \\(8\\).",
        "remediation": "Angles on a straight line add to 180°, round a point to 360°, in a triangle to 180° and in a quadrilateral to 360°. Take every given angle off the right total."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:d16-C",
        "description": "Chose \\(16\\) cm",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Added only AB and BC, \\(9 + 7 = 16\\), leaving out the side CA; a perimeter needs all three sides.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "d17",
    "order": 17,
    "cluster": "C3",
    "clusterName": "Angles in a triangle",
    "question": "DE ∥ BC, D on AB, E on AC. ∠ADE is \\(63^{\\circ}\\), ∠ACB is \\(66^{\\circ}\\). Find ∠BAC.",
    "options": [
      {
        "text": "\\(51^{\\circ}\\)",
        "correct": true,
        "feedback": "Correct. DE ∥ BC, so ∠ABC and ∠ADE are equal corresponding angles, both \\(63^{\\circ}\\), and ∠BAC is \\(180 − 63 − 66 = 51^{\\circ}\\)."
      },
      {
        "text": "\\(63^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(63^{\\circ}\\). Gave ∠ADE \\((63^{\\circ})\\) as the answer; ∠ADE is not at A, it only equals ∠ABC (corresponding angles), and ∠BAC is \\(180 − 63 − 66 = 51\\).",
        "misconceptionId": "G7-PARALLELPAIR:d17-B"
      },
      {
        "text": "\\(129^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(129^{\\circ}\\). Added ∠ABC (equal to ∠ADE, \\(63^{\\circ}\\)) and ∠ACB \\((66^{\\circ})\\) and stopped; ∠BAC is what is left of \\(180^{\\circ}\\): \\(180 − 129 = 51\\).",
        "misconceptionId": "G7-THIRDANGLE:d17-C"
      },
      {
        "text": "\\(114^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(114^{\\circ}\\). Used ∠ACB only \\((180 − 66 = 114)\\) and never used ∠ADE; the \\(63^{\\circ}\\) angle ∠ABC also comes off, \\(180 − 63 − 66 = 51\\).",
        "misconceptionId": "G7-INCOMPLETE:d17-D"
      }
    ],
    "backward": "No Stage 7 source covers corresponding angles joined to the angle sum; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-PARALLELPAIR:d17-B",
        "description": "Chose \\(63^{\\circ}\\)",
        "rootCause": "Angle Pair Misnamed on Parallel Lines (Equal or Adding to 180) — Gave ∠ADE \\((63^{\\circ})\\) as the answer; ∠ADE is not at A, it only equals ∠ABC (corresponding angles), and ∠BAC is \\(180 − 63 − 66 = 51\\).",
        "remediation": "On parallel lines, alternate and corresponding angles are equal; co-interior angles add to 180°."
      },
      {
        "misconceptionId": "G7-THIRDANGLE:d17-C",
        "description": "Chose \\(129^{\\circ}\\)",
        "rootCause": "Third Angle Not Taken From the Total (Angle Sum) — Added ∠ABC (equal to ∠ADE, \\(63^{\\circ}\\)) and ∠ACB \\((66^{\\circ})\\) and stopped; ∠BAC is what is left of \\(180^{\\circ}\\): \\(180 − 129 = 51\\).",
        "remediation": "The angles of a triangle add to 180°: add the known angles, then take the total away from 180°."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:d17-D",
        "description": "Chose \\(114^{\\circ}\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Used ∠ACB only \\((180 − 66 = 114)\\) and never used ∠ADE; the \\(63^{\\circ}\\) angle ∠ABC also comes off, \\(180 − 63 − 66 = 51\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "d18",
    "order": 18,
    "cluster": "C6",
    "clusterName": "Constructions",
    "question": "\\(AB = 9\\) cm, \\(BC = 5\\) cm. Arcs for \\(CA = x\\) cm meet when \\(x\\) is",
    "options": [
      {
        "text": "more than \\(5\\) cm and less than \\(9\\) cm",
        "correct": false,
        "feedback": "Chose more than \\(5\\) cm and less than \\(9\\) cm. Used the two given lengths as the limits; the limits come from their sum and difference, not from the lengths themselves.",
        "misconceptionId": "G7-TRIINEQ:d18-A"
      },
      {
        "text": "more than \\(14\\) cm",
        "correct": false,
        "feedback": "Chose more than \\(14\\) cm. Added the two sides, \\(9 + 5 = 14\\), and made \\(14\\) the smallest value; \\(14\\) is the largest, because CA must be less than \\(9 + 5\\).",
        "misconceptionId": "G7-TRIINEQ:d18-B"
      },
      {
        "text": "less than \\(4\\) cm",
        "correct": false,
        "feedback": "Chose less than \\(4\\) cm. Subtracted the sides, \\(9 − 5 = 4\\), and made \\(4\\) the largest value; \\(4\\) is the smallest, because CA must be more than \\(9 − 5\\).",
        "misconceptionId": "G7-TRIINEQ:d18-C"
      },
      {
        "text": "more than \\(4\\) cm and less than \\(14\\) cm",
        "correct": true,
        "feedback": "Correct. CA must be more than \\(9 − 5 = 4\\) and less than \\(9 + 5 = 14\\), or the arcs miss or only touch."
      }
    ],
    "backward": "Extended here beyond Stage 8: the range of the third side for an SSS construction.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-TRIINEQ:d18-A",
        "description": "Chose more than \\(5\\) cm and less than \\(9\\) cm",
        "rootCause": "Triangle Side Rule Misapplied (Two Shorter Sides Must Total More) — Used the two given lengths as the limits; the limits come from their sum and difference, not from the lengths themselves.",
        "remediation": "Three lengths make a triangle only if the two shorter ones add to more than the longest. The third side lies between the difference and the sum of the other two."
      },
      {
        "misconceptionId": "G7-TRIINEQ:d18-B",
        "description": "Chose more than \\(14\\) cm",
        "rootCause": "Triangle Side Rule Misapplied (Two Shorter Sides Must Total More) — Added the two sides, \\(9 + 5 = 14\\), and made \\(14\\) the smallest value; \\(14\\) is the largest, because CA must be less than \\(9 + 5\\).",
        "remediation": "Three lengths make a triangle only if the two shorter ones add to more than the longest. The third side lies between the difference and the sum of the other two."
      },
      {
        "misconceptionId": "G7-TRIINEQ:d18-C",
        "description": "Chose less than \\(4\\) cm",
        "rootCause": "Triangle Side Rule Misapplied (Two Shorter Sides Must Total More) — Subtracted the sides, \\(9 − 5 = 4\\), and made \\(4\\) the largest value; \\(4\\) is the smallest, because CA must be more than \\(9 − 5\\).",
        "remediation": "Three lengths make a triangle only if the two shorter ones add to more than the longest. The third side lies between the difference and the sum of the other two."
      }
    ]
  },
  {
    "itemId": "d19",
    "order": 19,
    "cluster": "C1",
    "clusterName": "Angle pairs and angles on a line",
    "question": "Find the angle opposite the one marked \\((2x + 15)\\)°.<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 289.315 266.097\" width=\"289.315\" height=\"266.097\" role=\"img\" aria-label=\"Two straight lines cross at one point, the second sloping up to the right; marked: (x + 15)° to the right of the crossing; (2x + 15)° above the crossing. The figure is not drawn to scale.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>Two straight lines cross at one point, the second sloping up to the right; marked: (x + 15)° to the right of the crossing; (2x + 15)° above the crossing. The figure is not drawn to scale.</title>\n<line class=\"ray\" x1=\"60\" y1=\"133.048\" x2=\"221.2\" y2=\"133.048\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"106.537\" y1=\"206.097\" x2=\"174.663\" y2=\"60\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<path class=\"angle-arc\" d=\"M 167.9 133.048 A 27.3 27.3 0 0 0 152.137 108.306\" fill=\"none\" stroke=\"#051230\" stroke-width=\"2.4\" stroke-dasharray=\"7 4\"/>\n<text class=\"angle-label\" x=\"195.835\" y=\"97.86\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">(x + 15)°</text>\n<path class=\"angle-arc\" d=\"M 152.137 108.306 A 27.3 27.3 0 0 0 113.3 133.048\" fill=\"none\" stroke=\"#051230\" stroke-width=\"2.4\" stroke-dasharray=\"7 4\"/>\n<text class=\"angle-label\" x=\"108.8\" y=\"83.133\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">(2x + 15)°</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(65^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(65^{\\circ}\\). Found \\(x = 50\\) but gave the other marked angle, \\(x + 15 = 65\\), which lies next to the one marked \\((2x + 15)\\)°; the angle opposite is equal to the marked one, \\(2 × 50 + 15 = 115\\).",
        "misconceptionId": "G7-OPPOSITE:d19-A"
      },
      {
        "text": "\\(115^{\\circ}\\)",
        "correct": true,
        "feedback": "Correct. The marked angles lie on a line: \\(x + 15 + 2x + 15 = 180\\), so \\(3x = 150\\) and \\(x = 50\\). The marked angle is \\(2 × 50 + 15 = 115^{\\circ}\\), and the angle opposite it is equal."
      },
      {
        "text": "\\(135^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(135^{\\circ}\\). Dropped the constants when adding the angles (\\(x + 2x = 180\\), so \\(x = 60\\)) and put \\(x = 60\\) into \\(2x + 15 = 135\\); the constants add to \\(15 + 15 = 30\\), so \\(3x + 30 = 180\\) and \\(x = 50\\).",
        "misconceptionId": "G7-CONSTDROP:d19-C"
      },
      {
        "text": "\\(55^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(55^{\\circ}\\). Made the marked angles add to \\(90^{\\circ}\\) (\\(3x + 30 = 90\\), so \\(x = 20\\)) instead of \\(180^{\\circ}\\), and put \\(x = 20\\) into \\(2x + 15 = 55\\); neighbours on a line add to \\(180^{\\circ}\\), so \\(3x + 30 = 180\\) and \\(x = 50\\).",
        "misconceptionId": "G7-OPPOSITE:d19-D"
      }
    ],
    "backward": "Angles on parallel lines, transversals and intersecting lines, from Stage 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-OPPOSITE:d19-A",
        "description": "Chose \\(65^{\\circ}\\)",
        "rootCause": "Opposite and Neighbouring Angles Confused (Crossing Lines) — Found \\(x = 50\\) but gave the other marked angle, \\(x + 15 = 65\\), which lies next to the one marked \\((2x + 15)\\)°; the angle opposite is equal to the marked one, \\(2 × 50 + 15 = 115\\).",
        "remediation": "Where two lines cross, opposite angles are equal and neighbouring angles (sharing an arm on a straight line) add to 180°."
      },
      {
        "misconceptionId": "G7-CONSTDROP:d19-C",
        "description": "Chose \\(135^{\\circ}\\)",
        "rootCause": "Terms Ignored When Collecting (Constants Dropped) — Dropped the constants when adding the angles (\\(x + 2x = 180\\), so \\(x = 60\\)) and put \\(x = 60\\) into \\(2x + 15 = 135\\); the constants add to \\(15 + 15 = 30\\), so \\(3x + 30 = 180\\) and \\(x = 50\\).",
        "remediation": "Collect the x terms and the number terms separately; then undo each operation, dividing at the end."
      },
      {
        "misconceptionId": "G7-OPPOSITE:d19-D",
        "description": "Chose \\(55^{\\circ}\\)",
        "rootCause": "Opposite and Neighbouring Angles Confused (Crossing Lines) — Made the marked angles add to \\(90^{\\circ}\\) (\\(3x + 30 = 90\\), so \\(x = 20\\)) instead of \\(180^{\\circ}\\), and put \\(x = 20\\) into \\(2x + 15 = 55\\); neighbours on a line add to \\(180^{\\circ}\\), so \\(3x + 30 = 180\\) and \\(x = 50\\).",
        "remediation": "Where two lines cross, opposite angles are equal and neighbouring angles (sharing an arm on a straight line) add to 180°."
      }
    ]
  },
  {
    "itemId": "d20",
    "order": 20,
    "cluster": "C4",
    "clusterName": "Sides, altitudes and medians",
    "question": "Can \\(5\\) cm, \\(8\\) cm and \\(14\\) cm form a triangle? Which step is first wrong? Step 1: The longest side is \\(14\\) cm. Step 2: The other two sides add to \\(5 + 8 = 13\\). Step 3: \\(13\\) is less than \\(14\\), so a triangle can be formed.",
    "options": [
      {
        "text": "Step 1: the longest side is \\(14\\) cm",
        "correct": false,
        "feedback": "Chose Step 1: the longest side is \\(14\\) cm. Treated the first side listed (\\(5\\) cm) as the one to beat; the side to beat is the longest, \\(14\\) cm, so Step 1 is right.",
        "misconceptionId": "G7-STEP:d20-A"
      },
      {
        "text": "Step 2: \\(5 + 8 = 13\\)",
        "correct": false,
        "feedback": "Chose Step 2: \\(5 + 8 = 13\\). Re-added with the longest side included \\((5 + 8 + 14 = 27)\\); the test uses only the two shorter sides, so \\(5 + 8 = 13\\) is right.",
        "misconceptionId": "G7-TRIINEQ:d20-B"
      },
      {
        "text": "Step 3: \\(13\\) is less than \\(14\\), so a triangle can be formed",
        "correct": true,
        "feedback": "Correct. \\(13\\) is less than \\(14\\), so the two shorter sides cannot meet and no triangle can be formed; Step 3 reaches the opposite verdict."
      },
      {
        "text": "No step is wrong: \\(13\\) is less than \\(14\\)",
        "correct": false,
        "feedback": "Chose No step is wrong: \\(13\\) is less than \\(14\\). Accepted the rule that the two shorter sides may total LESS than the longest; they must total more than \\(14\\), and \\(13\\) does not, so Step 3 is wrong.",
        "misconceptionId": "G7-STEP:d20-D"
      }
    ],
    "backward": "Extended here beyond Stage 8: the first wrong step in a triangle test.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-STEP:d20-A",
        "description": "Chose Step 1: the longest side is \\(14\\) cm",
        "rootCause": "Error Location Misidentified — Treated the first side listed (\\(5\\) cm) as the one to beat; the side to beat is the longest, \\(14\\) cm, so Step 1 is right.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G7-TRIINEQ:d20-B",
        "description": "Chose Step 2: \\(5 + 8 = 13\\)",
        "rootCause": "Triangle Side Rule Misapplied (Two Shorter Sides Must Total More) — Re-added with the longest side included \\((5 + 8 + 14 = 27)\\); the test uses only the two shorter sides, so \\(5 + 8 = 13\\) is right.",
        "remediation": "Three lengths make a triangle only if the two shorter ones add to more than the longest. The third side lies between the difference and the sum of the other two."
      },
      {
        "misconceptionId": "G7-STEP:d20-D",
        "description": "Chose No step is wrong: \\(13\\) is less than \\(14\\)",
        "rootCause": "Error Location Misidentified — Accepted the rule that the two shorter sides may total LESS than the longest; they must total more than \\(14\\), and \\(13\\) does not, so Step 3 is wrong.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      }
    ]
  },
  {
    "itemId": "d21",
    "order": 21,
    "cluster": "C2",
    "clusterName": "Parallel lines and a transversal",
    "question": "AB ∥ CD. Find the larger marked angle.<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 299.639 266.917\" width=\"299.639\" height=\"266.917\" role=\"img\" aria-label=\"Two parallel lines, each marked with a single arrow, are cut by a straight line at P on the upper parallel and Q on the lower; marked: (3x + 2)° upper right at P; (2x + 18)° upper left at Q. The figure is not drawn to scale.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>Two parallel lines, each marked with a single arrow, are cut by a straight line at P on the upper parallel and Q on the lower; marked: (3x + 2)° upper right at P; (2x + 18)° upper left at Q. The figure is not drawn to scale.</title>\n<line class=\"ray\" x1=\"68.039\" y1=\"111.096\" x2=\"239.639\" y2=\"111.096\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"60\" y1=\"168.296\" x2=\"231.6\" y2=\"168.296\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"140.372\" y1=\"206.917\" x2=\"159.267\" y2=\"72.476\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<path class=\"par-mark\" d=\"M 147.224 106.963 L 153.839 111.096 L 147.224 115.23\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/>\n<path class=\"par-mark\" d=\"M 139.185 164.163 L 145.8 168.296 L 139.185 172.43\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/>\n<path class=\"angle-arc\" d=\"M 157.638 84.062 A 27.3 27.3 0 0 0 126.539 111.096\" fill=\"none\" stroke=\"#051230\" stroke-width=\"2.4\" stroke-dasharray=\"7 4\"/>\n<text class=\"angle-label\" x=\"114.203\" y=\"65.5\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">(3x + 2)°</text>\n<path class=\"angle-arc\" d=\"M 173.1 168.296 A 27.3 27.3 0 0 0 149.599 141.262\" fill=\"none\" stroke=\"#051230\" stroke-width=\"2.4\" stroke-dasharray=\"7 4\"/>\n<text class=\"angle-label\" x=\"195.872\" y=\"124.77\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">(2x + 18)°</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(110^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(110^{\\circ}\\). Left out the constants when adding: \\(5x = 180\\), so \\(x = 36\\) and \\(3x + 2 = 110\\). With them, \\(3x + 2 + 2x + 18 = 5x + 20 = 180\\), so \\(x = 32\\) and the larger angle is \\(3 × 32 + 2 = 98^{\\circ}\\).",
        "misconceptionId": "G7-CONSTDROP:d21-A"
      },
      {
        "text": "\\(98^{\\circ}\\)",
        "correct": true,
        "feedback": "Correct. The angle opposite \\(3x + 2\\) is co-interior with \\(2x + 18\\), so \\(5x + 20 = 180\\), \\(x = 32\\), and the larger angle is \\(3 × 32 + 2 = 98^{\\circ}\\)."
      },
      {
        "text": "\\(82^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(82^{\\circ}\\). Found \\(x = 32\\) correctly but gave the smaller angle, \\(2 × 32 + 18 = 82\\), not the larger. The larger is \\(3 × 32 + 2 = 98^{\\circ}\\).",
        "misconceptionId": "G7-COMPARE:d21-C"
      },
      {
        "text": "\\(50^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(50^{\\circ}\\). Took the two angles as equal: \\(3x + 2 = 2x + 18\\), so \\(x = 16\\) and \\(3x + 2 = 50\\). They are co-interior through the opposite angle, so they add to \\(180^{\\circ}\\): \\(x = 32\\) and the larger angle is \\(98^{\\circ}\\).",
        "misconceptionId": "G7-OPPOSITE:d21-D"
      }
    ],
    "backward": "No Stage 7 source covers finding an angle from co-interior angles written in \\(x\\); new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-CONSTDROP:d21-A",
        "description": "Chose \\(110^{\\circ}\\)",
        "rootCause": "Terms Ignored When Collecting (Constants Dropped) — Left out the constants when adding: \\(5x = 180\\), so \\(x = 36\\) and \\(3x + 2 = 110\\).",
        "remediation": "With them, \\(3x + 2 + 2x + 18 = 5x + 20 = 180\\), so \\(x = 32\\) and the larger angle is \\(3 × 32 + 2 = 98^{\\circ}\\)."
      },
      {
        "misconceptionId": "G7-COMPARE:d21-C",
        "description": "Chose \\(82^{\\circ}\\)",
        "rootCause": "Values Not Actually Compared — Found \\(x = 32\\) correctly but gave the smaller angle, \\(2 × 32 + 18 = 82\\), not the larger.",
        "remediation": "The larger is \\(3 × 32 + 2 = 98^{\\circ}\\)."
      },
      {
        "misconceptionId": "G7-OPPOSITE:d21-D",
        "description": "Chose \\(50^{\\circ}\\)",
        "rootCause": "Opposite and Neighbouring Angles Confused (Crossing Lines) — Took the two angles as equal: \\(3x + 2 = 2x + 18\\), so \\(x = 16\\) and \\(3x + 2 = 50\\).",
        "remediation": "They are co-interior through the opposite angle, so they add to \\(180^{\\circ}\\): \\(x = 32\\) and the larger angle is \\(98^{\\circ}\\)."
      }
    ]
  },
  {
    "itemId": "d22",
    "order": 22,
    "cluster": "C5",
    "clusterName": "Congruent triangles",
    "question": "Which step is first wrong in this proof that triangle ABC ≅ triangle PQR? Step 1: Given AB equals PQ, BC equals QR and ∠BAC equals ∠QPR. Step 2: ∠BAC lies between AB and BC. Step 3: SAS needs two sides and the angle between them. Step 4: So triangle ABC ≅ triangle PQR.",
    "options": [
      {
        "text": "Step 2: ∠BAC lies between AB and BC",
        "correct": true,
        "feedback": "Correct. ∠BAC is at A, between AB and AC, not between AB and BC; the angle between AB and BC is ∠ABC, so step two is the first wrong claim."
      },
      {
        "text": "No step is wrong",
        "correct": false,
        "feedback": "Chose No step is wrong. Accepted every step, reading ∠BAC as the angle between AB and BC; it lies at A, between AB and AC.",
        "misconceptionId": "G7-ANGLETYPE:d22-B"
      },
      {
        "text": "Step 3: SAS needs two sides and the angle between them",
        "correct": false,
        "feedback": "Chose Step 3: SAS needs two sides and the angle between them. Doubted the statement of SAS, but that is correct: the angle must lie between the two sides; the wrong claim comes earlier.",
        "misconceptionId": "G7-CONGRUENCE:d22-C"
      },
      {
        "text": "Step 4: So triangle ABC ≅ triangle PQR",
        "correct": false,
        "feedback": "Chose Step 4: So triangle ABC ≅ triangle PQR. Blamed the conclusion, which is false; but the conclusion only follows the earlier wrong claim, so it is not the first wrong step.",
        "misconceptionId": "G7-STEP:d22-D"
      }
    ],
    "backward": "Extended here beyond Stage 8: finding the first wrong step in a congruence argument.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-ANGLETYPE:d22-B",
        "description": "Chose No step is wrong",
        "rootCause": "Angle Type Misjudged (Acute, Obtuse, Reflex) — Accepted every step, reading ∠BAC as the angle between AB and BC; it lies at A, between AB and AC.",
        "remediation": "Acute is under 90°, right is 90°, obtuse is between 90° and 180°, straight is 180°, reflex is between 180° and 360°, complete is 360°."
      },
      {
        "misconceptionId": "G7-CONGRUENCE:d22-C",
        "description": "Chose Step 3: SAS needs two sides and the angle between them",
        "rootCause": "Congruence Condition Misread (SSS, SAS, ASA, RHS Shape) — Doubted the statement of SAS, but that is correct: the angle must lie between the two sides; the wrong claim comes earlier.",
        "remediation": "SSS: three sides; SAS: two sides and the angle between them; ASA: two angles and the side between them; RHS: right angle, hypotenuse and a side. SSA and AAA do not prove congruence."
      },
      {
        "misconceptionId": "G7-STEP:d22-D",
        "description": "Chose Step 4: So triangle ABC ≅ triangle PQR",
        "rootCause": "Error Location Misidentified — Blamed the conclusion, which is false; but the conclusion only follows the earlier wrong claim, so it is not the first wrong step.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      }
    ]
  },
  {
    "itemId": "d23",
    "order": 23,
    "cluster": "C3",
    "clusterName": "Angles in a triangle",
    "question": "In triangle ABC, AB equals AC, ∠ABC is \\((3x − 12)\\)° and ∠ACB is \\((2x + 13)\\)°. Find ∠BAC.",
    "options": [
      {
        "text": "\\(63^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(63^{\\circ}\\). Solved \\(x = 25\\) and found ∠ABC is \\(3 × 25 − 12 = 63\\) but stopped there; the question asks for the apex ∠BAC, not a base angle.",
        "misconceptionId": "G7-WRONGQ:d23-A"
      },
      {
        "text": "\\(126^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(126^{\\circ}\\). Added the two base angles \\((63 + 63 = 126)\\) and stopped; ∠BAC is what is left of \\(180^{\\circ}\\): \\(180 − 126 = 54\\).",
        "misconceptionId": "G7-THIRDANGLE:d23-B"
      },
      {
        "text": "\\(54^{\\circ}\\)",
        "correct": true,
        "feedback": "Correct. AB equals AC makes the base angles equal: \\(3x − 12 = 2x + 13\\), so \\(x = 25\\) and each base angle is \\(63^{\\circ}\\); ∠BAC is \\(180 − 63 − 63 = 54\\)."
      },
      {
        "text": "\\(25^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(25^{\\circ}\\). Gave \\(x = 25\\) as the angle; \\(x\\) is only the letter in the base-angle expressions, and ∠BAC is \\(180 − 63 − 63 = 54\\).",
        "misconceptionId": "G7-XNOTANGLE:d23-D"
      }
    ],
    "backward": "No Stage 7 source covers an equation in \\(x\\) from the equal base angles of an isosceles triangle; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-WRONGQ:d23-A",
        "description": "Chose \\(63^{\\circ}\\)",
        "rootCause": "Wrong Value Reported — Solved \\(x = 25\\) and found ∠ABC is \\(3 × 25 − 12 = 63\\) but stopped there; the question asks for the apex ∠BAC, not a base angle.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G7-THIRDANGLE:d23-B",
        "description": "Chose \\(126^{\\circ}\\)",
        "rootCause": "Third Angle Not Taken From the Total (Angle Sum) — Added the two base angles \\((63 + 63 = 126)\\) and stopped; ∠BAC is what is left of \\(180^{\\circ}\\): \\(180 − 126 = 54\\).",
        "remediation": "The angles of a triangle add to 180°: add the known angles, then take the total away from 180°."
      },
      {
        "misconceptionId": "G7-XNOTANGLE:d23-D",
        "description": "Chose \\(25^{\\circ}\\)",
        "rootCause": "Wrong Value Reported (Solved for x Only) — Gave \\(x = 25\\) as the angle; \\(x\\) is only the letter in the base-angle expressions, and ∠BAC is \\(180 − 63 − 63 = 54\\).",
        "remediation": "After solving for x, put x back into the expression the question asks about."
      }
    ]
  },
  {
    "itemId": "d24",
    "order": 24,
    "cluster": "C6",
    "clusterName": "Constructions",
    "question": "\\(\\angle ABC = 35^{\\circ}\\), \\(\\angle ACB = 75^{\\circ}\\), \\(AB = 8\\) cm. Which method builds it?",
    "options": [
      {
        "text": "Find \\(\\angle BAC = 110^{\\circ}\\); draw \\(AB = 8\\) cm; \\(110^{\\circ}\\) at point A, \\(35^{\\circ}\\) at point B",
        "correct": false,
        "feedback": "Chose Find \\(\\angle BAC = 110^{\\circ}\\); draw \\(AB = 8\\) cm; \\(110^{\\circ}\\) at point A, \\(35^{\\circ}\\) at point B. Added the two given angles, \\(35 + 75 = 110\\), and used the sum as the third angle; the third angle is \\(180 − 110 = 70\\).",
        "misconceptionId": "G7-THIRDANGLE:d24-A"
      },
      {
        "text": "Find \\(\\angle BAC = 105^{\\circ}\\); draw \\(AB = 8\\) cm; \\(105^{\\circ}\\) at point A, \\(35^{\\circ}\\) at point B",
        "correct": false,
        "feedback": "Chose Find \\(\\angle BAC = 105^{\\circ}\\); draw \\(AB = 8\\) cm; \\(105^{\\circ}\\) at point A, \\(35^{\\circ}\\) at point B. Subtracted only one angle, \\(180 − 75 = 105\\), and forgot \\(35^{\\circ}\\); the third angle is \\(180 − 35 − 75 = 70\\).",
        "misconceptionId": "G7-THIRDANGLE:d24-B"
      },
      {
        "text": "Draw \\(AB = 8\\) cm; \\(75^{\\circ}\\) at point A, \\(35^{\\circ}\\) at point B",
        "correct": false,
        "feedback": "Chose Draw \\(AB = 8\\) cm; \\(75^{\\circ}\\) at point A, \\(35^{\\circ}\\) at point B. Used \\(75^{\\circ}\\) at point A by position; \\(75^{\\circ}\\) belongs to ∠ACB at point C, and the angle at point A must be found first.",
        "misconceptionId": "G7-THIRDANGLE:d24-C"
      },
      {
        "text": "Find \\(\\angle BAC = 70^{\\circ}\\); draw \\(AB = 8\\) cm; \\(70^{\\circ}\\) at point A, \\(35^{\\circ}\\) at point B",
        "correct": true,
        "feedback": "Correct. \\(\\angle BAC = 180 − 35 − 75 = 70^{\\circ}\\), so \\(AB = 8\\) cm lies between ∠BAC and ∠ABC, which is ASA: \\(70^{\\circ}\\) at point A and \\(35^{\\circ}\\) at point B."
      }
    ],
    "backward": "Extended here beyond Stage 8: choosing ASA after finding the third angle.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-THIRDANGLE:d24-A",
        "description": "Chose Find \\(\\angle BAC = 110^{\\circ}\\); draw \\(AB = 8\\) cm; \\(110^{\\circ}\\) at point A, \\(35^{\\circ}\\) at point B",
        "rootCause": "Third Angle Not Taken From the Total (Angle Sum) — Added the two given angles, \\(35 + 75 = 110\\), and used the sum as the third angle; the third angle is \\(180 − 110 = 70\\).",
        "remediation": "The angles of a triangle add to 180°: add the known angles, then take the total away from 180°."
      },
      {
        "misconceptionId": "G7-THIRDANGLE:d24-B",
        "description": "Chose Find \\(\\angle BAC = 105^{\\circ}\\); draw \\(AB = 8\\) cm; \\(105^{\\circ}\\) at point A, \\(35^{\\circ}\\) at point B",
        "rootCause": "Third Angle Not Taken From the Total (Angle Sum) — Subtracted only one angle, \\(180 − 75 = 105\\), and forgot \\(35^{\\circ}\\); the third angle is \\(180 − 35 − 75 = 70\\).",
        "remediation": "The angles of a triangle add to 180°: add the known angles, then take the total away from 180°."
      },
      {
        "misconceptionId": "G7-THIRDANGLE:d24-C",
        "description": "Chose Draw \\(AB = 8\\) cm; \\(75^{\\circ}\\) at point A, \\(35^{\\circ}\\) at point B",
        "rootCause": "Third Angle Not Taken From the Total (Angle Sum) — Used \\(75^{\\circ}\\) at point A by position; \\(75^{\\circ}\\) belongs to ∠ACB at point C, and the angle at point A must be found first.",
        "remediation": "The angles of a triangle add to 180°: add the known angles, then take the total away from 180°."
      }
    ]
  }
];

const recheckItems = [
  {
    "itemId": "r1",
    "order": 1,
    "cluster": "C1",
    "clusterName": "Angle pairs and angles on a line",
    "question": "How big is the angle vertically opposite the one marked \\((2x + 20)\\)°?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 288.352 279.631\" width=\"288.352\" height=\"279.631\" role=\"img\" aria-label=\"Two straight lines cross at one point, the second sloping up to the left; marked: (3x + 5)° to the left of the crossing; (2x + 20)° below the crossing. The figure is not drawn to scale.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>Two straight lines cross at one point, the second sloping up to the left; marked: (3x + 5)° to the left of the crossing; (2x + 20)° below the crossing. The figure is not drawn to scale.</title>\n<line class=\"ray\" x1=\"60\" y1=\"139.816\" x2=\"221.2\" y2=\"139.816\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"151.817\" y1=\"219.631\" x2=\"129.383\" y2=\"60\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<path class=\"angle-arc\" d=\"M 113.3 139.816 A 27.3 27.3 0 0 0 144.399 166.85\" fill=\"none\" stroke=\"#051230\" stroke-width=\"2.4\" stroke-dasharray=\"7 4\"/>\n<text class=\"angle-label\" x=\"100.964\" y=\"185.412\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">(3x + 5)°</text>\n<path class=\"angle-arc\" d=\"M 144.399 166.85 A 27.3 27.3 0 0 0 167.9 139.816\" fill=\"none\" stroke=\"#051230\" stroke-width=\"2.4\" stroke-dasharray=\"7 4\"/>\n<text class=\"angle-label\" x=\"190.672\" y=\"183.342\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">(2x + 20)°</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(50^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(50^{\\circ}\\). Set the two marked angles equal (\\(3x + 5 = 2x + 20\\), so \\(x = 15\\)), as if they were opposite each other, then found \\(2 × 15 + 20 = 50\\); they are neighbours on a line, so \\(3x + 5 + 2x + 20 = 180\\) and \\(x = 31\\).",
        "misconceptionId": "G7-OPPOSITE:r1-A"
      },
      {
        "text": "\\(98^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(98^{\\circ}\\). Found \\(x = 31\\) but gave the other marked angle, \\(3 × 31 + 5 = 98\\), which lies next to the one marked \\((2x + 20)\\)°; the angle opposite is \\(2 × 31 + 20 = 82\\).",
        "misconceptionId": "G7-OPPOSITE:r1-B"
      },
      {
        "text": "\\(31^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(31^{\\circ}\\). Solved \\(5x + 25 = 180\\) to get \\(x = 31\\) but gave \\(x\\) itself as the angle; the angle is the expression \\(2x + 20 = 2 × 31 + 20 = 82\\).",
        "misconceptionId": "G7-XNOTANGLE:r1-C"
      },
      {
        "text": "\\(82^{\\circ}\\)",
        "correct": true,
        "feedback": "Correct. The marked angles lie on a line: \\(3x + 5 + 2x + 20 = 180\\), so \\(5x = 155\\) and \\(x = 31\\). The marked angle is \\(2 × 31 + 20 = 82^{\\circ}\\), and the angle opposite it is equal."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the angle opposite one given by an expression.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-OPPOSITE:r1-A",
        "description": "Chose \\(50^{\\circ}\\)",
        "rootCause": "Opposite and Neighbouring Angles Confused (Crossing Lines) — Set the two marked angles equal (\\(3x + 5 = 2x + 20\\), so \\(x = 15\\)), as if they were opposite each other, then found \\(2 × 15 + 20 = 50\\); they are neighbours on a line, so \\(3x + 5 + 2x + 20 = 180\\) and \\(x = 31\\).",
        "remediation": "Where two lines cross, opposite angles are equal and neighbouring angles (sharing an arm on a straight line) add to 180°."
      },
      {
        "misconceptionId": "G7-OPPOSITE:r1-B",
        "description": "Chose \\(98^{\\circ}\\)",
        "rootCause": "Opposite and Neighbouring Angles Confused (Crossing Lines) — Found \\(x = 31\\) but gave the other marked angle, \\(3 × 31 + 5 = 98\\), which lies next to the one marked \\((2x + 20)\\)°; the angle opposite is \\(2 × 31 + 20 = 82\\).",
        "remediation": "Where two lines cross, opposite angles are equal and neighbouring angles (sharing an arm on a straight line) add to 180°."
      },
      {
        "misconceptionId": "G7-XNOTANGLE:r1-C",
        "description": "Chose \\(31^{\\circ}\\)",
        "rootCause": "Wrong Value Reported (Solved for x Only) — Solved \\(5x + 25 = 180\\) to get \\(x = 31\\) but gave \\(x\\) itself as the angle; the angle is the expression \\(2x + 20 = 2 × 31 + 20 = 82\\).",
        "remediation": "After solving for x, put x back into the expression the question asks about."
      }
    ]
  },
  {
    "itemId": "r2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Sides, altitudes and medians",
    "question": "Can poles \\(6\\) cm, \\(6\\) cm and \\(12\\) cm form a frame? Which step is first wrong? Step 1: The longest pole is \\(12\\) cm. Step 2: The other two poles add to \\(6 + 6 = 12\\). Step 3: \\(12\\) is equal to \\(12\\), so the poles can form a triangle.",
    "options": [
      {
        "text": "Step 1: the longest pole is \\(12\\) cm",
        "correct": false,
        "feedback": "Chose Step 1: the longest pole is \\(12\\) cm. Took \\(6\\) cm as the longest pole because it appears twice; the longest pole is \\(12\\) cm, so Step 1 is right.",
        "misconceptionId": "G7-STEP:r2-A"
      },
      {
        "text": "Step 3: \\(12\\) is equal to \\(12\\), so the poles can form a triangle",
        "correct": true,
        "feedback": "Correct. The two shorter poles total \\(6 + 6 = 12\\), which is equal to the longest pole, not greater, so they lie flat and no triangle forms; Step 3 gives the wrong verdict."
      },
      {
        "text": "Step 2: \\(6 + 6 = 12\\)",
        "correct": false,
        "feedback": "Chose Step 2: \\(6 + 6 = 12\\). Multiplied the two poles \\((6 × 6 = 36)\\) in place of adding them; the other two poles add to \\(6 + 6 = 12\\), so Step 2 is right.",
        "misconceptionId": "G7-STEP:r2-C"
      },
      {
        "text": "No step is wrong: \\(12\\) is equal to \\(12\\)",
        "correct": false,
        "feedback": "Chose No step is wrong: \\(12\\) is equal to \\(12\\). Accepted a total equal to the longest pole as enough because the ends just meet; the total must be greater than \\(12\\), so Step 3 is wrong.",
        "misconceptionId": "G7-STEP:r2-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the first wrong step in a triangle test.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-STEP:r2-A",
        "description": "Chose Step 1: the longest pole is \\(12\\) cm",
        "rootCause": "Error Location Misidentified — Took \\(6\\) cm as the longest pole because it appears twice; the longest pole is \\(12\\) cm, so Step 1 is right.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G7-STEP:r2-C",
        "description": "Chose Step 2: \\(6 + 6 = 12\\)",
        "rootCause": "Error Location Misidentified — Multiplied the two poles \\((6 × 6 = 36)\\) in place of adding them; the other two poles add to \\(6 + 6 = 12\\), so Step 2 is right.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G7-STEP:r2-D",
        "description": "Chose No step is wrong: \\(12\\) is equal to \\(12\\)",
        "rootCause": "Error Location Misidentified — Accepted a total equal to the longest pole as enough because the ends just meet; the total must be greater than \\(12\\), so Step 3 is wrong.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      }
    ]
  },
  {
    "itemId": "r3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Parallel lines and a transversal",
    "question": "The marked angles are on AB ∥ CD. What is the larger one?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 327.801 250.277\" width=\"327.801\" height=\"250.277\" role=\"img\" aria-label=\"Two parallel lines, each marked with a single arrow, are cut by a straight line at P on the upper parallel and Q on the lower; marked: (2x − 9)° upper left at P; (3x + 14)° upper right at Q. The figure is not drawn to scale.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>Two parallel lines, each marked with a single arrow, are cut by a straight line at P on the upper parallel and Q on the lower; marked: (2x − 9)° upper left at P; (3x + 14)° upper right at Q. The figure is not drawn to scale.</title>\n<line class=\"ray\" x1=\"91.706\" y1=\"98.966\" x2=\"263.306\" y2=\"98.966\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"60\" y1=\"156.166\" x2=\"231.6\" y2=\"156.166\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"126.892\" y1=\"190.277\" x2=\"196.414\" y2=\"64.856\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<path class=\"par-mark\" d=\"M 170.892 94.833 L 177.506 98.966 L 170.892 103.1\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/>\n<path class=\"par-mark\" d=\"M 139.185 152.033 L 145.8 156.166 L 139.185 160.3\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/>\n<path class=\"angle-arc\" d=\"M 204.806 98.966 A 27.3 27.3 0 0 0 190.742 75.089\" fill=\"none\" stroke=\"#051230\" stroke-width=\"2.4\" stroke-dasharray=\"7 4\"/>\n<text class=\"angle-label\" x=\"234.321\" y=\"65.5\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">(2x − 9)°</text>\n<path class=\"angle-arc\" d=\"M 159.035 132.289 A 27.3 27.3 0 0 0 118.5 156.166\" fill=\"none\" stroke=\"#051230\" stroke-width=\"2.4\" stroke-dasharray=\"7 4\"/>\n<text class=\"angle-label\" x=\"116.28\" y=\"106.052\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">(3x + 14)°</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(122^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(122^{\\circ}\\). Left out the constants when adding: \\(5x = 180\\), so \\(x = 36\\) and \\(3x + 14 = 122\\). With them, \\(2x − 9 + 3x + 14 = 5x + 5 = 180\\), so \\(x = 35\\) and the larger angle is \\(3 × 35 + 14 = 119^{\\circ}\\).",
        "misconceptionId": "G7-CONSTDROP:r3-A"
      },
      {
        "text": "\\(65^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(65^{\\circ}\\). Set the sum to \\(90^{\\circ}\\) instead of \\(180^{\\circ}\\): \\(5x + 5 = 90\\), so \\(x = 17\\) and \\(3x + 14 = 65\\). The angles add to \\(180^{\\circ}\\), so \\(5x + 5 = 180\\), \\(x = 35\\) and the larger angle is \\(119^{\\circ}\\).",
        "misconceptionId": "G7-WRONGOP:r3-B"
      },
      {
        "text": "\\(119^{\\circ}\\)",
        "correct": true,
        "feedback": "Correct. The angle opposite \\(2x − 9\\) is co-interior with \\(3x + 14\\), so \\(5x + 5 = 180\\), \\(x = 35\\), and the larger angle is \\(3 × 35 + 14 = 119^{\\circ}\\)."
      },
      {
        "text": "\\(35^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(35^{\\circ}\\). Found \\(x = 35\\) and gave it as the angle. \\(x\\) is only the letter; the larger angle is \\(3 × 35 + 14 = 119^{\\circ}\\).",
        "misconceptionId": "G7-XNOTANGLE:r3-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding an angle from co-interior angles written in \\(x\\).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-CONSTDROP:r3-A",
        "description": "Chose \\(122^{\\circ}\\)",
        "rootCause": "Terms Ignored When Collecting (Constants Dropped) — Left out the constants when adding: \\(5x = 180\\), so \\(x = 36\\) and \\(3x + 14 = 122\\).",
        "remediation": "With them, \\(2x − 9 + 3x + 14 = 5x + 5 = 180\\), so \\(x = 35\\) and the larger angle is \\(3 × 35 + 14 = 119^{\\circ}\\)."
      },
      {
        "misconceptionId": "G7-WRONGOP:r3-B",
        "description": "Chose \\(65^{\\circ}\\)",
        "rootCause": "Wrong Operation Substituted — Set the sum to \\(90^{\\circ}\\) instead of \\(180^{\\circ}\\): \\(5x + 5 = 90\\), so \\(x = 17\\) and \\(3x + 14 = 65\\).",
        "remediation": "The angles add to \\(180^{\\circ}\\), so \\(5x + 5 = 180\\), \\(x = 35\\) and the larger angle is \\(119^{\\circ}\\)."
      },
      {
        "misconceptionId": "G7-XNOTANGLE:r3-D",
        "description": "Chose \\(35^{\\circ}\\)",
        "rootCause": "Wrong Value Reported (Solved for x Only) — Found \\(x = 35\\) and gave it as the angle.",
        "remediation": "\\(x\\) is only the letter; the larger angle is \\(3 × 35 + 14 = 119^{\\circ}\\)."
      }
    ]
  },
  {
    "itemId": "r4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Congruent triangles",
    "question": "Which step is first wrong in this proof that triangle HJK ≅ triangle VWX? Step 1: Given HJ equals VW, HK equals VX and ∠HJK equals ∠VWX. Step 2: ∠HJK lies between HJ and HK. Step 3: So two sides and the angle between them are equal. Step 4: So SAS proves triangle HJK ≅ triangle VWX.",
    "options": [
      {
        "text": "Step 2: ∠HJK lies between HJ and HK",
        "correct": true,
        "feedback": "Correct. ∠HJK is at J, between JH and JK, not between HJ and HK; the angle between HJ and HK is ∠JHK, so step two is the first wrong claim."
      },
      {
        "text": "Step 3: So two sides and the angle between them are equal",
        "correct": false,
        "feedback": "Chose Step 3: So two sides and the angle between them are equal. Read two equal sides as HJ equals HK, an isosceles claim; but the sides are equal in pairs, HJ to VW and HK to VX, so the step is fine.",
        "misconceptionId": "G7-CONSTRUCT:r4-B"
      },
      {
        "text": "Step 1: Given HJ equals VW, HK equals VX and ∠HJK equals ∠VWX",
        "correct": false,
        "feedback": "Chose Step 1: Given HJ equals VW, HK equals VX and ∠HJK equals ∠VWX. Doubted the givens, expecting equal angles to share a letter name; but ∠HJK and ∠VWX match because J and W are both second in the statement.",
        "misconceptionId": "G7-COUNTEREX:r4-C"
      },
      {
        "text": "Step 4: So SAS proves triangle HJK ≅ triangle VWX",
        "correct": false,
        "feedback": "Chose Step 4: So SAS proves triangle HJK ≅ triangle VWX. Read the data as two sides and a non-included angle, SSA, so SAS looked misnamed; the conclusion only repeats the misplaced angle from Step 2, so the fault begins earlier.",
        "misconceptionId": "G7-STEP:r4-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the first wrong step in a congruence argument.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-CONSTRUCT:r4-B",
        "description": "Chose Step 3: So two sides and the angle between them are equal",
        "rootCause": "Construction Step Misused (Compass Arcs on an Angle) — Read two equal sides as HJ equals HK, an isosceles claim; but the sides are equal in pairs, HJ to VW and HK to VX, so the step is fine.",
        "remediation": "The compass point stays on the centre and the setting is the distance to the pencil. Equal arcs from both ends of a segment give 60°; wider equal arcs from two marks give a perpendicular or a bisector."
      },
      {
        "misconceptionId": "G7-COUNTEREX:r4-C",
        "description": "Chose Step 1: Given HJ equals VW, HK equals VX and ∠HJK equals ∠VWX",
        "rootCause": "Claim Accepted Without Checking It — Doubted the givens, expecting equal angles to share a letter name; but ∠HJK and ∠VWX match because J and W are both second in the statement.",
        "remediation": "To show a claim is wrong, find one number that fits the start of the claim but breaks the end of it."
      },
      {
        "misconceptionId": "G7-STEP:r4-D",
        "description": "Chose Step 4: So SAS proves triangle HJK ≅ triangle VWX",
        "rootCause": "Error Location Misidentified — Read the data as two sides and a non-included angle, SSA, so SAS looked misnamed; the conclusion only repeats the misplaced angle from Step 2, so the fault begins earlier.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      }
    ]
  },
  {
    "itemId": "r5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Angles in a triangle",
    "question": "In triangle PQR, PQ equals PR, ∠PQR is \\((2x + 6)\\)° and ∠PRQ is \\((4x − 24)\\)°. Find ∠QPR.",
    "options": [
      {
        "text": "\\(108^{\\circ}\\)",
        "correct": true,
        "feedback": "Correct. PQ equals PR makes the base angles equal: \\(2x + 6 = 4x − 24\\), so \\(2x = 30\\) and \\(x = 15\\), each base angle is \\(36^{\\circ}\\), and ∠QPR is \\(180 − 36 − 36 = 108\\)."
      },
      {
        "text": "\\(132^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(132^{\\circ}\\). Took \\(24 − 6 = 18\\) instead of \\(24 + 6 = 30\\) when collecting terms, so \\(x = 9\\) and the base angle is \\(2 × 9 + 6 = 24\\); that gives \\(180 − 24 − 24 = 132\\), while \\(x = 15\\) gives \\(108\\).",
        "misconceptionId": "G7-THIRDANGLE:r5-B"
      },
      {
        "text": "\\(36^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(36^{\\circ}\\). Stopped at a base angle \\((2 × 15 + 6 = 36)\\); the question asks for the apex ∠QPR, not a base angle.",
        "misconceptionId": "G7-WRONGQ:r5-C"
      },
      {
        "text": "\\(144^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(144^{\\circ}\\). Subtracted one base angle from \\(180^{\\circ}\\) \\((180 − 36 = 144)\\) and left the other on; both come off: \\(180 − 36 − 36 = 108\\).",
        "misconceptionId": "G7-THIRDANGLE:r5-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for an equation in \\(x\\) from the equal base angles of an isosceles triangle.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-THIRDANGLE:r5-B",
        "description": "Chose \\(132^{\\circ}\\)",
        "rootCause": "Third Angle Not Taken From the Total (Angle Sum) — Took \\(24 − 6 = 18\\) instead of \\(24 + 6 = 30\\) when collecting terms, so \\(x = 9\\) and the base angle is \\(2 × 9 + 6 = 24\\); that gives \\(180 − 24 − 24 = 132\\), while \\(x = 15\\) gives \\(108\\).",
        "remediation": "The angles of a triangle add to 180°: add the known angles, then take the total away from 180°."
      },
      {
        "misconceptionId": "G7-WRONGQ:r5-C",
        "description": "Chose \\(36^{\\circ}\\)",
        "rootCause": "Wrong Value Reported — Stopped at a base angle \\((2 × 15 + 6 = 36)\\); the question asks for the apex ∠QPR, not a base angle.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G7-THIRDANGLE:r5-D",
        "description": "Chose \\(144^{\\circ}\\)",
        "rootCause": "Third Angle Not Taken From the Total (Angle Sum) — Subtracted one base angle from \\(180^{\\circ}\\) \\((180 − 36 = 144)\\) and left the other on; both come off: \\(180 − 36 − 36 = 108\\).",
        "remediation": "The angles of a triangle add to 180°: add the known angles, then take the total away from 180°."
      }
    ]
  },
  {
    "itemId": "r6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Constructions",
    "question": "\\(\\angle PQR = 40^{\\circ}\\), \\(\\angle PRQ = 65^{\\circ}\\), \\(PR = 6\\) cm. Which method builds it?",
    "options": [
      {
        "text": "Find \\(\\angle QPR = 25^{\\circ}\\); draw \\(PR = 6\\) cm; \\(25^{\\circ}\\) at point P, \\(65^{\\circ}\\) at point R",
        "correct": false,
        "feedback": "Chose Find \\(\\angle QPR = 25^{\\circ}\\); draw \\(PR = 6\\) cm; \\(25^{\\circ}\\) at point P, \\(65^{\\circ}\\) at point R. Subtracted the two given angles, \\(65 − 40 = 25\\), to get the third; the third angle is \\(180 − 40 − 65 = 75\\).",
        "misconceptionId": "G7-THIRDANGLE:r6-A"
      },
      {
        "text": "Find \\(\\angle QPR = 75^{\\circ}\\); draw \\(PR = 6\\) cm; \\(75^{\\circ}\\) at point P, \\(65^{\\circ}\\) at point R",
        "correct": true,
        "feedback": "Correct. \\(\\angle QPR = 180 − 40 − 65 = 75^{\\circ}\\), and \\(PR = 6\\) cm lies between ∠QPR and ∠PRQ, so draw \\(75^{\\circ}\\) at point P and \\(65^{\\circ}\\) at point R."
      },
      {
        "text": "Find \\(\\angle QPR = 105^{\\circ}\\); draw \\(PR = 6\\) cm; \\(105^{\\circ}\\) at point P, \\(65^{\\circ}\\) at point R",
        "correct": false,
        "feedback": "Chose Find \\(\\angle QPR = 105^{\\circ}\\); draw \\(PR = 6\\) cm; \\(105^{\\circ}\\) at point P, \\(65^{\\circ}\\) at point R. Added the two given angles, \\(40 + 65 = 105\\), and used it as the third angle; the third angle is \\(180 − 105 = 75\\).",
        "misconceptionId": "G7-THIRDANGLE:r6-C"
      },
      {
        "text": "Find \\(\\angle QPR = 75^{\\circ}\\); draw \\(PR = 6\\) cm; \\(75^{\\circ}\\) at point P, \\(40^{\\circ}\\) at point R",
        "correct": false,
        "feedback": "Chose Find \\(\\angle QPR = 75^{\\circ}\\); draw \\(PR = 6\\) cm; \\(75^{\\circ}\\) at point P, \\(40^{\\circ}\\) at point R. Placed \\(40^{\\circ}\\) at point R; \\(40^{\\circ}\\) is ∠PQR at point Q, and the angle at point R is the given \\(65^{\\circ}\\).",
        "misconceptionId": "G7-OTHER:r6-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for choosing ASA after finding the third angle.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-THIRDANGLE:r6-A",
        "description": "Chose Find \\(\\angle QPR = 25^{\\circ}\\); draw \\(PR = 6\\) cm; \\(25^{\\circ}\\) at point P, \\(65^{\\circ}\\) at point R",
        "rootCause": "Third Angle Not Taken From the Total (Angle Sum) — Subtracted the two given angles, \\(65 − 40 = 25\\), to get the third; the third angle is \\(180 − 40 − 65 = 75\\).",
        "remediation": "The angles of a triangle add to 180°: add the known angles, then take the total away from 180°."
      },
      {
        "misconceptionId": "G7-THIRDANGLE:r6-C",
        "description": "Chose Find \\(\\angle QPR = 105^{\\circ}\\); draw \\(PR = 6\\) cm; \\(105^{\\circ}\\) at point P, \\(65^{\\circ}\\) at point R",
        "rootCause": "Third Angle Not Taken From the Total (Angle Sum) — Added the two given angles, \\(40 + 65 = 105\\), and used it as the third angle; the third angle is \\(180 − 105 = 75\\).",
        "remediation": "The angles of a triangle add to 180°: add the known angles, then take the total away from 180°."
      },
      {
        "misconceptionId": "G7-OTHER:r6-D",
        "description": "Chose Find \\(\\angle QPR = 75^{\\circ}\\); draw \\(PR = 6\\) cm; \\(75^{\\circ}\\) at point P, \\(40^{\\circ}\\) at point R",
        "rootCause": "Not Yet Grouped (Grade 7) — Placed \\(40^{\\circ}\\) at point R; \\(40^{\\circ}\\) is ∠PQR at point Q, and the angle at point R is the given \\(65^{\\circ}\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "r7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Angle pairs and angles on a line",
    "question": "Two angles add to \\(90^{\\circ}\\); the larger exceeds the smaller by \\(26^{\\circ}\\). Find the larger.",
    "options": [
      {
        "text": "\\(32^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(32^{\\circ}\\). Found the smaller angle \\((90 − 58 = 32)\\) and gave the smaller angle instead of the larger; the larger is \\(26\\) more, \\(32 + 26 = 58\\).",
        "misconceptionId": "G7-COMPARE:r7-A"
      },
      {
        "text": "\\(116^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(116^{\\circ}\\). Added the \\(26\\) to the \\(90\\) \\((90 + 26 = 116)\\) and stopped; \\(116\\) is twice the angle, so the larger angle is \\(116 ÷ 2 = 58\\).",
        "misconceptionId": "G7-COMPARE:r7-B"
      },
      {
        "text": "\\(58^{\\circ}\\)",
        "correct": true,
        "feedback": "Correct. Call the smaller angle \\(x\\)°, so the larger is \\((x + 26)\\)° and \\(x + (x + 26) = 90\\), giving \\(2x = 64\\) and \\(x = 32\\); the larger angle is \\(32 + 26 = 58^{\\circ}\\)."
      },
      {
        "text": "\\(64^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(64^{\\circ}\\). Took the \\(26\\) off the \\(90\\) \\((90 − 26 = 64)\\) and stopped; \\(64\\) is twice the smaller angle, so the smaller is \\(64 ÷ 2 = 32\\) and the larger is \\(32 + 26 = 58\\).",
        "misconceptionId": "G7-COMPARE:r7-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding an angle from its comparison with its complement.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-COMPARE:r7-A",
        "description": "Chose \\(32^{\\circ}\\)",
        "rootCause": "Values Not Actually Compared — Found the smaller angle \\((90 − 58 = 32)\\) and gave the smaller angle instead of the larger; the larger is \\(26\\) more, \\(32 + 26 = 58\\).",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
      },
      {
        "misconceptionId": "G7-COMPARE:r7-B",
        "description": "Chose \\(116^{\\circ}\\)",
        "rootCause": "Values Not Actually Compared — Added the \\(26\\) to the \\(90\\) \\((90 + 26 = 116)\\) and stopped; \\(116\\) is twice the angle, so the larger angle is \\(116 ÷ 2 = 58\\).",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
      },
      {
        "misconceptionId": "G7-COMPARE:r7-D",
        "description": "Chose \\(64^{\\circ}\\)",
        "rootCause": "Values Not Actually Compared — Took the \\(26\\) off the \\(90\\) \\((90 − 26 = 64)\\) and stopped; \\(64\\) is twice the smaller angle, so the smaller is \\(64 ÷ 2 = 32\\) and the larger is \\(32 + 26 = 58\\).",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
      }
    ]
  },
  {
    "itemId": "r8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Sides, altitudes and medians",
    "question": "An isosceles flag has two sides \\(5\\) cm and \\(11\\) cm. Find its third side.",
    "options": [
      {
        "text": "\\(5\\) cm",
        "correct": false,
        "feedback": "Chose \\(5\\) cm. Repeated the short side (\\(5\\) cm, \\(5\\) cm, \\(11\\) cm) without testing it; \\(5 + 5 = 10\\) is not greater than \\(11\\), so those sides cannot meet.",
        "misconceptionId": "G7-OPPOSITE:r8-A"
      },
      {
        "text": "\\(8\\) cm",
        "correct": false,
        "feedback": "Chose \\(8\\) cm. Averaged the two given sides \\(((5 + 11) ÷ 2 = 8)\\) to get a middle length; \\(8\\) equals neither given side, so the triangle would not be isosceles.",
        "misconceptionId": "G7-ANGLESUM:r8-B"
      },
      {
        "text": "\\(27\\) cm",
        "correct": false,
        "feedback": "Chose \\(27\\) cm. Added the sides \\(11 + 11 + 5 = 27\\) to get the perimeter and gave that as the answer; the question asks for the third side alone, which is \\(11\\) cm.",
        "misconceptionId": "G7-WRONGQ:r8-C"
      },
      {
        "text": "\\(11\\) cm",
        "correct": true,
        "feedback": "Correct. The third side is \\(5\\) cm or \\(11\\) cm; \\(5 + 5 = 10\\) is not greater than \\(11\\), so \\(5\\) fails, and \\(5 + 11 = 16\\) is greater than \\(11\\), so \\(11\\) works."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for an isosceles third side.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-OPPOSITE:r8-A",
        "description": "Chose \\(5\\) cm",
        "rootCause": "Opposite and Neighbouring Angles Confused (Crossing Lines) — Repeated the short side (\\(5\\) cm, \\(5\\) cm, \\(11\\) cm) without testing it; \\(5 + 5 = 10\\) is not greater than \\(11\\), so those sides cannot meet.",
        "remediation": "Where two lines cross, opposite angles are equal and neighbouring angles (sharing an arm on a straight line) add to 180°."
      },
      {
        "misconceptionId": "G7-ANGLESUM:r8-B",
        "description": "Chose \\(8\\) cm",
        "rootCause": "Angle Total Used Wrongly (Line, Point, Triangle, Quadrilateral) — Averaged the two given sides \\(((5 + 11) ÷ 2 = 8)\\) to get a middle length; \\(8\\) equals neither given side, so the triangle would not be isosceles.",
        "remediation": "Angles on a straight line add to 180°, round a point to 360°, in a triangle to 180° and in a quadrilateral to 360°. Take every given angle off the right total."
      },
      {
        "misconceptionId": "G7-WRONGQ:r8-C",
        "description": "Chose \\(27\\) cm",
        "rootCause": "Wrong Value Reported — Added the sides \\(11 + 11 + 5 = 27\\) to get the perimeter and gave that as the answer; the question asks for the third side alone, which is \\(11\\) cm.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      }
    ]
  },
  {
    "itemId": "r9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Parallel lines and a transversal",
    "question": "What is the size of each marked angle on AB ∥ CD?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 336.29 286.781\" width=\"336.29\" height=\"286.781\" role=\"img\" aria-label=\"Two parallel lines, each marked with a single arrow, are cut by a straight line at P on the upper parallel and Q on the lower; marked: (5x − 2)° upper right at P; (4x + 24)° lower left at Q. The figure is not drawn to scale.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>Two parallel lines, each marked with a single arrow, are cut by a straight line at P on the upper parallel and Q on the lower; marked: (5x − 2)° upper right at P; (4x + 24)° lower left at Q. The figure is not drawn to scale.</title>\n<line class=\"ray\" x1=\"60\" y1=\"113.963\" x2=\"231.6\" y2=\"113.963\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"104.69\" y1=\"171.163\" x2=\"276.29\" y2=\"171.163\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"214.5\" y1=\"201.895\" x2=\"121.789\" y2=\"83.231\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<path class=\"par-mark\" d=\"M 139.185 109.83 L 145.8 113.963 L 139.185 118.096\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/>\n<path class=\"par-mark\" d=\"M 183.875 167.03 L 190.49 171.163 L 183.875 175.296\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/>\n<path class=\"angle-arc\" d=\"M 173.1 113.963 A 27.3 27.3 0 0 0 128.992 92.45\" fill=\"none\" stroke=\"#051230\" stroke-width=\"2.4\" stroke-dasharray=\"7 4\"/>\n<text class=\"angle-label\" x=\"169.437\" y=\"65.5\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">(5x − 2)°</text>\n<path class=\"angle-arc\" d=\"M 163.19 171.163 A 27.3 27.3 0 0 0 207.297 192.676\" fill=\"none\" stroke=\"#051230\" stroke-width=\"2.4\" stroke-dasharray=\"7 4\"/>\n<text class=\"angle-label\" x=\"166.045\" y=\"221.281\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">(4x + 24)°</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(128^{\\circ}\\)",
        "correct": true,
        "feedback": "Correct. The angle vertically opposite \\(5x − 2\\) corresponds to \\(4x + 24\\), so \\(5x − 2 = 4x + 24\\), \\(x = 26\\), and each angle is \\(4 × 26 + 24 = 128^{\\circ}\\)."
      },
      {
        "text": "\\(52^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(52^{\\circ}\\). Found each marked angle to be \\(128^{\\circ}\\) but reported the angle next to it on the line, \\(180 − 128 = 52^{\\circ}\\). The question asks for the marked angle itself, which is \\(128^{\\circ}\\).",
        "misconceptionId": "G7-WRONGQ:r9-B"
      },
      {
        "text": "\\(112^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(112^{\\circ}\\). Moved the \\(−2\\) across with the wrong sign: \\(5x = 4x + 24 − 2\\), so \\(x = 22\\) and \\(4 × 22 + 24 = 112\\). Adding \\(2\\) to both sides gives \\(5x = 4x + 26\\), so \\(x = 26\\) and each angle is \\(128^{\\circ}\\).",
        "misconceptionId": "G7-SIGN:r9-C"
      },
      {
        "text": "\\(90^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(90^{\\circ}\\). Took the two equal angles as the halves of a straight angle, \\(180 ÷ 2 = 90^{\\circ}\\), and ignored the expressions. The marked angles are equal: \\(5x − 2 = 4x + 24\\), so \\(x = 26\\) and each angle is \\(128^{\\circ}\\).",
        "misconceptionId": "G7-BISECT:r9-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for a chase through vertically opposite and corresponding angles.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-WRONGQ:r9-B",
        "description": "Chose \\(52^{\\circ}\\)",
        "rootCause": "Wrong Value Reported — Found each marked angle to be \\(128^{\\circ}\\) but reported the angle next to it on the line, \\(180 − 128 = 52^{\\circ}\\).",
        "remediation": "The question asks for the marked angle itself, which is \\(128^{\\circ}\\)."
      },
      {
        "misconceptionId": "G7-SIGN:r9-C",
        "description": "Chose \\(112^{\\circ}\\)",
        "rootCause": "Sign Error (Negative Numbers) — Moved the \\(−2\\) across with the wrong sign: \\(5x = 4x + 24 − 2\\), so \\(x = 22\\) and \\(4 × 22 + 24 = 112\\).",
        "remediation": "Adding \\(2\\) to both sides gives \\(5x = 4x + 26\\), so \\(x = 26\\) and each angle is \\(128^{\\circ}\\)."
      },
      {
        "misconceptionId": "G7-BISECT:r9-D",
        "description": "Chose \\(90^{\\circ}\\)",
        "rootCause": "Bisected Angle Halved or Doubled Wrongly (Angle Bisector) — Took the two equal angles as the halves of a straight angle, \\(180 ÷ 2 = 90^{\\circ}\\), and ignored the expressions.",
        "remediation": "The marked angles are equal: \\(5x − 2 = 4x + 24\\), so \\(x = 26\\) and each angle is \\(128^{\\circ}\\)."
      }
    ]
  },
  {
    "itemId": "r10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Congruent triangles",
    "question": "triangle ABC ≅ triangle RPQ. Find the perimeter of triangle ABC.<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 535.234 262.091\" width=\"535.234\" height=\"262.091\" role=\"img\" aria-label=\"Two triangles side by side, the first on the left: triangle ABC; sides labelled: AB is (4x − 3) cm; CA is (3x − 1) cm; the second on the right: triangle PQR; sides labelled: RP is (2x + 3) cm; PQ is 6 cm. The figure is not drawn to scale.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>Two triangles side by side, the first on the left: triangle ABC; sides labelled: AB is (4x − 3) cm; CA is (3x − 1) cm; the second on the right: triangle PQR; sides labelled: RP is (2x + 3) cm; PQ is 6 cm. The figure is not drawn to scale.</title>\n<polygon class=\"tri\" data-names=\"ABC\" points=\"77.981,176.791 233.981,176.791 182.944,86.175\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<polygon class=\"tri\" data-names=\"PQR\" points=\"437.742,74.371 419.683,176.791 290.59,126.16\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<text class=\"side-label\" x=\"155.981\" y=\"196.591\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">(4x − 3) cm</text>\n<text class=\"side-label\" x=\"100.987\" y=\"97.34\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">(3x − 1) cm</text>\n<text class=\"vertex\" x=\"65.7\" y=\"181.055\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\">A</text>\n<text class=\"vertex\" x=\"245.89\" y=\"182.003\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\">B</text>\n<text class=\"vertex\" x=\"186.651\" y=\"73.715\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\">C</text>\n<text class=\"side-label\" x=\"353.203\" y=\"69.115\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">(2x + 3) cm</text>\n<text class=\"side-label\" x=\"459.244\" y=\"130.964\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">6 cm</text>\n<text class=\"vertex\" x=\"447.246\" y=\"65.5\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\">P</text>\n<text class=\"vertex\" x=\"427.317\" y=\"187.313\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\">Q</text>\n<text class=\"vertex\" x=\"277.59\" y=\"126.215\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\">R</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(26\\) cm",
        "correct": false,
        "feedback": "Chose \\(26\\) cm. Added AB, RP and CA, \\(9 + 9 + 8 = 26\\), counting AB and RP as two sides, but they are the same side of the two triangles.",
        "misconceptionId": "G7-ANGLESUM:r10-A"
      },
      {
        "text": "\\(46\\) cm",
        "correct": false,
        "feedback": "Chose \\(46\\) cm. Found the perimeter of triangle ABC, \\(23\\) cm, then doubled it, \\(23 × 2 = 46\\), to include triangle RPQ, but only one triangle was asked for.",
        "misconceptionId": "G7-BISECT:r10-B"
      },
      {
        "text": "\\(23\\) cm",
        "correct": true,
        "feedback": "Correct. A pairs with R and B with P, so AB equals RP: \\(4x − 3 = 2x + 3\\) gives \\(x = 3\\); AB is \\(9\\), CA is \\(3x − 1\\), which is \\(8\\), BC is PQ, which is \\(6\\), and \\(9 + 8 + 6 = 23\\) cm."
      },
      {
        "text": "\\(30\\) cm",
        "correct": false,
        "feedback": "Chose \\(30\\) cm. Equated CA with RP, \\(3x − 1 = 2x + 3\\), so \\(x = 4\\); then AB is \\(13\\), CA is \\(11\\) and BC is \\(6\\), which add to \\(30\\), but CA pairs with QR, not RP.",
        "misconceptionId": "G7-PAIRS:r10-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding a perimeter from congruent triangles with an unknown \\(x\\).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-ANGLESUM:r10-A",
        "description": "Chose \\(26\\) cm",
        "rootCause": "Angle Total Used Wrongly (Line, Point, Triangle, Quadrilateral) — Added AB, RP and CA, \\(9 + 9 + 8 = 26\\), counting AB and RP as two sides, but they are the same side of the two triangles.",
        "remediation": "Angles on a straight line add to 180°, round a point to 360°, in a triangle to 180° and in a quadrilateral to 360°. Take every given angle off the right total."
      },
      {
        "misconceptionId": "G7-BISECT:r10-B",
        "description": "Chose \\(46\\) cm",
        "rootCause": "Bisected Angle Halved or Doubled Wrongly (Angle Bisector) — Found the perimeter of triangle ABC, \\(23\\) cm, then doubled it, \\(23 × 2 = 46\\), to include triangle RPQ, but only one triangle was asked for.",
        "remediation": "A bisector splits an angle into two equal halves: half = whole ÷ 2, and whole = half × 2. Check which one the question gives and which it asks for."
      },
      {
        "misconceptionId": "G7-PAIRS:r10-D",
        "description": "Chose \\(30\\) cm",
        "rootCause": "Adding in a Good Order Not Used (Method Choice) — Equated CA with RP, \\(3x − 1 = 2x + 3\\), so \\(x = 4\\); then AB is \\(13\\), CA is \\(11\\) and BC is \\(6\\), which add to \\(30\\), but CA pairs with QR, not RP.",
        "remediation": "Look for numbers that make 10 or 100 together and add those first; pick the method that suits the numbers."
      }
    ]
  },
  {
    "itemId": "r11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Angles in a triangle",
    "question": "MN ∥ YZ, M on XY, N on XZ. ∠XNM is \\(89^{\\circ}\\), ∠XYZ is \\(52^{\\circ}\\). Find ∠YXZ.",
    "options": [
      {
        "text": "\\(37^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(37^{\\circ}\\). Took ∠XNM and ∠XZY as co-interior angles adding to \\(180^{\\circ}\\), so \\(\\angle XZY = 180 − 89 = 91\\) and \\(180 − 91 − 52 = 37\\); they are equal corresponding angles, so \\(\\angle XZY = 89\\).",
        "misconceptionId": "G7-PARALLELPAIR:r11-A"
      },
      {
        "text": "\\(39^{\\circ}\\)",
        "correct": true,
        "feedback": "Correct. MN ∥ YZ, so ∠XNM and ∠XZY are equal corresponding angles, both \\(89^{\\circ}\\), and ∠YXZ is \\(180 − 89 − 52 = 39^{\\circ}\\)."
      },
      {
        "text": "\\(76^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(76^{\\circ}\\). Assumed ∠XZY equals ∠XYZ \\((52^{\\circ})\\) and ignored ∠XNM; \\(180 − 52 − 52 = 76\\), but ∠XZY is \\(89\\) by corresponding angles, so ∠YXZ is \\(180 − 89 − 52 = 39\\).",
        "misconceptionId": "G7-PARALLELPAIR:r11-C"
      },
      {
        "text": "\\(141^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(141^{\\circ}\\). Added the two given angles \\((89 + 52 = 141)\\) and stopped; ∠YXZ is what is left of \\(180^{\\circ}\\): \\(180 − 141 = 39\\).",
        "misconceptionId": "G7-THIRDANGLE:r11-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for corresponding angles on parallel lines joined to the angle sum.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-PARALLELPAIR:r11-A",
        "description": "Chose \\(37^{\\circ}\\)",
        "rootCause": "Angle Pair Misnamed on Parallel Lines (Equal or Adding to 180) — Took ∠XNM and ∠XZY as co-interior angles adding to \\(180^{\\circ}\\), so \\(\\angle XZY = 180 − 89 = 91\\) and \\(180 − 91 − 52 = 37\\); they are equal corresponding angles, so \\(\\angle XZY = 89\\).",
        "remediation": "On parallel lines, alternate and corresponding angles are equal; co-interior angles add to 180°."
      },
      {
        "misconceptionId": "G7-PARALLELPAIR:r11-C",
        "description": "Chose \\(76^{\\circ}\\)",
        "rootCause": "Angle Pair Misnamed on Parallel Lines (Equal or Adding to 180) — Assumed ∠XZY equals ∠XYZ \\((52^{\\circ})\\) and ignored ∠XNM; \\(180 − 52 − 52 = 76\\), but ∠XZY is \\(89\\) by corresponding angles, so ∠YXZ is \\(180 − 89 − 52 = 39\\).",
        "remediation": "On parallel lines, alternate and corresponding angles are equal; co-interior angles add to 180°."
      },
      {
        "misconceptionId": "G7-THIRDANGLE:r11-D",
        "description": "Chose \\(141^{\\circ}\\)",
        "rootCause": "Third Angle Not Taken From the Total (Angle Sum) — Added the two given angles \\((89 + 52 = 141)\\) and stopped; ∠YXZ is what is left of \\(180^{\\circ}\\): \\(180 − 141 = 39\\).",
        "remediation": "The angles of a triangle add to 180°: add the known angles, then take the total away from 180°."
      }
    ]
  },
  {
    "itemId": "r12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Constructions",
    "question": "Arcs of \\(11\\) cm and \\(4\\) cm from the ends of \\(PQ = x\\) cm cross when \\(x\\) is",
    "options": [
      {
        "text": "more than \\(15\\) cm",
        "correct": false,
        "feedback": "Chose more than \\(15\\) cm. Added the two arcs, \\(11 + 4 = 15\\), and made \\(15\\) the smallest value; \\(15\\) is the largest, because the base must be less than \\(11 + 4\\).",
        "misconceptionId": "G7-CONSTRUCT:r12-A"
      },
      {
        "text": "more than \\(4\\) cm and less than \\(15\\) cm",
        "correct": false,
        "feedback": "Chose more than \\(4\\) cm and less than \\(15\\) cm. Took the shorter arc \\(4\\) cm as the lower limit; the lower limit is the difference \\(11 − 4 = 7\\), because a base of \\(5\\) cm leaves the arcs apart.",
        "misconceptionId": "G7-CONSTRUCT:r12-B"
      },
      {
        "text": "more than \\(7\\) cm and less than \\(11\\) cm",
        "correct": false,
        "feedback": "Chose more than \\(7\\) cm and less than \\(11\\) cm. Capped the base at the longer arc \\(11\\) cm; the base may be longer than \\(11\\) cm, up to \\(11 + 4 = 15\\).",
        "misconceptionId": "G7-CONSTRUCT:r12-C"
      },
      {
        "text": "more than \\(7\\) cm and less than \\(15\\) cm",
        "correct": true,
        "feedback": "Correct. The arcs cross when \\(x\\) is more than \\(11 − 4 = 7\\) and less than \\(11 + 4 = 15\\); outside that range they miss or only touch."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the range of the third side for an SSS construction.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-CONSTRUCT:r12-A",
        "description": "Chose more than \\(15\\) cm",
        "rootCause": "Construction Step Misused (Compass Arcs on an Angle) — Added the two arcs, \\(11 + 4 = 15\\), and made \\(15\\) the smallest value; \\(15\\) is the largest, because the base must be less than \\(11 + 4\\).",
        "remediation": "The compass point stays on the centre and the setting is the distance to the pencil. Equal arcs from both ends of a segment give 60°; wider equal arcs from two marks give a perpendicular or a bisector."
      },
      {
        "misconceptionId": "G7-CONSTRUCT:r12-B",
        "description": "Chose more than \\(4\\) cm and less than \\(15\\) cm",
        "rootCause": "Construction Step Misused (Compass Arcs on an Angle) — Took the shorter arc \\(4\\) cm as the lower limit; the lower limit is the difference \\(11 − 4 = 7\\), because a base of \\(5\\) cm leaves the arcs apart.",
        "remediation": "The compass point stays on the centre and the setting is the distance to the pencil. Equal arcs from both ends of a segment give 60°; wider equal arcs from two marks give a perpendicular or a bisector."
      },
      {
        "misconceptionId": "G7-CONSTRUCT:r12-C",
        "description": "Chose more than \\(7\\) cm and less than \\(11\\) cm",
        "rootCause": "Construction Step Misused (Compass Arcs on an Angle) — Capped the base at the longer arc \\(11\\) cm; the base may be longer than \\(11\\) cm, up to \\(11 + 4 = 15\\).",
        "remediation": "The compass point stays on the centre and the setting is the distance to the pencil. Equal arcs from both ends of a segment give 60°; wider equal arcs from two marks give a perpendicular or a bisector."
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
  title: "Angles, Triangles and Constructions — Synthesis",
  subtitle: "Grade 7 · Level 3 · Synthesis",
  description: "Angle pairs and angles on a line, parallel lines and a transversal, angles in a triangle, sides, altitudes and medians, congruent triangles, and constructions — warm-up, diagnostic, and spaced recheck for synthesis.",
  clusterNames: CLUSTER_NAMES,
  gateReviewHTML: "<p><strong>Warm-up done.</strong> This level joins ideas together: working back from an output to the input it came from, working back from a result, joining two ideas in one question, judging whether a statement is true, and finding the first wrong step in someone's working. Many join two, so write your working before you choose. It is untimed. In this chapter points and lines are named with capital letters, an angle is written with three letters or the sign ∠ and its size in degrees, a length is written in centimetres, and the letter x stands for a number. Some questions show a picture of lines, angles or triangles. A picture marked as not drawn to scale must not be measured. Multiplication between numbers is written × and division ÷.</p><p>You will meet all six topics, mixed together. Take your time.</p>",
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
