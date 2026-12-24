// Angles, Triangles and Constructions — Grade 7, Level 4 (Speed & Strategy).
// Warm-up, diagnostic and spaced recheck items, converted from
// ch07-angles-triangles-constructions-level-4.json (v4 text bank) by seed/tools/convertG7Json.js.
// Run with: node seed/mathSeedG7Ch7AnglesTrianglesConstructionsL4.js
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const MathChapter = require('../model/MathChapter');
const MathQuestion = require('../model/MathQuestion');

const GRADE = "grade-7";
const GRADE_LABEL = "Grade 7";
const CHAPTER_SLUG = "ch-7-angles-triangles-constructions";
const CHAPTER_NAME = "Angles, Triangles and Constructions";
const LEVEL = 4;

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
    "tier": "H",
    "question": "The angles \\(x\\)°, \\((x + 10)\\)° and \\((2x + 30)\\)° lie on a line. Find the largest.",
    "options": [
      {
        "text": "\\(100^{\\circ}\\)",
        "correct": true,
        "feedback": "Correct. The angles add to \\(180^{\\circ}\\): \\(x + x + 10 + 2x + 30 = 4x + 40 = 180\\), so \\(4x = 140\\) and \\(x = 35\\); the angles are \\(35^{\\circ}\\), \\(45^{\\circ}\\) and \\(100^{\\circ}\\), and the largest is \\(100^{\\circ}\\)."
      },
      {
        "text": "\\(45^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(45^{\\circ}\\). Found \\(x = 35\\) correctly but gave the middle angle, \\(35 + 10 = 45\\); the largest angle is \\(2x + 30 = 2 × 35 + 30 = 100\\).",
        "misconceptionId": "G7-XNOTANGLE:w1-B"
      },
      {
        "text": "\\(120^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(120^{\\circ}\\). Left out the constants \\(10\\) and \\(30\\), so \\(x + x + 2x = 4x = 180\\) and \\(x = 45\\); then \\(2 × 45 + 30 = 120\\). The constants add to \\(40\\), so \\(4x + 40 = 180\\) and \\(x = 35\\).",
        "misconceptionId": "G7-CONSTDROP:w1-C"
      },
      {
        "text": "\\(35^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(35^{\\circ}\\). Solved \\(4x + 40 = 180\\) to get \\(x = 35\\) and gave \\(x\\) itself; the largest angle is the expression \\(2x + 30 = 2 × 35 + 30 = 100\\).",
        "misconceptionId": "G7-XNOTANGLE:w1-D"
      }
    ],
    "retryHint": "Add the three angles, set the total equal to \\(180\\), solve for \\(x\\), then work out each angle.",
    "backward": "No Stage 7 source covers solving for \\(x\\) from angles on a line; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-XNOTANGLE:w1-B",
        "description": "Chose \\(45^{\\circ}\\)",
        "rootCause": "Wrong Value Reported (Solved for x Only) — Found \\(x = 35\\) correctly but gave the middle angle, \\(35 + 10 = 45\\); the largest angle is \\(2x + 30 = 2 × 35 + 30 = 100\\).",
        "remediation": "After solving for x, put x back into the expression the question asks about."
      },
      {
        "misconceptionId": "G7-CONSTDROP:w1-C",
        "description": "Chose \\(120^{\\circ}\\)",
        "rootCause": "Terms Ignored When Collecting (Constants Dropped) — Left out the constants \\(10\\) and \\(30\\), so \\(x + x + 2x = 4x = 180\\) and \\(x = 45\\); then \\(2 × 45 + 30 = 120\\).",
        "remediation": "The constants add to \\(40\\), so \\(4x + 40 = 180\\) and \\(x = 35\\)."
      },
      {
        "misconceptionId": "G7-XNOTANGLE:w1-D",
        "description": "Chose \\(35^{\\circ}\\)",
        "rootCause": "Wrong Value Reported (Solved for x Only) — Solved \\(4x + 40 = 180\\) to get \\(x = 35\\) and gave \\(x\\) itself; the largest angle is the expression \\(2x + 30 = 2 × 35 + 30 = 100\\).",
        "remediation": "After solving for x, put x back into the expression the question asks about."
      }
    ]
  },
  {
    "itemId": "w2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Sides, altitudes and medians",
    "tier": "C",
    "question": "\\(AB = AC = 13\\) cm and \\(BC = 10\\) cm, with altitude AD. Find BD.",
    "options": [
      {
        "text": "\\(10\\) cm",
        "correct": false,
        "feedback": "Chose \\(10\\) cm. Took BD as the whole base \\(BC = 10\\) cm; the altitude of an isosceles triangle lands at the midpoint, so \\(BD = 10 ÷ 2 = 5\\).",
        "misconceptionId": "G7-ALTMED:w2-A"
      },
      {
        "text": "\\(5\\) cm",
        "correct": true,
        "feedback": "Correct. \\(AB = AC\\), so the altitude AD lands at the midpoint of BC and \\(BD = 10 ÷ 2 = 5\\) cm."
      },
      {
        "text": "\\(20\\) cm",
        "correct": false,
        "feedback": "Chose \\(20\\) cm. Doubled the base \\((10 × 2 = 20)\\) instead of halving it; BD is half of BC, \\(10 ÷ 2 = 5\\).",
        "misconceptionId": "G7-OPSWAP:w2-C"
      },
      {
        "text": "\\(3\\) cm",
        "correct": false,
        "feedback": "Chose \\(3\\) cm. Subtracted the base from the equal side \\((13 − 10 = 3)\\); the base is split in half by the altitude, so \\(BD = 10 ÷ 2 = 5\\).",
        "misconceptionId": "G7-BISECT:w2-D"
      }
    ],
    "retryHint": "Split the base into two equal parts and find the length of one part.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-ALTMED:w2-A",
        "description": "Chose \\(10\\) cm",
        "rootCause": "Altitude, Median and Side Confused (Lines in a Triangle Geometry) — Took BD as the whole base \\(BC = 10\\) cm; the altitude of an isosceles triangle lands at the midpoint, so \\(BD = 10 ÷ 2 = 5\\).",
        "remediation": "An altitude meets the opposite side at 90°; a median goes to the midpoint of the opposite side."
      },
      {
        "misconceptionId": "G7-OPSWAP:w2-C",
        "description": "Chose \\(20\\) cm",
        "rootCause": "Wrong Operation Substituted — Doubled the base \\((10 × 2 = 20)\\) instead of halving it; BD is half of BC, \\(10 ÷ 2 = 5\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G7-BISECT:w2-D",
        "description": "Chose \\(3\\) cm",
        "rootCause": "Bisected Angle Halved or Doubled Wrongly (Angle Bisector) — Subtracted the base from the equal side \\((13 − 10 = 3)\\); the base is split in half by the altitude, so \\(BD = 10 ÷ 2 = 5\\).",
        "remediation": "A bisector splits an angle into two equal halves: half = whole ÷ 2, and whole = half × 2. Check which one the question gives and which it asks for."
      }
    ]
  },
  {
    "itemId": "w3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Parallel lines and a transversal",
    "tier": "C",
    "question": "Co-interior angles on AB ∥ CD are \\((3x + 20)\\)° and \\((x + 40)\\)°. Find \\(x\\).",
    "options": [
      {
        "text": "\\(x = 10\\)",
        "correct": false,
        "feedback": "Chose \\(x = 10\\). Made the angles equal, \\(3x + 20 = x + 40\\), so \\(x = 10\\). Co-interior angles add to \\(180^{\\circ}\\), so \\(3x + 20 + x + 40 = 180\\).",
        "misconceptionId": "G7-PARALLELPAIR:w3-A"
      },
      {
        "text": "\\(x = 75\\)",
        "correct": false,
        "feedback": "Chose \\(x = 75\\). Made the angles add to \\(360^{\\circ}\\): \\(4x + 60 = 360\\) gives \\(x = 75\\). Co-interior angles add to \\(180^{\\circ}\\), so \\(4x + 60 = 180\\).",
        "misconceptionId": "G7-PARALLELPAIR:w3-B"
      },
      {
        "text": "\\(x = 30\\)",
        "correct": true,
        "feedback": "Correct. Co-interior angles on parallel lines add to \\(180^{\\circ}\\): \\(3x + 20 + x + 40 = 180\\), so \\(4x + 60 = 180\\), \\(4x = 120\\) and \\(x = 30\\)."
      },
      {
        "text": "\\(x = 45\\)",
        "correct": false,
        "feedback": "Chose \\(x = 45\\). Dropped the constants \\(20\\) and \\(40\\), so \\(4x = 180\\) and \\(x = 45\\). The constants add to \\(60\\), so \\(4x + 60 = 180\\) and \\(4x = 120\\).",
        "misconceptionId": "G7-CONSTDROP:w3-D"
      }
    ],
    "retryHint": "Decide whether these two angles are equal or add up, then write the equation before solving it.",
    "backward": "No Stage 7 source covers an equation in \\(x\\) on co-interior angles; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-PARALLELPAIR:w3-A",
        "description": "Chose \\(x = 10\\)",
        "rootCause": "Angle Pair Misnamed on Parallel Lines (Equal or Adding to 180) — Made the angles equal, \\(3x + 20 = x + 40\\), so \\(x = 10\\).",
        "remediation": "Co-interior angles add to \\(180^{\\circ}\\), so \\(3x + 20 + x + 40 = 180\\)."
      },
      {
        "misconceptionId": "G7-PARALLELPAIR:w3-B",
        "description": "Chose \\(x = 75\\)",
        "rootCause": "Angle Pair Misnamed on Parallel Lines (Equal or Adding to 180) — Made the angles add to \\(360^{\\circ}\\): \\(4x + 60 = 360\\) gives \\(x = 75\\).",
        "remediation": "Co-interior angles add to \\(180^{\\circ}\\), so \\(4x + 60 = 180\\)."
      },
      {
        "misconceptionId": "G7-CONSTDROP:w3-D",
        "description": "Chose \\(x = 45\\)",
        "rootCause": "Terms Ignored When Collecting (Constants Dropped) — Dropped the constants \\(20\\) and \\(40\\), so \\(4x = 180\\) and \\(x = 45\\).",
        "remediation": "The constants add to \\(60\\), so \\(4x + 60 = 180\\) and \\(4x = 120\\)."
      }
    ]
  },
  {
    "itemId": "w4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Congruent triangles",
    "tier": "C",
    "question": "triangle DEF ≅ triangle GHJ, DE equals GH and EF equals HJ. Which extra fact gives SAS?",
    "options": [
      {
        "text": "DF equals GJ",
        "correct": false,
        "feedback": "Chose DF equals GJ. Added the third side DF equals GJ, but that gives SSS, not SAS; SAS needs an angle.",
        "misconceptionId": "G7-CONGRUENCE:w4-A"
      },
      {
        "text": "∠EDF equals ∠HGJ",
        "correct": false,
        "feedback": "Chose ∠EDF equals ∠HGJ. Took the angle at D, but it is not between the equal sides DE and EF, so it gives SSA, not SAS.",
        "misconceptionId": "G7-CONGRUENCE:w4-B"
      },
      {
        "text": "∠EFD equals ∠HJG",
        "correct": false,
        "feedback": "Chose ∠EFD equals ∠HJG. Took the angle at F, which sits at the end of EF but not between DE and EF, so it gives SSA, not SAS.",
        "misconceptionId": "G7-CONGRUENCE:w4-C"
      },
      {
        "text": "∠DEF equals ∠GHJ",
        "correct": true,
        "feedback": "Correct. The equal sides are DE and EF, and ∠DEF lies between them, so ∠DEF equals ∠GHJ gives SAS."
      }
    ],
    "retryHint": "Find the vertex shared by the two equal sides, then name the angle at that vertex.",
    "backward": "Extended here beyond Stage 8: choosing the extra fact that completes a criterion.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-CONGRUENCE:w4-A",
        "description": "Chose DF equals GJ",
        "rootCause": "Congruence Condition Misread (SSS, SAS, ASA, RHS Shape) — Added the third side DF equals GJ, but that gives SSS, not SAS; SAS needs an angle.",
        "remediation": "SSS: three sides; SAS: two sides and the angle between them; ASA: two angles and the side between them; RHS: right angle, hypotenuse and a side. SSA and AAA do not prove congruence."
      },
      {
        "misconceptionId": "G7-CONGRUENCE:w4-B",
        "description": "Chose ∠EDF equals ∠HGJ",
        "rootCause": "Congruence Condition Misread (SSS, SAS, ASA, RHS Shape) — Took the angle at D, but it is not between the equal sides DE and EF, so it gives SSA, not SAS.",
        "remediation": "SSS: three sides; SAS: two sides and the angle between them; ASA: two angles and the side between them; RHS: right angle, hypotenuse and a side. SSA and AAA do not prove congruence."
      },
      {
        "misconceptionId": "G7-CONGRUENCE:w4-C",
        "description": "Chose ∠EFD equals ∠HJG",
        "rootCause": "Congruence Condition Misread (SSS, SAS, ASA, RHS Shape) — Took the angle at F, which sits at the end of EF but not between DE and EF, so it gives SSA, not SAS.",
        "remediation": "SSS: three sides; SAS: two sides and the angle between them; ASA: two angles and the side between them; RHS: right angle, hypotenuse and a side. SSA and AAA do not prove congruence."
      }
    ]
  },
  {
    "itemId": "w5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Angles in a triangle",
    "tier": "H",
    "question": "Exterior angle \\(78^{\\circ}\\), opposite interior angles \\(x\\)° and \\((x + 12)\\)°. Find the value of \\(x\\).",
    "options": [
      {
        "text": "\\(x = 39\\)",
        "correct": false,
        "feedback": "Chose \\(x = 39\\). Halved \\(78\\) \\((78 ÷ 2 = 39)\\) and ignored the \\(12\\), as if both angles were \\(x\\); the second angle is \\(12\\) more, so \\(2x + 12 = 78\\) and \\(x = 33\\).",
        "misconceptionId": "G7-BISECT:w5-A"
      },
      {
        "text": "\\(x = 66\\)",
        "correct": false,
        "feedback": "Chose \\(x = 66\\). Took the \\(12\\) off once \\((78 − 12 = 66)\\) and never shared the rest between the two \\(x\\) angles; \\(2x = 66\\), so \\(x = 33\\).",
        "misconceptionId": "G7-ORDER:w5-B"
      },
      {
        "text": "\\(x = 45\\)",
        "correct": false,
        "feedback": "Chose \\(x = 45\\). Added the \\(12\\) (\\(78 + 12 = 90\\), \\(90 ÷ 2 = 45\\)) instead of subtracting it; the equation is \\(2x + 12 = 78\\), so \\(2x = 66\\) and \\(x = 33\\).",
        "misconceptionId": "G7-OPSWAP:w5-C"
      },
      {
        "text": "\\(x = 33\\)",
        "correct": true,
        "feedback": "Correct. The two opposite angles add to the exterior angle: \\(x + (x + 12) = 78\\), so \\(2x = 66\\) and \\(x = 33\\)."
      }
    ],
    "retryHint": "Write the two opposite angles added together equal to the exterior angle, then collect the \\(x\\) terms and solve.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-BISECT:w5-A",
        "description": "Chose \\(x = 39\\)",
        "rootCause": "Bisected Angle Halved or Doubled Wrongly (Angle Bisector) — Halved \\(78\\) \\((78 ÷ 2 = 39)\\) and ignored the \\(12\\), as if both angles were \\(x\\); the second angle is \\(12\\) more, so \\(2x + 12 = 78\\) and \\(x = 33\\).",
        "remediation": "A bisector splits an angle into two equal halves: half = whole ÷ 2, and whole = half × 2. Check which one the question gives and which it asks for."
      },
      {
        "misconceptionId": "G7-ORDER:w5-B",
        "description": "Chose \\(x = 66\\)",
        "rootCause": "Numbers Compared or Ordered Incorrectly — Took the \\(12\\) off once \\((78 − 12 = 66)\\) and never shared the rest between the two \\(x\\) angles; \\(2x = 66\\), so \\(x = 33\\).",
        "remediation": "Compare the number of digits first, then the digits place by place from the left."
      },
      {
        "misconceptionId": "G7-OPSWAP:w5-C",
        "description": "Chose \\(x = 45\\)",
        "rootCause": "Wrong Operation Substituted — Added the \\(12\\) (\\(78 + 12 = 90\\), \\(90 ÷ 2 = 45\\)) instead of subtracting it; the equation is \\(2x + 12 = 78\\), so \\(2x = 66\\) and \\(x = 33\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "w6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Constructions",
    "tier": "C",
    "question": "\\(\\angle PQR = 50^{\\circ}\\), \\(\\angle QRP = 60^{\\circ}\\), \\(\\angle RPQ = 70^{\\circ}\\). Is the triangle unique, and why?",
    "options": [
      {
        "text": "Yes: the angles add to \\(180^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose Yes: the angles add to \\(180^{\\circ}\\). Used the sum \\(50 + 60 + 70 = 180\\) as the test; the sum only shows the triangle can exist, and many sizes have these angles.",
        "misconceptionId": "G7-INCOMPLETE:w6-A"
      },
      {
        "text": "No: three angles fix only the shape, not the size",
        "correct": true,
        "feedback": "Correct. The angles add to \\(180^{\\circ}\\), so a triangle exists, but every enlargement has the same three angles, so it is not unique."
      },
      {
        "text": "No: the angles do not add to \\(180^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose No: the angles do not add to \\(180^{\\circ}\\). Added wrongly; \\(50 + 60 + 70 = 180\\), so the angles do fit a triangle, which is not the reason it fails to be unique.",
        "misconceptionId": "G7-ANGLESUM:w6-C"
      },
      {
        "text": "Yes: three parts are given",
        "correct": false,
        "feedback": "Chose Yes: three parts are given. Counted the three angles as enough because there are three of them; three angles with no side fix only the shape.",
        "misconceptionId": "G7-INCOMPLETE:w6-D"
      }
    ],
    "retryHint": "Ask whether a bigger copy of the triangle would have the same three angles.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-INCOMPLETE:w6-A",
        "description": "Chose Yes: the angles add to \\(180^{\\circ}\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Used the sum \\(50 + 60 + 70 = 180\\) as the test; the sum only shows the triangle can exist, and many sizes have these angles.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G7-ANGLESUM:w6-C",
        "description": "Chose No: the angles do not add to \\(180^{\\circ}\\)",
        "rootCause": "Angle Total Used Wrongly (Line, Point, Triangle, Quadrilateral) — Added wrongly; \\(50 + 60 + 70 = 180\\), so the angles do fit a triangle, which is not the reason it fails to be unique.",
        "remediation": "Angles on a straight line add to 180°, round a point to 360°, in a triangle to 180° and in a quadrilateral to 360°. Take every given angle off the right total."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:w6-D",
        "description": "Chose Yes: three parts are given",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Counted the three angles as enough because there are three of them; three angles with no side fix only the shape.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "w7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Angle pairs and angles on a line",
    "tier": "H",
    "question": "Complementary angles: ∠PQR is \\((3x + 5)\\)°, ∠RQS is \\((2x + 10)\\)°. Which step is first wrong? Step 1: \\((3x + 5) + (2x + 10) = 90\\). Step 2: \\(5x + 15 = 90\\), so \\(5x = 105\\). Step 3: \\(x = 21\\).",
    "options": [
      {
        "text": "Step 2: \\(5x + 15 = 90\\), so \\(5x = 105\\)",
        "correct": true,
        "feedback": "Correct. Step 2 adds \\(15\\) to \\(90\\) instead of taking it away: \\(5x + 15 = 90\\) gives \\(5x = 90 − 15 = 75\\), so \\(x = 15\\), not \\(21\\)."
      },
      {
        "text": "Step 1: \\((3x + 5) + (2x + 10) = 90\\)",
        "correct": false,
        "feedback": "Chose Step 1: \\((3x + 5) + (2x + 10) = 90\\). Believed any two angles beside each other add to \\(180^{\\circ}\\); complementary angles add to \\(90^{\\circ}\\), so Step 1 is right.",
        "misconceptionId": "G7-STEP:w7-B"
      },
      {
        "text": "Step 3: \\(x = 21\\)",
        "correct": false,
        "feedback": "Chose Step 3: \\(x = 21\\). Thought solving \\(5x = 105\\) meant multiplying, \\(105 × 5 = 525\\), so \\(21\\) looked wrong; the inverse of multiplying by \\(5\\) is dividing, and \\(105 ÷ 5 = 21\\), so Step 3 follows from Step 2.",
        "misconceptionId": "G7-STEP:w7-C"
      },
      {
        "text": "No step is wrong",
        "correct": false,
        "feedback": "Chose No step is wrong. Saw that \\(105 ÷ 5 = 21\\) is a whole number and stopped checking; Step 2 should give \\(5x = 75\\).",
        "misconceptionId": "G7-STEP:w7-D"
      }
    ],
    "retryHint": "Check each line against the line before it, using the numbers.",
    "backward": "No Stage 7 source covers spotting the first wrong step in an angle chase; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-STEP:w7-B",
        "description": "Chose Step 1: \\((3x + 5) + (2x + 10) = 90\\)",
        "rootCause": "Error Location Misidentified — Believed any two angles beside each other add to \\(180^{\\circ}\\); complementary angles add to \\(90^{\\circ}\\), so Step 1 is right.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G7-STEP:w7-C",
        "description": "Chose Step 3: \\(x = 21\\)",
        "rootCause": "Error Location Misidentified — Thought solving \\(5x = 105\\) meant multiplying, \\(105 × 5 = 525\\), so \\(21\\) looked wrong; the inverse of multiplying by \\(5\\) is dividing, and \\(105 ÷ 5 = 21\\), so Step 3 follows from Step 2.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G7-STEP:w7-D",
        "description": "Chose No step is wrong",
        "rootCause": "Error Location Misidentified — Saw that \\(105 ÷ 5 = 21\\) is a whole number and stopped checking; Step 2 should give \\(5x = 75\\).",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      }
    ]
  },
  {
    "itemId": "w8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Sides, altitudes and medians",
    "tier": "C",
    "question": "Can \\(PQ = 6\\) cm, \\(QR = 6\\) cm, \\(RP = 12\\) cm form a triangle, and why?",
    "options": [
      {
        "text": "Yes: two sides are equal",
        "correct": false,
        "feedback": "Chose Yes: two sides are equal. Took two equal sides as enough; the arcs from both ends of RP must cross, and \\(6 + 6 = 12\\) only touches.",
        "misconceptionId": "G7-CONSTRUCT:w8-A"
      },
      {
        "text": "Yes: \\(6 + 12 = 18\\) is more than \\(6\\)",
        "correct": false,
        "feedback": "Chose Yes: \\(6 + 12 = 18\\) is more than \\(6\\). Tested the longest side with one short side; the test uses the two shorter sides, \\(6 + 6 = 12\\) against \\(12\\).",
        "misconceptionId": "G7-TRIINEQ:w8-B"
      },
      {
        "text": "No: \\(6 + 6 = 12\\), which is not more than \\(12\\)",
        "correct": true,
        "feedback": "Correct. The two shorter sides give \\(6 + 6 = 12\\), which is not more than \\(12\\), so the arcs only touch and there is no triangle."
      },
      {
        "text": "No: \\(12\\) is more than \\(6\\)",
        "correct": false,
        "feedback": "Chose No: \\(12\\) is more than \\(6\\). Rejected any side longer than the others; sides may differ, and the test is whether the two shorter ones add to more than the longest.",
        "misconceptionId": "G7-TRIINEQ:w8-D"
      }
    ],
    "retryHint": "Add the two shorter sides and compare with the longest.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-CONSTRUCT:w8-A",
        "description": "Chose Yes: two sides are equal",
        "rootCause": "Construction Step Misused (Compass Arcs on an Angle) — Took two equal sides as enough; the arcs from both ends of RP must cross, and \\(6 + 6 = 12\\) only touches.",
        "remediation": "The compass point stays on the centre and the setting is the distance to the pencil. Equal arcs from both ends of a segment give 60°; wider equal arcs from two marks give a perpendicular or a bisector."
      },
      {
        "misconceptionId": "G7-TRIINEQ:w8-B",
        "description": "Chose Yes: \\(6 + 12 = 18\\) is more than \\(6\\)",
        "rootCause": "Triangle Side Rule Misapplied (Two Shorter Sides Must Total More) — Tested the longest side with one short side; the test uses the two shorter sides, \\(6 + 6 = 12\\) against \\(12\\).",
        "remediation": "Three lengths make a triangle only if the two shorter ones add to more than the longest. The third side lies between the difference and the sum of the other two."
      },
      {
        "misconceptionId": "G7-TRIINEQ:w8-D",
        "description": "Chose No: \\(12\\) is more than \\(6\\)",
        "rootCause": "Triangle Side Rule Misapplied (Two Shorter Sides Must Total More) — Rejected any side longer than the others; sides may differ, and the test is whether the two shorter ones add to more than the longest.",
        "remediation": "Three lengths make a triangle only if the two shorter ones add to more than the longest. The third side lies between the difference and the sum of the other two."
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
    "tier": "S",
    "question": "The outer rays form a line. Which statement about \\(62^{\\circ}\\) and \\(x\\) is true?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 281.2 191.166\" width=\"281.2\" height=\"191.166\" role=\"img\" aria-label=\"3 rays from one point, drawn in order round the point; marked: 62° between the first and second rays; x between the second and third rays. The figure is not drawn to scale.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>3 rays from one point, drawn in order round the point; marked: 62° between the first and second rays; x between the second and third rays. The figure is not drawn to scale.</title>\n<line class=\"ray\" x1=\"140.6\" y1=\"131.166\" x2=\"221.2\" y2=\"131.166\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"140.6\" y1=\"131.166\" x2=\"178.439\" y2=\"60\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"140.6\" y1=\"131.166\" x2=\"60\" y2=\"131.166\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<path class=\"angle-arc\" d=\"M 167.9 131.166 A 27.3 27.3 0 0 0 153.417 107.061\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2\"/>\n<text class=\"angle-label\" x=\"181.907\" y=\"106.346\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">62°</text>\n<path class=\"angle-arc\" d=\"M 153.417 107.061 A 27.3 27.3 0 0 0 113.3 131.166\" fill=\"none\" stroke=\"#051230\" stroke-width=\"2.4\" stroke-dasharray=\"7 4\"/>\n<text class=\"angle-label\" x=\"118.994\" y=\"95.207\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">x</text>\n</svg></div>",
    "options": [
      {
        "text": "They are vertically opposite, so \\(x = 62^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose They are vertically opposite, so \\(x = 62^{\\circ}\\). Called the angles opposite because they share a point; vertically opposite angles lie across a crossing, but here the angles are neighbours on a line, and \\(x\\) is not equal to \\(62^{\\circ}\\).",
        "misconceptionId": "G7-OPPOSITE:d1-A"
      },
      {
        "text": "They are a linear pair, so \\(x = 62^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose They are a linear pair, so \\(x = 62^{\\circ}\\). Named the pair correctly but took the two angles as equal; a linear pair adds to \\(180^{\\circ}\\), so \\(x = 180 − 62 = 118\\).",
        "misconceptionId": "G7-OPPOSITE:d1-B"
      },
      {
        "text": "They are complementary, so \\(x = 28^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose They are complementary, so \\(x = 28^{\\circ}\\). Used \\(90^{\\circ}\\) for the total \\((90 − 62 = 28)\\), but the two angles make a straight line of \\(180^{\\circ}\\), not a right angle; \\(x = 180 − 62 = 118\\).",
        "misconceptionId": "G7-RIGHTASSUME:d1-C"
      },
      {
        "text": "They are a linear pair, so \\(x = 118^{\\circ}\\)",
        "correct": true,
        "feedback": "Correct. The two angles are neighbours that fill a straight line, so they are a linear pair and add to \\(180^{\\circ}\\): \\(x = 180 − 62 = 118^{\\circ}\\)."
      }
    ],
    "backward": "No Stage 7 source covers naming a linear pair; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-OPPOSITE:d1-A",
        "description": "Chose They are vertically opposite, so \\(x = 62^{\\circ}\\)",
        "rootCause": "Opposite and Neighbouring Angles Confused (Crossing Lines) — Called the angles opposite because they share a point; vertically opposite angles lie across a crossing, but here the angles are neighbours on a line, and \\(x\\) is not equal to \\(62^{\\circ}\\).",
        "remediation": "Where two lines cross, opposite angles are equal and neighbouring angles (sharing an arm on a straight line) add to 180°."
      },
      {
        "misconceptionId": "G7-OPPOSITE:d1-B",
        "description": "Chose They are a linear pair, so \\(x = 62^{\\circ}\\)",
        "rootCause": "Opposite and Neighbouring Angles Confused (Crossing Lines) — Named the pair correctly but took the two angles as equal; a linear pair adds to \\(180^{\\circ}\\), so \\(x = 180 − 62 = 118\\).",
        "remediation": "Where two lines cross, opposite angles are equal and neighbouring angles (sharing an arm on a straight line) add to 180°."
      },
      {
        "misconceptionId": "G7-RIGHTASSUME:d1-C",
        "description": "Chose They are complementary, so \\(x = 28^{\\circ}\\)",
        "rootCause": "Right Angle Taken Where None Is Given (Angle Total) — Used \\(90^{\\circ}\\) for the total \\((90 − 62 = 28)\\), but the two angles make a straight line of \\(180^{\\circ}\\), not a right angle; \\(x = 180 − 62 = 118\\).",
        "remediation": "Use a right angle only when the figure marks it or the words say perpendicular. A straight line is 180°, two right angles, not one."
      }
    ]
  },
  {
    "itemId": "d2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Sides, altitudes and medians",
    "tier": "S",
    "question": "Sides are \\(5\\) cm, \\(6\\) cm and \\(x\\) cm. Find the greatest whole value of \\(x\\).",
    "options": [
      {
        "text": "\\(x = 10\\)",
        "correct": true,
        "feedback": "Correct. \\(x\\) must be less than \\(5 + 6 = 11\\), so the greatest whole value is \\(x = 10\\)."
      },
      {
        "text": "\\(x = 1\\)",
        "correct": false,
        "feedback": "Chose \\(x = 1\\). Subtracted the sides \\((6 − 5 = 1)\\) and gave the lower limit; the greatest value comes from the sum, \\(5 + 6 = 11\\), and \\(x\\) must be less than it.",
        "misconceptionId": "G7-TRIINEQ:d2-B"
      },
      {
        "text": "\\(x = 30\\)",
        "correct": false,
        "feedback": "Chose \\(x = 30\\). Multiplied the sides \\((5 × 6 = 30)\\) instead of adding them; \\(x\\) must be less than \\(5 + 6 = 11\\).",
        "misconceptionId": "G7-OPSWAP:d2-C"
      },
      {
        "text": "\\(x = 11\\)",
        "correct": false,
        "feedback": "Chose \\(x = 11\\). Added the two sides \\((5 + 6 = 11)\\) and took the total itself; with \\(x = 11\\) the sides lie flat, so \\(x\\) must be less than \\(11\\) and the greatest whole value is \\(10\\).",
        "misconceptionId": "G7-TRIINEQ:d2-D"
      }
    ],
    "backward": "Extended here beyond Stage 8: the range of the third side.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-TRIINEQ:d2-B",
        "description": "Chose \\(x = 1\\)",
        "rootCause": "Triangle Side Rule Misapplied (Two Shorter Sides Must Total More) — Subtracted the sides \\((6 − 5 = 1)\\) and gave the lower limit; the greatest value comes from the sum, \\(5 + 6 = 11\\), and \\(x\\) must be less than it.",
        "remediation": "Three lengths make a triangle only if the two shorter ones add to more than the longest. The third side lies between the difference and the sum of the other two."
      },
      {
        "misconceptionId": "G7-OPSWAP:d2-C",
        "description": "Chose \\(x = 30\\)",
        "rootCause": "Wrong Operation Substituted — Multiplied the sides \\((5 × 6 = 30)\\) instead of adding them; \\(x\\) must be less than \\(5 + 6 = 11\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G7-TRIINEQ:d2-D",
        "description": "Chose \\(x = 11\\)",
        "rootCause": "Triangle Side Rule Misapplied (Two Shorter Sides Must Total More) — Added the two sides \\((5 + 6 = 11)\\) and took the total itself; with \\(x = 11\\) the sides lie flat, so \\(x\\) must be less than \\(11\\) and the greatest whole value is \\(10\\).",
        "remediation": "Three lengths make a triangle only if the two shorter ones add to more than the longest. The third side lies between the difference and the sum of the other two."
      }
    ]
  },
  {
    "itemId": "d3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Parallel lines and a transversal",
    "tier": "T",
    "question": "AB ∥ CD. Which step is first wrong in finding \\(x\\)? Step 1: The angle opposite \\(70^{\\circ}\\) is \\(70^{\\circ}\\). Step 2: That angle and \\(x\\) are co-interior, so \\(70 + x = 180^{\\circ}\\). Step 3: So \\(x = 180 − 70 = 110^{\\circ}\\).<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 312.419 250.496\" width=\"312.419\" height=\"250.496\" role=\"img\" aria-label=\"Two parallel lines, each marked with a single arrow, are cut by a straight line at P on the upper parallel and Q on the lower; marked: 70° upper left at P; x upper right at Q. The figure is not drawn to scale.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>Two parallel lines, each marked with a single arrow, are cut by a straight line at P on the upper parallel and Q on the lower; marked: 70° upper left at P; x upper right at Q. The figure is not drawn to scale.</title>\n<line class=\"ray\" x1=\"80.819\" y1=\"96.648\" x2=\"252.419\" y2=\"96.648\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"60\" y1=\"153.848\" x2=\"231.6\" y2=\"153.848\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"132.461\" y1=\"190.496\" x2=\"179.958\" y2=\"60\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<path class=\"par-mark\" d=\"M 160.004 92.515 L 166.619 96.648 L 160.004 100.781\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/>\n<path class=\"par-mark\" d=\"M 139.185 149.715 L 145.8 153.848 L 139.185 157.981\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/>\n<path class=\"angle-arc\" d=\"M 193.919 96.648 A 27.3 27.3 0 0 0 175.956 70.994\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2\"/>\n<text class=\"angle-label\" x=\"205.956\" y=\"69.104\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">70°</text>\n<path class=\"angle-arc\" d=\"M 155.137 128.194 A 27.3 27.3 0 0 0 118.5 153.848\" fill=\"none\" stroke=\"#051230\" stroke-width=\"2.4\" stroke-dasharray=\"7 4\"/>\n<text class=\"angle-label\" x=\"121.667\" y=\"119.382\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">x</text>\n</svg></div>",
    "options": [
      {
        "text": "Step 1: The angle opposite \\(70^{\\circ}\\) is \\(70^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose Step 1: The angle opposite \\(70^{\\circ}\\) is \\(70^{\\circ}\\). Took vertically opposite angles as adding to \\(180^{\\circ}\\), so thought the opposite angle should be \\(110^{\\circ}\\); vertically opposite angles are equal, so the angle opposite \\(70^{\\circ}\\) is \\(70^{\\circ}\\).",
        "misconceptionId": "G7-OPPOSITE:d3-A"
      },
      {
        "text": "No step is wrong in finding \\(x = 110^{\\circ}\\)",
        "correct": true,
        "feedback": "Correct. Every step holds: the angle opposite \\(70^{\\circ}\\) is \\(70^{\\circ}\\), it is co-interior with \\(x\\) so \\(70 + x = 180^{\\circ}\\), and \\(x = 180 − 70 = 110^{\\circ}\\)."
      },
      {
        "text": "Step 3: So \\(x = 180 − 70 = 110^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose Step 3: So \\(x = 180 − 70 = 110^{\\circ}\\). Believed the total should be \\(360^{\\circ}\\), so expected \\(360 − 70 = 290^{\\circ}\\) and rejected \\(110^{\\circ}\\); the co-interior sum is \\(180^{\\circ}\\), so \\(180 − 70 = 110^{\\circ}\\) is right.",
        "misconceptionId": "G7-PARALLELPAIR:d3-C"
      },
      {
        "text": "Step 2: That angle and \\(x\\) are co-interior, so \\(70 + x = 180^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose Step 2: That angle and \\(x\\) are co-interior, so \\(70 + x = 180^{\\circ}\\). Read co-interior angles as equal, so expected \\(x = 70^{\\circ}\\) and rejected the sum; co-interior angles on parallel lines add to \\(180^{\\circ}\\), so \\(70 + x = 180^{\\circ}\\) holds.",
        "misconceptionId": "G7-PARALLELPAIR:d3-D"
      }
    ],
    "backward": "No Stage 7 source covers checking written working on parallel lines; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-OPPOSITE:d3-A",
        "description": "Chose Step 1: The angle opposite \\(70^{\\circ}\\) is \\(70^{\\circ}\\)",
        "rootCause": "Opposite and Neighbouring Angles Confused (Crossing Lines) — Took vertically opposite angles as adding to \\(180^{\\circ}\\), so thought the opposite angle should be \\(110^{\\circ}\\); vertically opposite angles are equal, so the angle opposite \\(70^{\\circ}\\) is \\(70^{\\circ}\\).",
        "remediation": "Where two lines cross, opposite angles are equal and neighbouring angles (sharing an arm on a straight line) add to 180°."
      },
      {
        "misconceptionId": "G7-PARALLELPAIR:d3-C",
        "description": "Chose Step 3: So \\(x = 180 − 70 = 110^{\\circ}\\)",
        "rootCause": "Angle Pair Misnamed on Parallel Lines (Equal or Adding to 180) — Believed the total should be \\(360^{\\circ}\\), so expected \\(360 − 70 = 290^{\\circ}\\) and rejected \\(110^{\\circ}\\); the co-interior sum is \\(180^{\\circ}\\), so \\(180 − 70 = 110^{\\circ}\\) is right.",
        "remediation": "On parallel lines, alternate and corresponding angles are equal; co-interior angles add to 180°."
      },
      {
        "misconceptionId": "G7-PARALLELPAIR:d3-D",
        "description": "Chose Step 2: That angle and \\(x\\) are co-interior, so \\(70 + x = 180^{\\circ}\\)",
        "rootCause": "Angle Pair Misnamed on Parallel Lines (Equal or Adding to 180) — Read co-interior angles as equal, so expected \\(x = 70^{\\circ}\\) and rejected the sum; co-interior angles on parallel lines add to \\(180^{\\circ}\\), so \\(70 + x = 180^{\\circ}\\) holds.",
        "remediation": "On parallel lines, alternate and corresponding angles are equal; co-interior angles add to 180°."
      }
    ]
  },
  {
    "itemId": "d4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Congruent triangles",
    "tier": "H",
    "question": "Which extra fact makes triangle ABC ≅ triangle PQR by ASA?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 472.194 288.796\" width=\"472.194\" height=\"288.796\" role=\"img\" aria-label=\"Two triangles side by side, the first on the left: triangle ABC; AB each marked with one tick; the angles at B each marked with one small arc; the second on the right: triangle PQR; PQ each marked with one tick; the angles at Q each marked with one small arc.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>Two triangles side by side, the first on the left: triangle ABC; AB each marked with one tick; the angles at B each marked with one small arc; the second on the right: triangle PQR; PQ each marked with one tick; the angles at Q each marked with one small arc.</title>\n<polygon class=\"tri\" data-names=\"ABC\" points=\"76.544,210.45 193.544,210.45 159.419,78.284\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<polygon class=\"tri\" data-names=\"PQR\" points=\"248.029,135.244 337.657,210.45 396.47,87.27\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<line class=\"tick\" x1=\"135.044\" y1=\"206.29\" x2=\"135.044\" y2=\"214.61\" stroke=\"#4b3317\" stroke-width=\"2\"/>\n<line class=\"tick\" x1=\"295.517\" y1=\"169.66\" x2=\"290.169\" y2=\"176.034\" stroke=\"#4b3317\" stroke-width=\"2\"/>\n<path class=\"eq-arc\" d=\"M 189.514 194.842 A 16.12 16.12 0 0 0 177.424 210.45\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2\"/>\n<path class=\"eq-arc\" d=\"M 344.602 195.903 A 16.12 16.12 0 0 0 325.308 200.088\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2\"/>\n<text class=\"vertex\" x=\"65.7\" y=\"217.62\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\">A</text>\n<text class=\"vertex\" x=\"203.329\" y=\"219.008\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\">B</text>\n<text class=\"vertex\" x=\"161.777\" y=\"65.5\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\">C</text>\n<text class=\"vertex\" x=\"235.114\" y=\"133.766\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\">P</text>\n<text class=\"vertex\" x=\"339.652\" y=\"223.296\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\">Q</text>\n<text class=\"vertex\" x=\"406.494\" y=\"78.992\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\">R</text>\n</svg></div>",
    "options": [
      {
        "text": "BC equals QR",
        "correct": false,
        "feedback": "Chose BC equals QR. Added BC equals QR, but that gives SAS with the angle at B, not ASA, since ASA needs two angles.",
        "misconceptionId": "G7-CONGRUENCE:d4-A"
      },
      {
        "text": "AC equals PR",
        "correct": false,
        "feedback": "Chose AC equals PR. Added AC equals PR; with AB equals PQ and the angle at B that is two sides and a non-included angle, which is SSA, and ASA needs a second angle.",
        "misconceptionId": "G7-CONGRUENCE:d4-B"
      },
      {
        "text": "∠BAC equals ∠QPR",
        "correct": true,
        "feedback": "Correct. AB equals PQ is marked, ∠ABC equals ∠PQR is marked at B, and ∠BAC equals ∠QPR at the other end A gives ASA, with AB between the angles."
      },
      {
        "text": "∠BAC equals ∠QRP",
        "correct": false,
        "feedback": "Chose ∠BAC equals ∠QRP. Took the second angle at A but paired it with R, crossing the letters; A pairs with P, so the fact is not even a matching pair.",
        "misconceptionId": "G7-ANGLENAME:d4-D"
      }
    ],
    "backward": "Extended here beyond Stage 8: choosing the extra fact that completes ASA.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-CONGRUENCE:d4-A",
        "description": "Chose BC equals QR",
        "rootCause": "Congruence Condition Misread (SSS, SAS, ASA, RHS Shape) — Added BC equals QR, but that gives SAS with the angle at B, not ASA, since ASA needs two angles.",
        "remediation": "SSS: three sides; SAS: two sides and the angle between them; ASA: two angles and the side between them; RHS: right angle, hypotenuse and a side. SSA and AAA do not prove congruence."
      },
      {
        "misconceptionId": "G7-CONGRUENCE:d4-B",
        "description": "Chose AC equals PR",
        "rootCause": "Congruence Condition Misread (SSS, SAS, ASA, RHS Shape) — Added AC equals PR; with AB equals PQ and the angle at B that is two sides and a non-included angle, which is SSA, and ASA needs a second angle.",
        "remediation": "SSS: three sides; SAS: two sides and the angle between them; ASA: two angles and the side between them; RHS: right angle, hypotenuse and a side. SSA and AAA do not prove congruence."
      },
      {
        "misconceptionId": "G7-ANGLENAME:d4-D",
        "description": "Chose ∠BAC equals ∠QRP",
        "rootCause": "Angle Named With the Wrong Vertex (Middle Letter) — Took the second angle at A but paired it with R, crossing the letters; A pairs with P, so the fact is not even a matching pair.",
        "remediation": "In ∠ABC the middle letter B is the vertex and BA, BC are the arms. The two arm letters may be swapped, but the vertex always stays in the middle."
      }
    ]
  },
  {
    "itemId": "d5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Angles in a triangle",
    "tier": "C",
    "question": "∠ACB is \\(24^{\\circ}\\) more than ∠BAC. Find ∠BAC.<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 273.4 182.045\" width=\"273.4\" height=\"182.045\" role=\"img\" aria-label=\"A triangle ABC, with A at the left, B at the right and C at the top, and its base extended beyond B; marked: x at A; 138° outside the triangle on the right. The figure is not drawn to scale.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A triangle ABC, with A at the left, B at the right and C at the top, and its base extended beyond B; marked: x at A; 138° outside the triangle on the right. The figure is not drawn to scale.</title>\n<line class=\"ray\" x1=\"60\" y1=\"122.045\" x2=\"169.2\" y2=\"122.045\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"169.2\" y1=\"122.045\" x2=\"100.292\" y2=\"60\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"100.292\" y1=\"60\" x2=\"60\" y2=\"122.045\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"169.2\" y1=\"122.045\" x2=\"213.4\" y2=\"122.045\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<path class=\"angle-arc\" d=\"M 87.3 122.045 A 27.3 27.3 0 0 0 74.869 99.149\" fill=\"none\" stroke=\"#051230\" stroke-width=\"2.4\" stroke-dasharray=\"7 4\"/>\n<text class=\"angle-label\" x=\"96.852\" y=\"102.036\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">x</text>\n<path class=\"angle-arc\" d=\"M 196.5 122.045 A 27.3 27.3 0 0 0 148.912 103.777\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2\"/>\n<text class=\"angle-label\" x=\"185.528\" y=\"79.508\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">138°</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(69^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(69^{\\circ}\\). Halved the exterior angle \\((138 ÷ 2 = 69)\\) and ignored the \\(24^{\\circ}\\); the two opposite angles differ by \\(24\\), so with ∠BAC as \\(x\\), \\(x + (x + 24) = 138\\) and \\(x = 57\\).",
        "misconceptionId": "G7-BISECT:d5-A"
      },
      {
        "text": "\\(57^{\\circ}\\)",
        "correct": true,
        "feedback": "Correct. The exterior angle is the sum of the two opposite angles: \\(x + (x + 24) = 138\\), so \\(2x = 114\\) and ∠BAC is \\(57^{\\circ}\\)."
      },
      {
        "text": "\\(81^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(81^{\\circ}\\). Added the \\(24^{\\circ}\\) back on to ∠BAC \\((57 + 24 = 81)\\), which is ∠ACB, the larger angle, not ∠BAC.",
        "misconceptionId": "G7-COMPARE:d5-C"
      },
      {
        "text": "\\(42^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(42^{\\circ}\\). Subtracted the exterior angle from \\(180^{\\circ}\\) \\((180 − 138 = 42)\\), which is the inside angle at B; the angle asked is ∠BAC, which is \\(57^{\\circ}\\).",
        "misconceptionId": "G7-EXTANGLE:d5-D"
      }
    ],
    "backward": "No Stage 7 source covers an exterior angle when one opposite angle is given by comparison; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-BISECT:d5-A",
        "description": "Chose \\(69^{\\circ}\\)",
        "rootCause": "Bisected Angle Halved or Doubled Wrongly (Angle Bisector) — Halved the exterior angle \\((138 ÷ 2 = 69)\\) and ignored the \\(24^{\\circ}\\); the two opposite angles differ by \\(24\\), so with ∠BAC as \\(x\\), \\(x + (x + 24) = 138\\) and \\(x = 57\\).",
        "remediation": "A bisector splits an angle into two equal halves: half = whole ÷ 2, and whole = half × 2. Check which one the question gives and which it asks for."
      },
      {
        "misconceptionId": "G7-COMPARE:d5-C",
        "description": "Chose \\(81^{\\circ}\\)",
        "rootCause": "Values Not Actually Compared — Added the \\(24^{\\circ}\\) back on to ∠BAC \\((57 + 24 = 81)\\), which is ∠ACB, the larger angle, not ∠BAC.",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
      },
      {
        "misconceptionId": "G7-EXTANGLE:d5-D",
        "description": "Chose \\(42^{\\circ}\\)",
        "rootCause": "Exterior Angle Rule Misused (Triangle Angle) — Subtracted the exterior angle from \\(180^{\\circ}\\) \\((180 − 138 = 42)\\), which is the inside angle at B; the angle asked is ∠BAC, which is \\(57^{\\circ}\\).",
        "remediation": "An exterior angle of a triangle equals the sum of the two opposite interior angles."
      }
    ]
  },
  {
    "itemId": "d6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Constructions",
    "tier": "T",
    "question": "Which step is first wrong in bisecting \\(AB = 12\\) cm? Step 1: Draw \\(AB = 12\\) cm. Step 2: Set the compass to \\(5\\) cm. Step 3: Draw arcs of \\(5\\) cm above and below AB from both ends. Step 4: Join the crossing points.",
    "options": [
      {
        "text": "Step 1: Draw \\(AB = 12\\) cm",
        "correct": false,
        "feedback": "Chose Step 1: Draw \\(AB = 12\\) cm. Halved the segment before drawing it, \\(12 ÷ 2 = 6\\); the segment is drawn at its full length, \\(12\\) cm, and the half is only compared with the width.",
        "misconceptionId": "G7-RAYLINE:d6-A"
      },
      {
        "text": "Step 4: Join the crossing points",
        "correct": false,
        "feedback": "Chose Step 4: Join the crossing points. Thought the join must stop at AB; the line through the two crossing points is the bisector, so this step is right.",
        "misconceptionId": "G7-CONSTRUCT:d6-B"
      },
      {
        "text": "Step 3: Draw arcs of \\(5\\) cm above and below AB from both ends",
        "correct": false,
        "feedback": "Chose Step 3: Draw arcs of \\(5\\) cm above and below AB from both ends. Blamed the arcs because they would not cross; that failure comes from the width in Step 2, and arcs from both ends are right.",
        "misconceptionId": "G7-STEP:d6-C"
      },
      {
        "text": "Step 2: Set the compass to \\(5\\) cm",
        "correct": true,
        "feedback": "Correct. Half of \\(12\\) cm is \\(6\\) cm and \\(5\\) cm is less than \\(6\\) cm, so the arcs from the two ends never cross."
      }
    ],
    "backward": "No Stage 7 source covers finding the first wrong step in a perpendicular bisector construction; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-RAYLINE:d6-A",
        "description": "Chose Step 1: Draw \\(AB = 12\\) cm",
        "rootCause": "Ray, Line and Segment Confused (End Points of a Shape) — Halved the segment before drawing it, \\(12 ÷ 2 = 6\\); the segment is drawn at its full length, \\(12\\) cm, and the half is only compared with the width.",
        "remediation": "A segment stops at both end points, a ray starts at one point and goes on forever one way, a line goes on forever both ways. A closed curve has no ends."
      },
      {
        "misconceptionId": "G7-CONSTRUCT:d6-B",
        "description": "Chose Step 4: Join the crossing points",
        "rootCause": "Construction Step Misused (Compass Arcs on an Angle) — Thought the join must stop at AB; the line through the two crossing points is the bisector, so this step is right.",
        "remediation": "The compass point stays on the centre and the setting is the distance to the pencil. Equal arcs from both ends of a segment give 60°; wider equal arcs from two marks give a perpendicular or a bisector."
      },
      {
        "misconceptionId": "G7-STEP:d6-C",
        "description": "Chose Step 3: Draw arcs of \\(5\\) cm above and below AB from both ends",
        "rootCause": "Error Location Misidentified — Blamed the arcs because they would not cross; that failure comes from the width in Step 2, and arcs from both ends are right.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      }
    ]
  },
  {
    "itemId": "d7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Angle pairs and angles on a line",
    "tier": "S",
    "question": "AB and CD cross at point O. ∠AOC is \\(73^{\\circ}\\). Which statement is true?",
    "options": [
      {
        "text": "∠BOD is \\(73^{\\circ}\\)",
        "correct": true,
        "feedback": "Correct. ∠BOD is vertically opposite ∠AOC, so ∠BOD is \\(73^{\\circ}\\)."
      },
      {
        "text": "∠AOD is \\(73^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose ∠AOD is \\(73^{\\circ}\\). Took ∠AOD, which is next to ∠AOC on line CD, as equal to it; neighbours on a line add to \\(180^{\\circ}\\), so ∠AOD is \\(180 − 73 = 107^{\\circ}\\).",
        "misconceptionId": "G7-OPPOSITE:d7-B"
      },
      {
        "text": "∠BOC is \\(17^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose ∠BOC is \\(17^{\\circ}\\). Subtracted from \\(90\\) \\((90 − 73 = 17)\\), as for a complement; ∠BOC is next to ∠AOC on line AB, so ∠BOC is \\(180 − 73 = 107^{\\circ}\\).",
        "misconceptionId": "G7-COMPSUPP:d7-C"
      },
      {
        "text": "∠BOD is \\(107^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose ∠BOD is \\(107^{\\circ}\\). Took ∠BOD as the angle next to ∠AOC \\((180 − 73 = 107)\\); ∠BOD lies across the crossing from ∠AOC, so it equals ∠AOC.",
        "misconceptionId": "G7-OPPOSITE:d7-D"
      }
    ],
    "backward": "Angles on parallel lines, transversals and intersecting lines, from Stage 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-OPPOSITE:d7-B",
        "description": "Chose ∠AOD is \\(73^{\\circ}\\)",
        "rootCause": "Opposite and Neighbouring Angles Confused (Crossing Lines) — Took ∠AOD, which is next to ∠AOC on line CD, as equal to it; neighbours on a line add to \\(180^{\\circ}\\), so ∠AOD is \\(180 − 73 = 107^{\\circ}\\).",
        "remediation": "Where two lines cross, opposite angles are equal and neighbouring angles (sharing an arm on a straight line) add to 180°."
      },
      {
        "misconceptionId": "G7-COMPSUPP:d7-C",
        "description": "Chose ∠BOC is \\(17^{\\circ}\\)",
        "rootCause": "Complementary and Supplementary Angles Confused — Subtracted from \\(90\\) \\((90 − 73 = 17)\\), as for a complement; ∠BOC is next to ∠AOC on line AB, so ∠BOC is \\(180 − 73 = 107^{\\circ}\\).",
        "remediation": "Complementary angles add to 90°; supplementary angles (and angles on a straight line) add to 180°."
      },
      {
        "misconceptionId": "G7-OPPOSITE:d7-D",
        "description": "Chose ∠BOD is \\(107^{\\circ}\\)",
        "rootCause": "Opposite and Neighbouring Angles Confused (Crossing Lines) — Took ∠BOD as the angle next to ∠AOC \\((180 − 73 = 107)\\); ∠BOD lies across the crossing from ∠AOC, so it equals ∠AOC.",
        "remediation": "Where two lines cross, opposite angles are equal and neighbouring angles (sharing an arm on a straight line) add to 180°."
      }
    ]
  },
  {
    "itemId": "d8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Sides, altitudes and medians",
    "tier": "C",
    "question": "AD is a median, \\(AB = 9\\) cm and \\(AC = 13\\) cm. Perimeter of ACD minus perimeter of ABD?",
    "options": [
      {
        "text": "\\(2\\) cm",
        "correct": false,
        "feedback": "Chose \\(2\\) cm. Halved the difference (\\(13 − 9 = 4\\), then \\(4 ÷ 2 = 2\\)) as if the median shared it between the two triangles; the shared parts cancel and the full \\(4\\) remains.",
        "misconceptionId": "G7-BISECT:d8-A"
      },
      {
        "text": "\\(8\\) cm",
        "correct": false,
        "feedback": "Chose \\(8\\) cm. Doubled the difference \\((4 × 2 = 8)\\), counting it once for each triangle; the difference is counted once, so it stays \\(13 − 9 = 4\\).",
        "misconceptionId": "G7-BISECT:d8-B"
      },
      {
        "text": "\\(4\\) cm",
        "correct": true,
        "feedback": "Correct. Both triangles share AD and D is the midpoint, so \\(BD = DC\\); the perimeters differ by \\(AC − AB = 13 − 9 = 4\\) cm."
      },
      {
        "text": "\\(22\\) cm",
        "correct": false,
        "feedback": "Chose \\(22\\) cm. Added the two sides \\((9 + 13 = 22)\\) instead of comparing them; the shared AD and the equal halves BD and DC cancel, leaving \\(13 − 9 = 4\\).",
        "misconceptionId": "G7-BISECT:d8-D"
      }
    ],
    "backward": "Extended here beyond Stage 8: the median to a midpoint.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-BISECT:d8-A",
        "description": "Chose \\(2\\) cm",
        "rootCause": "Bisected Angle Halved or Doubled Wrongly (Angle Bisector) — Halved the difference (\\(13 − 9 = 4\\), then \\(4 ÷ 2 = 2\\)) as if the median shared it between the two triangles; the shared parts cancel and the full \\(4\\) remains.",
        "remediation": "A bisector splits an angle into two equal halves: half = whole ÷ 2, and whole = half × 2. Check which one the question gives and which it asks for."
      },
      {
        "misconceptionId": "G7-BISECT:d8-B",
        "description": "Chose \\(8\\) cm",
        "rootCause": "Bisected Angle Halved or Doubled Wrongly (Angle Bisector) — Doubled the difference \\((4 × 2 = 8)\\), counting it once for each triangle; the difference is counted once, so it stays \\(13 − 9 = 4\\).",
        "remediation": "A bisector splits an angle into two equal halves: half = whole ÷ 2, and whole = half × 2. Check which one the question gives and which it asks for."
      },
      {
        "misconceptionId": "G7-BISECT:d8-D",
        "description": "Chose \\(22\\) cm",
        "rootCause": "Bisected Angle Halved or Doubled Wrongly (Angle Bisector) — Added the two sides \\((9 + 13 = 22)\\) instead of comparing them; the shared AD and the equal halves BD and DC cancel, leaving \\(13 − 9 = 4\\).",
        "remediation": "A bisector splits an angle into two equal halves: half = whole ÷ 2, and whole = half × 2. Check which one the question gives and which it asks for."
      }
    ]
  },
  {
    "itemId": "d9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Parallel lines and a transversal",
    "tier": "H",
    "question": "AB ∥ CD. Two co-interior angles: one is \\(15^{\\circ}\\) more than twice the other. Find the larger.",
    "options": [
      {
        "text": "\\(120^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(120^{\\circ}\\). Left out the \\(15\\), so \\(x + 2x = 180\\) gave \\(3x = 180\\), \\(x = 60\\) and twice it is \\(120\\). With the \\(15\\), \\(x + (2x + 15) = 180\\), so \\(x = 55\\) and the larger is \\(125^{\\circ}\\).",
        "misconceptionId": "G7-INCOMPLETE:d9-A"
      },
      {
        "text": "\\(125^{\\circ}\\)",
        "correct": true,
        "feedback": "Correct. Let the smaller be \\(x\\): \\(x + (2x + 15) = 180\\), so \\(3x = 165\\) and \\(x = 55\\); the larger is \\(2 × 55 + 15 = 125^{\\circ}\\)."
      },
      {
        "text": "\\(55^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(55^{\\circ}\\). Found the smaller angle correctly, \\(3x + 15 = 180\\) so \\(x = 55\\), but gave it instead of the larger. The larger is \\(2 × 55 + 15 = 125^{\\circ}\\).",
        "misconceptionId": "G7-COMPARE:d9-C"
      },
      {
        "text": "\\(115^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(115^{\\circ}\\). Read \\(15^{\\circ}\\) more as \\(15^{\\circ}\\) less: \\(x + (2x − 15) = 180\\) gives \\(3x = 195\\), \\(x = 65\\) and \\(2 × 65 − 15 = 115\\). More means plus: \\(x + (2x + 15) = 180\\), so \\(x = 55\\) and the larger is \\(125^{\\circ}\\).",
        "misconceptionId": "G7-COMPARE:d9-D"
      }
    ],
    "backward": "No Stage 7 source covers co-interior angles given by a comparison; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-INCOMPLETE:d9-A",
        "description": "Chose \\(120^{\\circ}\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Left out the \\(15\\), so \\(x + 2x = 180\\) gave \\(3x = 180\\), \\(x = 60\\) and twice it is \\(120\\).",
        "remediation": "With the \\(15\\), \\(x + (2x + 15) = 180\\), so \\(x = 55\\) and the larger is \\(125^{\\circ}\\)."
      },
      {
        "misconceptionId": "G7-COMPARE:d9-C",
        "description": "Chose \\(55^{\\circ}\\)",
        "rootCause": "Values Not Actually Compared — Found the smaller angle correctly, \\(3x + 15 = 180\\) so \\(x = 55\\), but gave it instead of the larger.",
        "remediation": "The larger is \\(2 × 55 + 15 = 125^{\\circ}\\)."
      },
      {
        "misconceptionId": "G7-COMPARE:d9-D",
        "description": "Chose \\(115^{\\circ}\\)",
        "rootCause": "Values Not Actually Compared — Read \\(15^{\\circ}\\) more as \\(15^{\\circ}\\) less: \\(x + (2x − 15) = 180\\) gives \\(3x = 195\\), \\(x = 65\\) and \\(2 × 65 − 15 = 115\\).",
        "remediation": "More means plus: \\(x + (2x + 15) = 180\\), so \\(x = 55\\) and the larger is \\(125^{\\circ}\\)."
      }
    ]
  },
  {
    "itemId": "d10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Congruent triangles",
    "tier": "T",
    "question": "Which step is first wrong in this proof that triangle DEF ≅ triangle XYZ? Step 1: Given ∠DEF and ∠XYZ are \\(90^{\\circ}\\), DF equals XZ and DE equals XY. Step 2: DF and XZ are the hypotenuses. Step 3: Two sides and a right angle are equal. Step 4: So RHS proves triangle DEF ≅ triangle XYZ.",
    "options": [
      {
        "text": "No step is wrong: right angles at E and Y, DF equals XZ and DE equals XY give RHS",
        "correct": true,
        "feedback": "Correct. Every step is right: DF and XZ lie opposite the right angles, so they are the hypotenuses, DE equals XY is a leg, and that is RHS."
      },
      {
        "text": "Step 2: DF and XZ are the hypotenuses",
        "correct": false,
        "feedback": "Chose Step 2: DF and XZ are the hypotenuses. Took the hypotenuse to be the side next to the right angle, but DF lies opposite the right angle at E, so it is the hypotenuse.",
        "misconceptionId": "G7-RIGHTASSUME:d10-B"
      },
      {
        "text": "Step 3: Two sides and a right angle are equal",
        "correct": false,
        "feedback": "Chose Step 3: Two sides and a right angle are equal. Objected that the right angle is not between the two sides, but that is not needed for RHS, so this step is correct.",
        "misconceptionId": "G7-CONGRUENCE:d10-C"
      },
      {
        "text": "Step 4: So RHS proves triangle DEF ≅ triangle XYZ",
        "correct": false,
        "feedback": "Chose Step 4: So RHS proves triangle DEF ≅ triangle XYZ. Read the data as two sides and a non-included angle, which would be SSA, but RHS is the one case where this works because the angle is \\(90^{\\circ}\\).",
        "misconceptionId": "G7-CONGRUENCE:d10-D"
      }
    ],
    "backward": "Extended here beyond Stage 8: finding the first wrong step in a congruence argument.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-RIGHTASSUME:d10-B",
        "description": "Chose Step 2: DF and XZ are the hypotenuses",
        "rootCause": "Right Angle Taken Where None Is Given (Angle Total) — Took the hypotenuse to be the side next to the right angle, but DF lies opposite the right angle at E, so it is the hypotenuse.",
        "remediation": "Use a right angle only when the figure marks it or the words say perpendicular. A straight line is 180°, two right angles, not one."
      },
      {
        "misconceptionId": "G7-CONGRUENCE:d10-C",
        "description": "Chose Step 3: Two sides and a right angle are equal",
        "rootCause": "Congruence Condition Misread (SSS, SAS, ASA, RHS Shape) — Objected that the right angle is not between the two sides, but that is not needed for RHS, so this step is correct.",
        "remediation": "SSS: three sides; SAS: two sides and the angle between them; ASA: two angles and the side between them; RHS: right angle, hypotenuse and a side. SSA and AAA do not prove congruence."
      },
      {
        "misconceptionId": "G7-CONGRUENCE:d10-D",
        "description": "Chose Step 4: So RHS proves triangle DEF ≅ triangle XYZ",
        "rootCause": "Congruence Condition Misread (SSS, SAS, ASA, RHS Shape) — Read the data as two sides and a non-included angle, which would be SSA, but RHS is the one case where this works because the angle is \\(90^{\\circ}\\).",
        "remediation": "SSS: three sides; SAS: two sides and the angle between them; ASA: two angles and the side between them; RHS: right angle, hypotenuse and a side. SSA and AAA do not prove congruence."
      }
    ]
  },
  {
    "itemId": "d11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Angles in a triangle",
    "tier": "C",
    "question": "In triangle ABC, AB equals AC and ∠BAC is \\(54^{\\circ}\\) less than ∠ABC. Find ∠ABC.",
    "options": [
      {
        "text": "\\(42^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(42^{\\circ}\\). Added the \\(54^{\\circ}\\) instead of subtracting it, treating ∠BAC as \\(54^{\\circ}\\) more than ∠ABC: with ∠ABC as \\(x\\), \\(3x = 180 − 54 = 126\\) and \\(x = 42\\); the true equation is \\(3x − 54 = 180\\).",
        "misconceptionId": "G7-OPSWAP:d11-A"
      },
      {
        "text": "\\(60^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(60^{\\circ}\\). Divided \\(180\\) by \\(3\\) \\((180 ÷ 3 = 60)\\) as if the triangle were equilateral, ignoring the \\(54^{\\circ}\\) difference; the equation is \\(3x − 54 = 180\\).",
        "misconceptionId": "G7-INCOMPLETE:d11-B"
      },
      {
        "text": "\\(117^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(117^{\\circ}\\). Counted the base angle only once (\\(x + (x − 54) = 180\\), \\(2x = 234\\), so \\(x = 117\\)) and left out the second base angle; there are three angles, \\(3x = 234\\) and \\(x = 78\\).",
        "misconceptionId": "G7-THIRDANGLE:d11-C"
      },
      {
        "text": "\\(78^{\\circ}\\)",
        "correct": true,
        "feedback": "Correct. With ∠ABC as \\(x\\), the base angles are equal, so \\(x + x + (x − 54) = 180\\), \\(3x = 234\\) and \\(x = 78\\)."
      }
    ],
    "backward": "No Stage 7 source covers an isosceles triangle when the apex is given by comparison; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-OPSWAP:d11-A",
        "description": "Chose \\(42^{\\circ}\\)",
        "rootCause": "Wrong Operation Substituted — Added the \\(54^{\\circ}\\) instead of subtracting it, treating ∠BAC as \\(54^{\\circ}\\) more than ∠ABC: with ∠ABC as \\(x\\), \\(3x = 180 − 54 = 126\\) and \\(x = 42\\); the true equation is \\(3x − 54 = 180\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:d11-B",
        "description": "Chose \\(60^{\\circ}\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Divided \\(180\\) by \\(3\\) \\((180 ÷ 3 = 60)\\) as if the triangle were equilateral, ignoring the \\(54^{\\circ}\\) difference; the equation is \\(3x − 54 = 180\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G7-THIRDANGLE:d11-C",
        "description": "Chose \\(117^{\\circ}\\)",
        "rootCause": "Third Angle Not Taken From the Total (Angle Sum) — Counted the base angle only once (\\(x + (x − 54) = 180\\), \\(2x = 234\\), so \\(x = 117\\)) and left out the second base angle; there are three angles, \\(3x = 234\\) and \\(x = 78\\).",
        "remediation": "The angles of a triangle add to 180°: add the known angles, then take the total away from 180°."
      }
    ]
  },
  {
    "itemId": "d12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Constructions",
    "tier": "S",
    "question": "Construct with \\(AB = 8\\) cm, \\(BC = 5\\) cm, \\(\\angle ABC = 50^{\\circ}\\). Which step is wrong?",
    "options": [
      {
        "text": "Draw \\(AB = 8\\) cm",
        "correct": false,
        "feedback": "Chose Draw \\(AB = 8\\) cm. Swapped the lengths, thinking the base should be \\(BC = 5\\) cm; \\(AB = 8\\) cm is given, so drawing it first is right.",
        "misconceptionId": "G7-SWAP:d12-A"
      },
      {
        "text": "Cut the ray at point C with an arc of \\(5\\) cm about point B",
        "correct": false,
        "feedback": "Chose Cut the ray at point C with an arc of \\(5\\) cm about point B. Thought the arc should be about point A; \\(BC = 5\\) cm is measured from point B, so the arc is about point B and the step is right.",
        "misconceptionId": "G7-CONSTRUCT:d12-B"
      },
      {
        "text": "Draw the \\(50^{\\circ}\\) ray from point A",
        "correct": true,
        "feedback": "Correct. The vertex of ∠ABC is point B, so the \\(50^{\\circ}\\) ray is drawn from point B, not point A."
      },
      {
        "text": "Join point A to point C",
        "correct": false,
        "feedback": "Chose Join point A to point C. Believed the third side must be measured; AC is simply joined, and its length follows from the first two sides and the angle, so the step is right.",
        "misconceptionId": "G7-STEPCOUNT:d12-D"
      }
    ],
    "backward": "Extended here beyond Stage 8: finding the wrong step in an SAS construction.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-SWAP:d12-A",
        "description": "Chose Draw \\(AB = 8\\) cm",
        "rootCause": "Values Swapped (Order Confused) — Swapped the lengths, thinking the base should be \\(BC = 5\\) cm; \\(AB = 8\\) cm is given, so drawing it first is right.",
        "remediation": "Label each value before using it, and check it goes in the right place in the formula or answer."
      },
      {
        "misconceptionId": "G7-CONSTRUCT:d12-B",
        "description": "Chose Cut the ray at point C with an arc of \\(5\\) cm about point B",
        "rootCause": "Construction Step Misused (Compass Arcs on an Angle) — Thought the arc should be about point A; \\(BC = 5\\) cm is measured from point B, so the arc is about point B and the step is right.",
        "remediation": "The compass point stays on the centre and the setting is the distance to the pencil. Equal arcs from both ends of a segment give 60°; wider equal arcs from two marks give a perpendicular or a bisector."
      },
      {
        "misconceptionId": "G7-STEPCOUNT:d12-D",
        "description": "Chose Join point A to point C",
        "rootCause": "Counting Pattern Step Misapplied — Believed the third side must be measured; AC is simply joined, and its length follows from the first two sides and the angle, so the step is right.",
        "remediation": "Find the size of one step, check the direction (up or down), and count the steps one at a time."
      }
    ]
  },
  {
    "itemId": "d13",
    "order": 13,
    "cluster": "C1",
    "clusterName": "Angle pairs and angles on a line",
    "tier": "H",
    "question": "AB and CD cross at point O. ∠AOC is \\(38^{\\circ}\\) more than ∠AOD. Find ∠BOD.",
    "options": [
      {
        "text": "\\(71^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(71^{\\circ}\\). Found the smaller angle ∠AOD \\(((180 − 38) ÷ 2 = 71)\\) and gave it; it lies next to ∠AOC, not opposite. ∠BOD is opposite ∠AOC, which is \\(71 + 38 = 109\\).",
        "misconceptionId": "G7-OPPOSITE:d13-A"
      },
      {
        "text": "\\(128^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(128^{\\circ}\\). Added the whole difference to \\(90\\) \\((90 + 38 = 128)\\), but the difference is shared between the two angles; ∠AOC is \\(90 + 38 ÷ 2 = 90 + 19 = 109\\), and ∠BOD equals it.",
        "misconceptionId": "G7-ORDER:d13-B"
      },
      {
        "text": "\\(109^{\\circ}\\)",
        "correct": true,
        "feedback": "Correct. ∠AOC and ∠AOD add to \\(180^{\\circ}\\) and differ by \\(38^{\\circ}\\), so ∠AOC is \\((180 + 38) ÷ 2 = 109^{\\circ}\\); ∠BOD is vertically opposite ∠AOC, so ∠BOD is \\(109^{\\circ}\\)."
      },
      {
        "text": "\\(142^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(142^{\\circ}\\). Subtracted the difference from a straight angle \\((180 − 38 = 142)\\) and called that ∠AOC; but \\(142\\) is twice the smaller angle, \\(2 × 71 = 142\\), and ∠AOC is \\(71 + 38 = 109\\).",
        "misconceptionId": "G7-ANGLETYPE:d13-D"
      }
    ],
    "backward": "Angles on parallel lines, transversals and intersecting lines, from Stage 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-OPPOSITE:d13-A",
        "description": "Chose \\(71^{\\circ}\\)",
        "rootCause": "Opposite and Neighbouring Angles Confused (Crossing Lines) — Found the smaller angle ∠AOD \\(((180 − 38) ÷ 2 = 71)\\) and gave it; it lies next to ∠AOC, not opposite. ∠BOD is opposite ∠AOC, which is \\(71 + 38 = 109\\).",
        "remediation": "Where two lines cross, opposite angles are equal and neighbouring angles (sharing an arm on a straight line) add to 180°."
      },
      {
        "misconceptionId": "G7-ORDER:d13-B",
        "description": "Chose \\(128^{\\circ}\\)",
        "rootCause": "Numbers Compared or Ordered Incorrectly — Added the whole difference to \\(90\\) \\((90 + 38 = 128)\\), but the difference is shared between the two angles; ∠AOC is \\(90 + 38 ÷ 2 = 90 + 19 = 109\\), and ∠BOD equals it.",
        "remediation": "Compare the number of digits first, then the digits place by place from the left."
      },
      {
        "misconceptionId": "G7-ANGLETYPE:d13-D",
        "description": "Chose \\(142^{\\circ}\\)",
        "rootCause": "Angle Type Misjudged (Acute, Obtuse, Reflex) — Subtracted the difference from a straight angle \\((180 − 38 = 142)\\) and called that ∠AOC; but \\(142\\) is twice the smaller angle, \\(2 × 71 = 142\\), and ∠AOC is \\(71 + 38 = 109\\).",
        "remediation": "Acute is under 90°, right is 90°, obtuse is between 90° and 180°, straight is 180°, reflex is between 180° and 360°, complete is 360°."
      }
    ]
  },
  {
    "itemId": "d14",
    "order": 14,
    "cluster": "C4",
    "clusterName": "Sides, altitudes and medians",
    "tier": "T",
    "question": "Can \\(8\\) cm, \\(8\\) cm and \\(15\\) cm form a triangle? Which step is first wrong? Step 1: The longest side is \\(15\\) cm. Step 2: The other two sides add to \\(8 + 8 = 16\\). Step 3: \\(16\\) is greater than \\(15\\), so a triangle can be formed.",
    "options": [
      {
        "text": "No step is wrong: \\(8 + 8 = 16\\) is greater than \\(15\\)",
        "correct": true,
        "feedback": "Correct. \\(15\\) is the longest, \\(8 + 8 = 16\\) is the total of the other two, and \\(16\\) is greater than \\(15\\), so every step is right."
      },
      {
        "text": "Step 2: \\(8 + 8 = 16\\)",
        "correct": false,
        "feedback": "Chose Step 2: \\(8 + 8 = 16\\). Counted the repeated \\(8\\) cm only once, giving a total of \\(8\\); two sides of \\(8\\) cm each are two sides, so \\(8 + 8 = 16\\) is right.",
        "misconceptionId": "G7-OPPOSITE:d14-B"
      },
      {
        "text": "Step 3: \\(16\\) is greater than \\(15\\), so a triangle can be formed",
        "correct": false,
        "feedback": "Chose Step 3: \\(16\\) is greater than \\(15\\), so a triangle can be formed. Read a total greater than the longest side as too big to fit; being greater is exactly what is needed, so Step 3 is right.",
        "misconceptionId": "G7-STEP:d14-C"
      },
      {
        "text": "Step 1: the longest side is \\(15\\) cm",
        "correct": false,
        "feedback": "Chose Step 1: the longest side is \\(15\\) cm. Read the repeated \\(8\\) cm as the main length of the triangle; the longest side is \\(15\\) cm, so Step 1 is right.",
        "misconceptionId": "G7-STEP:d14-D"
      }
    ],
    "backward": "Extended here beyond Stage 8: the first wrong step in a triangle test.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-OPPOSITE:d14-B",
        "description": "Chose Step 2: \\(8 + 8 = 16\\)",
        "rootCause": "Opposite and Neighbouring Angles Confused (Crossing Lines) — Counted the repeated \\(8\\) cm only once, giving a total of \\(8\\); two sides of \\(8\\) cm each are two sides, so \\(8 + 8 = 16\\) is right.",
        "remediation": "Where two lines cross, opposite angles are equal and neighbouring angles (sharing an arm on a straight line) add to 180°."
      },
      {
        "misconceptionId": "G7-STEP:d14-C",
        "description": "Chose Step 3: \\(16\\) is greater than \\(15\\), so a triangle can be formed",
        "rootCause": "Error Location Misidentified — Read a total greater than the longest side as too big to fit; being greater is exactly what is needed, so Step 3 is right.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G7-STEP:d14-D",
        "description": "Chose Step 1: the longest side is \\(15\\) cm",
        "rootCause": "Error Location Misidentified — Read the repeated \\(8\\) cm as the main length of the triangle; the longest side is \\(15\\) cm, so Step 1 is right.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      }
    ]
  },
  {
    "itemId": "d15",
    "order": 15,
    "cluster": "C2",
    "clusterName": "Parallel lines and a transversal",
    "tier": "C",
    "question": "Corresponding angles are \\((4x − 6)\\)° and \\((2x + 24)\\)°. For what \\(x\\) is AB ∥ CD?",
    "options": [
      {
        "text": "\\(x = 27\\)",
        "correct": false,
        "feedback": "Chose \\(x = 27\\). Took corresponding angles as adding to \\(180^{\\circ}\\): \\(4x − 6 + 2x + 24 = 6x + 18 = 180\\), so \\(x = 27\\). For parallel lines corresponding angles are equal: \\(4x − 6 = 2x + 24\\), so \\(x = 15\\).",
        "misconceptionId": "G7-PARALLELPAIR:d15-A"
      },
      {
        "text": "\\(x = 54\\)",
        "correct": false,
        "feedback": "Chose \\(x = 54\\). Solved to \\(x = 15\\) and then gave the angle, \\(4 × 15 − 6 = 54\\), instead of \\(x\\) itself. The question asks for \\(x\\), which is \\(15\\).",
        "misconceptionId": "G7-XNOTANGLE:d15-B"
      },
      {
        "text": "\\(x = 9\\)",
        "correct": false,
        "feedback": "Chose \\(x = 9\\). Moved the \\(−6\\) across without changing its sign, \\(4x = 2x + 24 − 6\\), so \\(2x = 18\\) and \\(x = 9\\). Adding \\(6\\) to both sides gives \\(4x = 2x + 30\\), so \\(x = 15\\).",
        "misconceptionId": "G7-INCOMPLETE:d15-C"
      },
      {
        "text": "\\(x = 15\\)",
        "correct": true,
        "feedback": "Correct. For AB ∥ CD corresponding angles are equal: \\(4x − 6 = 2x + 24\\), so \\(2x = 30\\) and \\(x = 15\\)."
      }
    ],
    "backward": "No Stage 7 source covers testing for parallel lines with an equation in \\(x\\); new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-PARALLELPAIR:d15-A",
        "description": "Chose \\(x = 27\\)",
        "rootCause": "Angle Pair Misnamed on Parallel Lines (Equal or Adding to 180) — Took corresponding angles as adding to \\(180^{\\circ}\\): \\(4x − 6 + 2x + 24 = 6x + 18 = 180\\), so \\(x = 27\\).",
        "remediation": "For parallel lines corresponding angles are equal: \\(4x − 6 = 2x + 24\\), so \\(x = 15\\)."
      },
      {
        "misconceptionId": "G7-XNOTANGLE:d15-B",
        "description": "Chose \\(x = 54\\)",
        "rootCause": "Wrong Value Reported (Solved for x Only) — Solved to \\(x = 15\\) and then gave the angle, \\(4 × 15 − 6 = 54\\), instead of \\(x\\) itself.",
        "remediation": "The question asks for \\(x\\), which is \\(15\\)."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:d15-C",
        "description": "Chose \\(x = 9\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Moved the \\(−6\\) across without changing its sign, \\(4x = 2x + 24 − 6\\), so \\(2x = 18\\) and \\(x = 9\\).",
        "remediation": "Adding \\(6\\) to both sides gives \\(4x = 2x + 30\\), so \\(x = 15\\)."
      }
    ]
  },
  {
    "itemId": "d16",
    "order": 16,
    "cluster": "C5",
    "clusterName": "Congruent triangles",
    "tier": "S",
    "question": "triangle ABC ≅ triangle SRT, ∠ABC is \\(72^{\\circ}\\) and ∠SRT is \\((2x + 2)\\)°. Find the value of \\(x\\).",
    "options": [
      {
        "text": "\\(x = 36\\)",
        "correct": false,
        "feedback": "Chose \\(x = 36\\). Halved \\(72\\) and dropped the \\(2\\), solving \\(2x = 72\\); the equation is \\(2x + 2 = 72\\), so \\(2x = 70\\).",
        "misconceptionId": "G7-BISECT:d16-A"
      },
      {
        "text": "\\(x = 35\\)",
        "correct": true,
        "feedback": "Correct. B pairs with R, so \\(2x + 2 = 72\\), \\(2x = 70\\) and \\(x = 35\\)."
      },
      {
        "text": "\\(x = 70\\)",
        "correct": false,
        "feedback": "Chose \\(x = 70\\). Subtracted \\(2\\) from \\(72\\) to get \\(70\\) and did not divide by \\(2\\); \\(2x = 70\\) gives \\(x = 35\\).",
        "misconceptionId": "G7-CONSTDROP:d16-C"
      },
      {
        "text": "\\(x = 37\\)",
        "correct": false,
        "feedback": "Chose \\(x = 37\\). Added \\(2\\) to \\(72\\) instead of subtracting, \\(2x = 74\\), but the \\(2\\) is on the left, so subtract it: \\(2x = 70\\).",
        "misconceptionId": "G7-OPSWAP:d16-D"
      }
    ],
    "backward": "Congruent shapes have equal corresponding sides and angles, from Stage 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-BISECT:d16-A",
        "description": "Chose \\(x = 36\\)",
        "rootCause": "Bisected Angle Halved or Doubled Wrongly (Angle Bisector) — Halved \\(72\\) and dropped the \\(2\\), solving \\(2x = 72\\); the equation is \\(2x + 2 = 72\\), so \\(2x = 70\\).",
        "remediation": "A bisector splits an angle into two equal halves: half = whole ÷ 2, and whole = half × 2. Check which one the question gives and which it asks for."
      },
      {
        "misconceptionId": "G7-CONSTDROP:d16-C",
        "description": "Chose \\(x = 70\\)",
        "rootCause": "Terms Ignored When Collecting (Constants Dropped) — Subtracted \\(2\\) from \\(72\\) to get \\(70\\) and did not divide by \\(2\\); \\(2x = 70\\) gives \\(x = 35\\).",
        "remediation": "Collect the x terms and the number terms separately; then undo each operation, dividing at the end."
      },
      {
        "misconceptionId": "G7-OPSWAP:d16-D",
        "description": "Chose \\(x = 37\\)",
        "rootCause": "Wrong Operation Substituted — Added \\(2\\) to \\(72\\) instead of subtracting, \\(2x = 74\\), but the \\(2\\) is on the left, so subtract it: \\(2x = 70\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "d17",
    "order": 17,
    "cluster": "C3",
    "clusterName": "Angles in a triangle",
    "tier": "H",
    "question": "Triangle ABC: ∠BAC is \\(24^{\\circ}\\), ∠ACD is \\(117^{\\circ}\\), BC produced to D. First wrong step? Step 1: ∠ACD is the sum of ∠BAC and ∠ABC. Step 2: ∠ABC is \\(117 + 24 = 141^{\\circ}\\). Step 3: ∠ABC is \\(141^{\\circ}\\).",
    "options": [
      {
        "text": "Step 2: ∠ABC is \\(117 + 24 = 141^{\\circ}\\)",
        "correct": true,
        "feedback": "Correct. The missing angle is found by subtracting: \\(117\\) is \\(24\\) plus ∠ABC, so ∠ABC is \\(117 − 24 = 93^{\\circ}\\), not \\(117 + 24 = 141^{\\circ}\\)."
      },
      {
        "text": "Step 1: ∠ACD is the sum of ∠BAC and ∠ABC",
        "correct": false,
        "feedback": "Chose Step 1: ∠ACD is the sum of ∠BAC and ∠ABC. Doubted the exterior-angle fact, thinking ∠ACD and ∠BAC should add to \\(180^{\\circ}\\) as a straight-line pair; ∠ACD pairs with ∠ACB on the line, and the sum of ∠BAC and ∠ABC is the exterior angle, so the line is right.",
        "misconceptionId": "G7-EXTANGLE:d17-B"
      },
      {
        "text": "Step 3: ∠ABC is \\(141^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose Step 3: ∠ABC is \\(141^{\\circ}\\). Blamed the last line because \\(141^{\\circ}\\) looks too big beside the \\(117^{\\circ}\\) exterior angle; it only repeats Step 2, so the slip is earlier: \\(117 − 24 = 93\\).",
        "misconceptionId": "G7-STEP:d17-C"
      },
      {
        "text": "No step is wrong",
        "correct": false,
        "feedback": "Chose No step is wrong. Trusted Step 2 because \\(117 + 24 = 141\\) is a true sum; but ∠ABC is the missing part of \\(117\\) after \\(24\\), found by \\(117 − 24 = 93\\).",
        "misconceptionId": "G7-STEP:d17-D"
      }
    ],
    "backward": "No Stage 7 source covers finding the first wrong step with an exterior angle; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-EXTANGLE:d17-B",
        "description": "Chose Step 1: ∠ACD is the sum of ∠BAC and ∠ABC",
        "rootCause": "Exterior Angle Rule Misused (Triangle Angle) — Doubted the exterior-angle fact, thinking ∠ACD and ∠BAC should add to \\(180^{\\circ}\\) as a straight-line pair; ∠ACD pairs with ∠ACB on the line, and the sum of ∠BAC and ∠ABC is the exterior angle, so the line is right.",
        "remediation": "An exterior angle of a triangle equals the sum of the two opposite interior angles."
      },
      {
        "misconceptionId": "G7-STEP:d17-C",
        "description": "Chose Step 3: ∠ABC is \\(141^{\\circ}\\)",
        "rootCause": "Error Location Misidentified — Blamed the last line because \\(141^{\\circ}\\) looks too big beside the \\(117^{\\circ}\\) exterior angle; it only repeats Step 2, so the slip is earlier: \\(117 − 24 = 93\\).",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G7-STEP:d17-D",
        "description": "Chose No step is wrong",
        "rootCause": "Error Location Misidentified — Trusted Step 2 because \\(117 + 24 = 141\\) is a true sum; but ∠ABC is the missing part of \\(117\\) after \\(24\\), found by \\(117 − 24 = 93\\).",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      }
    ]
  },
  {
    "itemId": "d18",
    "order": 18,
    "cluster": "C6",
    "clusterName": "Constructions",
    "tier": "H",
    "question": "\\(\\angle ABC = 80^{\\circ}\\), \\(\\angle ACB = 100^{\\circ}\\), \\(BC = 7\\) cm. Can a triangle be built, and why?",
    "options": [
      {
        "text": "Yes: \\(BC = 7\\) cm lies between the two angles, so ASA applies",
        "correct": false,
        "feedback": "Chose Yes: \\(BC = 7\\) cm lies between the two angles, so ASA applies. Matched the pattern of ASA without finding the third angle; \\(180 − 80 − 100 = 0\\), so the rays are parallel and never meet.",
        "misconceptionId": "G7-CONGRUENCE:d18-A"
      },
      {
        "text": "No: \\(100^{\\circ}\\) is more than \\(90^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose No: \\(100^{\\circ}\\) is more than \\(90^{\\circ}\\). Thought every angle must be under \\(90^{\\circ}\\); a triangle may have one angle up to \\(170^{\\circ}\\), and the real fault is the sum \\(80 + 100 = 180\\).",
        "misconceptionId": "G7-ANGLESUM:d18-B"
      },
      {
        "text": "No: \\(80 + 100 = 180\\), leaving nothing for the third angle",
        "correct": true,
        "feedback": "Correct. The two angles add to \\(80 + 100 = 180\\), so the third angle would be \\(0^{\\circ}\\) and the two rays from BC never meet."
      },
      {
        "text": "Yes: \\(80^{\\circ}\\) and \\(100^{\\circ}\\) are both under \\(180^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose Yes: \\(80^{\\circ}\\) and \\(100^{\\circ}\\) are both under \\(180^{\\circ}\\). Tested each angle alone against \\(180^{\\circ}\\); the two angles together must add to less than \\(180^{\\circ}\\), and \\(80 + 100 = 180\\).",
        "misconceptionId": "G7-OTHER:d18-D"
      }
    ],
    "backward": "Extended here beyond Stage 8: testing whether two angles and a side give a triangle.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-CONGRUENCE:d18-A",
        "description": "Chose Yes: \\(BC = 7\\) cm lies between the two angles, so ASA applies",
        "rootCause": "Congruence Condition Misread (SSS, SAS, ASA, RHS Shape) — Matched the pattern of ASA without finding the third angle; \\(180 − 80 − 100 = 0\\), so the rays are parallel and never meet.",
        "remediation": "SSS: three sides; SAS: two sides and the angle between them; ASA: two angles and the side between them; RHS: right angle, hypotenuse and a side. SSA and AAA do not prove congruence."
      },
      {
        "misconceptionId": "G7-ANGLESUM:d18-B",
        "description": "Chose No: \\(100^{\\circ}\\) is more than \\(90^{\\circ}\\)",
        "rootCause": "Angle Total Used Wrongly (Line, Point, Triangle, Quadrilateral) — Thought every angle must be under \\(90^{\\circ}\\); a triangle may have one angle up to \\(170^{\\circ}\\), and the real fault is the sum \\(80 + 100 = 180\\).",
        "remediation": "Angles on a straight line add to 180°, round a point to 360°, in a triangle to 180° and in a quadrilateral to 360°. Take every given angle off the right total."
      },
      {
        "misconceptionId": "G7-OTHER:d18-D",
        "description": "Chose Yes: \\(80^{\\circ}\\) and \\(100^{\\circ}\\) are both under \\(180^{\\circ}\\)",
        "rootCause": "Not Yet Grouped (Grade 7) — Tested each angle alone against \\(180^{\\circ}\\); the two angles together must add to less than \\(180^{\\circ}\\), and \\(80 + 100 = 180\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "d19",
    "order": 19,
    "cluster": "C2",
    "clusterName": "Parallel lines and a transversal",
    "tier": "H",
    "question": "AB ∥ CD. Find the angle at Q corresponding to \\((3x + 8)\\)°.<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 310.836 267.228\" width=\"310.836\" height=\"267.228\" role=\"img\" aria-label=\"Two parallel lines, each marked with a single arrow, are cut by a straight line at P on the upper parallel and Q on the lower; marked: (2x + 12)° upper left at P; (3x + 8)° upper right at P. The figure is not drawn to scale.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>Two parallel lines, each marked with a single arrow, are cut by a straight line at P on the upper parallel and Q on the lower; marked: (2x + 12)° upper left at P; (3x + 8)° upper right at P. The figure is not drawn to scale.</title>\n<line class=\"ray\" x1=\"74.262\" y1=\"112.187\" x2=\"245.862\" y2=\"112.187\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"60\" y1=\"169.387\" x2=\"231.6\" y2=\"169.387\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"136.365\" y1=\"207.228\" x2=\"169.497\" y2=\"74.345\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<path class=\"par-mark\" d=\"M 153.447 108.053 L 160.062 112.187 L 153.447 116.32\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/>\n<path class=\"par-mark\" d=\"M 139.185 165.253 L 145.8 169.387 L 139.185 173.52\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/>\n<path class=\"angle-arc\" d=\"M 187.362 112.187 A 27.3 27.3 0 0 0 166.666 85.698\" fill=\"none\" stroke=\"#051230\" stroke-width=\"2.4\" stroke-dasharray=\"7 4\"/>\n<text class=\"angle-label\" x=\"213.156\" y=\"70.705\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">(2x + 12)°</text>\n<path class=\"angle-arc\" d=\"M 166.666 85.698 A 27.3 27.3 0 0 0 132.762 112.187\" fill=\"none\" stroke=\"#051230\" stroke-width=\"2.4\" stroke-dasharray=\"7 4\"/>\n<text class=\"angle-label\" x=\"123.586\" y=\"65.5\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">(3x + 8)°</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(116^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(116^{\\circ}\\). Left out the constants when adding: \\(5x = 180\\), so \\(x = 36\\) and \\(3x + 8 = 116\\). With them, \\((2x + 12) + (3x + 8) = 5x + 20 = 180\\), so \\(x = 32\\) and the angle is \\(3 × 32 + 8 = 104^{\\circ}\\).",
        "misconceptionId": "G7-CONSTDROP:d19-A"
      },
      {
        "text": "\\(76^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(76^{\\circ}\\). Found \\(x = 32\\) and evaluated the other marked angle, \\(2 × 32 + 12 = 76\\), instead of the one asked for. The angle corresponding to \\((3x + 8)\\)° equals it: \\(3 × 32 + 8 = 104^{\\circ}\\).",
        "misconceptionId": "G7-WRONGOP:d19-B"
      },
      {
        "text": "\\(32^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(32^{\\circ}\\). Found \\(x = 32\\) and gave it as the angle. \\(x\\) is only the letter; the corresponding angle is \\(3 × 32 + 8 = 104^{\\circ}\\).",
        "misconceptionId": "G7-XNOTANGLE:d19-C"
      },
      {
        "text": "\\(104^{\\circ}\\)",
        "correct": true,
        "feedback": "Correct. The two marked angles are a linear pair: \\(5x + 20 = 180\\), so \\(x = 32\\). The corresponding angle at Q equals \\((3x + 8) = 3 × 32 + 8 = 104^{\\circ}\\)."
      }
    ],
    "backward": "No Stage 7 source covers a chase from a linear pair to a corresponding angle with an equation in \\(x\\); new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-CONSTDROP:d19-A",
        "description": "Chose \\(116^{\\circ}\\)",
        "rootCause": "Terms Ignored When Collecting (Constants Dropped) — Left out the constants when adding: \\(5x = 180\\), so \\(x = 36\\) and \\(3x + 8 = 116\\).",
        "remediation": "With them, \\((2x + 12) + (3x + 8) = 5x + 20 = 180\\), so \\(x = 32\\) and the angle is \\(3 × 32 + 8 = 104^{\\circ}\\)."
      },
      {
        "misconceptionId": "G7-WRONGOP:d19-B",
        "description": "Chose \\(76^{\\circ}\\)",
        "rootCause": "Wrong Operation Substituted — Found \\(x = 32\\) and evaluated the other marked angle, \\(2 × 32 + 12 = 76\\), instead of the one asked for.",
        "remediation": "The angle corresponding to \\((3x + 8)\\)° equals it: \\(3 × 32 + 8 = 104^{\\circ}\\)."
      },
      {
        "misconceptionId": "G7-XNOTANGLE:d19-C",
        "description": "Chose \\(32^{\\circ}\\)",
        "rootCause": "Wrong Value Reported (Solved for x Only) — Found \\(x = 32\\) and gave it as the angle.",
        "remediation": "\\(x\\) is only the letter; the corresponding angle is \\(3 × 32 + 8 = 104^{\\circ}\\)."
      }
    ]
  },
  {
    "itemId": "d20",
    "order": 20,
    "cluster": "C5",
    "clusterName": "Congruent triangles",
    "tier": "H",
    "question": "In which case is triangle PQR congruent to triangle ABC?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 247.712 298.606\" width=\"247.712\" height=\"298.606\" role=\"img\" aria-label=\"A triangle ABC; angles marked: 60° at B; sides labelled: AB is 5 cm; BC is 8 cm.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A triangle ABC; angles marked: 60° at B; sides labelled: AB is 5 cm; BC is 8 cm.</title>\n<polygon class=\"tri\" data-names=\"ABC\" points=\"74.21,213.306 171.71,213.306 93.71,78.206\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<path class=\"angle-arc\" d=\"M 158.06 189.663 A 27.3 27.3 0 0 0 144.41 213.306\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2\"/>\n<text class=\"angle-label\" x=\"129.949\" y=\"189.195\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">60°</text>\n<text class=\"side-label\" x=\"122.96\" y=\"233.106\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">5 cm</text>\n<text class=\"side-label\" x=\"159.469\" y=\"130.307\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">8 cm</text>\n<text class=\"vertex\" x=\"65.7\" y=\"223.133\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\">A</text>\n<text class=\"vertex\" x=\"182.012\" y=\"221.236\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\">B</text>\n<text class=\"vertex\" x=\"90.96\" y=\"65.5\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\">C</text>\n</svg></div>",
    "options": [
      {
        "text": "PQ is \\(5\\) cm, PR is \\(8\\) cm and ∠PQR is \\(60^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose PQ is \\(5\\) cm, PR is \\(8\\) cm and ∠PQR is \\(60^{\\circ}\\). Took ∠PQR as the angle between the \\(5\\) cm and \\(8\\) cm sides, but PR is not next to the angle at Q, so this is SSA and does not fix the triangle.",
        "misconceptionId": "G7-CONGRUENCE:d20-A"
      },
      {
        "text": "PQ is \\(8\\) cm, QR is \\(5\\) cm and ∠PQR is \\(60^{\\circ}\\)",
        "correct": true,
        "feedback": "Correct. The \\(60^{\\circ}\\) angle at Q lies between PQ and QR, which are \\(8\\) cm and \\(5\\) cm, matching BC and AB around ∠ABC, so SAS gives congruence."
      },
      {
        "text": "PQ is \\(10\\) cm, QR is \\(16\\) cm and ∠PQR is \\(60^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose PQ is \\(10\\) cm, QR is \\(16\\) cm and ∠PQR is \\(60^{\\circ}\\). Doubled both sides and kept the \\(60^{\\circ}\\) angle, but the triangle is then twice as long, so it is not a copy of triangle ABC.",
        "misconceptionId": "G7-BISECT:d20-C"
      },
      {
        "text": "PQ is \\(5\\) cm, QR is \\(8\\) cm and PR is \\(8\\) cm",
        "correct": false,
        "feedback": "Chose PQ is \\(5\\) cm, QR is \\(8\\) cm and PR is \\(8\\) cm. Matched two sides, \\(5\\) cm and \\(8\\) cm, and called the triangles the same, but no angle is given, so two sides alone do not fix the triangle.",
        "misconceptionId": "G7-ANGLESUM:d20-D"
      }
    ],
    "backward": "Extended here beyond Stage 8: choosing which triangle is congruent by SAS.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-CONGRUENCE:d20-A",
        "description": "Chose PQ is \\(5\\) cm, PR is \\(8\\) cm and ∠PQR is \\(60^{\\circ}\\)",
        "rootCause": "Congruence Condition Misread (SSS, SAS, ASA, RHS Shape) — Took ∠PQR as the angle between the \\(5\\) cm and \\(8\\) cm sides, but PR is not next to the angle at Q, so this is SSA and does not fix the triangle.",
        "remediation": "SSS: three sides; SAS: two sides and the angle between them; ASA: two angles and the side between them; RHS: right angle, hypotenuse and a side. SSA and AAA do not prove congruence."
      },
      {
        "misconceptionId": "G7-BISECT:d20-C",
        "description": "Chose PQ is \\(10\\) cm, QR is \\(16\\) cm and ∠PQR is \\(60^{\\circ}\\)",
        "rootCause": "Bisected Angle Halved or Doubled Wrongly (Angle Bisector) — Doubled both sides and kept the \\(60^{\\circ}\\) angle, but the triangle is then twice as long, so it is not a copy of triangle ABC.",
        "remediation": "A bisector splits an angle into two equal halves: half = whole ÷ 2, and whole = half × 2. Check which one the question gives and which it asks for."
      },
      {
        "misconceptionId": "G7-ANGLESUM:d20-D",
        "description": "Chose PQ is \\(5\\) cm, QR is \\(8\\) cm and PR is \\(8\\) cm",
        "rootCause": "Angle Total Used Wrongly (Line, Point, Triangle, Quadrilateral) — Matched two sides, \\(5\\) cm and \\(8\\) cm, and called the triangles the same, but no angle is given, so two sides alone do not fix the triangle.",
        "remediation": "Angles on a straight line add to 180°, round a point to 360°, in a triangle to 180° and in a quadrilateral to 360°. Take every given angle off the right total."
      }
    ]
  }
];

