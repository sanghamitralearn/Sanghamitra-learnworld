// Euclid, Reasoning and Proof — Grade 9, Level 1 (Core Fluency).
// Warm-up, diagnostic and spaced recheck items, converted from
// ch11-euclid-reasoning-proof-level-1.json (v4 text bank) by seed/tools/convertG9Json.js.
// Run with: node seed/mathSeedG9Ch11EuclidReasoningProofL1.js
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const MathChapter = require('../model/MathChapter');
const MathQuestion = require('../model/MathQuestion');

const GRADE = "grade-9";
const GRADE_LABEL = "Grade 9";
const CHAPTER_SLUG = "ch-11-euclid-reasoning-proof";
const CHAPTER_NAME = "Euclid, Reasoning and Proof";
const LEVEL = 1;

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
    "question": "In triangle PQR the sides PQ and PR are equal, each \\(9\\) cm, and QR is \\(14\\) cm. M is the midpoint of QR. How long are QM and MR?",
    "options": [
      {
        "text": "QM = \\(7\\) cm and MR = \\(9\\) cm",
        "correct": false,
        "feedback": "Chose \\(7\\) cm and \\(9\\) cm. QM was halved correctly and MR was then taken from the equal sides. A midpoint makes the two parts equal to each other, so whatever QM comes to, MR comes to the same.",
        "misconceptionId": "G9-RATIO:w1-A"
      },
      {
        "text": "QM = \\(4.5\\) cm and MR = \\(4.5\\) cm",
        "correct": false,
        "feedback": "Chose \\(4.5\\) cm for each. The halving was carried out on \\(9\\) cm, the length of the equal sides, instead of on QR. M lies on QR, so QR is the segment that gets divided, and PQ and PR are not cut at all.",
        "misconceptionId": "G9-WRONGOP:w1-B"
      },
      {
        "text": "QM = \\(14\\) cm and MR = \\(14\\) cm",
        "correct": false,
        "feedback": "Chose \\(14\\) cm for each. Each part was given the length of the whole side. QM and MR together make up QR, so each of them comes to less than \\(14\\) cm.",
        "misconceptionId": "G9-RATIO:w1-C"
      },
      {
        "text": "QM = \\(7\\) cm and MR = \\(7\\) cm",
        "correct": true,
        "feedback": "Correct. M being the midpoint of QR divides QR into two equal parts, so each part is half of \\(14\\) cm, which is \\(7\\) cm; QM and MR are both \\(7\\) cm."
      }
    ],
    "retryHint": "Look again at which segment M lies on, and at what \"midpoint\" does to that segment.",
    "backward": "Halving a length at its midpoint, from earlier years.",
    "forward": "Chapter 13, where a line drawn to the midpoint of a side is used in an argument about two triangles.",
    "misconceptions": [
      {
        "misconceptionId": "G9-RATIO:w1-A",
        "description": "Chose QM = \\(7\\) cm and MR = \\(9\\) cm",
        "rootCause": "Ratio Parts or Order Mixed Up — QM was halved correctly and MR was then taken from the equal sides.",
        "remediation": "A midpoint makes the two parts equal to each other, so whatever QM comes to, MR comes to the same."
      },
      {
        "misconceptionId": "G9-WRONGOP:w1-B",
        "description": "Chose QM = \\(4.5\\) cm and MR = \\(4.5\\) cm",
        "rootCause": "Wrong Operation Substituted — The halving was carried out on \\(9\\) cm, the length of the equal sides, instead of on QR.",
        "remediation": "M lies on QR, so QR is the segment that gets divided, and PQ and PR are not cut at all."
      },
      {
        "misconceptionId": "G9-RATIO:w1-C",
        "description": "Chose QM = \\(14\\) cm and MR = \\(14\\) cm",
        "rootCause": "Ratio Parts or Order Mixed Up — Each part was given the length of the whole side.",
        "remediation": "QM and MR together make up QR, so each of them comes to less than \\(14\\) cm."
      }
    ]
  },
  {
    "itemId": "w2",
    "order": 2,
    "cluster": "C1",
    "clusterName": "Euclid's framework: definitions, postulates, common notions, and what each one justifies",
    "question": "A circle has centre O and radius \\(6\\) cm. The points A and B both lie on the circle. OB is produced beyond B to the point T with BT = \\(2\\) cm. Are OA and OB equal, and how long is OT?",
    "options": [
      {
        "text": "OA and OB are equal, each \\(6\\) cm, and OT is \\(6\\) cm",
        "correct": false,
        "feedback": "Chose \\(6\\) cm for OT. T was placed on the circle alongside A and B. T lies beyond B, outside the circle, so OT comes to more than a radius.",
        "misconceptionId": "G9-OTHER:w2-A"
      },
      {
        "text": "OA and OB are equal, each \\(6\\) cm, and OT is \\(8\\) cm",
        "correct": true,
        "feedback": "Correct. Every point of the circle stands at the radius distance from the centre, so OA and OB are both \\(6\\) cm; T lies on OB produced, beyond B, so OT is OB together with BT, which is \\(6\\) cm and \\(2\\) cm, or \\(8\\) cm."
      },
      {
        "text": "OA and OB are equal, each \\(3\\) cm, and OT is \\(5\\) cm",
        "correct": false,
        "feedback": "Chose \\(3\\) cm for each. The \\(6\\) cm was halved, as though it were the distance across the circle. The \\(6\\) cm given is the radius itself, so OA and OB are each \\(6\\) cm and no halving is called for.",
        "misconceptionId": "G9-OTHER:w2-C"
      },
      {
        "text": "OA is \\(6\\) cm and OB is \\(12\\) cm, so they are unequal, and OT is \\(14\\) cm",
        "correct": false,
        "feedback": "Chose \\(12\\) cm for OB. The radius was doubled into the distance right across the circle. OB runs from the centre to a point of the circle, which makes it a radius, so it is \\(6\\) cm like OA.",
        "misconceptionId": "G9-OTHER:w2-D"
      }
    ],
    "retryHint": "Check what the \\(6\\) cm measures from and to, and then where T sits in relation to B.",
    "backward": "Locating points at a given distance from a fixed point, from Stage 9 (S9-Ch13).",
    "forward": "Chapter 15, where two radii of one circle are used as equal lengths in an argument.",
    "misconceptions": [
      {
        "misconceptionId": "G9-OTHER:w2-A",
        "description": "Chose OA and OB are equal, each \\(6\\) cm, and OT is \\(6\\) cm",
        "rootCause": "Not Yet Grouped (Grade 9) — T was placed on the circle alongside A and B.",
        "remediation": "T lies beyond B, outside the circle, so OT comes to more than a radius."
      },
      {
        "misconceptionId": "G9-OTHER:w2-C",
        "description": "Chose OA and OB are equal, each \\(3\\) cm, and OT is \\(5\\) cm",
        "rootCause": "Not Yet Grouped (Grade 9) — The \\(6\\) cm was halved, as though it were the distance across the circle.",
        "remediation": "The \\(6\\) cm given is the radius itself, so OA and OB are each \\(6\\) cm and no halving is called for."
      },
      {
        "misconceptionId": "G9-OTHER:w2-D",
        "description": "Chose OA is \\(6\\) cm and OB is \\(12\\) cm, so they are unequal, and OT is \\(14\\) cm",
        "rootCause": "Not Yet Grouped (Grade 9) — The radius was doubled into the distance right across the circle.",
        "remediation": "OB runs from the centre to a point of the circle, which makes it a radius, so it is \\(6\\) cm like OA."
      }
    ]
  },
  {
    "itemId": "w3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "The fifth postulate and its equivalent forms; what depends on it",
    "question": "Two parallel lines are crossed by a straight line. One of the two interior angles on the same side of the crossing line is \\(98\\) degrees. How big is the other interior angle on that side, and what gives it?",
    "options": [
      {
        "text": "\\(90\\) degrees, because the two interior angles on that side divide the two right angles equally, half to each of them",
        "correct": false,
        "feedback": "Chose \\(90\\) degrees from an equal division of the two right angles. The pair does come to two right angles, and that total has been split down the middle instead of being used to find the second angle from the first. Half of \\(180\\) is \\(90\\) degrees, which would put \\(90\\) at each crossing and leave the given \\(98\\) degrees with no place in the figure; the second angle is found by taking \\(98\\) from \\(180\\).",
        "misconceptionId": "G9-SIMULT:w3-A"
      },
      {
        "text": "\\(98\\) degrees, because two interior angles on the same side of a crossing line are equal to each other when the lines are parallel",
        "correct": false,
        "feedback": "Chose \\(98\\) degrees with the two angles equal whenever the lines are parallel. The pair that is equal at parallel lines is the alternate pair, which sits on opposite sides of the crossing line, or the corresponding pair, one above each parallel; this pair sits on the same side and between the parallels, so it sums to \\(180\\) degrees instead of matching.",
        "misconceptionId": "G9-SIMULT:w3-B"
      },
      {
        "text": "\\(82\\) degrees, because two interior angles on the same side of a line crossing two parallel lines add to two right angles",
        "correct": true,
        "feedback": "Correct. The two angles named are the co-interior pair: one at each parallel line, both between the two parallels, both on the same side of the crossing line. That pair adds to two right angles, so the second angle is \\(180\\) - \\(98 = 82\\) degrees."
      },
      {
        "text": "\\(131\\) degrees, because the four angles at a crossing make a full turn, and the two beside the given angle share the rest of it",
        "correct": false,
        "feedback": "Chose \\(131\\) degrees from a share of the full turn at one crossing. The four angles there do add to \\(360\\) degrees, but the angle opposite the \\(98\\) degrees is \\(98\\) as well, so what is left for the two beside it is \\(360\\) - \\(98\\) - \\(98 = 164\\) degrees, or \\(82\\) degrees each. The pair the question names has one angle at each parallel and adds to two right angles, so \\(180\\) - \\(98 = 82\\) degrees reaches it in one step.",
        "misconceptionId": "G9-WRONGOP:w3-D"
      }
    ],
    "retryHint": "Decide first which of the four named pairs the two angles form, then recall what that pair does at parallel lines.",
    "backward": "Naming co-interior angles at a transversal and using their sum, from Stage 9 (S9-Ch5).",
    "forward": "Chapter 12, where each angle step of this kind has to be written down with the reason beside it.",
    "misconceptions": [
      {
        "misconceptionId": "G9-SIMULT:w3-A",
        "description": "Chose \\(90\\) degrees, because the two interior angles on that side divide the two right angles equally, half to each of them",
        "rootCause": "Simultaneous Equations Substitution Error — The pair does come to two right angles, and that total has been split down the middle instead of being used to find the second angle from the first.",
        "remediation": "Half of \\(180\\) is \\(90\\) degrees, which would put \\(90\\) at each crossing and leave the given \\(98\\) degrees with no place in the figure; the second angle is found by taking \\(98\\) from \\(180\\)."
      },
      {
        "misconceptionId": "G9-SIMULT:w3-B",
        "description": "Chose \\(98\\) degrees, because two interior angles on the same side of a crossing line are equal to each other when the lines are parallel",
        "rootCause": "Simultaneous Equations Substitution Error — The pair that is equal at parallel lines is the alternate pair, which sits on opposite sides of the crossing line, or the corresponding pair, one above each parallel; this pair sits on the same side and between the parallels, so it sums to \\(180\\) degrees instead of matching.",
        "remediation": "Substitute each x into the same original equation and check the pair satisfies both equations."
      },
      {
        "misconceptionId": "G9-WRONGOP:w3-D",
        "description": "Chose \\(131\\) degrees, because the four angles at a crossing make a full turn, and the two beside the given angle share the rest of it",
        "rootCause": "Wrong Operation Substituted — The four angles there do add to \\(360\\) degrees, but the angle opposite the \\(98\\) degrees is \\(98\\) as well, so what is left for the two beside it is \\(360\\) - \\(98\\) - \\(98 = 164\\) degrees, or \\(82\\) degrees each.",
        "remediation": "The pair the question names has one angle at each parallel and adds to two right angles, so \\(180\\) - \\(98 = 82\\) degrees reaches it in one step."
      }
    ]
  },
  {
    "itemId": "w4",
    "order": 4,
    "cluster": "C3",
    "clusterName": "Statements: always true, sometimes true, false; quantifiers, converse, contrapositive",
    "question": "A number is even when it is a multiple of \\(2\\). Which of these numbers is both even and a multiple of \\(3\\)?",
    "options": [
      {
        "text": "\\(54\\), because \\(54 = 2 × 27\\) and \\(54 = 3 × 18\\)",
        "correct": true,
        "feedback": "Correct. \\(54 = 2 × 27\\), so \\(2\\) divides \\(54\\) exactly and \\(54\\) is even, and \\(54 = 3 × 18\\), so \\(54\\) is also a multiple of \\(3\\)."
      },
      {
        "text": "\\(20\\), because \\(20 = 2 × 10\\) and \\(20 = 4 × 5\\)",
        "correct": false,
        "feedback": "Chose \\(20\\), because \\(20 = 2 × 10\\) and \\(20 = 4 × 5\\). Every one of those products is right and \\(20\\) is even, which is half of what the question asks; dividing \\(20\\) by \\(3\\) leaves \\(2\\) over, so \\(20\\) is not a multiple of \\(3\\).",
        "misconceptionId": "G9-WRONGQ:w4-B"
      },
      {
        "text": "\\(21\\), because \\(21 = 3 × 7\\)",
        "correct": false,
        "feedback": "Chose \\(21\\), because \\(21 = 3 × 7\\). \\(21\\) is a multiple of \\(3\\), so one of the two tests is passed, but dividing \\(21\\) by \\(2\\) leaves \\(1\\) over, so \\(21\\) is not even.",
        "misconceptionId": "G9-OTHER:w4-C"
      },
      {
        "text": "\\(55\\), because \\(55 = 5 × 11\\)",
        "correct": false,
        "feedback": "Chose \\(55\\), because \\(55 = 5 × 11\\). \\(55\\) is a multiple of \\(5\\) and of \\(11\\), and neither \\(2\\) nor \\(3\\) is among its factors, so it meets neither of the two conditions in the question.",
        "misconceptionId": "G9-OTHER:w4-D"
      }
    ],
    "retryHint": "Test each number twice — once for division by \\(2\\) and once for division by \\(3\\).",
    "backward": "Multiples and factors of a whole number, from Chapter 1 (Ch1).",
    "forward": "The statements later in this chapter that claim something about every even number or every multiple of \\(3\\), where a number has to be tested against each condition in turn.",
    "misconceptions": [
      {
        "misconceptionId": "G9-WRONGQ:w4-B",
        "description": "Chose \\(20\\), because \\(20 = 2 × 10\\) and \\(20 = 4 × 5\\)",
        "rootCause": "Wrong Value Reported — Every one of those products is right and \\(20\\) is even, which is half of what the question asks; dividing \\(20\\) by \\(3\\) leaves \\(2\\) over, so \\(20\\) is not a multiple of \\(3\\).",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G9-OTHER:w4-C",
        "description": "Chose \\(21\\), because \\(21 = 3 × 7\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — \\(21\\) is a multiple of \\(3\\), so one of the two tests is passed, but dividing \\(21\\) by \\(2\\) leaves \\(1\\) over, so \\(21\\) is not even.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G9-OTHER:w4-D",
        "description": "Chose \\(55\\), because \\(55 = 5 × 11\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — \\(55\\) is a multiple of \\(5\\) and of \\(11\\), and neither \\(2\\) nor \\(3\\) is among its factors, so it meets neither of the two conditions in the question.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "w5",
    "order": 5,
    "cluster": "C4",
    "clusterName": "Verifying statements and finding counterexamples",
    "question": "Work out the value of \\(n^{2} + 1\\) when \\(n = 4\\). Is that value a prime number?",
    "options": [
      {
        "text": "\\(16\\), and \\(16\\) is not prime, because \\(16 = 4 × 4\\)",
        "correct": false,
        "feedback": "Chose \\(16\\), and \\(16\\) is not prime, because \\(16 = 4 × 4\\). This squares the \\(4\\) and then stops, leaving the + \\(1\\) unused; the number to test for factors is \\(17\\).",
        "misconceptionId": "G9-INCOMPLETE:w5-A"
      },
      {
        "text": "\\(17\\), and \\(17\\) is not prime, because \\(1 × 17\\) shows it has been built by multiplying",
        "correct": false,
        "feedback": "Chose \\(17\\), and \\(17\\) is not prime, because \\(1 × 17\\) shows it has been built by multiplying. The value is right. Every whole number can be written as \\(1\\) times itself, so that product rules nothing out; a number is prime when it has no factors apart from \\(1\\) and itself, which is exactly \\(17\\)'s position.",
        "misconceptionId": "G9-NUMSET:w5-B"
      },
      {
        "text": "\\(17\\), and \\(17\\) is prime, because its only factors are \\(1\\) and \\(17\\)",
        "correct": true,
        "feedback": "Correct. \\(4^{2} = 16\\), and \\(16 + 1 = 17\\); the only numbers that divide \\(17\\) are \\(1\\) and \\(17\\), so \\(17\\) is prime."
      },
      {
        "text": "\\(9\\), and \\(9\\) is not prime, because \\(9 = 3 × 3\\)",
        "correct": false,
        "feedback": "Chose \\(9\\), and \\(9\\) is not prime, because \\(9 = 3 × 3\\). This doubles the \\(4\\) instead of squaring it: \\(8 + 1 = 9\\). In \\(n^{2}\\) the \\(4\\) is multiplied by itself, giving \\(16\\).",
        "misconceptionId": "G9-OPSWAP:w5-D"
      }
    ],
    "retryHint": "Square the \\(4\\) first, then add \\(1\\), and only then list the factors of what you get.",
    "backward": "Evaluating an expression that contains a square, from Chapter 2 (Ch2).",
    "forward": "The proof work later on, where a formula claimed to give a prime for every \\(n\\) has to be argued rather than sampled.",
    "misconceptions": [
      {
        "misconceptionId": "G9-INCOMPLETE:w5-A",
        "description": "Chose \\(16\\), and \\(16\\) is not prime, because \\(16 = 4 × 4\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — This squares the \\(4\\) and then stops, leaving the + \\(1\\) unused; the number to test for factors is \\(17\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G9-NUMSET:w5-B",
        "description": "Chose \\(17\\), and \\(17\\) is not prime, because \\(1 × 17\\) shows it has been built by multiplying",
        "rootCause": "Number Set Classification Confused — The value is right.",
        "remediation": "Every whole number can be written as \\(1\\) times itself, so that product rules nothing out; a number is prime when it has no factors apart from \\(1\\) and itself, which is exactly \\(17\\)'s position."
      },
      {
        "misconceptionId": "G9-OPSWAP:w5-D",
        "description": "Chose \\(9\\), and \\(9\\) is not prime, because \\(9 = 3 × 3\\)",
        "rootCause": "Wrong Operation Substituted — This doubles the \\(4\\) instead of squaring it: \\(8 + 1 = 9\\).",
        "remediation": "In \\(n^{2}\\) the \\(4\\) is multiplied by itself, giving \\(16\\)."
      }
    ]
  },
  {
    "itemId": "w6",
    "order": 6,
    "cluster": "C4",
    "clusterName": "Verifying statements and finding counterexamples",
    "question": "Substitute \\(n = 5\\) into \\(4n + 2\\). Is the result a multiple of \\(4\\)?",
    "options": [
      {
        "text": "\\(22\\), and \\(22\\) is a multiple of \\(4\\), because \\(22\\) is even and every even number is a multiple of \\(4\\)",
        "correct": false,
        "feedback": "Chose \\(22\\), and \\(22\\) is a multiple of \\(4\\), because \\(22\\) is even and every even number is a multiple of \\(4\\). The value is right, but only every second even number is a multiple of \\(4\\): \\(20\\) and \\(24\\) are, while \\(22\\) and \\(26\\) are not.",
        "misconceptionId": "G9-INCOMPLETE:w6-A"
      },
      {
        "text": "\\(22\\), and \\(22\\) is not a multiple of \\(4\\), because dividing \\(22\\) by \\(4\\) leaves a remainder of \\(2\\)",
        "correct": true,
        "feedback": "Correct. \\(4 × 5 = 20\\), and \\(20 + 2 = 22\\); since \\(4 × 5 = 20\\) and \\(4 × 6 = 24\\), the value \\(22\\) sits between two multiples of \\(4\\) and leaves \\(2\\) over."
      },
      {
        "text": "\\(20\\), and \\(20\\) is a multiple of \\(4\\), because \\(20 = 4 × 5\\)",
        "correct": false,
        "feedback": "Chose \\(20\\), and \\(20\\) is a multiple of \\(4\\), because \\(20 = 4 × 5\\). This stops once the \\(5\\) has been multiplied by \\(4\\); the expression then adds \\(2\\), so the number to test is \\(22\\).",
        "misconceptionId": "G9-INCOMPLETE:w6-C"
      },
      {
        "text": "\\(28\\), and \\(28\\) is a multiple of \\(4\\), because \\(28 = 4 × 7\\)",
        "correct": false,
        "feedback": "Chose \\(28\\), and \\(28\\) is a multiple of \\(4\\), because \\(28 = 4 × 7\\). This adds the \\(2\\) to the \\(5\\) before multiplying, giving \\(4 × 7\\). In \\(4n + 2\\) the multiplying is done first and the \\(2\\) is added afterwards.",
        "misconceptionId": "G9-REARRANGE:w6-D"
      }
    ],
    "retryHint": "Multiply by \\(4\\) before you add the \\(2\\), then divide your answer by \\(4\\) and look at the remainder.",
    "backward": "Multiples, factors and remainders, from Chapter 1 (Ch1).",
    "forward": "The later work where a property claimed for every member of a set has to be tested on a value rather than read off its appearance.",
    "misconceptions": [
      {
        "misconceptionId": "G9-INCOMPLETE:w6-A",
        "description": "Chose \\(22\\), and \\(22\\) is a multiple of \\(4\\), because \\(22\\) is even and every even number is a multiple of \\(4\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — The value is right, but only every second even number is a multiple of \\(4\\): \\(20\\) and \\(24\\) are, while \\(22\\) and \\(26\\) are not.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G9-INCOMPLETE:w6-C",
        "description": "Chose \\(20\\), and \\(20\\) is a multiple of \\(4\\), because \\(20 = 4 × 5\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — This stops once the \\(5\\) has been multiplied by \\(4\\); the expression then adds \\(2\\), so the number to test is \\(22\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G9-REARRANGE:w6-D",
        "description": "Chose \\(28\\), and \\(28\\) is a multiple of \\(4\\), because \\(28 = 4 × 7\\)",
        "rootCause": "Inverse Operations Applied in Wrong Order — This adds the \\(2\\) to the \\(5\\) before multiplying, giving \\(4 × 7\\).",
        "remediation": "In \\(4n + 2\\) the multiplying is done first and the \\(2\\) is added afterwards."
      }
    ]
  },
  {
    "itemId": "w7",
    "order": 7,
    "cluster": "C5",
    "clusterName": "Inductive and deductive reasoning; theorems, conjectures and axioms",
    "question": "The first four terms of a sequence are \\(4\\), \\(11\\), \\(18\\) and \\(25\\). What is the next term, and what is the rule for the term in position \\(n\\)?",
    "options": [
      {
        "text": "\\(35\\) from \\(7 × 5\\), and the term in position \\(n\\) is \\(7n\\)",
        "correct": false,
        "feedback": "Chose \\(35\\) with the rule \\(7n\\). Here \\(7 × 5 = 35\\) has been read off as the fifth term, so the answer follows the untested rule rather than the sequence; \\(35\\) is \\(3\\) more than the term the gaps give.",
        "misconceptionId": "G9-WRONGQ:w7-A"
      },
      {
        "text": "\\(32\\), and the term in position \\(n\\) is \\(n + 7\\)",
        "correct": false,
        "feedback": "Chose \\(32\\) with the rule \\(n + 7\\). The instruction \"add \\(7\\) to the term before\" has been written as a rule about the position number instead; \\(n + 7\\) gives \\(8\\) at position \\(1\\) and \\(9\\) at position \\(2\\), and neither is a term of this sequence.",
        "misconceptionId": "G9-WRONGOP:w7-B"
      },
      {
        "text": "\\(32\\) from \\(25 + 7\\), and the rule for position \\(n\\) is \\(7n\\)",
        "correct": false,
        "feedback": "Chose \\(32\\) with the rule \\(7n\\). The next term is right, since \\(25 + 7 = 32\\), and the rule has been taken from that gap alone and never tried on a term: \\(7n\\) gives \\(7\\) at position \\(1\\), where the sequence gives \\(4\\). Test a rule for position \\(n\\) on the first term before using it.",
        "misconceptionId": "G9-OTHER:w7-C"
      },
      {
        "text": "\\(32\\), and the term in position \\(n\\) is \\(7n − 3\\)",
        "correct": true,
        "feedback": "Correct. The gaps are \\(7\\), \\(7\\) and \\(7\\), so the next term is \\(25 + 7 = 32\\). A constant gap of \\(7\\) puts the terms a fixed distance from the multiples of \\(7\\), and at position \\(1\\) the term is \\(4 = 7 − 3\\), so the term in position \\(n\\) is \\(7n − 3\\), which gives \\(4\\), \\(11\\), \\(18\\), \\(25\\) and \\(32\\)."
      }
    ],
    "retryHint": "Work out the difference between each pair of neighbouring terms, then try your rule for position \\(n\\) on the first term.",
    "backward": "Continuing a sequence and stating its rule, from Chapter 7 (Ch7).",
    "forward": "Needed wherever a pattern has to be turned into a general claim before anyone can try to prove it.",
    "misconceptions": [
      {
        "misconceptionId": "G9-WRONGQ:w7-A",
        "description": "Chose \\(35\\) from \\(7 × 5\\), and the term in position \\(n\\) is \\(7n\\)",
        "rootCause": "Wrong Value Reported — Here \\(7 × 5 = 35\\) has been read off as the fifth term, so the answer follows the untested rule rather than the sequence; \\(35\\) is \\(3\\) more than the term the gaps give.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G9-WRONGOP:w7-B",
        "description": "Chose \\(32\\), and the term in position \\(n\\) is \\(n + 7\\)",
        "rootCause": "Wrong Operation Substituted — The instruction \"add \\(7\\) to the term before\" has been written as a rule about the position number instead; \\(n + 7\\) gives \\(8\\) at position \\(1\\) and \\(9\\) at position \\(2\\), and neither is a term of this sequence.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G9-OTHER:w7-C",
        "description": "Chose \\(32\\) from \\(25 + 7\\), and the rule for position \\(n\\) is \\(7n\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — The next term is right, since \\(25 + 7 = 32\\), and the rule has been taken from that gap alone and never tried on a term: \\(7n\\) gives \\(7\\) at position \\(1\\), where the sequence gives \\(4\\).",
        "remediation": "Test a rule for position \\(n\\) on the first term before using it."
      }
    ]
  },
  {
    "itemId": "w8",
    "order": 8,
    "cluster": "C6",
    "clusterName": "Checking a short proof",
    "question": "Given: AB and CD are parallel, and a straight line crosses AB at X and CD at Y, with A and C on the same side of that line. Angle AXY = \\(65\\)°. A student works across the figure in two steps: first angle XYD, which is the angle at Y alternate to angle AXY, and then angle XYC, which is the other angle at Y along the straight line CD. What are the two angles at Y?",
    "options": [
      {
        "text": "Angle XYD = \\(65\\)° and angle XYC = \\(115\\)°, the first of them alternate to angle AXY and the second along CD",
        "correct": true,
        "feedback": "Correct. Angle XYD is alternate to angle AXY, and alternate angles are equal while AB and CD are parallel, so angle XYD = \\(65\\)°. Angle XYC is the second angle at Y along the straight line CD, so the two of them come to \\(180\\)°, leaving angle XYC = \\(180\\)° − \\(65\\)° = \\(115\\)°."
      },
      {
        "text": "Angle XYD = \\(115\\)° and angle XYC = \\(65\\)°, the \\(115\\)° going to the angle alternate to angle AXY and the \\(65\\)° to the other one",
        "correct": false,
        "feedback": "Chose \\(115\\)° for angle XYD. The two sizes have been swapped: \\(115\\)° is what the angle on the same side of the crossing line as angle AXY comes to, and that angle is angle XYC. The stem pairs angle AXY with angle XYD, which lies on the other side of the crossing line.",
        "misconceptionId": "G9-SWAP:w8-B"
      },
      {
        "text": "Angle XYD = \\(65\\)° and angle XYC = \\(65\\)°, both of the angles at Y taking the size of angle AXY over from X",
        "correct": false,
        "feedback": "Chose \\(65\\)° for both angles at Y. The first step was carried out correctly and its \\(65\\)° was then handed to the second angle as well, as though the two angles at Y were a matching pair. They lie together along CD, so what they do is total \\(180\\)°.",
        "misconceptionId": "G9-SIMULT:w8-C"
      },
      {
        "text": "Angle XYD = \\(25\\)° and angle XYC = \\(155\\)°, the \\(25\\)° being what is left of a right angle once the \\(65\\)° is taken from it",
        "correct": false,
        "feedback": "Chose \\(25\\)° and \\(155\\)°. The \\(65\\)° was taken away from \\(90\\)° rather than carried across to Y. Nothing here puts a right angle anywhere in the figure: the crossing line makes \\(65\\)° with XA, and that same size reappears at Y as the alternate angle.",
        "misconceptionId": "G9-WRONGQ:w8-D"
      }
    ],
    "retryHint": "Look at which side of the crossing line each of the two angles lies on, and whether they sit at the same point or at different points.",
    "backward": "Naming alternate, corresponding and co-interior pairs on a transversal, from Stage 9 (S9-Ch5).",
    "forward": "The angle proofs of the next chapter, where each statement is written with its reason beside it.",
    "misconceptions": [
      {
        "misconceptionId": "G9-SWAP:w8-B",
        "description": "Chose Angle XYD = \\(115\\)° and angle XYC = \\(65\\)°, the \\(115\\)° going to the angle alternate to angle AXY and the \\(65\\)° to the other one",
        "rootCause": "Values Swapped (Order Confused) — The two sizes have been swapped: \\(115\\)° is what the angle on the same side of the crossing line as angle AXY comes to, and that angle is angle XYC.",
        "remediation": "The stem pairs angle AXY with angle XYD, which lies on the other side of the crossing line."
      },
      {
        "misconceptionId": "G9-SIMULT:w8-C",
        "description": "Chose Angle XYD = \\(65\\)° and angle XYC = \\(65\\)°, both of the angles at Y taking the size of angle AXY over from X",
        "rootCause": "Simultaneous Equations Substitution Error — The first step was carried out correctly and its \\(65\\)° was then handed to the second angle as well, as though the two angles at Y were a matching pair.",
        "remediation": "They lie together along CD, so what they do is total \\(180\\)°."
      },
      {
        "misconceptionId": "G9-WRONGQ:w8-D",
        "description": "Chose Angle XYD = \\(25\\)° and angle XYC = \\(155\\)°, the \\(25\\)° being what is left of a right angle once the \\(65\\)° is taken from it",
        "rootCause": "Wrong Value Reported — The \\(65\\)° was taken away from \\(90\\)° rather than carried across to Y.",
        "remediation": "Nothing here puts a right angle anywhere in the figure: the crossing line makes \\(65\\)° with XA, and that same size reappears at Y as the alternate angle."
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
    "question": "In a figure, AB = CD, and CD = EF. A student writes the next line as \"so AB = EF\". Which common notion justifies that one line?",
    "options": [
      {
        "text": "\"If equals are added to equals, the wholes are equal\", since AB and EF are joined to one another through CD",
        "correct": false,
        "feedback": "Chose \"If equals are added to equals, the wholes are equal\". Two equalities were read as an addition, but nothing here is joined to anything: CD stands on the right of the first equality and on the left of the second, and no two magnitudes are put together to make a whole. What is wanted is the notion about two magnitudes equal to the same magnitude.",
        "misconceptionId": "G9-OTHER:d1-A"
      },
      {
        "text": "\"Things which are equal to the same thing are equal to one another\", since AB and EF are each equal to CD",
        "correct": true,
        "feedback": "Correct. AB is equal to CD, and EF is equal to CD, so AB and EF are each equal to the same magnitude; the first common notion carries two such magnitudes to being equal to one another, which gives AB = EF in one line."
      },
      {
        "text": "\"The whole is greater than the part\", since AB is one part of the chain AB, CD, EF",
        "correct": false,
        "feedback": "Chose \"The whole is greater than the part\". The three named segments were taken for a whole made up of parts, with AB as one of them. This notion sets a magnitude against a piece of itself and always yields an inequality, so it could not deliver the equality the line claims.",
        "misconceptionId": "G9-RATIO:d1-C"
      },
      {
        "text": "\"All right angles are equal to one another\", since that is the statement about magnitudes being equal",
        "correct": false,
        "feedback": "Chose \"All right angles are equal to one another\". A statement about things being equal was picked without checking what it is equal about: the fourth postulate speaks only of right angles, and this figure has none. A statement about equal magnitudes of any kind is what the line needs.",
        "misconceptionId": "G9-INCOMPLETE:d1-D"
      }
    ],
    "backward": "Reading equal segments off a described figure and comparing them, from Stage 9 (S9-Ch5).",
    "forward": "Chapter 12, where every line of an angle argument has to carry the reason that licenses it.",
    "misconceptions": [
      {
        "misconceptionId": "G9-OTHER:d1-A",
        "description": "Chose \"If equals are added to equals, the wholes are equal\", since AB and EF are joined to one another through CD",
        "rootCause": "Not Yet Grouped (Grade 9) — The wholes are equal\".",
        "remediation": "Two equalities were read as an addition, but nothing here is joined to anything: CD stands on the right of the first equality and on the left of the second, and no two magnitudes are put together to make a whole. What is wanted is the notion about two magnitudes equal to the same magnitude."
      },
      {
        "misconceptionId": "G9-RATIO:d1-C",
        "description": "Chose \"The whole is greater than the part\", since AB is one part of the chain AB, CD, EF",
        "rootCause": "Ratio Parts or Order Mixed Up — The three named segments were taken for a whole made up of parts, with AB as one of them.",
        "remediation": "This notion sets a magnitude against a piece of itself and always yields an inequality, so it could not deliver the equality the line claims."
      },
      {
        "misconceptionId": "G9-INCOMPLETE:d1-D",
        "description": "Chose \"All right angles are equal to one another\", since that is the statement about magnitudes being equal",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — A statement about things being equal was picked without checking what it is equal about: the fourth postulate speaks only of right angles, and this figure has none.",
        "remediation": "A statement about equal magnitudes of any kind is what the line needs."
      }
    ]
  },
  {
    "itemId": "d2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Verifying statements and finding counterexamples",
    "question": "Here is a claim: \"Every odd number greater than \\(1\\) is prime.\" Which value breaks it?",
    "options": [
      {
        "text": "\\(n = 9\\), which is odd and greater than \\(1\\), and \\(9 = 3 × 3\\), so \\(9\\) is not prime",
        "correct": true,
        "feedback": "Correct. \\(9\\) is odd and greater than \\(1\\), so the claim applies to it; but \\(9 = 3 × 3\\), so \\(9\\) has \\(3\\) as a factor and is not prime. One such case is enough to bring the claim down."
      },
      {
        "text": "\\(n = 7\\), which is odd and greater than \\(1\\), and \\(7\\) is prime",
        "correct": false,
        "feedback": "Chose \\(n = 7\\), which is odd and greater than \\(1\\), and \\(7\\) is prime. This is a case the claim gets right, and a case that agrees with a claim cannot break it; a counterexample has to satisfy the condition (odd, greater than \\(1\\)) and fail the conclusion (prime).",
        "misconceptionId": "G9-OTHER:d2-B"
      },
      {
        "text": "\\(n = 8\\), which is not prime, although \\(8\\) is even and so is not an odd number greater than \\(1\\)",
        "correct": false,
        "feedback": "Chose \\(n = 8\\), which is not prime, although \\(8\\) is even and so is not an odd number greater than \\(1\\). The second half of this is doing the right test — \\(8\\) is indeed not prime — but \\(8\\) is even, so the claim never speaks about it, and a value the claim says nothing about cannot contradict it.",
        "misconceptionId": "G9-OTHER:d2-C"
      },
      {
        "text": "\\(n = 2\\), which is prime but even, so it breaks the claim that every prime number is odd",
        "correct": false,
        "feedback": "Chose \\(n = 2\\), which is prime but even, so it breaks the claim that every prime number is odd. This value does break a claim, but not the one printed here: it answers \"every prime is odd\", which is a different statement. Test the claim as written, which starts from an odd number and predicts primeness.",
        "misconceptionId": "G9-PARTIAL:d2-D"
      }
    ],
    "backward": "Telling prime numbers from composite ones, from Chapter 1 (Ch1).",
    "forward": "The proofs ahead, where a statement about every member of a set has to be established for all of them and one failing case defeats it.",
    "misconceptions": [
      {
        "misconceptionId": "G9-OTHER:d2-B",
        "description": "Chose \\(n = 7\\), which is odd and greater than \\(1\\), and \\(7\\) is prime",
        "rootCause": "Not Yet Grouped (Grade 9) — This is a case the claim gets right, and a case that agrees with a claim cannot break it; a counterexample has to satisfy the condition (odd, greater than \\(1\\)) and fail the conclusion (prime).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G9-OTHER:d2-C",
        "description": "Chose \\(n = 8\\), which is not prime, although \\(8\\) is even and so is not an odd number greater than \\(1\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — The second half of this is doing the right test — \\(8\\) is indeed not prime — but \\(8\\) is even, so the claim never speaks about it, and a value the claim says nothing about cannot contradict it.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G9-PARTIAL:d2-D",
        "description": "Chose \\(n = 2\\), which is prime but even, so it breaks the claim that every prime number is odd",
        "rootCause": "Partial Operation Applied (Brackets Not Respected) — This value does break a claim, but not the one printed here: it answers \"every prime is odd\", which is a different statement.",
        "remediation": "Test the claim as written, which starts from an odd number and predicts primeness."
      }
    ]
  },
  {
    "itemId": "d3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "The fifth postulate and its equivalent forms; what depends on it",
    "question": "Euclid's fifth postulate is about a straight line falling on two straight lines. Four sentences are set out below, and one of them is the postulate in the form Euclid himself stated it. Which sentence is Euclid's?",
    "options": [
      {
        "text": "Through a point not on a given straight line, exactly one straight line can be drawn parallel to the given line, and no second parallel to it can be drawn through that point",
        "correct": false,
        "feedback": "Chose the sentence about exactly one parallel and no second one. That sentence is Playfair's form, and it is genuinely equivalent to the fifth postulate: each can be proved from the other, and a modern book may assume either one. It is not wrong mathematics, and it is not a wrong statement; it is the wrong answer to this question, which asked which sentence is Euclid's own, and Euclid wrote about the interior angles made by a line falling on two lines, not about parallels through a point.",
        "misconceptionId": "G9-WRONGQ:d3-A"
      },
      {
        "text": "If a straight line falls on two straight lines at any angle whatever, then the two straight lines, produced far enough, must meet on one side of it or on the other",
        "correct": false,
        "feedback": "Chose the sentence that holds at any angle whatever, with no condition on the interior angles. Dropping the clause about those angles leaves a claim that any two lines cut by a third must meet, and two parallel lines cut by a third are a case where they never do; the clause that was dropped is the whole working part of the postulate.",
        "misconceptionId": "G9-RATIO:d3-B"
      },
      {
        "text": "If a straight line falling on two straight lines makes the interior angles on the same side less than two right angles, then the two straight lines, produced far enough, meet on that side",
        "correct": true,
        "feedback": "Correct. The postulate names a condition, that the two interior angles on one side total less than two right angles, and draws a conclusion, that the two lines meet on that side when produced far enough. Both parts are present, and the side on which they meet is the side where the angles fall short."
      },
      {
        "text": "If two lines produced far enough meet on one side of a straight line falling on them, then the interior angles on that side may, by Proposition \\(17\\), be shown to fall short of two right angles",
        "correct": false,
        "feedback": "Chose the sentence that starts from the lines meeting and ends at the angles. This swaps the postulate's condition and its conclusion. The sentence is true, and Proposition \\(17\\) is the right place to look for it, but Euclid does not assume it: he proves it from the fact that two angles of a triangle together fall short of two right angles, which makes it a proposition rather than the postulate he stated.",
        "misconceptionId": "G9-SWAP:d3-D"
      }
    ],
    "backward": "Reading off the interior angles on the same side of a transversal, from Stage 9 (S9-Ch5).",
    "forward": "Chapter 12, where the parallel-line angle facts are set out with the reason that licenses each of them.",
    "misconceptions": [
      {
        "misconceptionId": "G9-WRONGQ:d3-A",
        "description": "Chose Through a point not on a given straight line, exactly one straight line can be drawn parallel to the given line, and no second parallel to it can be drawn through that point",
        "rootCause": "Wrong Value Reported — That sentence is Playfair's form, and it is genuinely equivalent to the fifth postulate: each can be proved from the other, and a modern book may assume either one.",
        "remediation": "It is not wrong mathematics, and it is not a wrong statement; it is the wrong answer to this question, which asked which sentence is Euclid's own, and Euclid wrote about the interior angles made by a line falling on two lines, not about parallels through a point."
      },
      {
        "misconceptionId": "G9-RATIO:d3-B",
        "description": "Chose If a straight line falls on two straight lines at any angle whatever, then the two straight lines, produced far enough, must meet on one side of it or on the other",
        "rootCause": "Ratio Parts or Order Mixed Up — With no condition on the interior angles.",
        "remediation": "Dropping the clause about those angles leaves a claim that any two lines cut by a third must meet, and two parallel lines cut by a third are a case where they never do; the clause that was dropped is the whole working part of the postulate."
      },
      {
        "misconceptionId": "G9-SWAP:d3-D",
        "description": "Chose If two lines produced far enough meet on one side of a straight line falling on them, then the interior angles on that side may, by Proposition \\(17\\), be shown to fall short of two right angles",
        "rootCause": "Values Swapped (Order Confused) — This swaps the postulate's condition and its conclusion.",
        "remediation": "The sentence is true, and Proposition \\(17\\) is the right place to look for it, but Euclid does not assume it: he proves it from the fact that two angles of a triangle together fall short of two right angles, which makes it a proposition rather than the postulate he stated."
      }
    ]
  },
  {
    "itemId": "d4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Inductive and deductive reasoning; theorems, conjectures and axioms",
    "question": "Asha measures the three angles of six different triangles and finds that each set adds to \\(180\\) degrees, so she says the angles of every triangle add to \\(180\\) degrees. Bhavya draws, through one vertex of a triangle, the line parallel to the opposite side, and argues that the two base angles reappear as alternate angles at that vertex, so the three angles together make a straight angle. Which of these statements about the two arguments is correct?",
    "options": [
      {
        "text": "Asha's argument is deductive, because all six triangles she measured gave \\(180\\) degrees, one of them \\(60\\), \\(70\\) and \\(50\\), and agreement in every case tested settles a general claim",
        "correct": false,
        "feedback": "Chose Asha's argument as deductive on the strength of six agreeing measurements. Six triangles that each add to \\(180\\) degrees, the \\(60\\), \\(70\\) and \\(50\\) one among them, make the claim a well-supported conjecture; they reach the six triangles measured and no others, while a deduction has to reach every triangle from facts already established.",
        "misconceptionId": "G9-AREA:d4-A"
      },
      {
        "text": "Bhavya's argument is inductive, because it begins by drawing one triangle with a parallel line, and an argument that begins from a figure is inductive",
        "correct": false,
        "feedback": "Chose Bhavya's argument as inductive because one triangle and a parallel line are drawn in it. Starting from a drawn figure does not make reasoning inductive; what counts is whether every step uses facts true of all triangles, and the alternate-angle fact is one. The drawing is there to be followed, not to serve as one case among many.",
        "misconceptionId": "G9-AREA:d4-B"
      },
      {
        "text": "Asha's argument is deductive, because her seventh triangle would follow from the six she has measured, and reasoning from one case to the next case is mathematical induction",
        "correct": false,
        "feedback": "Chose Asha's argument as mathematical induction. Induction would need the seventh triangle to follow from the sixth, and six separate measurements make no such link: a seventh triangle is drawn and measured on its own, exactly as the first six were. Reasoning from cases to a general conjecture is inductive reasoning, and on its own it proves nothing.",
        "misconceptionId": "G9-PARTIAL:d4-C"
      },
      {
        "text": "Bhavya's argument is deductive, because it takes the angle sum from the alternate angles made by the parallel line, a fact established before the argument starts",
        "correct": true,
        "feedback": "Correct. The parallel line puts the triangle's two base angles at the top vertex as alternate angles; the three angles at that vertex lie along a straight line, so they add to \\(180\\) degrees; and those three angles are the triangle's own three angles. No triangle is measured anywhere in the argument, so it holds for all of them."
      }
    ],
    "backward": "Alternate angles on a transversal, from Stage 9 (S9-Ch5).",
    "forward": "Used in the next chapter, where each angle step has to be given the reason that licenses it.",
    "misconceptions": [
      {
        "misconceptionId": "G9-AREA:d4-A",
        "description": "Chose Asha's argument is deductive, because all six triangles she measured gave \\(180\\) degrees, one of them \\(60\\), \\(70\\) and \\(50\\), and agreement in every case tested settles a general claim",
        "rootCause": "Area Under a Graph Taken as the Wrong Shape — Six triangles that each add to \\(180\\) degrees, the \\(60\\), \\(70\\) and \\(50\\) one among them, make the claim a well-supported conjecture; they reach the six triangles measured and no others, while a deduction has to reach every triangle from facts already established.",
        "remediation": "Split the area under a speed-time graph into rectangles and triangles (½ × base × height), and stop at the time asked for."
      },
      {
        "misconceptionId": "G9-AREA:d4-B",
        "description": "Chose Bhavya's argument is inductive, because it begins by drawing one triangle with a parallel line, and an argument that begins from a figure is inductive",
        "rootCause": "Area Under a Graph Taken as the Wrong Shape — Starting from a drawn figure does not make reasoning inductive; what counts is whether every step uses facts true of all triangles, and the alternate-angle fact is one.",
        "remediation": "The drawing is there to be followed, not to serve as one case among many."
      },
      {
        "misconceptionId": "G9-PARTIAL:d4-C",
        "description": "Chose Asha's argument is deductive, because her seventh triangle would follow from the six she has measured, and reasoning from one case to the next case is mathematical induction",
        "rootCause": "Partial Operation Applied (Brackets Not Respected) — Induction would need the seventh triangle to follow from the sixth, and six separate measurements make no such link: a seventh triangle is drawn and measured on its own, exactly as the first six were.",
        "remediation": "Reasoning from cases to a general conjecture is inductive reasoning, and on its own it proves nothing."
      }
    ]
  },
  {
    "itemId": "d5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Statements: always true, sometimes true, false; quantifiers, converse, contrapositive",
    "question": "Every prime number greater than \\(2\\) is odd. Is that always true, sometimes true or false, and what settles it?",
    "options": [
      {
        "text": "False: \\(2\\) is a prime number and \\(2\\) is even, not odd",
        "correct": false,
        "feedback": "Chose False: \\(2\\) is a prime number and \\(2\\) is even, not odd. Both of those facts about \\(2\\) are right, but the claim is about primes greater than \\(2\\), and \\(2\\) is not one of them, so this case tests nothing the claim says.",
        "misconceptionId": "G9-OTHER:d5-A"
      },
      {
        "text": "Always true: an even number greater than \\(2\\) has \\(2\\) among its factors as well as \\(1\\) and itself, so it is composite",
        "correct": true,
        "feedback": "Correct. An even number greater than \\(2\\) can be written as \\(2 × k\\) with \\(k\\) greater than \\(1\\), so it has \\(2\\) among its factors as well as \\(1\\) and itself, which makes it composite; a prime greater than \\(2\\) is therefore never even, so every one of them is odd."
      },
      {
        "text": "Always true: \\(3\\), \\(5\\), \\(7\\) and \\(11\\) are the four primes just above \\(2\\), and every one of them is odd",
        "correct": false,
        "feedback": "Chose Always true: \\(3\\), \\(5\\), \\(7\\) and \\(11\\) are the four primes just above \\(2\\), and every one of them is odd. Those four are odd, and the verdict is the right one, but checking the first few cases of a claim about every prime leaves all the larger primes untested; what decides it is a reason that rules out an even prime above \\(2\\) altogether.",
        "misconceptionId": "G9-COMPARE:d5-C"
      },
      {
        "text": "Sometimes true: \\(15\\) is odd and \\(15 = 3 × 5\\), so an odd number need not be prime",
        "correct": false,
        "feedback": "Chose Sometimes true: \\(15\\) is odd and \\(15 = 3 × 5\\), so an odd number need not be prime. The working is right and \\(15\\) really is an odd composite number, but that answers the claim read the other way round, 'every odd number greater than \\(2\\) is prime'; the claim given starts from a prime and asks about its parity.",
        "misconceptionId": "G9-ROUND:d5-D"
      }
    ],
    "backward": "Primes, composites and factors, from Chapter 1 (Ch1).",
    "forward": "The proofs later in this grade where a claim about every member of a class is argued from a property instead of checked on examples.",
    "misconceptions": [
      {
        "misconceptionId": "G9-OTHER:d5-A",
        "description": "Chose False: \\(2\\) is a prime number and \\(2\\) is even, not odd",
        "rootCause": "Not Yet Grouped (Grade 9) — Both of those facts about \\(2\\) are right, but the claim is about primes greater than \\(2\\), and \\(2\\) is not one of them, so this case tests nothing the claim says.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G9-COMPARE:d5-C",
        "description": "Chose Always true: \\(3\\), \\(5\\), \\(7\\) and \\(11\\) are the four primes just above \\(2\\), and every one of them is odd",
        "rootCause": "Values Not Actually Compared — Those four are odd, and the verdict is the right one, but checking the first few cases of a claim about every prime leaves all the larger primes untested; what decides it is a reason that rules out an even prime above \\(2\\) altogether.",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
      },
      {
        "misconceptionId": "G9-ROUND:d5-D",
        "description": "Chose Sometimes true: \\(15\\) is odd and \\(15 = 3 × 5\\), so an odd number need not be prime",
        "rootCause": "Rounding or Significant Figures Error — The working is right and \\(15\\) really is an odd composite number, but that answers the claim read the other way round, 'every odd number greater than \\(2\\) is prime'; the claim given starts from a prime and asks about its parity.",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      }
    ]
  },
  {
    "itemId": "d6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Checking a short proof",
    "question": "Given: In triangle ABC, AB = AC, and D is a point on BC between B and C, with AD drawn. A student argues: \\((1)\\) angle ABD = angle ACD, because AB = AC and the angles facing two equal sides of a triangle are equal. \\((2)\\) angle ADB + angle ADC = \\(180\\)°, because B, D and C lie on one straight line and the angles along a straight line total \\(180\\)°. \\((3)\\) angle ADB = angle ADC, because the two angles at D are made by the same pair of lines, AD and BC, crossing at D. \\((4)\\) So angle BAD = angle CAD, because the three angles of triangle ABD add to \\(180\\)° and so do the three angles of triangle ACD, and lines \\((1)\\) and \\((3)\\) make the other two pairs equal. Which line states something that nothing in the argument supports?",
    "options": [
      {
        "text": "Line \\(1\\), which reads two equal angles off AB = AC, although the fact it cites pairs a side of the triangle with the angle facing it and nothing here settles which of the two angles faces which of the two sides",
        "correct": false,
        "feedback": "Chose Line \\(1\\). Line \\((1)\\) names the fact it leans on, and the triangle settles the pairing on its own: angle ABD faces AC and angle ACD faces AB, so the two equal sides hand their equality to precisely those two angles. Both halves of that reason are in place.",
        "misconceptionId": "G9-PARTIAL:d6-A"
      },
      {
        "text": "Line \\(4\\), which puts the two angles at A equal although no earlier line has compared them, the two angle sums giving only a total of \\(180\\)° in each of the triangles",
        "correct": false,
        "feedback": "Chose Line \\(4\\). Line \\((4)\\) is indeed the line whose claim does not stand — but not because the two angles at A were never compared: line \\((4)\\) compares them by taking the two equal pairs from \\(180\\)° in each triangle. It falls because it leans on line \\((3)\\), whose stated reason does not carry it.",
        "misconceptionId": "G9-COMPARE:d6-B"
      },
      {
        "text": "Line \\(2\\), which takes B, D and C to lie on one straight line, although the Given names D as a point and never says that BC is straight, so the \\(180\\)° rests on nothing",
        "correct": false,
        "feedback": "Chose Line \\(2\\). D is given as a point on BC, and BC is a side of the triangle and so a straight segment, which makes B, D and C on one straight line something handed to the argument rather than taken by it; the total of \\(180\\)° then follows from the angles along BC.",
        "misconceptionId": "G9-WRONGQ:d6-C"
      },
      {
        "text": "Line \\(3\\), which puts the two angles at D equal, although a pair of lines crossing at D fixes only that the two angles total \\(180\\)°, and nothing fixes AD so that they come out equal",
        "correct": true,
        "feedback": "Correct. Every line here offers a reason, so each one has to be weighed rather than counted. Lines \\((1)\\), \\((2)\\) and \\((4)\\) offer reasons that hold. Line \\((3)\\) offers one that does not: two angles made at D by AD and BC total \\(180\\)°, and they come out equal only where AD crosses BC at a right angle, which the Given never grants — D is placed somewhere between B and C and nothing further."
      }
    ],
    "backward": "The three angles of a triangle adding to \\(180\\)°, from Stage 9 (S9-Ch5).",
    "forward": "Proofs about two triangles, where every pair of equal parts has to be named before it is used.",
    "misconceptions": [
      {
        "misconceptionId": "G9-PARTIAL:d6-A",
        "description": "Chose Line \\(1\\), which reads two equal angles off AB = AC, although the fact it cites pairs a side of the triangle with the angle facing it and nothing here settles which of the two angles faces which of the two sides",
        "rootCause": "Partial Operation Applied (Brackets Not Respected) — Line \\((1)\\) names the fact it leans on, and the triangle settles the pairing on its own: angle ABD faces AC and angle ACD faces AB, so the two equal sides hand their equality to precisely those two angles.",
        "remediation": "Both halves of that reason are in place."
      },
      {
        "misconceptionId": "G9-COMPARE:d6-B",
        "description": "Chose Line \\(4\\), which puts the two angles at A equal although no earlier line has compared them, the two angle sums giving only a total of \\(180\\)° in each of the triangles",
        "rootCause": "Values Not Actually Compared — Line \\((4)\\) is indeed the line whose claim does not stand — but not because the two angles at A were never compared: line \\((4)\\) compares them by taking the two equal pairs from \\(180\\)° in each triangle.",
        "remediation": "It falls because it leans on line \\((3)\\), whose stated reason does not carry it."
      },
      {
        "misconceptionId": "G9-WRONGQ:d6-C",
        "description": "Chose Line \\(2\\), which takes B, D and C to lie on one straight line, although the Given names D as a point and never says that BC is straight, so the \\(180\\)° rests on nothing",
        "rootCause": "Wrong Value Reported — D is given as a point on BC, and BC is a side of the triangle and so a straight segment, which makes B, D and C on one straight line something handed to the argument rather than taken by it; the total of \\(180\\)° then follows from the angles along BC.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      }
    ]
  },
  {
    "itemId": "d7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Euclid's framework: definitions, postulates, common notions, and what each one justifies",
    "question": "A student is explaining what Euclid's Elements is. Which claim about it is correct?",
    "options": [
      {
        "text": "Every result in the thirteen books was first discovered by its own compiler, the equality of all right angles among them, so the Elements names no earlier source",
        "correct": false,
        "feedback": "Chose that every result, the equality of all right angles among them, was first discovered by its compiler. Collecting and ordering other people's work was read as inventing it, and the silence about sources was taken for a claim of authorship. The equality of all right angles is one of the Elements' own starting points rather than anybody's discovery, and a compiler who orders results he did not find is ordering them still.",
        "misconceptionId": "G9-WRONGQ:d7-A"
      },
      {
        "text": "Euclid first found that the base angles of an isosceles triangle are equal, while Thales collected the known results of geometry into the thirteen books of the Elements",
        "correct": false,
        "feedback": "Chose the claim that exchanges the two mathematicians. The one who assembled the thirteen books that go under the title of the Elements and the earlier one who worked on particular results have swapped places: Thales belongs among the mathematicians whose results were gathered up, and the equal base angles of an isosceles triangle are among the results Euclid arranged rather than found.",
        "misconceptionId": "G9-WRONGQ:d7-B"
      },
      {
        "text": "It gathered results already known to earlier Greek mathematicians and set them out so that each one is deduced from a short list of definitions, postulates and common notions",
        "correct": true,
        "feedback": "Correct. The Elements takes results already in circulation, fixes a short list of definitions, postulates and common notions, and deduces each result from that list; what it contributed was the arrangement rather than the discoveries."
      },
      {
        "text": "Its statement that a circle may be drawn with any centre and any radius is a common notion rather than a postulate, since the Elements assumes it and never proves it",
        "correct": false,
        "feedback": "Chose the circle statement as a common notion rather than a postulate. The test applied was \"assumed and never proved\", which is just as true of the postulates. A common notion holds of magnitudes of every kind; this sentence speaks only of circles, so it is geometry's own assumption and therefore a postulate.",
        "misconceptionId": "G9-WRONGQ:d7-D"
      }
    ],
    "backward": "The geometry these claims are about — equal base angles in an isosceles triangle, and a circle fixed by a centre and a radius, from Stage 9 (S9-Ch5).",
    "forward": "Chapter 13, where a result about triangles is proved from stated reasons instead of being asserted.",
    "misconceptions": [
      {
        "misconceptionId": "G9-WRONGQ:d7-A",
        "description": "Chose Every result in the thirteen books was first discovered by its own compiler, the equality of all right angles among them, so the Elements names no earlier source",
        "rootCause": "Wrong Value Reported — The equality of all right angles among them, was first discovered by its compiler.",
        "remediation": "Collecting and ordering other people's work was read as inventing it, and the silence about sources was taken for a claim of authorship. The equality of all right angles is one of the Elements' own starting points rather than anybody's discovery, and a compiler who orders results he did not find is ordering them still."
      },
      {
        "misconceptionId": "G9-WRONGQ:d7-B",
        "description": "Chose Euclid first found that the base angles of an isosceles triangle are equal, while Thales collected the known results of geometry into the thirteen books of the Elements",
        "rootCause": "Wrong Value Reported — The one who assembled the thirteen books that go under the title of the Elements and the earlier one who worked on particular results have swapped places: Thales belongs among the mathematicians whose results were gathered up, and the equal base angles of an isosceles triangle are among the results Euclid arranged rather than found.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G9-WRONGQ:d7-D",
        "description": "Chose Its statement that a circle may be drawn with any centre and any radius is a common notion rather than a postulate, since the Elements assumes it and never proves it",
        "rootCause": "Wrong Value Reported — The test applied was \"assumed and never proved\", which is just as true of the postulates.",
        "remediation": "A common notion holds of magnitudes of every kind; this sentence speaks only of circles, so it is geometry's own assumption and therefore a postulate."
      }
    ]
  },
  {
    "itemId": "d8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Verifying statements and finding counterexamples",
    "question": "The sum \\(1 + 2 + 3\\) + ... + \\(n\\) is worked out for \\(n = 1\\) to \\(6\\), giving \\(1\\), \\(3\\), \\(6\\), \\(10\\), \\(15\\) and \\(21\\). Deepak claims that this sum is never a multiple of \\(4\\). What is the smallest value of \\(n\\) for which the claim fails?",
    "options": [
      {
        "text": "\\(n = 7\\), which gives \\(28\\), and \\(28 = 4 × 7\\), so the sum is a multiple of \\(4\\)",
        "correct": true,
        "feedback": "Correct. The six sums listed, \\(1\\), \\(3\\), \\(6\\), \\(10\\), \\(15\\) and \\(21\\), are none of them multiples of \\(4\\), so nothing before \\(n = 7\\) fails. The next sum is \\(21 + 7 = 28\\), and \\(28 = 4 × 7\\). So \\(n = 7\\) is the first value where the claim breaks."
      },
      {
        "text": "\\(n = 8\\), which gives \\(36\\), and \\(36 = 4 × 9\\), so the sum is a multiple of \\(4\\)",
        "correct": false,
        "feedback": "Chose \\(n = 8\\), which gives \\(36\\), and \\(36 = 4 × 9\\), so the sum is a multiple of \\(4\\). This case does break the claim, so half the work is right — but it is not the first one to do so: \\(n = 7\\) gives \\(28\\), which is already a multiple of \\(4\\), and \\(7\\) comes before \\(8\\). The question asks for the earliest failure, so every smaller \\(n\\) has to be ruled out.",
        "misconceptionId": "G9-WRONGQ:d8-B"
      },
      {
        "text": "\\(n = 6\\), which gives \\(21\\), and \\(21\\) is not a multiple of \\(4\\)",
        "correct": false,
        "feedback": "Chose \\(n = 6\\), which gives \\(21\\), and \\(21\\) is not a multiple of \\(4\\). This is the last of the cases already worked out, and it agrees with the claim; naming it answers \"where did the testing stop?\" rather than \"where does the claim fail?\". Carry the sums on past \\(n = 6\\).",
        "misconceptionId": "G9-WRONGQ:d8-C"
      },
      {
        "text": "\\(n = 2\\), which gives \\(3\\), and \\(3\\) is a multiple of \\(3\\)",
        "correct": false,
        "feedback": "Chose \\(n = 2\\), which gives \\(3\\), and \\(3\\) is a multiple of \\(3\\). The value \\(3\\) is correct and it is indeed a multiple of \\(3\\), but the claim here is about multiples of \\(4\\). Keep the divisor in the claim fixed while you test.",
        "misconceptionId": "G9-FACTORTHM:d8-D"
      }
    ],
    "backward": "Adding the terms of a sequence one after another, from Chapter 7 (Ch7).",
    "forward": "The later work where a pattern that holds for the cases you happen to try has to be justified before it can be relied on.",
    "misconceptions": [
      {
        "misconceptionId": "G9-WRONGQ:d8-B",
        "description": "Chose \\(n = 8\\), which gives \\(36\\), and \\(36 = 4 × 9\\), so the sum is a multiple of \\(4\\)",
        "rootCause": "Wrong Value Reported — This case does break the claim, so half the work is right — but it is not the first one to do so: \\(n = 7\\) gives \\(28\\), which is already a multiple of \\(4\\), and \\(7\\) comes before \\(8\\).",
        "remediation": "The question asks for the earliest failure, so every smaller \\(n\\) has to be ruled out."
      },
      {
        "misconceptionId": "G9-WRONGQ:d8-C",
        "description": "Chose \\(n = 6\\), which gives \\(21\\), and \\(21\\) is not a multiple of \\(4\\)",
        "rootCause": "Wrong Value Reported — This is the last of the cases already worked out, and it agrees with the claim; naming it answers \"where did the testing stop?\" rather than \"where does the claim fail?\".",
        "remediation": "Carry the sums on past \\(n = 6\\)."
      },
      {
        "misconceptionId": "G9-FACTORTHM:d8-D",
        "description": "Chose \\(n = 2\\), which gives \\(3\\), and \\(3\\) is a multiple of \\(3\\)",
        "rootCause": "Factor Theorem Not Verified — The value \\(3\\) is correct and it is indeed a multiple of \\(3\\), but the claim here is about multiples of \\(4\\).",
        "remediation": "Keep the divisor in the claim fixed while you test."
      }
    ]
  },
  {
    "itemId": "d9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "The fifth postulate and its equivalent forms; what depends on it",
    "question": "Euclid's fifth postulate may be replaced by a statement equivalent to it, meaning a statement that the postulate proves and that proves the postulate back. Which of these is such a statement, with the reason that makes it one?",
    "options": [
      {
        "text": "\"Through a point not on a given line there is at least one line parallel to the given line\": the fifth postulate proves it, and it proves the fifth postulate back in turn",
        "correct": false,
        "feedback": "Chose the statement about at least one parallel. The first half of the reason holds: the postulate does give a parallel through the point. The second half does not. Euclid draws that parallel at Proposition \\(31\\) without the fifth postulate anywhere in the proof, so a statement he already has cannot hand the postulate back. What the fifth supplies is that there is no second such line.",
        "misconceptionId": "G9-COMPARE:d9-A"
      },
      {
        "text": "\"Through a point not on a given line there is exactly one line parallel to the given line\": the fifth postulate proves it, and it proves the fifth postulate back",
        "correct": true,
        "feedback": "Correct. This is Playfair's form. From the fifth postulate the uniqueness follows: a second line through the point would make the interior angles on one side total less than two right angles, so it would meet the given line. And assuming uniqueness, the fifth postulate can be recovered from it. Each proves the other, which is what equivalence asks."
      },
      {
        "text": "\"Any two right angles are equal to one another\": the fifth postulate speaks of two right angles too, so each of the two statements proves the other back",
        "correct": false,
        "feedback": "Chose the statement about right angles being equal. This matches on a phrase rather than on content: Euclid's fourth postulate is that all right angles are equal, and it is assumed separately from the fifth and used in proofs long before the fifth is reached. Deny the fifth postulate and it still holds, so it cannot prove the fifth.",
        "misconceptionId": "G9-WRONGQ:d9-C"
      },
      {
        "text": "\"The four angles of a quadrilateral never add to more than four right angles\": the fifth postulate proves it, and a diagonal and the triangle angle sum carry the proof back",
        "correct": false,
        "feedback": "Chose the quadrilateral statement, with a diagonal offered as the way back to the postulate. The first direction is sound: in the plane the four angles come to exactly four right angles, so they never come to more than that. The way back is where it breaks, and a surface shows why. On a saddle-shaped surface the fifth postulate is false and the four angles of every quadrilateral come to less than four right angles, so the sentence is true there too, and a sentence left standing after the postulate has gone cannot fetch it back. Equality at four right angles is a different sentence, and that one does give the fifth back.",
        "misconceptionId": "G9-OTHER:d9-D"
      }
    ],
    "backward": "The meaning of two lines being parallel, from Stage 9 (S9-Ch5).",
    "forward": "Chapter 14, where the proofs about a parallelogram begin from parallel sides and the angle facts that come with them.",
    "misconceptions": [
      {
        "misconceptionId": "G9-COMPARE:d9-A",
        "description": "Chose \"Through a point not on a given line there is at least one line parallel to the given line\": the fifth postulate proves it, and it proves the fifth postulate back in turn",
        "rootCause": "Values Not Actually Compared — The first half of the reason holds: the postulate does give a parallel through the point.",
        "remediation": "The second half does not. Euclid draws that parallel at Proposition \\(31\\) without the fifth postulate anywhere in the proof, so a statement he already has cannot hand the postulate back. What the fifth supplies is that there is no second such line."
      },
      {
        "misconceptionId": "G9-WRONGQ:d9-C",
        "description": "Chose \"Any two right angles are equal to one another\": the fifth postulate speaks of two right angles too, so each of the two statements proves the other back",
        "rootCause": "Wrong Value Reported — This matches on a phrase rather than on content: Euclid's fourth postulate is that all right angles are equal, and it is assumed separately from the fifth and used in proofs long before the fifth is reached.",
        "remediation": "Deny the fifth postulate and it still holds, so it cannot prove the fifth."
      },
      {
        "misconceptionId": "G9-OTHER:d9-D",
        "description": "Chose \"The four angles of a quadrilateral never add to more than four right angles\": the fifth postulate proves it, and a diagonal and the triangle angle sum carry the proof back",
        "rootCause": "Not Yet Grouped (Grade 9) — With a diagonal offered as the way back to the postulate.",
        "remediation": "The first direction is sound: in the plane the four angles come to exactly four right angles, so they never come to more than that. The way back is where it breaks, and a surface shows why. On a saddle-shaped surface the fifth postulate is false and the four angles of every quadrilateral come to less than four right angles, so the sentence is true there too, and a sentence left standing after the postulate has gone cannot fetch it back. Equality at four right angles is a different sentence, and that one does give the fifth back."
      }
    ]
  },
  {
    "itemId": "d10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Inductive and deductive reasoning; theorems, conjectures and axioms",
    "question": "Three statements about parallel lines. (i) Through a point not on a given line, exactly one line can be drawn parallel to that line. (ii) If a transversal crosses two parallel lines, the alternate angles are equal. (iii) Chandra has drawn twenty pairs of parallel lines on squared paper and says that a line crossing one of two parallel lines must cross the other; she has not proved it. How should the three be classified?",
    "options": [
      {
        "text": "(i) a conjecture, because no proof of it is given anywhere; (ii) a theorem, proved from the parallel-line assumption; (iii) a conjecture, checked in twenty cases and not proved",
        "correct": false,
        "feedback": "Chose (i) as a conjecture because no proof of it is given. No proof is wanted: (i) is the assumption that the other parallel-line results are built on. A statement with no proof counts as a conjecture only when a proof is being sought, and here it is deliberately assumed.",
        "misconceptionId": "G9-INCOMPLETE:d10-A"
      },
      {
        "text": "(i) an axiom, assumed without proof; (ii) a theorem, proved from that assumption; (iii) a theorem, because all twenty of Chandra's pairs of lines behave as it says",
        "correct": false,
        "feedback": "Chose (iii) as a theorem on the strength of all twenty of Chandra's pairs of lines. Twenty drawings that behave as she describes do not make her statement a theorem; a theorem is a statement with a proof behind it, and she says plainly that she has not proved this one.",
        "misconceptionId": "G9-OTHER:d10-B"
      },
      {
        "text": "(i) an axiom, assumed without proof; (ii) an axiom as well, because angle chasing quotes the alternate angles without ever proving them; (iii) a conjecture, drawn twenty times and not proved",
        "correct": false,
        "feedback": "Chose (ii) as an axiom because angle chasing quotes the alternate angles without proving them. A result quoted that often can look like a starting assumption, and this one is reached from statement (i) by proof; an axiom is a statement the treatment begins with, while this one is arrived at.",
        "misconceptionId": "G9-INCOMPLETE:d10-C"
      },
      {
        "text": "(i) an axiom, assumed without proof and used to prove the rest; (ii) a theorem, proved from that assumption; (iii) a conjecture, checked in twenty cases and not proved",
        "correct": true,
        "feedback": "Correct. Statement (i) is the parallel postulate: it is taken as true at the start, which is what an axiom is. Statement (ii) is reached from it by proof, which makes it a theorem. Statement (iii) has twenty drawings behind it and no proof, which leaves it a conjecture — its status is set by what has been established about it, not by how many drawings agree."
      }
    ],
    "backward": "The alternate and corresponding angle facts for parallel lines, from Stage 9 (S9-Ch5).",
    "forward": "Used wherever a later result has to be traced back to the assumption it rests on.",
    "misconceptions": [
      {
        "misconceptionId": "G9-INCOMPLETE:d10-A",
        "description": "Chose (i) a conjecture, because no proof of it is given anywhere; (ii) a theorem, proved from the parallel-line assumption; (iii) a conjecture, checked in twenty cases and not proved",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — No proof is wanted: (i) is the assumption that the other parallel-line results are built on.",
        "remediation": "A statement with no proof counts as a conjecture only when a proof is being sought, and here it is deliberately assumed."
      },
      {
        "misconceptionId": "G9-OTHER:d10-B",
        "description": "Chose (i) an axiom, assumed without proof; (ii) a theorem, proved from that assumption; (iii) a theorem, because all twenty of Chandra's pairs of lines behave as it says",
        "rootCause": "Not Yet Grouped (Grade 9) — Twenty drawings that behave as she describes do not make her statement a theorem; a theorem is a statement with a proof behind it, and she says plainly that she has not proved this one.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G9-INCOMPLETE:d10-C",
        "description": "Chose (i) an axiom, assumed without proof; (ii) an axiom as well, because angle chasing quotes the alternate angles without ever proving them; (iii) a conjecture, drawn twenty times and not proved",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — A result quoted that often can look like a starting assumption, and this one is reached from statement (i) by proof; an axiom is a statement the treatment begins with, while this one is arrived at.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "d11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Statements: always true, sometimes true, false; quantifiers, converse, contrapositive",
    "question": "Two statements about squares: 'every square of a whole number is even' and 'some square of a whole number is even'. Which of them holds, and on what instance?",
    "options": [
      {
        "text": "Only the 'some' version holds: \\(6^{2} = 36\\) is even, while \\(5^{2} = 25\\) is odd, so the 'every' version fails",
        "correct": true,
        "feedback": "Correct. \\(6^{2} = 36\\), and \\(36 = 2 × 18\\), so at least one square of a whole number is even and the 'some' version holds; \\(5^{2} = 25\\), which is odd, so not every square is even and the 'every' version fails."
      },
      {
        "text": "Both versions hold, once the squares meant are those of even numbers: \\(2^{2} = 4\\), \\(4^{2} = 16\\) and \\(6^{2} = 36\\) are all even",
        "correct": false,
        "feedback": "Chose Both versions hold, once the squares meant are those of even numbers: \\(2^{2} = 4\\), \\(4^{2} = 16\\) and \\(6^{2} = 36\\) are all even. Those three squares are even, so the list is right, but both statements say 'whole number' and not 'even number': adding that word answers a statement nobody made and keeps \\(5^{2} = 25\\) out of the test.",
        "misconceptionId": "G9-NUMSET:d11-B"
      },
      {
        "text": "Only the 'some' version holds: \\(25\\) is a square and \\(25\\) is not even, so some square of a whole number is not even",
        "correct": false,
        "feedback": "Chose Only the 'some' version holds: \\(25\\) is a square and \\(25\\) is not even, so some square of a whole number is not even. The version named is the right one, and \\(25\\) is indeed an odd square — but the instance has negated 'even' instead of weakening 'every': \\(25\\) shows that some square is odd, while the 'some' version needs one square that is even.",
        "misconceptionId": "G9-WRONGOP:d11-C"
      },
      {
        "text": "The 'every' version holds: squaring never turns an even number into an odd one, and \\(4^{2} = 16\\) is even",
        "correct": false,
        "feedback": "Chose The 'every' version holds: squaring never turns an even number into an odd one, and \\(4^{2} = 16\\) is even. An even number does have an even square, and \\(16\\) is even — but the 'every' version is about the square of any whole number at all, and \\(5^{2} = 25\\) decides it; what has been shown here is the 'some' version.",
        "misconceptionId": "G9-NUMSET:d11-D"
      }
    ],
    "backward": "Squaring a whole number, from Chapter 2 (Ch2).",
    "forward": "The later work where a claim made about every case has to be told apart from one that only says an example exists.",
    "misconceptions": [
      {
        "misconceptionId": "G9-NUMSET:d11-B",
        "description": "Chose Both versions hold, once the squares meant are those of even numbers: \\(2^{2} = 4\\), \\(4^{2} = 16\\) and \\(6^{2} = 36\\) are all even",
        "rootCause": "Number Set Classification Confused — Those three squares are even, so the list is right, but both statements say 'whole number' and not 'even number': adding that word answers a statement nobody made and keeps \\(5^{2} = 25\\) out of the test.",
        "remediation": "A number is rational if it can be written as a fraction of integers; its decimal either stops or repeats."
      },
      {
        "misconceptionId": "G9-WRONGOP:d11-C",
        "description": "Chose Only the 'some' version holds: \\(25\\) is a square and \\(25\\) is not even, so some square of a whole number is not even",
        "rootCause": "Wrong Operation Substituted — The version named is the right one, and \\(25\\) is indeed an odd square — but the instance has negated 'even' instead of weakening 'every': \\(25\\) shows that some square is odd, while the 'some' version needs one square that is even.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G9-NUMSET:d11-D",
        "description": "Chose The 'every' version holds: squaring never turns an even number into an odd one, and \\(4^{2} = 16\\) is even",
        "rootCause": "Number Set Classification Confused — An even number does have an even square, and \\(16\\) is even — but the 'every' version is about the square of any whole number at all, and \\(5^{2} = 25\\) decides it; what has been shown here is the 'some' version.",
        "remediation": "A number is rational if it can be written as a fraction of integers; its decimal either stops or repeats."
      }
    ]
  },
  {
    "itemId": "d12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Checking a short proof",
    "question": "Given: AB and CD are parallel. A straight line crosses AB at X, and CD at Y, with A and C on the same side of it. Asked to prove the co-interior angle fact itself, that angle AXY + angle XYC = \\(180\\)°, using only the alternate angle fact and the angles along a straight line, a student writes: \\((1)\\) angle AXY = angle XYD, because alternate angles are equal when AB and CD are parallel. \\((2)\\) angle XYD + angle XYC = \\(180\\)°, because C, Y and D lie on one straight line. \\((3)\\) angle AXY + angle XYC = \\(180\\)°. Which reason belongs at line \\((3)\\)?",
    "options": [
      {
        "text": "AB and CD are parallel, so a pair of co-interior angles at the crossing line adds up to \\(180\\)°, which is what line \\((3)\\) records about those two angles",
        "correct": false,
        "feedback": "Chose the co-interior reason. That angle AXY and angle XYC add to \\(180\\)° is the very statement this proof was asked to produce, so offering it as a reason makes the proof rest on its own conclusion; the route the question allows runs through lines \\((1)\\) and \\((2)\\).",
        "misconceptionId": "G9-PARTIAL:d12-A"
      },
      {
        "text": "C, Y and D lie on one straight line, so the two angles at Y add up to \\(180\\)°, and either can be written as \\(180\\)° less the other",
        "correct": false,
        "feedback": "Chose the straight-line reason. That reason belongs to line \\((2)\\), which it justifies completely, and rearranging its two angles keeps the whole statement at Y; line \\((3)\\) has moved on from the angles at Y and needs whatever brings angle AXY into the sum.",
        "misconceptionId": "G9-OTHER:d12-B"
      },
      {
        "text": "Angle AXY and angle XYD are equal by line \\((1)\\), so angle AXY may be put in place of angle XYD in the sum at line \\((2)\\)",
        "correct": true,
        "feedback": "Correct. Line \\((2)\\) is a sum of \\(180\\)° that contains angle XYD; line \\((1)\\) says angle AXY is that same size; so angle AXY may stand in the sum where angle XYD stood, and the total is untouched. Putting one quantity in place of an equal quantity is what line \\((3)\\) does, and all it does."
      },
      {
        "text": "Vertically opposite angles are equal, so angle AXY equals the angle on the far side of X, and that angle can be carried into the sum at line \\((2)\\)",
        "correct": false,
        "feedback": "Chose the vertically-opposite reason. Vertically opposite angles are equal, but the angle that fact produces sits at X on the far side of both lines and is named nowhere in the proof, so carrying it into line \\((2)\\) would put an angle into the sum that the proof has never measured.",
        "misconceptionId": "G9-WRONGOP:d12-D"
      }
    ],
    "backward": "Reading alternate angles on a transversal, from Stage 9 (S9-Ch5).",
    "forward": "Later proofs where one quantity is exchanged for an equal one and the exchange has to be defended.",
    "misconceptions": [
      {
        "misconceptionId": "G9-PARTIAL:d12-A",
        "description": "Chose AB and CD are parallel, so a pair of co-interior angles at the crossing line adds up to \\(180\\)°, which is what line \\((3)\\) records about those two angles",
        "rootCause": "Partial Operation Applied (Brackets Not Respected) — That angle AXY and angle XYC add to \\(180\\)° is the very statement this proof was asked to produce, so offering it as a reason makes the proof rest on its own conclusion; the route the question allows runs through lines \\((1)\\) and \\((2)\\).",
        "remediation": "Whatever you do to an expression, do to every term of it: a minus in front of a bracket changes every sign inside."
      },
      {
        "misconceptionId": "G9-OTHER:d12-B",
        "description": "Chose C, Y and D lie on one straight line, so the two angles at Y add up to \\(180\\)°, and either can be written as \\(180\\)° less the other",
        "rootCause": "Not Yet Grouped (Grade 9) — That reason belongs to line \\((2)\\), which it justifies completely, and rearranging its two angles keeps the whole statement at Y; line \\((3)\\) has moved on from the angles at Y and needs whatever brings angle AXY into the sum.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G9-WRONGOP:d12-D",
        "description": "Chose Vertically opposite angles are equal, so angle AXY equals the angle on the far side of X, and that angle can be carried into the sum at line \\((2)\\)",
        "rootCause": "Wrong Operation Substituted — Vertically opposite angles are equal, but the angle that fact produces sits at X on the far side of both lines and is named nowhere in the proof, so carrying it into line \\((2)\\) would put an angle into the sum that the proof has never measured.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "d13",
    "order": 13,
    "cluster": "C1",
    "clusterName": "Euclid's framework: definitions, postulates, common notions, and what each one justifies",
    "question": "One sentence at the front of the Elements reads: \"A terminated straight line can be produced as far as you please in either direction.\" Is it a definition, a postulate or a common notion, and what settles that?",
    "options": [
      {
        "text": "A postulate: it asserts that a particular construction can always be carried out, and the Elements assumes it rather than deducing it",
        "correct": true,
        "feedback": "Correct. The sentence says what nothing means, and nothing earlier is used to derive it; what it does is grant that a construction — producing a terminated line — may always be carried out. Granting a construction without proof is exactly the office of a postulate."
      },
      {
        "text": "A common notion: like \"the whole is greater than the part\", it names no figure and holds of any straight line whatever",
        "correct": false,
        "feedback": "Chose a common notion, on the strength of the likeness to \"the whole is greater than the part\". The sentence was sorted by how general it sounds rather than by what it is about. A common notion holds of magnitudes of every kind — lengths, angles and areas alike — while this one speaks of straight lines only, which makes it geometry's own assumption and so a postulate.",
        "misconceptionId": "G9-RATIO:d13-B"
      },
      {
        "text": "A definition: it is a single sentence of fifteen words, as short as the ones the Elements sets down at its front",
        "correct": false,
        "feedback": "Chose a definition, counting its fifteen words as short as the sentences at the front of the Elements. Brevity was used as the test. A definition tells you what a word means and asserts nothing further; this sentence asserts that something may always be done, so its length settles nothing.",
        "misconceptionId": "G9-COUNT:d13-C"
      },
      {
        "text": "A postulate: it fixes what \"terminated straight line\" is to mean, in the way that \"breadthless length\" fixes \"line\"",
        "correct": false,
        "feedback": "Chose a postulate for the reason a definition would give. The verdict is right and the ground is not: this sentence does not fix the meaning of \"terminated straight line\", which the definitions have already done in the way \"breadthless length\" fixes \"line\" — it grants that such a line may be produced. Sort these sentences by what they do, not by what they are about.",
        "misconceptionId": "G9-NUMSET:d13-D"
      }
    ],
    "backward": "The vocabulary of lines and angles — a segment, its end points, and producing it — from Stage 9 (S9-Ch5).",
    "forward": "Chapter 13, where a construction is carried out and each of its stages has to be justified.",
    "misconceptions": [
      {
        "misconceptionId": "G9-RATIO:d13-B",
        "description": "Chose A common notion: like \"the whole is greater than the part\", it names no figure and holds of any straight line whatever",
        "rootCause": "Ratio Parts or Order Mixed Up — On the strength of the likeness to \"the whole is greater than the part\".",
        "remediation": "The sentence was sorted by how general it sounds rather than by what it is about. A common notion holds of magnitudes of every kind — lengths, angles and areas alike — while this one speaks of straight lines only, which makes it geometry's own assumption and so a postulate."
      },
      {
        "misconceptionId": "G9-COUNT:d13-C",
        "description": "Chose A definition: it is a single sentence of fifteen words, as short as the ones the Elements sets down at its front",
        "rootCause": "Counting Off-By-One — Counting its fifteen words as short as the sentences at the front of the Elements.",
        "remediation": "Brevity was used as the test. A definition tells you what a word means and asserts nothing further; this sentence asserts that something may always be done, so its length settles nothing."
      },
      {
        "misconceptionId": "G9-NUMSET:d13-D",
        "description": "Chose A postulate: it fixes what \"terminated straight line\" is to mean, in the way that \"breadthless length\" fixes \"line\"",
        "rootCause": "Number Set Classification Confused — The verdict is right and the ground is not: this sentence does not fix the meaning of \"terminated straight line\", which the definitions have already done in the way \"breadthless length\" fixes \"line\" — it grants that such a line may be produced.",
        "remediation": "Sort these sentences by what they do, not by what they are about."
      }
    ]
  },
  {
    "itemId": "d14",
    "order": 14,
    "cluster": "C4",
    "clusterName": "Verifying statements and finding counterexamples",
    "question": "Sneha claims that the square of every even whole number is a multiple of \\(4\\), and that claim is true. Four students have each tested one number against it and written down a verdict with the reason behind it. Which of the four has both the verdict and the reason right?",
    "options": [
      {
        "text": "\\(6\\) does break the claim, because \\(6^{2} = 36\\) and \\(36\\) is not a multiple of \\(4\\)",
        "correct": false,
        "feedback": "Chose \\(6\\) does break the claim, because \\(6^{2} = 36\\) and \\(36\\) is not a multiple of \\(4\\). The square is worked out correctly, and then \\(36\\) is tested wrongly: \\(36 = 4 × 9\\), so \\(36\\) is a multiple of \\(4\\) and this case agrees with the claim instead of breaking it.",
        "misconceptionId": "G9-WRONGOP:d14-A"
      },
      {
        "text": "\\(9\\) does not break the claim, because \\(9^{2} = 81\\) and \\(81 = 4 × 20\\), a multiple of \\(4\\)",
        "correct": false,
        "feedback": "Chose \\(9\\) does not break the claim, because \\(9^{2} = 81\\) and \\(81 = 4 × 20\\), a multiple of \\(4\\). The verdict falls the right way and the reason under it does not hold: \\(4 × 20\\) comes to \\(80\\), and dividing \\(81\\) by \\(4\\) leaves \\(1\\) over, so \\(81\\) is not a multiple of \\(4\\). Behind that sits the larger slip of putting \\(9\\) to the test at all — the claim speaks of even numbers, and \\(9\\) is odd, so what \\(9\\) does has no bearing on it.",
        "misconceptionId": "G9-COMPARE:d14-B"
      },
      {
        "text": "\\(10\\) does not break the claim, because \\(10^{2} = 100\\) and \\(100 = 4 × 25\\), a multiple of \\(4\\)",
        "correct": true,
        "feedback": "Correct. \\(10\\) is even, so the claim applies to it; \\(10^{2} = 100\\), and \\(100 = 4 × 25\\), so the square is a multiple of \\(4\\) and the case agrees with the claim. The reason is what settles the verdict: the product \\(4 × 25\\) lands exactly on \\(100\\), and \\(4\\) is the divisor the claim is about. In fact no even number can break it, because an even number is \\(2 × k\\), and its square is \\(4 × k × k\\)."
      },
      {
        "text": "\\(14\\) does not break the claim, because \\(14^{2} = 196\\) and \\(196 = 8 × 24\\), a multiple of \\(8\\)",
        "correct": false,
        "feedback": "Chose \\(14\\) does not break the claim, because \\(14^{2} = 196\\) and \\(196 = 8 × 24\\), a multiple of \\(8\\). Squaring \\(14\\) to get \\(196\\) is right, and \\(8 × 24\\) is \\(192\\): dividing \\(196\\) by \\(8\\) leaves \\(4\\) over, so \\(196\\) is not a multiple of \\(8\\). The divisor Sneha names is \\(4\\), and \\(196 = 4 × 49\\), so \\(14\\) does leave her claim standing — for a reason this verdict never gives.",
        "misconceptionId": "G9-WRONGOP:d14-D"
      }
    ],
    "backward": "Squaring whole numbers and testing for a factor, from Chapter 1 (Ch1).",
    "forward": "The proofs ahead, where the general reason a claim holds has to be given rather than demonstrated on examples.",
    "misconceptions": [
      {
        "misconceptionId": "G9-WRONGOP:d14-A",
        "description": "Chose \\(6\\) does break the claim, because \\(6^{2} = 36\\) and \\(36\\) is not a multiple of \\(4\\)",
        "rootCause": "Wrong Operation Substituted — The square is worked out correctly, and then \\(36\\) is tested wrongly: \\(36 = 4 × 9\\), so \\(36\\) is a multiple of \\(4\\) and this case agrees with the claim instead of breaking it.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G9-COMPARE:d14-B",
        "description": "Chose \\(9\\) does not break the claim, because \\(9^{2} = 81\\) and \\(81 = 4 × 20\\), a multiple of \\(4\\)",
        "rootCause": "Values Not Actually Compared — The verdict falls the right way and the reason under it does not hold: \\(4 × 20\\) comes to \\(80\\), and dividing \\(81\\) by \\(4\\) leaves \\(1\\) over, so \\(81\\) is not a multiple of \\(4\\).",
        "remediation": "Behind that sits the larger slip of putting \\(9\\) to the test at all — the claim speaks of even numbers, and \\(9\\) is odd, so what \\(9\\) does has no bearing on it."
      },
      {
        "misconceptionId": "G9-WRONGOP:d14-D",
        "description": "Chose \\(14\\) does not break the claim, because \\(14^{2} = 196\\) and \\(196 = 8 × 24\\), a multiple of \\(8\\)",
        "rootCause": "Wrong Operation Substituted — Squaring \\(14\\) to get \\(196\\) is right, and \\(8 × 24\\) is \\(192\\): dividing \\(196\\) by \\(8\\) leaves \\(4\\) over, so \\(196\\) is not a multiple of \\(8\\).",
        "remediation": "The divisor Sneha names is \\(4\\), and \\(196 = 4 × 49\\), so \\(14\\) does leave her claim standing — for a reason this verdict never gives."
      }
    ]
  },
  {
    "itemId": "d15",
    "order": 15,
    "cluster": "C2",
    "clusterName": "The fifth postulate and its equivalent forms; what depends on it",
    "question": "A straight line crosses line AB at P and line CD at Q, with A and C on one side of PQ and B and D on the other. The two interior angles on the side where B and D lie are angle BPQ = \\(118\\) degrees and angle DQP = \\(62\\) degrees. What is their sum, and what follows for AB and CD?",
    "options": [
      {
        "text": "\\(180\\) degrees: angle BPQ and angle DQP add to exactly two right angles, and a total of two right angles is the condition under which two lines meet, so AB and CD meet where B and D lie",
        "correct": false,
        "feedback": "Chose \\(180\\) degrees with the lines meeting on the B and D side. The sum is right and the pair is right; the condition has been turned around. Less than two right angles sends the lines out to meet on that side, and exactly two right angles is the borderline case in which they do not meet at all, which is what \\(180\\) degrees here says.",
        "misconceptionId": "G9-SIMULT:d15-A"
      },
      {
        "text": "\\(180\\) degrees: angle BPQ and angle DQP are the two interior angles on the same side of PQ and they add to exactly two right angles, so AB and CD do not meet on either side",
        "correct": true,
        "feedback": "Correct. The two angles given are one at each line, both between the lines, both on the side where B and D lie, so they are the interior angles on the same side of PQ. Their sum is \\(118 + 62 = 180\\) degrees, exactly two right angles. The fifth postulate sends lines out to meet when that total falls short of two right angles, and it says nothing about a total that does not fall short, so it leaves this case open; Euclid's Proposition \\(28\\) settles the equal case: the lines are parallel."
      },
      {
        "text": "\\(236\\) degrees: angle BPQ and angle CQP together come to more than two right angles, so AB and CD do not meet where B and D lie but meet on the side of PQ where A and C lie",
        "correct": false,
        "feedback": "Chose \\(236\\) degrees from angle BPQ and angle CQP. Angle BPQ sits where B and D lie and angle CQP sits where A and C lie, so these two are on opposite sides of PQ and are not a same-side pair at all. The pair to add is the one whose angles both lie on the side being asked about, and that pair gives \\(180\\) degrees.",
        "misconceptionId": "G9-SIMULT:d15-C"
      },
      {
        "text": "\\(180\\) degrees, but not as the test: angle BPQ and angle DQP are a corresponding pair, and corresponding angles at parallel lines are equal while these are not, so AB and CD meet where B and D lie",
        "correct": false,
        "feedback": "Chose the corresponding-angle reading, with the sum set aside. Corresponding angles lie on the same side of PQ, one at P and one at Q, with one inside the two lines and one outside them. Angle BPQ and angle DQP are both inside, so they are the same-side interior pair, which is tested by adding to two right angles rather than by being equal.",
        "misconceptionId": "G9-WRONGQ:d15-D"
      }
    ],
    "backward": "Adding a co-interior pair at a transversal, from Stage 9 (S9-Ch5).",
    "forward": "Chapter 12, where this test is used to decide whether two lines in a figure are parallel before any other angle is written down.",
    "misconceptions": [
      {
        "misconceptionId": "G9-SIMULT:d15-A",
        "description": "Chose \\(180\\) degrees: angle BPQ and angle DQP add to exactly two right angles, and a total of two right angles is the condition under which two lines meet, so AB and CD meet where B and D lie",
        "rootCause": "Simultaneous Equations Substitution Error — The sum is right and the pair is right; the condition has been turned around.",
        "remediation": "Less than two right angles sends the lines out to meet on that side, and exactly two right angles is the borderline case in which they do not meet at all, which is what \\(180\\) degrees here says."
      },
      {
        "misconceptionId": "G9-SIMULT:d15-C",
        "description": "Chose \\(236\\) degrees: angle BPQ and angle CQP together come to more than two right angles, so AB and CD do not meet where B and D lie but meet on the side of PQ where A and C lie",
        "rootCause": "Simultaneous Equations Substitution Error — Angle BPQ sits where B and D lie and angle CQP sits where A and C lie, so these two are on opposite sides of PQ and are not a same-side pair at all.",
        "remediation": "The pair to add is the one whose angles both lie on the side being asked about, and that pair gives \\(180\\) degrees."
      },
      {
        "misconceptionId": "G9-WRONGQ:d15-D",
        "description": "Chose \\(180\\) degrees, but not as the test: angle BPQ and angle DQP are a corresponding pair, and corresponding angles at parallel lines are equal while these are not, so AB and CD meet where B and D lie",
        "rootCause": "Wrong Value Reported — With the sum set aside.",
        "remediation": "Corresponding angles lie on the same side of PQ, one at P and one at Q, with one inside the two lines and one outside them. Angle BPQ and angle DQP are both inside, so they are the same-side interior pair, which is tested by adding to two right angles rather than by being equal."
      }
    ]
  },
  {
    "itemId": "d16",
    "order": 16,
    "cluster": "C5",
    "clusterName": "Inductive and deductive reasoning; theorems, conjectures and axioms",
    "question": "A dot pattern is built in rows, and row \\(n\\) is made from \\(n\\) groups of four dots with one dot of the last group left out. The first rows were counted: row \\(1\\) holds \\(3\\) dots, row \\(2\\) holds \\(7\\), row \\(3\\) holds \\(11\\) and row \\(4\\) holds \\(15\\). What rule does this give for row \\(n\\), how many dots would row \\(5\\) hold, and what settles the rule's status?",
    "options": [
      {
        "text": "Row \\(n\\) holds \\(4n − 1\\) dots, row \\(5\\) would hold \\(19\\), and the rule is proved, because rows \\(1\\) to \\(4\\) were counted as \\(3\\), \\(7\\), \\(11\\) and \\(15\\) and all four of those counts agree with it",
        "correct": false,
        "feedback": "Chose the counts \\(3\\), \\(7\\), \\(11\\) and \\(15\\) as what proves the rule. The status is right and the ground given for it is not: those four counts would read exactly the same if row \\(5\\) were built some other way, so they rule nothing out about the rows beyond them. What carries the rule to every row is the sentence saying how a row is made.",
        "misconceptionId": "G9-OTHER:d16-A"
      },
      {
        "text": "Row \\(n\\) holds \\(4n − 1\\) dots, row \\(5\\) would hold \\(18\\) from \\(15 + 3\\), and the rule is proved, because every row is built as its own number of groups of four, less one dot",
        "correct": false,
        "feedback": "Chose row \\(5\\) as \\(18\\) from \\(15 + 3\\). The \\(3\\) added on here is row \\(1\\)'s count and not the gap between rows, which is \\(4\\); the way of building named in the same option gives \\(4 × 5 − 1 = 19\\) dots in row \\(5\\), so the two halves of this answer disagree.",
        "misconceptionId": "G9-OTHER:d16-B"
      },
      {
        "text": "Row \\(n\\) holds \\(3n\\) dots, row \\(5\\) would hold \\(15\\), and the rule is proved, because taking the left-out dot from each of the \\(n\\) groups of four leaves \\(n\\) groups of three dots",
        "correct": false,
        "feedback": "Chose the rule \\(3n\\), got by taking a dot out of every group. Only the last group loses a dot: row \\(2\\) is a group of four and then a group of three, which is \\(7\\) and not \\(6\\), and row \\(4\\) holds \\(15\\) where \\(3n\\) gives \\(12\\). Read a construction to the end before turning it into a rule.",
        "misconceptionId": "G9-INCOMPLETE:d16-C"
      },
      {
        "text": "Row \\(n\\) holds \\(4n − 1\\) dots, row \\(5\\) would hold \\(19\\), and the rule is proved, because \\(n\\) groups of four dots is \\(4n\\) dots and leaving one of them out gives \\(4n − 1\\) for every \\(n\\)",
        "correct": true,
        "feedback": "Correct. Row \\(n\\) is \\(n\\) groups of four dots, which is \\(4 × n\\) dots, with one dot left out, so row \\(n\\) holds \\(4n − 1\\) dots — and the counts \\(3\\), \\(7\\), \\(11\\) and \\(15\\) for rows \\(1\\) to \\(4\\), together with \\(4 × 5 − 1 = 19\\) for row \\(5\\), all follow from that. The rule is not read off the counts: it comes from the way every row is put together, so it is settled for row \\(5\\) and for the rows after it before anyone counts them."
      }
    ],
    "backward": "Finding the rule of a sequence with a constant difference, from Chapter 7 (Ch7).",
    "forward": "Used wherever a general claim has to be justified from the way a thing is built rather than checked case by case.",
    "misconceptions": [
      {
        "misconceptionId": "G9-OTHER:d16-A",
        "description": "Chose Row \\(n\\) holds \\(4n − 1\\) dots, row \\(5\\) would hold \\(19\\), and the rule is proved, because rows \\(1\\) to \\(4\\) were counted as \\(3\\), \\(7\\), \\(11\\) and \\(15\\) and all four of those counts agree with it",
        "rootCause": "Not Yet Grouped (Grade 9) — \\(7\\), \\(11\\) and \\(15\\) as what proves the rule.",
        "remediation": "The status is right and the ground given for it is not: those four counts would read exactly the same if row \\(5\\) were built some other way, so they rule nothing out about the rows beyond them. What carries the rule to every row is the sentence saying how a row is made."
      },
      {
        "misconceptionId": "G9-OTHER:d16-B",
        "description": "Chose Row \\(n\\) holds \\(4n − 1\\) dots, row \\(5\\) would hold \\(18\\) from \\(15 + 3\\), and the rule is proved, because every row is built as its own number of groups of four, less one dot",
        "rootCause": "Not Yet Grouped (Grade 9) — The \\(3\\) added on here is row \\(1\\)'s count and not the gap between rows, which is \\(4\\); the way of building named in the same option gives \\(4 × 5 − 1 = 19\\) dots in row \\(5\\), so the two halves of this answer disagree.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G9-INCOMPLETE:d16-C",
        "description": "Chose Row \\(n\\) holds \\(3n\\) dots, row \\(5\\) would hold \\(15\\), and the rule is proved, because taking the left-out dot from each of the \\(n\\) groups of four leaves \\(n\\) groups of three dots",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Got by taking a dot out of every group.",
        "remediation": "Only the last group loses a dot: row \\(2\\) is a group of four and then a group of three, which is \\(7\\) and not \\(6\\), and row \\(4\\) holds \\(15\\) where \\(3n\\) gives \\(12\\). Read a construction to the end before turning it into a rule."
      }
    ]
  },
  {
    "itemId": "d17",
    "order": 17,
    "cluster": "C3",
    "clusterName": "Statements: always true, sometimes true, false; quantifiers, converse, contrapositive",
    "question": "For whole numbers \\(n\\) with \\(n ≥ 1\\), the statement '\\(2^{n}\\) is greater than \\(n^{2}\\)' is sometimes true. Which pair of values of \\(n\\) settles that, and why does each of the two count — one value in that range where the statement holds, and one value in that range where it fails?",
    "options": [
      {
        "text": "\\(n = 2\\) fails, because \\(4\\) is not greater than \\(4\\); \\(n = 4\\) fails, because \\(16\\) is not greater than \\(16\\)",
        "correct": false,
        "feedback": "Chose \\(n = 2\\) fails, because \\(4\\) is not greater than \\(4\\); \\(n = 4\\) fails, because \\(16\\) is not greater than \\(16\\). At \\(n = 2\\) both \\(2^{n}\\) and \\(n^{2}\\) come to \\(4\\), and at \\(n = 4\\) both come to \\(16\\), so both lines are right and neither case works; a pair of failures would make the statement look false, and a working case is still needed.",
        "misconceptionId": "G9-SIMULT:d17-A"
      },
      {
        "text": "\\(n = 1\\) works, because \\(2\\) is greater than \\(1\\); \\(n = 5\\) works, because \\(32\\) is greater than \\(25\\)",
        "correct": false,
        "feedback": "Chose \\(n = 1\\) works, because \\(2\\) is greater than \\(1\\); \\(n = 5\\) works, because \\(32\\) is greater than \\(25\\). Both lines are worked out correctly and both cases work, so the pair shows only that the statement holds somewhere; 'sometimes true' also needs a value of \\(n\\) where \\(2^{n}\\) is not greater than \\(n^{2}\\).",
        "misconceptionId": "G9-SIMULT:d17-B"
      },
      {
        "text": "\\(n = 5\\) works, because \\(32\\) is greater than \\(25\\); \\(n = 3\\) fails, because \\(8\\) is less than \\(9\\)",
        "correct": true,
        "feedback": "Correct. At \\(n = 5\\), \\(2^{5} = 32\\) and \\(5^{2} = 25\\), and \\(32\\) is greater than \\(25\\), so the statement holds there; at \\(n = 3\\), \\(2^{3} = 8\\) and \\(3^{2} = 9\\), and \\(8\\) is less than \\(9\\), so it fails there — one case of each kind is what 'sometimes true' needs."
      },
      {
        "text": "\\(n = 5\\) works, because \\(32\\) is greater than \\(25\\); \\(n = −2\\) fails, because \\(\\frac{1}{4}\\) is less than \\(4\\)",
        "correct": false,
        "feedback": "Chose \\(n = 5\\) works, because \\(32\\) is greater than \\(25\\); \\(n = −2\\) fails, because \\(\\frac{1}{4}\\) is less than \\(4\\). The values are right — a power of \\(2\\) whose exponent is \\(−2\\) comes to \\(\\frac{1}{4}\\), and \\((−2)^{2} = 4\\) — but \\(n = −2\\) is outside the whole numbers \\(n ≥ 1\\) that the statement speaks about, so it is not available as the failing case.",
        "misconceptionId": "G9-NUMSET:d17-D"
      }
    ],
    "backward": "Working out powers of a whole number, from Chapter 1 (Ch1).",
    "forward": "The counterexample work later in this chapter, where one failing case is what settles a general claim.",
    "misconceptions": [
      {
        "misconceptionId": "G9-SIMULT:d17-A",
        "description": "Chose \\(n = 2\\) fails, because \\(4\\) is not greater than \\(4\\); \\(n = 4\\) fails, because \\(16\\) is not greater than \\(16\\)",
        "rootCause": "Simultaneous Equations Substitution Error — At \\(n = 2\\) both \\(2^{n}\\) and \\(n^{2}\\) come to \\(4\\), and at \\(n = 4\\) both come to \\(16\\), so both lines are right and neither case works; a pair of failures would make the statement look false, and a working case is still needed.",
        "remediation": "Substitute each x into the same original equation and check the pair satisfies both equations."
      },
      {
        "misconceptionId": "G9-SIMULT:d17-B",
        "description": "Chose \\(n = 1\\) works, because \\(2\\) is greater than \\(1\\); \\(n = 5\\) works, because \\(32\\) is greater than \\(25\\)",
        "rootCause": "Simultaneous Equations Substitution Error — Both lines are worked out correctly and both cases work, so the pair shows only that the statement holds somewhere; 'sometimes true' also needs a value of \\(n\\) where \\(2^{n}\\) is not greater than \\(n^{2}\\).",
        "remediation": "Substitute each x into the same original equation and check the pair satisfies both equations."
      },
      {
        "misconceptionId": "G9-NUMSET:d17-D",
        "description": "Chose \\(n = 5\\) works, because \\(32\\) is greater than \\(25\\); \\(n = −2\\) fails, because \\(\\frac{1}{4}\\) is less than \\(4\\)",
        "rootCause": "Number Set Classification Confused — The values are right — a power of \\(2\\) whose exponent is \\(−2\\) comes to \\(\\frac{1}{4}\\), and \\((−2)^{2} = 4\\) — but \\(n = −2\\) is outside the whole numbers \\(n ≥ 1\\) that the statement speaks about, so it is not available as the failing case.",
        "remediation": "A number is rational if it can be written as a fraction of integers; its decimal either stops or repeats."
      }
    ]
  },
  {
    "itemId": "d18",
    "order": 18,
    "cluster": "C6",
    "clusterName": "Checking a short proof",
    "question": "Given: In triangle ABC, angle ABC = angle ACB. A student sets out to prove that AB = AC, and argues: \\((1)\\) angle ABC = angle ACB, which is given. \\((2)\\) angle BAC + angle ABC + angle ACB = \\(180\\)°, because the three angles of triangle ABC add to \\(180\\)°. \\((3)\\) AB = AC, because the angles at B and C are equal by line \\((1)\\), and those two angles face AC and AB. \\((4)\\) angle ABC = angle ACB, because AB and AC are now a pair of equal sides and the angles facing two equal sides are equal, which returns line \\((1)\\) and fits the sum at line \\((2)\\). \\((5)\\) So AB = AC, because lines \\((3)\\) and \\((4)\\) stand together with the sum at line \\((2)\\). Which line helps itself to the statement the proof was set to establish, and in what form?",
    "options": [
      {
        "text": "Line \\(3\\), which puts AB = AC on the page on the strength of the equal angles alone, so the crossing from the angles to the sides that the proof owes is made a premise",
        "correct": true,
        "feedback": "Correct. The proof owes AB = AC and nothing else. Line \\((3)\\) does offer a reason, and the reason is the step the proof was set to make: going from the equal angles at B and C to the equality of the sides those angles face is the whole of what had to be shown, so offering it as a warrant grants the conclusion rather than reaching it. Line \\((4)\\) then turns that equality back into the Given, and line \\((5)\\) collects it as though it had been derived."
      },
      {
        "text": "Line \\(2\\), which totals the three angles of triangle ABC at \\(180\\)°, a total that already counts in the two angles still under argument, so the sum is granted before either is settled",
        "correct": false,
        "feedback": "Chose Line \\(2\\). The three angles of any triangle total \\(180\\)°, a result in hand from earlier years, and line \\((2)\\) adds no claim of its own: counting an angle inside a sum is not the same as taking for granted anything about the side facing it.",
        "misconceptionId": "G9-COUNT:d18-B"
      },
      {
        "text": "Line \\(4\\), which reads the equal angles at B and C off the two equal sides AB and AC, the very pairing of the sides with the angles facing them that the proof is in the middle of settling",
        "correct": false,
        "feedback": "Chose Line \\(4\\). Going from two equal sides to the two angles facing them is a known result, so line \\((4)\\) uses it as it is entitled to — the trouble lies in what it uses it on, since the two equal sides it starts from were never shown and arrived one line earlier.",
        "misconceptionId": "G9-OTHER:d18-C"
      },
      {
        "text": "Line \\(1\\), which puts the angles at B and C equal, so an equality between two of the three angles of the triangle enters the working with no line of the proof behind it",
        "correct": false,
        "feedback": "Chose Line \\(1\\). The two angles at B and C are equal by the Given, and a proof may put its givens on the page, so line \\((1)\\) borrows nothing; what the proof owes is the pair of sides, and line \\((1)\\) says nothing about AB or AC.",
        "misconceptionId": "G9-SIMULT:d18-D"
      }
    ],
    "backward": "The angles facing the two equal sides of an isosceles triangle, from earlier years.",
    "forward": "Proofs about parallelograms, where a property has to be derived and not assumed halfway through.",
    "misconceptions": [
      {
        "misconceptionId": "G9-COUNT:d18-B",
        "description": "Chose Line \\(2\\), which totals the three angles of triangle ABC at \\(180\\)°, a total that already counts in the two angles still under argument, so the sum is granted before either is settled",
        "rootCause": "Counting Off-By-One — The three angles of any triangle total \\(180\\)°, a result in hand from earlier years, and line \\((2)\\) adds no claim of its own: counting an angle inside a sum is not the same as taking for granted anything about the side facing it.",
        "remediation": "Count with a small case first and decide whether the end points are included."
      },
      {
        "misconceptionId": "G9-OTHER:d18-C",
        "description": "Chose Line \\(4\\), which reads the equal angles at B and C off the two equal sides AB and AC, the very pairing of the sides with the angles facing them that the proof is in the middle of settling",
        "rootCause": "Not Yet Grouped (Grade 9) — Going from two equal sides to the two angles facing them is a known result, so line \\((4)\\) uses it as it is entitled to — the trouble lies in what it uses it on, since the two equal sides it starts from were never shown and arrived one line earlier.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G9-SIMULT:d18-D",
        "description": "Chose Line \\(1\\), which puts the angles at B and C equal, so an equality between two of the three angles of the triangle enters the working with no line of the proof behind it",
        "rootCause": "Simultaneous Equations Substitution Error — The two angles at B and C are equal by the Given, and a proof may put its givens on the page, so line \\((1)\\) borrows nothing; what the proof owes is the pair of sides, and line \\((1)\\) says nothing about AB or AC.",
        "remediation": "Substitute each x into the same original equation and check the pair satisfies both equations."
      }
    ]
  },
  {
    "itemId": "d19",
    "order": 19,
    "cluster": "C1",
    "clusterName": "Euclid's framework: definitions, postulates, common notions, and what each one justifies",
    "question": "A class proposes three definitions of a straight line. \\((1)\\) A straight line is a line that is not crooked. \\((2)\\) A straight line is a line that lies evenly between its two end points, with no part of it straying to one side. \\((3)\\) A straight line is a line such that, if you mark any two points on it, the piece between those two points keeps the same direction from one end of that piece to the other. Which one fails as a definition, and why?",
    "options": [
      {
        "text": "\\((1)\\) stands as a definition, because \"crooked\" and \"straight\" divide the lines of a plane into two kinds, with no line left in doubt",
        "correct": false,
        "feedback": "Chose that \\((1)\\) stands, on the ground that \"crooked\" and \"straight\" split the lines of a plane into two kinds with none left in doubt. The split is real; a definition is tested by substitution, and putting \"not crooked\" where \"straight\" stood leaves \"crooked\" wanting an explanation, for which only \"not straight\" is available.",
        "misconceptionId": "G9-INCOMPLETE:d19-A"
      },
      {
        "text": "\\((1)\\) fails, because the only way to say what \"crooked\" means is \"not straight\", so the definition leans on the very word it is meant to explain",
        "correct": true,
        "feedback": "Correct. Test each proposal by asking whether its explaining words can be understood without the word being defined. \"Crooked\" has no explanation available but \"not straight\", so \\((1)\\) travels in a circle, while \\((2)\\) and \\((3)\\) each describe the line by something else — lying evenly, keeping direction. Length of wording and leaning on \"point\" are not faults."
      },
      {
        "text": "\\((2)\\) fails, because it leans on \"end points\", and the Elements explains a point only as that which has no part",
        "correct": false,
        "feedback": "Chose \\((2)\\) as the failure, treating \"that which has no part\" as too thin to work from. It is thin, and that is permitted: every system of geometry begins with words it leaves unexplained, and the Elements names \"point\" for that office. Leaning on such a word is allowed; leaning on the word being defined is not.",
        "misconceptionId": "G9-RATIO:d19-C"
      },
      {
        "text": "\\((3)\\) fails, because it spends a clause on marking two points and another on keeping direction, where \\((1)\\) says it in ten words",
        "correct": false,
        "feedback": "Chose \\((3)\\) as the failure, setting its two clauses against the ten words of \\((1)\\). Wordiness was read as a defect. A definition is judged by whether it picks out exactly the straight lines and explains them by something else, and \\((3)\\) does both; being longer than it needs to be costs the reader patience and nothing more.",
        "misconceptionId": "G9-OTHER:d19-D"
      }
    ],
    "backward": "Describing a straight line and the points marked on it, from Stage 9 (S9-Ch5).",
    "forward": "Chapter 12, where a result about lines is argued from stated properties rather than from a picture.",
    "misconceptions": [
      {
        "misconceptionId": "G9-INCOMPLETE:d19-A",
        "description": "Chose \\((1)\\) stands as a definition, because \"crooked\" and \"straight\" divide the lines of a plane into two kinds, with no line left in doubt",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — On the ground that \"crooked\" and \"straight\" split the lines of a plane into two kinds with none left in doubt.",
        "remediation": "The split is real; a definition is tested by substitution, and putting \"not crooked\" where \"straight\" stood leaves \"crooked\" wanting an explanation, for which only \"not straight\" is available."
      },
      {
        "misconceptionId": "G9-RATIO:d19-C",
        "description": "Chose \\((2)\\) fails, because it leans on \"end points\", and the Elements explains a point only as that which has no part",
        "rootCause": "Ratio Parts or Order Mixed Up — Treating \"that which has no part\" as too thin to work from.",
        "remediation": "It is thin, and that is permitted: every system of geometry begins with words it leaves unexplained, and the Elements names \"point\" for that office. Leaning on such a word is allowed; leaning on the word being defined is not."
      },
      {
        "misconceptionId": "G9-OTHER:d19-D",
        "description": "Chose \\((3)\\) fails, because it spends a clause on marking two points and another on keeping direction, where \\((1)\\) says it in ten words",
        "rootCause": "Not Yet Grouped (Grade 9) — Setting its two clauses against the ten words of \\((1)\\).",
        "remediation": "Wordiness was read as a defect. A definition is judged by whether it picks out exactly the straight lines and explains them by something else, and \\((3)\\) does both; being longer than it needs to be costs the reader patience and nothing more."
      }
    ]
  },
  {
    "itemId": "d20",
    "order": 20,
    "cluster": "C4",
    "clusterName": "Verifying statements and finding counterexamples",
    "question": "\"If a and b are natural numbers, then \\(a − b\\) is less than a.\" That is true for all natural numbers. Arjun now allows a and b to be any non-zero integers. Which pair breaks the claim?",
    "options": [
      {
        "text": "\\(a = 2\\) and \\(b = 7\\), which gives \\(−5\\), and \\(−5\\) is less than \\(2\\)",
        "correct": false,
        "feedback": "Chose \\(a = 2\\) and \\(b = 7\\), which gives \\(−5\\), and \\(−5\\) is less than \\(2\\). Both numbers here are natural numbers, which is the domain where the claim was already said to hold, so no pair of that kind can break it; the new freedom is that b may now be negative, and that is where to look.",
        "misconceptionId": "G9-NUMSET:d20-A"
      },
      {
        "text": "\\(a = 4\\) and \\(b = −\\frac{1}{2}\\), which gives \\(4\\frac{1}{2}\\), and \\(4\\frac{1}{2}\\) is not less than \\(4\\)",
        "correct": false,
        "feedback": "Chose \\(a = 4\\) and \\(b = −\\frac{1}{2}\\), which gives \\(4\\frac{1}{2}\\), and \\(4\\frac{1}{2}\\) is not less than \\(4\\). The working is sound, but \\(−\\frac{1}{2}\\) is not an integer, and the claim as restated speaks only of integers. Choose a whole negative value of b and the same effect appears.",
        "misconceptionId": "G9-INCOMPLETE:d20-B"
      },
      {
        "text": "\\(a = 6\\) and \\(b = 0\\), which gives \\(6\\), and \\(6\\) is not less than \\(6\\)",
        "correct": false,
        "feedback": "Chose \\(a = 6\\) and \\(b = 0\\), which gives \\(6\\), and \\(6\\) is not less than \\(6\\). The arithmetic is right and \\(0\\) would indeed spoil the claim — but the stem allows non-zero integers only, so \\(0\\) is not available. A counterexample has to come from the domain the claim is being made about.",
        "misconceptionId": "G9-INCOMPLETE:d20-C"
      },
      {
        "text": "\\(a = 5\\) and \\(b = −3\\), which gives \\(8\\), and \\(8\\) is not less than \\(5\\)",
        "correct": true,
        "feedback": "Correct. Over the natural numbers b is at least \\(1\\), so taking b away always leaves less than a. Once b may be negative, subtracting it adds: \\(5 − (−3) = 5 + 3 = 8\\), and \\(8\\) is greater than \\(5\\), so the claim fails."
      }
    ],
    "backward": "Subtracting a negative number and the difference between the natural numbers and the integers, from Chapter 3 (Ch3).",
    "forward": "The later work where a statement proved over one set of numbers has to be re-examined before it is used over a larger one.",
    "misconceptions": [
      {
        "misconceptionId": "G9-NUMSET:d20-A",
        "description": "Chose \\(a = 2\\) and \\(b = 7\\), which gives \\(−5\\), and \\(−5\\) is less than \\(2\\)",
        "rootCause": "Number Set Classification Confused — Both numbers here are natural numbers, which is the domain where the claim was already said to hold, so no pair of that kind can break it; the new freedom is that b may now be negative, and that is where to look.",
        "remediation": "A number is rational if it can be written as a fraction of integers; its decimal either stops or repeats."
      },
      {
        "misconceptionId": "G9-INCOMPLETE:d20-B",
        "description": "Chose \\(a = 4\\) and \\(b = −\\frac{1}{2}\\), which gives \\(4\\frac{1}{2}\\), and \\(4\\frac{1}{2}\\) is not less than \\(4\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — The working is sound, but \\(−\\frac{1}{2}\\) is not an integer, and the claim as restated speaks only of integers.",
        "remediation": "Choose a whole negative value of b and the same effect appears."
      },
      {
        "misconceptionId": "G9-INCOMPLETE:d20-C",
        "description": "Chose \\(a = 6\\) and \\(b = 0\\), which gives \\(6\\), and \\(6\\) is not less than \\(6\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — The arithmetic is right and \\(0\\) would indeed spoil the claim — but the stem allows non-zero integers only, so \\(0\\) is not available.",
        "remediation": "A counterexample has to come from the domain the claim is being made about."
      }
    ]
  },
  {
    "itemId": "d21",
    "order": 21,
    "cluster": "C2",
    "clusterName": "The fifth postulate and its equivalent forms; what depends on it",
    "question": "A straight line AB is drawn, and P is a point that does not lie on AB. How many lines through P are parallel to AB, and what does that answer rest on?",
    "options": [
      {
        "text": "No line through P is parallel to AB: any two straight lines in a plane, produced far enough, must meet somewhere, and the fifth postulate is what guarantees that the meeting point exists however distant it is",
        "correct": false,
        "feedback": "Chose that no parallel exists, on the ground that the fifth guarantees a meeting point. Straight lines that meet are not the only straight lines there are: Euclid's Proposition \\(31\\) draws, through any point off a line, a line that never meets it, and he does so before the fifth postulate is used. The claim in the reason would make the word parallel empty, and Euclid defines it as lines in a plane that never meet however far produced.",
        "misconceptionId": "G9-INCOMPLETE:d21-A"
      },
      {
        "text": "Exactly one: that there is at least one such line Euclid proves without the fifth postulate, and that there is no second one is what the fifth postulate, in Playfair's equivalent form, supplies",
        "correct": true,
        "feedback": "Correct. The two halves of the answer come from different places. Existence is proved without the fifth postulate, so at least one parallel through P is certain. Uniqueness does not follow from the earlier postulates, and Playfair's form, which is equivalent to the fifth, is what rules out a second. So the answer is one, and it rests on the fifth postulate for the second half."
      },
      {
        "text": "Exactly one: both halves are propositions of Book I, since Euclid proves from his definitions and his first four postulates alone that such a line exists and that no second one can be drawn",
        "correct": false,
        "feedback": "Chose exactly one, with both halves proved from the first four postulates. The count is right and the source is not. Existence is a proposition, but uniqueness is not provable from the definitions and the first four postulates; it is exactly what the fifth postulate adds, which is why dropping the fifth leaves a geometry in which many lines through P miss AB.",
        "misconceptionId": "G9-WRONGOP:d21-C"
      },
      {
        "text": "It is false that exactly one line through P is parallel to AB: the single parallel can be turned through a small angle at P, and the turned line runs clear of AB however far both are produced",
        "correct": false,
        "feedback": "Chose that the count of one is false, on the strength of a small turn at P. The turning picture is the step to examine. Turn the line through P by any amount, however small, and the interior angles it makes with AB on one side total less than two right angles, so by the fifth postulate it meets AB far out along that side. The meeting point is distant, which is why the picture is tempting, but it exists.",
        "misconceptionId": "G9-TURNING:d21-D"
      }
    ],
    "backward": "The definition of parallel lines and the parallels at a transversal, from Stage 9 (S9-Ch5).",
    "forward": "Chapter 14, where a parallelogram's opposite sides being parallel is used to fix its angles.",
    "misconceptions": [
      {
        "misconceptionId": "G9-INCOMPLETE:d21-A",
        "description": "Chose No line through P is parallel to AB: any two straight lines in a plane, produced far enough, must meet somewhere, and the fifth postulate is what guarantees that the meeting point exists however distant it is",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — On the ground that the fifth guarantees a meeting point.",
        "remediation": "Straight lines that meet are not the only straight lines there are: Euclid's Proposition \\(31\\) draws, through any point off a line, a line that never meets it, and he does so before the fifth postulate is used. The claim in the reason would make the word parallel empty, and Euclid defines it as lines in a plane that never meet however far produced."
      },
      {
        "misconceptionId": "G9-WRONGOP:d21-C",
        "description": "Chose Exactly one: both halves are propositions of Book I, since Euclid proves from his definitions and his first four postulates alone that such a line exists and that no second one can be drawn",
        "rootCause": "Wrong Operation Substituted — With both halves proved from the first four postulates.",
        "remediation": "The count is right and the source is not. Existence is a proposition, but uniqueness is not provable from the definitions and the first four postulates; it is exactly what the fifth postulate adds, which is why dropping the fifth leaves a geometry in which many lines through P miss AB."
      },
      {
        "misconceptionId": "G9-TURNING:d21-D",
        "description": "Chose It is false that exactly one line through P is parallel to AB: the single parallel can be turned through a small angle at P, and the turned line runs clear of AB however far both are produced",
        "rootCause": "Turning Point Misidentified on a Graph — On the strength of a small turn at P.",
        "remediation": "The turning picture is the step to examine. Turn the line through P by any amount, however small, and the interior angles it makes with AB on one side total less than two right angles, so by the fifth postulate it meets AB far out along that side. The meeting point is distant, which is why the picture is tempting, but it exists."
      }
    ]
  },
  {
    "itemId": "d22",
    "order": 22,
    "cluster": "C5",
    "clusterName": "Inductive and deductive reasoning; theorems, conjectures and axioms",
    "question": "Keerthi writes down the units digit of each of the first five square numbers: \\(1\\), \\(4\\), \\(9\\), \\(16\\) and \\(25\\) end in \\(1\\), \\(4\\), \\(9\\), \\(6\\) and \\(5\\). She says that no two square numbers end in the same digit. Does her claim hold for every square number, where does it first fail if it does not, and how far do her five cases carry the claim?",
    "options": [
      {
        "text": "It first fails at \\(7^{2} = 49\\), which ends in \\(9\\), the digit \\(3^{2} = 9\\) already ends in; her five cases supported the claim and did not prove it",
        "correct": false,
        "feedback": "Chose \\(7^{2} = 49\\) as the first failure. The repeat is real, since \\(49\\) and \\(9\\) both end in \\(9\\), and \\(36\\) and \\(16\\) both end in \\(6\\) one square earlier, so \\(49\\) is not where the claim first breaks. A first failure has to be checked against every smaller case.",
        "misconceptionId": "G9-COMPARE:d22-A"
      },
      {
        "text": "It first fails at \\(6^{2} = 36\\), which ends in \\(6\\) as \\(4^{2} = 16\\) does, and this shows that looking for a pattern in the digits \\(1\\), \\(4\\), \\(9\\), \\(6\\) and \\(5\\) leads nowhere",
        "correct": false,
        "feedback": "Chose \\(36\\) as the failure and concluded that a pattern in \\(1\\), \\(4\\), \\(9\\), \\(6\\) and \\(5\\) leads nowhere. The failure point is right and the moral is not: those five digits are what sent anyone to look at \\(36\\) at all. A pattern that breaks has still shown you where to look.",
        "misconceptionId": "G9-OTHER:d22-B"
      },
      {
        "text": "It holds for every square number, because a square can only end in \\(0\\), \\(1\\), \\(4\\), \\(5\\), \\(6\\) or \\(9\\), and her five cases used five of those six digits",
        "correct": false,
        "feedback": "Chose the claim as holding throughout, with five of the six endings used. The six available endings are quoted correctly, and they are the reason the claim fails: there are endlessly many squares and only six endings to go round, so some ending has to be used twice. A short list of available digits is the opposite of a proof that no digit repeats.",
        "misconceptionId": "G9-ROUND:d22-C"
      },
      {
        "text": "It first fails at \\(6^{2} = 36\\), which ends in \\(6\\), the digit \\(4^{2} = 16\\) already ends in; her five cases supported the claim and did not prove it",
        "correct": true,
        "feedback": "Correct. Carry the squares past the five Keerthi listed: \\(36\\) ends in \\(6\\), and \\(16\\) ends in \\(6\\) as well, so two squares do end in the same digit and her claim is false. The sixth square is the first place it breaks, since \\(1\\), \\(4\\), \\(9\\), \\(6\\) and \\(5\\) are all different. Her five cases were a good reason to look further and no reason to stop."
      }
    ],
    "backward": "Square numbers and the digit a square ends in, from Chapter 1 (Ch1).",
    "forward": "Needed wherever a claim about every whole number has to be settled rather than sampled.",
    "misconceptions": [
      {
        "misconceptionId": "G9-COMPARE:d22-A",
        "description": "Chose It first fails at \\(7^{2} = 49\\), which ends in \\(9\\), the digit \\(3^{2} = 9\\) already ends in; her five cases supported the claim and did not prove it",
        "rootCause": "Values Not Actually Compared — The repeat is real, since \\(49\\) and \\(9\\) both end in \\(9\\), and \\(36\\) and \\(16\\) both end in \\(6\\) one square earlier, so \\(49\\) is not where the claim first breaks.",
        "remediation": "A first failure has to be checked against every smaller case."
      },
      {
        "misconceptionId": "G9-OTHER:d22-B",
        "description": "Chose It first fails at \\(6^{2} = 36\\), which ends in \\(6\\) as \\(4^{2} = 16\\) does, and this shows that looking for a pattern in the digits \\(1\\), \\(4\\), \\(9\\), \\(6\\) and \\(5\\) leads nowhere",
        "rootCause": "Not Yet Grouped (Grade 9) — \\(4\\), \\(9\\), \\(6\\) and \\(5\\) leads nowhere.",
        "remediation": "The failure point is right and the moral is not: those five digits are what sent anyone to look at \\(36\\) at all. A pattern that breaks has still shown you where to look."
      },
      {
        "misconceptionId": "G9-ROUND:d22-C",
        "description": "Chose It holds for every square number, because a square can only end in \\(0\\), \\(1\\), \\(4\\), \\(5\\), \\(6\\) or \\(9\\), and her five cases used five of those six digits",
        "rootCause": "Rounding or Significant Figures Error — With five of the six endings used.",
        "remediation": "The six available endings are quoted correctly, and they are the reason the claim fails: there are endlessly many squares and only six endings to go round, so some ending has to be used twice. A short list of available digits is the opposite of a proof that no digit repeats."
      }
    ]
  },
  {
    "itemId": "d23",
    "order": 23,
    "cluster": "C3",
    "clusterName": "Statements: always true, sometimes true, false; quantifiers, converse, contrapositive",
    "question": "Rohit says that a whole number which is a multiple of \\(4\\) is always a multiple of \\(8\\). Which statement denies what Rohit says?",
    "options": [
      {
        "text": "Some multiple of \\(4\\) is not a multiple of \\(8\\) — \\(12\\) is \\(4 × 3\\) and \\(12\\) is not a multiple of \\(8\\)",
        "correct": true,
        "feedback": "Correct. Rohit claims that every multiple of \\(4\\) is a multiple of \\(8\\), so denying him needs one multiple of \\(4\\) that is not a multiple of \\(8\\); \\(12 = 4 × 3\\) is a multiple of \\(4\\), and \\(12 = 8 + 4\\), so dividing \\(12\\) by \\(8\\) leaves \\(4\\) over — one such number is enough to deny a claim about every one of them."
      },
      {
        "text": "Some multiple of \\(4\\) is a multiple of \\(8\\) — \\(24\\) is \\(4 × 6\\) and \\(24 = 8 × 3\\)",
        "correct": false,
        "feedback": "Chose Some multiple of \\(4\\) is a multiple of \\(8\\) — \\(24\\) is \\(4 × 6\\) and \\(24 = 8 × 3\\). The arithmetic is right, and the quantifier has been changed from 'every' to 'some' with the ending left exactly as it stood; so nothing has been denied, and Rohit can agree with this sentence word for word.",
        "misconceptionId": "G9-ARITH:d23-B"
      },
      {
        "text": "No multiple of \\(4\\) is a multiple of \\(8\\) — \\(20\\) is \\(4 × 5\\) and \\(20\\) is not a multiple of \\(8\\), and nor is \\(28\\)",
        "correct": false,
        "feedback": "Chose No multiple of \\(4\\) is a multiple of \\(8\\) — \\(20\\) is \\(4 × 5\\) and \\(20\\) is not a multiple of \\(8\\), and nor is \\(28\\). \\(20\\) and \\(28\\) are both multiples of \\(4\\) and neither is a multiple of \\(8\\), so that much is right; but Rohit's 'always' has been kept and only the ending negated, which claims that no multiple of \\(4\\) ever reaches \\(8\\), and \\(24 = 8 × 3\\) contradicts it.",
        "misconceptionId": "G9-INCOMPLETE:d23-C"
      },
      {
        "text": "It is not the case that some multiple of \\(4\\) fails to be a multiple of \\(8\\) — \\(8\\), \\(16\\) and \\(32\\) are each a multiple of \\(8\\)",
        "correct": false,
        "feedback": "Chose It is not the case that some multiple of \\(4\\) fails to be a multiple of \\(8\\) — \\(8\\), \\(16\\) and \\(32\\) are each a multiple of \\(8\\). Those three are multiples of \\(8\\), so the examples check out, but the sentence carries two negatives: 'not the case that some fails' says that every multiple of \\(4\\) succeeds, which is Rohit's own claim rather than a denial of it.",
        "misconceptionId": "G9-WRONGQ:d23-D"
      }
    ],
    "backward": "Multiples and factors, from Chapter 1 (Ch1).",
    "forward": "The later proof work where the denial of a claim has to be stated precisely before it can be tested.",
    "misconceptions": [
      {
        "misconceptionId": "G9-ARITH:d23-B",
        "description": "Chose Some multiple of \\(4\\) is a multiple of \\(8\\) — \\(24\\) is \\(4 × 6\\) and \\(24 = 8 × 3\\)",
        "rootCause": "Computation Error — The arithmetic is right, and the quantifier has been changed from 'every' to 'some' with the ending left exactly as it stood; so nothing has been denied, and Rohit can agree with this sentence word for word.",
        "remediation": "Check the arithmetic with the inverse operation or a quick estimate."
      },
      {
        "misconceptionId": "G9-INCOMPLETE:d23-C",
        "description": "Chose No multiple of \\(4\\) is a multiple of \\(8\\) — \\(20\\) is \\(4 × 5\\) and \\(20\\) is not a multiple of \\(8\\), and nor is \\(28\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — \\(20\\) and \\(28\\) are both multiples of \\(4\\) and neither is a multiple of \\(8\\), so that much is right; but Rohit's 'always' has been kept and only the ending negated, which claims that no multiple of \\(4\\) ever reaches \\(8\\), and \\(24 = 8 × 3\\) contradicts it.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G9-WRONGQ:d23-D",
        "description": "Chose It is not the case that some multiple of \\(4\\) fails to be a multiple of \\(8\\) — \\(8\\), \\(16\\) and \\(32\\) are each a multiple of \\(8\\)",
        "rootCause": "Wrong Value Reported — Those three are multiples of \\(8\\), so the examples check out, but the sentence carries two negatives: 'not the case that some fails' says that every multiple of \\(4\\) succeeds, which is Rohit's own claim rather than a denial of it.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      }
    ]
  },
  {
    "itemId": "d24",
    "order": 24,
    "cluster": "C6",
    "clusterName": "Checking a short proof",
    "question": "Given: PQ and RS are straight lines that cross at O. A student writes a two-column proof that angle POR = angle QOS, and one statement is missing: \\((1)\\) Statement: angle POR + angle ROQ = \\(180\\)°. Reason: P, O and Q lie on the straight line PQ. \\((2)\\) Statement: ________. Reason: R, O and S lie on the straight line RS. \\((3)\\) Statement: angle POR + angle ROQ = angle ROQ + angle QOS. Reason: each sum is \\(180\\)°, and things equal to the same thing are equal to one another. \\((4)\\) Statement: angle POR = angle QOS. Reason: angle ROQ is taken from each side of line \\((3)\\). Which statement belongs in the empty cell at line \\((2)\\)?",
    "options": [
      {
        "text": "Angle POR = angle ROQ = \\(90\\)°",
        "correct": false,
        "feedback": "Chose angle POR = angle ROQ = \\(90\\)°. Nothing up to line \\((2)\\) makes those two angles equal, let alone fixes either at \\(90\\)°; that would need the two lines to cross at right angles, which is nowhere given, and the reason beside line \\((2)\\) is about three points lying on RS.",
        "misconceptionId": "G9-OTHER:d24-A"
      },
      {
        "text": "Angle POQ = angle POR + angle ROQ",
        "correct": false,
        "feedback": "Chose angle POQ = angle POR + angle ROQ. Splitting the straight angle at O into the two angles along PQ is the given that line \\((1)\\) has already drawn on; line \\((2)\\) is supported by a reason about the other line, so what belongs there must be about the angles along RS.",
        "misconceptionId": "G9-OTHER:d24-B"
      },
      {
        "text": "Angle ROQ + angle QOS = \\(180\\)°",
        "correct": true,
        "feedback": "Correct. The reason beside line \\((2)\\) names R, O and S on one straight line, so the statement it supports is the sum of the two angles at O along that line, angle ROQ + angle QOS = \\(180\\)°. Line \\((3)\\) then has two sums each worth \\(180\\)° to compare, which is what it does."
      },
      {
        "text": "Angle POR = angle QOS",
        "correct": false,
        "feedback": "Chose angle POR = angle QOS. That is the statement the whole proof is working towards, and line \\((4)\\) is where it is reached; placing it at line \\((2)\\) would have the proof assume its conclusion two lines early.",
        "misconceptionId": "G9-OTHER:d24-D"
      }
    ],
    "backward": "Angles on a straight line adding to \\(180\\)°, from Stage 9 (S9-Ch5).",
    "forward": "Circle proofs, where each statement in the two columns has to be the one its reason supports.",
    "misconceptions": [
      {
        "misconceptionId": "G9-OTHER:d24-A",
        "description": "Chose Angle POR = angle ROQ = \\(90\\)°",
        "rootCause": "Not Yet Grouped (Grade 9) — Nothing up to line \\((2)\\) makes those two angles equal, let alone fixes either at \\(90\\)°; that would need the two lines to cross at right angles, which is nowhere given, and the reason beside line \\((2)\\) is about three points lying on RS.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G9-OTHER:d24-B",
        "description": "Chose Angle POQ = angle POR + angle ROQ",
        "rootCause": "Not Yet Grouped (Grade 9) — Splitting the straight angle at O into the two angles along PQ is the given that line \\((1)\\) has already drawn on; line \\((2)\\) is supported by a reason about the other line, so what belongs there must be about the angles along RS.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G9-OTHER:d24-D",
        "description": "Chose Angle POR = angle QOS",
        "rootCause": "Not Yet Grouped (Grade 9) — That is the statement the whole proof is working towards, and line \\((4)\\) is where it is reached; placing it at line \\((2)\\) would have the proof assume its conclusion two lines early.",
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
    "clusterName": "Euclid's framework: definitions, postulates, common notions, and what each one justifies",
    "question": "A student writes: \"\\(0.25 = \\frac{1}{4}\\), and \\(\\frac{1}{4} = \\frac{2}{8}\\), so \\(0.25 = \\frac{2}{8}\\).\" Which common notion justifies the last line?",
    "options": [
      {
        "text": "\"Things which are equal to the same thing are equal to one another\", since \\(0.25\\) and \\(\\frac{2}{8}\\) are each equal to \\(\\frac{1}{4}\\)",
        "correct": true,
        "feedback": "Correct. \\(0.25\\) is equal to \\(\\frac{1}{4}\\), and \\(\\frac{2}{8}\\) is equal to \\(\\frac{1}{4}\\), so the two of them are each equal to the same number; the first common notion then makes them equal to one another, which is the line as written."
      },
      {
        "text": "The definition of a fraction, which says what \\(\\frac{2}{8}\\) stands for, is what carries the line",
        "correct": false,
        "feedback": "Chose the definition of a fraction. A definition was offered where a justification was wanted: what \\(\\frac{2}{8}\\) stands for is settled before the argument begins, and it is the move from two equalities to a third that needs its reason named.",
        "misconceptionId": "G9-OTHER:r1-B"
      },
      {
        "text": "\"If equals are added to equals, the wholes are equal\", since the two equalities are put together to produce the third",
        "correct": false,
        "feedback": "Chose \"If equals are added to equals, the wholes are equal\". The word \"together\", in putting two equalities together, was taken for the addition of magnitudes. Nothing is added here — no two quantities are joined into a whole — so the notion about adding has nothing to act upon.",
        "misconceptionId": "G9-OTHER:r1-C"
      },
      {
        "text": "No common notion is used: \"\\(0.25 = \\frac{1}{4}\\)\" and \"\\(\\frac{1}{4} = \\frac{2}{8}\\)\" are one statement written twice, so the last line adds nothing",
        "correct": false,
        "feedback": "Chose that no common notion is used. The two equalities were read as a single statement because \\(\\frac{1}{4}\\) appears in both. They are different statements — one about \\(0.25\\) and \\(\\frac{1}{4}\\), the other about \\(\\frac{1}{4}\\) and \\(\\frac{2}{8}\\) — and passing from them to a third statement is a move that has to be licensed.",
        "misconceptionId": "G9-OTHER:r1-D"
      }
    ],
    "backward": "Writing one number as a decimal and as a fraction in the form \\(\\frac{p}{q}\\), from Chapter 1 (Ch1).",
    "forward": "Chapter 14, where two sides of a figure are shown equal because each is equal to a third.",
    "misconceptions": [
      {
        "misconceptionId": "G9-OTHER:r1-B",
        "description": "Chose The definition of a fraction, which says what \\(\\frac{2}{8}\\) stands for, is what carries the line",
        "rootCause": "Not Yet Grouped (Grade 9) — A definition was offered where a justification was wanted: what \\(\\frac{2}{8}\\) stands for is settled before the argument begins, and it is the move from two equalities to a third that needs its reason named.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G9-OTHER:r1-C",
        "description": "Chose \"If equals are added to equals, the wholes are equal\", since the two equalities are put together to produce the third",
        "rootCause": "Not Yet Grouped (Grade 9) — The wholes are equal\".",
        "remediation": "The word \"together\", in putting two equalities together, was taken for the addition of magnitudes. Nothing is added here — no two quantities are joined into a whole — so the notion about adding has nothing to act upon."
      },
      {
        "misconceptionId": "G9-OTHER:r1-D",
        "description": "Chose No common notion is used: \"\\(0.25 = \\frac{1}{4}\\)\" and \"\\(\\frac{1}{4} = \\frac{2}{8}\\)\" are one statement written twice, so the last line adds nothing",
        "rootCause": "Not Yet Grouped (Grade 9) — The two equalities were read as a single statement because \\(\\frac{1}{4}\\) appears in both.",
        "remediation": "They are different statements — one about \\(0.25\\) and \\(\\frac{1}{4}\\), the other about \\(\\frac{1}{4}\\) and \\(\\frac{2}{8}\\) — and passing from them to a third statement is a move that has to be licensed."
      }
    ]
  },
  {
    "itemId": "r2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Verifying statements and finding counterexamples",
    "question": "A statement Imran's class has already proved: adding two odd numbers always gives an even answer. Below, four pairs of numbers appear, each with a decision about it and the reason for that decision. Only one of the four decisions is right, reason included — which?",
    "options": [
      {
        "text": "\\(3\\) and \\(5\\) do break the claim, because both numbers are odd, and adding an odd number to an odd number keeps the total odd",
        "correct": false,
        "feedback": "Chose \\(3\\) and \\(5\\) do break the claim, because both numbers are odd, and adding an odd number to an odd number keeps the total odd. The rule quoted is the wrong way round, and the pair itself shows it: \\(3 + 5 = 8\\), which is even. Two odd numbers each leave \\(1\\) over when halved, and those two leftovers make a further \\(2\\), so the total is always even.",
        "misconceptionId": "G9-ROUND:r2-A"
      },
      {
        "text": "\\(3\\) and \\(6\\) do break the claim, because \\(3 + 6 = 9\\), and \\(9 = 2 × 4 + 1\\), an odd total",
        "correct": false,
        "feedback": "Chose \\(3\\) and \\(6\\) do break the claim, because \\(3 + 6 = 9\\), and \\(9 = 2 × 4 + 1\\), an odd total. Both of those steps hold: the sum is \\(9\\), and halving \\(9\\) does leave \\(1\\) over. Together they defeat a different claim, that the sum of any two whole numbers is even. Imran's statement starts from two odd numbers, and \\(6\\) is even, so this pair falls outside what he proved.",
        "misconceptionId": "G9-NUMSET:r2-B"
      },
      {
        "text": "\\(7\\) and \\(9\\) do not break the claim, because \\(7 + 9 = 16\\), and \\(16 = 2 × 8\\), so the sum is even",
        "correct": true,
        "feedback": "Correct. Both \\(7\\) and \\(9\\) are odd, so the claim does apply to this pair; \\(7 + 9 = 16\\), and \\(16 = 2 × 8\\), so the sum is even and the pair agrees with the claim instead of breaking it. What decides the case is the evenness of that sum, and not any rule about how much a single pair is able to settle. Judging a candidate correctly can mean finding that it does not break the claim — which is what every candidate will do here, since the claim is true."
      },
      {
        "text": "\\(11\\) and \\(13\\) do not break the claim, because no single pair of numbers can break a claim made about every pair of odd numbers",
        "correct": false,
        "feedback": "Chose \\(11\\) and \\(13\\) do not break the claim, because no single pair of numbers can break a claim made about every pair of odd numbers. The decision is the right one and the ground given for it is upside down: one pair that disagreed would end the claim on the spot, while no quantity of agreeing pairs would establish it. The test itself runs the other way here, since \\(11 + 13 = 24\\), and \\(24\\) is even, so this pair stands with what Imran's class proved.",
        "misconceptionId": "G9-SIMULT:r2-D"
      }
    ],
    "backward": "Odd and even numbers and the parity of a sum, from Chapter 1 (Ch1).",
    "forward": "The proofs ahead, where the general reason a claim holds has to be given rather than shown on cases.",
    "misconceptions": [
      {
        "misconceptionId": "G9-ROUND:r2-A",
        "description": "Chose \\(3\\) and \\(5\\) do break the claim, because both numbers are odd, and adding an odd number to an odd number keeps the total odd",
        "rootCause": "Rounding or Significant Figures Error — The rule quoted is the wrong way round, and the pair itself shows it: \\(3 + 5 = 8\\), which is even.",
        "remediation": "Two odd numbers each leave \\(1\\) over when halved, and those two leftovers make a further \\(2\\), so the total is always even."
      },
      {
        "misconceptionId": "G9-NUMSET:r2-B",
        "description": "Chose \\(3\\) and \\(6\\) do break the claim, because \\(3 + 6 = 9\\), and \\(9 = 2 × 4 + 1\\), an odd total",
        "rootCause": "Number Set Classification Confused — Both of those steps hold: the sum is \\(9\\), and halving \\(9\\) does leave \\(1\\) over.",
        "remediation": "Together they defeat a different claim, that the sum of any two whole numbers is even. Imran's statement starts from two odd numbers, and \\(6\\) is even, so this pair falls outside what he proved."
      },
      {
        "misconceptionId": "G9-SIMULT:r2-D",
        "description": "Chose \\(11\\) and \\(13\\) do not break the claim, because no single pair of numbers can break a claim made about every pair of odd numbers",
        "rootCause": "Simultaneous Equations Substitution Error — The decision is the right one and the ground given for it is upside down: one pair that disagreed would end the claim on the spot, while no quantity of agreeing pairs would establish it.",
        "remediation": "The test itself runs the other way here, since \\(11 + 13 = 24\\), and \\(24\\) is even, so this pair stands with what Imran's class proved."
      }
    ]
  },
  {
    "itemId": "r3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "The fifth postulate and its equivalent forms; what depends on it",
    "question": "Euclid assumes some sentences of Book I and proves others. One sentence is set out here: \"If the two interior angles that a straight line makes with two other straight lines on one side of it are together less than two right angles, then those two lines, produced far enough, meet on that side.\" Is this sentence one of Euclid's assumptions, and what in it settles that?",
    "options": [
      {
        "text": "The fifth postulate, settled by the bar it sets: the sentence sends the two lines out to meet as soon as the interior angles on one side of the crossing line fall short of a single right angle of \\(90\\) degrees",
        "correct": false,
        "feedback": "Chose the fifth postulate with a single right angle as its bar. The quantity has been halved in the reading. The sentence printed says two right angles, which is a straight angle of \\(180\\) degrees; with \\(90\\) degrees as the bar, two lines whose interior angles on a side came to \\(100\\) degrees would be declared never to meet, while the sentence above sends exactly that pair out to meet on that side. Take the quantity from the sentence rather than from memory.",
        "misconceptionId": "G9-WRONGQ:r3-A"
      },
      {
        "text": "Not an assumption at all but Proposition \\(17\\), settled by the direction in which it runs: the sentence begins with the two lines meeting on one side and ends with the interior angles on that side falling short",
        "correct": false,
        "feedback": "Chose Proposition \\(17\\), on the direction the sentence runs. The two parts have been read in the wrong order. As printed, the condition is the shortfall in the angles and the conclusion is the meeting; Proposition \\(17\\) goes the other way, starting from a triangle already formed and concluding that two of its angles fall short of two right angles. That one Euclid proves, while the sentence above is one he assumes.",
        "misconceptionId": "G9-RATIO:r3-B"
      },
      {
        "text": "The fifth postulate, settled by the position of the crossing line: the sentence covers the case in which the crossing line stands at right angles to one of the two straight lines it falls on",
        "correct": false,
        "feedback": "Chose the fifth postulate narrowed to a perpendicular crossing. Nothing in the sentence puts a right angle at either of the two lines: a straight line making interior angles with two other straight lines covers every position the crossing line can take. An assumption restricted to the perpendicular case would be the narrower one of the two, and it would not carry Proposition \\(29\\).",
        "misconceptionId": "G9-OTHER:r3-C"
      },
      {
        "text": "The fifth postulate, settled by both of its parts: the condition is that the two interior angles on one side come to less than two right angles, and the conclusion is that the two lines meet on that side",
        "correct": true,
        "feedback": "Correct. The sentence is Euclid's fifth postulate, and both of its parts are there in it: the condition, that the two interior angles on one side together come to less than two right angles, and the conclusion, that the two lines meet on that side when produced far enough. The side named in the conclusion is the side where the angles fall short, and neither part is tied to any special position of the crossing line, so what is set out is the postulate itself and not a proposition about it."
      }
    ],
    "backward": "Two right angles making a straight angle of \\(180\\) degrees, from earlier years.",
    "forward": "Chapter 12, where the same condition decides which pairs of lines in a figure can be treated as parallel.",
    "misconceptions": [
      {
        "misconceptionId": "G9-WRONGQ:r3-A",
        "description": "Chose The fifth postulate, settled by the bar it sets: the sentence sends the two lines out to meet as soon as the interior angles on one side of the crossing line fall short of a single right angle of \\(90\\) degrees",
        "rootCause": "Wrong Value Reported — The quantity has been halved in the reading.",
        "remediation": "The sentence printed says two right angles, which is a straight angle of \\(180\\) degrees; with \\(90\\) degrees as the bar, two lines whose interior angles on a side came to \\(100\\) degrees would be declared never to meet, while the sentence above sends exactly that pair out to meet on that side. Take the quantity from the sentence rather than from memory."
      },
      {
        "misconceptionId": "G9-RATIO:r3-B",
        "description": "Chose Not an assumption at all but Proposition \\(17\\), settled by the direction in which it runs: the sentence begins with the two lines meeting on one side and ends with the interior angles on that side falling short",
        "rootCause": "Ratio Parts or Order Mixed Up — On the direction the sentence runs.",
        "remediation": "The two parts have been read in the wrong order. As printed, the condition is the shortfall in the angles and the conclusion is the meeting; Proposition \\(17\\) goes the other way, starting from a triangle already formed and concluding that two of its angles fall short of two right angles. That one Euclid proves, while the sentence above is one he assumes."
      },
      {
        "misconceptionId": "G9-OTHER:r3-C",
        "description": "Chose The fifth postulate, settled by the position of the crossing line: the sentence covers the case in which the crossing line stands at right angles to one of the two straight lines it falls on",
        "rootCause": "Not Yet Grouped (Grade 9) — Nothing in the sentence puts a right angle at either of the two lines: a straight line making interior angles with two other straight lines covers every position the crossing line can take.",
        "remediation": "An assumption restricted to the perpendicular case would be the narrower one of the two, and it would not carry Proposition \\(29\\)."
      }
    ]
  },
  {
    "itemId": "r4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Inductive and deductive reasoning; theorems, conjectures and axioms",
    "question": "Faiz works out \\(1 = 1\\), \\(1 + 3 = 4\\), \\(1 + 3 + 5 = 9\\), \\(1 + 3 + 5 + 7 = 16\\) and \\(1 + 3 + 5 + 7 + 9 = 25\\), and says the first \\(n\\) odd numbers always add to \\(n^{2}\\). Nandita writes the sum \\(1 + 3\\) + ... + \\((2n − 1)\\) and underneath it the same sum in reverse order, notes that each of the \\(n\\) columns adds to \\(2n\\), and concludes that twice the sum is \\(2n × n\\). Which of these statements about the two arguments is correct?",
    "options": [
      {
        "text": "Faiz's argument is deductive, because the rule he reaches is a true one, as \\(1 + 3 + 5 + 7 = 16\\) shows, and an argument that ends in a true statement is deductive",
        "correct": false,
        "feedback": "Chose Faiz's argument as deductive because its conclusion is true, with \\(1 + 3 + 5 + 7 = 16\\) as witness. Whether an argument is deductive is decided by how it reaches its conclusion, not by whether that conclusion happens to be true; Faiz reaches a true rule from five sums, which makes it a conjecture well worth proving.",
        "misconceptionId": "G9-OTHER:r4-A"
      },
      {
        "text": "Nandita's argument is deductive, because the two rows give \\(n\\) columns each adding to \\(2n\\) whatever \\(n\\) stands for, leaving no case to be checked on its own",
        "correct": true,
        "feedback": "Correct. The \\(n\\) terms written forwards pair off with the \\(n\\) terms written backwards, and each pair adds to \\(1 + (2n − 1) = 2n\\); there are \\(n\\) such pairs, so twice the sum is \\(2n × n\\) and the sum itself is \\(n^{2}\\). Every step holds for any \\(n\\), so no individual case is left over to check."
      },
      {
        "text": "Nandita's argument is inductive, because her two rows of \\(n\\) columns are a layout to be looked at, and an argument that leans on what the eye can check is inductive",
        "correct": false,
        "feedback": "Chose Nandita's argument as inductive because her two rows of \\(n\\) columns are there to be looked at. The two rows are a way of writing one addition twice over, not a layout doing the work: the step that matters is that each column adds to \\(2n\\) for any \\(n\\) at all, and that is reasoning about every case at once.",
        "misconceptionId": "G9-WRONGOP:r4-C"
      },
      {
        "text": "Faiz's argument is deductive, because all five of his sums, from \\(1 = 1\\) to \\(1 + 3 + 5 + 7 + 9 = 25\\), came to a square number, and five agreeing cases carry the step to every \\(n\\)",
        "correct": false,
        "feedback": "Chose Faiz's argument as deductive because all five sums from \\(1 = 1\\) to \\(25\\) agreed. Five agreeing cases make the rule a strong conjecture, and they remain five out of endlessly many; the step to every \\(n\\) is exactly the step Faiz has not made, and Nandita's two rows are what make it.",
        "misconceptionId": "G9-OTHER:r4-D"
      }
    ],
    "backward": "Odd numbers and square numbers, from Chapter 1 (Ch1).",
    "forward": "Used wherever a sum has to be proved in general instead of totalled case by case.",
    "misconceptions": [
      {
        "misconceptionId": "G9-OTHER:r4-A",
        "description": "Chose Faiz's argument is deductive, because the rule he reaches is a true one, as \\(1 + 3 + 5 + 7 = 16\\) shows, and an argument that ends in a true statement is deductive",
        "rootCause": "Not Yet Grouped (Grade 9) — With \\(1 + 3 + 5 + 7 = 16\\) as witness.",
        "remediation": "Whether an argument is deductive is decided by how it reaches its conclusion, not by whether that conclusion happens to be true; Faiz reaches a true rule from five sums, which makes it a conjecture well worth proving."
      },
      {
        "misconceptionId": "G9-WRONGOP:r4-C",
        "description": "Chose Nandita's argument is inductive, because her two rows of \\(n\\) columns are a layout to be looked at, and an argument that leans on what the eye can check is inductive",
        "rootCause": "Wrong Operation Substituted — The two rows are a way of writing one addition twice over, not a layout doing the work: the step that matters is that each column adds to \\(2n\\) for any \\(n\\) at all, and that is reasoning about every case at once.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G9-OTHER:r4-D",
        "description": "Chose Faiz's argument is deductive, because all five of his sums, from \\(1 = 1\\) to \\(1 + 3 + 5 + 7 + 9 = 25\\), came to a square number, and five agreeing cases carry the step to every \\(n\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — Five agreeing cases make the rule a strong conjecture, and they remain five out of endlessly many; the step to every \\(n\\) is exactly the step Faiz has not made, and Nandita's two rows are what make it.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "r5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Statements: always true, sometimes true, false; quantifiers, converse, contrapositive",
    "question": "The factors of \\(24\\) are \\(1\\), \\(2\\), \\(3\\), \\(4\\), \\(6\\), \\(8\\), \\(12\\) and \\(24\\). Sunita writes that a factor of \\(24\\) is even. Does that hold for every factor of \\(24\\), or only for some of them, and which factor shows it?",
    "options": [
      {
        "text": "Only for some: \\(6\\) is a factor of \\(24\\) and \\(6\\) is even, while \\(3\\) is also a factor of \\(24\\) and \\(3\\) is odd",
        "correct": true,
        "feedback": "Correct. \\(24 = 6 × 4\\), so \\(6\\) is a factor of \\(24\\), and \\(6 = 2 × 3\\) is even, so the claim holds for at least one factor; \\(24 = 3 × 8\\), so \\(3\\) is a factor of \\(24\\) as well, and \\(3\\) is odd, so the claim does not hold for every factor — 'only for some' is the answer."
      },
      {
        "text": "Only for some: \\(1\\) is a factor of \\(24\\), and \\(1\\) is not even, so some factor of \\(24\\) is an odd number",
        "correct": false,
        "feedback": "Chose Only for some: \\(1\\) is a factor of \\(24\\), and \\(1\\) is not even, so some factor of \\(24\\) is an odd number. 'Only for some' is the right half of the answer and \\(1\\) is an odd factor, but the sentence offered denies evenness instead of exhibiting it: to show that Sunita's claim holds for some factor, name a factor that is even, such as \\(6\\).",
        "misconceptionId": "G9-INCOMPLETE:r5-B"
      },
      {
        "text": "For every factor, once the factors meant are the even ones: \\(2\\), \\(4\\), \\(6\\), \\(8\\), \\(12\\) and \\(24\\) are all even",
        "correct": false,
        "feedback": "Chose For every factor, once the factors meant are the even ones: \\(2\\), \\(4\\), \\(6\\), \\(8\\), \\(12\\) and \\(24\\) are all even. Those six numbers are exactly the even factors of \\(24\\), so the list is correct, but it answers a question about even factors; Sunita's claim is about the factors of \\(24\\), a list that also contains \\(1\\) and \\(3\\).",
        "misconceptionId": "G9-OTHER:r5-C"
      },
      {
        "text": "For every factor: \\(12\\) is a factor of \\(24\\) and \\(12\\) is even, so a factor of \\(24\\) is even",
        "correct": false,
        "feedback": "Chose For every factor: \\(12\\) is a factor of \\(24\\) and \\(12\\) is even, so a factor of \\(24\\) is even. \\(24 = 12 × 2\\) and \\(12\\) is even, so this single case fits 'every factor' and 'some factor' at once and therefore separates nothing; a claim about every factor stands or falls on the odd factors \\(1\\) and \\(3\\).",
        "misconceptionId": "G9-OTHER:r5-D"
      }
    ],
    "backward": "Finding the factors of a whole number, from Chapter 1 (Ch1).",
    "forward": "The congruence proofs of Chapter 13 (Ch13), where a property claimed for every figure of a class has to be checked against the awkward members of it.",
    "misconceptions": [
      {
        "misconceptionId": "G9-INCOMPLETE:r5-B",
        "description": "Chose Only for some: \\(1\\) is a factor of \\(24\\), and \\(1\\) is not even, so some factor of \\(24\\) is an odd number",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — . 'Only for some' is the right half of the answer and \\(1\\) is an odd factor, but the sentence offered denies evenness instead of exhibiting it: to show that Sunita's claim holds for some factor, name a factor that is even, such as \\(6\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G9-OTHER:r5-C",
        "description": "Chose For every factor, once the factors meant are the even ones: \\(2\\), \\(4\\), \\(6\\), \\(8\\), \\(12\\) and \\(24\\) are all even",
        "rootCause": "Not Yet Grouped (Grade 9) — Those six numbers are exactly the even factors of \\(24\\), so the list is correct, but it answers a question about even factors; Sunita's claim is about the factors of \\(24\\), a list that also contains \\(1\\) and \\(3\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G9-OTHER:r5-D",
        "description": "Chose For every factor: \\(12\\) is a factor of \\(24\\) and \\(12\\) is even, so a factor of \\(24\\) is even",
        "rootCause": "Not Yet Grouped (Grade 9) — \\(24 = 12 × 2\\) and \\(12\\) is even, so this single case fits 'every factor' and 'some factor' at once and therefore separates nothing; a claim about every factor stands or falls on the odd factors \\(1\\) and \\(3\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "r6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Checking a short proof",
    "question": "Given: The points A, B, C and D lie on a straight line in that order, and AB = CD. A student proves that AC = BD: \\((1)\\) AC = AB + BC, because B lies between A and C. \\((2)\\) BD = BC + CD, because C lies between B and D. \\((3)\\) AB + BC = BC + CD. \\((4)\\) So AC = BD, by lines \\((1)\\) and \\((2)\\). Which reason belongs at line \\((3)\\)?",
    "options": [
      {
        "text": "By the definition of a midpoint, B cuts AC into two equal parts, so AB and BC agree",
        "correct": false,
        "feedback": "Chose the midpoint definition. That is what a midpoint is, but nothing in the Given makes B the midpoint of AC, and AB = CD says nothing at all about BC; what line \\((3)\\) needs is a reason about adding to equal lengths.",
        "misconceptionId": "G9-TURNING:r6-A"
      },
      {
        "text": "C lies between B and D, so BD is made up of BC and CD, and the whole is the sum of its parts",
        "correct": false,
        "feedback": "Chose the betweenness reason for BD. That is the reason for line \\((2)\\), the line before, and line \\((2)\\) already carries it, whole and parts together; line \\((3)\\) sets two sums against each other and needs whatever makes those sums equal.",
        "misconceptionId": "G9-RATIO:r6-B"
      },
      {
        "text": "AC = BD, so the two sums AB + BC and BC + CD must agree once lines \\((1)\\) and \\((2)\\) are read back",
        "correct": false,
        "feedback": "Chose AC = BD as the reason. AC = BD is the statement the proof was asked to produce, and line \\((4)\\) is where it arrives; reading lines \\((1)\\) and \\((2)\\) from right to left does not alter that, so using it at line \\((3)\\) leaves the proof leaning on its own conclusion.",
        "misconceptionId": "G9-PARTIAL:r6-C"
      },
      {
        "text": "AB = CD is given, and adding the same length BC to two equal lengths leaves the two sums equal",
        "correct": true,
        "feedback": "Correct. The Given says AB = CD. Adding the same length BC to each of two equal lengths leaves the two totals equal, which gives AB + BC = BC + CD. Lines \\((1)\\) and \\((2)\\) then turn those two totals into AC and BD."
      }
    ],
    "backward": "Adding lengths along a straight line, from earlier years.",
    "forward": "Later proofs where two totals are compared through what has been added to each of them.",
    "misconceptions": [
      {
        "misconceptionId": "G9-TURNING:r6-A",
        "description": "Chose By the definition of a midpoint, B cuts AC into two equal parts, so AB and BC agree",
        "rootCause": "Turning Point Misidentified on a Graph — That is what a midpoint is, but nothing in the Given makes B the midpoint of AC, and AB = CD says nothing at all about BC; what line \\((3)\\) needs is a reason about adding to equal lengths.",
        "remediation": "The turning point is the highest or lowest point of the curve, halfway between equal y-values; a positive x² term opens upwards."
      },
      {
        "misconceptionId": "G9-RATIO:r6-B",
        "description": "Chose C lies between B and D, so BD is made up of BC and CD, and the whole is the sum of its parts",
        "rootCause": "Ratio Parts or Order Mixed Up — That is the reason for line \\((2)\\), the line before, and line \\((2)\\) already carries it, whole and parts together; line \\((3)\\) sets two sums against each other and needs whatever makes those sums equal.",
        "remediation": "Add the ratio parts to find one share, and keep the order of the ratio the same as the order in the question."
      },
      {
        "misconceptionId": "G9-PARTIAL:r6-C",
        "description": "Chose AC = BD, so the two sums AB + BC and BC + CD must agree once lines \\((1)\\) and \\((2)\\) are read back",
        "rootCause": "Partial Operation Applied (Brackets Not Respected) — AC = BD is the statement the proof was asked to produce, and line \\((4)\\) is where it arrives; reading lines \\((1)\\) and \\((2)\\) from right to left does not alter that, so using it at line \\((3)\\) leaves the proof leaning on its own conclusion.",
        "remediation": "Whatever you do to an expression, do to every term of it: a minus in front of a bracket changes every sign inside."
      }
    ]
  },
  {
    "itemId": "r7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Euclid's framework: definitions, postulates, common notions, and what each one justifies",
    "question": "Another sentence at the front of the Elements reads: \"If equals are subtracted from equals, the remainders are equal.\" Is it a definition, a postulate, a common notion or a theorem, and what settles that?",
    "options": [
      {
        "text": "A theorem: it is precise enough to be proved, and a statement as precise as \"the three angles of a triangle total \\(180\\)°\" is proved in the Elements",
        "correct": false,
        "feedback": "Chose a theorem. Precision was used as evidence of having a proof. The two come apart: \"the three angles of a triangle total \\(180\\)°\" is precise and is proved in the Elements, while this sentence is one of the starting points those proofs run from, and a starting point is accepted rather than derived.",
        "misconceptionId": "G9-WRONGQ:r7-A"
      },
      {
        "text": "A definition: it is one short sentence set down at the start without argument, just as \"a point is that which has no part\" is",
        "correct": false,
        "feedback": "Chose a definition on the ground of brevity, pairing it with \"a point is that which has no part\". Being short and standing at the front was read as the mark of a definition. The definitions and the common notions are both short and both stand at the front; what separates them is that a definition says what a word means, while this sentence says what follows from an equality.",
        "misconceptionId": "G9-RATIO:r7-B"
      },
      {
        "text": "A common notion: it speaks of equals of any kind rather than of any particular figure, and the Elements assumes it rather than deducing it",
        "correct": true,
        "feedback": "Correct. Ask first what the sentence is about: equals of every kind — lengths, angles, areas — and not any one figure, which rules out the postulates. Then ask what it does: it asserts something and fixes no meaning, which rules out the definitions. An assumption about magnitudes in general is a common notion."
      },
      {
        "text": "A definition: it holds of any magnitude whatever, and so does the definition \"a boundary is the extremity of a thing\"",
        "correct": false,
        "feedback": "Chose a definition on the ground of generality, with \"a boundary is the extremity of a thing\" for company. Generality does separate the common notions from the postulates, but it does not separate them from the definitions, and that boundary sentence is a definition which holds of any magnitude. Ask what the sentence does: this one fixes no meaning at all.",
        "misconceptionId": "G9-OTHER:r7-D"
      }
    ],
    "backward": "Taking equal amounts from two equal quantities and comparing what is left, from Stage 9 (S9-Ch5).",
    "forward": "Chapter 15, where equal arcs are taken from equal arcs and the remainders compared.",
    "misconceptions": [
      {
        "misconceptionId": "G9-WRONGQ:r7-A",
        "description": "Chose A theorem: it is precise enough to be proved, and a statement as precise as \"the three angles of a triangle total \\(180\\)°\" is proved in the Elements",
        "rootCause": "Wrong Value Reported — Precision was used as evidence of having a proof.",
        "remediation": "The two come apart: \"the three angles of a triangle total \\(180\\)°\" is precise and is proved in the Elements, while this sentence is one of the starting points those proofs run from, and a starting point is accepted rather than derived."
      },
      {
        "misconceptionId": "G9-RATIO:r7-B",
        "description": "Chose A definition: it is one short sentence set down at the start without argument, just as \"a point is that which has no part\" is",
        "rootCause": "Ratio Parts or Order Mixed Up — Pairing it with \"a point is that which has no part\".",
        "remediation": "Being short and standing at the front was read as the mark of a definition. The definitions and the common notions are both short and both stand at the front; what separates them is that a definition says what a word means, while this sentence says what follows from an equality."
      },
      {
        "misconceptionId": "G9-OTHER:r7-D",
        "description": "Chose A definition: it holds of any magnitude whatever, and so does the definition \"a boundary is the extremity of a thing\"",
        "rootCause": "Not Yet Grouped (Grade 9) — With \"a boundary is the extremity of a thing\" for company.",
        "remediation": "Generality does separate the common notions from the postulates, but it does not separate them from the definitions, and that boundary sentence is a definition which holds of any magnitude. Ask what the sentence does: this one fixes no meaning at all."
      }
    ]
  },
  {
    "itemId": "r8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Verifying statements and finding counterexamples",
    "question": "\"For every natural number \\(n\\), the square root of \\(n\\) is at most \\(n\\).\" That is true. The same claim is now made for every positive rational number \\(q\\): the square root of \\(q\\) is at most \\(q\\). Which value breaks it?",
    "options": [
      {
        "text": "\\(q = 9\\), because the square root of \\(9\\) is \\(3\\), and \\(3\\) is at most \\(9\\), so no positive rational breaks the claim",
        "correct": false,
        "feedback": "Chose \\(q = 9\\), because the square root of \\(9\\) is \\(3\\), and \\(3\\) is at most \\(9\\), so no positive rational breaks the claim. The test is carried out correctly on \\(9\\), but \\(9\\) is a natural number, and the claim was already granted for those. The rationals that are not natural numbers are the new ground, and a fraction below \\(1\\) is where to look.",
        "misconceptionId": "G9-NUMSET:r8-A"
      },
      {
        "text": "\\(q = \\frac{1}{4}\\), because the square root of \\(\\frac{1}{4}\\) is \\(\\frac{1}{2}\\), and \\(\\frac{1}{2}\\) is greater than \\(\\frac{1}{4}\\)",
        "correct": true,
        "feedback": "Correct. For a natural number the square root is never bigger than the number itself. For a positive fraction below \\(1\\) the square root is bigger: the square root of \\(\\frac{1}{4}\\) is \\(\\frac{1}{2}\\), because \\(\\frac{1}{2} × \\frac{1}{2} = \\frac{1}{4}\\), and \\(\\frac{1}{2}\\) is greater than \\(\\frac{1}{4}\\). So \\(q = \\frac{1}{4}\\) breaks the claim."
      },
      {
        "text": "\\(q = −4\\), because the square root of \\(−4\\) is not a number we can work with here",
        "correct": false,
        "feedback": "Chose \\(q = −4\\), because the square root of \\(−4\\) is not a number we can work with here. It is true that \\(−4\\) has no square root among the numbers in use, but \\(−4\\) is also not a positive rational number, so it is outside what the claim covers. An expression with no value cannot contradict a claim that never mentioned it.",
        "misconceptionId": "G9-NUMSET:r8-C"
      },
      {
        "text": "\\(q = 1\\), because the square root of \\(1\\) is \\(1\\), and \\(1\\) is not less than \\(1\\)",
        "correct": false,
        "feedback": "Chose \\(q = 1\\), because the square root of \\(1\\) is \\(1\\), and \\(1\\) is not less than \\(1\\). The arithmetic is right. The claim says \"at most\", not \"less than\", and \\(1\\) is at most \\(1\\), so this case fits the claim; rewriting the claim to make the chosen value break it is not the same as finding a counterexample.",
        "misconceptionId": "G9-ARITH:r8-D"
      }
    ],
    "backward": "The rational numbers and the square root of a fraction, from Chapter 3 (Ch3).",
    "forward": "The later work where a result established for whole numbers has to be checked again before being used for fractions.",
    "misconceptions": [
      {
        "misconceptionId": "G9-NUMSET:r8-A",
        "description": "Chose \\(q = 9\\), because the square root of \\(9\\) is \\(3\\), and \\(3\\) is at most \\(9\\), so no positive rational breaks the claim",
        "rootCause": "Number Set Classification Confused — The test is carried out correctly on \\(9\\), but \\(9\\) is a natural number, and the claim was already granted for those.",
        "remediation": "The rationals that are not natural numbers are the new ground, and a fraction below \\(1\\) is where to look."
      },
      {
        "misconceptionId": "G9-NUMSET:r8-C",
        "description": "Chose \\(q = −4\\), because the square root of \\(−4\\) is not a number we can work with here",
        "rootCause": "Number Set Classification Confused — It is true that \\(−4\\) has no square root among the numbers in use, but \\(−4\\) is also not a positive rational number, so it is outside what the claim covers.",
        "remediation": "An expression with no value cannot contradict a claim that never mentioned it."
      },
      {
        "misconceptionId": "G9-ARITH:r8-D",
        "description": "Chose \\(q = 1\\), because the square root of \\(1\\) is \\(1\\), and \\(1\\) is not less than \\(1\\)",
        "rootCause": "Computation Error — The arithmetic is right.",
        "remediation": "The claim says \"at most\", not \"less than\", and \\(1\\) is at most \\(1\\), so this case fits the claim; rewriting the claim to make the chosen value break it is not the same as finding a counterexample."
      }
    ]
  },
  {
    "itemId": "r9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "The fifth postulate and its equivalent forms; what depends on it",
    "question": "A straight line crosses line EF at M and line GH at N, with E and G on one side of MN and F and H on the other. The two interior angles on the side where F and H lie are angle FMN = (\\(4a\\) - \\(6\\)) degrees and angle HNM = \\((a + 12)\\) degrees, and \\(a = 30\\). What is their sum, on which side of MN do EF and GH meet, and why?",
    "options": [
      {
        "text": "\\(156\\) degrees: the two interior angles on that side of MN come to less than two right angles, so EF and GH meet on the opposite side of MN, the side on which E and G lie",
        "correct": false,
        "feedback": "Chose the side where E and G lie. The sum and the test are both right, and only the side is wrong. The postulate is explicit about which side: the lines meet on the side on which the angles are less than two right angles, and the two angles of \\(114\\) and \\(42\\) degrees are both on the F and H side.",
        "misconceptionId": "G9-INCOMPLETE:r9-A"
      },
      {
        "text": "\\(156\\) degrees: the total falls well short of \\(360\\) degrees, which is what two interior angles on one side must reach before two lines can meet, so EF and GH never meet",
        "correct": false,
        "feedback": "Chose the comparison with \\(360\\) degrees. The number to compare with is two right angles, \\(180\\) degrees. A total of \\(360\\) degrees belongs to the four angles round a single point; two interior angles, one at each line, can never reach it, so a test against \\(360\\) would declare every pair of lines parallel.",
        "misconceptionId": "G9-COMPARE:r9-B"
      },
      {
        "text": "\\(72\\) degrees: the smaller interior angle taken from the larger leaves \\(72\\) degrees, and a difference that is not zero means EF and GH meet where the larger of them lies",
        "correct": false,
        "feedback": "Chose the difference of \\(72\\) degrees. The postulate works with the two angles added, not with one taken from the other. A difference of zero is the parallel case only by accident here, and the difference carries no information about which side the lines meet on; replacing the subtraction by \\(114 + 42\\) gives the \\(156\\) degrees the question wants.",
        "misconceptionId": "G9-INCOMPLETE:r9-C"
      },
      {
        "text": "\\(156\\) degrees: the two interior angles on that side of MN come to less than two right angles, so EF and GH meet on the side of MN where F and H lie",
        "correct": true,
        "feedback": "Correct. With \\(a = 30\\), angle FMN is \\(4(30)\\) - \\(6 = 114\\) degrees and angle HNM is \\(30 + 12 = 42\\) degrees, so the two interior angles on the F and H side come to \\(156\\) degrees. That is less than two right angles, and the fifth postulate says the lines meet on the side where the angles fall short, which is the side where F and H lie."
      }
    ],
    "backward": "Substituting into an angle expression and adding a co-interior pair, from Stage 9 (S9-Ch5).",
    "forward": "Chapter 12, where an angle found this way has to be justified before it can be used again.",
    "misconceptions": [
      {
        "misconceptionId": "G9-INCOMPLETE:r9-A",
        "description": "Chose \\(156\\) degrees: the two interior angles on that side of MN come to less than two right angles, so EF and GH meet on the opposite side of MN, the side on which E and G lie",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — The sum and the test are both right, and only the side is wrong.",
        "remediation": "The postulate is explicit about which side: the lines meet on the side on which the angles are less than two right angles, and the two angles of \\(114\\) and \\(42\\) degrees are both on the F and H side."
      },
      {
        "misconceptionId": "G9-COMPARE:r9-B",
        "description": "Chose \\(156\\) degrees: the total falls well short of \\(360\\) degrees, which is what two interior angles on one side must reach before two lines can meet, so EF and GH never meet",
        "rootCause": "Values Not Actually Compared — The number to compare with is two right angles, \\(180\\) degrees.",
        "remediation": "A total of \\(360\\) degrees belongs to the four angles round a single point; two interior angles, one at each line, can never reach it, so a test against \\(360\\) would declare every pair of lines parallel."
      },
      {
        "misconceptionId": "G9-INCOMPLETE:r9-C",
        "description": "Chose \\(72\\) degrees: the smaller interior angle taken from the larger leaves \\(72\\) degrees, and a difference that is not zero means EF and GH meet where the larger of them lies",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — The postulate works with the two angles added, not with one taken from the other.",
        "remediation": "A difference of zero is the parallel case only by accident here, and the difference carries no information about which side the lines meet on; replacing the subtraction by \\(114 + 42\\) gives the \\(156\\) degrees the question wants."
      }
    ]
  },
  {
    "itemId": "r10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Inductive and deductive reasoning; theorems, conjectures and axioms",
    "question": "Three statements about whole numbers. (i) A prime number is a whole number greater than \\(1\\) whose only factors are \\(1\\) and itself. (ii) Every whole number greater than \\(1\\) can be written as a product of prime numbers. (iii) Every even number greater than \\(2\\) is the sum of two prime numbers; this has been checked for very many even numbers and no proof of it is known. How should the three be classified?",
    "options": [
      {
        "text": "(i) an axiom, since it is asserted at the start without proof; (ii) a theorem, proved from the way factors work; (iii) a conjecture, checked very often and never proved",
        "correct": false,
        "feedback": "Chose (i) as an axiom. A definition and an axiom are both set down at the start, and they do different work: an axiom asserts something about the objects, while (i) only says which numbers are to be called prime. There is nothing in (i) that the whole numbers could fail to satisfy.",
        "misconceptionId": "G9-INCOMPLETE:r10-A"
      },
      {
        "text": "(i) a definition, since it fixes which numbers are called prime; (ii) a conjecture, since no proof of it is written out here; (iii) a conjecture, checked often and never proved",
        "correct": false,
        "feedback": "Chose (ii) as a conjecture because its proof is not printed. Status is not decided by what happens to be on the page: (ii) has a proof, which is what makes it a theorem, and it keeps that status wherever it is quoted.",
        "misconceptionId": "G9-OTHER:r10-B"
      },
      {
        "text": "(i) a definition, since it fixes what the word prime means; (ii) a theorem, proved from the way factors work; (iii) a conjecture, checked in very many cases and never proved",
        "correct": true,
        "feedback": "Correct. Statement (i) tells you which numbers the word prime picks out, so there is nothing in it to prove — it is a definition. Statement (ii) has a proof behind it, which makes it a theorem. Statement (iii) has a great deal of evidence and no proof, which leaves it a conjecture, however many cases have been tried."
      },
      {
        "text": "(i) a definition, since it fixes what the word prime means; (ii) a theorem, proved from the way factors work; (iii) a theorem, since every even number anyone has tried is a sum of two primes",
        "correct": false,
        "feedback": "Chose (iii) as a theorem. Testing never runs out of even numbers, so no amount of successful testing turns (iii) into a theorem; it stays a conjecture until someone shows why every even number must split in this way.",
        "misconceptionId": "G9-OTHER:r10-D"
      }
    ],
    "backward": "Primes, factors and products, from Chapter 1 (Ch1).",
    "forward": "Used wherever the status of a result decides whether it may be quoted inside a proof.",
    "misconceptions": [
      {
        "misconceptionId": "G9-INCOMPLETE:r10-A",
        "description": "Chose (i) an axiom, since it is asserted at the start without proof; (ii) a theorem, proved from the way factors work; (iii) a conjecture, checked very often and never proved",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — A definition and an axiom are both set down at the start, and they do different work: an axiom asserts something about the objects, while (i) only says which numbers are to be called prime.",
        "remediation": "There is nothing in (i) that the whole numbers could fail to satisfy."
      },
      {
        "misconceptionId": "G9-OTHER:r10-B",
        "description": "Chose (i) a definition, since it fixes which numbers are called prime; (ii) a conjecture, since no proof of it is written out here; (iii) a conjecture, checked often and never proved",
        "rootCause": "Not Yet Grouped (Grade 9) — Status is not decided by what happens to be on the page: (ii) has a proof, which is what makes it a theorem, and it keeps that status wherever it is quoted.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G9-OTHER:r10-D",
        "description": "Chose (i) a definition, since it fixes what the word prime means; (ii) a theorem, proved from the way factors work; (iii) a theorem, since every even number anyone has tried is a sum of two primes",
        "rootCause": "Not Yet Grouped (Grade 9) — Testing never runs out of even numbers, so no amount of successful testing turns (iii) into a theorem; it stays a conjecture until someone shows why every even number must split in this way.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "r11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Statements: always true, sometimes true, false; quantifiers, converse, contrapositive",
    "question": "Nandini says that a fraction lying between \\(\\frac{1}{4}\\) and \\(\\frac{3}{4}\\) is greater than \\(\\frac{1}{2}\\). Does that hold for every fraction in that range, for only some of them, or for none of them, and what settles it?",
    "options": [
      {
        "text": "Always true: \\(\\frac{5}{8}\\) lies between \\(\\frac{1}{4}\\) and \\(\\frac{3}{4}\\), and \\(\\frac{5}{8}\\) is greater than \\(\\frac{1}{2}\\), since \\(\\frac{1}{4} = \\frac{2}{8}\\), \\(\\frac{3}{4} = \\frac{6}{8}\\) and \\(\\frac{1}{2} = \\frac{4}{8}\\), so \\(\\frac{5}{8}\\) is above the half",
        "correct": false,
        "feedback": "Chose Always true: \\(\\frac{5}{8}\\) lies between \\(\\frac{1}{4}\\) and \\(\\frac{3}{4}\\), and \\(\\frac{5}{8}\\) is greater than \\(\\frac{1}{2}\\), since \\(\\frac{1}{4} = \\frac{2}{8}\\), \\(\\frac{3}{4} = \\frac{6}{8}\\) and \\(\\frac{1}{2} = \\frac{4}{8}\\), so \\(\\frac{5}{8}\\) is above the half. \\(\\frac{5}{8}\\) is inside the range and above \\(\\frac{1}{2}\\), so one case has been tested and found to work; 'always' needs every fraction in the range to behave that way, and \\(\\frac{3}{8}\\) is inside the range too.",
        "misconceptionId": "G9-OTHER:r11-A"
      },
      {
        "text": "Sometimes true: \\(\\frac{5}{8}\\) lies between \\(\\frac{1}{4}\\) and \\(\\frac{3}{4}\\) and is greater than \\(\\frac{1}{2}\\), while \\(\\frac{3}{8}\\) also lies between them and is less than \\(\\frac{1}{2}\\)",
        "correct": true,
        "feedback": "Correct. In eighths, \\(\\frac{1}{4} = \\frac{2}{8}\\), \\(\\frac{3}{4} = \\frac{6}{8}\\) and \\(\\frac{1}{2} = \\frac{4}{8}\\); \\(\\frac{5}{8}\\) is inside the range and above \\(\\frac{4}{8}\\), so Nandini's claim holds there, and \\(\\frac{3}{8}\\) is inside the range and below \\(\\frac{4}{8}\\), so it fails there — one fraction of each kind, which makes her claim sometimes true rather than always true."
      },
      {
        "text": "False: \\(\\frac{3}{8}\\) lies between \\(\\frac{1}{4}\\) and \\(\\frac{3}{4}\\), and \\(\\frac{3}{8}\\) is less than \\(\\frac{1}{2}\\), since \\(\\frac{1}{4} = \\frac{2}{8}\\), \\(\\frac{3}{4} = \\frac{6}{8}\\) and \\(\\frac{1}{2} = \\frac{4}{8}\\), so \\(\\frac{3}{8}\\) is below the half",
        "correct": false,
        "feedback": "Chose False: \\(\\frac{3}{8}\\) lies between \\(\\frac{1}{4}\\) and \\(\\frac{3}{4}\\), and \\(\\frac{3}{8}\\) is less than \\(\\frac{1}{2}\\), since \\(\\frac{1}{4} = \\frac{2}{8}\\), \\(\\frac{3}{4} = \\frac{6}{8}\\) and \\(\\frac{1}{2} = \\frac{4}{8}\\), so \\(\\frac{3}{8}\\) is below the half. \\(\\frac{3}{8}\\) is inside the range and below \\(\\frac{1}{2}\\), which is enough to stop 'always' — but a claim is false only when no case at all works, and \\(\\frac{5}{8}\\) works.",
        "misconceptionId": "G9-INCOMPLETE:r11-C"
      },
      {
        "text": "Sometimes true: \\(\\frac{5}{8}\\) and \\(\\frac{11}{16}\\) both lie between \\(\\frac{1}{4}\\) and \\(\\frac{3}{4}\\), and both are greater than \\(\\frac{1}{2}\\), since \\(\\frac{5}{8} = \\frac{10}{16}\\) and \\(\\frac{11}{16}\\) is larger still",
        "correct": false,
        "feedback": "Chose Sometimes true: \\(\\frac{5}{8}\\) and \\(\\frac{11}{16}\\) both lie between \\(\\frac{1}{4}\\) and \\(\\frac{3}{4}\\), and both are greater than \\(\\frac{1}{2}\\), since \\(\\frac{5}{8} = \\frac{10}{16}\\) and \\(\\frac{11}{16}\\) is larger still. Both fractions are inside the range and both are above \\(\\frac{1}{2}\\), and \\(\\frac{5}{8} = \\frac{10}{16}\\) is correctly compared with \\(\\frac{11}{16}\\) — but the two cases agree with one another, and 'sometimes true' is shown by a disagreeing pair, one case that works and one that does not.",
        "misconceptionId": "G9-SIMULT:r11-D"
      }
    ],
    "backward": "Comparing fractions by writing them over a common denominator, from Chapter 3 (Ch3).",
    "forward": "The later work on proof, where a statement that holds in some cases and fails in others has to be stated with the range it holds over.",
    "misconceptions": [
      {
        "misconceptionId": "G9-OTHER:r11-A",
        "description": "Chose Always true: \\(\\frac{5}{8}\\) lies between \\(\\frac{1}{4}\\) and \\(\\frac{3}{4}\\), and \\(\\frac{5}{8}\\) is greater than \\(\\frac{1}{2}\\), since \\(\\frac{1}{4} = \\frac{2}{8}\\), \\(\\frac{3}{4} = \\frac{6}{8}\\) and \\(\\frac{1}{2} = \\frac{4}{8}\\), so \\(\\frac{5}{8}\\) is above the half",
        "rootCause": "Not Yet Grouped (Grade 9) — \\(\\frac{5}{8}\\) is inside the range and above \\(\\frac{1}{2}\\), so one case has been tested and found to work; 'always' needs every fraction in the range to behave that way, and \\(\\frac{3}{8}\\) is inside the range too.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G9-INCOMPLETE:r11-C",
        "description": "Chose False: \\(\\frac{3}{8}\\) lies between \\(\\frac{1}{4}\\) and \\(\\frac{3}{4}\\), and \\(\\frac{3}{8}\\) is less than \\(\\frac{1}{2}\\), since \\(\\frac{1}{4} = \\frac{2}{8}\\), \\(\\frac{3}{4} = \\frac{6}{8}\\) and \\(\\frac{1}{2} = \\frac{4}{8}\\), so \\(\\frac{3}{8}\\) is below the half",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — \\(\\frac{3}{8}\\) is inside the range and below \\(\\frac{1}{2}\\), which is enough to stop 'always' — but a claim is false only when no case at all works, and \\(\\frac{5}{8}\\) works.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G9-SIMULT:r11-D",
        "description": "Chose Sometimes true: \\(\\frac{5}{8}\\) and \\(\\frac{11}{16}\\) both lie between \\(\\frac{1}{4}\\) and \\(\\frac{3}{4}\\), and both are greater than \\(\\frac{1}{2}\\), since \\(\\frac{5}{8} = \\frac{10}{16}\\) and \\(\\frac{11}{16}\\) is larger still",
        "rootCause": "Simultaneous Equations Substitution Error — Both fractions are inside the range and both are above \\(\\frac{1}{2}\\), and \\(\\frac{5}{8} = \\frac{10}{16}\\) is correctly compared with \\(\\frac{11}{16}\\) — but the two cases agree with one another, and 'sometimes true' is shown by a disagreeing pair, one case that works and one that does not.",
        "remediation": "Substitute each x into the same original equation and check the pair satisfies both equations."
      }
    ]
  },
  {
    "itemId": "r12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Checking a short proof",
    "question": "Given: \\(n\\) is a whole number and \\(n^{2}\\) is even. A student sets out to prove that \\(n\\) is even, and argues: \\((1)\\) \\(n^{2}\\) is even, which is given. \\((2)\\) Since \\(n\\) is even, \\(n\\) can be written as \\(2k\\) for some whole number \\(k\\). \\((3)\\) Then \\(n^{2} = 4k^{2}\\), which is even, because \\(4k^{2} = 2 × 2k^{2}\\). \\((4)\\) This agrees with line \\((1)\\), so \\(n\\) is even. At which line does the argument assume what it sets out to prove, and in what form?",
    "options": [
      {
        "text": "Line \\(2\\), which writes \\(n\\) as \\(2k\\), and \"\\(n\\) is even\" is exactly the statement the proof has to produce",
        "correct": true,
        "feedback": "Correct. The proof must finish with \"\\(n\\) is even\". Line \\((2)\\) writes \\(n = 2k\\), which is what being even means, so the conclusion has been slipped in as a premise; lines \\((3)\\) and \\((4)\\) then do no more than check that the premise sits well with the given."
      },
      {
        "text": "Line \\(3\\), which works out \\(n^{2} = 4k^{2}\\) and calls it even without naming the rule that makes \\(4k^{2}\\) an even number",
        "correct": false,
        "feedback": "Chose Line \\(3\\). Line \\((3)\\) names its rule as it goes: if \\(n = 2k\\) then \\(n^{2} = 4k^{2}\\), and the line itself writes \\(4k^{2} = 2 × 2k^{2}\\), which is exactly what makes the result even. A line that follows from the one above it and carries its own reason is not where an assumption enters.",
        "misconceptionId": "G9-OTHER:r12-B"
      },
      {
        "text": "Line \\(1\\), which writes the given about \\(n^{2}\\) out again, so the argument opens with the fact it is meant to settle",
        "correct": false,
        "feedback": "Chose Line \\(1\\). Line \\((1)\\) copies a given, and an argument is entitled to state its givens; the fact in question is the parity of \\(n\\), not of \\(n^{2}\\), so beginning with \\(n^{2}\\) does not assume the conclusion.",
        "misconceptionId": "G9-OTHER:r12-C"
      },
      {
        "text": "Line \\(4\\), which brings in the given about \\(n^{2}\\) a second time, after line \\((1)\\) has already used it",
        "correct": false,
        "feedback": "Chose Line \\(4\\). Line \\((4)\\) does lean on the given about \\(n^{2}\\) a second time, and that is why the argument turns back on itself instead of going forward — but the premise that bends it round is the one taken at line \\((2)\\).",
        "misconceptionId": "G9-ROUND:r12-D"
      }
    ],
    "backward": "Writing an even number in the form \\(2k\\), from Chapter 2 (Ch2).",
    "forward": "Later proofs where an assumption has to be tested rather than granted.",
    "misconceptions": [
      {
        "misconceptionId": "G9-OTHER:r12-B",
        "description": "Chose Line \\(3\\), which works out \\(n^{2} = 4k^{2}\\) and calls it even without naming the rule that makes \\(4k^{2}\\) an even number",
        "rootCause": "Not Yet Grouped (Grade 9) — Line \\((3)\\) names its rule as it goes: if \\(n = 2k\\) then \\(n^{2} = 4k^{2}\\), and the line itself writes \\(4k^{2} = 2 × 2k^{2}\\), which is exactly what makes the result even.",
        "remediation": "A line that follows from the one above it and carries its own reason is not where an assumption enters."
      },
      {
        "misconceptionId": "G9-OTHER:r12-C",
        "description": "Chose Line \\(1\\), which writes the given about \\(n^{2}\\) out again, so the argument opens with the fact it is meant to settle",
        "rootCause": "Not Yet Grouped (Grade 9) — Line \\((1)\\) copies a given, and an argument is entitled to state its givens; the fact in question is the parity of \\(n\\), not of \\(n^{2}\\), so beginning with \\(n^{2}\\) does not assume the conclusion.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G9-ROUND:r12-D",
        "description": "Chose Line \\(4\\), which brings in the given about \\(n^{2}\\) a second time, after line \\((1)\\) has already used it",
        "rootCause": "Rounding or Significant Figures Error — Line \\((4)\\) does lean on the given about \\(n^{2}\\) a second time, and that is why the argument turns back on itself instead of going forward — but the premise that bends it round is the one taken at line \\((2)\\).",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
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
  title: "Euclid, Reasoning and Proof — Core Fluency",
  subtitle: "Grade 9 · Level 1 · Core Fluency",
  description: "Euclid's definitions, postulates and common notions, the fifth postulate and its equivalents, statements, quantifiers, converse and contrapositive, verifying and counterexamples, inductive and deductive reasoning, checking a short proof — warm-up, diagnostic, and spaced recheck for core fluency.",
  clusterNames: CLUSTER_NAMES,
  gateReviewHTML: "<p><strong>Warm-up done.</strong> This diagnostic is about how mathematics justifies what it claims. You will meet Euclid's definitions, postulates and common notions and say which of them licenses a given line of an argument; you will decide whether a statement is always true, sometimes true or false; and you will look for the one case that breaks a claim. Nearly every question here takes one or two steps. Every option says something definite, so there is nothing to be gained by picking the confident-sounding one: check it. Where a question states a fact you already know from earlier years, you are not being asked whether you believe it — you are being asked what follows from it, and what does not.</p>",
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
