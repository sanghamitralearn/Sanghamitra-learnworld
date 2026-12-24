// Angles, Triangles and Constructions — Grade 7, Level 1 (Core Fluency).
// Warm-up, diagnostic and spaced recheck items, converted from
// ch07-angles-triangles-constructions-level-1.json (v4 text bank) by seed/tools/convertG7Json.js.
// Run with: node seed/mathSeedG7Ch7AnglesTrianglesConstructionsL1.js
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const MathChapter = require('../model/MathChapter');
const MathQuestion = require('../model/MathQuestion');

const GRADE = "grade-7";
const GRADE_LABEL = "Grade 7";
const CHAPTER_SLUG = "ch-7-angles-triangles-constructions";
const CHAPTER_NAME = "Angles, Triangles and Constructions";
const LEVEL = 1;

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
    "question": "What must be added to \\(116^{\\circ}\\) to make \\(180^{\\circ}\\)?",
    "options": [
      {
        "text": "\\(74^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(74^{\\circ}\\). Borrowed for the ones \\((10 − 6 = 4)\\) but did not reduce the \\(8\\) tens to \\(7\\), so the tens gave \\(8 − 1 = 7\\); with the borrow they give \\(7 − 1 = 6\\), and \\(180 − 116 = 64\\).",
        "misconceptionId": "G7-BORROW:w1-A"
      },
      {
        "text": "\\(70^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(70^{\\circ}\\). Took away the hundred and the ten of \\(116\\) \\((180 − 110 = 70)\\) and left the \\(6\\) ones behind; the \\(6\\) must go too, and \\(70 − 6 = 64\\).",
        "misconceptionId": "G7-OTHER:w1-B"
      },
      {
        "text": "\\(64^{\\circ}\\)",
        "correct": true,
        "feedback": "Correct. Count up from \\(116\\): \\(116 + 4 = 120\\) and \\(120 + 60 = 180\\), so the gap is \\(4 + 60 = 64^{\\circ}\\)."
      },
      {
        "text": "\\(76^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(76^{\\circ}\\). Subtracted the smaller digit from the larger in each column (\\(6 − 0 = 6\\) and \\(8 − 1 = 7\\)), which ignores the borrow; the full subtraction is \\(180 − 116 = 64\\).",
        "misconceptionId": "G7-INCOMPLETE:w1-D"
      }
    ],
    "retryHint": "Count up from \\(116^{\\circ}\\) to the next ten, then on to \\(180^{\\circ}\\), and add the two jumps.",
    "backward": "No Stage 7 source covers finding the angle that completes a straight line; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-BORROW:w1-A",
        "description": "Chose \\(74^{\\circ}\\)",
        "rootCause": "Borrowing Error in Subtraction — Borrowed for the ones \\((10 − 6 = 4)\\) but did not reduce the \\(8\\) tens to \\(7\\), so the tens gave \\(8 − 1 = 7\\); with the borrow they give \\(7 − 1 = 6\\), and \\(180 − 116 = 64\\).",
        "remediation": "When the top digit is smaller, borrow one from the next column and reduce that column by one; across a zero, the zero becomes 9."
      },
      {
        "misconceptionId": "G7-OTHER:w1-B",
        "description": "Chose \\(70^{\\circ}\\)",
        "rootCause": "Not Yet Grouped (Grade 7) — Took away the hundred and the ten of \\(116\\) \\((180 − 110 = 70)\\) and left the \\(6\\) ones behind; the \\(6\\) must go too, and \\(70 − 6 = 64\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:w1-D",
        "description": "Chose \\(76^{\\circ}\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Subtracted the smaller digit from the larger in each column (\\(6 − 0 = 6\\) and \\(8 − 1 = 7\\)), which ignores the borrow; the full subtraction is \\(180 − 116 = 64\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "w2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Sides, altitudes and medians",
    "question": "How much longer is \\(14\\) cm than \\(5\\) cm and \\(6\\) cm together?",
    "options": [
      {
        "text": "\\(9\\) cm",
        "correct": false,
        "feedback": "Chose \\(9\\) cm. Subtracted only the \\(5\\) cm \\((14 − 5 = 9)\\) and left the \\(6\\) cm out; the two pieces together are \\(5 + 6 = 11\\), so the gap is \\(14 − 11 = 3\\).",
        "misconceptionId": "G7-INCOMPLETE:w2-A"
      },
      {
        "text": "\\(3\\) cm",
        "correct": true,
        "feedback": "Correct. \\(5 + 6 = 11\\), and \\(14 − 11 = 3\\), so \\(14\\) cm is \\(3\\) cm longer."
      },
      {
        "text": "\\(25\\) cm",
        "correct": false,
        "feedback": "Chose \\(25\\) cm. Added all three lengths \\((14 + 5 + 6 = 25)\\) instead of comparing; the pieces total \\(5 + 6 = 11\\), so \\(14\\) is \\(14 − 11 = 3\\) longer.",
        "misconceptionId": "G7-WRONGOP:w2-C"
      },
      {
        "text": "\\(8\\) cm",
        "correct": false,
        "feedback": "Chose \\(8\\) cm. Subtracted only the \\(6\\) cm \\((14 − 6 = 8)\\) and left the \\(5\\) cm out; the pieces total \\(5 + 6 = 11\\), so the gap is \\(14 − 11 = 3\\).",
        "misconceptionId": "G7-INCOMPLETE:w2-D"
      }
    ],
    "retryHint": "Add \\(5\\) cm and \\(6\\) cm first, then take that total away from \\(14\\) cm.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-INCOMPLETE:w2-A",
        "description": "Chose \\(9\\) cm",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Subtracted only the \\(5\\) cm \\((14 − 5 = 9)\\) and left the \\(6\\) cm out; the two pieces together are \\(5 + 6 = 11\\), so the gap is \\(14 − 11 = 3\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G7-WRONGOP:w2-C",
        "description": "Chose \\(25\\) cm",
        "rootCause": "Wrong Operation Substituted — Added all three lengths \\((14 + 5 + 6 = 25)\\) instead of comparing; the pieces total \\(5 + 6 = 11\\), so \\(14\\) is \\(14 − 11 = 3\\) longer.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:w2-D",
        "description": "Chose \\(8\\) cm",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Subtracted only the \\(6\\) cm \\((14 − 6 = 8)\\) and left the \\(5\\) cm out; the pieces total \\(5 + 6 = 11\\), so the gap is \\(14 − 11 = 3\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "w3",
    "order": 3,
    "cluster": "C1",
    "clusterName": "Angle pairs and angles on a line",
    "question": "Lines AB and CD cross at O. ∠AOC is \\(47^{\\circ}\\). Find ∠BOD.",
    "options": [
      {
        "text": "\\(47^{\\circ}\\)",
        "correct": true,
        "feedback": "Correct. Vertically opposite angles are equal, so ∠BOD is ∠AOC is \\(47^{\\circ}\\)."
      },
      {
        "text": "\\(133^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(133^{\\circ}\\). Found the angle next to ∠AOC on the straight line, \\(180 − 47 = 133^{\\circ}\\), which is ∠BOC and not ∠BOD. ∠BOD is vertically opposite ∠AOC, so it is also \\(47^{\\circ}\\).",
        "misconceptionId": "G7-OPPOSITE:w3-B"
      },
      {
        "text": "\\(94^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(94^{\\circ}\\). Added the two angles, \\(47 + 47 = 94^{\\circ}\\), as if the question asked for both together. ∠BOD is one angle, equal to ∠AOC, so it is \\(47^{\\circ}\\).",
        "misconceptionId": "G7-OTHER:w3-C"
      },
      {
        "text": "\\(43^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(43^{\\circ}\\). Subtracted from a right angle, \\(90 − 47 = 43^{\\circ}\\), instead of using the opposite angle. Vertically opposite angles are equal, so ∠BOD is \\(47^{\\circ}\\).",
        "misconceptionId": "G7-RIGHTASSUME:w3-D"
      }
    ],
    "retryHint": "Name the angle next to ∠AOC and the angle across the crossing from it, then compare their positions.",
    "backward": "Angles on parallel lines, transversals and intersecting lines, from Stage 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-OPPOSITE:w3-B",
        "description": "Chose \\(133^{\\circ}\\)",
        "rootCause": "Opposite and Neighbouring Angles Confused (Crossing Lines) — Found the angle next to ∠AOC on the straight line, \\(180 − 47 = 133^{\\circ}\\), which is ∠BOC and not ∠BOD. ∠BOD is vertically opposite ∠AOC, so it is also \\(47^{\\circ}\\).",
        "remediation": "Where two lines cross, opposite angles are equal and neighbouring angles (sharing an arm on a straight line) add to 180°."
      },
      {
        "misconceptionId": "G7-OTHER:w3-C",
        "description": "Chose \\(94^{\\circ}\\)",
        "rootCause": "Not Yet Grouped (Grade 7) — Added the two angles, \\(47 + 47 = 94^{\\circ}\\), as if the question asked for both together. ∠BOD is one angle, equal to ∠AOC, so it is \\(47^{\\circ}\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G7-RIGHTASSUME:w3-D",
        "description": "Chose \\(43^{\\circ}\\)",
        "rootCause": "Right Angle Taken Where None Is Given (Angle Total) — Subtracted from a right angle, \\(90 − 47 = 43^{\\circ}\\), instead of using the opposite angle.",
        "remediation": "Vertically opposite angles are equal, so ∠BOD is \\(47^{\\circ}\\)."
      }
    ]
  },
  {
    "itemId": "w4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Congruent triangles",
    "question": "Two triangles are congruent. What is true of their matching sides?",
    "options": [
      {
        "text": "They are parallel",
        "correct": false,
        "feedback": "Chose They are parallel. Called the matching sides parallel, a word from lines and angles, but congruent triangles are copies, so their matching sides need not be parallel; they are equal in length.",
        "misconceptionId": "G7-CONGRUENCE:w4-A"
      },
      {
        "text": "They add up to \\(180^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose They add up to \\(180^{\\circ}\\). Added matching sides to make \\(180^{\\circ}\\), mixing lengths with the angle sum; lengths are not angles, and the matching sides are simply equal in length.",
        "misconceptionId": "G7-CONGRUENCE:w4-B"
      },
      {
        "text": "They are in the ratio \\(1 : 2\\)",
        "correct": false,
        "feedback": "Chose They are in the ratio \\(1 : 2\\). Treated congruent as an enlargement by a factor of \\(2\\), but a copy keeps every length, so the ratio is \\(1 : 1\\) and the sides are equal.",
        "misconceptionId": "G7-CONGRUENCE:w4-C"
      },
      {
        "text": "They are equal in length",
        "correct": true,
        "feedback": "Correct. Congruent triangles are exact copies, so each side equals its matching side in length."
      }
    ],
    "retryHint": "Picture cutting one triangle out and laying it on the other; compare the edges that land together.",
    "backward": "Congruent shapes have equal corresponding sides and angles, from Stage 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-CONGRUENCE:w4-A",
        "description": "Chose They are parallel",
        "rootCause": "Congruence Condition Misread (SSS, SAS, ASA, RHS Shape) — Called the matching sides parallel, a word from lines and angles, but congruent triangles are copies, so their matching sides need not be parallel; they are equal in length.",
        "remediation": "SSS: three sides; SAS: two sides and the angle between them; ASA: two angles and the side between them; RHS: right angle, hypotenuse and a side. SSA and AAA do not prove congruence."
      },
      {
        "misconceptionId": "G7-CONGRUENCE:w4-B",
        "description": "Chose They add up to \\(180^{\\circ}\\)",
        "rootCause": "Congruence Condition Misread (SSS, SAS, ASA, RHS Shape) — Added matching sides to make \\(180^{\\circ}\\), mixing lengths with the angle sum; lengths are not angles, and the matching sides are simply equal in length.",
        "remediation": "SSS: three sides; SAS: two sides and the angle between them; ASA: two angles and the side between them; RHS: right angle, hypotenuse and a side. SSA and AAA do not prove congruence."
      },
      {
        "misconceptionId": "G7-CONGRUENCE:w4-C",
        "description": "Chose They are in the ratio \\(1 : 2\\)",
        "rootCause": "Congruence Condition Misread (SSS, SAS, ASA, RHS Shape) — Treated congruent as an enlargement by a factor of \\(2\\), but a copy keeps every length, so the ratio is \\(1 : 1\\) and the sides are equal.",
        "remediation": "SSS: three sides; SAS: two sides and the angle between them; ASA: two angles and the side between them; RHS: right angle, hypotenuse and a side. SSA and AAA do not prove congruence."
      }
    ]
  },
  {
    "itemId": "w5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Angles in a triangle",
    "question": "Take \\(12^{\\circ}\\) and \\(15^{\\circ}\\) away from \\(180^{\\circ}\\).",
    "options": [
      {
        "text": "\\(168^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(168^{\\circ}\\). Took only the first angle off \\(180\\) \\((180 − 12 = 168)\\) and left the \\(15\\) out of the bracket; the whole bracket comes off together, \\(12 + 15 = 27\\) and \\(180 − 27 = 153\\).",
        "misconceptionId": "G7-INCOMPLETE:w5-A"
      },
      {
        "text": "\\(153^{\\circ}\\)",
        "correct": true,
        "feedback": "Correct. Bracket first: \\(12 + 15 = 27\\), then \\(180 − 27 = 153\\)."
      },
      {
        "text": "\\(207^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(207^{\\circ}\\). Added the bracket to \\(180\\) \\((180 + 27 = 207)\\) instead of taking it away; the bracket is subtracted: \\(180 − 27 = 153\\).",
        "misconceptionId": "G7-OPSWAP:w5-C"
      },
      {
        "text": "\\(165^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(165^{\\circ}\\). Took only the second angle off \\(180\\) \\((180 − 15 = 165)\\) and left the \\(12\\) out of the bracket; the whole bracket comes off together: \\(180 − 27 = 153\\).",
        "misconceptionId": "G7-INCOMPLETE:w5-D"
      }
    ],
    "retryHint": "Add the two numbers inside the bracket first, then take that total away from \\(180\\).",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-INCOMPLETE:w5-A",
        "description": "Chose \\(168^{\\circ}\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Took only the first angle off \\(180\\) \\((180 − 12 = 168)\\) and left the \\(15\\) out of the bracket; the whole bracket comes off together, \\(12 + 15 = 27\\) and \\(180 − 27 = 153\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G7-OPSWAP:w5-C",
        "description": "Chose \\(207^{\\circ}\\)",
        "rootCause": "Wrong Operation Substituted — Added the bracket to \\(180\\) \\((180 + 27 = 207)\\) instead of taking it away; the bracket is subtracted: \\(180 − 27 = 153\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:w5-D",
        "description": "Chose \\(165^{\\circ}\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Took only the second angle off \\(180\\) \\((180 − 15 = 165)\\) and left the \\(12\\) out of the bracket; the whole bracket comes off together: \\(180 − 27 = 153\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "w6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Constructions",
    "question": "Every point on an arc about point P with compass \\(6\\) cm is",
    "options": [
      {
        "text": "\\(3\\) cm from point P",
        "correct": false,
        "feedback": "Chose \\(3\\) cm from point P. Halved the compass width, \\(6 ÷ 2 = 3\\), as if the pencil only reached half way; the arc is a full \\(6\\) cm from its centre.",
        "misconceptionId": "G7-CONSTRUCT:w6-A"
      },
      {
        "text": "\\(12\\) cm from point P",
        "correct": false,
        "feedback": "Chose \\(12\\) cm from point P. Doubled the compass width, \\(6 × 2 = 12\\), as if the width were a radius across the circle; the width is the distance from the centre, \\(6\\) cm.",
        "misconceptionId": "G7-CONSTRUCT:w6-B"
      },
      {
        "text": "\\(6\\) cm from point P",
        "correct": true,
        "feedback": "Correct. The pointed end stays on point P and the pencil stays \\(6\\) cm away, so every point of the arc is \\(6\\) cm from point P."
      },
      {
        "text": "a different distance from point P",
        "correct": false,
        "feedback": "Chose a different distance from point P. Pictured the arc bending nearer and further as it curves; the compass width never changes, so every point stays \\(6\\) cm from point P.",
        "misconceptionId": "G7-CONSTRUCT:w6-D"
      }
    ],
    "retryHint": "Picture the pointed end fixed on point P while the pencil swings, and ask whether the width changes.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-CONSTRUCT:w6-A",
        "description": "Chose \\(3\\) cm from point P",
        "rootCause": "Construction Step Misused (Compass Arcs on an Angle) — Halved the compass width, \\(6 ÷ 2 = 3\\), as if the pencil only reached half way; the arc is a full \\(6\\) cm from its centre.",
        "remediation": "The compass point stays on the centre and the setting is the distance to the pencil. Equal arcs from both ends of a segment give 60°; wider equal arcs from two marks give a perpendicular or a bisector."
      },
      {
        "misconceptionId": "G7-CONSTRUCT:w6-B",
        "description": "Chose \\(12\\) cm from point P",
        "rootCause": "Construction Step Misused (Compass Arcs on an Angle) — Doubled the compass width, \\(6 × 2 = 12\\), as if the width were a radius across the circle; the width is the distance from the centre, \\(6\\) cm.",
        "remediation": "The compass point stays on the centre and the setting is the distance to the pencil. Equal arcs from both ends of a segment give 60°; wider equal arcs from two marks give a perpendicular or a bisector."
      },
      {
        "misconceptionId": "G7-CONSTRUCT:w6-D",
        "description": "Chose a different distance from point P",
        "rootCause": "Construction Step Misused (Compass Arcs on an Angle) — Pictured the arc bending nearer and further as it curves; the compass width never changes, so every point stays \\(6\\) cm from point P.",
        "remediation": "The compass point stays on the centre and the setting is the distance to the pencil. Equal arcs from both ends of a segment give 60°; wider equal arcs from two marks give a perpendicular or a bisector."
      }
    ]
  },
  {
    "itemId": "w7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Angle pairs and angles on a line",
    "question": "Work out \\(90^{\\circ} − 56^{\\circ}\\).",
    "options": [
      {
        "text": "\\(44^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(44^{\\circ}\\). Borrowed for the ones \\((10 − 6 = 4)\\) but kept \\(9\\) in the tens, so the tens gave \\(9 − 5 = 4\\); after the borrow the tens are \\(8\\), and \\(8 − 5 = 3\\), so \\(90 − 56 = 34\\).",
        "misconceptionId": "G7-BORROW:w7-A"
      },
      {
        "text": "\\(46^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(46^{\\circ}\\). Subtracted the smaller digit from the larger in each column (\\(6 − 0 = 6\\) and \\(9 − 5 = 4\\)), which ignores the borrow; the full subtraction is \\(90 − 56 = 34\\).",
        "misconceptionId": "G7-INCOMPLETE:w7-B"
      },
      {
        "text": "\\(40^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(40^{\\circ}\\). Took away only the \\(50\\) of \\(56\\) \\((90 − 50 = 40)\\) and left the \\(6\\) ones behind; the \\(6\\) must go too, and \\(40 − 6 = 34\\).",
        "misconceptionId": "G7-INCOMPLETE:w7-C"
      },
      {
        "text": "\\(34^{\\circ}\\)",
        "correct": true,
        "feedback": "Correct. Count up from \\(56\\): \\(56 + 4 = 60\\) and \\(60 + 30 = 90\\), so the gap is \\(4 + 30 = 34^{\\circ}\\)."
      }
    ],
    "retryHint": "Count up from \\(56^{\\circ}\\) to \\(60^{\\circ}\\), then on to \\(90^{\\circ}\\), and add the two jumps.",
    "backward": "No Stage 7 source covers finding what completes a right angle; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-BORROW:w7-A",
        "description": "Chose \\(44^{\\circ}\\)",
        "rootCause": "Borrowing Error in Subtraction — Borrowed for the ones \\((10 − 6 = 4)\\) but kept \\(9\\) in the tens, so the tens gave \\(9 − 5 = 4\\); after the borrow the tens are \\(8\\), and \\(8 − 5 = 3\\), so \\(90 − 56 = 34\\).",
        "remediation": "When the top digit is smaller, borrow one from the next column and reduce that column by one; across a zero, the zero becomes 9."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:w7-B",
        "description": "Chose \\(46^{\\circ}\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Subtracted the smaller digit from the larger in each column (\\(6 − 0 = 6\\) and \\(9 − 5 = 4\\)), which ignores the borrow; the full subtraction is \\(90 − 56 = 34\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:w7-C",
        "description": "Chose \\(40^{\\circ}\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Took away only the \\(50\\) of \\(56\\) \\((90 − 50 = 40)\\) and left the \\(6\\) ones behind; the \\(6\\) must go too, and \\(40 − 6 = 34\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "w8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Sides, altitudes and medians",
    "question": "A line is \\(18\\) cm. How long is half of it?",
    "options": [
      {
        "text": "\\(9\\) cm",
        "correct": true,
        "feedback": "Correct. Half of \\(18\\) cm is \\(18 ÷ 2 = 9\\) cm."
      },
      {
        "text": "\\(36\\) cm",
        "correct": false,
        "feedback": "Chose \\(36\\) cm. Doubled the length \\((18 × 2 = 36)\\) instead of halving it; half of \\(18\\) is \\(18 ÷ 2 = 9\\).",
        "misconceptionId": "G7-OPSWAP:w8-B"
      },
      {
        "text": "\\(6\\) cm",
        "correct": false,
        "feedback": "Chose \\(6\\) cm. Divided by \\(3\\) \\((18 ÷ 3 = 6)\\) instead of by \\(2\\); half of \\(18\\) is \\(18 ÷ 2 = 9\\).",
        "misconceptionId": "G7-BISECT:w8-C"
      },
      {
        "text": "\\(20\\) cm",
        "correct": false,
        "feedback": "Chose \\(20\\) cm. Added \\(2\\) \\((18 + 2 = 20)\\) instead of dividing by \\(2\\); half of \\(18\\) is \\(18 ÷ 2 = 9\\).",
        "misconceptionId": "G7-OPSWAP:w8-D"
      }
    ],
    "retryHint": "Split the \\(18\\) cm into two equal parts and find the length of one part.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-OPSWAP:w8-B",
        "description": "Chose \\(36\\) cm",
        "rootCause": "Wrong Operation Substituted — Doubled the length \\((18 × 2 = 36)\\) instead of halving it; half of \\(18\\) is \\(18 ÷ 2 = 9\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G7-BISECT:w8-C",
        "description": "Chose \\(6\\) cm",
        "rootCause": "Bisected Angle Halved or Doubled Wrongly (Angle Bisector) — Divided by \\(3\\) \\((18 ÷ 3 = 6)\\) instead of by \\(2\\); half of \\(18\\) is \\(18 ÷ 2 = 9\\).",
        "remediation": "A bisector splits an angle into two equal halves: half = whole ÷ 2, and whole = half × 2. Check which one the question gives and which it asks for."
      },
      {
        "misconceptionId": "G7-OPSWAP:w8-D",
        "description": "Chose \\(20\\) cm",
        "rootCause": "Wrong Operation Substituted — Added \\(2\\) \\((18 + 2 = 20)\\) instead of dividing by \\(2\\); half of \\(18\\) is \\(18 ÷ 2 = 9\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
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
    "question": "Find the supplement of \\(110^{\\circ}\\).",
    "options": [
      {
        "text": "\\(80^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(80^{\\circ}\\). Took away only the hundred of \\(110\\) \\((180 − 100 = 80)\\) and left the \\(10\\) behind; the whole \\(110\\) must go, \\(80 − 10 = 70\\).",
        "misconceptionId": "G7-INCOMPLETE:d1-A"
      },
      {
        "text": "\\(70^{\\circ}\\)",
        "correct": true,
        "feedback": "Correct. Supplementary angles add to \\(180^{\\circ}\\), so the supplement of \\(110^{\\circ}\\) is \\(180 − 110 = 70^{\\circ}\\)."
      },
      {
        "text": "\\(110^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(110^{\\circ}\\). Gave back the angle itself, as if the supplement were equal to it; the two angles must make \\(180^{\\circ}\\), and \\(110 + 110 = 220\\) does not, while \\(110 + 70 = 180\\) does.",
        "misconceptionId": "G7-OPPOSITE:d1-C"
      },
      {
        "text": "\\(20^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(20^{\\circ}\\). Took the amount \\(110^{\\circ}\\) is past a right angle \\((110 − 90 = 20)\\) instead of the amount it falls short of \\(180^{\\circ}\\); the supplement is \\(180 − 110 = 70\\).",
        "misconceptionId": "G7-RIGHTASSUME:d1-D"
      }
    ],
    "backward": "No Stage 7 source covers the supplement of an angle; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-INCOMPLETE:d1-A",
        "description": "Chose \\(80^{\\circ}\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Took away only the hundred of \\(110\\) \\((180 − 100 = 80)\\) and left the \\(10\\) behind; the whole \\(110\\) must go, \\(80 − 10 = 70\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G7-OPPOSITE:d1-C",
        "description": "Chose \\(110^{\\circ}\\)",
        "rootCause": "Opposite and Neighbouring Angles Confused (Crossing Lines) — Gave back the angle itself, as if the supplement were equal to it; the two angles must make \\(180^{\\circ}\\), and \\(110 + 110 = 220\\) does not, while \\(110 + 70 = 180\\) does.",
        "remediation": "Where two lines cross, opposite angles are equal and neighbouring angles (sharing an arm on a straight line) add to 180°."
      },
      {
        "misconceptionId": "G7-RIGHTASSUME:d1-D",
        "description": "Chose \\(20^{\\circ}\\)",
        "rootCause": "Right Angle Taken Where None Is Given (Angle Total) — Took the amount \\(110^{\\circ}\\) is past a right angle \\((110 − 90 = 20)\\) instead of the amount it falls short of \\(180^{\\circ}\\); the supplement is \\(180 − 110 = 70\\).",
        "remediation": "Use a right angle only when the figure marks it or the words say perpendicular. A straight line is 180°, two right angles, not one."
      }
    ]
  },
  {
    "itemId": "d2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Sides, altitudes and medians",
    "question": "Can \\(3\\) cm, \\(4\\) cm and \\(8\\) cm form a triangle?",
    "options": [
      {
        "text": "Yes: \\(3 + 4 + 8\\) is greater than \\(8\\)",
        "correct": false,
        "feedback": "Chose Yes: \\(3 + 4 + 8\\) is greater than \\(8\\). Added all three sides \\((3 + 4 + 8 = 15)\\) and compared the total with \\(8\\), which is always larger; the test uses only the two shorter sides, \\(3 + 4 = 7\\), and \\(7\\) is not greater than \\(8\\).",
        "misconceptionId": "G7-TRIINEQ:d2-A"
      },
      {
        "text": "Yes: \\(8 − 3\\) is greater than \\(4\\)",
        "correct": false,
        "feedback": "Chose Yes: \\(8 − 3\\) is greater than \\(4\\). Subtracted the shortest side from the longest \\((8 − 3 = 5)\\) and compared \\(5\\) with \\(4\\); the test adds the two shorter sides, \\(3 + 4 = 7\\), which is not greater than \\(8\\).",
        "misconceptionId": "G7-TRIINEQ:d2-B"
      },
      {
        "text": "No: \\(3\\), \\(4\\) and \\(8\\) are not all equal",
        "correct": false,
        "feedback": "Chose No: \\(3\\), \\(4\\) and \\(8\\) are not all equal. Demanded that all three sides be equal before they could form a triangle; sides may differ, and the real test is \\(3 + 4 = 7\\) against \\(8\\), which fails.",
        "misconceptionId": "G7-ANGLESUM:d2-C"
      },
      {
        "text": "No: \\(3 + 4\\) is not greater than \\(8\\)",
        "correct": true,
        "feedback": "Correct. The two shorter sides add to \\(3 + 4 = 7\\), and \\(7\\) is not greater than the longest side \\(8\\), so the sides cannot meet."
      }
    ],
    "backward": "Extended here beyond Stage 8: whether three lengths can form a triangle.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-TRIINEQ:d2-A",
        "description": "Chose Yes: \\(3 + 4 + 8\\) is greater than \\(8\\)",
        "rootCause": "Triangle Side Rule Misapplied (Two Shorter Sides Must Total More) — Added all three sides \\((3 + 4 + 8 = 15)\\) and compared the total with \\(8\\), which is always larger; the test uses only the two shorter sides, \\(3 + 4 = 7\\), and \\(7\\) is not greater than \\(8\\).",
        "remediation": "Three lengths make a triangle only if the two shorter ones add to more than the longest. The third side lies between the difference and the sum of the other two."
      },
      {
        "misconceptionId": "G7-TRIINEQ:d2-B",
        "description": "Chose Yes: \\(8 − 3\\) is greater than \\(4\\)",
        "rootCause": "Triangle Side Rule Misapplied (Two Shorter Sides Must Total More) — Subtracted the shortest side from the longest \\((8 − 3 = 5)\\) and compared \\(5\\) with \\(4\\); the test adds the two shorter sides, \\(3 + 4 = 7\\), which is not greater than \\(8\\).",
        "remediation": "Three lengths make a triangle only if the two shorter ones add to more than the longest. The third side lies between the difference and the sum of the other two."
      },
      {
        "misconceptionId": "G7-ANGLESUM:d2-C",
        "description": "Chose No: \\(3\\), \\(4\\) and \\(8\\) are not all equal",
        "rootCause": "Angle Total Used Wrongly (Line, Point, Triangle, Quadrilateral) — Demanded that all three sides be equal before they could form a triangle; sides may differ, and the real test is \\(3 + 4 = 7\\) against \\(8\\), which fails.",
        "remediation": "Angles on a straight line add to 180°, round a point to 360°, in a triangle to 180° and in a quadrilateral to 360°. Take every given angle off the right total."
      }
    ]
  },
  {
    "itemId": "d3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Parallel lines and a transversal",
    "question": "AB ∥ CD. Name the pair of marked angles.<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 310.185 251.382\" width=\"310.185\" height=\"251.382\" role=\"img\" aria-label=\"Two parallel lines, each marked with a single arrow, are cut by a straight line at P on the upper parallel and Q on the lower; marked: 108° lower left at P; x upper right at Q. The figure is not drawn to scale.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>Two parallel lines, each marked with a single arrow, are cut by a straight line at P on the upper parallel and Q on the lower; marked: 108° lower left at P; x upper right at Q. The figure is not drawn to scale.</title>\n<line class=\"ray\" x1=\"78.585\" y1=\"97.091\" x2=\"250.185\" y2=\"97.091\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"60\" y1=\"154.291\" x2=\"231.6\" y2=\"154.291\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"133.748\" y1=\"191.382\" x2=\"176.437\" y2=\"60\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<path class=\"par-mark\" d=\"M 157.771 92.958 L 164.385 97.091 L 157.771 101.225\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/>\n<path class=\"par-mark\" d=\"M 139.185 150.158 L 145.8 154.291 L 139.185 158.425\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/>\n<path class=\"angle-arc\" d=\"M 155.949 123.055 A 27.3 27.3 0 0 0 191.685 97.091\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2\"/>\n<text class=\"angle-label\" x=\"193.07\" y=\"136.572\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">108°</text>\n<path class=\"angle-arc\" d=\"M 154.236 128.327 A 27.3 27.3 0 0 0 118.5 154.291\" fill=\"none\" stroke=\"#051230\" stroke-width=\"2.4\" stroke-dasharray=\"7 4\"/>\n<text class=\"angle-label\" x=\"121.054\" y=\"120.232\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">x</text>\n</svg></div>",
    "options": [
      {
        "text": "Corresponding angles, \\(108^{\\circ}\\) and \\(x\\)",
        "correct": false,
        "feedback": "Chose Corresponding angles, \\(108^{\\circ}\\) and \\(x\\). Named the pair corresponding because the two angles look equal in size; corresponding angles sit in the same position at the two crossings, and these two lie between the lines on opposite sides of the transversal, so they are alternate.",
        "misconceptionId": "G7-PARALLELPAIR:d3-A"
      },
      {
        "text": "Co-interior angles, \\(108^{\\circ}\\) and \\(x\\)",
        "correct": false,
        "feedback": "Chose Co-interior angles, \\(108^{\\circ}\\) and \\(x\\). Named the pair co-interior because both angles lie between the lines; co-interior angles are on the same side of the transversal, and these two are on opposite sides, so they are alternate.",
        "misconceptionId": "G7-PARALLELPAIR:d3-B"
      },
      {
        "text": "Alternate angles, \\(108^{\\circ}\\) and \\(x\\)",
        "correct": true,
        "feedback": "Correct. Both angles lie between the lines on opposite sides of the transversal, so they are alternate angles."
      },
      {
        "text": "Vertically opposite angles, \\(108^{\\circ}\\) and \\(x\\)",
        "correct": false,
        "feedback": "Chose Vertically opposite angles, \\(108^{\\circ}\\) and \\(x\\). Named the pair vertically opposite because they sit in opposite corners of the figure; vertically opposite angles meet at one crossing, and these two are at different crossings, so they are alternate.",
        "misconceptionId": "G7-PARALLELPAIR:d3-D"
      }
    ],
    "backward": "Angles on parallel lines, transversals and intersecting lines, from Stage 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-PARALLELPAIR:d3-A",
        "description": "Chose Corresponding angles, \\(108^{\\circ}\\) and \\(x\\)",
        "rootCause": "Angle Pair Misnamed on Parallel Lines (Equal or Adding to 180) — Named the pair corresponding because the two angles look equal in size; corresponding angles sit in the same position at the two crossings, and these two lie between the lines on opposite sides of the transversal, so they are alternate.",
        "remediation": "On parallel lines, alternate and corresponding angles are equal; co-interior angles add to 180°."
      },
      {
        "misconceptionId": "G7-PARALLELPAIR:d3-B",
        "description": "Chose Co-interior angles, \\(108^{\\circ}\\) and \\(x\\)",
        "rootCause": "Angle Pair Misnamed on Parallel Lines (Equal or Adding to 180) — Named the pair co-interior because both angles lie between the lines; co-interior angles are on the same side of the transversal, and these two are on opposite sides, so they are alternate.",
        "remediation": "On parallel lines, alternate and corresponding angles are equal; co-interior angles add to 180°."
      },
      {
        "misconceptionId": "G7-PARALLELPAIR:d3-D",
        "description": "Chose Vertically opposite angles, \\(108^{\\circ}\\) and \\(x\\)",
        "rootCause": "Angle Pair Misnamed on Parallel Lines (Equal or Adding to 180) — Named the pair vertically opposite because they sit in opposite corners of the figure; vertically opposite angles meet at one crossing, and these two are at different crossings, so they are alternate.",
        "remediation": "On parallel lines, alternate and corresponding angles are equal; co-interior angles add to 180°."
      }
    ]
  },
  {
    "itemId": "d4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Congruent triangles",
    "question": "triangle ABC ≅ triangle QRP. Which statement is true?",
    "options": [
      {
        "text": "AB equals QR",
        "correct": true,
        "feedback": "Correct. The statement pairs A with Q and B with R in order, so AB equals QR."
      },
      {
        "text": "AB equals PQ",
        "correct": false,
        "feedback": "Chose AB equals PQ. Matched the letters in alphabetical order, so A pairs with P and B with Q; the statement lists QRP, so A pairs with Q and B with R.",
        "misconceptionId": "G7-ANGLENAME:d4-B"
      },
      {
        "text": "BC equals QR",
        "correct": false,
        "feedback": "Chose BC equals QR. Paired QR with BC, losing the order of the letters; A pairs with Q and B with R, so QR matches AB, not BC.",
        "misconceptionId": "G7-ANGLENAME:d4-C"
      },
      {
        "text": "AB equals RP",
        "correct": false,
        "feedback": "Chose AB equals RP. Skipped the first letter Q and took the next two letters R and P; but A pairs with Q and B with R, so AB equals QR.",
        "misconceptionId": "G7-ANGLENAME:d4-D"
      }
    ],
    "backward": "Congruent shapes have equal corresponding sides and angles, from Stage 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-ANGLENAME:d4-B",
        "description": "Chose AB equals PQ",
        "rootCause": "Angle Named With the Wrong Vertex (Middle Letter) — Matched the letters in alphabetical order, so A pairs with P and B with Q; the statement lists QRP, so A pairs with Q and B with R.",
        "remediation": "In ∠ABC the middle letter B is the vertex and BA, BC are the arms. The two arm letters may be swapped, but the vertex always stays in the middle."
      },
      {
        "misconceptionId": "G7-ANGLENAME:d4-C",
        "description": "Chose BC equals QR",
        "rootCause": "Angle Named With the Wrong Vertex (Middle Letter) — Paired QR with BC, losing the order of the letters; A pairs with Q and B with R, so QR matches AB, not BC.",
        "remediation": "In ∠ABC the middle letter B is the vertex and BA, BC are the arms. The two arm letters may be swapped, but the vertex always stays in the middle."
      },
      {
        "misconceptionId": "G7-ANGLENAME:d4-D",
        "description": "Chose AB equals RP",
        "rootCause": "Angle Named With the Wrong Vertex (Middle Letter) — Skipped the first letter Q and took the next two letters R and P; but A pairs with Q and B with R, so AB equals QR.",
        "remediation": "In ∠ABC the middle letter B is the vertex and BA, BC are the arms. The two arm letters may be swapped, but the vertex always stays in the middle."
      }
    ]
  },
  {
    "itemId": "d5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Angles in a triangle",
    "question": "Find the angle marked \\(x\\).<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 494.729 582.888\" width=\"494.729\" height=\"582.888\" role=\"img\" aria-label=\"A triangle ABC; angles marked: 51° at A; 15° at C; x at B. The figure is not drawn to scale.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A triangle ABC; angles marked: 51° at A; 15° at C; x at B. The figure is not drawn to scale.</title>\n<polygon class=\"tri\" data-names=\"ABC\" points=\"75.598,504.43 231.598,504.43 422.119,76.512\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<path class=\"angle-arc\" d=\"M 102.898 504.43 A 27.3 27.3 0 0 0 92.778 483.214\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2\"/>\n<text class=\"angle-label\" x=\"119.203\" y=\"483.632\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">51°</text>\n<path class=\"angle-arc\" d=\"M 404.939 97.728 A 27.3 27.3 0 0 0 411.015 101.451\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2\"/>\n<text class=\"angle-label\" x=\"398.226\" y=\"115.503\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">15°</text>\n<path class=\"angle-arc\" d=\"M 242.702 479.49 A 27.3 27.3 0 0 0 204.298 504.43\" fill=\"none\" stroke=\"#051230\" stroke-width=\"2.4\" stroke-dasharray=\"7 4\"/>\n<text class=\"angle-label\" x=\"208.714\" y=\"469.192\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">x</text>\n<text class=\"vertex\" x=\"65.7\" y=\"512.858\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\">A</text>\n<text class=\"vertex\" x=\"230.552\" y=\"517.388\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\">B</text>\n<text class=\"vertex\" x=\"429.029\" y=\"65.5\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\">C</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(129^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(129^{\\circ}\\). Subtracted only the \\(51^{\\circ}\\) angle from \\(180^{\\circ}\\) \\((180 − 51 = 129)\\) and never took off the \\(15^{\\circ}\\) angle; both come off: \\(180 − 66 = 114\\).",
        "misconceptionId": "G7-THIRDANGLE:d5-A"
      },
      {
        "text": "\\(66^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(66^{\\circ}\\). Added the two given angles \\((51 + 15 = 66)\\) and stopped; the third angle is what is left of \\(180^{\\circ}\\) after that: \\(180 − 66 = 114\\).",
        "misconceptionId": "G7-THIRDANGLE:d5-B"
      },
      {
        "text": "\\(165^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(165^{\\circ}\\). Subtracted only the \\(15^{\\circ}\\) angle from \\(180^{\\circ}\\) \\((180 − 15 = 165)\\) and never took off the \\(51^{\\circ}\\) angle; both come off: \\(180 − 66 = 114\\).",
        "misconceptionId": "G7-THIRDANGLE:d5-C"
      },
      {
        "text": "\\(114^{\\circ}\\)",
        "correct": true,
        "feedback": "Correct. The angles of a triangle add to \\(180^{\\circ}\\), so \\(51 + 15 = 66\\) and \\(180 − 66 = 114\\)."
      }
    ],
    "backward": "No Stage 7 source covers the angle sum of a triangle; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-THIRDANGLE:d5-A",
        "description": "Chose \\(129^{\\circ}\\)",
        "rootCause": "Third Angle Not Taken From the Total (Angle Sum) — Subtracted only the \\(51^{\\circ}\\) angle from \\(180^{\\circ}\\) \\((180 − 51 = 129)\\) and never took off the \\(15^{\\circ}\\) angle; both come off: \\(180 − 66 = 114\\).",
        "remediation": "The angles of a triangle add to 180°: add the known angles, then take the total away from 180°."
      },
      {
        "misconceptionId": "G7-THIRDANGLE:d5-B",
        "description": "Chose \\(66^{\\circ}\\)",
        "rootCause": "Third Angle Not Taken From the Total (Angle Sum) — Added the two given angles \\((51 + 15 = 66)\\) and stopped; the third angle is what is left of \\(180^{\\circ}\\) after that: \\(180 − 66 = 114\\).",
        "remediation": "The angles of a triangle add to 180°: add the known angles, then take the total away from 180°."
      },
      {
        "misconceptionId": "G7-THIRDANGLE:d5-C",
        "description": "Chose \\(165^{\\circ}\\)",
        "rootCause": "Third Angle Not Taken From the Total (Angle Sum) — Subtracted only the \\(15^{\\circ}\\) angle from \\(180^{\\circ}\\) \\((180 − 15 = 165)\\) and never took off the \\(51^{\\circ}\\) angle; both come off: \\(180 − 66 = 114\\).",
        "remediation": "The angles of a triangle add to 180°: add the known angles, then take the total away from 180°."
      }
    ]
  },
  {
    "itemId": "d6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Constructions",
    "question": "\\(6\\) cm arcs from point A and point B cross. What is shown?",
    "options": [
      {
        "text": "The crossing point is \\(3\\) cm from point A and \\(3\\) cm from point B",
        "correct": false,
        "feedback": "Chose The crossing point is \\(3\\) cm from point A and \\(3\\) cm from point B. Halved the width, \\(6 ÷ 2 = 3\\), as if the two arcs shared one distance; each arc is a full \\(6\\) cm from its own centre.",
        "misconceptionId": "G7-CONSTRUCT:d6-A"
      },
      {
        "text": "The crossing point is \\(6\\) cm from point A and \\(6\\) cm from point B",
        "correct": true,
        "feedback": "Correct. Each arc is \\(6\\) cm from its own centre, so a point on both arcs is \\(6\\) cm from point A and \\(6\\) cm from point B."
      },
      {
        "text": "The crossing point is the midpoint of AB",
        "correct": false,
        "feedback": "Chose The crossing point is the midpoint of AB. Took the crossing point for the middle of AB; the arcs cross above and below AB, and they show only equal distances, not the midpoint.",
        "misconceptionId": "G7-CONSTRUCT:d6-C"
      },
      {
        "text": "The crossing point is \\(12\\) cm from point A and \\(12\\) cm from point B",
        "correct": false,
        "feedback": "Chose The crossing point is \\(12\\) cm from point A and \\(12\\) cm from point B. Added the two widths, \\(6 + 6 = 12\\), and gave the total to each centre; each arc alone gives \\(6\\) cm.",
        "misconceptionId": "G7-CONSTRUCT:d6-D"
      }
    ],
    "backward": "No Stage 7 source covers what equal arcs from two points show; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-CONSTRUCT:d6-A",
        "description": "Chose The crossing point is \\(3\\) cm from point A and \\(3\\) cm from point B",
        "rootCause": "Construction Step Misused (Compass Arcs on an Angle) — Halved the width, \\(6 ÷ 2 = 3\\), as if the two arcs shared one distance; each arc is a full \\(6\\) cm from its own centre.",
        "remediation": "The compass point stays on the centre and the setting is the distance to the pencil. Equal arcs from both ends of a segment give 60°; wider equal arcs from two marks give a perpendicular or a bisector."
      },
      {
        "misconceptionId": "G7-CONSTRUCT:d6-C",
        "description": "Chose The crossing point is the midpoint of AB",
        "rootCause": "Construction Step Misused (Compass Arcs on an Angle) — Took the crossing point for the middle of AB; the arcs cross above and below AB, and they show only equal distances, not the midpoint.",
        "remediation": "The compass point stays on the centre and the setting is the distance to the pencil. Equal arcs from both ends of a segment give 60°; wider equal arcs from two marks give a perpendicular or a bisector."
      },
      {
        "misconceptionId": "G7-CONSTRUCT:d6-D",
        "description": "Chose The crossing point is \\(12\\) cm from point A and \\(12\\) cm from point B",
        "rootCause": "Construction Step Misused (Compass Arcs on an Angle) — Added the two widths, \\(6 + 6 = 12\\), and gave the total to each centre; each arc alone gives \\(6\\) cm.",
        "remediation": "The compass point stays on the centre and the setting is the distance to the pencil. Equal arcs from both ends of a segment give 60°; wider equal arcs from two marks give a perpendicular or a bisector."
      }
    ]
  },
  {
    "itemId": "d7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Angle pairs and angles on a line",
    "question": "Find the angle marked \\(x\\).<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 281.2 223.617\" width=\"281.2\" height=\"223.617\" role=\"img\" aria-label=\"Two straight lines cross at one point, the second sloping up to the right; marked: 40° to the right of the crossing; x to the left of the crossing. The figure is not drawn to scale.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>Two straight lines cross at one point, the second sloping up to the right; marked: 40° to the right of the crossing; x to the left of the crossing. The figure is not drawn to scale.</title>\n<line class=\"ray\" x1=\"60\" y1=\"111.809\" x2=\"221.2\" y2=\"111.809\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"78.857\" y1=\"163.617\" x2=\"202.343\" y2=\"60\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<path class=\"angle-arc\" d=\"M 167.9 111.809 A 27.3 27.3 0 0 0 161.513 94.261\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2\"/>\n<text class=\"angle-label\" x=\"185.99\" y=\"95.288\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">40°</text>\n<path class=\"angle-arc\" d=\"M 113.3 111.809 A 27.3 27.3 0 0 0 119.687 129.357\" fill=\"none\" stroke=\"#051230\" stroke-width=\"2.4\" stroke-dasharray=\"7 4\"/>\n<text class=\"angle-label\" x=\"101.509\" y=\"126.037\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">x</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(40^{\\circ}\\)",
        "correct": true,
        "feedback": "Correct. Angles opposite each other at a crossing are equal, so \\(x = 40^{\\circ}\\)."
      },
      {
        "text": "\\(140^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(140^{\\circ}\\). Subtracted the angle from \\(180\\) \\((180 − 40 = 140)\\), which gives the angle next to it on the line; \\(x\\) lies across the crossing, so it equals the opposite angle, \\(40^{\\circ}\\).",
        "misconceptionId": "G7-OPPOSITE:d7-B"
      },
      {
        "text": "\\(80^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(80^{\\circ}\\). Added the two angles \\((40 + 40 = 80)\\) as if opposite angles had to make a total; they are equal, not added, so \\(x = 40^{\\circ}\\).",
        "misconceptionId": "G7-OPPOSITE:d7-C"
      },
      {
        "text": "\\(50^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(50^{\\circ}\\). Subtracted from \\(90\\) \\((90 − 40 = 50)\\), as for a complement, though nothing in the figure is a right angle; opposite angles are equal, so \\(x = 40^{\\circ}\\).",
        "misconceptionId": "G7-RIGHTASSUME:d7-D"
      }
    ],
    "backward": "Angles on parallel lines, transversals and intersecting lines, from Stage 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-OPPOSITE:d7-B",
        "description": "Chose \\(140^{\\circ}\\)",
        "rootCause": "Opposite and Neighbouring Angles Confused (Crossing Lines) — Subtracted the angle from \\(180\\) \\((180 − 40 = 140)\\), which gives the angle next to it on the line; \\(x\\) lies across the crossing, so it equals the opposite angle, \\(40^{\\circ}\\).",
        "remediation": "Where two lines cross, opposite angles are equal and neighbouring angles (sharing an arm on a straight line) add to 180°."
      },
      {
        "misconceptionId": "G7-OPPOSITE:d7-C",
        "description": "Chose \\(80^{\\circ}\\)",
        "rootCause": "Opposite and Neighbouring Angles Confused (Crossing Lines) — Added the two angles \\((40 + 40 = 80)\\) as if opposite angles had to make a total; they are equal, not added, so \\(x = 40^{\\circ}\\).",
        "remediation": "Where two lines cross, opposite angles are equal and neighbouring angles (sharing an arm on a straight line) add to 180°."
      },
      {
        "misconceptionId": "G7-RIGHTASSUME:d7-D",
        "description": "Chose \\(50^{\\circ}\\)",
        "rootCause": "Right Angle Taken Where None Is Given (Angle Total) — Subtracted from \\(90\\) \\((90 − 40 = 50)\\), as for a complement, though nothing in the figure is a right angle; opposite angles are equal, so \\(x = 40^{\\circ}\\).",
        "remediation": "Use a right angle only when the figure marks it or the words say perpendicular. A straight line is 180°, two right angles, not one."
      }
    ]
  },
  {
    "itemId": "d8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Sides, altitudes and medians",
    "question": "Can \\(5\\) cm, \\(6\\) cm and \\(9\\) cm form a triangle?",
    "options": [
      {
        "text": "No: \\(5 + 6\\) is not less than \\(9\\)",
        "correct": false,
        "feedback": "Chose No: \\(5 + 6\\) is not less than \\(9\\). Reversed the test, expecting the two shorter sides to total LESS than the longest; \\(5 + 6 = 11\\) is greater than \\(9\\), which is exactly what a triangle needs.",
        "misconceptionId": "G7-ANGLENAME:d8-A"
      },
      {
        "text": "Yes: \\(5 + 9\\) is greater than \\(6\\)",
        "correct": false,
        "feedback": "Chose Yes: \\(5 + 9\\) is greater than \\(6\\). Added the two longer sides \\((5 + 9 = 14)\\) and compared with the shortest side, which passes for almost any three lengths; the test is \\(5 + 6 = 11\\) against \\(9\\).",
        "misconceptionId": "G7-COMPARE:d8-B"
      },
      {
        "text": "Yes: \\(5 + 6\\) is greater than \\(9\\)",
        "correct": true,
        "feedback": "Correct. The two shorter sides add to \\(5 + 6 = 11\\), and \\(11\\) is greater than the longest side \\(9\\), so a triangle can be formed."
      },
      {
        "text": "No: \\(5 + 6\\) is not equal to \\(9\\)",
        "correct": false,
        "feedback": "Chose No: \\(5 + 6\\) is not equal to \\(9\\). Looked for the two shorter sides to total exactly the longest side (\\(5 + 6 = 11\\), not \\(9\\)); they need to total MORE than \\(9\\), and \\(11\\) is more.",
        "misconceptionId": "G7-TRIINEQ:d8-D"
      }
    ],
    "backward": "Extended here beyond Stage 8: whether three lengths can form a triangle.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-ANGLENAME:d8-A",
        "description": "Chose No: \\(5 + 6\\) is not less than \\(9\\)",
        "rootCause": "Angle Named With the Wrong Vertex (Middle Letter) — Reversed the test, expecting the two shorter sides to total LESS than the longest; \\(5 + 6 = 11\\) is greater than \\(9\\), which is exactly what a triangle needs.",
        "remediation": "In ∠ABC the middle letter B is the vertex and BA, BC are the arms. The two arm letters may be swapped, but the vertex always stays in the middle."
      },
      {
        "misconceptionId": "G7-COMPARE:d8-B",
        "description": "Chose Yes: \\(5 + 9\\) is greater than \\(6\\)",
        "rootCause": "Values Not Actually Compared — Added the two longer sides \\((5 + 9 = 14)\\) and compared with the shortest side, which passes for almost any three lengths; the test is \\(5 + 6 = 11\\) against \\(9\\).",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
      },
      {
        "misconceptionId": "G7-TRIINEQ:d8-D",
        "description": "Chose No: \\(5 + 6\\) is not equal to \\(9\\)",
        "rootCause": "Triangle Side Rule Misapplied (Two Shorter Sides Must Total More) — Looked for the two shorter sides to total exactly the longest side (\\(5 + 6 = 11\\), not \\(9\\)); they need to total MORE than \\(9\\), and \\(11\\) is more.",
        "remediation": "Three lengths make a triangle only if the two shorter ones add to more than the longest. The third side lies between the difference and the sum of the other two."
      }
    ]
  },
  {
    "itemId": "d9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Parallel lines and a transversal",
    "question": "AB ∥ CD. Alternate angles: one is \\(80^{\\circ}\\). Find the other.",
    "options": [
      {
        "text": "\\(100^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(100^{\\circ}\\). Took alternate angles as adding to \\(180^{\\circ}\\), so found \\(180 − 80 = 100^{\\circ}\\). Alternate angles on parallel lines are equal, so the other angle is \\(80^{\\circ}\\).",
        "misconceptionId": "G7-PARALLELPAIR:d9-A"
      },
      {
        "text": "\\(10^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(10^{\\circ}\\). Subtracted from a right angle, \\(90 − 80 = 10^{\\circ}\\), mixing up complement and equal angles. Alternate angles are equal, not complementary, so the other angle is \\(80^{\\circ}\\).",
        "misconceptionId": "G7-RIGHTASSUME:d9-B"
      },
      {
        "text": "\\(80^{\\circ}\\)",
        "correct": true,
        "feedback": "Correct. Alternate angles on parallel lines are equal, so the other angle is \\(80^{\\circ}\\)."
      },
      {
        "text": "\\(160^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(160^{\\circ}\\). Added the two alternate angles, \\(80 + 80 = 160^{\\circ}\\), as if they had to make a total. Alternate angles are equal, so the other angle is \\(80^{\\circ}\\).",
        "misconceptionId": "G7-PARALLELPAIR:d9-D"
      }
    ],
    "backward": "Angles on parallel lines, transversals and intersecting lines, from Stage 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-PARALLELPAIR:d9-A",
        "description": "Chose \\(100^{\\circ}\\)",
        "rootCause": "Angle Pair Misnamed on Parallel Lines (Equal or Adding to 180) — Took alternate angles as adding to \\(180^{\\circ}\\), so found \\(180 − 80 = 100^{\\circ}\\).",
        "remediation": "Alternate angles on parallel lines are equal, so the other angle is \\(80^{\\circ}\\)."
      },
      {
        "misconceptionId": "G7-RIGHTASSUME:d9-B",
        "description": "Chose \\(10^{\\circ}\\)",
        "rootCause": "Right Angle Taken Where None Is Given (Angle Total) — Subtracted from a right angle, \\(90 − 80 = 10^{\\circ}\\), mixing up complement and equal angles.",
        "remediation": "Alternate angles are equal, not complementary, so the other angle is \\(80^{\\circ}\\)."
      },
      {
        "misconceptionId": "G7-PARALLELPAIR:d9-D",
        "description": "Chose \\(160^{\\circ}\\)",
        "rootCause": "Angle Pair Misnamed on Parallel Lines (Equal or Adding to 180) — Added the two alternate angles, \\(80 + 80 = 160^{\\circ}\\), as if they had to make a total.",
        "remediation": "Alternate angles are equal, so the other angle is \\(80^{\\circ}\\)."
      }
    ]
  },
  {
    "itemId": "d10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Congruent triangles",
    "question": "Given triangle DEF ≅ triangle NKL, which angle equality holds?",
    "options": [
      {
        "text": "∠DEF equals ∠KLN",
        "correct": false,
        "feedback": "Chose ∠DEF equals ∠KLN. Paired the letters in alphabetical order K, L, N, so E pairs with L; the statement lists NKL, so E pairs with K and the angle is ∠NKL.",
        "misconceptionId": "G7-ANGLENAME:d10-A"
      },
      {
        "text": "∠DEF equals ∠KNL",
        "correct": false,
        "feedback": "Chose ∠DEF equals ∠KNL. Paired ∠DEF with the angle at N, the first letter of NKL, but the vertex E is second in DEF, so it pairs with K, the second letter.",
        "misconceptionId": "G7-ANGLENAME:d10-B"
      },
      {
        "text": "∠EDF equals ∠NKL",
        "correct": false,
        "feedback": "Chose ∠EDF equals ∠NKL. Matched ∠NKL with the angle at D, forgetting that K is second in NKL and so pairs with E, the second letter of DEF.",
        "misconceptionId": "G7-INCOMPLETE:d10-C"
      },
      {
        "text": "∠DEF equals ∠NKL",
        "correct": true,
        "feedback": "Correct. The vertex E is second in DEF and K is second in NKL, so the angle at E equals the angle at K, ∠NKL."
      }
    ],
    "backward": "Congruent shapes have equal corresponding sides and angles, from Stage 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-ANGLENAME:d10-A",
        "description": "Chose ∠DEF equals ∠KLN",
        "rootCause": "Angle Named With the Wrong Vertex (Middle Letter) — Paired the letters in alphabetical order K, L, N, so E pairs with L; the statement lists NKL, so E pairs with K and the angle is ∠NKL.",
        "remediation": "In ∠ABC the middle letter B is the vertex and BA, BC are the arms. The two arm letters may be swapped, but the vertex always stays in the middle."
      },
      {
        "misconceptionId": "G7-ANGLENAME:d10-B",
        "description": "Chose ∠DEF equals ∠KNL",
        "rootCause": "Angle Named With the Wrong Vertex (Middle Letter) — Paired ∠DEF with the angle at N, the first letter of NKL, but the vertex E is second in DEF, so it pairs with K, the second letter.",
        "remediation": "In ∠ABC the middle letter B is the vertex and BA, BC are the arms. The two arm letters may be swapped, but the vertex always stays in the middle."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:d10-C",
        "description": "Chose ∠EDF equals ∠NKL",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Matched ∠NKL with the angle at D, forgetting that K is second in NKL and so pairs with E, the second letter of DEF.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "d11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Angles in a triangle",
    "question": "In triangle ABC, ∠ABC is \\(21^{\\circ}\\) and ∠BCA is \\(36^{\\circ}\\). Find ∠BAC.",
    "options": [
      {
        "text": "\\(57^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(57^{\\circ}\\). Added the two given angles \\((21 + 36 = 57)\\) and stopped; ∠BAC is what is left of \\(180^{\\circ}\\): \\(180 − 57 = 123\\).",
        "misconceptionId": "G7-THIRDANGLE:d11-A"
      },
      {
        "text": "\\(123^{\\circ}\\)",
        "correct": true,
        "feedback": "Correct. The three angles add to \\(180^{\\circ}\\): \\(21 + 36 = 57\\) and \\(180 − 57 = 123\\)."
      },
      {
        "text": "\\(33^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(33^{\\circ}\\). Used a total of \\(90^{\\circ}\\) instead of \\(180^{\\circ}\\) \\((90 − 57 = 33)\\); the angles of a triangle add to \\(180^{\\circ}\\), so \\(180 − 57 = 123\\).",
        "misconceptionId": "G7-ANGLESUM:d11-C"
      },
      {
        "text": "\\(144^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(144^{\\circ}\\). Subtracted only ∠BCA from \\(180^{\\circ}\\) \\((180 − 36 = 144)\\) and left ∠ABC on; both come off: \\(180 − 57 = 123\\).",
        "misconceptionId": "G7-THIRDANGLE:d11-D"
      }
    ],
    "backward": "No Stage 7 source covers the angle sum of a triangle; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-THIRDANGLE:d11-A",
        "description": "Chose \\(57^{\\circ}\\)",
        "rootCause": "Third Angle Not Taken From the Total (Angle Sum) — Added the two given angles \\((21 + 36 = 57)\\) and stopped; ∠BAC is what is left of \\(180^{\\circ}\\): \\(180 − 57 = 123\\).",
        "remediation": "The angles of a triangle add to 180°: add the known angles, then take the total away from 180°."
      },
      {
        "misconceptionId": "G7-ANGLESUM:d11-C",
        "description": "Chose \\(33^{\\circ}\\)",
        "rootCause": "Angle Total Used Wrongly (Line, Point, Triangle, Quadrilateral) — Used a total of \\(90^{\\circ}\\) instead of \\(180^{\\circ}\\) \\((90 − 57 = 33)\\); the angles of a triangle add to \\(180^{\\circ}\\), so \\(180 − 57 = 123\\).",
        "remediation": "Angles on a straight line add to 180°, round a point to 360°, in a triangle to 180° and in a quadrilateral to 360°. Take every given angle off the right total."
      },
      {
        "misconceptionId": "G7-THIRDANGLE:d11-D",
        "description": "Chose \\(144^{\\circ}\\)",
        "rootCause": "Third Angle Not Taken From the Total (Angle Sum) — Subtracted only ∠BCA from \\(180^{\\circ}\\) \\((180 − 36 = 144)\\) and left ∠ABC on; both come off: \\(180 − 57 = 123\\).",
        "remediation": "The angles of a triangle add to 180°: add the known angles, then take the total away from 180°."
      }
    ]
  },
  {
    "itemId": "d12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Constructions",
    "question": "Arc about point B cuts both arms of ∠ABC. What is equal?",
    "options": [
      {
        "text": "The two cut points are equally far from point B",
        "correct": true,
        "feedback": "Correct. The arc is a set of points all the same distance from point B, so both cut points are equally far from point B."
      },
      {
        "text": "Both cut points are the same distance from point A",
        "correct": false,
        "feedback": "Chose Both cut points are the same distance from point A. Measured from point A at the end of an arm, not from the centre; an arc about point B gives equal distances from point B only.",
        "misconceptionId": "G7-CONSTRUCT:d12-B"
      },
      {
        "text": "∠ABC is cut into two equal angles",
        "correct": false,
        "feedback": "Chose ∠ABC is cut into two equal angles. Took one arc for the whole bisector; halving ∠ABC needs two more equal arcs from the cut points, and one arc gives only equal distances.",
        "misconceptionId": "G7-CONSTRUCT:d12-C"
      },
      {
        "text": "The two arms of ∠ABC have the same length",
        "correct": false,
        "feedback": "Chose The two arms of ∠ABC have the same length. Read the two lines as the equal pair; an arm is a ray with no fixed length, and the arc only makes the two cut distances from point B equal.",
        "misconceptionId": "G7-CONSTRUCT:d12-D"
      }
    ],
    "backward": "No Stage 7 source covers what an arc about the vertex of an angle shows; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-CONSTRUCT:d12-B",
        "description": "Chose Both cut points are the same distance from point A",
        "rootCause": "Construction Step Misused (Compass Arcs on an Angle) — Measured from point A at the end of an arm, not from the centre; an arc about point B gives equal distances from point B only.",
        "remediation": "The compass point stays on the centre and the setting is the distance to the pencil. Equal arcs from both ends of a segment give 60°; wider equal arcs from two marks give a perpendicular or a bisector."
      },
      {
        "misconceptionId": "G7-CONSTRUCT:d12-C",
        "description": "Chose ∠ABC is cut into two equal angles",
        "rootCause": "Construction Step Misused (Compass Arcs on an Angle) — Took one arc for the whole bisector; halving ∠ABC needs two more equal arcs from the cut points, and one arc gives only equal distances.",
        "remediation": "The compass point stays on the centre and the setting is the distance to the pencil. Equal arcs from both ends of a segment give 60°; wider equal arcs from two marks give a perpendicular or a bisector."
      },
      {
        "misconceptionId": "G7-CONSTRUCT:d12-D",
        "description": "Chose The two arms of ∠ABC have the same length",
        "rootCause": "Construction Step Misused (Compass Arcs on an Angle) — Read the two lines as the equal pair; an arm is a ray with no fixed length, and the arc only makes the two cut distances from point B equal.",
        "remediation": "The compass point stays on the centre and the setting is the distance to the pencil. Equal arcs from both ends of a segment give 60°; wider equal arcs from two marks give a perpendicular or a bisector."
      }
    ]
  },
  {
    "itemId": "d13",
    "order": 13,
    "cluster": "C1",
    "clusterName": "Angle pairs and angles on a line",
    "question": "Find the complement of \\(53^{\\circ}\\).",
    "options": [
      {
        "text": "\\(127^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(127^{\\circ}\\). Subtracted from \\(180\\) \\((180 − 53 = 127)\\), the working for a supplement; a complement completes the angle to \\(90^{\\circ}\\), so \\(90 − 53 = 37\\).",
        "misconceptionId": "G7-COMPSUPP:d13-A"
      },
      {
        "text": "\\(40^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(40^{\\circ}\\). Took away only the \\(50\\) of \\(53\\) \\((90 − 50 = 40)\\) and left the \\(3\\) behind; the \\(3\\) must go too, and \\(40 − 3 = 37\\).",
        "misconceptionId": "G7-INCOMPLETE:d13-B"
      },
      {
        "text": "\\(53^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(53^{\\circ}\\). Gave back the angle itself, as if its complement were equal to it; the two angles must make \\(90^{\\circ}\\), and \\(53 + 53 = 106\\) does not, while \\(53 + 37 = 90\\) does.",
        "misconceptionId": "G7-OPPOSITE:d13-C"
      },
      {
        "text": "\\(37^{\\circ}\\)",
        "correct": true,
        "feedback": "Correct. Complementary angles add to \\(90^{\\circ}\\), so the complement of \\(53^{\\circ}\\) is \\(90 − 53 = 37^{\\circ}\\)."
      }
    ],
    "backward": "No Stage 7 source covers the complement of an angle; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-COMPSUPP:d13-A",
        "description": "Chose \\(127^{\\circ}\\)",
        "rootCause": "Complementary and Supplementary Angles Confused — Subtracted from \\(180\\) \\((180 − 53 = 127)\\), the working for a supplement; a complement completes the angle to \\(90^{\\circ}\\), so \\(90 − 53 = 37\\).",
        "remediation": "Complementary angles add to 90°; supplementary angles (and angles on a straight line) add to 180°."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:d13-B",
        "description": "Chose \\(40^{\\circ}\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Took away only the \\(50\\) of \\(53\\) \\((90 − 50 = 40)\\) and left the \\(3\\) behind; the \\(3\\) must go too, and \\(40 − 3 = 37\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G7-OPPOSITE:d13-C",
        "description": "Chose \\(53^{\\circ}\\)",
        "rootCause": "Opposite and Neighbouring Angles Confused (Crossing Lines) — Gave back the angle itself, as if its complement were equal to it; the two angles must make \\(90^{\\circ}\\), and \\(53 + 53 = 106\\) does not, while \\(53 + 37 = 90\\) does.",
        "remediation": "Where two lines cross, opposite angles are equal and neighbouring angles (sharing an arm on a straight line) add to 180°."
      }
    ]
  },
  {
    "itemId": "d14",
    "order": 14,
    "cluster": "C4",
    "clusterName": "Sides, altitudes and medians",
    "question": "AD is a median and \\(BC = 14\\) cm. Find BD.<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 263.072 294.506\" width=\"263.072\" height=\"294.506\" role=\"img\" aria-label=\"A triangle ABC; sides labelled: AB is 10 cm; a dashed line from A to D on the opposite side, with one tick on each half of that side.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A triangle ABC; sides labelled: AB is 10 cm; a dashed line from A to D on the opposite side, with one tick on each half of that side.</title>\n<polygon class=\"tri\" data-names=\"ABC\" points=\"75.134,209.206 186.562,209.206 101.876,78.193\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<line class=\"cevian\" x1=\"75.134\" y1=\"209.206\" x2=\"144.219\" y2=\"143.7\" stroke=\"#bb7125\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<line class=\"mid-tick\" x1=\"161.897\" y1=\"178.711\" x2=\"168.884\" y2=\"174.195\" stroke=\"#4b3317\" stroke-width=\"2\"/>\n<line class=\"mid-tick\" x1=\"119.554\" y1=\"113.205\" x2=\"126.541\" y2=\"108.688\" stroke=\"#4b3317\" stroke-width=\"2\"/>\n<text class=\"side-label\" x=\"130.848\" y=\"229.006\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">10 cm</text>\n<text class=\"vertex\" x=\"153.653\" y=\"134.755\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\">D</text>\n<text class=\"vertex\" x=\"65.7\" y=\"218.151\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\">A</text>\n<text class=\"vertex\" x=\"197.372\" y=\"216.427\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\">B</text>\n<text class=\"vertex\" x=\"99.069\" y=\"65.5\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\">C</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(14\\) cm",
        "correct": false,
        "feedback": "Chose \\(14\\) cm. Took BD as the whole side \\(BC = 14\\) cm; D is the midpoint, so BD is half of it, \\(14 ÷ 2 = 7\\).",
        "misconceptionId": "G7-BISECT:d14-A"
      },
      {
        "text": "\\(7\\) cm",
        "correct": true,
        "feedback": "Correct. A median meets the side at its midpoint, so \\(BD = 14 ÷ 2 = 7\\) cm."
      },
      {
        "text": "\\(28\\) cm",
        "correct": false,
        "feedback": "Chose \\(28\\) cm. Doubled BC \\((14 × 2 = 28)\\) instead of halving it; a median meets BC at its midpoint, so \\(BD = 14 ÷ 2 = 7\\).",
        "misconceptionId": "G7-OPSWAP:d14-C"
      },
      {
        "text": "\\(4\\) cm",
        "correct": false,
        "feedback": "Chose \\(4\\) cm. Subtracted AB from BC \\((14 − 10 = 4)\\); the length of AB plays no part, and BD is half of BC, \\(14 ÷ 2 = 7\\).",
        "misconceptionId": "G7-BISECT:d14-D"
      }
    ],
    "backward": "Extended here beyond Stage 8: the median to a midpoint.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-BISECT:d14-A",
        "description": "Chose \\(14\\) cm",
        "rootCause": "Bisected Angle Halved or Doubled Wrongly (Angle Bisector) — Took BD as the whole side \\(BC = 14\\) cm; D is the midpoint, so BD is half of it, \\(14 ÷ 2 = 7\\).",
        "remediation": "A bisector splits an angle into two equal halves: half = whole ÷ 2, and whole = half × 2. Check which one the question gives and which it asks for."
      },
      {
        "misconceptionId": "G7-OPSWAP:d14-C",
        "description": "Chose \\(28\\) cm",
        "rootCause": "Wrong Operation Substituted — Doubled BC \\((14 × 2 = 28)\\) instead of halving it; a median meets BC at its midpoint, so \\(BD = 14 ÷ 2 = 7\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G7-BISECT:d14-D",
        "description": "Chose \\(4\\) cm",
        "rootCause": "Bisected Angle Halved or Doubled Wrongly (Angle Bisector) — Subtracted AB from BC \\((14 − 10 = 4)\\); the length of AB plays no part, and BD is half of BC, \\(14 ÷ 2 = 7\\).",
        "remediation": "A bisector splits an angle into two equal halves: half = whole ÷ 2, and whole = half × 2. Check which one the question gives and which it asks for."
      }
    ]
  },
  {
    "itemId": "d15",
    "order": 15,
    "cluster": "C2",
    "clusterName": "Parallel lines and a transversal",
    "question": "AB ∥ CD. Corresponding angles: one is \\(86^{\\circ}\\). Find the other.",
    "options": [
      {
        "text": "\\(86^{\\circ}\\)",
        "correct": true,
        "feedback": "Correct. Corresponding angles on parallel lines are equal, so the other angle is \\(86^{\\circ}\\)."
      },
      {
        "text": "\\(4^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(4^{\\circ}\\). Subtracted from a right angle, \\(90 − 86 = 4^{\\circ}\\), confusing complement with equal angles. Corresponding angles on parallel lines are equal, so the other angle is \\(86^{\\circ}\\).",
        "misconceptionId": "G7-RIGHTASSUME:d15-B"
      },
      {
        "text": "\\(172^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(172^{\\circ}\\). Doubled \\(86^{\\circ}\\) to get \\(172^{\\circ}\\), treating the pair as two parts of one bigger angle. Corresponding angles are two equal angles, so the other is \\(86^{\\circ}\\).",
        "misconceptionId": "G7-BISECT:d15-C"
      },
      {
        "text": "\\(94^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(94^{\\circ}\\). Took corresponding angles as co-interior, so found \\(180 − 86 = 94^{\\circ}\\). Only co-interior angles add to \\(180^{\\circ}\\); corresponding angles are equal, so the other angle is \\(86^{\\circ}\\).",
        "misconceptionId": "G7-PARALLELPAIR:d15-D"
      }
    ],
    "backward": "Angles on parallel lines, transversals and intersecting lines, from Stage 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-RIGHTASSUME:d15-B",
        "description": "Chose \\(4^{\\circ}\\)",
        "rootCause": "Right Angle Taken Where None Is Given (Angle Total) — Subtracted from a right angle, \\(90 − 86 = 4^{\\circ}\\), confusing complement with equal angles.",
        "remediation": "Corresponding angles on parallel lines are equal, so the other angle is \\(86^{\\circ}\\)."
      },
      {
        "misconceptionId": "G7-BISECT:d15-C",
        "description": "Chose \\(172^{\\circ}\\)",
        "rootCause": "Bisected Angle Halved or Doubled Wrongly (Angle Bisector) — Doubled \\(86^{\\circ}\\) to get \\(172^{\\circ}\\), treating the pair as two parts of one bigger angle.",
        "remediation": "Corresponding angles are two equal angles, so the other is \\(86^{\\circ}\\)."
      },
      {
        "misconceptionId": "G7-PARALLELPAIR:d15-D",
        "description": "Chose \\(94^{\\circ}\\)",
        "rootCause": "Angle Pair Misnamed on Parallel Lines (Equal or Adding to 180) — Took corresponding angles as co-interior, so found \\(180 − 86 = 94^{\\circ}\\).",
        "remediation": "Only co-interior angles add to \\(180^{\\circ}\\); corresponding angles are equal, so the other angle is \\(86^{\\circ}\\)."
      }
    ]
  },
  {
    "itemId": "d16",
    "order": 16,
    "cluster": "C5",
    "clusterName": "Congruent triangles",
    "question": "triangle ABC ≅ triangle RPQ. Which pair of sides must be equal in length?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 472.457 289.348\" width=\"472.457\" height=\"289.348\" role=\"img\" aria-label=\"Two triangles side by side, the first on the left: triangle ABC; the second on the right: triangle PQR.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>Two triangles side by side, the first on the left: triangle ABC; the second on the right: triangle PQR.</title>\n<polygon class=\"tri\" data-names=\"ABC\" points=\"76.578,211.226 197.911,211.226 158.292,78.34\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<polygon class=\"tri\" data-names=\"PQR\" points=\"350.042,211.226 397.469,80.922 252.636,138.882\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<text class=\"vertex\" x=\"65.7\" y=\"218.345\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\">A</text>\n<text class=\"vertex\" x=\"207.936\" y=\"219.503\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\">B</text>\n<text class=\"vertex\" x=\"160.326\" y=\"65.5\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\">C</text>\n<text class=\"vertex\" x=\"353.155\" y=\"223.848\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\">P</text>\n<text class=\"vertex\" x=\"406.757\" y=\"71.827\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\">Q</text>\n<text class=\"vertex\" x=\"239.659\" y=\"138.111\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\">R</text>\n</svg></div>",
    "options": [
      {
        "text": "BC and QR",
        "correct": false,
        "feedback": "Chose BC and QR. Matched B and C with Q and R, taking the letters of the second name in alphabetical order, but the statement lists RPQ, so B pairs with P and C with Q.",
        "misconceptionId": "G7-ANGLENAME:d16-A"
      },
      {
        "text": "AB and PQ",
        "correct": false,
        "feedback": "Chose AB and PQ. Paired PQ with AB, the first side listed, but A pairs with R and B with P, so PQ matches BC.",
        "misconceptionId": "G7-PAIRS:d16-B"
      },
      {
        "text": "BC and PQ",
        "correct": true,
        "feedback": "Correct. B pairs with P and C with Q, so BC and PQ are equal."
      },
      {
        "text": "BC and RP",
        "correct": false,
        "feedback": "Chose BC and RP. Matched BC with RP, the first two letters of RPQ, but B pairs with P and C with Q, so BC matches PQ, not RP.",
        "misconceptionId": "G7-ANGLENAME:d16-D"
      }
    ],
    "backward": "Congruent shapes have equal corresponding sides and angles, from Stage 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-ANGLENAME:d16-A",
        "description": "Chose BC and QR",
        "rootCause": "Angle Named With the Wrong Vertex (Middle Letter) — Matched B and C with Q and R, taking the letters of the second name in alphabetical order, but the statement lists RPQ, so B pairs with P and C with Q.",
        "remediation": "In ∠ABC the middle letter B is the vertex and BA, BC are the arms. The two arm letters may be swapped, but the vertex always stays in the middle."
      },
      {
        "misconceptionId": "G7-PAIRS:d16-B",
        "description": "Chose AB and PQ",
        "rootCause": "Adding in a Good Order Not Used (Method Choice) — Paired PQ with AB, the first side listed, but A pairs with R and B with P, so PQ matches BC.",
        "remediation": "Look for numbers that make 10 or 100 together and add those first; pick the method that suits the numbers."
      },
      {
        "misconceptionId": "G7-ANGLENAME:d16-D",
        "description": "Chose BC and RP",
        "rootCause": "Angle Named With the Wrong Vertex (Middle Letter) — Matched BC with RP, the first two letters of RPQ, but B pairs with P and C with Q, so BC matches PQ, not RP.",
        "remediation": "In ∠ABC the middle letter B is the vertex and BA, BC are the arms. The two arm letters may be swapped, but the vertex always stays in the middle."
      }
    ]
  },
  {
    "itemId": "d17",
    "order": 17,
    "cluster": "C3",
    "clusterName": "Angles in a triangle",
    "question": "Find the angle marked \\(x\\).<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 273.4 208.959\" width=\"273.4\" height=\"208.959\" role=\"img\" aria-label=\"A triangle ABC, with A at the left, B at the right and C at the top, and its base extended beyond B; marked: 38° at A; 49° at C; x outside the triangle on the right. The figure is not drawn to scale.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A triangle ABC, with A at the left, B at the right and C at the top, and its base extended beyond B; marked: 38° at A; 49° at C; x outside the triangle on the right. The figure is not drawn to scale.</title>\n<line class=\"ray\" x1=\"60\" y1=\"148.959\" x2=\"169.2\" y2=\"148.959\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"169.2\" y1=\"148.959\" x2=\"173.862\" y2=\"60\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"173.862\" y1=\"60\" x2=\"60\" y2=\"148.959\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"169.2\" y1=\"148.959\" x2=\"213.4\" y2=\"148.959\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<path class=\"angle-arc\" d=\"M 87.3 148.959 A 27.3 27.3 0 0 0 81.513 132.151\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2\"/>\n<text class=\"angle-label\" x=\"105.657\" y=\"133.238\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">38°</text>\n<path class=\"angle-arc\" d=\"M 152.349 76.808 A 27.3 27.3 0 0 0 172.433 87.263\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2\"/>\n<text class=\"angle-label\" x=\"153.021\" y=\"100.035\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">49°</text>\n<path class=\"angle-arc\" d=\"M 196.5 148.959 A 27.3 27.3 0 0 0 170.629 121.696\" fill=\"none\" stroke=\"#051230\" stroke-width=\"2.4\" stroke-dasharray=\"7 4\"/>\n<text class=\"angle-label\" x=\"199.826\" y=\"119.896\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">x</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(93^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(93^{\\circ}\\). Found the third angle inside the triangle \\((180 − 38 − 49 = 93)\\), which is the angle at B inside; the marked angle is outside it, and \\(180 − 93 = 87\\).",
        "misconceptionId": "G7-THIRDANGLE:d17-A"
      },
      {
        "text": "\\(49^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(49^{\\circ}\\). Took the exterior angle as equal to one of the two interior angles opposite it (the \\(49^{\\circ}\\) one); it equals both added together, \\(38 + 49 = 87\\).",
        "misconceptionId": "G7-OPPOSITE:d17-B"
      },
      {
        "text": "\\(131^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(131^{\\circ}\\). Subtracted the \\(49^{\\circ}\\) angle from \\(180^{\\circ}\\) \\((180 − 49 = 131)\\) as if it made a straight-line pair with the marked angle; the pair of the marked angle is the \\(93^{\\circ}\\) angle at B, and \\(180 − 93 = 87\\).",
        "misconceptionId": "G7-PAIRS:d17-C"
      },
      {
        "text": "\\(87^{\\circ}\\)",
        "correct": true,
        "feedback": "Correct. The exterior angle equals the sum of the two interior angles opposite it: \\(38 + 49 = 87\\)."
      }
    ],
    "backward": "No Stage 7 source covers an exterior angle as the sum of two interior angles; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-THIRDANGLE:d17-A",
        "description": "Chose \\(93^{\\circ}\\)",
        "rootCause": "Third Angle Not Taken From the Total (Angle Sum) — Found the third angle inside the triangle \\((180 − 38 − 49 = 93)\\), which is the angle at B inside; the marked angle is outside it, and \\(180 − 93 = 87\\).",
        "remediation": "The angles of a triangle add to 180°: add the known angles, then take the total away from 180°."
      },
      {
        "misconceptionId": "G7-OPPOSITE:d17-B",
        "description": "Chose \\(49^{\\circ}\\)",
        "rootCause": "Opposite and Neighbouring Angles Confused (Crossing Lines) — Took the exterior angle as equal to one of the two interior angles opposite it (the \\(49^{\\circ}\\) one); it equals both added together, \\(38 + 49 = 87\\).",
        "remediation": "Where two lines cross, opposite angles are equal and neighbouring angles (sharing an arm on a straight line) add to 180°."
      },
      {
        "misconceptionId": "G7-PAIRS:d17-C",
        "description": "Chose \\(131^{\\circ}\\)",
        "rootCause": "Adding in a Good Order Not Used (Method Choice) — Subtracted the \\(49^{\\circ}\\) angle from \\(180^{\\circ}\\) \\((180 − 49 = 131)\\) as if it made a straight-line pair with the marked angle; the pair of the marked angle is the \\(93^{\\circ}\\) angle at B, and \\(180 − 93 = 87\\).",
        "remediation": "Look for numbers that make 10 or 100 together and add those first; pick the method that suits the numbers."
      }
    ]
  },
  {
    "itemId": "d18",
    "order": 18,
    "cluster": "C6",
    "clusterName": "Constructions",
    "question": "To construct with \\(\\angle ABC = 40^{\\circ}\\), \\(\\angle ACB = 50^{\\circ}\\), \\(BC = 7\\) cm, what comes first?",
    "options": [
      {
        "text": "A ray from point B making \\(40^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose A ray from point B making \\(40^{\\circ}\\). Started with the angle, but \\(40^{\\circ}\\) is measured from a base line and none is drawn yet; \\(BC = 7\\) cm comes first.",
        "misconceptionId": "G7-RAYLINE:d18-A"
      },
      {
        "text": "Point A, where the two rays cross",
        "correct": false,
        "feedback": "Chose Point A, where the two rays cross. Marked the apex first; the rays must be drawn before they can cross, and they start from the ends of \\(BC = 7\\) cm.",
        "misconceptionId": "G7-OPPOSITE:d18-B"
      },
      {
        "text": "Segment \\(BC = 7\\) cm",
        "correct": true,
        "feedback": "Correct. The side \\(BC = 7\\) cm lies between the two given angles, so it is drawn first and the \\(40^{\\circ}\\) and \\(50^{\\circ}\\) rays are drawn from its ends."
      },
      {
        "text": "Segment AB, from the top vertex",
        "correct": false,
        "feedback": "Chose Segment AB, from the top vertex. Began at the top vertex and drew AB, but no length of AB is given; the only given length is \\(BC = 7\\) cm.",
        "misconceptionId": "G7-ANGLENAME:d18-D"
      }
    ],
    "backward": "Extended here beyond Stage 8: starting a construction from two angles and the side between them.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-RAYLINE:d18-A",
        "description": "Chose A ray from point B making \\(40^{\\circ}\\)",
        "rootCause": "Ray, Line and Segment Confused (End Points of a Shape) — Started with the angle, but \\(40^{\\circ}\\) is measured from a base line and none is drawn yet; \\(BC = 7\\) cm comes first.",
        "remediation": "A segment stops at both end points, a ray starts at one point and goes on forever one way, a line goes on forever both ways. A closed curve has no ends."
      },
      {
        "misconceptionId": "G7-OPPOSITE:d18-B",
        "description": "Chose Point A, where the two rays cross",
        "rootCause": "Opposite and Neighbouring Angles Confused (Crossing Lines) — Marked the apex first; the rays must be drawn before they can cross, and they start from the ends of \\(BC = 7\\) cm.",
        "remediation": "Where two lines cross, opposite angles are equal and neighbouring angles (sharing an arm on a straight line) add to 180°."
      },
      {
        "misconceptionId": "G7-ANGLENAME:d18-D",
        "description": "Chose Segment AB, from the top vertex",
        "rootCause": "Angle Named With the Wrong Vertex (Middle Letter) — Began at the top vertex and drew AB, but no length of AB is given; the only given length is \\(BC = 7\\) cm.",
        "remediation": "In ∠ABC the middle letter B is the vertex and BA, BC are the arms. The two arm letters may be swapped, but the vertex always stays in the middle."
      }
    ]
  },
  {
    "itemId": "d19",
    "order": 19,
    "cluster": "C1",
    "clusterName": "Angle pairs and angles on a line",
    "question": "Which pair do the angles marked \\(65^{\\circ}\\) and \\(x\\) form?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 281.2 266.097\" width=\"281.2\" height=\"266.097\" role=\"img\" aria-label=\"Two straight lines cross at one point, the second sloping up to the right; marked: 65° to the right of the crossing; x above the crossing. The figure is not drawn to scale.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>Two straight lines cross at one point, the second sloping up to the right; marked: 65° to the right of the crossing; x above the crossing. The figure is not drawn to scale.</title>\n<line class=\"ray\" x1=\"60\" y1=\"133.048\" x2=\"221.2\" y2=\"133.048\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"106.537\" y1=\"206.097\" x2=\"174.663\" y2=\"60\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<path class=\"angle-arc\" d=\"M 167.9 133.048 A 27.3 27.3 0 0 0 152.137 108.306\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2\"/>\n<text class=\"angle-label\" x=\"181.197\" y=\"107.186\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">65°</text>\n<path class=\"angle-arc\" d=\"M 152.137 108.306 A 27.3 27.3 0 0 0 113.3 133.048\" fill=\"none\" stroke=\"#051230\" stroke-width=\"2.4\" stroke-dasharray=\"7 4\"/>\n<text class=\"angle-label\" x=\"118.033\" y=\"97.625\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">x</text>\n</svg></div>",
    "options": [
      {
        "text": "Vertically opposite angles, \\(65^{\\circ}\\) and \\(x\\)",
        "correct": false,
        "feedback": "Chose Vertically opposite angles, \\(65^{\\circ}\\) and \\(x\\). Named the pair because both angles meet at the crossing; vertically opposite angles sit across from each other, but \\(x\\) shares an arm with the \\(65^{\\circ}\\) angle, so the two are neighbours.",
        "misconceptionId": "G7-ANGLENAME:d19-A"
      },
      {
        "text": "A linear pair, \\(65^{\\circ}\\) and \\(x\\)",
        "correct": true,
        "feedback": "Correct. The \\(65^{\\circ}\\) angle and \\(x\\) are neighbours on one straight line, so they are a linear pair and add to \\(180^{\\circ}\\); \\(x = 180 − 65 = 115^{\\circ}\\)."
      },
      {
        "text": "Complementary angles, \\(65^{\\circ}\\) and \\(x\\)",
        "correct": false,
        "feedback": "Chose Complementary angles, \\(65^{\\circ}\\) and \\(x\\). Took the pair to add to \\(90^{\\circ}\\), which would give \\(x = 90 − 65 = 25\\); the two angles lie along one straight line, so they add to \\(180^{\\circ}\\) and \\(x = 180 − 65 = 115\\).",
        "misconceptionId": "G7-ANGLESUM:d19-C"
      },
      {
        "text": "Alternate angles, \\(65^{\\circ}\\) and \\(x\\)",
        "correct": false,
        "feedback": "Chose Alternate angles, \\(65^{\\circ}\\) and \\(x\\). Used a name from parallel lines; alternate angles need a line cutting two other lines, and this figure has only two lines crossing.",
        "misconceptionId": "G7-PARALLELPAIR:d19-D"
      }
    ],
    "backward": "Angles on parallel lines, transversals and intersecting lines, from Stage 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-ANGLENAME:d19-A",
        "description": "Chose Vertically opposite angles, \\(65^{\\circ}\\) and \\(x\\)",
        "rootCause": "Angle Named With the Wrong Vertex (Middle Letter) — Named the pair because both angles meet at the crossing; vertically opposite angles sit across from each other, but \\(x\\) shares an arm with the \\(65^{\\circ}\\) angle, so the two are neighbours.",
        "remediation": "In ∠ABC the middle letter B is the vertex and BA, BC are the arms. The two arm letters may be swapped, but the vertex always stays in the middle."
      },
      {
        "misconceptionId": "G7-ANGLESUM:d19-C",
        "description": "Chose Complementary angles, \\(65^{\\circ}\\) and \\(x\\)",
        "rootCause": "Angle Total Used Wrongly (Line, Point, Triangle, Quadrilateral) — Took the pair to add to \\(90^{\\circ}\\), which would give \\(x = 90 − 65 = 25\\); the two angles lie along one straight line, so they add to \\(180^{\\circ}\\) and \\(x = 180 − 65 = 115\\).",
        "remediation": "Angles on a straight line add to 180°, round a point to 360°, in a triangle to 180° and in a quadrilateral to 360°. Take every given angle off the right total."
      },
      {
        "misconceptionId": "G7-PARALLELPAIR:d19-D",
        "description": "Chose Alternate angles, \\(65^{\\circ}\\) and \\(x\\)",
        "rootCause": "Angle Pair Misnamed on Parallel Lines (Equal or Adding to 180) — Used a name from parallel lines; alternate angles need a line cutting two other lines, and this figure has only two lines crossing.",
        "remediation": "On parallel lines, alternate and corresponding angles are equal; co-interior angles add to 180°."
      }
    ]
  },
  {
    "itemId": "d20",
    "order": 20,
    "cluster": "C4",
    "clusterName": "Sides, altitudes and medians",
    "question": "AD is the altitude from point A to BC. Which is true?",
    "options": [
      {
        "text": "\\(\\angle ADB = 90^{\\circ}\\)",
        "correct": true,
        "feedback": "Correct. An altitude is the perpendicular from a vertex to the opposite side, so it meets BC at a right angle and \\(\\angle ADB = 90^{\\circ}\\)."
      },
      {
        "text": "\\(\\angle BAD = \\angle DAC\\)",
        "correct": false,
        "feedback": "Chose \\(\\angle BAD = \\angle DAC\\). Took the altitude as the angle bisector, which splits the angle at A into two equal parts; an altitude is the perpendicular, so \\(\\angle ADB = 90^{\\circ}\\).",
        "misconceptionId": "G7-BISECT:d20-B"
      },
      {
        "text": "\\(BD = DC\\)",
        "correct": false,
        "feedback": "Chose \\(BD = DC\\). Took the altitude as the median, which is the line that reaches the midpoint; an altitude is the perpendicular, so \\(\\angle ADB = 90^{\\circ}\\).",
        "misconceptionId": "G7-ALTMED:d20-C"
      },
      {
        "text": "AD ∥ BC",
        "correct": false,
        "feedback": "Chose AD ∥ BC. Took the altitude as a line running alongside BC; it starts at point A and meets BC, so it cannot be parallel, and it meets BC at \\(90^{\\circ}\\).",
        "misconceptionId": "G7-PARPERP:d20-D"
      }
    ],
    "backward": "Extended here beyond Stage 8: the altitude as a perpendicular.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-BISECT:d20-B",
        "description": "Chose \\(\\angle BAD = \\angle DAC\\)",
        "rootCause": "Bisected Angle Halved or Doubled Wrongly (Angle Bisector) — Took the altitude as the angle bisector, which splits the angle at A into two equal parts; an altitude is the perpendicular, so \\(\\angle ADB = 90^{\\circ}\\).",
        "remediation": "A bisector splits an angle into two equal halves: half = whole ÷ 2, and whole = half × 2. Check which one the question gives and which it asks for."
      },
      {
        "misconceptionId": "G7-ALTMED:d20-C",
        "description": "Chose \\(BD = DC\\)",
        "rootCause": "Altitude, Median and Side Confused (Lines in a Triangle Geometry) — Took the altitude as the median, which is the line that reaches the midpoint; an altitude is the perpendicular, so \\(\\angle ADB = 90^{\\circ}\\).",
        "remediation": "An altitude meets the opposite side at 90°; a median goes to the midpoint of the opposite side."
      },
      {
        "misconceptionId": "G7-PARPERP:d20-D",
        "description": "Chose AD ∥ BC",
        "rootCause": "Parallel and Perpendicular Lines Confused — Took the altitude as a line running alongside BC; it starts at point A and meets BC, so it cannot be parallel, and it meets BC at \\(90^{\\circ}\\).",
        "remediation": "Parallel lines never meet, however far they go (AB ∥ CD). Perpendicular lines meet at a right angle (AB ⊥ CD) and make four right angles where they cross."
      }
    ]
  },
  {
    "itemId": "d21",
    "order": 21,
    "cluster": "C2",
    "clusterName": "Parallel lines and a transversal",
    "question": "AB ∥ CD. Co-interior angles: one is \\(88^{\\circ}\\). Find the other.",
    "options": [
      {
        "text": "\\(88^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(88^{\\circ}\\). Took co-interior angles as equal, so gave the angle back unchanged. Co-interior angles add to \\(180^{\\circ}\\), so the other is \\(180 − 88 = 92^{\\circ}\\).",
        "misconceptionId": "G7-PARALLELPAIR:d21-A"
      },
      {
        "text": "\\(178^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(178^{\\circ}\\). Added a right angle, \\(88 + 90 = 178^{\\circ}\\), mixing up \\(90^{\\circ}\\) and \\(180^{\\circ}\\). Co-interior angles add to \\(180^{\\circ}\\), so subtract: \\(180 − 88 = 92^{\\circ}\\).",
        "misconceptionId": "G7-RIGHTASSUME:d21-B"
      },
      {
        "text": "\\(92^{\\circ}\\)",
        "correct": true,
        "feedback": "Correct. Co-interior angles on parallel lines add to \\(180^{\\circ}\\), so the other is \\(180 − 88 = 92^{\\circ}\\)."
      },
      {
        "text": "\\(90^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(90^{\\circ}\\). Split \\(180^{\\circ}\\) into two equal halves, \\(180 ÷ 2 = 90^{\\circ}\\), and ignored the given \\(88^{\\circ}\\). Co-interior angles add to \\(180^{\\circ}\\) but need not be equal; the other is \\(180 − 88 = 92^{\\circ}\\).",
        "misconceptionId": "G7-BISECT:d21-D"
      }
    ],
    "backward": "Angles on parallel lines, transversals and intersecting lines, from Stage 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-PARALLELPAIR:d21-A",
        "description": "Chose \\(88^{\\circ}\\)",
        "rootCause": "Angle Pair Misnamed on Parallel Lines (Equal or Adding to 180) — Took co-interior angles as equal, so gave the angle back unchanged.",
        "remediation": "Co-interior angles add to \\(180^{\\circ}\\), so the other is \\(180 − 88 = 92^{\\circ}\\)."
      },
      {
        "misconceptionId": "G7-RIGHTASSUME:d21-B",
        "description": "Chose \\(178^{\\circ}\\)",
        "rootCause": "Right Angle Taken Where None Is Given (Angle Total) — Added a right angle, \\(88 + 90 = 178^{\\circ}\\), mixing up \\(90^{\\circ}\\) and \\(180^{\\circ}\\).",
        "remediation": "Co-interior angles add to \\(180^{\\circ}\\), so subtract: \\(180 − 88 = 92^{\\circ}\\)."
      },
      {
        "misconceptionId": "G7-BISECT:d21-D",
        "description": "Chose \\(90^{\\circ}\\)",
        "rootCause": "Bisected Angle Halved or Doubled Wrongly (Angle Bisector) — Split \\(180^{\\circ}\\) into two equal halves, \\(180 ÷ 2 = 90^{\\circ}\\), and ignored the given \\(88^{\\circ}\\).",
        "remediation": "Co-interior angles add to \\(180^{\\circ}\\) but need not be equal; the other is \\(180 − 88 = 92^{\\circ}\\)."
      }
    ]
  },
  {
    "itemId": "d22",
    "order": 22,
    "cluster": "C5",
    "clusterName": "Congruent triangles",
    "question": "triangle ABC ≅ triangle TSR. Which angle statement is true?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 480.112 309.288\" width=\"480.112\" height=\"309.288\" role=\"img\" aria-label=\"Two triangles side by side, the first on the left: triangle ABC; the second on the right: triangle RST.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>Two triangles side by side, the first on the left: triangle ABC; the second on the right: triangle RST.</title>\n<polygon class=\"tri\" data-names=\"ABC\" points=\"77.784,231.325 233.784,231.325 171.627,132.201\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<polygon class=\"tri\" data-names=\"RST\" points=\"401.415,156.119 311.788,231.325 290.319,76.809\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<text class=\"vertex\" x=\"65.7\" y=\"236.119\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\">A</text>\n<text class=\"vertex\" x=\"245.619\" y=\"236.702\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\">B</text>\n<text class=\"vertex\" x=\"173.679\" y=\"119.363\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\">C</text>\n<text class=\"vertex\" x=\"414.412\" y=\"156.384\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\">R</text>\n<text class=\"vertex\" x=\"308.09\" y=\"243.788\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\">S</text>\n<text class=\"vertex\" x=\"283.908\" y=\"65.5\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\">T</text>\n</svg></div>",
    "options": [
      {
        "text": "∠BCA equals ∠RTS",
        "correct": false,
        "feedback": "Chose ∠BCA equals ∠RTS. Paired C with T, the first letter of TSR, but C is third in ABC, so it pairs with R, the third letter of TSR.",
        "misconceptionId": "G7-ANGLENAME:d22-A"
      },
      {
        "text": "∠ABC equals ∠SRT",
        "correct": false,
        "feedback": "Chose ∠ABC equals ∠SRT. Paired ∠SRT with the angle at B instead of the angle at C; the vertex R is third in TSR, so it pairs with C, the third letter of ABC.",
        "misconceptionId": "G7-ANGLENAME:d22-B"
      },
      {
        "text": "∠BCA equals ∠RST",
        "correct": false,
        "feedback": "Chose ∠BCA equals ∠RST. Paired C with S, the middle letter, but C is the third letter of ABC, so it pairs with R, the third letter of TSR.",
        "misconceptionId": "G7-ANGLENAME:d22-C"
      },
      {
        "text": "∠BCA equals ∠SRT",
        "correct": true,
        "feedback": "Correct. C is third in ABC and R is third in TSR, so the angle at C equals the angle at R, ∠SRT."
      }
    ],
    "backward": "Congruent shapes have equal corresponding sides and angles, from Stage 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-ANGLENAME:d22-A",
        "description": "Chose ∠BCA equals ∠RTS",
        "rootCause": "Angle Named With the Wrong Vertex (Middle Letter) — Paired C with T, the first letter of TSR, but C is third in ABC, so it pairs with R, the third letter of TSR.",
        "remediation": "In ∠ABC the middle letter B is the vertex and BA, BC are the arms. The two arm letters may be swapped, but the vertex always stays in the middle."
      },
      {
        "misconceptionId": "G7-ANGLENAME:d22-B",
        "description": "Chose ∠ABC equals ∠SRT",
        "rootCause": "Angle Named With the Wrong Vertex (Middle Letter) — Paired ∠SRT with the angle at B instead of the angle at C; the vertex R is third in TSR, so it pairs with C, the third letter of ABC.",
        "remediation": "In ∠ABC the middle letter B is the vertex and BA, BC are the arms. The two arm letters may be swapped, but the vertex always stays in the middle."
      },
      {
        "misconceptionId": "G7-ANGLENAME:d22-C",
        "description": "Chose ∠BCA equals ∠RST",
        "rootCause": "Angle Named With the Wrong Vertex (Middle Letter) — Paired C with S, the middle letter, but C is the third letter of ABC, so it pairs with R, the third letter of TSR.",
        "remediation": "In ∠ABC the middle letter B is the vertex and BA, BC are the arms. The two arm letters may be swapped, but the vertex always stays in the middle."
      }
    ]
  },
  {
    "itemId": "d23",
    "order": 23,
    "cluster": "C3",
    "clusterName": "Angles in a triangle",
    "question": "Find the angle marked \\(x\\).<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 273.781 182.037\" width=\"273.781\" height=\"182.037\" role=\"img\" aria-label=\"A triangle ABC, with A at the left, B at the right and C at the top, and its base extended beyond B; marked: 36° at A; x at C; 111° outside the triangle on the right. The figure is not drawn to scale.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A triangle ABC, with A at the left, B at the right and C at the top, and its base extended beyond B; marked: 36° at A; x at C; 111° outside the triangle on the right. The figure is not drawn to scale.</title>\n<line class=\"ray\" x1=\"60\" y1=\"122.037\" x2=\"169.2\" y2=\"122.037\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"169.2\" y1=\"122.037\" x2=\"145.386\" y2=\"60\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"145.386\" y1=\"60\" x2=\"60\" y2=\"122.037\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"169.2\" y1=\"122.037\" x2=\"213.4\" y2=\"122.037\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<path class=\"angle-arc\" d=\"M 87.3 122.037 A 27.3 27.3 0 0 0 82.086 105.99\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2\"/>\n<text class=\"angle-label\" x=\"105.906\" y=\"107.121\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">36°</text>\n<path class=\"angle-arc\" d=\"M 123.3 76.047 A 27.3 27.3 0 0 0 155.17 85.487\" fill=\"none\" stroke=\"#051230\" stroke-width=\"2.4\" stroke-dasharray=\"7 4\"/>\n<text class=\"angle-label\" x=\"133.571\" y=\"99.887\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">x</text>\n<path class=\"angle-arc\" d=\"M 196.5 122.037 A 27.3 27.3 0 0 0 159.417 96.55\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2\"/>\n<text class=\"angle-label\" x=\"196.681\" y=\"82.052\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">111°</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(75^{\\circ}\\)",
        "correct": true,
        "feedback": "Correct. The exterior angle equals the sum of the two interior angles opposite it, so \\(x = 111 − 36 = 75\\)."
      },
      {
        "text": "\\(147^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(147^{\\circ}\\). Added the exterior angle and the \\(36^{\\circ}\\) angle \\((111 + 36 = 147)\\); the exterior angle is the sum of the two opposite angles, so the missing one is the difference, \\(111 − 36 = 75\\).",
        "misconceptionId": "G7-OPPOSITE:d23-B"
      },
      {
        "text": "\\(69^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(69^{\\circ}\\). Subtracted the exterior angle from \\(180^{\\circ}\\) \\((180 − 111 = 69)\\), which is the inside angle at B; the marked angle is at C, and \\(111 − 36 = 75\\).",
        "misconceptionId": "G7-EXTANGLE:d23-C"
      },
      {
        "text": "\\(144^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(144^{\\circ}\\). Subtracted the \\(36^{\\circ}\\) angle from \\(180^{\\circ}\\) \\((180 − 36 = 144)\\) and never used the exterior angle; the marked angle is \\(111 − 36 = 75\\).",
        "misconceptionId": "G7-EXTANGLE:d23-D"
      }
    ],
    "backward": "No Stage 7 source covers working back from an exterior angle to an interior angle; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-OPPOSITE:d23-B",
        "description": "Chose \\(147^{\\circ}\\)",
        "rootCause": "Opposite and Neighbouring Angles Confused (Crossing Lines) — Added the exterior angle and the \\(36^{\\circ}\\) angle \\((111 + 36 = 147)\\); the exterior angle is the sum of the two opposite angles, so the missing one is the difference, \\(111 − 36 = 75\\).",
        "remediation": "Where two lines cross, opposite angles are equal and neighbouring angles (sharing an arm on a straight line) add to 180°."
      },
      {
        "misconceptionId": "G7-EXTANGLE:d23-C",
        "description": "Chose \\(69^{\\circ}\\)",
        "rootCause": "Exterior Angle Rule Misused (Triangle Angle) — Subtracted the exterior angle from \\(180^{\\circ}\\) \\((180 − 111 = 69)\\), which is the inside angle at B; the marked angle is at C, and \\(111 − 36 = 75\\).",
        "remediation": "An exterior angle of a triangle equals the sum of the two opposite interior angles."
      },
      {
        "misconceptionId": "G7-EXTANGLE:d23-D",
        "description": "Chose \\(144^{\\circ}\\)",
        "rootCause": "Exterior Angle Rule Misused (Triangle Angle) — Subtracted the \\(36^{\\circ}\\) angle from \\(180^{\\circ}\\) \\((180 − 36 = 144)\\) and never used the exterior angle; the marked angle is \\(111 − 36 = 75\\).",
        "remediation": "An exterior angle of a triangle equals the sum of the two opposite interior angles."
      }
    ]
  },
  {
    "itemId": "d24",
    "order": 24,
    "cluster": "C6",
    "clusterName": "Constructions",
    "question": "\\(AB = 5\\) cm, \\(BC = 7\\) cm, \\(\\angle ABC = 40^{\\circ}\\). At which point is \\(40^{\\circ}\\) drawn?",
    "options": [
      {
        "text": "At point A, on the line \\(AB = 5\\) cm",
        "correct": false,
        "feedback": "Chose At point A, on the line \\(AB = 5\\) cm. Put the angle at the first-named end of the first side, point A; ∠ABC has its vertex at the middle letter, point B.",
        "misconceptionId": "G7-ANGLENAME:d24-A"
      },
      {
        "text": "At point B, on the line \\(BC = 7\\) cm",
        "correct": true,
        "feedback": "Correct. ∠ABC has its vertex at point B, where the two given sides \\(AB = 5\\) cm and \\(BC = 7\\) cm meet, so \\(40^{\\circ}\\) is drawn there."
      },
      {
        "text": "At the middle of the line AC",
        "correct": false,
        "feedback": "Chose At the middle of the line AC. Drew the \\(40^{\\circ}\\) on the third side AC, but AC is the unknown side and does not exist yet; the angle sits where AB and BC meet.",
        "misconceptionId": "G7-NUMLINE:d24-C"
      },
      {
        "text": "At point C, on the line \\(BC = 7\\) cm",
        "correct": false,
        "feedback": "Chose At point C, on the line \\(BC = 7\\) cm. Put the angle at the last-named end, point C; the vertex of ∠ABC is the middle letter, point B.",
        "misconceptionId": "G7-ANGLENAME:d24-D"
      }
    ],
    "backward": "Extended here beyond Stage 8: placing the angle of an SAS construction at the shared vertex.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-ANGLENAME:d24-A",
        "description": "Chose At point A, on the line \\(AB = 5\\) cm",
        "rootCause": "Angle Named With the Wrong Vertex (Middle Letter) — Put the angle at the first-named end of the first side, point A; ∠ABC has its vertex at the middle letter, point B.",
        "remediation": "In ∠ABC the middle letter B is the vertex and BA, BC are the arms. The two arm letters may be swapped, but the vertex always stays in the middle."
      },
      {
        "misconceptionId": "G7-NUMLINE:d24-C",
        "description": "Chose At the middle of the line AC",
        "rootCause": "Number Line Reading Error — Drew the \\(40^{\\circ}\\) on the third side AC, but AC is the unknown side and does not exist yet; the angle sits where AB and BC meet.",
        "remediation": "Work out how much one gap between marks is worth, then count the gaps from a labelled number."
      },
      {
        "misconceptionId": "G7-ANGLENAME:d24-D",
        "description": "Chose At point C, on the line \\(BC = 7\\) cm",
        "rootCause": "Angle Named With the Wrong Vertex (Middle Letter) — Put the angle at the last-named end, point C; the vertex of ∠ABC is the middle letter, point B.",
        "remediation": "In ∠ABC the middle letter B is the vertex and BA, BC are the arms. The two arm letters may be swapped, but the vertex always stays in the middle."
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
    "question": "What do the angles marked \\(112^{\\circ}\\) and \\(x\\) form?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 281.2 269.462\" width=\"281.2\" height=\"269.462\" role=\"img\" aria-label=\"Two straight lines cross at one point, the second sloping up to the right; marked: 112° below the crossing; x to the left of the crossing. The figure is not drawn to scale.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>Two straight lines cross at one point, the second sloping up to the right; marked: 112° below the crossing; x to the left of the crossing. The figure is not drawn to scale.</title>\n<line class=\"ray\" x1=\"60\" y1=\"134.731\" x2=\"221.2\" y2=\"134.731\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"110.407\" y1=\"209.462\" x2=\"170.793\" y2=\"60\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<path class=\"angle-arc\" d=\"M 130.373 160.043 A 27.3 27.3 0 0 0 167.9 134.731\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2\"/>\n<text class=\"angle-label\" x=\"167.677\" y=\"174.875\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">112°</text>\n<path class=\"angle-arc\" d=\"M 113.3 134.731 A 27.3 27.3 0 0 0 130.373 160.043\" fill=\"none\" stroke=\"#051230\" stroke-width=\"2.4\" stroke-dasharray=\"7 4\"/>\n<text class=\"angle-label\" x=\"105.697\" y=\"158.274\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">x</text>\n</svg></div>",
    "options": [
      {
        "text": "Vertically opposite angles, \\(112^{\\circ}\\) and \\(x\\)",
        "correct": false,
        "feedback": "Chose Vertically opposite angles, \\(112^{\\circ}\\) and \\(x\\). Named the pair because both angles meet at the crossing; vertically opposite angles sit across from each other, but \\(x\\) shares an arm with the \\(112^{\\circ}\\) angle, so the two are neighbours.",
        "misconceptionId": "G7-ANGLENAME:r1-A"
      },
      {
        "text": "Corresponding angles, \\(112^{\\circ}\\) and \\(x\\)",
        "correct": false,
        "feedback": "Chose Corresponding angles, \\(112^{\\circ}\\) and \\(x\\). Matched the two angles because they sit in the same position either side of the crossing; corresponding angles need a line cutting two parallel lines, and this figure has only two lines crossing.",
        "misconceptionId": "G7-PARALLELPAIR:r1-B"
      },
      {
        "text": "Equal adjacent angles, \\(112^{\\circ}\\) and \\(x\\)",
        "correct": false,
        "feedback": "Chose Equal adjacent angles, \\(112^{\\circ}\\) and \\(x\\). Took neighbouring angles at a crossing to be equal, so \\(x = 112^{\\circ}\\); neighbours on a line add to \\(180^{\\circ}\\), so \\(x = 180 − 112 = 68^{\\circ}\\).",
        "misconceptionId": "G7-OPPOSITE:r1-C"
      },
      {
        "text": "A linear pair, \\(112^{\\circ}\\) and \\(x\\)",
        "correct": true,
        "feedback": "Correct. The \\(112^{\\circ}\\) angle and \\(x\\) share an arm and lie along one line, so they are a linear pair and add to \\(180^{\\circ}\\); \\(x = 180 − 112 = 68^{\\circ}\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for naming a pair of angles at a crossing.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-ANGLENAME:r1-A",
        "description": "Chose Vertically opposite angles, \\(112^{\\circ}\\) and \\(x\\)",
        "rootCause": "Angle Named With the Wrong Vertex (Middle Letter) — Named the pair because both angles meet at the crossing; vertically opposite angles sit across from each other, but \\(x\\) shares an arm with the \\(112^{\\circ}\\) angle, so the two are neighbours.",
        "remediation": "In ∠ABC the middle letter B is the vertex and BA, BC are the arms. The two arm letters may be swapped, but the vertex always stays in the middle."
      },
      {
        "misconceptionId": "G7-PARALLELPAIR:r1-B",
        "description": "Chose Corresponding angles, \\(112^{\\circ}\\) and \\(x\\)",
        "rootCause": "Angle Pair Misnamed on Parallel Lines (Equal or Adding to 180) — Matched the two angles because they sit in the same position either side of the crossing; corresponding angles need a line cutting two parallel lines, and this figure has only two lines crossing.",
        "remediation": "On parallel lines, alternate and corresponding angles are equal; co-interior angles add to 180°."
      },
      {
        "misconceptionId": "G7-OPPOSITE:r1-C",
        "description": "Chose Equal adjacent angles, \\(112^{\\circ}\\) and \\(x\\)",
        "rootCause": "Opposite and Neighbouring Angles Confused (Crossing Lines) — Took neighbouring angles at a crossing to be equal, so \\(x = 112^{\\circ}\\); neighbours on a line add to \\(180^{\\circ}\\), so \\(x = 180 − 112 = 68^{\\circ}\\).",
        "remediation": "Where two lines cross, opposite angles are equal and neighbouring angles (sharing an arm on a straight line) add to 180°."
      }
    ]
  },
  {
    "itemId": "r2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Sides, altitudes and medians",
    "question": "Pole RS is the altitude from R to PQ. Which is true?",
    "options": [
      {
        "text": "\\(PS = SQ\\)",
        "correct": false,
        "feedback": "Chose \\(PS = SQ\\). Treated the pole as a median, which would land at the midpoint of PQ; an altitude lands at a right angle instead, so \\(\\angle RSQ = 90^{\\circ}\\).",
        "misconceptionId": "G7-RIGHTASSUME:r2-A"
      },
      {
        "text": "\\(\\angle RSQ = 90^{\\circ}\\)",
        "correct": true,
        "feedback": "Correct. An altitude meets the opposite side at a right angle, so RS meets PQ at S with \\(\\angle RSQ = 90^{\\circ}\\)."
      },
      {
        "text": "\\(RS = RP\\)",
        "correct": false,
        "feedback": "Chose \\(RS = RP\\). Made the altitude as long as the side RP because both start at R; an altitude is the perpendicular to PQ, so \\(\\angle RSQ = 90^{\\circ}\\).",
        "misconceptionId": "G7-ALTMED:r2-C"
      },
      {
        "text": "\\(\\angle PRQ = 90^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(\\angle PRQ = 90^{\\circ}\\). Put the right angle at the vertex R, where the altitude starts; the right angle is where RS meets PQ, at S, so \\(\\angle RSQ = 90^{\\circ}\\).",
        "misconceptionId": "G7-ANGLENAME:r2-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the property of an altitude.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-RIGHTASSUME:r2-A",
        "description": "Chose \\(PS = SQ\\)",
        "rootCause": "Right Angle Taken Where None Is Given (Angle Total) — Treated the pole as a median, which would land at the midpoint of PQ; an altitude lands at a right angle instead, so \\(\\angle RSQ = 90^{\\circ}\\).",
        "remediation": "Use a right angle only when the figure marks it or the words say perpendicular. A straight line is 180°, two right angles, not one."
      },
      {
        "misconceptionId": "G7-ALTMED:r2-C",
        "description": "Chose \\(RS = RP\\)",
        "rootCause": "Altitude, Median and Side Confused (Lines in a Triangle Geometry) — Made the altitude as long as the side RP because both start at R; an altitude is the perpendicular to PQ, so \\(\\angle RSQ = 90^{\\circ}\\).",
        "remediation": "An altitude meets the opposite side at 90°; a median goes to the midpoint of the opposite side."
      },
      {
        "misconceptionId": "G7-ANGLENAME:r2-D",
        "description": "Chose \\(\\angle PRQ = 90^{\\circ}\\)",
        "rootCause": "Angle Named With the Wrong Vertex (Middle Letter) — Put the right angle at the vertex R, where the altitude starts; the right angle is where RS meets PQ, at S, so \\(\\angle RSQ = 90^{\\circ}\\).",
        "remediation": "In ∠ABC the middle letter B is the vertex and BA, BC are the arms. The two arm letters may be swapped, but the vertex always stays in the middle."
      }
    ]
  },
  {
    "itemId": "r3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Parallel lines and a transversal",
    "question": "On AB ∥ CD, one of two co-interior angles is \\(85^{\\circ}\\). Find the other.",
    "options": [
      {
        "text": "\\(95^{\\circ}\\)",
        "correct": true,
        "feedback": "Correct. Co-interior angles on parallel lines add to \\(180^{\\circ}\\), so the other is \\(180 − 85 = 95^{\\circ}\\)."
      },
      {
        "text": "\\(170^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(170^{\\circ}\\). Doubled the given angle, \\(85 + 85 = 170^{\\circ}\\), as if the two angles had to be a matching pair. Co-interior angles add to \\(180^{\\circ}\\), so the other is \\(180 − 85 = 95^{\\circ}\\).",
        "misconceptionId": "G7-BISECT:r3-B"
      },
      {
        "text": "\\(85^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(85^{\\circ}\\). Took co-interior angles as equal, so repeated the given angle. They add to \\(180^{\\circ}\\), so the other is \\(180 − 85 = 95^{\\circ}\\).",
        "misconceptionId": "G7-PARALLELPAIR:r3-C"
      },
      {
        "text": "\\(5^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(5^{\\circ}\\). Subtracted from a right angle, \\(90 − 85 = 5^{\\circ}\\), using the complement instead of the supplement. Co-interior angles add to \\(180^{\\circ}\\), so the other is \\(180 − 85 = 95^{\\circ}\\).",
        "misconceptionId": "G7-RIGHTASSUME:r3-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for a co-interior angle.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-BISECT:r3-B",
        "description": "Chose \\(170^{\\circ}\\)",
        "rootCause": "Bisected Angle Halved or Doubled Wrongly (Angle Bisector) — Doubled the given angle, \\(85 + 85 = 170^{\\circ}\\), as if the two angles had to be a matching pair.",
        "remediation": "Co-interior angles add to \\(180^{\\circ}\\), so the other is \\(180 − 85 = 95^{\\circ}\\)."
      },
      {
        "misconceptionId": "G7-PARALLELPAIR:r3-C",
        "description": "Chose \\(85^{\\circ}\\)",
        "rootCause": "Angle Pair Misnamed on Parallel Lines (Equal or Adding to 180) — Took co-interior angles as equal, so repeated the given angle.",
        "remediation": "They add to \\(180^{\\circ}\\), so the other is \\(180 − 85 = 95^{\\circ}\\)."
      },
      {
        "misconceptionId": "G7-RIGHTASSUME:r3-D",
        "description": "Chose \\(5^{\\circ}\\)",
        "rootCause": "Right Angle Taken Where None Is Given (Angle Total) — Subtracted from a right angle, \\(90 − 85 = 5^{\\circ}\\), using the complement instead of the supplement.",
        "remediation": "Co-interior angles add to \\(180^{\\circ}\\), so the other is \\(180 − 85 = 95^{\\circ}\\)."
      }
    ]
  },
  {
    "itemId": "r4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Congruent triangles",
    "question": "triangle PQR ≅ triangle KNM. Which angle pair must be equal?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 459.089 306.991\" width=\"459.089\" height=\"306.991\" role=\"img\" aria-label=\"Two triangles side by side, the first on the left: triangle PQR; the second on the right: triangle KMN.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>Two triangles side by side, the first on the left: triangle PQR; the second on the right: triangle KMN.</title>\n<polygon class=\"tri\" data-names=\"PQR\" points=\"76.496,228.73 215.163,228.73 111.163,112.455\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<polygon class=\"tri\" data-names=\"KMN\" points=\"271.586,117.408 385.602,75.91 354.266,228.73\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<text class=\"vertex\" x=\"65.7\" y=\"235.972\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\">P</text>\n<text class=\"vertex\" x=\"226.886\" y=\"234.348\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\">Q</text>\n<text class=\"vertex\" x=\"107.448\" y=\"99.997\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\">R</text>\n<text class=\"vertex\" x=\"259.335\" y=\"113.059\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\">K</text>\n<text class=\"vertex\" x=\"393.389\" y=\"65.5\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\">M</text>\n<text class=\"vertex\" x=\"356.746\" y=\"241.491\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\">N</text>\n</svg></div>",
    "options": [
      {
        "text": "∠QRP and ∠NKM",
        "correct": false,
        "feedback": "Chose ∠QRP and ∠NKM. Read the letters of KNM backwards as M, N, K, so P pairs with M, Q with N and R with K; the statement lists KNM in order, so R pairs with M.",
        "misconceptionId": "G7-ANGLENAME:r4-A"
      },
      {
        "text": "∠QRP and ∠KNM",
        "correct": false,
        "feedback": "Chose ∠QRP and ∠KNM. Slid every pairing one place along, so P pairs with M, Q with K and R with N; the statement lists KNM in order, so P pairs with K, Q with N and R with M.",
        "misconceptionId": "G7-COUNTEREX:r4-B"
      },
      {
        "text": "∠QRP and ∠KMN",
        "correct": true,
        "feedback": "Correct. R is third in PQR and M is third in KNM, so the angle at R equals the angle at M, ∠KMN."
      },
      {
        "text": "∠PQR and ∠KMN",
        "correct": false,
        "feedback": "Chose ∠PQR and ∠KMN. Took M as the middle letter of K, M, N in alphabetical order and paired it with Q, the middle letter of PQR; but M is third in KNM, so it pairs with R.",
        "misconceptionId": "G7-ANGLENAME:r4-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for matching an angle by the letters of the congruence statement.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-ANGLENAME:r4-A",
        "description": "Chose ∠QRP and ∠NKM",
        "rootCause": "Angle Named With the Wrong Vertex (Middle Letter) — Read the letters of KNM backwards as M, N, K, so P pairs with M, Q with N and R with K; the statement lists KNM in order, so R pairs with M.",
        "remediation": "In ∠ABC the middle letter B is the vertex and BA, BC are the arms. The two arm letters may be swapped, but the vertex always stays in the middle."
      },
      {
        "misconceptionId": "G7-COUNTEREX:r4-B",
        "description": "Chose ∠QRP and ∠KNM",
        "rootCause": "Claim Accepted Without Checking It — Slid every pairing one place along, so P pairs with M, Q with K and R with N; the statement lists KNM in order, so P pairs with K, Q with N and R with M.",
        "remediation": "To show a claim is wrong, find one number that fits the start of the claim but breaks the end of it."
      },
      {
        "misconceptionId": "G7-ANGLENAME:r4-D",
        "description": "Chose ∠PQR and ∠KMN",
        "rootCause": "Angle Named With the Wrong Vertex (Middle Letter) — Took M as the middle letter of K, M, N in alphabetical order and paired it with Q, the middle letter of PQR; but M is third in KNM, so it pairs with R.",
        "remediation": "In ∠ABC the middle letter B is the vertex and BA, BC are the arms. The two arm letters may be swapped, but the vertex always stays in the middle."
      }
    ]
  },
  {
    "itemId": "r5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Angles in a triangle",
    "question": "What is the size of the angle marked \\(x\\)?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 273.4 255.183\" width=\"273.4\" height=\"255.183\" role=\"img\" aria-label=\"A triangle ABC, with A at the left, B at the right and C at the top, and its base extended beyond A; marked: 42° at C; x at B; 123° outside the triangle on the left. The figure is not drawn to scale.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A triangle ABC, with A at the left, B at the right and C at the top, and its base extended beyond A; marked: 42° at C; x at B; 123° outside the triangle on the left. The figure is not drawn to scale.</title>\n<line class=\"ray\" x1=\"104.2\" y1=\"195.183\" x2=\"213.4\" y2=\"195.183\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"213.4\" y1=\"195.183\" x2=\"191.989\" y2=\"60\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"191.989\" y1=\"60\" x2=\"104.2\" y2=\"195.183\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"104.2\" y1=\"195.183\" x2=\"60\" y2=\"195.183\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<path class=\"angle-arc\" d=\"M 177.12 82.896 A 27.3 27.3 0 0 0 196.26 86.964\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2\"/>\n<text class=\"angle-label\" x=\"183.182\" y=\"101.436\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">42°</text>\n<path class=\"angle-arc\" d=\"M 209.129 168.219 A 27.3 27.3 0 0 0 186.1 195.183\" fill=\"none\" stroke=\"#051230\" stroke-width=\"2.4\" stroke-dasharray=\"7 4\"/>\n<text class=\"angle-label\" x=\"181.306\" y=\"167.773\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">x</text>\n<path class=\"angle-arc\" d=\"M 119.069 172.288 A 27.3 27.3 0 0 0 76.9 195.183\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2\"/>\n<text class=\"angle-label\" x=\"81.634\" y=\"153.621\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">123°</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(57^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(57^{\\circ}\\). Subtracted the exterior angle from \\(180^{\\circ}\\) \\((180 − 123 = 57)\\), which is the inside angle at A; the marked angle is at B, and \\(123 − 42 = 81\\).",
        "misconceptionId": "G7-EXTANGLE:r5-A"
      },
      {
        "text": "\\(81^{\\circ}\\)",
        "correct": true,
        "feedback": "Correct. The exterior angle equals the sum of the two interior angles opposite it, so \\(x = 123 − 42 = 81\\)."
      },
      {
        "text": "\\(123^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(123^{\\circ}\\). Read the exterior angle itself as the marked angle, taking it equal to one opposite angle; it equals both added, so the marked angle is \\(123 − 42 = 81\\).",
        "misconceptionId": "G7-OPPOSITE:r5-C"
      },
      {
        "text": "\\(99^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(99^{\\circ}\\). Added the \\(57^{\\circ}\\) inside angle at A to the \\(42^{\\circ}\\) angle \\((57 + 42 = 99)\\) instead of subtracting \\(42\\) from the exterior angle; \\(123 − 42 = 81\\).",
        "misconceptionId": "G7-OPSWAP:r5-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for working back from an exterior angle to an interior angle.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-EXTANGLE:r5-A",
        "description": "Chose \\(57^{\\circ}\\)",
        "rootCause": "Exterior Angle Rule Misused (Triangle Angle) — Subtracted the exterior angle from \\(180^{\\circ}\\) \\((180 − 123 = 57)\\), which is the inside angle at A; the marked angle is at B, and \\(123 − 42 = 81\\).",
        "remediation": "An exterior angle of a triangle equals the sum of the two opposite interior angles."
      },
      {
        "misconceptionId": "G7-OPPOSITE:r5-C",
        "description": "Chose \\(123^{\\circ}\\)",
        "rootCause": "Opposite and Neighbouring Angles Confused (Crossing Lines) — Read the exterior angle itself as the marked angle, taking it equal to one opposite angle; it equals both added, so the marked angle is \\(123 − 42 = 81\\).",
        "remediation": "Where two lines cross, opposite angles are equal and neighbouring angles (sharing an arm on a straight line) add to 180°."
      },
      {
        "misconceptionId": "G7-OPSWAP:r5-D",
        "description": "Chose \\(99^{\\circ}\\)",
        "rootCause": "Wrong Operation Substituted — Added the \\(57^{\\circ}\\) inside angle at A to the \\(42^{\\circ}\\) angle \\((57 + 42 = 99)\\) instead of subtracting \\(42\\) from the exterior angle; \\(123 − 42 = 81\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "r6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Constructions",
    "question": "\\(\\angle PQR = 70^{\\circ}\\) with \\(PQ = 6\\) cm and \\(QR = 9\\) cm. Which step is right?",
    "options": [
      {
        "text": "At point Q, opened to \\(20^{\\circ}\\) on \\(QR = 9\\) cm",
        "correct": false,
        "feedback": "Chose At point Q, opened to \\(20^{\\circ}\\) on \\(QR = 9\\) cm. Subtracted from a right angle, \\(90 − 70 = 20\\), as if the angle were the complement; the angle asked is \\(70^{\\circ}\\) itself.",
        "misconceptionId": "G7-RIGHTASSUME:r6-A"
      },
      {
        "text": "At point Q, opened to \\(110^{\\circ}\\) on \\(QR = 9\\) cm",
        "correct": false,
        "feedback": "Chose At point Q, opened to \\(110^{\\circ}\\) on \\(QR = 9\\) cm. Subtracted from a straight angle, \\(180 − 70 = 110\\), as if the angle were the supplement; the angle asked is \\(70^{\\circ}\\) itself.",
        "misconceptionId": "G7-ANGLETYPE:r6-B"
      },
      {
        "text": "At point R, opened to \\(70^{\\circ}\\) on \\(QR = 9\\) cm",
        "correct": false,
        "feedback": "Chose At point R, opened to \\(70^{\\circ}\\) on \\(QR = 9\\) cm. Put the angle at point R, the end of the longer side; the vertex of ∠PQR is the middle letter, point Q.",
        "misconceptionId": "G7-ANGLENAME:r6-C"
      },
      {
        "text": "At point Q, opened to \\(70^{\\circ}\\) on \\(QR = 9\\) cm",
        "correct": true,
        "feedback": "Correct. The vertex of ∠PQR is point Q, where PQ and QR meet, and the angle opened is \\(70^{\\circ}\\) on \\(QR = 9\\) cm."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for placing the angle of an SAS construction at the shared vertex.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-RIGHTASSUME:r6-A",
        "description": "Chose At point Q, opened to \\(20^{\\circ}\\) on \\(QR = 9\\) cm",
        "rootCause": "Right Angle Taken Where None Is Given (Angle Total) — Subtracted from a right angle, \\(90 − 70 = 20\\), as if the angle were the complement; the angle asked is \\(70^{\\circ}\\) itself.",
        "remediation": "Use a right angle only when the figure marks it or the words say perpendicular. A straight line is 180°, two right angles, not one."
      },
      {
        "misconceptionId": "G7-ANGLETYPE:r6-B",
        "description": "Chose At point Q, opened to \\(110^{\\circ}\\) on \\(QR = 9\\) cm",
        "rootCause": "Angle Type Misjudged (Acute, Obtuse, Reflex) — Subtracted from a straight angle, \\(180 − 70 = 110\\), as if the angle were the supplement; the angle asked is \\(70^{\\circ}\\) itself.",
        "remediation": "Acute is under 90°, right is 90°, obtuse is between 90° and 180°, straight is 180°, reflex is between 180° and 360°, complete is 360°."
      },
      {
        "misconceptionId": "G7-ANGLENAME:r6-C",
        "description": "Chose At point R, opened to \\(70^{\\circ}\\) on \\(QR = 9\\) cm",
        "rootCause": "Angle Named With the Wrong Vertex (Middle Letter) — Put the angle at point R, the end of the longer side; the vertex of ∠PQR is the middle letter, point Q.",
        "remediation": "In ∠ABC the middle letter B is the vertex and BA, BC are the arms. The two arm letters may be swapped, but the vertex always stays in the middle."
      }
    ]
  },
  {
    "itemId": "r7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Angle pairs and angles on a line",
    "question": "\\(x\\)° and \\(128^{\\circ}\\) are supplementary. Find the value of \\(x\\).",
    "options": [
      {
        "text": "\\(62^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(62^{\\circ}\\). Subtracted \\(180 − 128\\) but did not reduce the tens after borrowing for the ones, so the tens gave \\(8 − 2 = 6\\); with the borrow they give \\(7 − 2 = 5\\), and \\(180 − 128 = 52\\).",
        "misconceptionId": "G7-BORROW:r7-A"
      },
      {
        "text": "\\(68^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(68^{\\circ}\\). Subtracted column by column, taking the smaller digit from the larger each time (\\(1 − 1 = 0\\), \\(8 − 2 = 6\\), \\(8 − 0 = 8\\)), which gives \\(68\\); the ones need a borrow, so \\(180 − 128 = 52\\).",
        "misconceptionId": "G7-COMPARE:r7-B"
      },
      {
        "text": "\\(52^{\\circ}\\)",
        "correct": true,
        "feedback": "Correct. Supplementary angles add to \\(180^{\\circ}\\), so \\(x = 180 − 128 = 52^{\\circ}\\)."
      },
      {
        "text": "\\(38^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(38^{\\circ}\\). Took \\(90^{\\circ}\\) from the angle \\((128 − 90 = 38)\\), as if the pair made a right angle; supplementary angles add to \\(180^{\\circ}\\), so \\(x = 180 − 128 = 52\\).",
        "misconceptionId": "G7-RIGHTASSUME:r7-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the supplement of an angle.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-BORROW:r7-A",
        "description": "Chose \\(62^{\\circ}\\)",
        "rootCause": "Borrowing Error in Subtraction — Subtracted \\(180 − 128\\) but did not reduce the tens after borrowing for the ones, so the tens gave \\(8 − 2 = 6\\); with the borrow they give \\(7 − 2 = 5\\), and \\(180 − 128 = 52\\).",
        "remediation": "When the top digit is smaller, borrow one from the next column and reduce that column by one; across a zero, the zero becomes 9."
      },
      {
        "misconceptionId": "G7-COMPARE:r7-B",
        "description": "Chose \\(68^{\\circ}\\)",
        "rootCause": "Values Not Actually Compared — Subtracted column by column, taking the smaller digit from the larger each time (\\(1 − 1 = 0\\), \\(8 − 2 = 6\\), \\(8 − 0 = 8\\)), which gives \\(68\\); the ones need a borrow, so \\(180 − 128 = 52\\).",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
      },
      {
        "misconceptionId": "G7-RIGHTASSUME:r7-D",
        "description": "Chose \\(38^{\\circ}\\)",
        "rootCause": "Right Angle Taken Where None Is Given (Angle Total) — Took \\(90^{\\circ}\\) from the angle \\((128 − 90 = 38)\\), as if the pair made a right angle; supplementary angles add to \\(180^{\\circ}\\), so \\(x = 180 − 128 = 52\\).",
        "remediation": "Use a right angle only when the figure marks it or the words say perpendicular. A straight line is 180°, two right angles, not one."
      }
    ]
  },
  {
    "itemId": "r8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Sides, altitudes and medians",
    "question": "Can rods \\(2\\) cm, \\(5\\) cm and \\(9\\) cm form a triangle?",
    "options": [
      {
        "text": "No: \\(2 + 5\\) is not greater than \\(9\\)",
        "correct": true,
        "feedback": "Correct. The two shorter rods add to \\(2 + 5 = 7\\), and \\(7\\) is not greater than the longest rod \\(9\\), so no triangle forms."
      },
      {
        "text": "Yes: \\(2 + 5\\) is less than \\(9\\)",
        "correct": false,
        "feedback": "Chose Yes: \\(2 + 5\\) is less than \\(9\\). Read the test the wrong way round, thinking the two short rods should total LESS than the longest; \\(2 + 5 = 7\\) is less than \\(9\\), which is the reason the rods cannot meet.",
        "misconceptionId": "G7-SWAP:r8-B"
      },
      {
        "text": "Yes: \\(2 + 9\\) is greater than \\(5\\)",
        "correct": false,
        "feedback": "Chose Yes: \\(2 + 9\\) is greater than \\(5\\). Added the two longer rods \\((2 + 9 = 11)\\) and compared with the shortest rod, which passes for almost any three lengths; the test is \\(2 + 5 = 7\\) against \\(9\\).",
        "misconceptionId": "G7-COMPARE:r8-C"
      },
      {
        "text": "No: \\(2\\), \\(5\\) and \\(9\\) are all different",
        "correct": false,
        "feedback": "Chose No: \\(2\\), \\(5\\) and \\(9\\) are all different. Counted different lengths as the problem; sides of a triangle may all differ, and the real test is \\(2 + 5 = 7\\) against \\(9\\), which fails.",
        "misconceptionId": "G7-ANGLESUM:r8-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for testing three lengths.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-SWAP:r8-B",
        "description": "Chose Yes: \\(2 + 5\\) is less than \\(9\\)",
        "rootCause": "Values Swapped (Order Confused) — Read the test the wrong way round, thinking the two short rods should total LESS than the longest; \\(2 + 5 = 7\\) is less than \\(9\\), which is the reason the rods cannot meet.",
        "remediation": "Label each value before using it, and check it goes in the right place in the formula or answer."
      },
      {
        "misconceptionId": "G7-COMPARE:r8-C",
        "description": "Chose Yes: \\(2 + 9\\) is greater than \\(5\\)",
        "rootCause": "Values Not Actually Compared — Added the two longer rods \\((2 + 9 = 11)\\) and compared with the shortest rod, which passes for almost any three lengths; the test is \\(2 + 5 = 7\\) against \\(9\\).",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
      },
      {
        "misconceptionId": "G7-ANGLESUM:r8-D",
        "description": "Chose No: \\(2\\), \\(5\\) and \\(9\\) are all different",
        "rootCause": "Angle Total Used Wrongly (Line, Point, Triangle, Quadrilateral) — Counted different lengths as the problem; sides of a triangle may all differ, and the real test is \\(2 + 5 = 7\\) against \\(9\\), which fails.",
        "remediation": "Angles on a straight line add to 180°, round a point to 360°, in a triangle to 180° and in a quadrilateral to 360°. Take every given angle off the right total."
      }
    ]
  },
  {
    "itemId": "r9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Parallel lines and a transversal",
    "question": "AB ∥ CD. What are the marked angles called?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 319.498 247.306\" width=\"319.498\" height=\"247.306\" role=\"img\" aria-label=\"Two parallel lines, each marked with a single arrow, are cut by a straight line at P on the upper parallel and Q on the lower; marked: x lower right at P; 64° upper left at Q. The figure is not drawn to scale.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>Two parallel lines, each marked with a single arrow, are cut by a straight line at P on the upper parallel and Q on the lower; marked: x lower right at P; 64° upper left at Q. The figure is not drawn to scale.</title>\n<line class=\"ray\" x1=\"87.898\" y1=\"95.053\" x2=\"259.498\" y2=\"95.053\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"60\" y1=\"152.253\" x2=\"231.6\" y2=\"152.253\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"128.704\" y1=\"187.306\" x2=\"190.795\" y2=\"60\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<path class=\"par-mark\" d=\"M 167.084 90.92 L 173.698 95.053 L 167.084 99.186\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/>\n<path class=\"par-mark\" d=\"M 139.185 148.12 L 145.8 152.253 L 139.185 156.386\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/>\n<path class=\"angle-arc\" d=\"M 146.398 95.053 A 27.3 27.3 0 0 0 161.731 119.59\" fill=\"none\" stroke=\"#051230\" stroke-width=\"2.4\" stroke-dasharray=\"7 4\"/>\n<text class=\"angle-label\" x=\"138.039\" y=\"117.335\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">x</text>\n<path class=\"angle-arc\" d=\"M 173.1 152.253 A 27.3 27.3 0 0 0 157.768 127.716\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2\"/>\n<text class=\"angle-label\" x=\"186.637\" y=\"126.735\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">64°</text>\n</svg></div>",
    "options": [
      {
        "text": "Co-interior angles, \\(64^{\\circ}\\) and \\(x\\)",
        "correct": false,
        "feedback": "Chose Co-interior angles, \\(64^{\\circ}\\) and \\(x\\). Took them as a co-interior pair since both sit inside the two lines, without checking the side; these two are on opposite sides of the transversal, so they are alternate.",
        "misconceptionId": "G7-PARALLELPAIR:r9-A"
      },
      {
        "text": "Linear pair, \\(64^{\\circ}\\) and \\(x\\)",
        "correct": false,
        "feedback": "Chose Linear pair, \\(64^{\\circ}\\) and \\(x\\). Took the two angles as lying along one straight line and adding to \\(180^{\\circ}\\); a linear pair is two neighbouring angles at one crossing, and these are at different crossings, so they are alternate.",
        "misconceptionId": "G7-PARALLELPAIR:r9-B"
      },
      {
        "text": "Alternate angles, \\(64^{\\circ}\\) and \\(x\\)",
        "correct": true,
        "feedback": "Correct. Both angles lie between the lines on opposite sides of the transversal, so they are alternate angles."
      },
      {
        "text": "Adjacent angles, \\(64^{\\circ}\\) and \\(x\\)",
        "correct": false,
        "feedback": "Chose Adjacent angles, \\(64^{\\circ}\\) and \\(x\\). Named the pair adjacent because each angle touches the transversal; adjacent angles share a vertex and an arm, and these two meet the transversal at different points, so they are alternate.",
        "misconceptionId": "G7-PARALLELPAIR:r9-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for naming a pair of angles on parallel lines.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-PARALLELPAIR:r9-A",
        "description": "Chose Co-interior angles, \\(64^{\\circ}\\) and \\(x\\)",
        "rootCause": "Angle Pair Misnamed on Parallel Lines (Equal or Adding to 180) — Took them as a co-interior pair since both sit inside the two lines, without checking the side; these two are on opposite sides of the transversal, so they are alternate.",
        "remediation": "On parallel lines, alternate and corresponding angles are equal; co-interior angles add to 180°."
      },
      {
        "misconceptionId": "G7-PARALLELPAIR:r9-B",
        "description": "Chose Linear pair, \\(64^{\\circ}\\) and \\(x\\)",
        "rootCause": "Angle Pair Misnamed on Parallel Lines (Equal or Adding to 180) — Took the two angles as lying along one straight line and adding to \\(180^{\\circ}\\); a linear pair is two neighbouring angles at one crossing, and these are at different crossings, so they are alternate.",
        "remediation": "On parallel lines, alternate and corresponding angles are equal; co-interior angles add to 180°."
      },
      {
        "misconceptionId": "G7-PARALLELPAIR:r9-D",
        "description": "Chose Adjacent angles, \\(64^{\\circ}\\) and \\(x\\)",
        "rootCause": "Angle Pair Misnamed on Parallel Lines (Equal or Adding to 180) — Named the pair adjacent because each angle touches the transversal; adjacent angles share a vertex and an arm, and these two meet the transversal at different points, so they are alternate.",
        "remediation": "On parallel lines, alternate and corresponding angles are equal; co-interior angles add to 180°."
      }
    ]
  },
  {
    "itemId": "r10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Congruent triangles",
    "question": "triangle FGH ≅ triangle LJK. Which pair of sides must be equal?",
    "options": [
      {
        "text": "GH and JL",
        "correct": false,
        "feedback": "Chose GH and JL. Read the letters of LJK backwards as K, J, L, so F pairs with K, G with J and H with L; the statement lists LJK in order, so H pairs with K.",
        "misconceptionId": "G7-ANGLENAME:r10-A"
      },
      {
        "text": "GH and JK",
        "correct": true,
        "feedback": "Correct. G is second in FGH and J is second in LJK; H is third and K is third, so GH and JK are equal."
      },
      {
        "text": "FG and JK",
        "correct": false,
        "feedback": "Chose FG and JK. Matched JK with FG, the first two letters of FGH, but J and K are the second and third letters of LJK, so they pair with G and H.",
        "misconceptionId": "G7-ANGLENAME:r10-C"
      },
      {
        "text": "GH and LK",
        "correct": false,
        "feedback": "Chose GH and LK. Paired G and H with L and K, the first and last letters of LJK, skipping the middle one; G and H are the second and third letters, so they pair with J and K.",
        "misconceptionId": "G7-ANGLENAME:r10-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for matching a side by the letters of the congruence statement.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-ANGLENAME:r10-A",
        "description": "Chose GH and JL",
        "rootCause": "Angle Named With the Wrong Vertex (Middle Letter) — Read the letters of LJK backwards as K, J, L, so F pairs with K, G with J and H with L; the statement lists LJK in order, so H pairs with K.",
        "remediation": "In ∠ABC the middle letter B is the vertex and BA, BC are the arms. The two arm letters may be swapped, but the vertex always stays in the middle."
      },
      {
        "misconceptionId": "G7-ANGLENAME:r10-C",
        "description": "Chose FG and JK",
        "rootCause": "Angle Named With the Wrong Vertex (Middle Letter) — Matched JK with FG, the first two letters of FGH, but J and K are the second and third letters of LJK, so they pair with G and H.",
        "remediation": "In ∠ABC the middle letter B is the vertex and BA, BC are the arms. The two arm letters may be swapped, but the vertex always stays in the middle."
      },
      {
        "misconceptionId": "G7-ANGLENAME:r10-D",
        "description": "Chose GH and LK",
        "rootCause": "Angle Named With the Wrong Vertex (Middle Letter) — Paired G and H with L and K, the first and last letters of LJK, skipping the middle one; G and H are the second and third letters, so they pair with J and K.",
        "remediation": "In ∠ABC the middle letter B is the vertex and BA, BC are the arms. The two arm letters may be swapped, but the vertex always stays in the middle."
      }
    ]
  },
  {
    "itemId": "r11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Angles in a triangle",
    "question": "Find the value of \\(x\\).<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 508.521 553.636\" width=\"508.521\" height=\"553.636\" role=\"img\" aria-label=\"A triangle ABC; angles marked: 48° at B; 15° at C; x at A. The figure is not drawn to scale.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A triangle ABC; angles marked: 48° at B; 15° at C; x at A. The figure is not drawn to scale.</title>\n<polygon class=\"tri\" data-names=\"ABC\" points=\"276.542,475.226 432.542,475.226 73.19,76.125\" fill=\"none\" stroke=\"#4b3317\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<path class=\"angle-arc\" d=\"M 414.275 454.938 A 27.3 27.3 0 0 0 405.242 475.226\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2\"/>\n<text class=\"angle-label\" x=\"388.398\" y=\"455.572\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">48°</text>\n<path class=\"angle-arc\" d=\"M 85.584 100.45 A 27.3 27.3 0 0 0 91.458 96.413\" fill=\"none\" stroke=\"#bb7125\" stroke-width=\"2\"/>\n<text class=\"angle-label\" x=\"99.324\" y=\"114.15\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">15°</text>\n<path class=\"angle-arc\" d=\"M 303.842 475.226 A 27.3 27.3 0 0 0 264.148 450.902\" fill=\"none\" stroke=\"#051230\" stroke-width=\"2.4\" stroke-dasharray=\"7 4\"/>\n<text class=\"angle-label\" x=\"298.471\" y=\"439.443\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\">x</text>\n<text class=\"vertex\" x=\"278.074\" y=\"488.136\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\">A</text>\n<text class=\"vertex\" x=\"442.821\" y=\"483.186\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\">B</text>\n<text class=\"vertex\" x=\"65.7\" y=\"65.5\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1f2937\" font-style=\"italic\">C</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(33^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(33^{\\circ}\\). Found the difference of the two given angles \\((48 − 15 = 33)\\) instead of taking both away from \\(180^{\\circ}\\); \\(48 + 15 = 63\\) and \\(180 − 63 = 117\\).",
        "misconceptionId": "G7-THIRDANGLE:r11-A"
      },
      {
        "text": "\\(132^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(132^{\\circ}\\). Subtracted only the \\(48^{\\circ}\\) angle from \\(180^{\\circ}\\) \\((180 − 48 = 132)\\) and never took off the \\(15^{\\circ}\\) angle; both come off: \\(180 − 63 = 117\\).",
        "misconceptionId": "G7-THIRDANGLE:r11-B"
      },
      {
        "text": "\\(27^{\\circ}\\)",
        "correct": false,
        "feedback": "Chose \\(27^{\\circ}\\). Used a total of \\(90^{\\circ}\\) instead of \\(180^{\\circ}\\) \\((90 − 63 = 27)\\); the angles of a triangle add to \\(180^{\\circ}\\), so \\(180 − 63 = 117\\).",
        "misconceptionId": "G7-ANGLESUM:r11-C"
      },
      {
        "text": "\\(117^{\\circ}\\)",
        "correct": true,
        "feedback": "Correct. The angles of a triangle add to \\(180^{\\circ}\\): \\(48 + 15 = 63\\) and \\(180 − 63 = 117\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the third angle of a triangle.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-THIRDANGLE:r11-A",
        "description": "Chose \\(33^{\\circ}\\)",
        "rootCause": "Third Angle Not Taken From the Total (Angle Sum) — Found the difference of the two given angles \\((48 − 15 = 33)\\) instead of taking both away from \\(180^{\\circ}\\); \\(48 + 15 = 63\\) and \\(180 − 63 = 117\\).",
        "remediation": "The angles of a triangle add to 180°: add the known angles, then take the total away from 180°."
      },
      {
        "misconceptionId": "G7-THIRDANGLE:r11-B",
        "description": "Chose \\(132^{\\circ}\\)",
        "rootCause": "Third Angle Not Taken From the Total (Angle Sum) — Subtracted only the \\(48^{\\circ}\\) angle from \\(180^{\\circ}\\) \\((180 − 48 = 132)\\) and never took off the \\(15^{\\circ}\\) angle; both come off: \\(180 − 63 = 117\\).",
        "remediation": "The angles of a triangle add to 180°: add the known angles, then take the total away from 180°."
      },
      {
        "misconceptionId": "G7-ANGLESUM:r11-C",
        "description": "Chose \\(27^{\\circ}\\)",
        "rootCause": "Angle Total Used Wrongly (Line, Point, Triangle, Quadrilateral) — Used a total of \\(90^{\\circ}\\) instead of \\(180^{\\circ}\\) \\((90 − 63 = 27)\\); the angles of a triangle add to \\(180^{\\circ}\\), so \\(180 − 63 = 117\\).",
        "remediation": "Angles on a straight line add to 180°, round a point to 360°, in a triangle to 180° and in a quadrilateral to 360°. Take every given angle off the right total."
      }
    ]
  },
  {
    "itemId": "r12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Constructions",
    "question": "\\(14\\) cm arcs from both ends of \\(PQ = 20\\) cm cross at point T, so",
    "options": [
      {
        "text": "point T is \\(14\\) cm from point P and \\(14\\) cm from point Q",
        "correct": true,
        "feedback": "Correct. Point T is on the arc about point P and on the arc about point Q, each of width \\(14\\) cm, so it is \\(14\\) cm from both."
      },
      {
        "text": "point T is \\(10\\) cm from point P and \\(10\\) cm from point Q",
        "correct": false,
        "feedback": "Chose point T is \\(10\\) cm from point P and \\(10\\) cm from point Q. Halved the segment, \\(20 ÷ 2 = 10\\), and called the crossing point the midpoint of PQ; the arcs show the distance \\(14\\) cm, not the midpoint.",
        "misconceptionId": "G7-CONSTRUCT:r12-B"
      },
      {
        "text": "point T is \\(14\\) cm from point P and \\(6\\) cm from point Q",
        "correct": false,
        "feedback": "Chose point T is \\(14\\) cm from point P and \\(6\\) cm from point Q. Subtracted the arc width from the segment, \\(20 − 14 = 6\\), as if point T sat on PQ; the crossing point is off PQ and is \\(14\\) cm from both ends.",
        "misconceptionId": "G7-CONSTRUCT:r12-C"
      },
      {
        "text": "point T is \\(20\\) cm from point P and \\(20\\) cm from point Q",
        "correct": false,
        "feedback": "Chose point T is \\(20\\) cm from point P and \\(20\\) cm from point Q. Used the segment length \\(20\\) cm as the distance; the distance is the arc width, \\(14\\) cm, not the length of PQ.",
        "misconceptionId": "G7-WRONGQ:r12-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for what equal arcs from two points show.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-CONSTRUCT:r12-B",
        "description": "Chose point T is \\(10\\) cm from point P and \\(10\\) cm from point Q",
        "rootCause": "Construction Step Misused (Compass Arcs on an Angle) — Halved the segment, \\(20 ÷ 2 = 10\\), and called the crossing point the midpoint of PQ; the arcs show the distance \\(14\\) cm, not the midpoint.",
        "remediation": "The compass point stays on the centre and the setting is the distance to the pencil. Equal arcs from both ends of a segment give 60°; wider equal arcs from two marks give a perpendicular or a bisector."
      },
      {
        "misconceptionId": "G7-CONSTRUCT:r12-C",
        "description": "Chose point T is \\(14\\) cm from point P and \\(6\\) cm from point Q",
        "rootCause": "Construction Step Misused (Compass Arcs on an Angle) — Subtracted the arc width from the segment, \\(20 − 14 = 6\\), as if point T sat on PQ; the crossing point is off PQ and is \\(14\\) cm from both ends.",
        "remediation": "The compass point stays on the centre and the setting is the distance to the pencil. Equal arcs from both ends of a segment give 60°; wider equal arcs from two marks give a perpendicular or a bisector."
      },
      {
        "misconceptionId": "G7-WRONGQ:r12-D",
        "description": "Chose point T is \\(20\\) cm from point P and \\(20\\) cm from point Q",
        "rootCause": "Wrong Value Reported — Used the segment length \\(20\\) cm as the distance; the distance is the arc width, \\(14\\) cm, not the length of PQ.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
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
  title: "Angles, Triangles and Constructions — Core Fluency",
  subtitle: "Grade 7 · Level 1 · Core Fluency",
  description: "Angle pairs and angles on a line, parallel lines and a transversal, angles in a triangle, sides, altitudes and medians, congruent triangles, and constructions — warm-up, diagnostic, and spaced recheck for core fluency.",
  clusterNames: CLUSTER_NAMES,
  gateReviewHTML: "<p><strong>Warm-up done.</strong> Next comes the diagnostic. It is not a test and it is not timed, so there is no prize for speed. It checks how secure you already are with: angle pairs and angles on a line, parallel lines and a transversal, angles in a triangle, the sides, altitudes and medians of a triangle, congruent triangles, and constructions. Write your working on paper before you choose. In this chapter points and lines are named with capital letters, an angle is written with three letters or the sign ∠ and its size in degrees, a length is written in centimetres, and the letter x stands for a number. Some questions show a picture of lines, angles or triangles. A picture marked as not drawn to scale must not be measured. Multiplication between numbers is written × and division ÷.</p><p>You will meet all six topics, mixed together. Take your time.</p>",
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