const recheckItems = [
  {
    "itemId": "r1",
    "order": 1,
    "cluster": "C3",
    "clusterName": "Angles in a triangle",
    "question": "Triangle LMN: ∠LMN is \\(38^{\\circ}\\), ∠LNP is \\(111^{\\circ}\\), MN produced to P. First wrong step? Step 1: ∠LNP is the sum of ∠NLM and ∠LMN. Step 2: ∠NLM is \\(180 − 111 − 38 = 31^{\\circ}\\). Step 3: ∠NLM is \\(31^{\\circ}\\).",
    "options": [
      {
        "text": "Step 3: ∠NLM is \\(31^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose Step 3: ∠NLM is \\(31^{\\circ}\\). Blamed the last line because \\(31^{\\circ}\\) is smaller than ∠LMN \\((38^{\\circ})\\) and looked too small; it only repeats Step 2, so the slip is earlier: \\(111 − 38 = 73\\).",
        "misconceptionId": "G7-STEP:r1-A"
      },
      {
        "text": "No step is wrong: \\(180 − 111 − 38 = 31^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose No step is wrong: \\(180 − 111 − 38 = 31^{\\circ}\\). Trusted the angle sum of \\(180^{\\circ}\\), which fits the three inside angles; ∠LNP is outside, so \\(180\\) is not used and ∠NLM is \\(111 − 38 = 73\\).",
        "misconceptionId": "G7-ALWAYSTRUE:r1-B"
      },
      {
        "text": "Step 2: ∠NLM is \\(180 − 111 − 38 = 31^{\\circ}\\)",
        "correct": true,
        "feedback": "Correct. ∠LNP is exterior, so the angle sum of \\(180^{\\circ}\\) does not apply to it: ∠NLM is \\(111 − 38 = 73^{\\circ}\\), not \\(180 − 111 − 38 = 31^{\\circ}\\)."
      },
      {
        "text": "Step 1: ∠LNP is the sum of ∠NLM and ∠LMN",
        "correct": false,
        "feedback": "Chose Step 1: ∠LNP is the sum of ∠NLM and ∠LMN. Read the exterior angle as equal to ∠LMN alone, one of the opposite angles, so doubted the sum; but ∠LNP is the sum of both, and the line is right.",
        "misconceptionId": "G7-OPPOSITE:r1-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the first wrong step with an exterior angle.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-STEP:r1-A",
        "description": "Chose Step 3: ∠NLM is \\(31^{\\circ}\\)",
        "rootCause": "Error Location Misidentified — Blamed the last line because \\(31^{\\circ}\\) is smaller than ∠LMN \\((38^{\\circ})\\) and looked too small; it only repeats Step 2, so the slip is earlier: \\(111 − 38 = 73\\).",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G7-ALWAYSTRUE:r1-B",
        "description": "Chose No step is wrong: \\(180 − 111 − 38 = 31^{\\circ}\\)",
        "rootCause": "Statement Judged True or False From Too Few Cases (Not Checked) — Trusted the angle sum of \\(180^{\\circ}\\), which fits the three inside angles; ∠LNP is outside, so \\(180\\) is not used and ∠NLM is \\(111 − 38 = 73\\).",
        "remediation": "Test several values, including 0, 1 and a negative. One match does not make a statement always true; one failure makes it not always true."
      },
      {
        "misconceptionId": "G7-OPPOSITE:r1-D",
        "description": "Chose Step 1: ∠LNP is the sum of ∠NLM and ∠LMN",
        "rootCause": "Opposite and Neighbouring Angles Confused (Crossing Lines) — Read the exterior angle as equal to ∠LMN alone, one of the opposite angles, so doubted the sum; but ∠LNP is the sum of both, and the line is right.",
        "remediation": "Where two lines cross, opposite angles are equal and neighbouring angles (sharing an arm on a straight line) add to 180°."
      }
    ]
  },
  {
    "itemId": "r2",
    "order": 2,
    "cluster": "C6",
    "clusterName": "Constructions",
    "question": "\\(\\angle XYZ = 95^{\\circ}\\), \\(\\angle YXZ = 85^{\\circ}\\), \\(XZ = 8\\) cm. Can a triangle be built, and why?",
    "options": [
      {
        "text": "Yes: any two angles and a side give one triangle",
        "correct": false,
        "feedback": "Chose Yes: any two angles and a side give one triangle. Applied a general rule without testing the angles; \\(180 − 95 − 85 = 0\\), so there is no third angle.",
        "misconceptionId": "G7-THIRDANGLE:r2-A"
      },
      {
        "text": "No: \\(XZ = 8\\) cm is not between the two angles",
        "correct": false,
        "feedback": "Chose No: \\(XZ = 8\\) cm is not between the two angles. Blamed the position of the side; the sides are not the problem, since the angles at point X and point Y already add to \\(180^{\\circ}\\).",
        "misconceptionId": "G7-ORDER:r2-B"
      },
      {
        "text": "Yes: \\(95 + 85\\) is less than \\(360\\)",
        "correct": false,
        "feedback": "Chose Yes: \\(95 + 85\\) is less than \\(360\\). Compared the angle sum with \\(360\\), the sum of a full turn; a triangle needs the three angles to total \\(180\\), and two already use \\(180\\).",
        "misconceptionId": "G7-TURNS:r2-C"
      },
      {
        "text": "No: \\(95 + 85 = 180\\), so the two rays never meet",
        "correct": true,
        "feedback": "Correct. The two angles add to \\(95 + 85 = 180\\), so the third angle would be \\(0^{\\circ}\\) and the rays from XY are parallel."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for testing whether two angles and a side give a triangle.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-THIRDANGLE:r2-A",
        "description": "Chose Yes: any two angles and a side give one triangle",
        "rootCause": "Third Angle Not Taken From the Total (Angle Sum) — Applied a general rule without testing the angles; \\(180 − 95 − 85 = 0\\), so there is no third angle.",
        "remediation": "The angles of a triangle add to 180°: add the known angles, then take the total away from 180°."
      },
      {
        "misconceptionId": "G7-ORDER:r2-B",
        "description": "Chose No: \\(XZ = 8\\) cm is not between the two angles",
        "rootCause": "Numbers Compared or Ordered Incorrectly — Blamed the position of the side; the sides are not the problem, since the angles at point X and point Y already add to \\(180^{\\circ}\\).",
        "remediation": "Compare the number of digits first, then the digits place by place from the left."
      },
      {
        "misconceptionId": "G7-TURNS:r2-C",
        "description": "Chose Yes: \\(95 + 85\\) is less than \\(360\\)",
        "rootCause": "Turn Given the Wrong Number of Degrees (Angle of a Turn) — Compared the angle sum with \\(360\\), the sum of a full turn; a triangle needs the three angles to total \\(180\\), and two already use \\(180\\).",
        "remediation": "A full turn is 360°, a half turn 180°, a quarter turn 90°, a three-quarter turn 270°. A minute hand turns 6° a minute, an hour hand 30° an hour, clockwise."
      }
    ]
  },
  {
    "itemId": "r3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Parallel lines and a transversal",
    "question": "AB ∥ CD. Find the angle at P corresponding to \\((2x + 21)\\)°.<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 311.69 268.958\" width=\"311.69\" height=\"268.958\" role=\"img\" aria-label=\"Two parallel lines, each marked with a single arrow, are cut by a straight line at P on the upper parallel and Q on the lower; marked: (4x + 9)° lower right at Q; (2x + 21)° lower left at Q. The figure is not drawn to scale.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>Two parallel lines, each marked with a single arrow, are cut by a straight line at P on the upper parallel and Q on the lower; marked: (4x + 9)° lower right at Q; (2x + 21)° lower left at Q. The figure is not drawn to scale.</title>\n<line class=\"ray\" x1=\"60\" y1=\"96.875\" x2=\"231.6\" y2=\"96.875\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"79.696\" y1=\"154.075\" x2=\"251.296\" y2=\"154.075\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"178.193\" y1=\"190.95\" x2=\"133.103\" y2=\"60\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<path class=\"par-mark\" d=\"M 139.185 92.742 L 145.8 96.875 L 139.185 101.009\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/>\n<path class=\"par-mark\" d=\"M 158.881 149.942 L 165.496 154.075 L 158.881 158.209\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/>\n<path class=\"angle-arc\" d=\"M 174.384 179.888 A 27.3 27.3 0 0 0 192.796 154.075\" fill=\"none\" stroke=\"#051230\" stroke-width=\"2.4\" stroke-dasharray=\"7 4\"/>\n<text class=\"angle-label\" x=\"218.21\" y=\"191.676\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">(4x + 9)°</text>\n<path class=\"angle-arc\" d=\"M 138.196 154.075 A 27.3 27.3 0 0 0 174.384 179.888\" fill=\"none\" stroke=\"#051230\" stroke-width=\"2.4\" stroke-dasharray=\"7 4\"/>\n<text class=\"angle-label\" x=\"130.271\" y=\"203.458\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">(2x + 21)°</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(71^{\\circ}\\)",
        "correct": true,
        "feedback": "Correct. The two marked angles are a linear pair: \\(6x + 30 = 180\\), so \\(x = 25\\). The corresponding angle at P equals \\((2x + 21) = 2 × 25 + 21 = 71^{\\circ}\\)."
      },
      {
        "text": "\\(109^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(109^{\\circ}\\). Found \\(x = 25\\) and evaluated the other marked angle, \\(4 × 25 + 9 = 109\\), instead of the one asked for. The angle at P corresponding to \\((2x + 21)\\)° equals it: \\(2 × 25 + 21 = 71^{\\circ}\\).",
        "misconceptionId": "G7-WRONGOP:r3-B"
      },
      {
        "text": "\\(33^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(33^{\\circ}\\). Set the two marked angles equal: \\(4x + 9 = 2x + 21\\), so \\(2x = 12\\), \\(x = 6\\) and \\(2 × 6 + 21 = 33\\). The marked angles are a linear pair, so they add to \\(180^{\\circ}\\): \\(x = 25\\) and the angle is \\(71^{\\circ}\\).",
        "misconceptionId": "G7-PAIRS:r3-C"
      },
      {
        "text": "\\(85^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(85^{\\circ}\\). Changed the sign of the \\(21\\) when adding: \\(4x + 9 + 2x − 21 = 180\\), so \\(6x = 192\\) and \\(x = 32\\), giving \\(2x + 21 = 85\\). The sum is \\(4x + 9 + 2x + 21 = 6x + 30 = 180\\), so \\(x = 25\\) and the angle is \\(2 × 25 + 21 = 71^{\\circ}\\).",
        "misconceptionId": "G7-SIGN:r3-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for a chase from a linear pair to a transversal angle with an equation in \\(x\\).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-WRONGOP:r3-B",
        "description": "Chose \\(109^{\\circ}\\)",
        "rootCause": "Wrong Operation Substituted — Found \\(x = 25\\) and evaluated the other marked angle, \\(4 × 25 + 9 = 109\\), instead of the one asked for.",
        "remediation": "The angle at P corresponding to \\((2x + 21)\\)° equals it: \\(2 × 25 + 21 = 71^{\\circ}\\)."
      },
      {
        "misconceptionId": "G7-PAIRS:r3-C",
        "description": "Chose \\(33^{\\circ}\\)",
        "rootCause": "Adding in a Good Order Not Used (Method Choice) — Set the two marked angles equal: \\(4x + 9 = 2x + 21\\), so \\(2x = 12\\), \\(x = 6\\) and \\(2 × 6 + 21 = 33\\).",
        "remediation": "The marked angles are a linear pair, so they add to \\(180^{\\circ}\\): \\(x = 25\\) and the angle is \\(71^{\\circ}\\)."
      },
      {
        "misconceptionId": "G7-SIGN:r3-D",
        "description": "Chose \\(85^{\\circ}\\)",
        "rootCause": "Sign Error (Negative Numbers) — Changed the sign of the \\(21\\) when adding: \\(4x + 9 + 2x − 21 = 180\\), so \\(6x = 192\\) and \\(x = 32\\), giving \\(2x + 21 = 85\\).",
        "remediation": "The sum is \\(4x + 9 + 2x + 21 = 6x + 30 = 180\\), so \\(x = 25\\) and the angle is \\(2 × 25 + 21 = 71^{\\circ}\\)."
      }
    ]
  },
  {
    "itemId": "r4",
    "order": 4,
    "cluster": "C2",
    "clusterName": "Parallel lines and a transversal",
    "question": "AB ∥ CD. Find the first wrong step in finding \\(x\\), if there is one. Step 1: Vertically opposite \\(112^{\\circ}\\) gives \\(112^{\\circ}\\). Step 2: This angle and \\(x\\) lie between the lines on one side, so \\(112 + x = 180^{\\circ}\\). Step 3: Taking \\(112\\) from \\(180\\) gives \\(x = 68^{\\circ}\\).<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 314.71 259.004\" width=\"314.71\" height=\"259.004\" role=\"img\" aria-label=\"Two parallel lines, each marked with a single arrow, are cut by a straight line at P on the upper parallel and Q on the lower; marked: 112° upper right at P; x upper left at Q. The figure is not drawn to scale.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>Two parallel lines, each marked with a single arrow, are cut by a straight line at P on the upper parallel and Q on the lower; marked: 112° upper right at P; x upper left at Q. The figure is not drawn to scale.</title>\n<line class=\"ray\" x1=\"83.11\" y1=\"105.644\" x2=\"254.71\" y2=\"105.644\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"60\" y1=\"162.844\" x2=\"231.6\" y2=\"162.844\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"131.19\" y1=\"199.004\" x2=\"183.52\" y2=\"69.483\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<path class=\"par-mark\" d=\"M 162.296 101.51 L 168.91 105.644 L 162.296 109.777\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/>\n<path class=\"par-mark\" d=\"M 139.185 158.71 L 145.8 162.844 L 139.185 166.977\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/>\n<path class=\"angle-arc\" d=\"M 179.137 80.331 A 27.3 27.3 0 0 0 141.61 105.644\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2\"/>\n<text class=\"angle-label\" x=\"141.833\" y=\"65.5\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">112°</text>\n<path class=\"angle-arc\" d=\"M 173.1 162.844 A 27.3 27.3 0 0 0 156.027 137.531\" fill=\"none\" stroke=\"#051230\" stroke-width=\"2.4\" stroke-dasharray=\"7 4\"/>\n<text class=\"angle-label\" x=\"180.703\" y=\"139.301\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">x</text>\n</svg></div>",
    "options": [
      {
        "text": "Step 1: Vertically opposite \\(112^{\\circ}\\) gives \\(112^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose Step 1: Vertically opposite \\(112^{\\circ}\\) gives \\(112^{\\circ}\\). Mixed up the opposite angle with the neighbour on the line, expecting \\(180 − 112 = 68^{\\circ}\\) and rejecting \\(112^{\\circ}\\); vertically opposite angles are equal, so Step 1 holds.",
        "misconceptionId": "G7-STEP:r4-A"
      },
      {
        "text": "No step is wrong in finding \\(x = 68^{\\circ}\\)",
        "correct": true,
        "feedback": "Correct. Every step holds: the angle opposite \\(112^{\\circ}\\) is \\(112^{\\circ}\\), it is co-interior with \\(x\\) so \\(112 + x = 180^{\\circ}\\), and \\(x = 180 − 112 = 68^{\\circ}\\)."
      },
      {
        "text": "Step 3: Taking \\(112\\) from \\(180\\) gives \\(x = 68^{\\circ}\\), but \\(x\\) looks about \\(90^{\\circ}\\) in the figure",
        "correct": false,
        "feedback": "Chose Step 3: Taking \\(112\\) from \\(180\\) gives \\(x = 68^{\\circ}\\), but \\(x\\) looks about \\(90^{\\circ}\\) in the figure. Measured \\(x\\) by eye on the figure and trusted that over the working, but the figure is not drawn to scale and must not be measured; \\(180 − 112 = 68^{\\circ}\\) follows from the co-interior sum in Step 2, so Step 3 holds.",
        "misconceptionId": "G7-STEP:r4-C"
      },
      {
        "text": "Step 2: This angle and \\(x\\) lie between the lines on one side, so \\(112 + x = 180^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose Step 2: This angle and \\(x\\) lie between the lines on one side, so \\(112 + x = 180^{\\circ}\\). Believed co-interior angles add to \\(90^{\\circ}\\), so expected \\(112 + x = 90\\) and rejected the \\(180^{\\circ}\\); co-interior angles on parallel lines add to \\(180^{\\circ}\\), so Step 2 holds.",
        "misconceptionId": "G7-STEP:r4-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for checking written working on parallel lines.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-STEP:r4-A",
        "description": "Chose Step 1: Vertically opposite \\(112^{\\circ}\\) gives \\(112^{\\circ}\\)",
        "rootCause": "Error Location Misidentified — Mixed up the opposite angle with the neighbour on the line, expecting \\(180 − 112 = 68^{\\circ}\\) and rejecting \\(112^{\\circ}\\); vertically opposite angles are equal, so Step 1 holds.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G7-STEP:r4-C",
        "description": "Chose Step 3: Taking \\(112\\) from \\(180\\) gives \\(x = 68^{\\circ}\\), but \\(x\\) looks about \\(90^{\\circ}\\) in the figure",
        "rootCause": "Error Location Misidentified — Measured \\(x\\) by eye on the figure and trusted that over the working, but the figure is not drawn to scale and must not be measured; \\(180 − 112 = 68^{\\circ}\\) follows from the co-interior sum in Step 2, so Step 3 holds.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G7-STEP:r4-D",
        "description": "Chose Step 2: This angle and \\(x\\) lie between the lines on one side, so \\(112 + x = 180^{\\circ}\\)",
        "rootCause": "Error Location Misidentified — Believed co-interior angles add to \\(90^{\\circ}\\), so expected \\(112 + x = 90\\) and rejected the \\(180^{\\circ}\\); co-interior angles on parallel lines add to \\(180^{\\circ}\\), so Step 2 holds.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      }
    ]
  },
  {
    "itemId": "r5",
    "order": 5,
    "cluster": "C5",
    "clusterName": "Congruent triangles",
    "question": "Which added fact completes ASA for triangle ABC ≅ triangle PQR?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 468.525 288.176\" width=\"468.525\" height=\"288.176\" role=\"img\" aria-label=\"Two triangles side by side, the first on the left: triangle ABC; CA each marked with one tick; the angles at C each marked with one small arc; the second on the right: triangle PQR; RP each marked with one tick; the angles at R each marked with one small arc.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>Two triangles side by side, the first on the left: triangle ABC; CA each marked with one tick; the angles at C each marked with one small arc; the second on the right: triangle PQR; RP each marked with one tick; the angles at R each marked with one small arc.</title>\n<polygon class=\"tri\" data-names=\"ABC\" points=\"75.725,212.573 197.058,212.573 115.344,79.686\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<polygon class=\"tri\" data-names=\"PQR\" points=\"284.768,77.68 389.845,138.347 252.636,212.573\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<line class=\"tick\" x1=\"99.521\" y1=\"147.318\" x2=\"91.548\" y2=\"144.941\" stroke=\"#4b3317\" stroke-width=\"2\"/>\n<line class=\"tick\" x1=\"264.655\" y1=\"144.162\" x2=\"272.748\" y2=\"146.09\" stroke=\"#4b3317\" stroke-width=\"2\"/>\n<path class=\"eq-arc\" d=\"M 110.738 95.134 A 16.12 16.12 0 0 0 123.788 93.418\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2\"/>\n<path class=\"eq-arc\" d=\"M 266.814 204.903 A 16.12 16.12 0 0 0 256.371 196.891\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2\"/>\n<text class=\"vertex\" x=\"65.7\" y=\"220.849\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\">A</text>\n<text class=\"vertex\" x=\"207.936\" y=\"219.692\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\">B</text>\n<text class=\"vertex\" x=\"113.31\" y=\"66.846\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\">C</text>\n<text class=\"vertex\" x=\"280.224\" y=\"65.5\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\">P</text>\n<text class=\"vertex\" x=\"402.825\" y=\"137.621\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\">Q</text>\n<text class=\"vertex\" x=\"244.454\" y=\"222.676\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\">R</text>\n</svg></div>",
    "options": [
      {
        "text": "∠ABC equals ∠ACB",
        "correct": false,
        "feedback": "Chose ∠ABC equals ∠ACB. Set two angles of the same triangle equal, but that only says triangle ABC is isosceles; it does not compare ABC with PQR.",
        "misconceptionId": "G7-INCOMPLETE:r5-A"
      },
      {
        "text": "AC equals PR",
        "correct": false,
        "feedback": "Chose AC equals PR. Repeated the side that is already marked on the figure; an added fact must be new, and ASA still needs a second angle.",
        "misconceptionId": "G7-CONGRUENCE:r5-B"
      },
      {
        "text": "BC equals QR",
        "correct": false,
        "feedback": "Chose BC equals QR. Added BC equals QR, but with AC and the angle at C that gives SAS, not ASA, since ASA needs two angles.",
        "misconceptionId": "G7-CONGRUENCE:r5-C"
      },
      {
        "text": "∠CAB equals ∠RPQ",
        "correct": true,
        "feedback": "Correct. AC equals PR is marked and ∠ACB equals ∠PRQ is marked at C, so the angle at the other end A, ∠CAB equals ∠RPQ, gives ASA with AC between the angles."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for choosing the extra fact that completes ASA.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-INCOMPLETE:r5-A",
        "description": "Chose ∠ABC equals ∠ACB",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Set two angles of the same triangle equal, but that only says triangle ABC is isosceles; it does not compare ABC with PQR.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G7-CONGRUENCE:r5-B",
        "description": "Chose AC equals PR",
        "rootCause": "Congruence Condition Misread (SSS, SAS, ASA, RHS Shape) — Repeated the side that is already marked on the figure; an added fact must be new, and ASA still needs a second angle.",
        "remediation": "SSS: three sides; SAS: two sides and the angle between them; ASA: two angles and the side between them; RHS: right angle, hypotenuse and a side. SSA and AAA do not prove congruence."
      },
      {
        "misconceptionId": "G7-CONGRUENCE:r5-C",
        "description": "Chose BC equals QR",
        "rootCause": "Congruence Condition Misread (SSS, SAS, ASA, RHS Shape) — Added BC equals QR, but with AC and the angle at C that gives SAS, not ASA, since ASA needs two angles.",
        "remediation": "SSS: three sides; SAS: two sides and the angle between them; ASA: two angles and the side between them; RHS: right angle, hypotenuse and a side. SSA and AAA do not prove congruence."
      }
    ]
  },
  {
    "itemId": "r6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Constructions",
    "question": "Which step is first wrong in bisecting \\(PQ = 15\\) cm? Step 1: Mark the ends of \\(PQ = 15\\) cm. Step 2: Open the compass to \\(7\\) cm. Step 3: Draw arcs of \\(7\\) cm about point P and point Q, on both sides of PQ. Step 4: Draw the line through the two crossing points.",
    "options": [
      {
        "text": "Step 1: Mark the ends of \\(PQ = 15\\) cm",
        "correct": false,
        "feedback": "Chose Step 1: Mark the ends of \\(PQ = 15\\) cm. Took the compass width \\(7\\) cm for the length of PQ; PQ is marked at its full \\(15\\) cm, and \\(7\\) cm is only the arc width.",
        "misconceptionId": "G7-CONSTRUCT:r6-A"
      },
      {
        "text": "Step 2: Open the compass to \\(7\\) cm",
        "correct": true,
        "feedback": "Correct. Half of \\(15\\) cm is \\(7.5\\) cm and \\(7\\) cm is less than \\(7.5\\) cm, so the arcs from the two ends never cross."
      },
      {
        "text": "Step 4: Draw the line through the two crossing points",
        "correct": false,
        "feedback": "Chose Step 4: Draw the line through the two crossing points. Thought the line should run from point P to a crossing point; that line is slanted, and the bisector passes through both crossing points.",
        "misconceptionId": "G7-CONSTRUCT:r6-C"
      },
      {
        "text": "Step 3: Draw arcs of \\(7\\) cm about point P and point Q, on both sides of PQ",
        "correct": false,
        "feedback": "Chose Step 3: Draw arcs of \\(7\\) cm about point P and point Q, on both sides of PQ. Thought arcs on one side of PQ are enough and blamed the second side; arcs on both sides are right, and the failure comes from the width in Step 2.",
        "misconceptionId": "G7-STEP:r6-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the first wrong step in a perpendicular bisector construction.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-CONSTRUCT:r6-A",
        "description": "Chose Step 1: Mark the ends of \\(PQ = 15\\) cm",
        "rootCause": "Construction Step Misused (Compass Arcs on an Angle) — Took the compass width \\(7\\) cm for the length of PQ; PQ is marked at its full \\(15\\) cm, and \\(7\\) cm is only the arc width.",
        "remediation": "The compass point stays on the centre and the setting is the distance to the pencil. Equal arcs from both ends of a segment give 60°; wider equal arcs from two marks give a perpendicular or a bisector."
      },
      {
        "misconceptionId": "G7-CONSTRUCT:r6-C",
        "description": "Chose Step 4: Draw the line through the two crossing points",
        "rootCause": "Construction Step Misused (Compass Arcs on an Angle) — Thought the line should run from point P to a crossing point; that line is slanted, and the bisector passes through both crossing points.",
        "remediation": "The compass point stays on the centre and the setting is the distance to the pencil. Equal arcs from both ends of a segment give 60°; wider equal arcs from two marks give a perpendicular or a bisector."
      },
      {
        "misconceptionId": "G7-STEP:r6-D",
        "description": "Chose Step 3: Draw arcs of \\(7\\) cm about point P and point Q, on both sides of PQ",
        "rootCause": "Error Location Misidentified — Thought arcs on one side of PQ are enough and blamed the second side; arcs on both sides are right, and the failure comes from the width in Step 2.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      }
    ]
  },
  {
    "itemId": "r7",
    "order": 7,
    "cluster": "C2",
    "clusterName": "Parallel lines and a transversal",
    "question": "AB ∥ CD. Co-interior angles: the larger is \\(12^{\\circ}\\) less than twice the smaller. Find the larger.",
    "options": [
      {
        "text": "\\(116^{\\circ}\\)",
        "correct": true,
        "feedback": "Correct. Let the smaller be \\(x\\): \\(x + (2x − 12) = 180\\), so \\(3x = 192\\) and \\(x = 64\\); the larger is \\(2 × 64 − 12 = 116^{\\circ}\\)."
      },
      {
        "text": "\\(90^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(90^{\\circ}\\). Took co-interior angles as equal, \\(180 ÷ 2 = 90^{\\circ}\\) each, and ignored the comparison. The larger is \\(12^{\\circ}\\) less than twice the smaller, so \\(x + (2x − 12) = 180\\), \\(x = 64\\) and the larger is \\(116^{\\circ}\\).",
        "misconceptionId": "G7-PARALLELPAIR:r7-B"
      },
      {
        "text": "\\(85^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(85^{\\circ}\\). Read twice the smaller as the smaller plus \\(2\\), so the larger became \\(x + 2 − 12 = x − 10\\) and \\(x + (x − 10) = 180\\) gave \\(x = 95\\) and \\(85\\). Twice means times \\(2\\): \\(x + (2x − 12) = 180\\), \\(x = 64\\) and the larger is \\(116^{\\circ}\\).",
        "misconceptionId": "G7-XNOTANGLE:r7-C"
      },
      {
        "text": "\\(120^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(120^{\\circ}\\). Left out the \\(12\\) and solved \\(x + 2x = 180\\), so \\(x = 60\\) and twice it is \\(120\\). With the \\(12\\), \\(x + (2x − 12) = 180\\) gives \\(x = 64\\) and the larger is \\(2 × 64 − 12 = 116^{\\circ}\\).",
        "misconceptionId": "G7-INCOMPLETE:r7-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for co-interior angles given by a comparison.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-PARALLELPAIR:r7-B",
        "description": "Chose \\(90^{\\circ}\\)",
        "rootCause": "Angle Pair Misnamed on Parallel Lines (Equal or Adding to 180) — Took co-interior angles as equal, \\(180 ÷ 2 = 90^{\\circ}\\) each, and ignored the comparison.",
        "remediation": "The larger is \\(12^{\\circ}\\) less than twice the smaller, so \\(x + (2x − 12) = 180\\), \\(x = 64\\) and the larger is \\(116^{\\circ}\\)."
      },
      {
        "misconceptionId": "G7-XNOTANGLE:r7-C",
        "description": "Chose \\(85^{\\circ}\\)",
        "rootCause": "Wrong Value Reported (Solved for x Only) — Read twice the smaller as the smaller plus \\(2\\), so the larger became \\(x + 2 − 12 = x − 10\\) and \\(x + (x − 10) = 180\\) gave \\(x = 95\\) and \\(85\\).",
        "remediation": "Twice means times \\(2\\): \\(x + (2x − 12) = 180\\), \\(x = 64\\) and the larger is \\(116^{\\circ}\\)."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:r7-D",
        "description": "Chose \\(120^{\\circ}\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Left out the \\(12\\) and solved \\(x + 2x = 180\\), so \\(x = 60\\) and twice it is \\(120\\).",
        "remediation": "With the \\(12\\), \\(x + (2x − 12) = 180\\) gives \\(x = 64\\) and the larger is \\(2 × 64 − 12 = 116^{\\circ}\\)."
      }
    ]
  },
  {
    "itemId": "r8",
    "order": 8,
    "cluster": "C5",
    "clusterName": "Congruent triangles",
    "question": "Which step is first wrong in this argument about two ladders? Step 1: Walls are vertical, so ∠ACB and ∠DFE are \\(90^{\\circ}\\). Step 2: Ladders AB and DE are equal, and wall heights AC and DF are equal. Step 3: AB and DE are the hypotenuses, AC and DF are legs. Step 4: So RHS proves triangle ABC ≅ triangle DEF.",
    "options": [
      {
        "text": "Step 4: So RHS proves triangle ABC ≅ triangle DEF",
        "correct": false,
        "feedback": "Chose Step 4: So RHS proves triangle ABC ≅ triangle DEF. Asked for a third equal part, the ground distance, before calling it congruent; but RHS needs only the right angle, the hypotenuse and one leg.",
        "misconceptionId": "G7-CONGRUENCE:r8-A"
      },
      {
        "text": "Step 1: Walls are vertical, so ∠ACB and ∠DFE are \\(90^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose Step 1: Walls are vertical, so ∠ACB and ∠DFE are \\(90^{\\circ}\\). Put the right angle where the ladder meets the ground, at B and E, but a leaning ladder is not square to the ground; the right angle is at the wall base.",
        "misconceptionId": "G7-RIGHTASSUME:r8-B"
      },
      {
        "text": "No step is wrong: right angles at C and F, ladders AB and DE, heights AC and DF give RHS",
        "correct": true,
        "feedback": "Correct. Every step is right: the wall meets the ground at C and F, so ladders AB and DE lie opposite the right angles and are hypotenuses, heights AC and DF are legs, and that is RHS."
      },
      {
        "text": "Step 3: AB and DE are the hypotenuses, AC and DF are legs",
        "correct": false,
        "feedback": "Chose Step 3: AB and DE are the hypotenuses, AC and DF are legs. Took the wall heights as the hypotenuses because the walls look tallest; but AB lies opposite the right angle at C, so the ladder is the hypotenuse.",
        "misconceptionId": "G7-RIGHTASSUME:r8-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the first wrong step in a congruence argument.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-CONGRUENCE:r8-A",
        "description": "Chose Step 4: So RHS proves triangle ABC ≅ triangle DEF",
        "rootCause": "Congruence Condition Misread (SSS, SAS, ASA, RHS Shape) — Asked for a third equal part, the ground distance, before calling it congruent; but RHS needs only the right angle, the hypotenuse and one leg.",
        "remediation": "SSS: three sides; SAS: two sides and the angle between them; ASA: two angles and the side between them; RHS: right angle, hypotenuse and a side. SSA and AAA do not prove congruence."
      },
      {
        "misconceptionId": "G7-RIGHTASSUME:r8-B",
        "description": "Chose Step 1: Walls are vertical, so ∠ACB and ∠DFE are \\(90^{\\circ}\\)",
        "rootCause": "Right Angle Taken Where None Is Given (Angle Total) — Put the right angle where the ladder meets the ground, at B and E, but a leaning ladder is not square to the ground; the right angle is at the wall base.",
        "remediation": "Use a right angle only when the figure marks it or the words say perpendicular. A straight line is 180°, two right angles, not one."
      },
      {
        "misconceptionId": "G7-RIGHTASSUME:r8-D",
        "description": "Chose Step 3: AB and DE are the hypotenuses, AC and DF are legs",
        "rootCause": "Right Angle Taken Where None Is Given (Angle Total) — Took the wall heights as the hypotenuses because the walls look tallest; but AB lies opposite the right angle at C, so the ladder is the hypotenuse.",
        "remediation": "Use a right angle only when the figure marks it or the words say perpendicular. A straight line is 180°, two right angles, not one."
      }
    ]
  },
  {
    "itemId": "r9",
    "order": 9,
    "cluster": "C1",
    "clusterName": "Angle pairs and angles on a line",
    "question": "PQ and RS cross at point T. ∠RTQ exceeds ∠PTR by \\(28^{\\circ}\\). Find ∠STQ.",
    "options": [
      {
        "text": "\\(14^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(14^{\\circ}\\). Halved the difference \\((28 ÷ 2 = 14)\\) and gave it; half the difference is how far each angle sits from \\(90^{\\circ}\\), and the smaller angle is \\(90 − 14 = 76\\).",
        "misconceptionId": "G7-BISECT:r9-A"
      },
      {
        "text": "\\(76^{\\circ}\\)",
        "correct": true,
        "feedback": "Correct. ∠RTQ and ∠PTR add to \\(180^{\\circ}\\) and differ by \\(28^{\\circ}\\), so ∠PTR is \\((180 − 28) ÷ 2 = 76^{\\circ}\\); ∠STQ is vertically opposite ∠PTR, so ∠STQ is \\(76^{\\circ}\\)."
      },
      {
        "text": "\\(62^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(62^{\\circ}\\). Took the difference from a right angle \\((90 − 28 = 62)\\) and gave it; the two angles share the \\(28\\), so the smaller is \\((180 − 28) ÷ 2 = 76\\).",
        "misconceptionId": "G7-RIGHTASSUME:r9-C"
      },
      {
        "text": "\\(104^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(104^{\\circ}\\). Found ∠RTQ, the larger angle \\(((180 + 28) ÷ 2 = 104)\\), and gave it; ∠STQ is opposite the smaller angle ∠PTR, so it is \\((180 − 28) ÷ 2 = 76\\).",
        "misconceptionId": "G7-OPPOSITE:r9-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for angles at a crossing given by a comparison.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-BISECT:r9-A",
        "description": "Chose \\(14^{\\circ}\\)",
        "rootCause": "Bisected Angle Halved or Doubled Wrongly (Angle Bisector) — Halved the difference \\((28 ÷ 2 = 14)\\) and gave it; half the difference is how far each angle sits from \\(90^{\\circ}\\), and the smaller angle is \\(90 − 14 = 76\\).",
        "remediation": "A bisector splits an angle into two equal halves: half = whole ÷ 2, and whole = half × 2. Check which one the question gives and which it asks for."
      },
      {
        "misconceptionId": "G7-RIGHTASSUME:r9-C",
        "description": "Chose \\(62^{\\circ}\\)",
        "rootCause": "Right Angle Taken Where None Is Given (Angle Total) — Took the difference from a right angle \\((90 − 28 = 62)\\) and gave it; the two angles share the \\(28\\), so the smaller is \\((180 − 28) ÷ 2 = 76\\).",
        "remediation": "Use a right angle only when the figure marks it or the words say perpendicular. A straight line is 180°, two right angles, not one."
      },
      {
        "misconceptionId": "G7-OPPOSITE:r9-D",
        "description": "Chose \\(104^{\\circ}\\)",
        "rootCause": "Opposite and Neighbouring Angles Confused (Crossing Lines) — Found ∠RTQ, the larger angle \\(((180 + 28) ÷ 2 = 104)\\), and gave it; ∠STQ is opposite the smaller angle ∠PTR, so it is \\((180 − 28) ÷ 2 = 76\\).",
        "remediation": "Where two lines cross, opposite angles are equal and neighbouring angles (sharing an arm on a straight line) add to 180°."
      }
    ]
  },
  {
    "itemId": "r10",
    "order": 10,
    "cluster": "C4",
    "clusterName": "Sides, altitudes and medians",
    "question": "Can rods \\(6\\) cm, \\(11\\) cm and \\(16\\) cm form a triangle? Which step is first wrong? Step 1: The longest rod is \\(16\\) cm. Step 2: The other two rods add to \\(6 + 11 = 17\\). Step 3: \\(17\\) is greater than \\(16\\), so a triangle can be formed.",
    "options": [
      {
        "text": "Step 1: the longest rod is \\(16\\) cm",
        "correct": false,
        "feedback": "Chose Step 1: the longest rod is \\(16\\) cm. Took the first rod listed, \\(6\\) cm, as the main one, as if the order of listing set the length; the longest rod is the largest number, \\(16\\) cm, so Step 1 is right.",
        "misconceptionId": "G7-STEP:r10-A"
      },
      {
        "text": "Step 2: \\(6 + 11 = 17\\)",
        "correct": false,
        "feedback": "Chose Step 2: \\(6 + 11 = 17\\). Added all three rods \\((6 + 11 + 16 = 33)\\) and doubted the total of \\(17\\); the test uses only the two shorter rods, so \\(6 + 11 = 17\\) is right.",
        "misconceptionId": "G7-TRIINEQ:r10-B"
      },
      {
        "text": "No step is wrong: \\(17\\) is greater than \\(16\\)",
        "correct": true,
        "feedback": "Correct. \\(16\\) is the longest, \\(6 + 11 = 17\\) is the total of the other two, and \\(17\\) is greater than \\(16\\), so every step is right."
      },
      {
        "text": "Step 3: \\(17\\) is greater than \\(16\\), so a triangle can be formed",
        "correct": false,
        "feedback": "Chose Step 3: \\(17\\) is greater than \\(16\\), so a triangle can be formed. Expected the two shorter rods to add to exactly the longest rod, so \\(17\\) against \\(16\\) looked like a mismatch; greater than is what is needed, so Step 3 is right.",
        "misconceptionId": "G7-STEP:r10-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the first wrong step in a triangle test.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-STEP:r10-A",
        "description": "Chose Step 1: the longest rod is \\(16\\) cm",
        "rootCause": "Error Location Misidentified — Took the first rod listed, \\(6\\) cm, as the main one, as if the order of listing set the length; the longest rod is the largest number, \\(16\\) cm, so Step 1 is right.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G7-TRIINEQ:r10-B",
        "description": "Chose Step 2: \\(6 + 11 = 17\\)",
        "rootCause": "Triangle Side Rule Misapplied (Two Shorter Sides Must Total More) — Added all three rods \\((6 + 11 + 16 = 33)\\) and doubted the total of \\(17\\); the test uses only the two shorter rods, so \\(6 + 11 = 17\\) is right.",
        "remediation": "Three lengths make a triangle only if the two shorter ones add to more than the longest. The third side lies between the difference and the sum of the other two."
      },
      {
        "misconceptionId": "G7-STEP:r10-D",
        "description": "Chose Step 3: \\(17\\) is greater than \\(16\\), so a triangle can be formed",
        "rootCause": "Error Location Misidentified — Expected the two shorter rods to add to exactly the longest rod, so \\(17\\) against \\(16\\) looked like a mismatch; greater than is what is needed, so Step 3 is right.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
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
  title: "Angles, Triangles and Constructions — Speed & Strategy",
  subtitle: "Grade 7 · Level 4 · Speed & Strategy · Olympiad Simulation",
  description: "A 30-minute timed diagnostic mixing Speed, Core, Hard and Trap items across every angles, triangles and constructions cluster.",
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
