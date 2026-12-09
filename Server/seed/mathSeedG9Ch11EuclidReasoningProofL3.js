// Euclid, Reasoning and Proof — Grade 9, Level 3 (Synthesis).
// Warm-up, diagnostic and spaced recheck items, converted from
// ch11-euclid-reasoning-proof-level-3.json (v4 text bank) by seed/tools/convertG9Json.js.
// Run with: node seed/mathSeedG9Ch11EuclidReasoningProofL3.js
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const MathChapter = require('../model/MathChapter');
const MathQuestion = require('../model/MathQuestion');

const GRADE = "grade-9";
const GRADE_LABEL = "Grade 9";
const CHAPTER_SLUG = "ch-11-euclid-reasoning-proof";
const CHAPTER_NAME = "Euclid, Reasoning and Proof";
const LEVEL = 3;

const CLUSTER_NAMES = {
  "C1": "Euclid's framework: definitions, postulates, common notions, and what each one justifies",
  "C2": "The fifth postulate and its equivalent forms; what depends on it",
  "C3": "Statements: always true, sometimes true, false; quantifiers, converse, contrapositive",
  "C4": "Verifying statements and finding counterexamples",
  "C5": "Inductive and deductive reasoning; theorems, conjectures and axioms",
  "C6": "Checking a short proof"
};

const warmupItems = [
  {
    "itemId": "w1",
    "order": 1,
    "cluster": "C1",
    "clusterName": "Euclid's framework: definitions, postulates, common notions, and what each one justifies",
    "question": "Three ribbons are measured: ribbon P is \\(\\frac{3}{4}\\) m long, ribbon Q is \\(75\\) cm long and ribbon R is \\(0.8\\) m long. Which two ribbons are equal in length, and which is the odd one out?",
    "options": [
      {
        "text": "All three are equal in length, since \\(\\frac{3}{4}\\) m, \\(75\\) cm and \\(0.8\\) m are three ways of writing one length",
        "correct": false,
        "feedback": "Chose all three as equal. The three measurements were taken for one length written three ways. \\(\\frac{3}{4}\\) m and \\(75\\) cm do agree, while \\(0.8\\) m is \\(80\\) cm, which is \\(5\\) cm more, so the third one stands apart.",
        "misconceptionId": "G9-OTHER:w1-A"
      },
      {
        "text": "P and Q are equal at \\(75\\) cm each, and R is the odd one at \\(8\\) cm",
        "correct": false,
        "feedback": "Chose \\(8\\) cm for R. The decimal point was moved one place instead of two in going from metres to centimetres. A metre is \\(100\\) cm, so \\(0.8\\) m is \\(0.8 × 100\\) cm, which is \\(80\\) cm.",
        "misconceptionId": "G9-DECIMAL:w1-B"
      },
      {
        "text": "Q and R are equal at \\(80\\) cm each, and P is the odd one at \\(75\\) cm",
        "correct": false,
        "feedback": "Chose Q and R as the equal pair at \\(80\\) cm. R was converted correctly and Q's \\(75\\) cm was then rounded up to meet it. Q is given as \\(75\\) cm exactly, and \\(75\\) cm and \\(80\\) cm are different lengths, so Q pairs with P instead.",
        "misconceptionId": "G9-ROUND:w1-C"
      },
      {
        "text": "P and Q are equal at \\(75\\) cm each, and R is the odd one at \\(80\\) cm",
        "correct": true,
        "feedback": "Correct. Put all three into centimetres: \\(\\frac{3}{4}\\) of \\(100\\) cm is \\(75\\) cm, Q is \\(75\\) cm as given, and \\(0.8\\) of \\(100\\) cm is \\(80\\) cm. So P and Q are equal at \\(75\\) cm, and R at \\(80\\) cm is the odd one out."
      }
    ],
    "retryHint": "Put all three lengths into the same unit before you compare any two of them.",
    "backward": "Changing lengths between metres and centimetres before comparing them, from earlier years.",
    "forward": "Chapter 12, where two angles are shown equal although each reaches its size by a different route.",
    "misconceptions": [
      {
        "misconceptionId": "G9-OTHER:w1-A",
        "description": "Chose All three are equal in length, since \\(\\frac{3}{4}\\) m, \\(75\\) cm and \\(0.8\\) m are three ways of writing one length",
        "rootCause": "Not Yet Grouped (Grade 9) — The three measurements were taken for one length written three ways.",
        "remediation": "\\(\\frac{3}{4}\\) m and \\(75\\) cm do agree, while \\(0.8\\) m is \\(80\\) cm, which is \\(5\\) cm more, so the third one stands apart."
      },
      {
        "misconceptionId": "G9-DECIMAL:w1-B",
        "description": "Chose P and Q are equal at \\(75\\) cm each, and R is the odd one at \\(8\\) cm",
        "rootCause": "Decimal Point Shift — The decimal point was moved one place instead of two in going from metres to centimetres.",
        "remediation": "A metre is \\(100\\) cm, so \\(0.8\\) m is \\(0.8 × 100\\) cm, which is \\(80\\) cm."
      },
      {
        "misconceptionId": "G9-ROUND:w1-C",
        "description": "Chose Q and R are equal at \\(80\\) cm each, and P is the odd one at \\(75\\) cm",
        "rootCause": "Rounding or Significant Figures Error — R was converted correctly and Q's \\(75\\) cm was then rounded up to meet it.",
        "remediation": "Q is given as \\(75\\) cm exactly, and \\(75\\) cm and \\(80\\) cm are different lengths, so Q pairs with P instead."
      }
    ]
  },
  {
    "itemId": "w2",
    "order": 2,
    "cluster": "C1",
    "clusterName": "Euclid's framework: definitions, postulates, common notions, and what each one justifies",
    "question": "In triangle ABC the sides AB and AC are equal, AB measures \\(7\\) cm, and BC measures \\(4\\) cm. What is the perimeter of triangle ABC?",
    "options": [
      {
        "text": "\\(15\\) cm, taking BC and AC as the equal pair at \\(4\\) cm each",
        "correct": false,
        "feedback": "Chose \\(15\\) cm. The pair made equal was BC and AC rather than AB and AC: \\(4 + 4 + 7\\) comes to \\(15\\). The question makes AB and AC the equal sides, so it is the \\(7\\) cm that appears twice in the sum.",
        "misconceptionId": "G9-WRONGQ:w2-A"
      },
      {
        "text": "\\(18\\) cm, taking AC as \\(7\\) cm because it is equal to AB",
        "correct": true,
        "feedback": "Correct. AC is equal to AB, so AC is \\(7\\) cm; the perimeter is AB + AC + BC, which is \\(7\\) cm + \\(7\\) cm + \\(4\\) cm, or \\(18\\) cm."
      },
      {
        "text": "\\(21\\) cm, taking all three sides as \\(7\\) cm",
        "correct": false,
        "feedback": "Chose \\(21\\) cm. Every side was taken as \\(7\\) cm, as though \"equal\" covered the whole triangle. Only AB and AC are equal here; BC is given on its own as \\(4\\) cm.",
        "misconceptionId": "G9-PARTIAL:w2-C"
      },
      {
        "text": "\\(11\\) cm, adding AB and BC and stopping there",
        "correct": false,
        "feedback": "Chose \\(11\\) cm. Two sides were added and the third left out: \\(7 + 4\\) is \\(11\\). A perimeter is the distance all the way round the triangle, so the third side goes into the sum as well.",
        "misconceptionId": "G9-INCOMPLETE:w2-D"
      }
    ],
    "retryHint": "Settle the length of each of the three sides before you add anything.",
    "backward": "Adding the three side lengths of a triangle to get its perimeter, from Stage 9 (S9-Ch7).",
    "forward": "Chapter 14, where the equal sides of a figure are added to set one perimeter against another.",
    "misconceptions": [
      {
        "misconceptionId": "G9-WRONGQ:w2-A",
        "description": "Chose \\(15\\) cm, taking BC and AC as the equal pair at \\(4\\) cm each",
        "rootCause": "Wrong Value Reported — The pair made equal was BC and AC rather than AB and AC: \\(4 + 4 + 7\\) comes to \\(15\\).",
        "remediation": "The question makes AB and AC the equal sides, so it is the \\(7\\) cm that appears twice in the sum."
      },
      {
        "misconceptionId": "G9-PARTIAL:w2-C",
        "description": "Chose \\(21\\) cm, taking all three sides as \\(7\\) cm",
        "rootCause": "Partial Operation Applied (Brackets Not Respected) — Every side was taken as \\(7\\) cm, as though \"equal\" covered the whole triangle.",
        "remediation": "Only AB and AC are equal here; BC is given on its own as \\(4\\) cm."
      },
      {
        "misconceptionId": "G9-INCOMPLETE:w2-D",
        "description": "Chose \\(11\\) cm, adding AB and BC and stopping there",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Two sides were added and the third left out: \\(7 + 4\\) is \\(11\\).",
        "remediation": "A perimeter is the distance all the way round the triangle, so the third side goes into the sum as well."
      }
    ]
  },
  {
    "itemId": "w3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "The fifth postulate and its equivalent forms; what depends on it",
    "question": "Lines PQ and RS are parallel, and a straight line crosses PQ at U and RS at \\(V\\), with Q and S on one side of UV and P and R on the other. Angle QUV, between UQ and UV, is \\(73\\) degrees. What is angle RVU, between VR and VU, and why?",
    "options": [
      {
        "text": "Angle RVU is \\(73\\) degrees, because angle QUV and angle RVU are corresponding angles, and corresponding angles at two parallel lines are equal to each other",
        "correct": false,
        "feedback": "Chose \\(73\\) degrees by corresponding angles. The value is right and the name is not. A corresponding pair lies on the same side of the crossing line, one angle at each parallel, in matching positions; angle QUV and angle RVU lie on opposite sides of UV, which makes them alternate.",
        "misconceptionId": "G9-SIMULT:w3-A"
      },
      {
        "text": "Angle RVU is \\(107\\) degrees, because angle QUV and angle RVU are the two interior angles on the same side of UV and such a pair adds to two right angles",
        "correct": false,
        "feedback": "Chose \\(107\\) degrees from a same-side pair adding to two right angles. The co-interior pair has both angles on the same side of UV, which would be angle QUV with angle SVU. Angle RVU is on the far side of UV from angle QUV, so these two are equal rather than supplementary.",
        "misconceptionId": "G9-SIMULT:w3-B"
      },
      {
        "text": "Angle RVU is \\(73\\) degrees, because angle QUV and angle RVU are alternate angles between the two parallel lines and alternate angles are equal",
        "correct": true,
        "feedback": "Correct. Q lies on one side of UV and R lies on the other, and both angles are between the parallel lines, so angle QUV and angle RVU are an alternate pair. Alternate angles at parallel lines are equal, so angle RVU is \\(73\\) degrees."
      },
      {
        "text": "Angle RVU is \\(90\\) degrees, because the angles round the point \\(V\\) add to \\(360\\) degrees and the two straight lines share that full turn out as four equal angles",
        "correct": false,
        "feedback": "Chose \\(90\\) degrees by sharing the full turn at \\(V\\) out equally. Two crossing straight lines make four angles that are equal in pairs, and all four reach \\(90\\) degrees only where the crossing line stands square to the lines it crosses. The \\(73\\) degrees at U rules that out, and it is also the value that travels to angle RVU along the alternate pair.",
        "misconceptionId": "G9-INCOMPLETE:w3-D"
      }
    ],
    "retryHint": "Decide which side of the crossing line each of the two named angles lies on before choosing between equal and supplementary.",
    "backward": "Picking out an alternate pair at a transversal, from Stage 9 (S9-Ch5).",
    "forward": "Chapter 12, where the pair chosen has to be named in the reason before the value is used.",
    "misconceptions": [
      {
        "misconceptionId": "G9-SIMULT:w3-A",
        "description": "Chose Angle RVU is \\(73\\) degrees, because angle QUV and angle RVU are corresponding angles, and corresponding angles at two parallel lines are equal to each other",
        "rootCause": "Simultaneous Equations Substitution Error — The value is right and the name is not.",
        "remediation": "A corresponding pair lies on the same side of the crossing line, one angle at each parallel, in matching positions; angle QUV and angle RVU lie on opposite sides of UV, which makes them alternate."
      },
      {
        "misconceptionId": "G9-SIMULT:w3-B",
        "description": "Chose Angle RVU is \\(107\\) degrees, because angle QUV and angle RVU are the two interior angles on the same side of UV and such a pair adds to two right angles",
        "rootCause": "Simultaneous Equations Substitution Error — The co-interior pair has both angles on the same side of UV, which would be angle QUV with angle SVU.",
        "remediation": "Angle RVU is on the far side of UV from angle QUV, so these two are equal rather than supplementary."
      },
      {
        "misconceptionId": "G9-INCOMPLETE:w3-D",
        "description": "Chose Angle RVU is \\(90\\) degrees, because the angles round the point \\(V\\) add to \\(360\\) degrees and the two straight lines share that full turn out as four equal angles",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Two crossing straight lines make four angles that are equal in pairs, and all four reach \\(90\\) degrees only where the crossing line stands square to the lines it crosses.",
        "remediation": "The \\(73\\) degrees at U rules that out, and it is also the value that travels to angle RVU along the alternate pair."
      }
    ]
  },
  {
    "itemId": "w4",
    "order": 4,
    "cluster": "C3",
    "clusterName": "Statements: always true, sometimes true, false; quantifiers, converse, contrapositive",
    "question": "Which of these numbers is a factor of \\(56\\) and also a multiple of \\(7\\)?",
    "options": [
      {
        "text": "\\(14\\), because \\(56 = 14 × 4\\) and \\(14 = 7 × 2\\), so it meets both conditions",
        "correct": true,
        "feedback": "Correct. \\(56 = 14 × 4\\), so \\(14\\) divides \\(56\\) exactly and is a factor of it, and \\(14 = 7 × 2\\), so \\(14\\) is a multiple of \\(7\\) as well."
      },
      {
        "text": "\\(8\\), because \\(56 = 8 × 7\\)",
        "correct": false,
        "feedback": "Chose \\(8\\), because \\(56 = 8 × 7\\). \\(56 = 8 × 7\\) is right, so \\(8\\) is a factor of \\(56\\) — but a multiple of \\(7\\) is \\(7\\) times a whole number, and \\(8\\) is not of that form; both conditions have to hold for the same number.",
        "misconceptionId": "G9-NUMSET:w4-B"
      },
      {
        "text": "\\(49\\), because \\(49 = 7 × 7\\), and \\(56 − 49 = 7\\)",
        "correct": false,
        "feedback": "Chose \\(49\\), because \\(49 = 7 × 7\\), and \\(56 − 49 = 7\\). Both lines are right: \\(49\\) is \\(7 × 7\\), so it is a multiple of \\(7\\), and \\(56 − 49 = 7\\) — but that remainder of \\(7\\) is exactly why \\(49\\) does not divide \\(56\\) exactly, so \\(49\\) is not a factor of \\(56\\).",
        "misconceptionId": "G9-FACTORTHM:w4-C"
      },
      {
        "text": "\\(21\\), because \\(21 = 7 × 3\\)",
        "correct": false,
        "feedback": "Chose \\(21\\), because \\(21 = 7 × 3\\). \\(21\\) is a multiple of \\(7\\), which is one of the two things wanted, but \\(21 × 2 = 42\\) and \\(21 × 3 = 63\\), so \\(21\\) does not divide \\(56\\) exactly and is not a factor of it.",
        "misconceptionId": "G9-FACTORTHM:w4-D"
      }
    ],
    "retryHint": "A factor of \\(56\\) divides it exactly, and a multiple of \\(7\\) is \\(7\\) times a whole number — check each number against both.",
    "backward": "Factors and multiples of a whole number, from Chapter 1 (Ch1).",
    "forward": "The questions later in this chapter where a statement about every multiple of a number has to be judged.",
    "misconceptions": [
      {
        "misconceptionId": "G9-NUMSET:w4-B",
        "description": "Chose \\(8\\), because \\(56 = 8 × 7\\)",
        "rootCause": "Number Set Classification Confused — \\(56 = 8 × 7\\) is right, so \\(8\\) is a factor of \\(56\\) — but a multiple of \\(7\\) is \\(7\\) times a whole number, and \\(8\\) is not of that form; both conditions have to hold for the same number.",
        "remediation": "A number is rational if it can be written as a fraction of integers; its decimal either stops or repeats."
      },
      {
        "misconceptionId": "G9-FACTORTHM:w4-C",
        "description": "Chose \\(49\\), because \\(49 = 7 × 7\\), and \\(56 − 49 = 7\\)",
        "rootCause": "Factor Theorem Not Verified — Both lines are right: \\(49\\) is \\(7 × 7\\), so it is a multiple of \\(7\\), and \\(56 − 49 = 7\\) — but that remainder of \\(7\\) is exactly why \\(49\\) does not divide \\(56\\) exactly, so \\(49\\) is not a factor of \\(56\\).",
        "remediation": "(x − a) is a factor exactly when substituting x = a gives 0; the remainder is the value you get."
      },
      {
        "misconceptionId": "G9-FACTORTHM:w4-D",
        "description": "Chose \\(21\\), because \\(21 = 7 × 3\\)",
        "rootCause": "Factor Theorem Not Verified — \\(21\\) is a multiple of \\(7\\), which is one of the two things wanted, but \\(21 × 2 = 42\\) and \\(21 × 3 = 63\\), so \\(21\\) does not divide \\(56\\) exactly and is not a factor of it.",
        "remediation": "(x − a) is a factor exactly when substituting x = a gives 0; the remainder is the value you get."
      }
    ]
  },
  {
    "itemId": "w5",
    "order": 5,
    "cluster": "C4",
    "clusterName": "Verifying statements and finding counterexamples",
    "question": "Nandini substitutes \\(n = 3\\) and then \\(n = 5\\) into \\(6n^{2} − 7\\). Which of her two answers is a multiple of \\(11\\)?",
    "options": [
      {
        "text": "\\(11\\), from \\(n = 3\\), and \\(11 = 11 × 1\\)",
        "correct": false,
        "feedback": "Chose \\(11\\), from \\(n = 3\\), and \\(11 = 11 × 1\\). The judgement about \\(11\\) is sound and the value is not: \\(6 × 3 − 7\\) comes to \\(11\\), with \\(n\\) used once where \\(6n^{2}\\) squares it first. Square the \\(3\\) before multiplying and \\(n = 3\\) gives \\(6 × 9 − 7 = 47\\).",
        "misconceptionId": "G9-REARRANGE:w5-A"
      },
      {
        "text": "\\(47\\), from \\(n = 3\\), because \\(4 + 7 = 11\\)",
        "correct": false,
        "feedback": "Chose \\(47\\), from \\(n = 3\\), because \\(4 + 7 = 11\\). The value \\(47\\) is right. Digits that add to \\(11\\) are no test for division by \\(11\\) — a digit sum answers for \\(3\\) and for \\(9\\) — and \\(11 × 4 = 44\\), so dividing \\(47\\) by \\(11\\) leaves \\(3\\) over.",
        "misconceptionId": "G9-OTHER:w5-B"
      },
      {
        "text": "\\(143\\), from \\(n = 5\\), and \\(143 = 11 × 13\\)",
        "correct": true,
        "feedback": "Correct. At \\(n = 3\\), \\(3^{2} = 9\\), then \\(6 × 9 = 54\\) and \\(54 − 7 = 47\\), and \\(47\\) is not a multiple of \\(11\\). At \\(n = 5\\), \\(5^{2} = 25\\), then \\(6 × 25 = 150\\) and \\(150 − 7 = 143\\), which is \\(11 × 13\\). So the answer at \\(n = 5\\) is the one."
      },
      {
        "text": "\\(209\\), from \\(n = 6\\), and \\(209 = 11 × 19\\)",
        "correct": false,
        "feedback": "Chose \\(209\\), from \\(n = 6\\), and \\(209 = 11 × 19\\). The working holds up as far as it goes: \\(6 × 36 − 7 = 209\\), and \\(209\\) really is \\(11 × 19\\). The \\(6\\) in \\(6n^{2}\\) is the multiplier and not a value of \\(n\\), so the two answers to compare are the ones at \\(n = 3\\) and at \\(n = 5\\).",
        "misconceptionId": "G9-MULTIPLIER:w5-D"
      }
    ],
    "retryHint": "Square \\(n\\) first, then multiply by \\(6\\), then take \\(7\\) away — and do that separately for \\(n = 3\\) and for \\(n = 5\\).",
    "backward": "Substituting into an expression with a square and a subtraction, from Chapter 2 (Ch2).",
    "forward": "The counterexample work ahead, where a value has to be produced exactly before it can be tested against a claim.",
    "misconceptions": [
      {
        "misconceptionId": "G9-REARRANGE:w5-A",
        "description": "Chose \\(11\\), from \\(n = 3\\), and \\(11 = 11 × 1\\)",
        "rootCause": "Inverse Operations Applied in Wrong Order — The judgement about \\(11\\) is sound and the value is not: \\(6 × 3 − 7\\) comes to \\(11\\), with \\(n\\) used once where \\(6n^{2}\\) squares it first.",
        "remediation": "Square the \\(3\\) before multiplying and \\(n = 3\\) gives \\(6 × 9 − 7 = 47\\)."
      },
      {
        "misconceptionId": "G9-OTHER:w5-B",
        "description": "Chose \\(47\\), from \\(n = 3\\), because \\(4 + 7 = 11\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — The value \\(47\\) is right.",
        "remediation": "Digits that add to \\(11\\) are no test for division by \\(11\\) — a digit sum answers for \\(3\\) and for \\(9\\) — and \\(11 × 4 = 44\\), so dividing \\(47\\) by \\(11\\) leaves \\(3\\) over."
      },
      {
        "misconceptionId": "G9-MULTIPLIER:w5-D",
        "description": "Chose \\(209\\), from \\(n = 6\\), and \\(209 = 11 × 19\\)",
        "rootCause": "Percentage Multiplier Misapplied — The working holds up as far as it goes: \\(6 × 36 − 7 = 209\\), and \\(209\\) really is \\(11 × 19\\).",
        "remediation": "The \\(6\\) in \\(6n^{2}\\) is the multiplier and not a value of \\(n\\), so the two answers to compare are the ones at \\(n = 3\\) and at \\(n = 5\\)."
      }
    ]
  },
  {
    "itemId": "w6",
    "order": 6,
    "cluster": "C4",
    "clusterName": "Verifying statements and finding counterexamples",
    "question": "Find \\(2n + 3\\) at \\(n = 3\\) and at \\(n = 6\\). One of those two values is a square number. Which?",
    "options": [
      {
        "text": "\\(15\\), from \\(n = 6\\), which is one away from \\(4 × 4\\)",
        "correct": false,
        "feedback": "Chose \\(15\\), from \\(n = 6\\), which is one away from \\(4 × 4\\). The value \\(15\\) is right, and lying next to \\(16\\) does not make it a square: a square number is a whole number multiplied by itself, and nothing times itself gives \\(15\\).",
        "misconceptionId": "G9-NUMSET:w6-A"
      },
      {
        "text": "\\(9\\), from \\(n = 3\\), which is \\(3 × 3\\)",
        "correct": true,
        "feedback": "Correct. At \\(n = 3\\), \\(2 × 3 = 6\\) and \\(6 + 3 = 9\\), which is \\(3 × 3\\). At \\(n = 6\\), \\(2 × 6 = 12\\) and \\(12 + 3 = 15\\), and \\(15\\) is not a whole number times itself. So the value at \\(n = 3\\) is the square number."
      },
      {
        "text": "\\(36\\), from \\(n = 6\\), which is \\(6 × 6\\)",
        "correct": false,
        "feedback": "Chose \\(36\\), from \\(n = 6\\), which is \\(6 × 6\\). The \\(6\\) has been multiplied by itself, and \\(2n + 3\\) never asks for that: it doubles \\(n\\) and adds \\(3\\). Carried out at \\(n = 6\\) that gives \\(15\\), and \\(15\\) is the number whose squareness is in question.",
        "misconceptionId": "G9-WRONGQ:w6-C"
      },
      {
        "text": "\\(25\\), from \\(n = 11\\), which is \\(5 × 5\\)",
        "correct": false,
        "feedback": "Chose \\(25\\), from \\(n = 11\\), which is \\(5 × 5\\). The arithmetic is sound — \\(2 × 11 + 3\\) really is \\(25\\) — but \\(n = 11\\) is not one of the two values asked for. Use \\(n = 3\\) and \\(n = 6\\) only.",
        "misconceptionId": "G9-ARITH:w6-D"
      }
    ],
    "retryHint": "Double \\(n\\), add \\(3\\), and then ask of each answer whether some whole number times itself gives it.",
    "backward": "The square numbers and their factors, from Chapter 1 (Ch1).",
    "forward": "The later work on formulas claimed to give numbers of one kind for every \\(n\\), where each value is judged on what it is and not on what it is near.",
    "misconceptions": [
      {
        "misconceptionId": "G9-NUMSET:w6-A",
        "description": "Chose \\(15\\), from \\(n = 6\\), which is one away from \\(4 × 4\\)",
        "rootCause": "Number Set Classification Confused — The value \\(15\\) is right, and lying next to \\(16\\) does not make it a square: a square number is a whole number multiplied by itself, and nothing times itself gives \\(15\\).",
        "remediation": "A number is rational if it can be written as a fraction of integers; its decimal either stops or repeats."
      },
      {
        "misconceptionId": "G9-WRONGQ:w6-C",
        "description": "Chose \\(36\\), from \\(n = 6\\), which is \\(6 × 6\\)",
        "rootCause": "Wrong Value Reported — The \\(6\\) has been multiplied by itself, and \\(2n + 3\\) never asks for that: it doubles \\(n\\) and adds \\(3\\).",
        "remediation": "Carried out at \\(n = 6\\) that gives \\(15\\), and \\(15\\) is the number whose squareness is in question."
      },
      {
        "misconceptionId": "G9-ARITH:w6-D",
        "description": "Chose \\(25\\), from \\(n = 11\\), which is \\(5 × 5\\)",
        "rootCause": "Computation Error — The arithmetic is sound — \\(2 × 11 + 3\\) really is \\(25\\) — but \\(n = 11\\) is not one of the two values asked for.",
        "remediation": "Use \\(n = 3\\) and \\(n = 6\\) only."
      }
    ]
  },
  {
    "itemId": "w7",
    "order": 7,
    "cluster": "C5",
    "clusterName": "Inductive and deductive reasoning; theorems, conjectures and axioms",
    "question": "The term in position \\(n\\) of a sequence is \\(8n + 1\\), so the sequence runs \\(9\\), \\(17\\), \\(25\\), \\(33\\), and onwards. Which of these numbers is a term of this sequence, and which position does it stand in?",
    "options": [
      {
        "text": "\\(34\\), in position \\(4\\)",
        "correct": false,
        "feedback": "Chose \\(34\\) in position \\(4\\). Position \\(4\\) gives \\(8 × 4 + 1 = 33\\), and \\(34\\) is not a term here either: \\(8n\\) is even at every position, so \\(8n + 1\\) is odd at every position, and \\(34\\) is not odd.",
        "misconceptionId": "G9-OTHER:w7-A"
      },
      {
        "text": "\\(56\\), in position \\(7\\)",
        "correct": false,
        "feedback": "Chose \\(56\\) in position \\(7\\). Here \\(8 × 7 = 56\\) has been worked out with the + \\(1\\) never added; \\(56\\) is \\(1\\) short of the term in position \\(7\\), and since \\(56 − 1 = 55\\) does not divide by \\(8\\), it is not a term of this sequence at all.",
        "misconceptionId": "G9-OTHER:w7-B"
      },
      {
        "text": "\\(49\\), in position \\(5\\)",
        "correct": false,
        "feedback": "Chose \\(49\\) in position \\(5\\). The number \\(49\\) is a term, one place later than claimed: position \\(5\\) gives \\(8 × 5 + 1 = 41\\), and \\(49\\) is \\(8 × 6 + 1\\). Counting the first term as position \\(0\\) puts every position out by one.",
        "misconceptionId": "G9-COUNT:w7-C"
      },
      {
        "text": "\\(57\\), in position \\(7\\)",
        "correct": true,
        "feedback": "Correct. Put \\(n = 7\\) into the rule: \\(8 × 7 + 1 = 57\\), so \\(57\\) is the term in position \\(7\\). Working the other way round, \\(57 − 1 = 56\\) and \\(56 ÷ 8 = 7\\) gives the position directly, and the terms \\(9\\), \\(17\\), \\(25\\), \\(33\\), \\(41\\), \\(49\\), \\(57\\) confirm it."
      }
    ],
    "retryHint": "Put the position number into \\(8n + 1\\) and compare the answer with the number you were offered.",
    "backward": "Finding a term of a sequence from the rule for position \\(n\\), from Chapter 7 (Ch7).",
    "forward": "Needed wherever a claim about a sequence has to be tested at a position you choose.",
    "misconceptions": [
      {
        "misconceptionId": "G9-OTHER:w7-A",
        "description": "Chose \\(34\\), in position \\(4\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — Position \\(4\\) gives \\(8 × 4 + 1 = 33\\), and \\(34\\) is not a term here either: \\(8n\\) is even at every position, so \\(8n + 1\\) is odd at every position, and \\(34\\) is not odd.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G9-OTHER:w7-B",
        "description": "Chose \\(56\\), in position \\(7\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — Here \\(8 × 7 = 56\\) has been worked out with the + \\(1\\) never added; \\(56\\) is \\(1\\) short of the term in position \\(7\\), and since \\(56 − 1 = 55\\) does not divide by \\(8\\), it is not a term of this sequence at all.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G9-COUNT:w7-C",
        "description": "Chose \\(49\\), in position \\(5\\)",
        "rootCause": "Counting Off-By-One — The number \\(49\\) is a term, one place later than claimed: position \\(5\\) gives \\(8 × 5 + 1 = 41\\), and \\(49\\) is \\(8 × 6 + 1\\).",
        "remediation": "Counting the first term as position \\(0\\) puts every position out by one."
      }
    ]
  },
  {
    "itemId": "w8",
    "order": 8,
    "cluster": "C6",
    "clusterName": "Checking a short proof",
    "question": "Given: In triangle KLM, KL = KM and angle LKM = \\(40\\)°. The angles facing the two equal sides KL and KM are equal to each other, and the three angles of triangle KLM add up to \\(180\\)°. A student uses those two facts in two steps, finding first what the two equal angles come to between them and then what each of them is. What is angle KLM?",
    "options": [
      {
        "text": "\\(70\\)°, taking the \\(40\\)° from \\(180\\)° to leave \\(140\\)° for the two equal angles and then halving it",
        "correct": true,
        "feedback": "Correct. The three angles total \\(180\\)°, and angle LKM is \\(40\\)°, so angle KLM and angle KML have \\(140\\)° between them; they are equal, because KL and KM are equal, so each of them is half of \\(140\\)°, which is \\(70\\)°."
      },
      {
        "text": "\\(100\\)°, taking the \\(40\\)° from \\(180\\)° and then taking a further \\(40\\)° away from the \\(140\\)° that the first subtraction leaves",
        "correct": false,
        "feedback": "Chose \\(100\\)°. The \\(40\\)° was taken away a second time, from the \\(140\\)° that the first subtraction had already left. Once \\(40\\)° has been removed from \\(180\\)°, the \\(140\\)° belongs entirely to the other two angles, and the step still to come is to share it between them.",
        "misconceptionId": "G9-RATIO:w8-B"
      },
      {
        "text": "\\(20\\)°, halving the \\(40\\)° at K, since the other two angles of the triangle are equal to each other",
        "correct": false,
        "feedback": "Chose \\(20\\)°. The halving was carried out on angle LKM rather than on what the other two angles have between them. Angle LKM is not one of the equal pair and is not divided at all; it is the \\(140\\)° left after it that gets shared.",
        "misconceptionId": "G9-WRONGQ:w8-C"
      },
      {
        "text": "\\(140\\)°, taking the \\(40\\)° from \\(180\\)° and giving the whole of the remainder to angle KLM alone",
        "correct": false,
        "feedback": "Chose \\(140\\)°. The whole remainder was handed to angle KLM, as though one angle were left rather than two. Angle KML is still to be accounted for, and it is equal to angle KLM, so the \\(140\\)° goes two ways.",
        "misconceptionId": "G9-WRONGQ:w8-D"
      }
    ],
    "retryHint": "Find which two sides of the triangle are named as equal, and then which angles face them.",
    "backward": "The angles facing the two equal sides of an isosceles triangle, from earlier years.",
    "forward": "Proofs about two triangles, where the equal sides have to be named before the angles facing them are used.",
    "misconceptions": [
      {
        "misconceptionId": "G9-RATIO:w8-B",
        "description": "Chose \\(100\\)°, taking the \\(40\\)° from \\(180\\)° and then taking a further \\(40\\)° away from the \\(140\\)° that the first subtraction leaves",
        "rootCause": "Ratio Parts or Order Mixed Up — The \\(40\\)° was taken away a second time, from the \\(140\\)° that the first subtraction had already left.",
        "remediation": "Once \\(40\\)° has been removed from \\(180\\)°, the \\(140\\)° belongs entirely to the other two angles, and the step still to come is to share it between them."
      },
      {
        "misconceptionId": "G9-WRONGQ:w8-C",
        "description": "Chose \\(20\\)°, halving the \\(40\\)° at K, since the other two angles of the triangle are equal to each other",
        "rootCause": "Wrong Value Reported — The halving was carried out on angle LKM rather than on what the other two angles have between them.",
        "remediation": "Angle LKM is not one of the equal pair and is not divided at all; it is the \\(140\\)° left after it that gets shared."
      },
      {
        "misconceptionId": "G9-WRONGQ:w8-D",
        "description": "Chose \\(140\\)°, taking the \\(40\\)° from \\(180\\)° and giving the whole of the remainder to angle KLM alone",
        "rootCause": "Wrong Value Reported — The whole remainder was handed to angle KLM, as though one angle were left rather than two.",
        "remediation": "Angle KML is still to be accounted for, and it is equal to angle KLM, so the \\(140\\)° goes two ways."
      }
    ]
  }
];

const diagnosticItems = [
  {
    "itemId": "d1",
    "order": 1,
    "cluster": "C1",
    "clusterName": "Euclid's framework: definitions, postulates, common notions, and what each one justifies",
    "question": "The rays OB, OC and OD lie in that order inside angle AOE. Angle AOB = \\(24\\)°, angle BOC = \\(41\\)°, angle COD = \\(24\\)° and angle DOE = \\(30\\)°. Using only the common notion that if equals are added to equals the wholes are equal, which conclusion follows, with its value?",
    "options": [
      {
        "text": "Angle AOC = angle BOD, and each is \\(17\\)°",
        "correct": false,
        "feedback": "Chose \\(17\\)° for each. The two equal angles were taken away from the angle between them instead of being added to it: \\(41\\)° − \\(24\\)° is \\(17\\)°. The notion in use adds equals to equals, so angle AOB and angle COD are each added to angle BOC.",
        "misconceptionId": "G9-WRONGOP:d1-A"
      },
      {
        "text": "Angle AOC = angle BOD, and each is \\(65\\)°",
        "correct": true,
        "feedback": "Correct. Angle AOB and angle COD are equal, each \\(24\\)°, and angle BOC belongs to both sums. Adding angle BOC to angle AOB gives angle AOC, which is \\(24\\)° + \\(41\\)° = \\(65\\)°; adding angle BOC to angle COD gives angle BOD, which is \\(41\\)° + \\(24\\)° = \\(65\\)°. Equals added to equals give equal wholes, so angle AOC = angle BOD, each \\(65\\)°."
      },
      {
        "text": "Angle AOC = angle COD + angle DOE, which makes angle AOC \\(54\\)°",
        "correct": false,
        "feedback": "Chose the sum of angle COD and angle DOE, at \\(54\\)°. Angle AOB was put aside for angle COD, which is fair enough, as each of them is \\(24\\)° — but the angle then added on was the one lying next to angle COD instead of the one lying next to angle AOB: \\(24\\)° + \\(30\\)° is \\(54\\)°. Swapping in an equal angle does not bring that angle's neighbours across with it. Angle COD and angle DOE make up angle COE, not angle AOC, and angle AOC is \\(24\\)° + \\(41\\)° = \\(65\\)°.",
        "misconceptionId": "G9-SWAP:d1-C"
      },
      {
        "text": "Angle AOD = angle BOE, and each is \\(89\\)°",
        "correct": false,
        "feedback": "Chose angle AOD = angle BOE at \\(89\\)°. Angle AOB and angle DOE were added to the angle lying between them as though those two were the equal pair, but they are \\(24\\)° and \\(30\\)°. Angle AOD does come to \\(89\\)°, while angle BOE comes to \\(41\\)° + \\(24\\)° + \\(30\\)°, which is \\(95\\)°, so these two wholes are unequal.",
        "misconceptionId": "G9-SIMULT:d1-D"
      }
    ],
    "backward": "Adding adjacent angles at a point to get the angle they make up, from Stage 9 (S9-Ch5).",
    "forward": "Chapter 12, where equal angles added to a shared angle supply the equal angles a proof needs.",
    "misconceptions": [
      {
        "misconceptionId": "G9-WRONGOP:d1-A",
        "description": "Chose Angle AOC = angle BOD, and each is \\(17\\)°",
        "rootCause": "Wrong Operation Substituted — The two equal angles were taken away from the angle between them instead of being added to it: \\(41\\)° − \\(24\\)° is \\(17\\)°.",
        "remediation": "The notion in use adds equals to equals, so angle AOB and angle COD are each added to angle BOC."
      },
      {
        "misconceptionId": "G9-SWAP:d1-C",
        "description": "Chose Angle AOC = angle COD + angle DOE, which makes angle AOC \\(54\\)°",
        "rootCause": "Values Swapped (Order Confused) — At \\(54\\)°.",
        "remediation": "Angle AOB was put aside for angle COD, which is fair enough, as each of them is \\(24\\)° — but the angle then added on was the one lying next to angle COD instead of the one lying next to angle AOB: \\(24\\)° + \\(30\\)° is \\(54\\)°. Swapping in an equal angle does not bring that angle's neighbours across with it. Angle COD and angle DOE make up angle COE, not angle AOC, and angle AOC is \\(24\\)° + \\(41\\)° = \\(65\\)°."
      },
      {
        "misconceptionId": "G9-SIMULT:d1-D",
        "description": "Chose Angle AOD = angle BOE, and each is \\(89\\)°",
        "rootCause": "Simultaneous Equations Substitution Error — Angle AOB and angle DOE were added to the angle lying between them as though those two were the equal pair, but they are \\(24\\)° and \\(30\\)°.",
        "remediation": "Angle AOD does come to \\(89\\)°, while angle BOE comes to \\(41\\)° + \\(24\\)° + \\(30\\)°, which is \\(95\\)°, so these two wholes are unequal."
      }
    ]
  },
  {
    "itemId": "d2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Verifying statements and finding counterexamples",
    "question": "This statement is true: \"If a number is a multiple of \\(12\\), then it is a multiple of \\(2\\) and a multiple of \\(3\\).\" Which value breaks its converse, that every number which is a multiple of \\(2\\) and a multiple of \\(3\\) is a multiple of \\(12\\)?",
    "options": [
      {
        "text": "\\(6\\), which is a multiple of \\(2\\) and a multiple of \\(3\\), but \\(6\\) is not a multiple of \\(12\\)",
        "correct": true,
        "feedback": "Correct. The converse starts from a number that is a multiple of \\(2\\) and a multiple of \\(3\\). The number \\(6\\) is both, since \\(6 = 2 × 3\\). And \\(6\\) is not a multiple of \\(12\\), because \\(12\\) is larger than \\(6\\). So the condition holds, the conclusion fails, and the converse is broken."
      },
      {
        "text": "\\(12\\), which is a multiple of \\(2\\) and of \\(3\\) and is a multiple of \\(12\\), so the converse is not broken here",
        "correct": false,
        "feedback": "Chose \\(12\\), which is a multiple of \\(2\\) and of \\(3\\) and is a multiple of \\(12\\), so the converse is not broken here. This is the smallest number the converse speaks about, and it passes; a counterexample has to be a number that meets the condition and misses the conclusion, so the first case that qualifies will not do unless it also fails.",
        "misconceptionId": "G9-OTHER:d2-B"
      },
      {
        "text": "\\(24\\), which is a multiple of \\(12\\) and is a multiple of both \\(2\\) and \\(3\\), so the original statement is not disturbed",
        "correct": false,
        "feedback": "Chose \\(24\\), which is a multiple of \\(12\\) and is a multiple of both \\(2\\) and \\(3\\), so the original statement is not disturbed. That is a correct reading of \\(24\\) — and it tests the statement the stem has already granted is true. The converse starts from the other end, from a number that is a multiple of \\(2\\) and of \\(3\\), and asks whether it must be a multiple of \\(12\\).",
        "misconceptionId": "G9-OTHER:d2-C"
      },
      {
        "text": "\\(21\\), which is a multiple of \\(3\\) and is not a multiple of \\(12\\), so the condition is met on the \\(3\\) and the conclusion fails",
        "correct": false,
        "feedback": "Chose \\(21\\), which is a multiple of \\(3\\) and is not a multiple of \\(12\\), so the condition is met on the \\(3\\) and the conclusion fails. Both of those facts about \\(21\\) hold, and the condition has been tested on one of its two halves only: the converse starts from a number that is a multiple of \\(2\\) as well as a multiple of \\(3\\), and \\(21\\) is odd, so \\(2\\) does not divide it. Look for a number that both \\(2\\) and \\(3\\) divide and \\(12\\) does not.",
        "misconceptionId": "G9-INCOMPLETE:d2-D"
      }
    ],
    "backward": "Testing whether one number divides another, from Chapter 1 (Ch1).",
    "forward": "The proofs ahead, where a statement and its converse have to be established separately before either is used.",
    "misconceptions": [
      {
        "misconceptionId": "G9-OTHER:d2-B",
        "description": "Chose \\(12\\), which is a multiple of \\(2\\) and of \\(3\\) and is a multiple of \\(12\\), so the converse is not broken here",
        "rootCause": "Not Yet Grouped (Grade 9) — This is the smallest number the converse speaks about, and it passes; a counterexample has to be a number that meets the condition and misses the conclusion, so the first case that qualifies will not do unless it also fails.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G9-OTHER:d2-C",
        "description": "Chose \\(24\\), which is a multiple of \\(12\\) and is a multiple of both \\(2\\) and \\(3\\), so the original statement is not disturbed",
        "rootCause": "Not Yet Grouped (Grade 9) — That is a correct reading of \\(24\\) — and it tests the statement the stem has already granted is true.",
        "remediation": "The converse starts from the other end, from a number that is a multiple of \\(2\\) and of \\(3\\), and asks whether it must be a multiple of \\(12\\)."
      },
      {
        "misconceptionId": "G9-INCOMPLETE:d2-D",
        "description": "Chose \\(21\\), which is a multiple of \\(3\\) and is not a multiple of \\(12\\), so the condition is met on the \\(3\\) and the conclusion fails",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Both of those facts about \\(21\\) hold, and the condition has been tested on one of its two halves only: the converse starts from a number that is a multiple of \\(2\\) as well as a multiple of \\(3\\), and \\(21\\) is odd, so \\(2\\) does not divide it.",
        "remediation": "Look for a number that both \\(2\\) and \\(3\\) divide and \\(12\\) does not."
      }
    ]
  },
  {
    "itemId": "d3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "The fifth postulate and its equivalent forms; what depends on it",
    "question": "Of the four results below, three are proved by Euclid among the first \\(28\\) propositions of Book I, before the fifth postulate is used, and one cannot be proved without it. Which result needs the fifth postulate, and what shows it?",
    "options": [
      {
        "text": "\"When two straight lines cross, the two vertically opposite angles are equal\" needs the fifth postulate, because the crossing itself has to be guaranteed, and Proposition \\(29\\) draws on the fifth to settle when two straight lines produced far enough will meet",
        "correct": false,
        "feedback": "Chose vertically opposite angles, with the crossing treated as something to be guaranteed. The crossing is given in the statement rather than established in it, so nothing about when two lines meet is called for. The result is Proposition \\(15\\), proved from the angles on one side of a straight line at a point: each of the two vertical angles makes two right angles with the same third angle, and it holds in geometries where the fifth postulate fails.",
        "misconceptionId": "G9-WRONGQ:d3-A"
      },
      {
        "text": "\"In a triangle with two equal sides, the angles opposite those sides are equal\" needs the fifth postulate, because the two equal angles may each take their share of the \\(180\\) degrees of the angle sum, which Euclid reaches at Proposition \\(32\\) from Proposition \\(29\\)",
        "correct": false,
        "feedback": "Chose the equal base angles taking a share of the angle sum. That result is Proposition \\(5\\), among the earliest of the first \\(28\\). It says only that the two angles match each other; it puts no figure on either of them, so no share of any total is needed, and it is the total that would bring in the fifth postulate.",
        "misconceptionId": "G9-RATIO:d3-B"
      },
      {
        "text": "\"When a straight line crosses two parallel lines, a pair of alternate angles are equal\" needs the fifth postulate, because Euclid proves the other direction, that equal alternate angles make the lines parallel, inside the first \\(28\\), while this direction is Proposition \\(29\\)",
        "correct": true,
        "feedback": "Correct. The two directions part company here. Proposition \\(27\\) gives that equal alternate angles force the lines to be parallel, and it sits inside the first \\(28\\). The direction asked about starts from the lines being parallel and concludes that the angles are equal, and that is Proposition \\(29\\), where Euclid first calls on the fifth postulate."
      },
      {
        "text": "\"An exterior angle of a triangle is greater than either interior opposite angle\" needs the fifth postulate, because the side is produced beyond the triangle, and Proposition \\(29\\) is where Euclid first licenses how far a produced line runs",
        "correct": false,
        "feedback": "Chose the exterior-angle inequality, with Proposition \\(29\\) licensing the produced side. Producing a side is licensed by the second postulate, and Proposition \\(29\\) is about the angles at two parallel lines, not about how far a line may run. The inequality is Proposition \\(16\\), inside the first \\(28\\); what does need the fifth is the sharper statement that the exterior angle equals the two interior opposite angles added.",
        "misconceptionId": "G9-INEQUALITY:d3-D"
      }
    ],
    "backward": "The alternate-angle relation at a pair of parallel lines, from Stage 9 (S9-Ch5).",
    "forward": "Chapter 12, where every alternate-angle step is written with the parallel lines named as its licence.",
    "misconceptions": [
      {
        "misconceptionId": "G9-WRONGQ:d3-A",
        "description": "Chose \"When two straight lines cross, the two vertically opposite angles are equal\" needs the fifth postulate, because the crossing itself has to be guaranteed, and Proposition \\(29\\) draws on the fifth to settle when two straight lines produced far enough will meet",
        "rootCause": "Wrong Value Reported — With the crossing treated as something to be guaranteed.",
        "remediation": "The crossing is given in the statement rather than established in it, so nothing about when two lines meet is called for. The result is Proposition \\(15\\), proved from the angles on one side of a straight line at a point: each of the two vertical angles makes two right angles with the same third angle, and it holds in geometries where the fifth postulate fails."
      },
      {
        "misconceptionId": "G9-RATIO:d3-B",
        "description": "Chose \"In a triangle with two equal sides, the angles opposite those sides are equal\" needs the fifth postulate, because the two equal angles may each take their share of the \\(180\\) degrees of the angle sum, which Euclid reaches at Proposition \\(32\\) from Proposition \\(29\\)",
        "rootCause": "Ratio Parts or Order Mixed Up — That result is Proposition \\(5\\), among the earliest of the first \\(28\\).",
        "remediation": "It says only that the two angles match each other; it puts no figure on either of them, so no share of any total is needed, and it is the total that would bring in the fifth postulate."
      },
      {
        "misconceptionId": "G9-INEQUALITY:d3-D",
        "description": "Chose \"An exterior angle of a triangle is greater than either interior opposite angle\" needs the fifth postulate, because the side is produced beyond the triangle, and Proposition \\(29\\) is where Euclid first licenses how far a produced line runs",
        "rootCause": "Inequality Direction Reversed — With Proposition \\(29\\) licensing the produced side.",
        "remediation": "Producing a side is licensed by the second postulate, and Proposition \\(29\\) is about the angles at two parallel lines, not about how far a line may run. The inequality is Proposition \\(16\\), inside the first \\(28\\); what does need the fifth is the sharper statement that the exterior angle equals the two interior opposite angles added."
      }
    ]
  },
  {
    "itemId": "d4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Inductive and deductive reasoning; theorems, conjectures and axioms",
    "question": "A student notices a pattern in the differences of squares, and argues: \\((1)\\) \\(2^{2} − 1^{2} = 3\\), \\(3^{2} − 2^{2} = 5\\), \\(4^{2} − 3^{2} = 7\\) and \\(5^{2} − 4^{2} = 9\\), and every answer is odd. \\((2)\\) In words: squaring two whole numbers that are next to each other and subtracting always leaves an odd number. \\((3)\\) Set out as dots, \\(4^{2} − 3^{2}\\) is a \\(4\\) by \\(4\\) square with a \\(3\\) by \\(3\\) square taken from one corner, leaving an L of \\(7\\) dots. \\((4)\\) Write the two numbers as \\(n\\) and \\(n + 1\\). Then \\((n + 1)^{2} − n^{2} = (n + 1 + n)(n + 1 − n) = (2n + 1) × 1 = 2n + 1\\), which is odd for every whole number \\(n\\). \\((5)\\) Checking line \\(4\\) at \\(n = 6\\): \\(2 × 6 + 1 = 13\\), and \\(7^{2} − 6^{2} = 49 − 36 = 13\\). Which line turns the conjecture into a proof?",
    "options": [
      {
        "text": "Line \\(2\\), where the answers \\(3\\), \\(5\\), \\(7\\) and \\(9\\) are restated as always leaving an odd number: this names the claim and leaves it standing",
        "correct": false,
        "feedback": "Chose line \\(2\\), where \\(3\\), \\(5\\), \\(7\\) and \\(9\\) become \"always leaves an odd number\". Line \\(2\\) widens the wording of line \\(1\\) from four worked cases to all pairs of neighbouring whole numbers, and that wording is the claim in need of an argument; stating a claim generally does not make it hold generally.",
        "misconceptionId": "G9-NUMSET:d4-A"
      },
      {
        "text": "Line \\(3\\), where \\(4^{2} − 3^{2}\\) appears as a \\(4\\) by \\(4\\) square with a \\(3\\) by \\(3\\) corner removed, leaving \\(7\\) dots: this makes one case easy to see",
        "correct": false,
        "feedback": "Chose line \\(3\\). The \\(4\\) by \\(4\\) square with its corner removed is a good way to see why the difference comes out odd, and it is built on the particular numbers \\(4\\) and \\(3\\): the L it leaves holds \\(7\\) dots, and the squares \\(10\\) by \\(10\\) and \\(9\\) by \\(9\\) are left untouched by it.",
        "misconceptionId": "G9-OTHER:d4-B"
      },
      {
        "text": "Line \\(5\\), where \\(n = 6\\) gives \\(13\\) on both sides, since \\(7^{2} − 6^{2} = 13\\): this checks line \\(4\\)'s algebra at one value",
        "correct": false,
        "feedback": "Chose line \\(5\\), where \\(7^{2} − 6^{2} = 13\\) agrees with the \\(13\\) line \\(4\\) gives at \\(n = 6\\). That is a check at a single value of \\(n\\): both sides come to \\(13\\), which tells you the factorising in line \\(4\\) was not mistyped and nothing further. The proving was finished on the line above it.",
        "misconceptionId": "G9-FACTORISE:d4-C"
      },
      {
        "text": "Line \\(4\\), where the difference factorises as \\((2n + 1) × 1\\), so it equals \\(2n + 1\\) and is odd for every whole number \\(n\\)",
        "correct": true,
        "feedback": "Correct. The difference of two squares factorises as \\((n + 1 + n)(n + 1 − n)\\); the second bracket is \\(1\\) and the first is \\(2n + 1\\), so the difference equals \\(2n + 1\\), which is one more than an even number and therefore odd. Nothing was assumed about \\(n\\), so every pair of neighbouring whole numbers is covered."
      }
    ],
    "backward": "Factorising a difference of two squares, from Chapter 2 (Ch2).",
    "forward": "Used wherever a numerical pattern has to be rewritten in letters before it can be proved.",
    "misconceptions": [
      {
        "misconceptionId": "G9-NUMSET:d4-A",
        "description": "Chose Line \\(2\\), where the answers \\(3\\), \\(5\\), \\(7\\) and \\(9\\) are restated as always leaving an odd number: this names the claim and leaves it standing",
        "rootCause": "Number Set Classification Confused — Where \\(3\\), \\(5\\), \\(7\\) and \\(9\\) become \"always leaves an odd number\".",
        "remediation": "Line \\(2\\) widens the wording of line \\(1\\) from four worked cases to all pairs of neighbouring whole numbers, and that wording is the claim in need of an argument; stating a claim generally does not make it hold generally."
      },
      {
        "misconceptionId": "G9-OTHER:d4-B",
        "description": "Chose Line \\(3\\), where \\(4^{2} − 3^{2}\\) appears as a \\(4\\) by \\(4\\) square with a \\(3\\) by \\(3\\) corner removed, leaving \\(7\\) dots: this makes one case easy to see",
        "rootCause": "Not Yet Grouped (Grade 9) — The \\(4\\) by \\(4\\) square with its corner removed is a good way to see why the difference comes out odd, and it is built on the particular numbers \\(4\\) and \\(3\\): the L it leaves holds \\(7\\) dots, and the squares \\(10\\) by \\(10\\) and \\(9\\) by \\(9\\) are left untouched by it.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G9-FACTORISE:d4-C",
        "description": "Chose Line \\(5\\), where \\(n = 6\\) gives \\(13\\) on both sides, since \\(7^{2} − 6^{2} = 13\\): this checks line \\(4\\)'s algebra at one value",
        "rootCause": "Factorisation Not Finished — Where \\(7^{2} − 6^{2} = 13\\) agrees with the \\(13\\) line \\(4\\) gives at \\(n = 6\\).",
        "remediation": "That is a check at a single value of \\(n\\): both sides come to \\(13\\), which tells you the factorising in line \\(4\\) was not mistyped and nothing further. The proving was finished on the line above it."
      }
    ]
  },
  {
    "itemId": "d5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Statements: always true, sometimes true, false; quantifiers, converse, contrapositive",
    "question": "Rohan writes: 'if a is greater than b, then a² is greater than b²'. The claim is false as it stands. Of the conditions below, which is the least restrictive one that makes it true?",
    "options": [
      {
        "text": "Add 'and a is positive': with a positive and a greater than b, a² is greater than b², as \\(a = 5\\) and \\(b = 2\\) give \\(25\\) greater than \\(4\\), and \\(a = 7\\) and \\(b = 3\\) give \\(49\\) greater than \\(9\\)",
        "correct": false,
        "feedback": "Chose Add 'and a is positive': with a positive and a greater than b, a² is greater than b², as \\(a = 5\\) and \\(b = 2\\) give \\(25\\) greater than \\(4\\), and \\(a = 7\\) and \\(b = 3\\) give \\(49\\) greater than \\(9\\). Both examples work, since \\(25\\) is greater than \\(4\\) and \\(49\\) is greater than \\(9\\) — but the trouble is at the other end of the number line: \\(a = 1\\) and \\(b = −2\\) have a positive and a greater than b, while \\(1\\) is less than \\(4\\), so the claim is still false with this condition added.",
        "misconceptionId": "G9-OTHER:d5-A"
      },
      {
        "text": "Add 'and b is not negative': with a greater than b and b at least \\(0\\), both numbers are at least \\(0\\), and for such numbers the larger one has the larger square",
        "correct": true,
        "feedback": "Correct. Rohan's claim fails when b is negative: \\(a = 1\\) and \\(b = −2\\) give \\(1\\) greater than \\(−2\\), while \\(1\\) is less than \\(4\\). Once b is at least \\(0\\), a is greater than b and b is at least \\(0\\), so both numbers are non-negative, and multiplying the larger by itself then gives the larger result — so a² is greater than b² in every remaining case. Of the four, this is the condition that holds back the least: a pair of whole numbers both above \\(10\\) already has b at least \\(0\\), so that condition keeps only some of the pairs this one keeps, and 'b greater than a' keeps none at all."
      },
      {
        "text": "Add 'and a and b are whole numbers greater than \\(10\\)': then a² is greater than b², as \\(a = 12\\) and \\(b = 11\\) give \\(144\\) greater than \\(121\\), and \\(a = 15\\) and \\(b = 14\\) give \\(225\\) greater than \\(196\\)",
        "correct": false,
        "feedback": "Chose Add 'and a and b are whole numbers greater than \\(10\\)': then a² is greater than b², as \\(a = 12\\) and \\(b = 11\\) give \\(144\\) greater than \\(121\\), and \\(a = 15\\) and \\(b = 14\\) give \\(225\\) greater than \\(196\\). Both examples are right, since \\(144\\) is greater than \\(121\\) and \\(225\\) is greater than \\(196\\), and the condition does make the claim true — but it is far stronger than the claim needs, and it throws away every pair containing a number below \\(10\\), the working pair \\(5\\) and \\(2\\) among them.",
        "misconceptionId": "G9-SIMULT:d5-C"
      },
      {
        "text": "Add 'and b is greater than a': the two requirements rule each other out, so no pair of numbers is left to test, and a claim with nothing left to test never fails",
        "correct": false,
        "feedback": "Chose Add 'and b is greater than a': the two requirements rule each other out, so no pair of numbers is left to test, and a claim with nothing left to test never fails. The reasoning about the pairs is sound: nothing satisfies 'a greater than b' and 'b greater than a' together, so there is nothing left to check — but a condition that empties a claim leaves it saying nothing about squares, and the point is to keep it saying something true.",
        "misconceptionId": "G9-INCOMPLETE:d5-D"
      }
    ],
    "backward": "Handling an inequality and watching what a negative value does to it, from Chapter 6 (Ch6).",
    "forward": "The later work where an inequality is used inside a proof and the sign of each quantity has to be known.",
    "misconceptions": [
      {
        "misconceptionId": "G9-OTHER:d5-A",
        "description": "Chose Add 'and a is positive': with a positive and a greater than b, a² is greater than b², as \\(a = 5\\) and \\(b = 2\\) give \\(25\\) greater than \\(4\\), and \\(a = 7\\) and \\(b = 3\\) give \\(49\\) greater than \\(9\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — Both examples work, since \\(25\\) is greater than \\(4\\) and \\(49\\) is greater than \\(9\\) — but the trouble is at the other end of the number line: \\(a = 1\\) and \\(b = −2\\) have a positive and a greater than b, while \\(1\\) is less than \\(4\\), so the claim is still false with this condition added.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G9-SIMULT:d5-C",
        "description": "Chose Add 'and a and b are whole numbers greater than \\(10\\)': then a² is greater than b², as \\(a = 12\\) and \\(b = 11\\) give \\(144\\) greater than \\(121\\), and \\(a = 15\\) and \\(b = 14\\) give \\(225\\) greater than \\(196\\)",
        "rootCause": "Simultaneous Equations Substitution Error — Both examples are right, since \\(144\\) is greater than \\(121\\) and \\(225\\) is greater than \\(196\\), and the condition does make the claim true — but it is far stronger than the claim needs, and it throws away every pair containing a number below \\(10\\), the working pair \\(5\\) and \\(2\\) among them.",
        "remediation": "Substitute each x into the same original equation and check the pair satisfies both equations."
      },
      {
        "misconceptionId": "G9-INCOMPLETE:d5-D",
        "description": "Chose Add 'and b is greater than a': the two requirements rule each other out, so no pair of numbers is left to test, and a claim with nothing left to test never fails",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — The reasoning about the pairs is sound: nothing satisfies 'a greater than b' and 'b greater than a' together, so there is nothing left to check — but a condition that empties a claim leaves it saying nothing about squares, and the point is to keep it saying something true.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "d6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Checking a short proof",
    "question": "Given: AB and CD are parallel. A straight line PQ crosses AB at X and CD at Y, with the points in the order P, X, Y, Q along it and with A and C on the same side of PQ, and angle AXP = \\(55\\)°. These four lines of a proof are printed out of order: \\((1)\\) angle XYC = \\(55\\)°, because angle XYD = \\(125\\)° and C, Y and D lie on one straight line. \\((2)\\) angle AXY = \\(125\\)°, because angle AXP = \\(55\\)°, and angle AXP and angle AXY are the two angles at X along the straight line PQ. \\((3)\\) So angle XYC and angle AXP are equal, each of them being \\(55\\)°. \\((4)\\) angle XYD = \\(125\\)°, because AB and CD are parallel, so angle AXY and angle XYD are alternate angles. Which order leaves every line resting only on the Given or on a line already written?",
    "options": [
      {
        "text": "\\((4)\\), \\((2)\\), \\((1)\\), \\((3)\\), which opens with the alternate-angle line and only then brings in the given angle at X",
        "correct": false,
        "feedback": "Chose \\((4)\\), \\((2)\\), \\((1)\\), \\((3)\\). Line \\((4)\\) rests on angle AXY = \\(125\\)°, and that size is produced only by line \\((2)\\); put first, line \\((4)\\) uses a result that has not been established, even though the rest of this order is sound.",
        "misconceptionId": "G9-INCOMPLETE:d6-A"
      },
      {
        "text": "\\((3)\\), \\((2)\\), \\((4)\\), \\((1)\\), which states the two equal angles first and justifies them in the three lines afterwards",
        "correct": false,
        "feedback": "Chose \\((3)\\), \\((2)\\), \\((4)\\), \\((1)\\). Line \\((3)\\) is the conclusion, and it needs angle XYC = \\(55\\)° from line \\((1)\\); opening with it leaves the proof announcing its result and then hunting for it, which is the one thing an order of a proof must not do.",
        "misconceptionId": "G9-OTHER:d6-B"
      },
      {
        "text": "\\((4)\\), \\((1)\\), \\((3)\\), \\((2)\\), which leaves the one line resting on the given \\(55\\)° until last and compares the angles third",
        "correct": false,
        "feedback": "Chose \\((4)\\), \\((1)\\), \\((3)\\), \\((2)\\). Line \\((2)\\) is the only line resting directly on the Given, and this order places it last, so the three lines before it have no given to stand on: line \\((4)\\) wants angle AXY, which line \\((2)\\) alone supplies.",
        "misconceptionId": "G9-INCOMPLETE:d6-C"
      },
      {
        "text": "\\((2)\\), \\((4)\\), \\((1)\\), \\((3)\\), which works from the given angle at X across to the angles at Y and then compares them",
        "correct": true,
        "feedback": "Correct. Line \\((2)\\) uses only the Given, the \\(55\\)° at X. Line \\((4)\\) then needs angle AXY = \\(125\\)°, which line \\((2)\\) has just given, so it comes second. Line \\((1)\\) needs angle XYD = \\(125\\)° from line \\((4)\\), so it is third. Line \\((3)\\) compares angle XYC with the given angle and needs line \\((1)\\), so it is last. Each line rests on the Given or on a line above it, and no other order of these four does so."
      }
    ],
    "backward": "Alternate angles and angles along a straight line, from Stage 9 (S9-Ch5).",
    "forward": "The angle proofs of the next chapter, where the order of the statements is part of what is marked.",
    "misconceptions": [
      {
        "misconceptionId": "G9-INCOMPLETE:d6-A",
        "description": "Chose \\((4)\\), \\((2)\\), \\((1)\\), \\((3)\\), which opens with the alternate-angle line and only then brings in the given angle at X",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — \\((2)\\), \\((1)\\), \\((3)\\).",
        "remediation": "Line \\((4)\\) rests on angle AXY = \\(125\\)°, and that size is produced only by line \\((2)\\); put first, line \\((4)\\) uses a result that has not been established, even though the rest of this order is sound."
      },
      {
        "misconceptionId": "G9-OTHER:d6-B",
        "description": "Chose \\((3)\\), \\((2)\\), \\((4)\\), \\((1)\\), which states the two equal angles first and justifies them in the three lines afterwards",
        "rootCause": "Not Yet Grouped (Grade 9) — \\((2)\\), \\((4)\\), \\((1)\\).",
        "remediation": "Line \\((3)\\) is the conclusion, and it needs angle XYC = \\(55\\)° from line \\((1)\\); opening with it leaves the proof announcing its result and then hunting for it, which is the one thing an order of a proof must not do."
      },
      {
        "misconceptionId": "G9-INCOMPLETE:d6-C",
        "description": "Chose \\((4)\\), \\((1)\\), \\((3)\\), \\((2)\\), which leaves the one line resting on the given \\(55\\)° until last and compares the angles third",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — \\((1)\\), \\((3)\\), \\((2)\\).",
        "remediation": "Line \\((2)\\) is the only line resting directly on the Given, and this order places it last, so the three lines before it have no given to stand on: line \\((4)\\) wants angle AXY, which line \\((2)\\) alone supplies."
      }
    ]
  },
  {
    "itemId": "d7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Euclid's framework: definitions, postulates, common notions, and what each one justifies",
    "question": "The point X lies between A and B on the segment AB, with AX = \\(12\\) cm and XB = \\(9\\) cm, and Y is the midpoint of AX. Using only the common notion that the whole is greater than the part, which comparison follows, with its values?",
    "options": [
      {
        "text": "AB and AX are equal at \\(21\\) cm, since AX and XB make up AB exactly",
        "correct": false,
        "feedback": "Chose AB equal to AX at \\(21\\) cm. That AX and XB make up AB exactly was read as making AX the same as AB. The two parts together do come to \\(21\\) cm; AX on its own is \\(12\\) cm of that, and the notion is there to tell you the whole exceeds either part.",
        "misconceptionId": "G9-RATIO:d7-A"
      },
      {
        "text": "AB falls short of AX: \\(9\\) cm out of a total \\(12\\) cm, with AB the stretch left beyond X",
        "correct": false,
        "feedback": "Chose AX as the greater, at \\(12\\) cm to AB's \\(9\\) cm. The notion was applied with the part and the whole exchanged, and AB was then read as the stretch left beyond X, which is XB at \\(9\\) cm. AB runs from A right through to B and is \\(12\\) cm + \\(9\\) cm = \\(21\\) cm, so it is AB that contains AX; AX is the part, and the comparison stands the wrong way round.",
        "misconceptionId": "G9-UNITS:d7-B"
      },
      {
        "text": "AX falls short of AB: \\(12\\) cm out of a total \\(21\\) cm, with AX one piece of AB",
        "correct": true,
        "feedback": "Correct. X lies between A and B, so the stretch AX is one piece of AB, and AB is AX together with XB, a total of \\(12\\) cm + \\(9\\) cm = \\(21\\) cm. The whole is greater than the part, so AX falls short of AB: \\(12\\) cm out of that total of \\(21\\) cm."
      },
      {
        "text": "XB is greater than YX: \\(9\\) cm against \\(6\\) cm, as both are parts of AB",
        "correct": false,
        "feedback": "Chose XB as greater than YX, at \\(9\\) cm against \\(6\\) cm. The notion was turned on two parts of one whole. Y is the midpoint of AX, so YX is \\(6\\) cm, and XB is \\(9\\) cm, which does make XB the longer of the two — but neither of them lies inside the other, and the notion sets a magnitude against a piece of itself, so what it delivers is AB greater than XB, while about XB against YX it says nothing.",
        "misconceptionId": "G9-RATIO:d7-D"
      }
    ],
    "backward": "Writing the comparison of two lengths as an inequality, from Chapter 6 (Ch6).",
    "forward": "Chapter 14, where a side of a quadrilateral is compared with the part of it cut off by a diagonal.",
    "misconceptions": [
      {
        "misconceptionId": "G9-RATIO:d7-A",
        "description": "Chose AB and AX are equal at \\(21\\) cm, since AX and XB make up AB exactly",
        "rootCause": "Ratio Parts or Order Mixed Up — That AX and XB make up AB exactly was read as making AX the same as AB.",
        "remediation": "The two parts together do come to \\(21\\) cm; AX on its own is \\(12\\) cm of that, and the notion is there to tell you the whole exceeds either part."
      },
      {
        "misconceptionId": "G9-UNITS:d7-B",
        "description": "Chose AB falls short of AX: \\(9\\) cm out of a total \\(12\\) cm, with AB the stretch left beyond X",
        "rootCause": "Unit Conversion Error — At \\(12\\) cm to AB's \\(9\\) cm.",
        "remediation": "The notion was applied with the part and the whole exchanged, and AB was then read as the stretch left beyond X, which is XB at \\(9\\) cm. AB runs from A right through to B and is \\(12\\) cm + \\(9\\) cm = \\(21\\) cm, so it is AB that contains AX; AX is the part, and the comparison stands the wrong way round."
      },
      {
        "misconceptionId": "G9-RATIO:d7-D",
        "description": "Chose XB is greater than YX: \\(9\\) cm against \\(6\\) cm, as both are parts of AB",
        "rootCause": "Ratio Parts or Order Mixed Up — At \\(9\\) cm against \\(6\\) cm.",
        "remediation": "The notion was turned on two parts of one whole. Y is the midpoint of AX, so YX is \\(6\\) cm, and XB is \\(9\\) cm, which does make XB the longer of the two — but neither of them lies inside the other, and the notion sets a magnitude against a piece of itself, so what it delivers is AB greater than XB, while about XB against YX it says nothing."
      }
    ]
  },
  {
    "itemId": "d8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Verifying statements and finding counterexamples",
    "question": "Here is a claim: \"If a triangle has two equal angles, then all three of its angles are equal.\" Which of these figures breaks it?",
    "options": [
      {
        "text": "a triangle whose angles are \\(40\\)°, \\(70\\)° and \\(70\\)°",
        "correct": true,
        "feedback": "Correct. The figure has to be a triangle, it has to have two equal angles, and its three angles must not all be equal. The angles \\(40\\)°, \\(70\\)° and \\(70\\)° add to \\(180\\)°, so there is such a triangle; two of them are equal; and the third is \\(40\\)°, so they are not all equal. The claim is broken."
      },
      {
        "text": "a triangle whose angles are \\(60\\)°, \\(60\\)° and \\(60\\)°",
        "correct": false,
        "feedback": "Chose the triangle whose angles are \\(60\\)°, \\(60\\)° and \\(60\\)°. This figure does have two equal angles, so the claim applies to it — and all three of its angles are equal, which is what the claim predicts, so it is a case the claim gets right. A counterexample must agree with the condition and disagree with the conclusion.",
        "misconceptionId": "G9-AREA:d8-B"
      },
      {
        "text": "a figure whose angles are \\(0\\)°, \\(90\\)° and \\(90\\)°, in which the three corners lie on one straight line so that no triangle is enclosed",
        "correct": false,
        "feedback": "Chose the figure whose angles are \\(0\\)°, \\(90\\)° and \\(90\\)°, in which the three corners lie on one straight line so that no triangle is enclosed. The angles do add to \\(180\\)° and two of them are equal, but three points on a straight line enclose no triangle, so this is not a member of the class the claim is about. A counterexample has to be a genuine triangle.",
        "misconceptionId": "G9-AREA:d8-C"
      },
      {
        "text": "a quadrilateral whose angles are \\(90\\)°, \\(90\\)°, \\(100\\)° and \\(80\\)°",
        "correct": false,
        "feedback": "Chose the quadrilateral whose angles are \\(90\\)°, \\(90\\)°, \\(100\\)° and \\(80\\)°. It does have two equal angles without all of them being equal, which is why it looks promising, and its four angles add to \\(360\\)°, not \\(180\\)°. The claim is made about triangles, so a four-sided figure is not something it predicts anything about.",
        "misconceptionId": "G9-INCOMPLETE:d8-D"
      }
    ],
    "backward": "The angle sum of a triangle, from Stage 9 (S9-Ch5).",
    "forward": "The congruence and parallelogram proofs ahead, where a claim about every triangle has to be argued and not checked on one drawing.",
    "misconceptions": [
      {
        "misconceptionId": "G9-AREA:d8-B",
        "description": "Chose a triangle whose angles are \\(60\\)°, \\(60\\)° and \\(60\\)°",
        "rootCause": "Area Under a Graph Taken as the Wrong Shape — \\(60\\)° and \\(60\\)°.",
        "remediation": "This figure does have two equal angles, so the claim applies to it — and all three of its angles are equal, which is what the claim predicts, so it is a case the claim gets right. A counterexample must agree with the condition and disagree with the conclusion."
      },
      {
        "misconceptionId": "G9-AREA:d8-C",
        "description": "Chose a figure whose angles are \\(0\\)°, \\(90\\)° and \\(90\\)°, in which the three corners lie on one straight line so that no triangle is enclosed",
        "rootCause": "Area Under a Graph Taken as the Wrong Shape — \\(90\\)° and \\(90\\)°, in which the three corners lie on one straight line so that no triangle is enclosed.",
        "remediation": "The angles do add to \\(180\\)° and two of them are equal, but three points on a straight line enclose no triangle, so this is not a member of the class the claim is about. A counterexample has to be a genuine triangle."
      },
      {
        "misconceptionId": "G9-INCOMPLETE:d8-D",
        "description": "Chose a quadrilateral whose angles are \\(90\\)°, \\(90\\)°, \\(100\\)° and \\(80\\)°",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — \\(90\\)°, \\(100\\)° and \\(80\\)°.",
        "remediation": "It does have two equal angles without all of them being equal, which is why it looks promising, and its four angles add to \\(360\\)°, not \\(180\\)°. The claim is made about triangles, so a four-sided figure is not something it predicts anything about."
      }
    ]
  },
  {
    "itemId": "d9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "The fifth postulate and its equivalent forms; what depends on it",
    "question": "On the surface of a sphere, take the \"straight lines\" to be the great circles. Any two great circles cross, so through a point not on a given great circle there is no great circle that misses it, and the fifth postulate fails here. A triangle made of three great-circle arcs can have three right angles. Which of these follows?",
    "options": [
      {
        "text": "The angle sum of a triangle is still \\(180\\) degrees here, so the triangle with three right angles may well have been built from arcs that are not really straight lines, since an arc bending round a sphere could hardly count as straight",
        "correct": false,
        "feedback": "Chose keeping the angle sum at \\(180\\) degrees. The arcs have been rejected to save the sum. A great circle is the straightest path there is on a sphere, which is why it plays the part of a line, and the triangle with three right angles can be seen between the equator and two meridians. The sum is what gives way, not the arcs.",
        "misconceptionId": "G9-RATIO:d9-A"
      },
      {
        "text": "The angle sum of a triangle is not two right angles here, since the triangle described has three, so results reached through the angle sum go with it, while vertically opposite angles are equal wherever two great circles cross",
        "correct": true,
        "feedback": "Correct. The stated triangle has an angle sum of three right angles, so the Euclidean value is gone. Anything whose proof ran through the angle sum is therefore not available here. Vertically opposite angles are a different matter: Euclid reaches their equality from the two angles a straight line makes at a point on it, with no angle sum and no parallel entering the proof, so it can be read off wherever two great circles cross. That is how a geometry can lose the angle sum without losing every result that held in the plane."
      },
      {
        "text": "The only change is that no parallels exist: every proposition of the Elements holds as it does in the plane, Proposition \\(32\\) and the angle sum of \\(180\\) degrees among them, because the postulate governs parallels and nothing beyond them",
        "correct": false,
        "feedback": "Chose that only the count of parallels changes, with Proposition \\(32\\) left standing. The count of parallels is not a loose end: Proposition \\(29\\), and the angle sum that comes from it at Proposition \\(32\\), are proved from the fifth postulate, so they fall with it. The triangle given in the question, with its three right angles, is a case where the angle sum has already failed.",
        "misconceptionId": "G9-INCOMPLETE:d9-C"
      },
      {
        "text": "Nothing proved in the Elements holds here, because every one of the propositions from Proposition \\(1\\) onwards is built on the five postulates taken together, and one of the five has gone, so the whole of Book I falls with it",
        "correct": false,
        "feedback": "Chose that nothing survives. The sweep is too wide. Proposition \\(15\\), that vertically opposite angles are equal, is got from the angles at a point on a straight line and from nothing else, and it can be checked at any crossing of two great circles, so Book I does not fall as one block. Counting off the whole of the first \\(28\\) as safe would be the opposite error, because the sphere takes away more than the fifth postulate: many great circles run through the north and south poles, so the first postulate, that one straight line joins two points, gives way here as well.",
        "misconceptionId": "G9-PARTIAL:d9-D"
      }
    ],
    "backward": "The angle sum of a triangle as a known value, from Stage 9 (S9-Ch7).",
    "forward": "Chapter 12, where a result has to be traced back to the fact it depends on before it can be used.",
    "misconceptions": [
      {
        "misconceptionId": "G9-RATIO:d9-A",
        "description": "Chose The angle sum of a triangle is still \\(180\\) degrees here, so the triangle with three right angles may well have been built from arcs that are not really straight lines, since an arc bending round a sphere could hardly count as straight",
        "rootCause": "Ratio Parts or Order Mixed Up — The arcs have been rejected to save the sum.",
        "remediation": "A great circle is the straightest path there is on a sphere, which is why it plays the part of a line, and the triangle with three right angles can be seen between the equator and two meridians. The sum is what gives way, not the arcs."
      },
      {
        "misconceptionId": "G9-INCOMPLETE:d9-C",
        "description": "Chose The only change is that no parallels exist: every proposition of the Elements holds as it does in the plane, Proposition \\(32\\) and the angle sum of \\(180\\) degrees among them, because the postulate governs parallels and nothing beyond them",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — With Proposition \\(32\\) left standing.",
        "remediation": "The count of parallels is not a loose end: Proposition \\(29\\), and the angle sum that comes from it at Proposition \\(32\\), are proved from the fifth postulate, so they fall with it. The triangle given in the question, with its three right angles, is a case where the angle sum has already failed."
      },
      {
        "misconceptionId": "G9-PARTIAL:d9-D",
        "description": "Chose Nothing proved in the Elements holds here, because every one of the propositions from Proposition \\(1\\) onwards is built on the five postulates taken together, and one of the five has gone, so the whole of Book I falls with it",
        "rootCause": "Partial Operation Applied (Brackets Not Respected) — The sweep is too wide.",
        "remediation": "Proposition \\(15\\), that vertically opposite angles are equal, is got from the angles at a point on a straight line and from nothing else, and it can be checked at any crossing of two great circles, so Book I does not fall as one block. Counting off the whole of the first \\(28\\) as safe would be the opposite error, because the sphere takes away more than the fifth postulate: many great circles run through the north and south poles, so the first postulate, that one straight line joins two points, gives way here as well."
      }
    ]
  },
  {
    "itemId": "d10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Inductive and deductive reasoning; theorems, conjectures and axioms",
    "question": "This has been proved: for every positive whole number \\(n\\), the number \\(n^{3} − n\\) is a multiple of \\(6\\). The argument is that \\(n^{3} − n = (n − 1)n(n + 1)\\), and among any three whole numbers in a row one is a multiple of \\(3\\) and at least one is even. Which generalisation does that same argument support?",
    "options": [
      {
        "text": "For every positive whole number \\(n\\), the number \\(n^{3} − n\\) is a multiple of \\(12\\), because three whole numbers in a row hold both \\(3\\) and \\(4\\) among their factors, as \\(3 × 4 × 5 = 60 = 12 × 5\\) shows",
        "correct": false,
        "feedback": "Chose the multiple of \\(12\\), with \\(3 × 4 × 5 = 60 = 12 × 5\\) behind it. That instance does carry a factor \\(4\\), and it alters what is being claimed rather than who it is claimed about; the new claim is false, since \\(n = 2\\) gives \\(8 − 2 = 6\\), which is not a multiple of \\(12\\). Three numbers in a row need not include a multiple of \\(4\\).",
        "misconceptionId": "G9-WRONGQ:d10-A"
      },
      {
        "text": "For any three whole numbers at all, the product is a multiple of \\(6\\), because one of three whole numbers is a multiple of \\(3\\) and one of them is even, as \\(4 × 9 × 10 = 360\\) shows",
        "correct": false,
        "feedback": "Chose the version about any three whole numbers, with \\(4 × 9 × 10 = 360\\) behind it. Those three are not in a row, and their product is a multiple of \\(6\\) by luck: the argument needs the three numbers to be consecutive, since that is what forces one of them to be a multiple of \\(3\\) and one of them to be even. Drop the condition and \\(1 × 1 × 1 = 1\\) breaks the claim at once.",
        "misconceptionId": "G9-NUMSET:d10-B"
      },
      {
        "text": "For every number \\(n\\), whole or fractional, \\(n^{3} − n\\) is a multiple of \\(6\\), because \\(n^{3} − n = (n − 1)n(n + 1)\\) whatever \\(n\\) is, and at \\(n = 4\\) that product is \\(3 × 4 × 5 = 60\\)",
        "correct": false,
        "feedback": "Chose the widening to fractions, supported at \\(n = 4\\). The factorising does carry over, and \\(n = 4\\) is a whole number, so the case quoted is not one of the new ones; being a multiple of \\(6\\) stops meaning what it meant once \\(n\\) need not be whole, and \\(n = \\frac{1}{2}\\) gives \\(\\frac{1}{8} − \\frac{1}{2} = −\\frac{3}{8}\\), which is not \\(6\\) times a whole number. A domain may be widened only as far as the argument's own facts reach.",
        "misconceptionId": "G9-NUMSET:d10-C"
      },
      {
        "text": "For every whole number \\(n\\), positive, negative or zero, \\(n^{3} − n\\) is a multiple of \\(6\\), because among any three whole numbers in a row one is a multiple of \\(3\\) and at least one is even",
        "correct": true,
        "feedback": "Correct. The argument uses two things only: that \\(n^{3} − n\\) is the product of the three whole numbers \\(n − 1\\), \\(n\\) and \\(n + 1\\), and that three whole numbers in a row always include a multiple of \\(3\\) and a multiple of \\(2\\). Both hold when \\(n\\) is negative and when \\(n\\) is \\(0\\), so the domain widens to all the whole numbers without a word of the argument changing; \\(n = −3\\) gives \\(−24\\), which is \\(6 × (−4)\\)."
      }
    ],
    "backward": "Multiples and factors of whole numbers in a row, from Chapter 1 (Ch1).",
    "forward": "Used wherever a proved result has to be checked against the conditions its own proof needed.",
    "misconceptions": [
      {
        "misconceptionId": "G9-WRONGQ:d10-A",
        "description": "Chose For every positive whole number \\(n\\), the number \\(n^{3} − n\\) is a multiple of \\(12\\), because three whole numbers in a row hold both \\(3\\) and \\(4\\) among their factors, as \\(3 × 4 × 5 = 60 = 12 × 5\\) shows",
        "rootCause": "Wrong Value Reported — With \\(3 × 4 × 5 = 60 = 12 × 5\\) behind it.",
        "remediation": "That instance does carry a factor \\(4\\), and it alters what is being claimed rather than who it is claimed about; the new claim is false, since \\(n = 2\\) gives \\(8 − 2 = 6\\), which is not a multiple of \\(12\\). Three numbers in a row need not include a multiple of \\(4\\)."
      },
      {
        "misconceptionId": "G9-NUMSET:d10-B",
        "description": "Chose For any three whole numbers at all, the product is a multiple of \\(6\\), because one of three whole numbers is a multiple of \\(3\\) and one of them is even, as \\(4 × 9 × 10 = 360\\) shows",
        "rootCause": "Number Set Classification Confused — With \\(4 × 9 × 10 = 360\\) behind it.",
        "remediation": "Those three are not in a row, and their product is a multiple of \\(6\\) by luck: the argument needs the three numbers to be consecutive, since that is what forces one of them to be a multiple of \\(3\\) and one of them to be even. Drop the condition and \\(1 × 1 × 1 = 1\\) breaks the claim at once."
      },
      {
        "misconceptionId": "G9-NUMSET:d10-C",
        "description": "Chose For every number \\(n\\), whole or fractional, \\(n^{3} − n\\) is a multiple of \\(6\\), because \\(n^{3} − n = (n − 1)n(n + 1)\\) whatever \\(n\\) is, and at \\(n = 4\\) that product is \\(3 × 4 × 5 = 60\\)",
        "rootCause": "Number Set Classification Confused — Supported at \\(n = 4\\).",
        "remediation": "The factorising does carry over, and \\(n = 4\\) is a whole number, so the case quoted is not one of the new ones; being a multiple of \\(6\\) stops meaning what it meant once \\(n\\) need not be whole, and \\(n = \\frac{1}{2}\\) gives \\(\\frac{1}{8} − \\frac{1}{2} = −\\frac{3}{8}\\), which is not \\(6\\) times a whole number. A domain may be widened only as far as the argument's own facts reach."
      }
    ]
  },
  {
    "itemId": "d11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Statements: always true, sometimes true, false; quantifiers, converse, contrapositive",
    "question": "Two statements: \\((x + 4)(x − 4) = x^{2} − 16\\), and \\((x + 4)(x − 4) = 9\\). Which of them is true for every value of \\(x\\), and what is the solution set of the other?",
    "options": [
      {
        "text": "The first is true for every value of \\(x\\); the second holds only for \\(x = 5\\) and \\(x = −5\\), since \\(x^{2} − 16 = 9\\) gives \\(x^{2} = 25\\)",
        "correct": true,
        "feedback": "Correct. Expanding gives \\((x + 4)(x − 4) = x^{2} − 4x + 4x − 16 = x^{2} − 16\\), so the first statement is an equality between two ways of writing one expression and is true for every value of \\(x\\); the second then reads \\(x^{2} − 16 = 9\\), so \\(x^{2} = 25\\), and the numbers whose square is \\(25\\) are \\(5\\) and \\(−5\\), which together are its solution set."
      },
      {
        "text": "Each holds only for particular values: the first holds at \\(x = 5\\), where both sides come to \\(9\\), and the second holds at \\(x = 5\\) too",
        "correct": false,
        "feedback": "Chose Each holds only for particular values: the first holds at \\(x = 5\\), where both sides come to \\(9\\), and the second holds at \\(x = 5\\) too. Both sides really do come to \\(9\\) at \\(x = 5\\) — but a letter in a statement does not by itself make it a condition: the first comes out true for whatever number \\(x\\) stands for, because the two middle terms of the expansion add to zero, and it is the second that singles out particular values.",
        "misconceptionId": "G9-MIDDLE:d11-B"
      },
      {
        "text": "Both are true for every value of \\(x\\), since expanding the left-hand side gives \\(x^{2} − 16\\) in each case, whatever \\(x\\) stands for",
        "correct": false,
        "feedback": "Chose Both are true for every value of \\(x\\), since expanding the left-hand side gives \\(x^{2} − 16\\) in each case, whatever \\(x\\) stands for. The expansion is right, and the left-hand sides are the same both times — but the second statement then reads \\(x^{2} − 16 = 9\\), which is a condition on \\(x\\) rather than an equality holding whatever \\(x\\) is; only \\(5\\) and \\(−5\\) satisfy it.",
        "misconceptionId": "G9-WRONGQ:d11-C"
      },
      {
        "text": "The first is true for every value of \\(x\\); the second holds only for \\(x = 5\\)",
        "correct": false,
        "feedback": "Chose The first is true for every value of \\(x\\); the second holds only for \\(x = 5\\). The first is judged rightly, and \\(x = 5\\) does satisfy the second, since \\(9 × 1 = 9\\) — but \\(x^{2} = 25\\) has a second solution, because \\((−5)^{2}\\) is also \\(25\\), and the solution set is complete only with \\(−5\\) in it.",
        "misconceptionId": "G9-INCOMPLETE:d11-D"
      }
    ],
    "backward": "Multiplying out a pair of brackets, from Chapter 2 (Ch2).",
    "forward": "The later proofs where an expression is rewritten and the rewriting has to hold for every value, not only for the one being tested.",
    "misconceptions": [
      {
        "misconceptionId": "G9-MIDDLE:d11-B",
        "description": "Chose Each holds only for particular values: the first holds at \\(x = 5\\), where both sides come to \\(9\\), and the second holds at \\(x = 5\\) too",
        "rootCause": "Cross Term Lost When Expanding Brackets — Both sides really do come to \\(9\\) at \\(x = 5\\) — but a letter in a statement does not by itself make it a condition: the first comes out true for whatever number \\(x\\) stands for, because the two middle terms of the expansion add to zero, and it is the second that singles out particular values.",
        "remediation": "(a + b)² = a² + 2ab + b²: expand (a + b)(a + b) so the middle term is not lost."
      },
      {
        "misconceptionId": "G9-WRONGQ:d11-C",
        "description": "Chose Both are true for every value of \\(x\\), since expanding the left-hand side gives \\(x^{2} − 16\\) in each case, whatever \\(x\\) stands for",
        "rootCause": "Wrong Value Reported — The expansion is right, and the left-hand sides are the same both times — but the second statement then reads \\(x^{2} − 16 = 9\\), which is a condition on \\(x\\) rather than an equality holding whatever \\(x\\) is; only \\(5\\) and \\(−5\\) satisfy it.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G9-INCOMPLETE:d11-D",
        "description": "Chose The first is true for every value of \\(x\\); the second holds only for \\(x = 5\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — The first is judged rightly, and \\(x = 5\\) does satisfy the second, since \\(9 × 1 = 9\\) — but \\(x^{2} = 25\\) has a second solution, because \\((−5)^{2}\\) is also \\(25\\), and the solution set is complete only with \\(−5\\) in it.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "d12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Checking a short proof",
    "question": "Given: a and b are numbers with \\(a = b\\), and \\(a = 1\\). A student argues: \\((1)\\) \\(a^{2} = ab\\), multiplying each side of \\(a = b\\) by a. \\((2)\\) \\(a^{2} − b^{2} = ab − b^{2}\\), taking b² from each side. \\((3)\\) \\((a + b)(a − b) = b(a − b)\\), factorising each side. \\((4)\\) \\(a + b = b\\), dividing each side by \\(a − b\\). \\((5)\\) So \\(1 + 1 = 1\\), that is \\(2 = 1\\), putting \\(a = 1\\) and \\(b = 1\\) into line \\((4)\\). Which line cannot be made, and why?",
    "options": [
      {
        "text": "Line \\(1\\), where one a is swapped for a b inside the product, and one letter may not be exchanged for another in the middle of a product",
        "correct": false,
        "feedback": "Chose Line \\(1\\). The swap is allowed: a and b are given as equal, so an a may be replaced by a b anywhere, and \\(a × a = a × b\\) follows from multiplying both sides of \\(a = b\\) by a. Nothing is wrong at line \\((1)\\).",
        "misconceptionId": "G9-REARRANGE:d12-A"
      },
      {
        "text": "Line \\(2\\), where b² is taken from both sides, and \\(a^{2} − b^{2}\\) is not what that subtraction leaves on the left-hand side",
        "correct": false,
        "feedback": "Chose Line \\(2\\). Taking the same quantity from two equal quantities leaves them equal, so from \\(a^{2} = ab\\) we do get \\(a^{2} − b^{2} = ab − b^{2}\\); the subtraction is exact and the two sides are still equal. The line to look at is the one that divides.",
        "misconceptionId": "G9-WRONGOP:d12-B"
      },
      {
        "text": "Line \\(4\\), where each side is divided by \\(a − b\\), and \\(a − b\\) is \\(0\\) because \\(a = b\\), so that division cannot be carried out at all",
        "correct": true,
        "feedback": "Correct. Lines \\((1)\\), \\((2)\\) and \\((3)\\) are sound, and line \\((5)\\) only substitutes the given value. Line \\((4)\\) divides both sides by \\(a − b\\), and the Given says \\(a = b\\), which makes \\(a − b\\) equal to \\(0\\); division by \\(0\\) is not defined, so line \\((4)\\) is not a step at all, and everything after it carries the damage."
      },
      {
        "text": "Line \\(5\\), which states that \\(2 = 1\\), and the line that states something false must be the line that has gone wrong",
        "correct": false,
        "feedback": "Chose Line \\(5\\). Line \\((5)\\) is where the falsehood becomes visible, and that is worth noticing — but all line \\((5)\\) does is put \\(a = 1\\) and \\(b = 1\\) into line \\((4)\\), which is a legitimate substitution. The false statement was already there, in line \\((4)\\), before any numbers went in.",
        "misconceptionId": "G9-OTHER:d12-D"
      }
    ],
    "backward": "Factorising a difference of two squares, from Chapter 6 (Ch6).",
    "forward": "Later work where an expression must be shown to be non-zero before anything is divided by it.",
    "misconceptions": [
      {
        "misconceptionId": "G9-REARRANGE:d12-A",
        "description": "Chose Line \\(1\\), where one a is swapped for a b inside the product, and one letter may not be exchanged for another in the middle of a product",
        "rootCause": "Inverse Operations Applied in Wrong Order — The swap is allowed: a and b are given as equal, so an a may be replaced by a b anywhere, and \\(a × a = a × b\\) follows from multiplying both sides of \\(a = b\\) by a.",
        "remediation": "Nothing is wrong at line \\((1)\\)."
      },
      {
        "misconceptionId": "G9-WRONGOP:d12-B",
        "description": "Chose Line \\(2\\), where b² is taken from both sides, and \\(a^{2} − b^{2}\\) is not what that subtraction leaves on the left-hand side",
        "rootCause": "Wrong Operation Substituted — Taking the same quantity from two equal quantities leaves them equal, so from \\(a^{2} = ab\\) we do get \\(a^{2} − b^{2} = ab − b^{2}\\); the subtraction is exact and the two sides are still equal.",
        "remediation": "The line to look at is the one that divides."
      },
      {
        "misconceptionId": "G9-OTHER:d12-D",
        "description": "Chose Line \\(5\\), which states that \\(2 = 1\\), and the line that states something false must be the line that has gone wrong",
        "rootCause": "Not Yet Grouped (Grade 9) — Line \\((5)\\) is where the falsehood becomes visible, and that is worth noticing — but all line \\((5)\\) does is put \\(a = 1\\) and \\(b = 1\\) into line \\((4)\\), which is a legitimate substitution.",
        "remediation": "The false statement was already there, in line \\((4)\\), before any numbers went in."
      }
    ]
  },
  {
    "itemId": "d13",
    "order": 13,
    "cluster": "C1",
    "clusterName": "Euclid's framework: definitions, postulates, common notions, and what each one justifies",
    "question": "Lines m and \\(n\\) lie in one plane and a transversal t crosses m at P and \\(n\\) at Q. A student writes these five statements, in this order. \\((1)\\) Two lines of one plane that never meet, however far they are produced, are called parallel. \\((2)\\) If a transversal crosses two lines of one plane and makes a pair of corresponding angles equal, then those two lines never meet, however far they are produced. \\((3)\\) The corresponding angles at P and at Q are both \\(63\\)°. \\((4)\\) So m and \\(n\\) never meet, however far they are produced. \\((5)\\) So m and \\(n\\) are parallel. Which statement is assumed rather than deduced, and what follows from that?",
    "options": [
      {
        "text": "\\((2)\\), because nothing in the list argues for it while \\((4)\\) and \\((5)\\) are both drawn from it, so the conclusion stands only as far as \\((2)\\) is granted",
        "correct": true,
        "feedback": "Correct. Trace what rests on what: \\((3)\\) is read off the figure, \\((4)\\) comes from \\((2)\\) and \\((3)\\) together, and \\((5)\\) comes from \\((4)\\) with the definition in \\((1)\\). That leaves \\((2)\\): no line of this list argues for it. It is a theorem of the Elements — Proposition \\(28\\), which Euclid reaches without calling on the fifth postulate — so it is not an article of faith; but that proof is nowhere on the page, and what the question asks is what this argument assumes, so here \\((2)\\) is granted rather than shown, and \\((4)\\) and \\((5)\\) hold exactly as far as it is granted and no further. A statement can be provable in the Elements and still be unsupported by the particular lines in front of you."
      },
      {
        "text": "\\((1)\\), because the list never argues for it, and \\((2)\\), \\((3)\\), \\((4)\\) and \\((5)\\) all stand after it, so each depends on \\((1)\\) being granted",
        "correct": false,
        "feedback": "Chose \\((1)\\), counting \\((2)\\), \\((3)\\), \\((4)\\) and \\((5)\\) as all resting on it. A definition was taken for an assumption. \\((1)\\) fixes what the word \"parallel\" is to mean and asserts nothing whatever about m and \\(n\\); take it away and \\((5)\\) loses its name for the conclusion, while \\((2)\\), \\((3)\\) and \\((4)\\) stand exactly as they did. An assumption is a statement the argument uses as true without support.",
        "misconceptionId": "G9-COUNT:d13-B"
      },
      {
        "text": "\\((4)\\), because it says m and \\(n\\) never meet although neither was followed out beyond the \\(63\\)° angles at P and Q, so \\((4)\\) and \\((5)\\) rest on trust",
        "correct": false,
        "feedback": "Chose \\((4)\\), on the ground that m and \\(n\\) were never followed out beyond P and Q. A statement nobody could check by following two lines out for ever was taken to be assumed. \\((4)\\) is in fact argued for: the \\(63\\)° corresponding angles of \\((3)\\), put through \\((2)\\), yield it, which is why it opens with \"so\".",
        "misconceptionId": "G9-OTHER:d13-C"
      },
      {
        "text": "\\((5)\\), because it is where the argument ends, and \\((1)\\), \\((2)\\), \\((3)\\) and \\((4)\\) are steps towards it, so the last line is what it assumed all along",
        "correct": false,
        "feedback": "Chose \\((5)\\), with \\((1)\\), \\((2)\\), \\((3)\\) and \\((4)\\) read as steps towards it. The end of the argument was treated as its starting assumption. \\((5)\\) is drawn from \\((4)\\) together with the definition in \\((1)\\); what an argument assumes sits where nothing supports it, and that place is further up the list.",
        "misconceptionId": "G9-OTHER:d13-D"
      }
    ],
    "backward": "Corresponding angles made by a transversal crossing two lines, from Stage 9 (S9-Ch5).",
    "forward": "Chapter 12, where the angle facts for parallel lines are used with the assumption behind them named.",
    "misconceptions": [
      {
        "misconceptionId": "G9-COUNT:d13-B",
        "description": "Chose \\((1)\\), because the list never argues for it, and \\((2)\\), \\((3)\\), \\((4)\\) and \\((5)\\) all stand after it, so each depends on \\((1)\\) being granted",
        "rootCause": "Counting Off-By-One — Counting \\((2)\\), \\((3)\\), \\((4)\\) and \\((5)\\) as all resting on it.",
        "remediation": "A definition was taken for an assumption. \\((1)\\) fixes what the word \"parallel\" is to mean and asserts nothing whatever about m and \\(n\\); take it away and \\((5)\\) loses its name for the conclusion, while \\((2)\\), \\((3)\\) and \\((4)\\) stand exactly as they did. An assumption is a statement the argument uses as true without support."
      },
      {
        "misconceptionId": "G9-OTHER:d13-C",
        "description": "Chose \\((4)\\), because it says m and \\(n\\) never meet although neither was followed out beyond the \\(63\\)° angles at P and Q, so \\((4)\\) and \\((5)\\) rest on trust",
        "rootCause": "Not Yet Grouped (Grade 9) — On the ground that m and \\(n\\) were never followed out beyond P and Q.",
        "remediation": "A statement nobody could check by following two lines out for ever was taken to be assumed. \\((4)\\) is in fact argued for: the \\(63\\)° corresponding angles of \\((3)\\), put through \\((2)\\), yield it, which is why it opens with \"so\"."
      },
      {
        "misconceptionId": "G9-OTHER:d13-D",
        "description": "Chose \\((5)\\), because it is where the argument ends, and \\((1)\\), \\((2)\\), \\((3)\\) and \\((4)\\) are steps towards it, so the last line is what it assumed all along",
        "rootCause": "Not Yet Grouped (Grade 9) — With \\((1)\\), \\((2)\\), \\((3)\\) and \\((4)\\) read as steps towards it.",
        "remediation": "The end of the argument was treated as its starting assumption. \\((5)\\) is drawn from \\((4)\\) together with the definition in \\((1)\\); what an argument assumes sits where nothing supports it, and that place is further up the list."
      }
    ]
  },
  {
    "itemId": "d14",
    "order": 14,
    "cluster": "C4",
    "clusterName": "Verifying statements and finding counterexamples",
    "question": "Ishaan claims that \\(n^{2} + n + 11\\) is a prime number for every positive integer \\(n\\). Where does his claim first fail?",
    "options": [
      {
        "text": "No value of \\(n\\) fails: \\(n = 1\\) to \\(5\\) give \\(13\\), \\(17\\), \\(23\\), \\(31\\) and \\(41\\), and every one of those is prime",
        "correct": false,
        "feedback": "Chose no value of \\(n\\) fails: \\(n = 1\\) to \\(5\\) give \\(13\\), \\(17\\), \\(23\\), \\(31\\) and \\(41\\), and every one of those is prime. The five values are worked out correctly and they are all prime, which is why the claim looks safe. Five cases cover five values of \\(n\\); carrying on to \\(n = 10\\) gives \\(121\\), which is \\(11 × 11\\).",
        "misconceptionId": "G9-OTHER:d14-A"
      },
      {
        "text": "\\(n = 9\\), which gives \\(100\\), and \\(100 = 10 × 10\\), so the value is not prime",
        "correct": false,
        "feedback": "Chose \\(n = 9\\), which gives \\(100\\), and \\(100 = 10 × 10\\), so the value is not prime. At \\(n = 9\\) the expression gives \\(81 + 9 + 11 = 101\\), not \\(100\\), and \\(101\\) is prime, so \\(n = 9\\) is a case the claim survives. Add the three parts again before judging the value.",
        "misconceptionId": "G9-RATIO:d14-B"
      },
      {
        "text": "\\(n = 10\\), which gives \\(121\\), and \\(121 = 11 × 11\\), so the value is not prime",
        "correct": true,
        "feedback": "Correct. Taking the values in order, \\(n = 1\\) to \\(9\\) give \\(13\\), \\(17\\), \\(23\\), \\(31\\), \\(41\\), \\(53\\), \\(67\\), \\(83\\) and \\(101\\), and each of those is prime, so nothing before \\(n = 10\\) fails. At \\(n = 10\\) the value is \\(100 + 10 + 11 = 121\\), and \\(121 = 11 × 11\\), so it is not prime. The claim first fails at \\(n = 10\\)."
      },
      {
        "text": "\\(n = 11\\), which gives \\(143\\), and \\(143 = 11 × 13\\), so the value is not prime",
        "correct": false,
        "feedback": "Chose \\(n = 11\\), which gives \\(143\\), and \\(143 = 11 × 13\\), so the value is not prime. This is right as far as it goes: at \\(n = 11\\) the value is \\(143\\) and \\(143\\) is composite. It is not the first failure, though, because \\(n = 10\\) already gives \\(121\\), and \\(10\\) comes before \\(11\\).",
        "misconceptionId": "G9-OTHER:d14-D"
      }
    ],
    "backward": "Substituting into a quadratic expression, from Chapter 2 (Ch2).",
    "forward": "The later work where a formula claimed to behave the same way for every \\(n\\) has to be justified rather than trusted after a good run.",
    "misconceptions": [
      {
        "misconceptionId": "G9-OTHER:d14-A",
        "description": "Chose No value of \\(n\\) fails: \\(n = 1\\) to \\(5\\) give \\(13\\), \\(17\\), \\(23\\), \\(31\\) and \\(41\\), and every one of those is prime",
        "rootCause": "Not Yet Grouped (Grade 9) — \\(17\\), \\(23\\), \\(31\\) and \\(41\\), and every one of those is prime.",
        "remediation": "The five values are worked out correctly and they are all prime, which is why the claim looks safe. Five cases cover five values of \\(n\\); carrying on to \\(n = 10\\) gives \\(121\\), which is \\(11 × 11\\)."
      },
      {
        "misconceptionId": "G9-RATIO:d14-B",
        "description": "Chose \\(n = 9\\), which gives \\(100\\), and \\(100 = 10 × 10\\), so the value is not prime",
        "rootCause": "Ratio Parts or Order Mixed Up — At \\(n = 9\\) the expression gives \\(81 + 9 + 11 = 101\\), not \\(100\\), and \\(101\\) is prime, so \\(n = 9\\) is a case the claim survives.",
        "remediation": "Add the three parts again before judging the value."
      },
      {
        "misconceptionId": "G9-OTHER:d14-D",
        "description": "Chose \\(n = 11\\), which gives \\(143\\), and \\(143 = 11 × 13\\), so the value is not prime",
        "rootCause": "Not Yet Grouped (Grade 9) — This is right as far as it goes: at \\(n = 11\\) the value is \\(143\\) and \\(143\\) is composite.",
        "remediation": "It is not the first failure, though, because \\(n = 10\\) already gives \\(121\\), and \\(10\\) comes before \\(11\\)."
      }
    ]
  },
  {
    "itemId": "d15",
    "order": 15,
    "cluster": "C2",
    "clusterName": "The fifth postulate and its equivalent forms; what depends on it",
    "question": "Two straight roads AB and CD run parallel, and a straight path crosses AB at P and CD at Q and continues to R beyond Q, so that P, Q and R lie in that order on the path. A and C lie on one side of the path, B and D on the other. Angle APQ, between PA and PQ, is \\(85\\) degrees. Find angle DQR, between QD and QR, and name the fact that carries the angle from the first road across to the second.",
    "options": [
      {
        "text": "\\(95\\) degrees, carried across by corresponding angles: angle APQ and angle DQP are corresponding angles and so equal, which makes angle DQP \\(85\\) degrees and leaves angle DQR as \\(95\\) degrees",
        "correct": false,
        "feedback": "Chose corresponding angles for the crossing step. The \\(95\\) degrees is right and so is the equality used to get there, but the pair has been named wrongly. A corresponding pair sits on the same side of the path with one angle inside the two roads and one outside; angle APQ and angle DQP are both inside the roads and on opposite sides of the path, which makes them alternate.",
        "misconceptionId": "G9-SIMULT:d15-A"
      },
      {
        "text": "\\(95\\) degrees, carried across by alternate angles: angle APQ and angle DQP are alternate angles and so equal, which makes angle DQP \\(85\\) degrees and angle DQR \\(95\\) degrees",
        "correct": true,
        "feedback": "Correct. A and D lie on opposite sides of the path and both angles are between the two roads, so angle APQ and angle DQP are an alternate pair and angle DQP is \\(85\\) degrees. Then QP and QR are opposite parts of one straight path, so angle DQP and angle DQR together make two right angles, giving angle DQR = \\(180\\) - \\(85 = 95\\) degrees."
      },
      {
        "text": "\\(85\\) degrees, carried across by alternate angles: angle BPQ is \\(95\\) degrees and angle DQP is alternate to it and so \\(95\\) degrees as well, which leaves angle DQR as the supplement, \\(85\\) degrees",
        "correct": false,
        "feedback": "Chose \\(85\\) degrees by calling angle BPQ and angle DQP alternate. Angle BPQ and angle DQP both lie on the side of the path where B and D are, so they are the interior angles on the same side and total two right angles rather than being equal. Taking them as equal puts \\(95\\) degrees at Q instead of \\(85\\), and the final answer comes out as the supplement of the right one.",
        "misconceptionId": "G9-WRONGQ:d15-C"
      },
      {
        "text": "\\(90\\) degrees, carried across by the full turn at Q: the path and the road make four angles at Q which add to \\(360\\) degrees, and angle DQR is one of those four, so it is a quarter of the turn",
        "correct": false,
        "feedback": "Chose \\(90\\) degrees from a quarter of the full turn at Q. The angles at Q do come to \\(360\\) degrees, but the four quarters are equal only if the path meets the road at right angles, and the question grants no such thing. The \\(85\\) degrees at P is what sets the sizes: angle DQP is alternate to it and so \\(85\\) degrees, which leaves \\(180\\) - \\(85 = 95\\) degrees for angle DQR.",
        "misconceptionId": "G9-INCOMPLETE:d15-D"
      }
    ],
    "backward": "The alternate-angle pair and the angles on a straight line, from Stage 9 (S9-Ch5).",
    "forward": "Chapter 12, where an answer of this kind earns its marks only with the fact named at each step.",
    "misconceptions": [
      {
        "misconceptionId": "G9-SIMULT:d15-A",
        "description": "Chose \\(95\\) degrees, carried across by corresponding angles: angle APQ and angle DQP are corresponding angles and so equal, which makes angle DQP \\(85\\) degrees and leaves angle DQR as \\(95\\) degrees",
        "rootCause": "Simultaneous Equations Substitution Error — The \\(95\\) degrees is right and so is the equality used to get there, but the pair has been named wrongly.",
        "remediation": "A corresponding pair sits on the same side of the path with one angle inside the two roads and one outside; angle APQ and angle DQP are both inside the roads and on opposite sides of the path, which makes them alternate."
      },
      {
        "misconceptionId": "G9-WRONGQ:d15-C",
        "description": "Chose \\(85\\) degrees, carried across by alternate angles: angle BPQ is \\(95\\) degrees and angle DQP is alternate to it and so \\(95\\) degrees as well, which leaves angle DQR as the supplement, \\(85\\) degrees",
        "rootCause": "Wrong Value Reported — Angle BPQ and angle DQP both lie on the side of the path where B and D are, so they are the interior angles on the same side and total two right angles rather than being equal.",
        "remediation": "Taking them as equal puts \\(95\\) degrees at Q instead of \\(85\\), and the final answer comes out as the supplement of the right one."
      },
      {
        "misconceptionId": "G9-INCOMPLETE:d15-D",
        "description": "Chose \\(90\\) degrees, carried across by the full turn at Q: the path and the road make four angles at Q which add to \\(360\\) degrees, and angle DQR is one of those four, so it is a quarter of the turn",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — The angles at Q do come to \\(360\\) degrees, but the four quarters are equal only if the path meets the road at right angles, and the question grants no such thing.",
        "remediation": "The \\(85\\) degrees at P is what sets the sizes: angle DQP is alternate to it and so \\(85\\) degrees, which leaves \\(180\\) - \\(85 = 95\\) degrees for angle DQR."
      }
    ]
  },
  {
    "itemId": "d16",
    "order": 16,
    "cluster": "C5",
    "clusterName": "Inductive and deductive reasoning; theorems, conjectures and axioms",
    "question": "A sequence is defined as follows: it starts at \\(5\\), and each term after the first is \\(6\\) more than the term before. A student argues: \\((1)\\) Putting \\(n = 1\\), \\(2\\), \\(3\\) and \\(4\\) into \\(6n − 1\\) gives \\(5\\), \\(11\\), \\(17\\) and \\(23\\). \\((2)\\) Those four values are the sequence's first four terms, so \\(6n − 1\\) looks like the rule for every term. \\((3)\\) The sequence starts at \\(5\\) and adds \\(6\\) each time, so the term in position \\(n\\) is \\(5 + 6(n − 1)\\), which equals \\(6n − 1\\) for every \\(n\\). How should the three steps be labelled?",
    "options": [
      {
        "text": "\\((1)\\) deductive, because the four values follow from substituting into \\(6n − 1\\); \\((2)\\) deductive, because \\(5\\), \\(11\\), \\(17\\) and \\(23\\) really are the first four terms; \\((3)\\) deductive, because \\(5 + 6(n − 1)\\) comes from the definition",
        "correct": false,
        "feedback": "Chose all three steps as deductive, with step \\(2\\) resting on \\(5\\), \\(11\\), \\(17\\) and \\(23\\). Steps \\(1\\) and \\(3\\) are deductive, and step \\(2\\) is where the argument leaps: those four agreeing values do not force the fifth, and a claim about every term does not follow from four of them however carefully they are checked.",
        "misconceptionId": "G9-PARTIAL:d16-A"
      },
      {
        "text": "\\((1)\\) inductive, because it works through the cases \\(n = 1\\), \\(2\\), \\(3\\) and \\(4\\) one at a time; \\((2)\\) inductive, because the match on \\(5\\), \\(11\\), \\(17\\) and \\(23\\) is read as the rule for every term of the sequence; \\((3)\\) inductive, because \\(5 + 6(n − 1)\\) is still about the terms already listed",
        "correct": false,
        "feedback": "Chose all three steps as inductive, step \\(1\\) included at \\(n = 1\\), \\(2\\), \\(3\\) and \\(4\\). Working through four cases looks like case-by-case reasoning, and each of those values follows necessarily from \\(6n − 1\\), which makes step \\(1\\) a calculation; step \\(3\\) reaches every \\(n\\) from the definition, so it is not about the listed terms at all.",
        "misconceptionId": "G9-OTHER:d16-B"
      },
      {
        "text": "\\((1)\\) inductive, because the rule is tried out at \\(n = 1\\), \\(2\\), \\(3\\) and \\(4\\); \\((2)\\) deductive, because the match on \\(5\\), \\(11\\), \\(17\\) and \\(23\\) is a fact anyone checks; \\((3)\\) deductive, because \\(6n − 1\\) comes from the way the sequence is defined",
        "correct": false,
        "feedback": "Chose the labels on steps \\(1\\) and \\(2\\) the other way round, with \\(5\\), \\(11\\), \\(17\\) and \\(23\\) called a checkable fact. Step 1 only puts \\(n = 1\\), \\(2\\), \\(3\\) and \\(4\\) into a rule, so nothing is generalised there; step \\(2\\) is the step that goes past what has been checked, and calling it deductive because the four matches are verifiable misses what it claims.",
        "misconceptionId": "G9-ROUND:d16-C"
      },
      {
        "text": "\\((1)\\) deductive, because the four values follow from substituting into \\(6n − 1\\); \\((2)\\) inductive, because a match on four terms is taken as a sign that the rule gives every term; \\((3)\\) deductive, because the rule is worked out from the way the sequence is defined",
        "correct": true,
        "feedback": "Correct. Step 1 computes: once \\(6n − 1\\) is written down, the values \\(5\\), \\(11\\), \\(17\\) and \\(23\\) follow with no choice in the matter. Step 2 moves from those four matches to every term, which is reasoning from cases to a general claim and could still turn out wrong. Step 3 derives the rule from the definition of the sequence, since \\(5 + 6(n − 1) = 6n − 1\\), and so settles what step \\(2\\) only suggested."
      }
    ],
    "backward": "The rule for the term in position \\(n\\) of a sequence with a constant step, from Chapter 7 (Ch7).",
    "forward": "Used wherever the general step of an argument has to be told apart from the cases that suggested it.",
    "misconceptions": [
      {
        "misconceptionId": "G9-PARTIAL:d16-A",
        "description": "Chose \\((1)\\) deductive, because the four values follow from substituting into \\(6n − 1\\); \\((2)\\) deductive, because \\(5\\), \\(11\\), \\(17\\) and \\(23\\) really are the first four terms; \\((3)\\) deductive, because \\(5 + 6(n − 1)\\) comes from the definition",
        "rootCause": "Partial Operation Applied (Brackets Not Respected) — With step \\(2\\) resting on \\(5\\), \\(11\\), \\(17\\) and \\(23\\).",
        "remediation": "Steps \\(1\\) and \\(3\\) are deductive, and step \\(2\\) is where the argument leaps: those four agreeing values do not force the fifth, and a claim about every term does not follow from four of them however carefully they are checked."
      },
      {
        "misconceptionId": "G9-OTHER:d16-B",
        "description": "Chose \\((1)\\) inductive, because it works through the cases \\(n = 1\\), \\(2\\), \\(3\\) and \\(4\\) one at a time; \\((2)\\) inductive, because the match on \\(5\\), \\(11\\), \\(17\\) and \\(23\\) is read as the rule for every term of the sequence; \\((3)\\) inductive, because \\(5 + 6(n − 1)\\) is still about the terms already listed",
        "rootCause": "Not Yet Grouped (Grade 9) — Step \\(1\\) included at \\(n = 1\\), \\(2\\), \\(3\\) and \\(4\\).",
        "remediation": "Working through four cases looks like case-by-case reasoning, and each of those values follows necessarily from \\(6n − 1\\), which makes step \\(1\\) a calculation; step \\(3\\) reaches every \\(n\\) from the definition, so it is not about the listed terms at all."
      },
      {
        "misconceptionId": "G9-ROUND:d16-C",
        "description": "Chose \\((1)\\) inductive, because the rule is tried out at \\(n = 1\\), \\(2\\), \\(3\\) and \\(4\\); \\((2)\\) deductive, because the match on \\(5\\), \\(11\\), \\(17\\) and \\(23\\) is a fact anyone checks; \\((3)\\) deductive, because \\(6n − 1\\) comes from the way the sequence is defined",
        "rootCause": "Rounding or Significant Figures Error — With \\(5\\), \\(11\\), \\(17\\) and \\(23\\) called a checkable fact.",
        "remediation": "Step 1 only puts \\(n = 1\\), \\(2\\), \\(3\\) and \\(4\\) into a rule, so nothing is generalised there; step \\(2\\) is the step that goes past what has been checked, and calling it deductive because the four matches are verifiable misses what it claims."
      }
    ]
  },
  {
    "itemId": "d17",
    "order": 17,
    "cluster": "C3",
    "clusterName": "Statements: always true, sometimes true, false; quantifiers, converse, contrapositive",
    "question": "Mohit claims that a quadrilateral whose diagonals are equal must be a rectangle. Is that always true, sometimes true or false, and which figure settles it?",
    "options": [
      {
        "text": "Always true: a square of side \\(5\\) cm has equal diagonals and is a rectangle, and a rectangle \\(6\\) cm by \\(4\\) cm also has equal diagonals, with all four of its angles \\(90\\)°, so every quadrilateral whose diagonals are equal turns out to be a rectangle",
        "correct": false,
        "feedback": "Chose Always true: a square of side \\(5\\) cm has equal diagonals and is a rectangle, and a rectangle \\(6\\) cm by \\(4\\) cm also has equal diagonals, with all four of its angles \\(90\\)°, so every quadrilateral whose diagonals are equal turns out to be a rectangle. Both figures are described correctly and both agree with Mohit, but a square and a rectangle are the two cases most likely to agree with him; a claim about every quadrilateral with equal diagonals is decided by the figures that are not rectangles.",
        "misconceptionId": "G9-AREA:d17-A"
      },
      {
        "text": "Sometimes true: a parallelogram with sides \\(7\\) cm and \\(3\\) cm and no right angle has equal diagonals and is not a rectangle",
        "correct": false,
        "feedback": "Chose Sometimes true: a parallelogram with sides \\(7\\) cm and \\(3\\) cm and no right angle has equal diagonals and is not a rectangle. The verdict is the right one, and a parallelogram without a right angle is certainly not a rectangle — but in a parallelogram the two diagonals come out equal only when its angles are right angles, so this figure does not have equal diagonals and is not in the class Mohit is talking about.",
        "misconceptionId": "G9-INCOMPLETE:d17-B"
      },
      {
        "text": "Sometimes true: a rectangle \\(6\\) cm by \\(4\\) cm has equal diagonals and is a rectangle, while an isosceles trapezium with parallel sides of \\(10\\) cm and \\(4\\) cm and equal slanting sides also has equal diagonals and is not a rectangle",
        "correct": true,
        "feedback": "Correct. A \\(6\\) cm by \\(4\\) cm rectangle has equal diagonals and is a rectangle, so Mohit's claim holds for some figures; an isosceles trapezium with parallel sides of \\(10\\) cm and \\(4\\) cm and equal slanting sides also has equal diagonals, and its angles are not right angles, so it is not a rectangle; one figure each way makes the claim sometimes true."
      },
      {
        "text": "False: a rhombus of side \\(5\\) cm with no right angle has diagonals of different lengths, so equal diagonals never go with a rectangle",
        "correct": false,
        "feedback": "Chose False: a rhombus of side \\(5\\) cm with no right angle has diagonals of different lengths, so equal diagonals never go with a rectangle. The rhombus is described correctly, since a rhombus that is not a square has diagonals of different lengths — but a figure without equal diagonals says nothing about the figures that have them, and the \\(6\\) cm by \\(4\\) cm rectangle shows that the claim does hold sometimes.",
        "misconceptionId": "G9-INCOMPLETE:d17-D"
      }
    ],
    "backward": "The properties of a rectangle, a square and an isosceles trapezium, from earlier years.",
    "forward": "The quadrilateral proofs of Chapter 14 (Ch14), where a property shared by two kinds of figure does not by itself identify either of them.",
    "misconceptions": [
      {
        "misconceptionId": "G9-AREA:d17-A",
        "description": "Chose Always true: a square of side \\(5\\) cm has equal diagonals and is a rectangle, and a rectangle \\(6\\) cm by \\(4\\) cm also has equal diagonals, with all four of its angles \\(90\\)°, so every quadrilateral whose diagonals are equal turns out to be a rectangle",
        "rootCause": "Area Under a Graph Taken as the Wrong Shape — Both figures are described correctly and both agree with Mohit, but a square and a rectangle are the two cases most likely to agree with him; a claim about every quadrilateral with equal diagonals is decided by the figures that are not rectangles.",
        "remediation": "Split the area under a speed-time graph into rectangles and triangles (½ × base × height), and stop at the time asked for."
      },
      {
        "misconceptionId": "G9-INCOMPLETE:d17-B",
        "description": "Chose Sometimes true: a parallelogram with sides \\(7\\) cm and \\(3\\) cm and no right angle has equal diagonals and is not a rectangle",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — The verdict is the right one, and a parallelogram without a right angle is certainly not a rectangle — but in a parallelogram the two diagonals come out equal only when its angles are right angles, so this figure does not have equal diagonals and is not in the class Mohit is talking about.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G9-INCOMPLETE:d17-D",
        "description": "Chose False: a rhombus of side \\(5\\) cm with no right angle has diagonals of different lengths, so equal diagonals never go with a rectangle",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — The rhombus is described correctly, since a rhombus that is not a square has diagonals of different lengths — but a figure without equal diagonals says nothing about the figures that have them, and the \\(6\\) cm by \\(4\\) cm rectangle shows that the claim does hold sometimes.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "d18",
    "order": 18,
    "cluster": "C6",
    "clusterName": "Checking a short proof",
    "question": "Given: ABCD is a rectangle, and P is a point that does not lie on any of its sides. A student argues that the areas of triangles PAB, PBC, PCD and PDA add up to the area of ABCD: \\((1)\\) Joining P to A, B, C and D gives four triangles, each standing on one side of the rectangle. \\((2)\\) No two of the four triangles overlap, because each one lies between P and a different side. \\((3)\\) Together the four triangles make up the whole rectangle. \\((4)\\) So the four areas add to the area of ABCD, because the whole is the sum of its parts. Which case does the argument leave out?",
    "options": [
      {
        "text": "P outside the rectangle, say \\(1\\) cm beyond AB of a rectangle \\(4\\) cm by \\(2\\) cm, where the four areas come to \\(2\\), \\(3\\), \\(6\\) and \\(1\\) cm², adding to \\(12\\) cm² against the rectangle's \\(8\\) cm²",
        "correct": true,
        "feedback": "Correct. Lines \\((2)\\) and \\((3)\\) are true only while P is inside, and the Given allows P anywhere off the sides. With A, B, C, D at the corners of a rectangle \\(4\\) cm by \\(2\\) cm and P one centimetre beyond AB, triangle PAB has area \\(2\\) cm², PBC \\(3\\) cm², PCD \\(6\\) cm² and PDA \\(1\\) cm²; the four come to \\(12\\) cm², while the rectangle is \\(8\\) cm². The triangles then overlap and spill outside, so the claim needs P inside and the proof never says so."
      },
      {
        "text": "P at the centre of a rectangle \\(4\\) cm by \\(2\\) cm, where the four triangles have areas of \\(2\\), \\(2\\), \\(2\\) and \\(2\\) cm², adding to \\(8\\) cm², the whole of the rectangle",
        "correct": false,
        "feedback": "Chose P at the centre. The centre is inside the rectangle, which is the case lines \\((2)\\) and \\((3)\\) describe, and the argument handles it: the four areas of \\(2\\) cm² each really do come to the \\(8\\) cm² of the rectangle. A case the proof already covers cannot be the case it leaves out.",
        "misconceptionId": "G9-INCOMPLETE:d18-B"
      },
      {
        "text": "P on the side AB of a rectangle \\(4\\) cm by \\(2\\) cm, where triangle PAB closes up to a line of area \\(0\\) cm² while the other three come to \\(8\\) cm² between them",
        "correct": false,
        "feedback": "Chose P on the side AB. The three remaining areas do add to \\(8\\) cm² there, so nothing even goes wrong — but the Given puts P off every side of the rectangle, so this position is shut out before the argument starts, and a position the Given forbids is not a gap in the argument.",
        "misconceptionId": "G9-AREA:d18-C"
      },
      {
        "text": "No case is left out: with P \\(1\\) cm from AD and \\(0.5\\) cm above AB of a rectangle \\(4\\) cm by \\(2\\) cm, the four areas are \\(1\\), \\(3\\), \\(3\\) and \\(1\\) cm², filling its \\(8\\) cm² between them",
        "correct": false,
        "feedback": "Chose the claim that nothing is missing, on the strength of the one position tried. That position lies inside the rectangle, which is exactly where lines \\((2)\\) and \\((3)\\) hold, so its four areas do come to the \\(8\\) cm² of the whole. The Given allows P anywhere off the sides, and one point inside settles nothing about a point outside, where the triangles overlap and spill past the boundary.",
        "misconceptionId": "G9-AREA:d18-D"
      }
    ],
    "backward": "The area of a triangle from a base and a height, from Stage 9 (S9-Ch7).",
    "forward": "Later proofs where a claim about a figure has to state where the point lies before anything is added up.",
    "misconceptions": [
      {
        "misconceptionId": "G9-INCOMPLETE:d18-B",
        "description": "Chose P at the centre of a rectangle \\(4\\) cm by \\(2\\) cm, where the four triangles have areas of \\(2\\), \\(2\\), \\(2\\) and \\(2\\) cm², adding to \\(8\\) cm², the whole of the rectangle",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — The centre is inside the rectangle, which is the case lines \\((2)\\) and \\((3)\\) describe, and the argument handles it: the four areas of \\(2\\) cm² each really do come to the \\(8\\) cm² of the rectangle.",
        "remediation": "A case the proof already covers cannot be the case it leaves out."
      },
      {
        "misconceptionId": "G9-AREA:d18-C",
        "description": "Chose P on the side AB of a rectangle \\(4\\) cm by \\(2\\) cm, where triangle PAB closes up to a line of area \\(0\\) cm² while the other three come to \\(8\\) cm² between them",
        "rootCause": "Area Under a Graph Taken as the Wrong Shape — The three remaining areas do add to \\(8\\) cm² there, so nothing even goes wrong — but the Given puts P off every side of the rectangle, so this position is shut out before the argument starts, and a position the Given forbids is not a gap in the argument.",
        "remediation": "Split the area under a speed-time graph into rectangles and triangles (½ × base × height), and stop at the time asked for."
      },
      {
        "misconceptionId": "G9-AREA:d18-D",
        "description": "Chose No case is left out: with P \\(1\\) cm from AD and \\(0.5\\) cm above AB of a rectangle \\(4\\) cm by \\(2\\) cm, the four areas are \\(1\\), \\(3\\), \\(3\\) and \\(1\\) cm², filling its \\(8\\) cm² between them",
        "rootCause": "Area Under a Graph Taken as the Wrong Shape — On the strength of the one position tried.",
        "remediation": "That position lies inside the rectangle, which is exactly where lines \\((2)\\) and \\((3)\\) hold, so its four areas do come to the \\(8\\) cm² of the whole. The Given allows P anywhere off the sides, and one point inside settles nothing about a point outside, where the triangles overlap and spill past the boundary."
      }
    ]
  },
  {
    "itemId": "d19",
    "order": 19,
    "cluster": "C1",
    "clusterName": "Euclid's framework: definitions, postulates, common notions, and what each one justifies",
    "question": "To put a point C on the line through A and B so that BC is as long as AB, a student produces AB beyond B as far as needed, and then draws the circle with centre B and radius BA, which meets the produced line at C. Euclid's second postulate grants that a terminated straight line may be produced as far as you please, and his third grants that a circle may be drawn with any centre and any radius. Which account of what the two postulates give here, and of what they do not, is right?",
    "options": [
      {
        "text": "The second grants the producing of AB and the third grants the circle together with its radius, so the construction also reports how many centimetres BC measures, coming out at \\(5\\) cm once the circle of radius BA is drawn",
        "correct": false,
        "feedback": "Chose the account that reads a measurement out of the circle, and put BC at \\(5\\) cm. Drawing a circle of radius BA was taken to settle how long BA is, and a figure was then named for it. The postulate grants the circle for any radius you hold; what is held here is the distance BA itself, and no number of centimetres comes with it, so the \\(5\\) cm has been supplied from nowhere.",
        "misconceptionId": "G9-OTHER:d19-A"
      },
      {
        "text": "The second grants the producing of AB and the third grants the circle; together they put C on the line with BC equal to AB, and neither of them tells you how many centimetres AB measures",
        "correct": true,
        "feedback": "Correct. Match each stage to its warrant: producing AB beyond B is the second postulate, and drawing the circle of centre B and radius BA is the third. Where that circle cuts the produced line is C, and BC is a radius of it, so BC equals AB. What neither postulate supplies is a measurement — the construction makes two lengths equal without saying what either comes to."
      },
      {
        "text": "The second grants the producing of AB, but the third grants the circle only if BA has been used as a radius once already, since one particular radius is allowed at a time",
        "correct": false,
        "feedback": "Chose the account that limits the third postulate to a radius used before, one radius being allowed at a time. \"Any radius\" was narrowed to \"a radius already in play\". The postulate attaches no such condition to the choice: a centre and a radius may be taken freely, and BA qualifies the first time it is wanted.",
        "misconceptionId": "G9-OTHER:d19-C"
      },
      {
        "text": "The fifth postulate is needed as well as the second, since the produced line might turn aside and miss the circle, and only the fifth can settle whether two lines meet",
        "correct": false,
        "feedback": "Chose the account that calls in the fifth postulate, on the worry that the produced line might turn aside. Whether a produced line reaches the circle was treated as a question about two lines meeting. The fifth postulate is about two straight lines meeting each other; here a straight line through the centre meets a circle, and the second postulate on its own lets it be produced far enough to do so.",
        "misconceptionId": "G9-PARTIAL:d19-D"
      }
    ],
    "backward": "Producing a segment beyond its end point and marking off a length along it, from Stage 9 (S9-Ch13).",
    "forward": "Chapter 13, where a construction is justified postulate by postulate before any length is measured.",
    "misconceptions": [
      {
        "misconceptionId": "G9-OTHER:d19-A",
        "description": "Chose The second grants the producing of AB and the third grants the circle together with its radius, so the construction also reports how many centimetres BC measures, coming out at \\(5\\) cm once the circle of radius BA is drawn",
        "rootCause": "Not Yet Grouped (Grade 9) — Put BC at \\(5\\) cm.",
        "remediation": "Drawing a circle of radius BA was taken to settle how long BA is, and a figure was then named for it. The postulate grants the circle for any radius you hold; what is held here is the distance BA itself, and no number of centimetres comes with it, so the \\(5\\) cm has been supplied from nowhere."
      },
      {
        "misconceptionId": "G9-OTHER:d19-C",
        "description": "Chose The second grants the producing of AB, but the third grants the circle only if BA has been used as a radius once already, since one particular radius is allowed at a time",
        "rootCause": "Not Yet Grouped (Grade 9) — One radius being allowed at a time.",
        "remediation": "\"Any radius\" was narrowed to \"a radius already in play\". The postulate attaches no such condition to the choice: a centre and a radius may be taken freely, and BA qualifies the first time it is wanted."
      },
      {
        "misconceptionId": "G9-PARTIAL:d19-D",
        "description": "Chose The fifth postulate is needed as well as the second, since the produced line might turn aside and miss the circle, and only the fifth can settle whether two lines meet",
        "rootCause": "Partial Operation Applied (Brackets Not Respected) — On the worry that the produced line might turn aside.",
        "remediation": "Whether a produced line reaches the circle was treated as a question about two lines meeting. The fifth postulate is about two straight lines meeting each other; here a straight line through the centre meets a circle, and the second postulate on its own lets it be produced far enough to do so."
      }
    ]
  },
  {
    "itemId": "d20",
    "order": 20,
    "cluster": "C4",
    "clusterName": "Verifying statements and finding counterexamples",
    "question": "For each digit \\(d\\) from \\(1\\) to \\(9\\), write the two-digit number with both digits equal to \\(d\\): \\(11\\), \\(22\\), \\(33\\) and so on. Nisha claims that every one of these nine numbers is a multiple of \\(11\\). How many cases settle her claim, and which answer is enough?",
    "options": [
      {
        "text": "Infinitely many cases, because the claim speaks of every \\(d\\) and no finite number of checks can settle a claim about every value",
        "correct": false,
        "feedback": "Chose infinitely many cases, because the claim speaks of every \\(d\\) and no finite number of checks can settle a claim about every value. \"Every\" here means every one of nine digits, not every number: the list is finite, so it can be worked through to the end, and nine checks exhaust it.",
        "misconceptionId": "G9-OTHER:d20-A"
      },
      {
        "text": "One case, \\(d = 3\\): since \\(33\\) is a multiple of \\(11\\), the other eight digits must behave the same way",
        "correct": false,
        "feedback": "Chose one case, \\(d = 3\\): since \\(33\\) is a multiple of \\(11\\), the other eight digits must behave the same way. The case is checked correctly, and then eight untested digits are assumed to copy it. One case supports a claim about nine; what would settle them all is either a reason that covers any \\(d\\) or the other eight checks.",
        "misconceptionId": "G9-OTHER:d20-B"
      },
      {
        "text": "Eight cases, \\(d = 1\\) to \\(d = 8\\): once eight of the nine digits have been checked, the ninth cannot behave differently",
        "correct": false,
        "feedback": "Chose eight cases, \\(d = 1\\) to \\(d = 8\\): once eight of the nine digits have been checked, the ninth cannot behave differently. Eight checks leave \\(d = 9\\) untested, and an untested case is where a claim is most likely to break. Nothing about the first eight results forces the ninth, so \\(99\\) has to be divided by \\(11\\) as well.",
        "misconceptionId": "G9-OTHER:d20-C"
      },
      {
        "text": "All nine cases, \\(d = 1\\) to \\(d = 9\\), because those nine digits are the whole of what the claim covers and each can be checked in turn",
        "correct": true,
        "feedback": "Correct. The claim is made about the digits \\(1\\) to \\(9\\) and nothing else, so there are exactly nine numbers to look at: \\(11\\), \\(22\\), \\(33\\), \\(44\\), \\(55\\), \\(66\\), \\(77\\), \\(88\\) and \\(99\\). Each can be divided by \\(11\\) on its own, and when all nine have been done there is no case left over, so the claim is settled completely."
      }
    ],
    "backward": "Multiples of \\(11\\) and the place value of a two-digit number, from Chapter 1 (Ch1).",
    "forward": "The later work where a claim over a finite list is settled by exhausting the list, while a claim over all numbers is not.",
    "misconceptions": [
      {
        "misconceptionId": "G9-OTHER:d20-A",
        "description": "Chose Infinitely many cases, because the claim speaks of every \\(d\\) and no finite number of checks can settle a claim about every value",
        "rootCause": "Not Yet Grouped (Grade 9) — Because the claim speaks of every \\(d\\) and no finite number of checks can settle a claim about every value.",
        "remediation": "\"Every\" here means every one of nine digits, not every number: the list is finite, so it can be worked through to the end, and nine checks exhaust it."
      },
      {
        "misconceptionId": "G9-OTHER:d20-B",
        "description": "Chose One case, \\(d = 3\\): since \\(33\\) is a multiple of \\(11\\), the other eight digits must behave the same way",
        "rootCause": "Not Yet Grouped (Grade 9) — \\(d = 3\\): since \\(33\\) is a multiple of \\(11\\), the other eight digits must behave the same way.",
        "remediation": "The case is checked correctly, and then eight untested digits are assumed to copy it. One case supports a claim about nine; what would settle them all is either a reason that covers any \\(d\\) or the other eight checks."
      },
      {
        "misconceptionId": "G9-OTHER:d20-C",
        "description": "Chose Eight cases, \\(d = 1\\) to \\(d = 8\\): once eight of the nine digits have been checked, the ninth cannot behave differently",
        "rootCause": "Not Yet Grouped (Grade 9) — \\(d = 1\\) to \\(d = 8\\): once eight of the nine digits have been checked, the ninth cannot behave differently.",
        "remediation": "Eight checks leave \\(d = 9\\) untested, and an untested case is where a claim is most likely to break. Nothing about the first eight results forces the ninth, so \\(99\\) has to be divided by \\(11\\) as well."
      }
    ]
  },
  {
    "itemId": "d21",
    "order": 21,
    "cluster": "C2",
    "clusterName": "The fifth postulate and its equivalent forms; what depends on it",
    "question": "One of the four statements below can be assumed in place of Euclid's fifth postulate: from it the fifth postulate can be proved, and the fifth postulate proves it in turn. Which statement is it, and what makes it so?",
    "options": [
      {
        "text": "\"The two angles on one side of a straight line at a point on it add to two right angles\": the fifth postulate speaks of two right angles as well, so Proposition \\(13\\) and the fifth make the same claim, and either may be assumed with the other proved from it",
        "correct": false,
        "feedback": "Chose the straight-line sum, named as Proposition \\(13\\). The phrase two right angles appears in both sentences, but the claims are unrelated: this one is about two angles at a single point on one line and is proved without the fifth. It holds on a sphere, where the fifth postulate fails, so the fifth cannot be recovered from it.",
        "misconceptionId": "G9-INCOMPLETE:d21-A"
      },
      {
        "text": "\"The three angles of every triangle add to two right angles\": the fifth postulate reaches it at Proposition \\(32\\), and if it is assumed instead, the fifth postulate can be recovered from it, so either may serve as the starting assumption",
        "correct": true,
        "feedback": "Correct. One direction is Euclid's own: Proposition \\(29\\) rests on the fifth postulate, and Proposition \\(32\\) gets the angle sum from it. The other direction holds too, which is what makes the pair equivalent: a geometry in which every triangle has an angle sum of two right angles is one in which the fifth postulate can be proved. So either sentence may be the assumption and the other the result."
      },
      {
        "text": "\"Through any two points exactly one straight line can be drawn\": like Playfair's form it says exactly one, so Postulate \\(1\\) carries the same force as the fifth, and either of the two may be assumed with the other following from it",
        "correct": false,
        "feedback": "Chose the statement about two points, named as Postulate \\(1\\). The words exactly one have been matched rather than the content. The uniqueness here is of the line joining two points, which is the first postulate's own business, and on a surface curved like a saddle that single joining line is still there while the fifth postulate is false, so it cannot give the fifth back.",
        "misconceptionId": "G9-WRONGQ:d21-C"
      },
      {
        "text": "\"An exterior angle of a triangle is greater than either of the two interior opposite angles\": the fifth postulate proves it, and because it is about a triangle's angles, as the angle sum of Proposition \\(32\\) is, it proves the fifth back in turn",
        "correct": false,
        "feedback": "Chose the exterior-angle inequality, with its being about a triangle's angles offered as the way back. The first half is sound, since the inequality does hold in the plane. The way back is what fails: the inequality is Proposition \\(16\\), proved before the fifth postulate is ever reached, and every triangle on a saddle-shaped surface obeys it although the fifth is false there, so the fifth cannot be got out of it. The statement about a triangle's angles that does deliver the fifth is the equality in which the exterior angle equals the two interior opposite angles added.",
        "misconceptionId": "G9-INEQUALITY:d21-D"
      }
    ],
    "backward": "The angle sum of a triangle, from Stage 9 (S9-Ch7).",
    "forward": "Chapter 14, where the angle sum is the step that fixes the angles of a parallelogram.",
    "misconceptions": [
      {
        "misconceptionId": "G9-INCOMPLETE:d21-A",
        "description": "Chose \"The two angles on one side of a straight line at a point on it add to two right angles\": the fifth postulate speaks of two right angles as well, so Proposition \\(13\\) and the fifth make the same claim, and either may be assumed with the other proved from it",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Named as Proposition \\(13\\).",
        "remediation": "The phrase two right angles appears in both sentences, but the claims are unrelated: this one is about two angles at a single point on one line and is proved without the fifth. It holds on a sphere, where the fifth postulate fails, so the fifth cannot be recovered from it."
      },
      {
        "misconceptionId": "G9-WRONGQ:d21-C",
        "description": "Chose \"Through any two points exactly one straight line can be drawn\": like Playfair's form it says exactly one, so Postulate \\(1\\) carries the same force as the fifth, and either of the two may be assumed with the other following from it",
        "rootCause": "Wrong Value Reported — Named as Postulate \\(1\\).",
        "remediation": "The words exactly one have been matched rather than the content. The uniqueness here is of the line joining two points, which is the first postulate's own business, and on a surface curved like a saddle that single joining line is still there while the fifth postulate is false, so it cannot give the fifth back."
      },
      {
        "misconceptionId": "G9-INEQUALITY:d21-D",
        "description": "Chose \"An exterior angle of a triangle is greater than either of the two interior opposite angles\": the fifth postulate proves it, and because it is about a triangle's angles, as the angle sum of Proposition \\(32\\) is, it proves the fifth back in turn",
        "rootCause": "Inequality Direction Reversed — With its being about a triangle's angles offered as the way back.",
        "remediation": "The first half is sound, since the inequality does hold in the plane. The way back is what fails: the inequality is Proposition \\(16\\), proved before the fifth postulate is ever reached, and every triangle on a saddle-shaped surface obeys it although the fifth is false there, so the fifth cannot be got out of it. The statement about a triangle's angles that does deliver the fifth is the equality in which the exterior angle equals the two interior opposite angles added."
      }
    ]
  },
  {
    "itemId": "d22",
    "order": 22,
    "cluster": "C5",
    "clusterName": "Inductive and deductive reasoning; theorems, conjectures and axioms",
    "question": "A dot pattern is built in rows: row \\(n\\) is made of \\(n\\) equal groups, with one more dot in each group than the row's own number. The rows were counted as the pattern grew — row \\(1\\) holds \\(2\\) dots, row \\(2\\) holds \\(6\\), row \\(3\\) holds \\(12\\) and row \\(5\\) holds \\(30\\) — but row \\(4\\) was never counted. What rule does this give for row \\(n\\), how many dots does it put in row \\(4\\), and what settles the rule?",
    "options": [
      {
        "text": "The counts \\(2\\), \\(6\\), \\(12\\) and \\(30\\) are the whole of the rule, since they are what rows \\(1\\), \\(2\\), \\(3\\) and \\(5\\) hold; nothing is settled for row \\(4\\) or row \\(6\\), neither of which was counted",
        "correct": false,
        "feedback": "Chose the counted rows as the whole of the rule, with rows \\(4\\) and \\(6\\) left outside it. The four counts are indeed all that was counted, and the pattern comes with a way of building any row at all, which reaches further than a list of four numbers: row \\(4\\) holds \\(20\\) by that construction, counted or not.",
        "misconceptionId": "G9-INCOMPLETE:d22-A"
      },
      {
        "text": "Row \\(n\\) holds \\(n(n + 1)\\) dots, which puts \\(20\\) in row \\(4\\); the rule is proved, because rows \\(1\\), \\(2\\), \\(3\\) and \\(5\\) were counted as \\(2\\), \\(6\\), \\(12\\) and \\(30\\) and all four agree with it",
        "correct": false,
        "feedback": "Chose the four counts \\(2\\), \\(6\\), \\(12\\) and \\(30\\) as the proof. Agreement with a count is the weakest thing this rule has going for it: row \\(4\\) was never counted at all, so a reason resting on counts leaves untouched the one row the question asks about, while the way the rows are built reaches that row along with the rest.",
        "misconceptionId": "G9-WRONGQ:d22-B"
      },
      {
        "text": "Row \\(n\\) holds \\(n(n + 1)\\) dots, which puts \\(24\\) in row \\(4\\) by doubling the \\(12\\) of row \\(3\\); the rule is proved, because the way each row is built fixes its count group by group",
        "correct": false,
        "feedback": "Chose \\(24\\) for row \\(4\\), reached by doubling the \\(12\\) of row \\(3\\). Doubling matches the step from \\(6\\) to \\(12\\) and nothing else: row \\(4\\) is \\(4\\) groups of \\(5\\) dots, which is \\(20\\), and a second doubling would put \\(48\\) into row \\(5\\), where \\(30\\) was counted.",
        "misconceptionId": "G9-COUNT:d22-C"
      },
      {
        "text": "Row \\(n\\) holds \\(n(n + 1)\\) dots, which puts \\(20\\) in row \\(4\\); the rule is proved, because \\(n\\) groups with \\(n + 1\\) dots in each hold \\(n(n + 1)\\) dots whatever \\(n\\) is",
        "correct": true,
        "feedback": "Correct. Row \\(n\\) is \\(n\\) equal groups with \\(n + 1\\) dots in each, so it holds \\(n × (n + 1)\\) dots: that is \\(1 × 2 = 2\\), \\(2 × 3 = 6\\), \\(3 × 4 = 12\\) and \\(5 × 6 = 30\\), which is what rows \\(1\\), \\(2\\), \\(3\\) and \\(5\\) were counted as, and \\(4 × 5 = 20\\) in row \\(4\\). Row \\(4\\) was never counted and does not need to be, since the rule follows from the way a row is put together and not from the rows that happened to be counted."
      }
    ],
    "backward": "Reading the rule for the term in position \\(n\\) off the way a sequence is built, from Chapter 7 (Ch7).",
    "forward": "Used wherever a value filled in by a rule has to be told apart from a value actually measured.",
    "misconceptions": [
      {
        "misconceptionId": "G9-INCOMPLETE:d22-A",
        "description": "Chose The counts \\(2\\), \\(6\\), \\(12\\) and \\(30\\) are the whole of the rule, since they are what rows \\(1\\), \\(2\\), \\(3\\) and \\(5\\) hold; nothing is settled for row \\(4\\) or row \\(6\\), neither of which was counted",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — With rows \\(4\\) and \\(6\\) left outside it.",
        "remediation": "The four counts are indeed all that was counted, and the pattern comes with a way of building any row at all, which reaches further than a list of four numbers: row \\(4\\) holds \\(20\\) by that construction, counted or not."
      },
      {
        "misconceptionId": "G9-WRONGQ:d22-B",
        "description": "Chose Row \\(n\\) holds \\(n(n + 1)\\) dots, which puts \\(20\\) in row \\(4\\); the rule is proved, because rows \\(1\\), \\(2\\), \\(3\\) and \\(5\\) were counted as \\(2\\), \\(6\\), \\(12\\) and \\(30\\) and all four agree with it",
        "rootCause": "Wrong Value Reported — \\(6\\), \\(12\\) and \\(30\\) as the proof.",
        "remediation": "Agreement with a count is the weakest thing this rule has going for it: row \\(4\\) was never counted at all, so a reason resting on counts leaves untouched the one row the question asks about, while the way the rows are built reaches that row along with the rest."
      },
      {
        "misconceptionId": "G9-COUNT:d22-C",
        "description": "Chose Row \\(n\\) holds \\(n(n + 1)\\) dots, which puts \\(24\\) in row \\(4\\) by doubling the \\(12\\) of row \\(3\\); the rule is proved, because the way each row is built fixes its count group by group",
        "rootCause": "Counting Off-By-One — Reached by doubling the \\(12\\) of row \\(3\\).",
        "remediation": "Doubling matches the step from \\(6\\) to \\(12\\) and nothing else: row \\(4\\) is \\(4\\) groups of \\(5\\) dots, which is \\(20\\), and a second doubling would put \\(48\\) into row \\(5\\), where \\(30\\) was counted."
      }
    ]
  },
  {
    "itemId": "d23",
    "order": 23,
    "cluster": "C3",
    "clusterName": "Statements: always true, sometimes true, false; quantifiers, converse, contrapositive",
    "question": "Given: if a whole number is a multiple of \\(6\\), then it is a multiple of \\(3\\). Which statement says the same thing as this one?",
    "options": [
      {
        "text": "If a whole number is not a multiple of \\(3\\), then it is not a multiple of \\(6\\) — \\(20\\) is not a multiple of \\(3\\) and \\(20\\) is not a multiple of \\(6\\)",
        "correct": true,
        "feedback": "Correct. The given statement runs 'multiple of \\(6\\), so multiple of \\(3\\)'; swapping the two halves and negating each gives 'not a multiple of \\(3\\), so not a multiple of \\(6\\)', and that says exactly the same thing, because any number escaping it would be a multiple of \\(6\\) that is not a multiple of \\(3\\) — which the given statement rules out. \\(20\\) fits it, being a multiple of neither."
      },
      {
        "text": "If a whole number is not a multiple of \\(6\\), then it is a multiple of \\(3\\) — \\(15\\) is not a multiple of \\(6\\) and \\(15\\) is a multiple of \\(3\\), as \\(15 = 3 × 5\\)",
        "correct": false,
        "feedback": "Chose If a whole number is not a multiple of \\(6\\), then it is a multiple of \\(3\\) — \\(15\\) is not a multiple of \\(6\\) and \\(15\\) is a multiple of \\(3\\), as \\(15 = 3 × 5\\). \\(15\\) does fit both halves, but only the front half of the given statement has been negated, and the result says something quite different: \\(8\\) is not a multiple of \\(6\\) and not a multiple of \\(3\\), so this sentence is false.",
        "misconceptionId": "G9-INCOMPLETE:d23-B"
      },
      {
        "text": "If a whole number is not a multiple of \\(6\\), then it is not a multiple of \\(3\\) — \\(8\\) is not a multiple of \\(6\\) and \\(8\\) is not a multiple of \\(3\\), since \\(8 = 2 × 4\\)",
        "correct": false,
        "feedback": "Chose If a whole number is not a multiple of \\(6\\), then it is not a multiple of \\(3\\) — \\(8\\) is not a multiple of \\(6\\) and \\(8\\) is not a multiple of \\(3\\), since \\(8 = 2 × 4\\). \\(8 = 2 × 4\\) is a multiple of neither, so that case fits — but both halves have been negated while left in their original order, and \\(9\\) is not a multiple of \\(6\\) while it is a multiple of \\(3\\), so \\(9\\) breaks this sentence and leaves the given one standing.",
        "misconceptionId": "G9-NUMSET:d23-C"
      },
      {
        "text": "If a whole number is a multiple of \\(3\\), then it is a multiple of \\(6\\) — \\(12\\) is a multiple of \\(3\\) and \\(12\\) is a multiple of \\(6\\)",
        "correct": false,
        "feedback": "Chose If a whole number is a multiple of \\(3\\), then it is a multiple of \\(6\\) — \\(12\\) is a multiple of \\(3\\) and \\(12\\) is a multiple of \\(6\\). \\(12\\) fits both halves, so the example is right — but this is the given statement with its halves swapped and nothing negated, and swapping alone can change the truth: \\(9\\) is a multiple of \\(3\\) and is not a multiple of \\(6\\), so this sentence is false while the given one is true.",
        "misconceptionId": "G9-SWAP:d23-D"
      }
    ],
    "backward": "Multiples of \\(3\\) and of \\(6\\), from Chapter 1 (Ch1).",
    "forward": "The later proof work where a statement is replaced by one that says the same thing in a form the proof can use.",
    "misconceptions": [
      {
        "misconceptionId": "G9-INCOMPLETE:d23-B",
        "description": "Chose If a whole number is not a multiple of \\(6\\), then it is a multiple of \\(3\\) — \\(15\\) is not a multiple of \\(6\\) and \\(15\\) is a multiple of \\(3\\), as \\(15 = 3 × 5\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — \\(15\\) does fit both halves, but only the front half of the given statement has been negated, and the result says something quite different: \\(8\\) is not a multiple of \\(6\\) and not a multiple of \\(3\\), so this sentence is false.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G9-NUMSET:d23-C",
        "description": "Chose If a whole number is not a multiple of \\(6\\), then it is not a multiple of \\(3\\) — \\(8\\) is not a multiple of \\(6\\) and \\(8\\) is not a multiple of \\(3\\), since \\(8 = 2 × 4\\)",
        "rootCause": "Number Set Classification Confused — \\(8 = 2 × 4\\) is a multiple of neither, so that case fits — but both halves have been negated while left in their original order, and \\(9\\) is not a multiple of \\(6\\) while it is a multiple of \\(3\\), so \\(9\\) breaks this sentence and leaves the given one standing.",
        "remediation": "A number is rational if it can be written as a fraction of integers; its decimal either stops or repeats."
      },
      {
        "misconceptionId": "G9-SWAP:d23-D",
        "description": "Chose If a whole number is a multiple of \\(3\\), then it is a multiple of \\(6\\) — \\(12\\) is a multiple of \\(3\\) and \\(12\\) is a multiple of \\(6\\)",
        "rootCause": "Values Swapped (Order Confused) — \\(12\\) fits both halves, so the example is right — but this is the given statement with its halves swapped and nothing negated, and swapping alone can change the truth: \\(9\\) is a multiple of \\(3\\) and is not a multiple of \\(6\\), so this sentence is false while the given one is true.",
        "remediation": "Label each value before using it, and check it goes in the right place in the formula or answer."
      }
    ]
  },
  {
    "itemId": "d24",
    "order": 24,
    "cluster": "C6",
    "clusterName": "Checking a short proof",
    "question": "Three facts about quadrilateral PQRS have been established: \\((1)\\) PQ is parallel to SR; \\((2)\\) angle QPS = \\(110\\)°; \\((3)\\) angle PQR = \\(95\\)°. Which conclusion follows, and which of the facts does that conclusion need? Name no fact the conclusion could do without.",
    "options": [
      {
        "text": "PQ is parallel to SR, from facts \\((2)\\) and \\((3)\\) once \\(110\\)° and \\(95\\)° are known",
        "correct": false,
        "feedback": "Chose that PQ is parallel to SR. That reads the implication backwards: parallel sides give supplementary co-interior angles, and going from angles to parallel sides is the converse. In any case the parallel sides are fact \\((1)\\), handed over rather than concluded.",
        "misconceptionId": "G9-WRONGQ:d24-A"
      },
      {
        "text": "Angle QRS = \\(85\\)°, from facts \\((1)\\), \\((2)\\) and \\((3)\\), since \\(110\\)° and \\(95\\)° both bear on R",
        "correct": false,
        "feedback": "Chose angle QRS = \\(85\\)°. The value is right — QR crosses the two parallel sides, so angle PQR and angle QRS are co-interior and add to \\(180\\)°. But facts \\((1)\\) and \\((3)\\) are the whole of what that needs: cover up fact \\((2)\\) and \\(180\\)° − \\(95\\)° = \\(85\\)° still goes through unchanged, so fact \\((2)\\) is one the conclusion could do without, and listing it makes this answer wrong on the second half of the question.",
        "misconceptionId": "G9-PARTIAL:d24-B"
      },
      {
        "text": "Angle PSR = \\(70\\)°, from facts \\((1)\\) and \\((2)\\), because PS crosses the two parallel sides",
        "correct": true,
        "feedback": "Correct. PS crosses the parallel sides PQ and SR, so angle QPS and angle PSR are co-interior angles and add to \\(180\\)°. Fact \\((2)\\) gives angle QPS = \\(110\\)°, so angle PSR = \\(70\\)°. Facts \\((1)\\) and \\((2)\\) are each needed and nothing further is: without the parallel sides there is no co-interior pair to add, without the \\(110\\)° there is no size to take from \\(180\\)°, and fact \\((3)\\) reports angle PQR, which this conclusion never touches."
      },
      {
        "text": "PS = QR, from facts \\((1)\\), \\((2)\\) and \\((3)\\), because \\(110\\)° and \\(95\\)° fix the shape",
        "correct": false,
        "feedback": "Chose PS = QR. Not one of the three facts mentions a length, and angles alone never settle how long a side is; a fourth fact giving a side would be needed before the two sides could be compared.",
        "misconceptionId": "G9-COMPARE:d24-D"
      }
    ],
    "backward": "Co-interior angles on a transversal, from Stage 9 (S9-Ch5).",
    "forward": "Proofs about parallelograms, where each angle is found from a named pair on a transversal.",
    "misconceptions": [
      {
        "misconceptionId": "G9-WRONGQ:d24-A",
        "description": "Chose PQ is parallel to SR, from facts \\((2)\\) and \\((3)\\) once \\(110\\)° and \\(95\\)° are known",
        "rootCause": "Wrong Value Reported — That reads the implication backwards: parallel sides give supplementary co-interior angles, and going from angles to parallel sides is the converse.",
        "remediation": "In any case the parallel sides are fact \\((1)\\), handed over rather than concluded."
      },
      {
        "misconceptionId": "G9-PARTIAL:d24-B",
        "description": "Chose Angle QRS = \\(85\\)°, from facts \\((1)\\), \\((2)\\) and \\((3)\\), since \\(110\\)° and \\(95\\)° both bear on R",
        "rootCause": "Partial Operation Applied (Brackets Not Respected) — The value is right — QR crosses the two parallel sides, so angle PQR and angle QRS are co-interior and add to \\(180\\)°.",
        "remediation": "But facts \\((1)\\) and \\((3)\\) are the whole of what that needs: cover up fact \\((2)\\) and \\(180\\)° − \\(95\\)° = \\(85\\)° still goes through unchanged, so fact \\((2)\\) is one the conclusion could do without, and listing it makes this answer wrong on the second half of the question."
      },
      {
        "misconceptionId": "G9-COMPARE:d24-D",
        "description": "Chose PS = QR, from facts \\((1)\\), \\((2)\\) and \\((3)\\), because \\(110\\)° and \\(95\\)° fix the shape",
        "rootCause": "Values Not Actually Compared — Not one of the three facts mentions a length, and angles alone never settle how long a side is; a fourth fact giving a side would be needed before the two sides could be compared.",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
      }
    ]
  }
];

const recheckItems = [
  {
    "itemId": "r1",
    "order": 1,
    "cluster": "C5",
    "clusterName": "Inductive and deductive reasoning; theorems, conjectures and axioms",
    "question": "A student writes these five statements about one number pattern, in this order. \\((1)\\) A pattern is called linear when each term is the term before it plus a fixed amount. \\((2)\\) In the pattern \\(5\\), \\(9\\), \\(13\\), \\(17\\), ..., each term is the term before it plus \\(4\\), since \\(9 − 5\\), \\(13 − 9\\) and \\(17 − 13\\) are all \\(4\\). \\((3)\\) A pattern whose terms go up by a fixed \\(4\\) has nth term \\(4n + c\\) for some fixed number c. \\((4)\\) So the nth term of this pattern is \\(4n + 1\\). \\((5)\\) So the 20th term is \\(81\\). Which statement is assumed rather than deduced, and what follows from that?",
    "options": [
      {
        "text": "\\((3)\\), because it is the one line the list neither checks nor derives, and both \\((4)\\) and \\((5)\\) depend on it, so the value \\(81\\) is only as secure as \\((3)\\) is",
        "correct": true,
        "feedback": "Correct. Follow the supports: \\((1)\\) names a word, \\((2)\\) is checked against the given terms, \\((4)\\) comes from \\((3)\\) once c is found from the first term, and \\((5)\\) puts \\(n = 20\\) into \\((4)\\). Only \\((3)\\) has nothing behind it — that a pattern rising by a fixed \\(4\\) has nth term \\(4n + c\\) is asserted and not shown — so the 20th term is as secure as \\((3)\\) is and no more."
      },
      {
        "text": "\\((5)\\), because \\(81\\) is the last value the list reaches, and the final value an argument arrives at is what it took for granted",
        "correct": false,
        "feedback": "Chose \\((5)\\), treating the \\(81\\) it reaches as what the list took for granted. The final line was taken for the hidden assumption. \\((5)\\) is worked out: with the nth term \\(4n + 1\\) in hand, putting \\(n = 20\\) gives \\(80 + 1\\), which is \\(81\\). A line reached by calculation from the lines above it is a deduction.",
        "misconceptionId": "G9-OTHER:r1-B"
      },
      {
        "text": "Every one of \\((1)\\) to \\((5)\\), because an argument about a pattern starts from facts it does not prove, and none of the five — not even that \\(9 − 5\\) is \\(4\\) — is proved from outside",
        "correct": false,
        "feedback": "Chose all five lines, down to the subtraction \\(9 − 5 = 4\\). Every line was treated as an assumption because the list proves none of them from outside itself. Lines \\((2)\\), \\((4)\\) and \\((5)\\) are each supported inside the list — by subtraction, by finding c, and by substitution — so they are deduced there, whatever rests further back.",
        "misconceptionId": "G9-OTHER:r1-C"
      },
      {
        "text": "\\((2)\\), because \"each term is \\(4\\) more than the one before\" is where an argument about \\(5\\), \\(9\\), \\(13\\), \\(17\\) and the rest normally starts",
        "correct": false,
        "feedback": "Chose \\((2)\\), as the line where an argument about \\(5\\), \\(9\\), \\(13\\), \\(17\\) normally starts. A line that is usually assumed was taken to be assumed here too. In most work on a pattern the common difference is handed to you; this list checks it, subtracting \\(5\\) from \\(9\\), \\(9\\) from \\(13\\) and \\(13\\) from \\(17\\) and getting \\(4\\) each time, so \\((2)\\) is established inside the list.",
        "misconceptionId": "G9-OTHER:r1-D"
      }
    ],
    "backward": "Continuing a linear pattern and writing its nth term, from Chapter 7 (Ch7).",
    "forward": "Chapter 14, where a general claim about every parallelogram has to be proved rather than checked on examples.",
    "misconceptions": [
      {
        "misconceptionId": "G9-OTHER:r1-B",
        "description": "Chose \\((5)\\), because \\(81\\) is the last value the list reaches, and the final value an argument arrives at is what it took for granted",
        "rootCause": "Not Yet Grouped (Grade 9) — Treating the \\(81\\) it reaches as what the list took for granted.",
        "remediation": "The final line was taken for the hidden assumption. \\((5)\\) is worked out: with the nth term \\(4n + 1\\) in hand, putting \\(n = 20\\) gives \\(80 + 1\\), which is \\(81\\). A line reached by calculation from the lines above it is a deduction."
      },
      {
        "misconceptionId": "G9-OTHER:r1-C",
        "description": "Chose Every one of \\((1)\\) to \\((5)\\), because an argument about a pattern starts from facts it does not prove, and none of the five — not even that \\(9 − 5\\) is \\(4\\) — is proved from outside",
        "rootCause": "Not Yet Grouped (Grade 9) — Down to the subtraction \\(9 − 5 = 4\\).",
        "remediation": "Every line was treated as an assumption because the list proves none of them from outside itself. Lines \\((2)\\), \\((4)\\) and \\((5)\\) are each supported inside the list — by subtraction, by finding c, and by substitution — so they are deduced there, whatever rests further back."
      },
      {
        "misconceptionId": "G9-OTHER:r1-D",
        "description": "Chose \\((2)\\), because \"each term is \\(4\\) more than the one before\" is where an argument about \\(5\\), \\(9\\), \\(13\\), \\(17\\) and the rest normally starts",
        "rootCause": "Not Yet Grouped (Grade 9) — As the line where an argument about \\(5\\), \\(9\\), \\(13\\), \\(17\\) normally starts.",
        "remediation": "A line that is usually assumed was taken to be assumed here too. In most work on a pattern the common difference is handed to you; this list checks it, subtracting \\(5\\) from \\(9\\), \\(9\\) from \\(13\\) and \\(13\\) from \\(17\\) and getting \\(4\\) each time, so \\((2)\\) is established inside the list."
      }
    ]
  },
  {
    "itemId": "r2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Verifying statements and finding counterexamples",
    "question": "This claim is made about parallelograms: \"Every parallelogram whose four sides are equal in length is a square.\" Which of these figures breaks it?",
    "options": [
      {
        "text": "a rectangle \\(8\\) cm by \\(5\\) cm, whose four angles are right angles",
        "correct": false,
        "feedback": "Chose the rectangle \\(8\\) cm by \\(5\\) cm, whose four angles are right angles. What this figure defeats is the neighbouring claim that a parallelogram with four equal angles must be a square, and that is not the claim printed here. Its sides run \\(8\\) cm, \\(5\\) cm, \\(8\\) cm, \\(5\\) cm, so they are not all equal, and the printed claim predicts nothing about it.",
        "misconceptionId": "G9-GRADIENT:r2-A"
      },
      {
        "text": "a square whose sides are each \\(9\\) cm",
        "correct": false,
        "feedback": "Chose the square whose sides are each \\(9\\) cm. Its four sides are equal, so the claim does cover it, and it is a square, which is what the claim predicts of it — so this is one of the cases the claim gets right. A figure breaks a claim by meeting its condition and missing its conclusion.",
        "misconceptionId": "G9-OTHER:r2-B"
      },
      {
        "text": "a rhombus of side \\(6\\) cm whose angles are \\(60\\)°, \\(120\\)°, \\(60\\)° and \\(120\\)°",
        "correct": true,
        "feedback": "Correct. The figure has to be a parallelogram, its four sides have to be equal, and it has to fail to be a square. A rhombus is a parallelogram with four equal sides, so the claim speaks about this one; its angles are \\(60\\)° and \\(120\\)°, while every angle of a square is a right angle, so this figure is not a square. The claim is broken."
      },
      {
        "text": "a parallelogram with one side measured at \\(7\\) cm and its other three sides left unmeasured",
        "correct": false,
        "feedback": "Chose the parallelogram with one side measured at \\(7\\) cm and its other three sides left unmeasured. A single length tells you about one side and leaves the other three open, so there is nothing yet to set against the claim's condition. Measure all four: if they come out equal the angles then decide the case, and if they do not the claim says nothing about this figure.",
        "misconceptionId": "G9-OTHER:r2-D"
      }
    ],
    "backward": "The properties of a rhombus and of a square, from Stage 9 (S9-Ch7).",
    "forward": "Chapter 14 (Ch14), where a figure is given the name of a particular kind of parallelogram only once every condition for that name has been established.",
    "misconceptions": [
      {
        "misconceptionId": "G9-GRADIENT:r2-A",
        "description": "Chose a rectangle \\(8\\) cm by \\(5\\) cm, whose four angles are right angles",
        "rootCause": "Gradient of a Graph Misread — Whose four angles are right angles.",
        "remediation": "What this figure defeats is the neighbouring claim that a parallelogram with four equal angles must be a square, and that is not the claim printed here. Its sides run \\(8\\) cm, \\(5\\) cm, \\(8\\) cm, \\(5\\) cm, so they are not all equal, and the printed claim predicts nothing about it."
      },
      {
        "misconceptionId": "G9-OTHER:r2-B",
        "description": "Chose a square whose sides are each \\(9\\) cm",
        "rootCause": "Not Yet Grouped (Grade 9) — Its four sides are equal, so the claim does cover it, and it is a square, which is what the claim predicts of it — so this is one of the cases the claim gets right.",
        "remediation": "A figure breaks a claim by meeting its condition and missing its conclusion."
      },
      {
        "misconceptionId": "G9-OTHER:r2-D",
        "description": "Chose a parallelogram with one side measured at \\(7\\) cm and its other three sides left unmeasured",
        "rootCause": "Not Yet Grouped (Grade 9) — A single length tells you about one side and leaves the other three open, so there is nothing yet to set against the claim's condition.",
        "remediation": "Measure all four: if they come out equal the angles then decide the case, and if they do not the claim says nothing about this figure."
      }
    ]
  },
  {
    "itemId": "r3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "The fifth postulate and its equivalent forms; what depends on it",
    "question": "In a geometry on a saddle-shaped surface, through a point not on a given line there pass many different lines, none of which ever meets the given line, so Playfair's form of the fifth postulate fails. On this surface the three angles of a triangle add to less than two right angles. Which of these consequences still holds here?",
    "options": [
      {
        "text": "Nothing proved in the Elements can be relied on here, because each of Euclid's propositions is proved from his five postulates taken as a set, so Proposition \\(16\\) is no more secure than Proposition \\(32\\) and both go together",
        "correct": false,
        "feedback": "Chose that nothing can be relied on, with Proposition \\(16\\) falling alongside Proposition \\(32\\). The propositions are not one block: Euclid reaches \\(28\\) of them before the fifth postulate appears, and each of those proofs cites only the other four postulates, the definitions and the common notions. Those \\(28\\) read here exactly as they read in the plane.",
        "misconceptionId": "G9-INCOMPLETE:r3-A"
      },
      {
        "text": "There are no parallel lines on this surface, because parallel means the single line that Playfair's form provides, and where there are many such lines no one of them can be called the parallel",
        "correct": false,
        "feedback": "Chose that no parallels exist here. Euclid's definition is the place to check: parallel straight lines are lines in a plane that never meet however far they are produced, and the many lines described never meet the given line, so all of them are parallel to it. What Playfair's form supplies is that there is only one, and it is the uniqueness that has gone, not the existence.",
        "misconceptionId": "G9-WRONGQ:r3-B"
      },
      {
        "text": "Every geometry in which the fifth postulate fails has triangles whose angles add to less than two right angles, because the shortfall on this surface shows what dropping the postulate does to the \\(180\\) degrees of the plane",
        "correct": false,
        "feedback": "Chose the sweep across every such geometry. One case has been read as the rule. On the surface of a sphere the fifth postulate also fails, and there a triangle of three great-circle arcs can have three right angles, so its angles exceed two right angles. Losing the postulate leaves the sum free, not necessarily smaller.",
        "misconceptionId": "G9-COMPARE:r3-C"
      },
      {
        "text": "An exterior angle of a triangle is still greater than either of the two interior opposite angles, because Euclid proves that at Proposition \\(16\\), among the propositions he reaches before using the fifth postulate at all",
        "correct": true,
        "feedback": "Correct. The result is Proposition \\(16\\), and Proposition \\(29\\) is the first place the fifth postulate is used, so Proposition \\(16\\)'s proof never touches it. A proof that does not use the fifth stays valid wherever the other four postulates hold, which is the case on this surface, so the inequality holds here even though the angle sum does not reach two right angles."
      }
    ],
    "backward": "The exterior angle of a triangle and the angle sum, from Stage 9 (S9-Ch7).",
    "forward": "Chapter 12, where knowing which fact a step rests on is what lets the step be defended.",
    "misconceptions": [
      {
        "misconceptionId": "G9-INCOMPLETE:r3-A",
        "description": "Chose Nothing proved in the Elements can be relied on here, because each of Euclid's propositions is proved from his five postulates taken as a set, so Proposition \\(16\\) is no more secure than Proposition \\(32\\) and both go together",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — With Proposition \\(16\\) falling alongside Proposition \\(32\\).",
        "remediation": "The propositions are not one block: Euclid reaches \\(28\\) of them before the fifth postulate appears, and each of those proofs cites only the other four postulates, the definitions and the common notions. Those \\(28\\) read here exactly as they read in the plane."
      },
      {
        "misconceptionId": "G9-WRONGQ:r3-B",
        "description": "Chose There are no parallel lines on this surface, because parallel means the single line that Playfair's form provides, and where there are many such lines no one of them can be called the parallel",
        "rootCause": "Wrong Value Reported — Euclid's definition is the place to check: parallel straight lines are lines in a plane that never meet however far they are produced, and the many lines described never meet the given line, so all of them are parallel to it.",
        "remediation": "What Playfair's form supplies is that there is only one, and it is the uniqueness that has gone, not the existence."
      },
      {
        "misconceptionId": "G9-COMPARE:r3-C",
        "description": "Chose Every geometry in which the fifth postulate fails has triangles whose angles add to less than two right angles, because the shortfall on this surface shows what dropping the postulate does to the \\(180\\) degrees of the plane",
        "rootCause": "Values Not Actually Compared — One case has been read as the rule.",
        "remediation": "On the surface of a sphere the fifth postulate also fails, and there a triangle of three great-circle arcs can have three right angles, so its angles exceed two right angles. Losing the postulate leaves the sum free, not necessarily smaller."
      }
    ]
  },
  {
    "itemId": "r4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Inductive and deductive reasoning; theorems, conjectures and axioms",
    "question": "This has been proved: for a rectangle whose length \\(p\\) and width \\(q\\) are whole numbers of centimetres, doubling the length and halving the width leaves the area unchanged. The argument is that the new area is \\((2p) × (\\frac{q}{2})\\), which is \\(pq\\), the old area. Which of these wider claims does the argument as given already establish?",
    "options": [
      {
        "text": "For every circle as well as every rectangle, doubling the length and halving the width leaves the area unchanged, as \\(10\\) cm by \\(4\\) cm becoming \\(20\\) cm by \\(2\\) cm shows",
        "correct": false,
        "feedback": "Chose the widening to circles, with \\(10\\) cm by \\(4\\) cm becoming \\(20\\) cm by \\(2\\) cm as the case. That rectangle does keep its area of \\(40\\) cm², and a circle has no length and no width to double or halve, so the claim has nothing to say about one; a domain can be widened only to objects the claim is about.",
        "misconceptionId": "G9-INCOMPLETE:r4-A"
      },
      {
        "text": "For every rectangle, including those whose length and width are fractions of a centimetre, doubling the length and halving the width leaves the area unchanged, because \\((2p) × (\\frac{q}{2}) = pq\\) whatever \\(p\\) and \\(q\\) stand for",
        "correct": true,
        "feedback": "Correct. The argument never uses the sides being whole numbers: it only multiplies \\(2p\\) by \\(\\frac{q}{2}\\) and finds \\(pq\\) again, which happens whatever the two lengths are. So the claim widens from whole-number sides to all sides, and a case shows what that buys: \\(7\\) cm by \\(2.5\\) cm has area \\(17.5\\) cm², and so does \\(14\\) cm by \\(1.25\\) cm."
      },
      {
        "text": "For a rectangle whose length and width are whole numbers of centimetres, doubling the length and halving the width leaves the area unchanged, as \\(8\\) cm by \\(6\\) cm has area \\(48\\) cm² and so does \\(16\\) cm by \\(3\\) cm",
        "correct": false,
        "feedback": "Chose the original claim again, now with \\(8\\) cm by \\(6\\) cm and \\(16\\) cm by \\(3\\) cm beside it. Both have area \\(48\\) cm², so the case is sound and none of the claim is new: this is the statement that was proved, carrying the same whole-number condition. A generalisation has to take in cases the original left out.",
        "misconceptionId": "G9-INCOMPLETE:r4-C"
      },
      {
        "text": "For every rectangle, doubling the length alone leaves the area unchanged, since the argument is about what doubling does to a side, as \\(5\\) cm by \\(4\\) cm becoming \\(10\\) cm by \\(4\\) cm shows",
        "correct": false,
        "feedback": "Chose the version with the halving dropped, taking \\(5\\) cm by \\(4\\) cm to \\(10\\) cm by \\(4\\) cm. Those two do not have the same area: \\(20\\) cm² becomes \\(40\\) cm², because \\(2p × q\\) is \\(2pq\\), twice the old area. A condition the argument multiplies by may not be dropped from the claim.",
        "misconceptionId": "G9-UNITS:r4-D"
      }
    ],
    "backward": "Multiplying lengths that are fractions, from Chapter 3 (Ch3).",
    "forward": "Used wherever a result has to be carried to a wider set of numbers than the one it was stated for.",
    "misconceptions": [
      {
        "misconceptionId": "G9-INCOMPLETE:r4-A",
        "description": "Chose For every circle as well as every rectangle, doubling the length and halving the width leaves the area unchanged, as \\(10\\) cm by \\(4\\) cm becoming \\(20\\) cm by \\(2\\) cm shows",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — With \\(10\\) cm by \\(4\\) cm becoming \\(20\\) cm by \\(2\\) cm as the case.",
        "remediation": "That rectangle does keep its area of \\(40\\) cm², and a circle has no length and no width to double or halve, so the claim has nothing to say about one; a domain can be widened only to objects the claim is about."
      },
      {
        "misconceptionId": "G9-INCOMPLETE:r4-C",
        "description": "Chose For a rectangle whose length and width are whole numbers of centimetres, doubling the length and halving the width leaves the area unchanged, as \\(8\\) cm by \\(6\\) cm has area \\(48\\) cm² and so does \\(16\\) cm by \\(3\\) cm",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Now with \\(8\\) cm by \\(6\\) cm and \\(16\\) cm by \\(3\\) cm beside it.",
        "remediation": "Both have area \\(48\\) cm², so the case is sound and none of the claim is new: this is the statement that was proved, carrying the same whole-number condition. A generalisation has to take in cases the original left out."
      },
      {
        "misconceptionId": "G9-UNITS:r4-D",
        "description": "Chose For every rectangle, doubling the length alone leaves the area unchanged, since the argument is about what doubling does to a side, as \\(5\\) cm by \\(4\\) cm becoming \\(10\\) cm by \\(4\\) cm shows",
        "rootCause": "Unit Conversion Error — Taking \\(5\\) cm by \\(4\\) cm to \\(10\\) cm by \\(4\\) cm.",
        "remediation": "Those two do not have the same area: \\(20\\) cm² becomes \\(40\\) cm², because \\(2p × q\\) is \\(2pq\\), twice the old area. A condition the argument multiplies by may not be dropped from the claim."
      }
    ]
  },
  {
    "itemId": "r5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Statements: always true, sometimes true, false; quantifiers, converse, contrapositive",
    "question": "The claim '\\(n(n + 1)(n + 2)\\) is a multiple of \\(4\\)' holds for some whole numbers \\(n\\) and fails for others. Which of the conditions below makes it hold for every value of \\(n\\) left, while restricting \\(n\\) the least?",
    "options": [
      {
        "text": "Add 'and \\(n\\) is even': then \\(n\\) and \\(n + 2\\) are both even, so the product holds the factor \\(2\\) twice over and is a multiple of \\(4\\), as \\(n = 4\\) gives \\(4 × 5 × 6 = 120\\), which is \\(4 × 30\\)",
        "correct": true,
        "feedback": "Correct. The claim fails at \\(n = 1\\), where \\(1 × 2 × 3 = 6\\) and \\(6\\) leaves \\(2\\) over when divided by \\(4\\). When \\(n\\) is even, \\(n\\) and \\(n + 2\\) are both even, so the product contains the factor \\(2\\) at least twice and is therefore a multiple of \\(4\\); \\(n = 4\\) gives \\(4 × 5 × 6 = 120 = 4 × 30\\). No other condition offered here leaves more values of \\(n\\) in play: the multiples of \\(4\\) all sit among the even numbers, so demanding one narrows the field further than parity does."
      },
      {
        "text": "Add 'and \\(n\\) is a multiple of \\(5\\)': then \\(n(n + 1)(n + 2)\\) is a multiple of \\(4\\), as \\(n = 10\\) gives \\(10 × 11 × 12 = 1320\\), which is \\(4 × 330\\)",
        "correct": false,
        "feedback": "Chose Add 'and \\(n\\) is a multiple of \\(5\\)': then \\(n(n + 1)(n + 2)\\) is a multiple of \\(4\\), as \\(n = 10\\) gives \\(10 × 11 × 12 = 1320\\), which is \\(4 × 330\\). \\(1320\\) really is \\(4 × 330\\) — but being a multiple of \\(5\\) is the condition that would repair a claim about multiples of \\(5\\), and it does nothing for multiples of \\(4\\): \\(n = 5\\) is a multiple of \\(5\\) and \\(5 × 6 × 7 = 210\\), which leaves \\(2\\) over when divided by \\(4\\).",
        "misconceptionId": "G9-OTHER:r5-B"
      },
      {
        "text": "Add 'and \\(n\\) is a multiple of \\(4\\)': then \\(n(n + 1)(n + 2)\\) is a multiple of \\(4\\), as \\(n = 8\\) gives \\(8 × 9 × 10 = 720\\), which is \\(4 × 180\\)",
        "correct": false,
        "feedback": "Chose Add 'and \\(n\\) is a multiple of \\(4\\)': then \\(n(n + 1)(n + 2)\\) is a multiple of \\(4\\), as \\(n = 8\\) gives \\(8 × 9 × 10 = 720\\), which is \\(4 × 180\\). \\(720 = 4 × 180\\), so the example holds and the condition does make the claim true — but it asks more of \\(n\\) than the product needs: \\(n = 6\\) gives \\(6 × 7 × 8 = 336 = 4 × 84\\), and \\(6\\) is no multiple of \\(4\\), so this repair discards cases that work.",
        "misconceptionId": "G9-OTHER:r5-C"
      },
      {
        "text": "Drop 'whole number' and let \\(n\\) take any value: then \\(n(n + 1)(n + 2)\\) is a multiple of \\(4\\), as \\(n = 2\\) gives \\(2 × 3 × 4 = 24\\), which is \\(4 × 6\\), and \\(n = 0\\) gives \\(0 × 1 × 2 = 0\\), which is \\(4 × 0\\)",
        "correct": false,
        "feedback": "Chose Drop 'whole number' and let \\(n\\) take any value: then \\(n(n + 1)(n + 2)\\) is a multiple of \\(4\\), as \\(n = 2\\) gives \\(2 × 3 × 4 = 24\\), which is \\(4 × 6\\), and \\(n = 0\\) gives \\(0 × 1 × 2 = 0\\), which is \\(4 × 0\\). Both lines are right, since \\(24 = 4 × 6\\) and \\(0 = 4 × 0\\), but the task is to rule out the values where the claim fails, and widening the values \\(n\\) may take keeps every one of them, \\(n = 1\\) included.",
        "misconceptionId": "G9-NUMSET:r5-D"
      }
    ],
    "backward": "Testing a number for the factors it contains, from Chapter 1 (Ch1).",
    "forward": "The later work where a condition added to a general claim is tested for whether it can be loosened and still carry the claim.",
    "misconceptions": [
      {
        "misconceptionId": "G9-OTHER:r5-B",
        "description": "Chose Add 'and \\(n\\) is a multiple of \\(5\\)': then \\(n(n + 1)(n + 2)\\) is a multiple of \\(4\\), as \\(n = 10\\) gives \\(10 × 11 × 12 = 1320\\), which is \\(4 × 330\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — \\(1320\\) really is \\(4 × 330\\) — but being a multiple of \\(5\\) is the condition that would repair a claim about multiples of \\(5\\), and it does nothing for multiples of \\(4\\): \\(n = 5\\) is a multiple of \\(5\\) and \\(5 × 6 × 7 = 210\\), which leaves \\(2\\) over when divided by \\(4\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G9-OTHER:r5-C",
        "description": "Chose Add 'and \\(n\\) is a multiple of \\(4\\)': then \\(n(n + 1)(n + 2)\\) is a multiple of \\(4\\), as \\(n = 8\\) gives \\(8 × 9 × 10 = 720\\), which is \\(4 × 180\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — \\(720 = 4 × 180\\), so the example holds and the condition does make the claim true — but it asks more of \\(n\\) than the product needs: \\(n = 6\\) gives \\(6 × 7 × 8 = 336 = 4 × 84\\), and \\(6\\) is no multiple of \\(4\\), so this repair discards cases that work.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G9-NUMSET:r5-D",
        "description": "Chose Drop 'whole number' and let \\(n\\) take any value: then \\(n(n + 1)(n + 2)\\) is a multiple of \\(4\\), as \\(n = 2\\) gives \\(2 × 3 × 4 = 24\\), which is \\(4 × 6\\), and \\(n = 0\\) gives \\(0 × 1 × 2 = 0\\), which is \\(4 × 0\\)",
        "rootCause": "Number Set Classification Confused — Both lines are right, since \\(24 = 4 × 6\\) and \\(0 = 4 × 0\\), but the task is to rule out the values where the claim fails, and widening the values \\(n\\) may take keeps every one of them, \\(n = 1\\) included.",
        "remediation": "A number is rational if it can be written as a fraction of integers; its decimal either stops or repeats."
      }
    ]
  },
  {
    "itemId": "r6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Checking a short proof",
    "question": "Given: \\(x\\) is a number with \\(x^{2} &gt; x\\). A student argues that \\(x &gt; 1\\): \\((1)\\) \\(x^{2} &gt; x\\), which is given. \\((2)\\) \\(x^{2} − x &gt; 0\\), taking \\(x\\) from each side. \\((3)\\) \\(x(x − 1) &gt; 0\\), taking out the common factor \\(x\\). \\((4)\\) \\(x − 1 &gt; 0\\), dividing each side by \\(x\\). \\((5)\\) So \\(x &gt; 1\\), adding \\(1\\) to each side. Which case does the argument leave out?",
    "options": [
      {
        "text": "\\(x = 0\\), where line \\((3)\\) reads \\(0 × (0 − 1) &gt; 0\\), which is false, and line \\((4)\\) then divides each side by \\(0\\), a division that cannot be carried out",
        "correct": false,
        "feedback": "Chose \\(x = 0\\). At \\(x = 0\\) the Given itself fails, since \\(x^{2} = 0\\) is not greater than \\(0\\), so this value is shut out before line \\((3)\\) is ever written, let alone line \\((4)\\); the case the proof never meets is \\(x\\) negative, where the division is by a number that is not \\(0\\).",
        "misconceptionId": "G9-SIGN:r6-A"
      },
      {
        "text": "No case is needed here: at \\(x = 4\\) the Given holds and \\(x(x − 1)\\) is \\(4 × 3\\), both factors positive, so the division at line \\((4)\\) is sound and line \\((5)\\) follows",
        "correct": false,
        "feedback": "Chose the claim that no case is needed, on the strength of \\(x = 4\\). At \\(4\\) the Given does hold, both factors are positive and the division is sound, so the argument works there. But that is one of the values the Given allows and not all of them: it allows \\(x\\) negative too, and then \\(x\\) and \\(x − 1\\) are both negative, their product is still positive, and dividing by \\(x\\) turns the inequality round.",
        "misconceptionId": "G9-ROUND:r6-B"
      },
      {
        "text": "\\(x = 2\\), where \\(x^{2} = 4\\) is greater than \\(x = 2\\) and \\(x − 1 = 1\\) is greater than \\(0\\), so \\(x &gt; 1\\) holds exactly as the argument says",
        "correct": false,
        "feedback": "Chose \\(x = 2\\). At \\(x = 2\\) the argument works and its conclusion is true, so this is a case already covered; a case that comes out right cannot be the one the proof has overlooked.",
        "misconceptionId": "G9-OTHER:r6-C"
      },
      {
        "text": "\\(x\\) negative, say \\(x = −2\\), where \\(x^{2} = 4\\) is greater than \\(−2\\), but dividing by the negative \\(x\\) turns the inequality round, giving \\(x − 1 &lt; 0\\) and \\(x &lt; 1\\)",
        "correct": true,
        "feedback": "Correct. Line \\((4)\\) divides by \\(x\\), and the Given never says \\(x\\) is positive. Taking \\(x = −2\\) satisfies \\(x^{2} &gt; x\\), because \\(4 &gt; −2\\), but dividing \\(x(x − 1) &gt; 0\\) by a negative \\(x\\) reverses the inequality to \\(x − 1 &lt; 0\\), so the conclusion \\(x &gt; 1\\) does not hold. The proof is sound for \\(x &gt; 1\\) and has nothing to say about negative \\(x\\)."
      }
    ],
    "backward": "Comparing positive and negative numbers, from Chapter 1 (Ch1).",
    "forward": "Later work where a statement has to be checked on negative values as well as on positive ones.",
    "misconceptions": [
      {
        "misconceptionId": "G9-SIGN:r6-A",
        "description": "Chose \\(x = 0\\), where line \\((3)\\) reads \\(0 × (0 − 1) &gt; 0\\), which is false, and line \\((4)\\) then divides each side by \\(0\\), a division that cannot be carried out",
        "rootCause": "Sign Error (Negative Numbers) — At \\(x = 0\\) the Given itself fails, since \\(x^{2} = 0\\) is not greater than \\(0\\), so this value is shut out before line \\((3)\\) is ever written, let alone line \\((4)\\); the case the proof never meets is \\(x\\) negative, where the division is by a number that is not \\(0\\).",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G9-ROUND:r6-B",
        "description": "Chose No case is needed here: at \\(x = 4\\) the Given holds and \\(x(x − 1)\\) is \\(4 × 3\\), both factors positive, so the division at line \\((4)\\) is sound and line \\((5)\\) follows",
        "rootCause": "Rounding or Significant Figures Error — On the strength of \\(x = 4\\).",
        "remediation": "At \\(4\\) the Given does hold, both factors are positive and the division is sound, so the argument works there. But that is one of the values the Given allows and not all of them: it allows \\(x\\) negative too, and then \\(x\\) and \\(x − 1\\) are both negative, their product is still positive, and dividing by \\(x\\) turns the inequality round."
      },
      {
        "misconceptionId": "G9-OTHER:r6-C",
        "description": "Chose \\(x = 2\\), where \\(x^{2} = 4\\) is greater than \\(x = 2\\) and \\(x − 1 = 1\\) is greater than \\(0\\), so \\(x &gt; 1\\) holds exactly as the argument says",
        "rootCause": "Not Yet Grouped (Grade 9) — At \\(x = 2\\) the argument works and its conclusion is true, so this is a case already covered; a case that comes out right cannot be the one the proof has overlooked.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "r7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Euclid's framework: definitions, postulates, common notions, and what each one justifies",
    "question": "A student needs the circle with centre P that passes through the given point Q, and wants to use only Euclid's third postulate, that a circle may be drawn with any centre and any radius. Which account of what the postulate gives here is right?",
    "options": [
      {
        "text": "It gives the circle with centre P and radius PQ only when PQ is the radius already used earlier in the construction, since the postulate allows one radius at a time and PQ has been called for at no earlier stage",
        "correct": false,
        "feedback": "Chose the account that makes PQ wait its turn, on the ground that no earlier stage has called for it. The words \"any radius\" were heard as \"any radius you have drawn with already\", so the circle through Q was ruled out until some earlier step had used PQ. The choice of radius is free at every stage, and PQ serves as well at the first step as at the tenth.",
        "misconceptionId": "G9-OTHER:r7-A"
      },
      {
        "text": "It gives the circle with centre P and radius PQ, and reading the radius off that circle once it is drawn also gives the length of PQ in centimetres, which comes out at \\(4\\) cm for a circle that size",
        "correct": false,
        "feedback": "Chose the account that gets a length out of the drawn circle, and named \\(4\\) cm for PQ. The act of drawing was taken to include reading a scale. What the postulate yields is a curve every point of which stands at PQ from P; the distance PQ was in hand before the circle existed, and a drawn figure turns no distance into a number of centimetres by itself, so the \\(4\\) cm came off a ruler nobody was given.",
        "misconceptionId": "G9-OTHER:r7-B"
      },
      {
        "text": "It gives the circle with centre P and radius PQ, and no more than that: it does not report how many centimetres PQ is, and it does not require PQ to have served as a radius before",
        "correct": true,
        "feedback": "Correct. The postulate offers a free choice of centre and a free choice of radius. Take P for the centre and the distance PQ for the radius, and the circle it grants passes through Q. Two things it does not grant: a number for PQ, and any condition about PQ having served as a radius already."
      },
      {
        "text": "It gives the circle through P, Q and any third point you care to name, anywhere off the line PQ, since a centre and a radius are settled once three points are fixed",
        "correct": false,
        "feedback": "Chose the circle through P, Q and a third point off the line PQ. The postulate was stretched to cover any circle that can be described. Fix three points and a centre still has to be found by argument; this postulate works from a centre and a radius you are already holding.",
        "misconceptionId": "G9-OTHER:r7-D"
      }
    ],
    "backward": "Fixing a point by its distance from a given point, from Stage 9 (S9-Ch13).",
    "forward": "Chapter 15, where an argument about a circle starts from a centre and a radius rather than from a measured length.",
    "misconceptions": [
      {
        "misconceptionId": "G9-OTHER:r7-A",
        "description": "Chose It gives the circle with centre P and radius PQ only when PQ is the radius already used earlier in the construction, since the postulate allows one radius at a time and PQ has been called for at no earlier stage",
        "rootCause": "Not Yet Grouped (Grade 9) — On the ground that no earlier stage has called for it.",
        "remediation": "The words \"any radius\" were heard as \"any radius you have drawn with already\", so the circle through Q was ruled out until some earlier step had used PQ. The choice of radius is free at every stage, and PQ serves as well at the first step as at the tenth."
      },
      {
        "misconceptionId": "G9-OTHER:r7-B",
        "description": "Chose It gives the circle with centre P and radius PQ, and reading the radius off that circle once it is drawn also gives the length of PQ in centimetres, which comes out at \\(4\\) cm for a circle that size",
        "rootCause": "Not Yet Grouped (Grade 9) — Named \\(4\\) cm for PQ.",
        "remediation": "The act of drawing was taken to include reading a scale. What the postulate yields is a curve every point of which stands at PQ from P; the distance PQ was in hand before the circle existed, and a drawn figure turns no distance into a number of centimetres by itself, so the \\(4\\) cm came off a ruler nobody was given."
      },
      {
        "misconceptionId": "G9-OTHER:r7-D",
        "description": "Chose It gives the circle through P, Q and any third point you care to name, anywhere off the line PQ, since a centre and a radius are settled once three points are fixed",
        "rootCause": "Not Yet Grouped (Grade 9) — Q and a third point off the line PQ.",
        "remediation": "The postulate was stretched to cover any circle that can be described. Fix three points and a centre still has to be found by argument; this postulate works from a centre and a radius you are already holding."
      }
    ]
  },
  {
    "itemId": "r8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Verifying statements and finding counterexamples",
    "question": "This statement is true: \"If a quadrilateral is a rectangle, then its two diagonals are equal in length.\" Which figure breaks its converse, that every quadrilateral with two equal diagonals is a rectangle?",
    "options": [
      {
        "text": "a rectangle \\(12\\) cm by \\(5\\) cm whose four angles are each \\(90\\)° and whose two diagonals each measure \\(13\\) cm, so equal diagonals appear in a figure that is a rectangle",
        "correct": false,
        "feedback": "Chose the rectangle \\(12\\) cm by \\(5\\) cm whose four angles are each \\(90\\)° and whose two diagonals each measure \\(13\\) cm, so equal diagonals appear in a figure that is a rectangle. Nothing in that reading goes wrong, and the direction it checks is the one the stem has already granted: rectangle first, equal diagonals after. The converse is entered from the other end, so the figure put forward has to start with equal diagonals and then fail to be a rectangle.",
        "misconceptionId": "G9-AREA:r8-A"
      },
      {
        "text": "an isosceles trapezium with parallel sides \\(21\\) cm and \\(9\\) cm and both sloping sides \\(10\\) cm, whose two diagonals are equal in length though no angle of it is a right angle",
        "correct": true,
        "feedback": "Correct. The converse's condition is equal diagonals, and its conclusion is that the figure is a rectangle. This trapezium has its two sloping sides equal, at \\(10\\) cm each, and a trapezium built that way has its two diagonals equal, so the condition holds. No angle of it is a right angle, so it is not a rectangle, and the conclusion fails. The converse is broken."
      },
      {
        "text": "a parallelogram with no right angle whose diagonals are \\(9\\) cm and \\(6\\) cm, so the diagonals are unequal and it is not a rectangle",
        "correct": false,
        "feedback": "Chose the parallelogram with no right angle whose diagonals are \\(9\\) cm and \\(6\\) cm, so the diagonals are unequal and it is not a rectangle. This figure fits the statement read backwards — unequal diagonals, not a rectangle — which is the original statement over again rather than its converse. The converse can only be broken by a figure whose diagonals are equal.",
        "misconceptionId": "G9-WRONGQ:r8-C"
      },
      {
        "text": "a square of side \\(5\\) cm, whose diagonals are equal and which is itself a rectangle, so neither direction is broken",
        "correct": false,
        "feedback": "Chose the square of side \\(5\\) cm, whose diagonals are equal and which is itself a rectangle, so neither direction is broken. True of a square, and useless here for that reason: a square is a rectangle, so it meets the converse's condition and its conclusion, leaving the converse standing.",
        "misconceptionId": "G9-AREA:r8-D"
      }
    ],
    "backward": "The properties of rectangles, squares and trapeziums, from Stage 9 (S9-Ch7).",
    "forward": "The quadrilateral proofs ahead, where a property is used only in the direction that has been established.",
    "misconceptions": [
      {
        "misconceptionId": "G9-AREA:r8-A",
        "description": "Chose a rectangle \\(12\\) cm by \\(5\\) cm whose four angles are each \\(90\\)° and whose two diagonals each measure \\(13\\) cm, so equal diagonals appear in a figure that is a rectangle",
        "rootCause": "Area Under a Graph Taken as the Wrong Shape — Equal diagonals appear in a figure that is a rectangle.",
        "remediation": "Nothing in that reading goes wrong, and the direction it checks is the one the stem has already granted: rectangle first, equal diagonals after. The converse is entered from the other end, so the figure put forward has to start with equal diagonals and then fail to be a rectangle."
      },
      {
        "misconceptionId": "G9-WRONGQ:r8-C",
        "description": "Chose a parallelogram with no right angle whose diagonals are \\(9\\) cm and \\(6\\) cm, so the diagonals are unequal and it is not a rectangle",
        "rootCause": "Wrong Value Reported — The diagonals are unequal and it is not a rectangle.",
        "remediation": "This figure fits the statement read backwards — unequal diagonals, not a rectangle — which is the original statement over again rather than its converse. The converse can only be broken by a figure whose diagonals are equal."
      },
      {
        "misconceptionId": "G9-AREA:r8-D",
        "description": "Chose a square of side \\(5\\) cm, whose diagonals are equal and which is itself a rectangle, so neither direction is broken",
        "rootCause": "Area Under a Graph Taken as the Wrong Shape — Whose diagonals are equal and which is itself a rectangle, so neither direction is broken.",
        "remediation": "True of a square, and useless here for that reason: a square is a rectangle, so it meets the converse's condition and its conclusion, leaving the converse standing."
      }
    ]
  },
  {
    "itemId": "r9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "The fifth postulate and its equivalent forms; what depends on it",
    "question": "A straight ladder rests across a narrow corridor whose two walls are parallel, touching the first wall at A and the second at B. At A the angle between the ladder AB and the first wall, measured up the wall, is \\((3x + 11)\\) degrees. At B the angle between the ladder BA and the second wall, measured down the wall, is \\((x + 61)\\) degrees. Those two angles are an alternate pair. Find the angle at B between the ladder and the second wall measured up the wall, and name the fact that carries the angle across the corridor.",
    "options": [
      {
        "text": "\\(86\\) degrees, carried across by equal alternate angles: \\(3x + 11 = x + 61\\) gives \\(x = 25\\), so each of the two given angles is \\(86\\) degrees, and the angle between the ladder and the second wall is that same \\(86\\) degrees",
        "correct": false,
        "feedback": "Chose \\(86\\) degrees as the angle asked for. The equation and the fact are both right, and one step is missing. The \\(86\\) degrees is the angle at B measured down the wall, which is the angle the question gave; the angle asked for is measured up the same wall, and the two together lie on one side of a straight wall, so the answer is \\(180\\) - \\(86 = 94\\) degrees.",
        "misconceptionId": "G9-OTHER:r9-A"
      },
      {
        "text": "\\(92\\) degrees, carried across by supplementary alternate angles: \\(3x + 11\\) and \\(x + 61\\) add to \\(180\\), so \\(4x = 108\\) and \\(x = 27\\), which puts \\(88\\) degrees down the wall and leaves \\(92\\) degrees up it",
        "correct": false,
        "feedback": "Chose \\(92\\) degrees by adding the two given angles to \\(180\\). An alternate pair across a corridor of parallel walls is equal, not supplementary, and the question says the pair is alternate: setting the two expressions equal gives \\(2x = 50\\) and \\(x = 25\\), so each given angle is \\(86\\) degrees, not the \\(88\\) degrees that \\(4x = 108\\) produces. The angle up the wall is then \\(180\\) - \\(86 = 94\\) degrees.",
        "misconceptionId": "G9-SIMULT:r9-B"
      },
      {
        "text": "\\(94\\) degrees, carried across by equal corresponding angles: \\(3x + 11 = x + 61\\) gives \\(x = 25\\), so the two given angles are a corresponding pair, each of \\(86\\) degrees, and the angles at B on one side of the wall leave \\(94\\) degrees",
        "correct": false,
        "feedback": "Chose the corresponding-angle name. The \\(94\\) degrees is right, and the pair has been misnamed. A corresponding pair would have one angle between the walls and one outside them, on the same side of the ladder; these two are both between the walls and on opposite sides of the ladder, which is what alternate means, and the question states it.",
        "misconceptionId": "G9-SIMULT:r9-C"
      },
      {
        "text": "\\(94\\) degrees, carried across by equal alternate angles: \\(3x + 11 = x + 61\\) gives \\(x = 25\\), so each of the two given angles is \\(86\\) degrees, and the two angles at B up and down the same wall make two right angles",
        "correct": true,
        "feedback": "Correct. The two given angles are alternate, so they are equal: \\(3x + 11 = x + 61\\) gives \\(2x = 50\\) and \\(x = 25\\), and each angle is \\(86\\) degrees. The angle at B measured down the wall is therefore \\(86\\) degrees, and the angles measured up and down the same wall from the ladder are on one side of a straight line, so the angle asked for is \\(180\\) - \\(86 = 94\\) degrees."
      }
    ],
    "backward": "Forming and solving a linear equation from two expressions set equal, from Chapter 6 (Ch6).",
    "forward": "Chapter 12, where a computed angle is accepted only with the parallel-line fact that produced it.",
    "misconceptions": [
      {
        "misconceptionId": "G9-OTHER:r9-A",
        "description": "Chose \\(86\\) degrees, carried across by equal alternate angles: \\(3x + 11 = x + 61\\) gives \\(x = 25\\), so each of the two given angles is \\(86\\) degrees, and the angle between the ladder and the second wall is that same \\(86\\) degrees",
        "rootCause": "Not Yet Grouped (Grade 9) — The equation and the fact are both right, and one step is missing.",
        "remediation": "The \\(86\\) degrees is the angle at B measured down the wall, which is the angle the question gave; the angle asked for is measured up the same wall, and the two together lie on one side of a straight wall, so the answer is \\(180\\) - \\(86 = 94\\) degrees."
      },
      {
        "misconceptionId": "G9-SIMULT:r9-B",
        "description": "Chose \\(92\\) degrees, carried across by supplementary alternate angles: \\(3x + 11\\) and \\(x + 61\\) add to \\(180\\), so \\(4x = 108\\) and \\(x = 27\\), which puts \\(88\\) degrees down the wall and leaves \\(92\\) degrees up it",
        "rootCause": "Simultaneous Equations Substitution Error — An alternate pair across a corridor of parallel walls is equal, not supplementary, and the question says the pair is alternate: setting the two expressions equal gives \\(2x = 50\\) and \\(x = 25\\), so each given angle is \\(86\\) degrees, not the \\(88\\) degrees that \\(4x = 108\\) produces.",
        "remediation": "The angle up the wall is then \\(180\\) - \\(86 = 94\\) degrees."
      },
      {
        "misconceptionId": "G9-SIMULT:r9-C",
        "description": "Chose \\(94\\) degrees, carried across by equal corresponding angles: \\(3x + 11 = x + 61\\) gives \\(x = 25\\), so the two given angles are a corresponding pair, each of \\(86\\) degrees, and the angles at B on one side of the wall leave \\(94\\) degrees",
        "rootCause": "Simultaneous Equations Substitution Error — The \\(94\\) degrees is right, and the pair has been misnamed.",
        "remediation": "A corresponding pair would have one angle between the walls and one outside them, on the same side of the ladder; these two are both between the walls and on opposite sides of the ladder, which is what alternate means, and the question states it."
      }
    ]
  },
  {
    "itemId": "r10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Inductive and deductive reasoning; theorems, conjectures and axioms",
    "question": "Given: a rectangle is cut along the straight line joining one corner to the corner opposite. A student argues: \\((1)\\) In the rectangles \\(8\\) cm by \\(5\\) cm, \\(6\\) cm by \\(3\\) cm and \\(10\\) cm by \\(7\\) cm the two pieces came out equal in area each time, so the cut looks as though it always halves the rectangle. \\((2)\\) Both pieces are triangles, and each has the rectangle's length as its base and the rectangle's width as its height. \\((3)\\) Half the base times the height is the same number for both pieces, so the two pieces are equal in area in every rectangle. How should the three steps be labelled?",
    "options": [
      {
        "text": "The given, that the cut runs from one corner to the corner opposite, is the deduction here, since every later line follows from it, and steps \\(1\\), \\(2\\) and \\(3\\) are all inductive, each of them about the \\(8\\) cm by \\(5\\) cm, \\(6\\) cm by \\(3\\) cm and \\(10\\) cm by \\(7\\) cm rectangles",
        "correct": false,
        "feedback": "Chose the given as a deduction, with all three steps tied to the \\(8\\) cm by \\(5\\) cm, \\(6\\) cm by \\(3\\) cm and \\(10\\) cm by \\(7\\) cm rectangles. The given is what the argument is handed at the start, so there is nothing above it for it to be deduced from; and only step \\(1\\) is about those three rectangles, since steps \\(2\\) and \\(3\\) never measure one.",
        "misconceptionId": "G9-INCOMPLETE:r10-A"
      },
      {
        "text": "All three steps are inductive: step \\(1\\) looks at the \\(8\\) cm by \\(5\\) cm, \\(6\\) cm by \\(3\\) cm and \\(10\\) cm by \\(7\\) cm rectangles, step \\(2\\) describes the two pieces they were cut into, and step \\(3\\) draws a general claim from them",
        "correct": false,
        "feedback": "Chose all three steps as inductive, step \\(2\\) among them. Step 1 is inductive, and steps \\(2\\) and \\(3\\) never look at a particular rectangle: step \\(2\\) reads off what the cut must produce in any rectangle, and step \\(3\\) computes with \"length\" and \"width\" rather than with \\(8\\) and \\(5\\).",
        "misconceptionId": "G9-WRONGQ:r10-B"
      },
      {
        "text": "\\((1)\\) inductive, because three rectangles that came out equal are taken as a sign that all rectangles do; \\((2)\\) deductive, because the base and height of each piece follow from the way the cut was made; \\((3)\\) deductive, because equal areas follow from half base times height",
        "correct": true,
        "feedback": "Correct. Step 1 takes three rectangles that worked and reads a general claim off them, which is inductive and could still be wrong. Step 2 is forced by the cut itself: a corner-to-corner line leaves two triangles, each standing on a full side of the rectangle with the other side as its height. Step 3 applies half base times height to both and gets one number, so the general claim is settled rather than suggested."
      },
      {
        "text": "The deductive part of the argument is its conclusion, that the two pieces are equal in area in every rectangle, and steps \\(1\\), \\(2\\) and \\(3\\) are the inductive work leading up to it, from the \\(8\\) cm by \\(5\\) cm rectangle to half base times height",
        "correct": false,
        "feedback": "Chose the conclusion as the deductive part, with the \\(8\\) cm by \\(5\\) cm rectangle counted as inductive work. The sentence that ends step \\(3\\) is what the argument arrives at, not a step that does work; labelling it leaves open which step deduced it, and that is step \\(3\\)'s calculation with base and height.",
        "misconceptionId": "G9-COUNT:r10-D"
      }
    ],
    "backward": "The area of a triangle as half the base times the height, from earlier years.",
    "forward": "Used wherever the part of an argument that carries the proof has to be separated from the cases that prompted it.",
    "misconceptions": [
      {
        "misconceptionId": "G9-INCOMPLETE:r10-A",
        "description": "Chose The given, that the cut runs from one corner to the corner opposite, is the deduction here, since every later line follows from it, and steps \\(1\\), \\(2\\) and \\(3\\) are all inductive, each of them about the \\(8\\) cm by \\(5\\) cm, \\(6\\) cm by \\(3\\) cm and \\(10\\) cm by \\(7\\) cm rectangles",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — With all three steps tied to the \\(8\\) cm by \\(5\\) cm, \\(6\\) cm by \\(3\\) cm and \\(10\\) cm by \\(7\\) cm rectangles.",
        "remediation": "The given is what the argument is handed at the start, so there is nothing above it for it to be deduced from; and only step \\(1\\) is about those three rectangles, since steps \\(2\\) and \\(3\\) never measure one."
      },
      {
        "misconceptionId": "G9-WRONGQ:r10-B",
        "description": "Chose All three steps are inductive: step \\(1\\) looks at the \\(8\\) cm by \\(5\\) cm, \\(6\\) cm by \\(3\\) cm and \\(10\\) cm by \\(7\\) cm rectangles, step \\(2\\) describes the two pieces they were cut into, and step \\(3\\) draws a general claim from them",
        "rootCause": "Wrong Value Reported — Step \\(2\\) among them.",
        "remediation": "Step 1 is inductive, and steps \\(2\\) and \\(3\\) never look at a particular rectangle: step \\(2\\) reads off what the cut must produce in any rectangle, and step \\(3\\) computes with \"length\" and \"width\" rather than with \\(8\\) and \\(5\\)."
      },
      {
        "misconceptionId": "G9-COUNT:r10-D",
        "description": "Chose The deductive part of the argument is its conclusion, that the two pieces are equal in area in every rectangle, and steps \\(1\\), \\(2\\) and \\(3\\) are the inductive work leading up to it, from the \\(8\\) cm by \\(5\\) cm rectangle to half base times height",
        "rootCause": "Counting Off-By-One — With the \\(8\\) cm by \\(5\\) cm rectangle counted as inductive work.",
        "remediation": "The sentence that ends step \\(3\\) is what the argument arrives at, not a step that does work; labelling it leaves open which step deduced it, and that is step \\(3\\)'s calculation with base and height."
      }
    ]
  },
  {
    "itemId": "r11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Statements: always true, sometimes true, false; quantifiers, converse, contrapositive",
    "question": "Priya writes \\(3(x + 2) = 3x + 6\\) and \\(3(x + 2) = 2x + 10\\) one under the other. One of the two lines is true for every value of \\(x\\) and the other only for particular values — which is which, and what is the solution set of the second kind?",
    "options": [
      {
        "text": "Both lines are true whatever \\(x\\) stands for, and \\(x = 4\\) bears that out: there \\(3(x + 2) = 18\\), while \\(3x + 6 = 18\\) and \\(2x + 10 = 18\\) as well, so neither singles out a value",
        "correct": false,
        "feedback": "Chose Both lines are true whatever \\(x\\) stands for, and \\(x = 4\\) bears that out: there \\(3(x + 2) = 18\\), while \\(3x + 6 = 18\\) and \\(2x + 10 = 18\\) as well, so neither singles out a value. Each of those three values really is \\(18\\) — but a value at which two sides agree is a solution of that line, not a promise about the rest: at \\(x = 0\\) the line ending in \\(2x + 10\\) gives \\(6\\) on the left and \\(10\\) on the right.",
        "misconceptionId": "G9-OTHER:r11-A"
      },
      {
        "text": "The line ending in \\(3x + 6\\) is true whatever \\(x\\) stands for; the other line is satisfied by \\(x = 4\\) and by nothing else, which is what \\(3x + 6 = 2x + 10\\) leaves",
        "correct": true,
        "feedback": "Correct. Multiplying \\(3\\) into the bracket gives \\(3x + 6\\), so the first line puts the same quantity on both of its sides and no choice of \\(x\\) can disturb it. The second line is a different kind of sentence: it demands \\(3x + 6 = 2x + 10\\), and subtracting \\(2x\\) from each side leaves \\(x + 6 = 10\\), which \\(x = 4\\) alone satisfies."
      },
      {
        "text": "The line ending in \\(3x + 6\\) fails, because \\(3(x + 2)\\) comes to \\(3x + 2\\) and not \\(3x + 6\\); the other line is satisfied by \\(x = 4\\) and by no other number at all",
        "correct": false,
        "feedback": "Chose The line ending in \\(3x + 6\\) fails, because \\(3(x + 2)\\) comes to \\(3x + 2\\) and not \\(3x + 6\\); the other line is satisfied by \\(x = 4\\) and by no other number at all. The second half of this is right, and \\(x = 4\\) is where that line is satisfied — but multiplying a bracket by \\(3\\) multiplies both terms inside it, giving \\(3x + 6\\), so the line said to fail is in fact one that holds whatever \\(x\\) stands for.",
        "misconceptionId": "G9-WRONGOP:r11-C"
      },
      {
        "text": "The line ending in \\(3x + 6\\) is true whatever \\(x\\) stands for; the other line is satisfied by \\(x = −4\\), the number that taking \\(2x\\) from \\(3x\\) and \\(10\\) from \\(6\\) leaves",
        "correct": false,
        "feedback": "Chose The line ending in \\(3x + 6\\) is true whatever \\(x\\) stands for; the other line is satisfied by \\(x = −4\\), the number that taking \\(2x\\) from \\(3x\\) and \\(10\\) from \\(6\\) leaves. The subtraction \\(6 − 10 = −4\\) is right, but the \\(6\\) and the \\(10\\) sit on opposite sides of the equation, so the \\(6\\) crosses over to give \\(10 − 6 = 4\\); checking \\(x = −4\\) in that line gives \\(−6\\) on the left and \\(2\\) on the right.",
        "misconceptionId": "G9-WRONGOP:r11-D"
      }
    ],
    "backward": "Solving an equation in one unknown, from Chapter 6 (Ch6).",
    "forward": "The later proofs where solving an equation and rewriting an expression do different jobs.",
    "misconceptions": [
      {
        "misconceptionId": "G9-OTHER:r11-A",
        "description": "Chose Both lines are true whatever \\(x\\) stands for, and \\(x = 4\\) bears that out: there \\(3(x + 2) = 18\\), while \\(3x + 6 = 18\\) and \\(2x + 10 = 18\\) as well, so neither singles out a value",
        "rootCause": "Not Yet Grouped (Grade 9) — Each of those three values really is \\(18\\) — but a value at which two sides agree is a solution of that line, not a promise about the rest: at \\(x = 0\\) the line ending in \\(2x + 10\\) gives \\(6\\) on the left and \\(10\\) on the right.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G9-WRONGOP:r11-C",
        "description": "Chose The line ending in \\(3x + 6\\) fails, because \\(3(x + 2)\\) comes to \\(3x + 2\\) and not \\(3x + 6\\); the other line is satisfied by \\(x = 4\\) and by no other number at all",
        "rootCause": "Wrong Operation Substituted — The second half of this is right, and \\(x = 4\\) is where that line is satisfied — but multiplying a bracket by \\(3\\) multiplies both terms inside it, giving \\(3x + 6\\), so the line said to fail is in fact one that holds whatever \\(x\\) stands for.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G9-WRONGOP:r11-D",
        "description": "Chose The line ending in \\(3x + 6\\) is true whatever \\(x\\) stands for; the other line is satisfied by \\(x = −4\\), the number that taking \\(2x\\) from \\(3x\\) and \\(10\\) from \\(6\\) leaves",
        "rootCause": "Wrong Operation Substituted — The subtraction \\(6 − 10 = −4\\) is right, but the \\(6\\) and the \\(10\\) sit on opposite sides of the equation, so the \\(6\\) crosses over to give \\(10 − 6 = 4\\); checking \\(x = −4\\) in that line gives \\(−6\\) on the left and \\(2\\) on the right.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "r12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Checking a short proof",
    "question": "A positive whole number \\(n\\) is known to satisfy three facts: \\((1)\\) \\(n\\) is a multiple of \\(4\\); \\((2)\\) \\(n\\) is a multiple of \\(6\\); \\((3)\\) \\(n\\) is less than \\(30\\). What can be concluded about \\(n\\), and which of the three facts does that conclusion need?",
    "options": [
      {
        "text": "\\(n\\) is \\(12\\) or \\(n\\) is \\(24\\), from all three facts: facts \\((1)\\) and \\((2)\\) make \\(n\\) a multiple of \\(12\\), and fact \\((3)\\) leaves only these two",
        "correct": true,
        "feedback": "Correct. A number that is a multiple of both \\(4\\) and \\(6\\) is a multiple of \\(12\\), since \\(12\\) is the smallest number both of them divide. The multiples of \\(12\\) are \\(12\\), \\(24\\), \\(36\\), and fact \\((3)\\) cuts that list to \\(12\\) and \\(24\\), so all three facts are used and the conclusion is the pair."
      },
      {
        "text": "\\(n = 24\\), from facts \\((1)\\), \\((2)\\) and \\((3)\\) together, since \\(24\\) is a multiple of \\(4\\) and of \\(6\\) and is less than \\(30\\)",
        "correct": false,
        "feedback": "Chose \\(n = 24\\). Both \\(12\\) and \\(24\\) meet all three facts, and nothing among them separates the two; naming \\(24\\) alone needs a fourth fact, such as \\(n\\) being more than \\(20\\).",
        "misconceptionId": "G9-OTHER:r12-B"
      },
      {
        "text": "\\(n = 18\\), from facts \\((2)\\) and \\((3)\\), since \\(18\\) is a multiple of \\(6\\) and \\(18\\) is less than \\(30\\), so those two facts settle it",
        "correct": false,
        "feedback": "Chose \\(n = 18\\). \\(18\\) is a multiple of \\(6\\) and under \\(30\\), so it fits facts \\((2)\\) and \\((3)\\) — but it is not a multiple of \\(4\\), so it contradicts fact \\((1)\\), and a conclusion may not break one of the facts it is drawn from.",
        "misconceptionId": "G9-OTHER:r12-C"
      },
      {
        "text": "\\(n\\) can be divided by \\(4\\) with nothing left over, from facts \\((1)\\) and \\((3)\\), since every multiple of \\(4\\) that is less than \\(30\\) divides by \\(4\\)",
        "correct": false,
        "feedback": "Chose that \\(n\\) divides by \\(4\\) exactly. That is fact \\((1)\\) said in other words, and fact \\((3)\\) adds nothing to it, while the reason offered is fact \\((1)\\) once again; a conclusion has to go beyond the facts it is built on rather than repeat one of them.",
        "misconceptionId": "G9-WRONGQ:r12-D"
      }
    ],
    "backward": "Common multiples of two numbers, from Chapter 1 (Ch1).",
    "forward": "Later work where a set of conditions is narrowed until only the possible values are left.",
    "misconceptions": [
      {
        "misconceptionId": "G9-OTHER:r12-B",
        "description": "Chose \\(n = 24\\), from facts \\((1)\\), \\((2)\\) and \\((3)\\) together, since \\(24\\) is a multiple of \\(4\\) and of \\(6\\) and is less than \\(30\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — Both \\(12\\) and \\(24\\) meet all three facts, and nothing among them separates the two; naming \\(24\\) alone needs a fourth fact, such as \\(n\\) being more than \\(20\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G9-OTHER:r12-C",
        "description": "Chose \\(n = 18\\), from facts \\((2)\\) and \\((3)\\), since \\(18\\) is a multiple of \\(6\\) and \\(18\\) is less than \\(30\\), so those two facts settle it",
        "rootCause": "Not Yet Grouped (Grade 9) — \\(18\\) is a multiple of \\(6\\) and under \\(30\\), so it fits facts \\((2)\\) and \\((3)\\) — but it is not a multiple of \\(4\\), so it contradicts fact \\((1)\\), and a conclusion may not break one of the facts it is drawn from.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G9-WRONGQ:r12-D",
        "description": "Chose \\(n\\) can be divided by \\(4\\) with nothing left over, from facts \\((1)\\) and \\((3)\\), since every multiple of \\(4\\) that is less than \\(30\\) divides by \\(4\\)",
        "rootCause": "Wrong Value Reported — That is fact \\((1)\\) said in other words, and fact \\((3)\\) adds nothing to it, while the reason offered is fact \\((1)\\) once again; a conclusion has to go beyond the facts it is built on rather than repeat one of them.",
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
  title: "Euclid, Reasoning and Proof — Synthesis",
  subtitle: "Grade 9 · Level 3 · Synthesis",
  description: "Euclid's definitions, postulates and common notions, the fifth postulate and its equivalents, statements, quantifiers, converse and contrapositive, verifying and counterexamples, inductive and deductive reasoning, checking a short proof — warm-up, diagnostic, and spaced recheck for synthesis.",
  clusterNames: CLUSTER_NAMES,
  gateReviewHTML: "<p><strong>Warm-up done.</strong> Most questions here take three steps, and most of them join two ideas: deciding what a body of evidence has actually established, finding the weakest line of an argument that looks sound, or repairing a false statement with the one condition it needs. Several questions give you an argument someone else has written and ask what is missing from it rather than whether its conclusion is true — an argument can reach a true conclusion and still prove nothing. Expect to work in number, in algebra and in geometry, because the reasoning is the same in all three.</p>",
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
