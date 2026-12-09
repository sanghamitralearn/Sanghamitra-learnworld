// Euclid, Reasoning and Proof — Grade 9, Level 2 (Advanced Core).
// Warm-up, diagnostic and spaced recheck items, converted from
// ch11-euclid-reasoning-proof-level-2.json (v4 text bank) by seed/tools/convertG9Json.js.
// Run with: node seed/mathSeedG9Ch11EuclidReasoningProofL2.js
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const MathChapter = require('../model/MathChapter');
const MathQuestion = require('../model/MathQuestion');

const GRADE = "grade-9";
const GRADE_LABEL = "Grade 9";
const CHAPTER_SLUG = "ch-11-euclid-reasoning-proof";
const CHAPTER_NAME = "Euclid, Reasoning and Proof";
const LEVEL = 2;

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
    "question": "Three numbers are written in different ways: \\(p = 3^{2}\\), \\(q = 9\\) and \\(r = \\sqrt{81}\\). Which of them are equal, and what is the value?",
    "options": [
      {
        "text": "\\(p\\) and \\(r\\) are equal at \\(9\\), while \\(q\\) is not, since \\(9\\) is written with neither an index nor a root",
        "correct": false,
        "feedback": "Chose that \\(q\\) stands apart. How a number is written was treated as part of what it is. \\(9\\), \\(3^{2}\\) and \\(\\sqrt{81}\\) name the same number, and two quantities are equal when their values agree, however each is set down.",
        "misconceptionId": "G9-RATIO:w1-A"
      },
      {
        "text": "\\(p\\) and \\(q\\) are equal at \\(9\\), while \\(r\\) is \\(81\\), so \\(r\\) is not equal to them",
        "correct": false,
        "feedback": "Chose \\(81\\) for \\(r\\). The root sign was passed over and the number beneath it taken as the value. \\(\\sqrt{81}\\) asks for the number that squares to \\(81\\), and \\(9 × 9\\) is \\(81\\), so \\(r\\) is \\(9\\).",
        "misconceptionId": "G9-SIGN:w1-B"
      },
      {
        "text": "\\(q\\) and \\(r\\) are equal at \\(9\\), while \\(p\\) is \\(6\\), so \\(p\\) is not equal to them",
        "correct": false,
        "feedback": "Chose \\(6\\) for \\(p\\). The index was read as an instruction to multiply the base by \\(2\\). \\(3^{2}\\) means \\(3\\) used twice as a factor, which is \\(3 × 3\\), so \\(p\\) is \\(9\\).",
        "misconceptionId": "G9-INDEX:w1-C"
      },
      {
        "text": "\\(p\\), \\(q\\) and \\(r\\) are all equal, and each is \\(9\\)",
        "correct": true,
        "feedback": "Correct. \\(3^{2}\\) is \\(3 × 3\\), which is \\(9\\), and \\(\\sqrt{81}\\) is the number whose square is \\(81\\), which is \\(9\\); so \\(p\\), \\(q\\) and \\(r\\) are three ways of writing \\(9\\), and all three are equal."
      }
    ],
    "retryHint": "Work each of the three out as an ordinary number first, then compare them.",
    "backward": "Writing one number as a power and as a square root, from Chapter 1 (Ch1).",
    "forward": "Chapter 12, where two angles are shown equal although each is described in a different way.",
    "misconceptions": [
      {
        "misconceptionId": "G9-RATIO:w1-A",
        "description": "Chose \\(p\\) and \\(r\\) are equal at \\(9\\), while \\(q\\) is not, since \\(9\\) is written with neither an index nor a root",
        "rootCause": "Ratio Parts or Order Mixed Up — How a number is written was treated as part of what it is.",
        "remediation": "\\(9\\), \\(3^{2}\\) and \\(\\sqrt{81}\\) name the same number, and two quantities are equal when their values agree, however each is set down."
      },
      {
        "misconceptionId": "G9-SIGN:w1-B",
        "description": "Chose \\(p\\) and \\(q\\) are equal at \\(9\\), while \\(r\\) is \\(81\\), so \\(r\\) is not equal to them",
        "rootCause": "Sign Error (Negative Numbers) — The root sign was passed over and the number beneath it taken as the value.",
        "remediation": "\\(\\sqrt{81}\\) asks for the number that squares to \\(81\\), and \\(9 × 9\\) is \\(81\\), so \\(r\\) is \\(9\\)."
      },
      {
        "misconceptionId": "G9-INDEX:w1-C",
        "description": "Chose \\(q\\) and \\(r\\) are equal at \\(9\\), while \\(p\\) is \\(6\\), so \\(p\\) is not equal to them",
        "rootCause": "Exponent Rule Confused — The index was read as an instruction to multiply the base by \\(2\\).",
        "remediation": "\\(3^{2}\\) means \\(3\\) used twice as a factor, which is \\(3 × 3\\), so \\(p\\) is \\(9\\)."
      }
    ]
  },
  {
    "itemId": "w2",
    "order": 2,
    "cluster": "C1",
    "clusterName": "Euclid's framework: definitions, postulates, common notions, and what each one justifies",
    "question": "The ray OB lies inside angle AOC and divides it into two equal parts. Angle AOC is \\(74\\)°. What are angle AOB and angle BOC?",
    "options": [
      {
        "text": "Angle AOB = \\(36\\)° and angle BOC = \\(38\\)°",
        "correct": false,
        "feedback": "Chose \\(36\\)° and \\(38\\)°. The two parts were made to add to \\(74\\)° without being made equal to each other. They do add to \\(74\\)°, and the question also says the two parts are equal, which \\(36\\)° and \\(38\\)° are not.",
        "misconceptionId": "G9-RATIO:w2-A"
      },
      {
        "text": "Angle AOB = \\(37\\)° and angle BOC = \\(37\\)°",
        "correct": true,
        "feedback": "Correct. The two parts are equal and together they make up angle AOC, so each is half of \\(74\\)°, which is \\(37\\)°; angle AOB and angle BOC are both \\(37\\)°."
      },
      {
        "text": "Angle AOB = \\(148\\)° and angle BOC = \\(148\\)°",
        "correct": false,
        "feedback": "Chose \\(148\\)° for each. The \\(74\\)° was doubled where it should have been halved. Angle AOC is the whole that the two parts make up, so each part comes to less than \\(74\\)°, not more.",
        "misconceptionId": "G9-RATIO:w2-C"
      },
      {
        "text": "Angle AOB = \\(37\\)° and angle BOC = \\(74\\)°",
        "correct": false,
        "feedback": "Chose \\(74\\)° for angle BOC. One part was halved and the other was given the size of the whole angle. Angle BOC is one of the two parts of angle AOC, so it is \\(37\\)° like the other.",
        "misconceptionId": "G9-RATIO:w2-D"
      }
    ],
    "retryHint": "Write down what \"divides it into two equal parts\" tells you about the two angles, then share out the \\(74\\)°.",
    "backward": "Halving an angle into two equal parts, from earlier years.",
    "forward": "Chapter 13, where a ray dividing an angle into two equal parts is used in an argument about two triangles.",
    "misconceptions": [
      {
        "misconceptionId": "G9-RATIO:w2-A",
        "description": "Chose Angle AOB = \\(36\\)° and angle BOC = \\(38\\)°",
        "rootCause": "Ratio Parts or Order Mixed Up — The two parts were made to add to \\(74\\)° without being made equal to each other.",
        "remediation": "They do add to \\(74\\)°, and the question also says the two parts are equal, which \\(36\\)° and \\(38\\)° are not."
      },
      {
        "misconceptionId": "G9-RATIO:w2-C",
        "description": "Chose Angle AOB = \\(148\\)° and angle BOC = \\(148\\)°",
        "rootCause": "Ratio Parts or Order Mixed Up — The \\(74\\)° was doubled where it should have been halved.",
        "remediation": "Angle AOC is the whole that the two parts make up, so each part comes to less than \\(74\\)°, not more."
      },
      {
        "misconceptionId": "G9-RATIO:w2-D",
        "description": "Chose Angle AOB = \\(37\\)° and angle BOC = \\(74\\)°",
        "rootCause": "Ratio Parts or Order Mixed Up — One part was halved and the other was given the size of the whole angle.",
        "remediation": "Angle BOC is one of the two parts of angle AOC, so it is \\(37\\)° like the other."
      }
    ]
  },
  {
    "itemId": "w3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "The fifth postulate and its equivalent forms; what depends on it",
    "question": "Two parallel lines are crossed by a straight line. One angle at the first crossing is \\((2x + 15)\\) degrees, and the angle corresponding to it at the second crossing is \\(85\\) degrees. What is \\(x\\), and which angle fact gives it?",
    "options": [
      {
        "text": "\\(x = 50\\), because corresponding angles at parallel lines are equal, so \\(2x = 85 + 15 = 100\\)",
        "correct": false,
        "feedback": "Chose \\(x = 50\\) from \\(2x = 85 + 15\\). The angle fact is the right one and the equation is right, but the \\(15\\) was moved to the other side by adding instead of subtracting. From \\(2x + 15 = 85\\) the next line is \\(2x = 85\\) - \\(15 = 70\\), which gives \\(x = 35\\).",
        "misconceptionId": "G9-OPSWAP:w3-A"
      },
      {
        "text": "\\(x = 40\\), because the two angles are interior angles on one side, so \\(2x + 15 + 85 = 180\\)",
        "correct": false,
        "feedback": "Chose \\(x = 40\\) from a total of \\(180\\) degrees. That is the rule for the co-interior pair, which lies between the two parallels on one side of the crossing line. The question says the two angles are corresponding, and a corresponding pair lies on the same side of the crossing line with one angle at each parallel, inside at one and outside at the other, so they are equal.",
        "misconceptionId": "G9-SIMULT:w3-B"
      },
      {
        "text": "\\(x = 35\\), because corresponding angles at parallel lines are equal, so \\(2x + 15 = 85\\)",
        "correct": true,
        "feedback": "Correct. Corresponding angles at two parallel lines are equal, so the angle at the first crossing equals \\(85\\) degrees. That gives \\(2x + 15 = 85\\), then \\(2x = 70\\) and \\(x = 35\\)."
      },
      {
        "text": "\\(x = 70\\), because the first crossing's angle equals the corresponding \\(85\\) degrees, so \\(x = 85\\) - \\(15\\)",
        "correct": false,
        "feedback": "Chose \\(x = 70\\) from \\(85\\) - \\(15\\). The subtraction is the right step and \\(70\\) is the value of \\(2x\\), not of \\(x\\); one more step, dividing by \\(2\\), gives \\(x = 35\\). Putting \\(35\\) back makes the first crossing's angle \\(2(35) + 15 = 85\\) degrees, matching the angle it corresponds to.",
        "misconceptionId": "G9-EXPRULE:w3-D"
      }
    ],
    "retryHint": "Find which pair of angles the word corresponding names at two parallel lines, then write what that pair does as an equation.",
    "backward": "Identifying a corresponding pair at a transversal and using their equality, from Stage 9 (S9-Ch5).",
    "forward": "Chapter 12, where an equation in an unknown angle has to be set up from a named angle fact.",
    "misconceptions": [
      {
        "misconceptionId": "G9-OPSWAP:w3-A",
        "description": "Chose \\(x = 50\\), because corresponding angles at parallel lines are equal, so \\(2x = 85 + 15 = 100\\)",
        "rootCause": "Wrong Operation Substituted — The angle fact is the right one and the equation is right, but the \\(15\\) was moved to the other side by adding instead of subtracting.",
        "remediation": "From \\(2x + 15 = 85\\) the next line is \\(2x = 85\\) - \\(15 = 70\\), which gives \\(x = 35\\)."
      },
      {
        "misconceptionId": "G9-SIMULT:w3-B",
        "description": "Chose \\(x = 40\\), because the two angles are interior angles on one side, so \\(2x + 15 + 85 = 180\\)",
        "rootCause": "Simultaneous Equations Substitution Error — That is the rule for the co-interior pair, which lies between the two parallels on one side of the crossing line.",
        "remediation": "The question says the two angles are corresponding, and a corresponding pair lies on the same side of the crossing line with one angle at each parallel, inside at one and outside at the other, so they are equal."
      },
      {
        "misconceptionId": "G9-EXPRULE:w3-D",
        "description": "Chose \\(x = 70\\), because the first crossing's angle equals the corresponding \\(85\\) degrees, so \\(x = 85\\) - \\(15\\)",
        "rootCause": "Exponential Growth Rule Misapplied — The subtraction is the right step and \\(70\\) is the value of \\(2x\\), not of \\(x\\); one more step, dividing by \\(2\\), gives \\(x = 35\\).",
        "remediation": "Putting \\(35\\) back makes the first crossing's angle \\(2(35) + 15 = 85\\) degrees, matching the angle it corresponds to."
      }
    ]
  },
  {
    "itemId": "w4",
    "order": 4,
    "cluster": "C3",
    "clusterName": "Statements: always true, sometimes true, false; quantifiers, converse, contrapositive",
    "question": "Expand and simplify \\((x + 5)(x − 5)\\).",
    "options": [
      {
        "text": "\\(x^{2} − 25\\), because the two middle terms, \\(−5x\\) and +\\(5x\\), add to zero",
        "correct": true,
        "feedback": "Correct. The four products are \\(x × x = x^{2}\\), \\(x × (−5) = −5x\\), \\(5 × x = 5x\\) and \\(5 × (−5) = −25\\); the two middle terms add to zero, which leaves \\(x^{2} − 25\\)."
      },
      {
        "text": "\\(x^{2} + 5x − 25\\), because the products \\(x × x\\), \\(5 × x\\) and \\(5 × (−5)\\) are collected and the fourth product is left out",
        "correct": false,
        "feedback": "Chose \\(x^{2} + 5x − 25\\), because the products \\(x × x\\), \\(5 × x\\) and \\(5 × (−5)\\) are collected and the fourth product is left out. Each of the three products written down is right, but two brackets of two terms give four products in all: the one missing is \\(x × (−5) = −5x\\), and it cancels the \\(5x\\).",
        "misconceptionId": "G9-CANCEL:w4-B"
      },
      {
        "text": "\\(x^{2} − 10x + 25\\), because both brackets are treated as \\((x − 5)\\) and the two middle terms are added",
        "correct": false,
        "feedback": "Chose \\(x^{2} − 10x + 25\\), because both brackets are treated as \\((x − 5)\\) and the two middle terms are added. That is the correct expansion of \\((x − 5)(x − 5)\\), and here the first bracket is \\((x + 5)\\), so its \\(5\\) is positive; with that one sign restored the two middle terms add to zero instead of to \\(−10x\\).",
        "misconceptionId": "G9-MIDDLE:w4-C"
      },
      {
        "text": "\\(x^{2} + 25\\), because the last terms \\(5\\) and \\(−5\\) multiply to give \\(25\\), and the two middle terms cancel",
        "correct": false,
        "feedback": "Chose \\(x^{2} + 25\\), because the last terms \\(5\\) and \\(−5\\) multiply to give \\(25\\), and the two middle terms cancel. \\(5 × 5\\) is \\(25\\), but one of the two last terms is negative, and a positive number times a negative number gives a negative result, so the constant term is \\(−25\\).",
        "misconceptionId": "G9-SIGN:w4-D"
      }
    ],
    "retryHint": "There are four products to collect, and the sign of each one comes from the signs of the two terms multiplied.",
    "backward": "Multiplying out a pair of brackets, from Chapter 2 (Ch2).",
    "forward": "The questions later in this chapter that ask whether an equality with letters in it holds for every value or only for some.",
    "misconceptions": [
      {
        "misconceptionId": "G9-CANCEL:w4-B",
        "description": "Chose \\(x^{2} + 5x − 25\\), because the products \\(x × x\\), \\(5 × x\\) and \\(5 × (−5)\\) are collected and the fourth product is left out",
        "rootCause": "Fraction Not Fully Simplified (Cancelling) — Each of the three products written down is right, but two brackets of two terms give four products in all: the one missing is \\(x × (−5) = −5x\\), and it cancels the \\(5x\\).",
        "remediation": "Factorise top and bottom fully, then cancel only whole factors that appear on both."
      },
      {
        "misconceptionId": "G9-MIDDLE:w4-C",
        "description": "Chose \\(x^{2} − 10x + 25\\), because both brackets are treated as \\((x − 5)\\) and the two middle terms are added",
        "rootCause": "Cross Term Lost When Expanding Brackets — That is the correct expansion of \\((x − 5)(x − 5)\\), and here the first bracket is \\((x + 5)\\), so its \\(5\\) is positive; with that one sign restored the two middle terms add to zero instead of to \\(−10x\\).",
        "remediation": "(a + b)² = a² + 2ab + b²: expand (a + b)(a + b) so the middle term is not lost."
      },
      {
        "misconceptionId": "G9-SIGN:w4-D",
        "description": "Chose \\(x^{2} + 25\\), because the last terms \\(5\\) and \\(−5\\) multiply to give \\(25\\), and the two middle terms cancel",
        "rootCause": "Sign Error (Negative Numbers) — \\(5 × 5\\) is \\(25\\), but one of the two last terms is negative, and a positive number times a negative number gives a negative result, so the constant term is \\(−25\\).",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      }
    ]
  },
  {
    "itemId": "w5",
    "order": 5,
    "cluster": "C4",
    "clusterName": "Verifying statements and finding counterexamples",
    "question": "Two values of \\(2n^{2} + 3\\) are needed: the one at \\(n = 3\\) and the one at \\(n = 4\\). Which of them is a multiple of \\(3\\)?",
    "options": [
      {
        "text": "\\(39\\), from \\(n = 3\\), which is \\(3 × 13\\)",
        "correct": false,
        "feedback": "Chose \\(39\\), from \\(n = 3\\), which is \\(3 × 13\\). This doubles the \\(3\\) first and squares afterwards: \\(6^{2} = 36\\), then \\(36 + 3 = 39\\). In \\(2n^{2}\\) the squaring comes before the doubling, which gives \\(21\\).",
        "misconceptionId": "G9-OTHER:w5-A"
      },
      {
        "text": "\\(35\\), from \\(n = 4\\), because \\(35\\) is one less than \\(36\\) and \\(36 = 3 × 12\\)",
        "correct": false,
        "feedback": "Chose \\(35\\), from \\(n = 4\\), because \\(35\\) is one less than \\(36\\) and \\(36 = 3 × 12\\). The value \\(35\\) is worked out correctly. Being next door to a multiple of \\(3\\) is not being one: \\(35\\) leaves a remainder of \\(2\\) when divided by \\(3\\).",
        "misconceptionId": "G9-FACTORTHM:w5-B"
      },
      {
        "text": "\\(21\\), from \\(n = 3\\), which is \\(3 × 7\\)",
        "correct": true,
        "feedback": "Correct. At \\(n = 3\\), \\(3^{2} = 9\\), then \\(2 × 9 = 18\\) and \\(18 + 3 = 21\\), which is \\(3 × 7\\). At \\(n = 4\\), \\(4^{2} = 16\\), then \\(2 × 16 = 32\\) and \\(32 + 3 = 35\\), and \\(35\\) is not a multiple of \\(3\\). So the value at \\(n = 3\\) is the one."
      },
      {
        "text": "\\(9\\), from \\(n = 3\\), since dividing \\(9\\) by \\(3\\) leaves nothing over",
        "correct": false,
        "feedback": "Chose \\(9\\), from \\(n = 3\\), since dividing \\(9\\) by \\(3\\) leaves nothing over. Nine does divide by three exactly. Nine is not what \\(2n^{2} + 3\\) produces at \\(n = 3\\), though: it comes from doubling the \\(3\\) and adding \\(3\\), with no squaring anywhere. Square \\(n\\) before doubling and the number to test is \\(21\\).",
        "misconceptionId": "G9-OTHER:w5-D"
      }
    ],
    "retryHint": "Square \\(n\\), then double it, then add \\(3\\) — and do that separately for each of the two values of \\(n\\).",
    "backward": "Multiples and factors, from Chapter 1 (Ch1).",
    "forward": "The later work where a value has to be worked out exactly before any claim about it can be tested.",
    "misconceptions": [
      {
        "misconceptionId": "G9-OTHER:w5-A",
        "description": "Chose \\(39\\), from \\(n = 3\\), which is \\(3 × 13\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — This doubles the \\(3\\) first and squares afterwards: \\(6^{2} = 36\\), then \\(36 + 3 = 39\\).",
        "remediation": "In \\(2n^{2}\\) the squaring comes before the doubling, which gives \\(21\\)."
      },
      {
        "misconceptionId": "G9-FACTORTHM:w5-B",
        "description": "Chose \\(35\\), from \\(n = 4\\), because \\(35\\) is one less than \\(36\\) and \\(36 = 3 × 12\\)",
        "rootCause": "Factor Theorem Not Verified — The value \\(35\\) is worked out correctly.",
        "remediation": "Being next door to a multiple of \\(3\\) is not being one: \\(35\\) leaves a remainder of \\(2\\) when divided by \\(3\\)."
      },
      {
        "misconceptionId": "G9-OTHER:w5-D",
        "description": "Chose \\(9\\), from \\(n = 3\\), since dividing \\(9\\) by \\(3\\) leaves nothing over",
        "rootCause": "Not Yet Grouped (Grade 9) — Nine does divide by three exactly.",
        "remediation": "Nine is not what \\(2n^{2} + 3\\) produces at \\(n = 3\\), though: it comes from doubling the \\(3\\) and adding \\(3\\), with no squaring anywhere. Square \\(n\\) before doubling and the number to test is \\(21\\)."
      }
    ]
  },
  {
    "itemId": "w6",
    "order": 6,
    "cluster": "C4",
    "clusterName": "Verifying statements and finding counterexamples",
    "question": "Evaluate \\(12n + 1\\) at \\(n = 8\\), then at \\(n = 10\\). One of the two answers is a square number. Which one, and why?",
    "options": [
      {
        "text": "\\(97\\), from \\(n = 8\\), because \\(97\\) is three less than \\(100\\) and \\(100 = 10 × 10\\)",
        "correct": false,
        "feedback": "Chose \\(97\\), from \\(n = 8\\), because \\(97\\) is three less than \\(100\\) and \\(100 = 10 × 10\\). The value \\(97\\) is worked out correctly. Nearness to a square is not squareness: the squares on either side of \\(97\\) are \\(81\\) and \\(100\\), and no whole number multiplied by itself lands on \\(97\\).",
        "misconceptionId": "G9-NUMSET:w6-A"
      },
      {
        "text": "\\(121\\), from \\(n = 10\\), which is \\(11 × 11\\)",
        "correct": true,
        "feedback": "Correct. At \\(n = 8\\), \\(12 × 8 = 96\\) and \\(96 + 1 = 97\\), which is not a whole number times itself. At \\(n = 10\\), \\(12 × 10 = 120\\) and \\(120 + 1 = 121\\), and \\(121 = 11 × 11\\). So the answer at \\(n = 10\\) is the square number."
      },
      {
        "text": "\\(100\\), from \\(n = 10\\), which is \\(10 × 10\\)",
        "correct": false,
        "feedback": "Chose \\(100\\), from \\(n = 10\\), which is \\(10 × 10\\). This squares the \\(n\\) rather than putting it into the expression. In \\(12n + 1\\) the \\(n\\) is multiplied by \\(12\\), so the value at \\(n = 10\\) is \\(120 + 1 = 121\\).",
        "misconceptionId": "G9-WRONGQ:w6-C"
      },
      {
        "text": "\\(49\\), from \\(n = 4\\), which is \\(7 × 7\\)",
        "correct": false,
        "feedback": "Chose \\(49\\), from \\(n = 4\\), which is \\(7 × 7\\). Both parts of that are true: \\(12 × 4 + 1\\) comes to \\(49\\), and \\(49\\) is a square. The question names \\(n = 8\\) and \\(n = 10\\), so a value worked out at \\(n = 4\\) answers something that was not asked; put each of the two given numbers in turn into \\(12n + 1\\).",
        "misconceptionId": "G9-RATIO:w6-D"
      }
    ],
    "retryHint": "Multiply by \\(12\\) first and add the \\(1\\) afterwards, then ask whether your answer is some whole number times itself.",
    "backward": "Recognising a square number from the whole number that produces it, from Chapter 1 (Ch1).",
    "forward": "The later work on formulas claimed to produce numbers of a given kind, where each value has to be produced before it is judged.",
    "misconceptions": [
      {
        "misconceptionId": "G9-NUMSET:w6-A",
        "description": "Chose \\(97\\), from \\(n = 8\\), because \\(97\\) is three less than \\(100\\) and \\(100 = 10 × 10\\)",
        "rootCause": "Number Set Classification Confused — The value \\(97\\) is worked out correctly.",
        "remediation": "Nearness to a square is not squareness: the squares on either side of \\(97\\) are \\(81\\) and \\(100\\), and no whole number multiplied by itself lands on \\(97\\)."
      },
      {
        "misconceptionId": "G9-WRONGQ:w6-C",
        "description": "Chose \\(100\\), from \\(n = 10\\), which is \\(10 × 10\\)",
        "rootCause": "Wrong Value Reported — This squares the \\(n\\) rather than putting it into the expression.",
        "remediation": "In \\(12n + 1\\) the \\(n\\) is multiplied by \\(12\\), so the value at \\(n = 10\\) is \\(120 + 1 = 121\\)."
      },
      {
        "misconceptionId": "G9-RATIO:w6-D",
        "description": "Chose \\(49\\), from \\(n = 4\\), which is \\(7 × 7\\)",
        "rootCause": "Ratio Parts or Order Mixed Up — Both parts of that are true: \\(12 × 4 + 1\\) comes to \\(49\\), and \\(49\\) is a square.",
        "remediation": "The question names \\(n = 8\\) and \\(n = 10\\), so a value worked out at \\(n = 4\\) answers something that was not asked; put each of the two given numbers in turn into \\(12n + 1\\)."
      }
    ]
  },
  {
    "itemId": "w7",
    "order": 7,
    "cluster": "C5",
    "clusterName": "Inductive and deductive reasoning; theorems, conjectures and axioms",
    "question": "A sequence starts at \\(5\\), and each term after the first is \\(4\\) more than the term before it. Which of these gives the first five terms together with the rule for the term in position \\(n\\)?",
    "options": [
      {
        "text": "\\(4\\), \\(8\\), \\(12\\), \\(16\\), \\(20\\); the term in position \\(n\\) is \\(4n\\)",
        "correct": false,
        "feedback": "Chose the list starting at \\(4\\). The sequence has been started at the step size instead of at the first term it was given, \\(5\\); the terms listed are the multiples of \\(4\\), and each one is \\(1\\) short of the term this sequence has in that position.",
        "misconceptionId": "G9-WRONGOP:w7-A"
      },
      {
        "text": "\\(5\\), \\(9\\), \\(13\\), \\(17\\), \\(21\\); the term in position \\(n\\) is \\(n + 4\\) at \\(n = 1\\)",
        "correct": false,
        "feedback": "Chose the rule \\(n + 4\\), checked at \\(n = 1\\). The words \"\\(4\\) more than the term before\" have been turned into a rule about the position number, and position \\(1\\) is the one place it agrees: \\(n + 4\\) gives \\(5\\) there by coincidence and \\(6\\) at position \\(2\\), where the sequence has \\(9\\).",
        "misconceptionId": "G9-OTHER:w7-B"
      },
      {
        "text": "\\(5\\), \\(9\\), \\(13\\), \\(17\\), \\(21\\); the term in position \\(n\\) is \\(4n\\)",
        "correct": false,
        "feedback": "Chose the rule \\(4n\\) with the right five terms. The step of \\(4\\) has been read straight off as the rule for position \\(n\\), with no check at position \\(1\\), where \\(4n\\) gives \\(4\\) and the sequence gives \\(5\\). Every rule for position \\(n\\) should be tried on the first term.",
        "misconceptionId": "G9-OTHER:w7-C"
      },
      {
        "text": "\\(5\\), \\(9\\), \\(13\\), \\(17\\), \\(21\\); the term in position \\(n\\) is \\(4n + 1\\)",
        "correct": true,
        "feedback": "Correct. Starting at \\(5\\) and adding \\(4\\) gives \\(5\\), \\(9\\), \\(13\\), \\(17\\) and \\(21\\). Each step forward adds \\(4\\), so the term in position \\(n\\) is \\(4n\\) plus a fixed amount; at position \\(1\\) the term is \\(5\\) while \\(4 × 1 = 4\\), so the fixed amount is \\(1\\) and the rule is \\(4n + 1\\), which gives \\(21\\) at position \\(5\\)."
      }
    ],
    "retryHint": "Write the five terms out from the starting value, then try the rule you have chosen at position \\(1\\) and at position \\(5\\).",
    "backward": "Continuing a sequence from its first term and its step, from Chapter 7 (Ch7).",
    "forward": "Needed wherever a sequence's rule has to be stated before anything general can be argued about it.",
    "misconceptions": [
      {
        "misconceptionId": "G9-WRONGOP:w7-A",
        "description": "Chose \\(4\\), \\(8\\), \\(12\\), \\(16\\), \\(20\\); the term in position \\(n\\) is \\(4n\\)",
        "rootCause": "Wrong Operation Substituted — The sequence has been started at the step size instead of at the first term it was given, \\(5\\); the terms listed are the multiples of \\(4\\), and each one is \\(1\\) short of the term this sequence has in that position.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G9-OTHER:w7-B",
        "description": "Chose \\(5\\), \\(9\\), \\(13\\), \\(17\\), \\(21\\); the term in position \\(n\\) is \\(n + 4\\) at \\(n = 1\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — Checked at \\(n = 1\\).",
        "remediation": "The words \"\\(4\\) more than the term before\" have been turned into a rule about the position number, and position \\(1\\) is the one place it agrees: \\(n + 4\\) gives \\(5\\) there by coincidence and \\(6\\) at position \\(2\\), where the sequence has \\(9\\)."
      },
      {
        "misconceptionId": "G9-OTHER:w7-C",
        "description": "Chose \\(5\\), \\(9\\), \\(13\\), \\(17\\), \\(21\\); the term in position \\(n\\) is \\(4n\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — The step of \\(4\\) has been read straight off as the rule for position \\(n\\), with no check at position \\(1\\), where \\(4n\\) gives \\(4\\) and the sequence gives \\(5\\).",
        "remediation": "Every rule for position \\(n\\) should be tried on the first term."
      }
    ]
  },
  {
    "itemId": "w8",
    "order": 8,
    "cluster": "C6",
    "clusterName": "Checking a short proof",
    "question": "A student simplifies \\(3(2x + 4) − 6\\) in three steps: step \\((1)\\) multiplies each term inside the bracket by the \\(3\\) outside it, step \\((2)\\) collects the two number terms, and step \\((3)\\) takes the common factor out of both terms. What does the expression come to at step \\((1)\\), and what does it come to at step \\((3)\\)?",
    "options": [
      {
        "text": "\\(6x + 12 − 6\\) at step \\((1)\\), and \\(6(x + 1)\\) at step \\((3)\\), with each term inside the bracket multiplied by the \\(3\\)",
        "correct": true,
        "feedback": "Correct. Step \\((1)\\) multiplies both \\(2x\\) and \\(4\\) by the \\(3\\), which gives \\(6x + 12 − 6\\), and the \\(−6\\) outside the bracket is untouched. Step \\((2)\\) collects \\(12 − 6\\) into \\(6\\), leaving \\(6x + 6\\), and step \\((3)\\) divides both of those terms by the common factor \\(6\\) to give \\(6(x + 1)\\)."
      },
      {
        "text": "\\(6x + 4 − 6\\) at step \\((1)\\), and \\(2(3x − 1)\\) at step \\((3)\\), with only the first of the terms inside multiplied by the \\(3\\)",
        "correct": false,
        "feedback": "Chose \\(6x + 4 − 6\\) and \\(2(3x − 1)\\). Only the first term inside the bracket was multiplied by the \\(3\\), leaving the \\(4\\) as it stood; everything after that follows from the \\(6x − 2\\) this produces. Each term inside the bracket takes the \\(3\\), so the \\(4\\) becomes \\(12\\) as well.",
        "misconceptionId": "G9-PARTIAL:w8-B"
      },
      {
        "text": "\\(2x + 10 − 6\\) at step \\((1)\\), and \\(2(x + 2)\\) at step \\((3)\\), with the \\(3\\) added to each of the terms inside the bracket",
        "correct": false,
        "feedback": "Chose \\(2x + 10 − 6\\) and \\(2(x + 2)\\). The \\(3\\) was added to each term inside the bracket instead of multiplying it: \\(2x\\) and \\(4\\) were turned into \\(2x + 3\\) and \\(4 + 3\\), which total \\(2x + 10\\). A number standing against a bracket multiplies what is inside, so \\(2x\\) becomes \\(6x\\) and \\(4\\) becomes \\(12\\).",
        "misconceptionId": "G9-OPSWAP:w8-C"
      },
      {
        "text": "\\(6x + 12 − 6\\) at step \\((1)\\), and \\(6(x + 6)\\) at step \\((3)\\), with the \\(6\\) taken out of the first term only",
        "correct": false,
        "feedback": "Chose \\(6x + 12 − 6\\) and \\(6(x + 6)\\). The bracket was opened correctly and the \\(6\\) was then taken outside without being taken out of the second term: \\(6(x + 6)\\) multiplies back to \\(6x + 36\\). What stands inside after a common factor is removed is what is left when each term is divided by it, so the \\(6\\) of \\(6x + 6\\) leaves \\(1\\).",
        "misconceptionId": "G9-INCOMPLETE:w8-D"
      }
    ],
    "retryHint": "Carry the three steps out one at a time, and check at each one what has happened to every term on the page.",
    "backward": "Expanding a bracket term by term, from Chapter 2 (Ch2).",
    "forward": "Later proofs where a line has to say which single change was made, and why that change is allowed.",
    "misconceptions": [
      {
        "misconceptionId": "G9-PARTIAL:w8-B",
        "description": "Chose \\(6x + 4 − 6\\) at step \\((1)\\), and \\(2(3x − 1)\\) at step \\((3)\\), with only the first of the terms inside multiplied by the \\(3\\)",
        "rootCause": "Partial Operation Applied (Brackets Not Respected) — Only the first term inside the bracket was multiplied by the \\(3\\), leaving the \\(4\\) as it stood; everything after that follows from the \\(6x − 2\\) this produces.",
        "remediation": "Each term inside the bracket takes the \\(3\\), so the \\(4\\) becomes \\(12\\) as well."
      },
      {
        "misconceptionId": "G9-OPSWAP:w8-C",
        "description": "Chose \\(2x + 10 − 6\\) at step \\((1)\\), and \\(2(x + 2)\\) at step \\((3)\\), with the \\(3\\) added to each of the terms inside the bracket",
        "rootCause": "Wrong Operation Substituted — The \\(3\\) was added to each term inside the bracket instead of multiplying it: \\(2x\\) and \\(4\\) were turned into \\(2x + 3\\) and \\(4 + 3\\), which total \\(2x + 10\\).",
        "remediation": "A number standing against a bracket multiplies what is inside, so \\(2x\\) becomes \\(6x\\) and \\(4\\) becomes \\(12\\)."
      },
      {
        "misconceptionId": "G9-INCOMPLETE:w8-D",
        "description": "Chose \\(6x + 12 − 6\\) at step \\((1)\\), and \\(6(x + 6)\\) at step \\((3)\\), with the \\(6\\) taken out of the first term only",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — The bracket was opened correctly and the \\(6\\) was then taken outside without being taken out of the second term: \\(6(x + 6)\\) multiplies back to \\(6x + 36\\).",
        "remediation": "What stands inside after a common factor is removed is what is left when each term is divided by it, so the \\(6\\) of \\(6x + 6\\) leaves \\(1\\)."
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
    "question": "Three definitions of a circle are proposed. \\((1)\\) A circle is the set of all the points of a plane that lie at the same distance from one fixed point of that plane. \\((2)\\) A circle is a closed curve in a plane with a point inside it that lies nearer to the curve at one place than at every other place. \\((3)\\) A circle is the closed curve traced out in a plane by one end of a straight rod while the other end is held fixed at a point of that plane and the rod is turned right round until the moving end comes back to where it started. One of these fails as a definition. Which one, and what is the smallest change that repairs it?",
    "options": [
      {
        "text": "\\((2)\\) stands as it is and needs no repair, because it fixes the circle by a property of a point inside it instead of by the way the curve is drawn, which makes it sounder than \\((3)\\), where the circle has to wait on a rod being turned right round, and as sound as \\((1)\\), where the points of the curve are fixed by one distance from one fixed point",
        "correct": false,
        "feedback": "Chose that \\((2)\\) stands and needs no repair, ranking it above \\((3)\\) and level with \\((1)\\). A property of an inside point was taken as a sound basis, which it would be — provided the property belongs to circles alone. The ranking decides nothing, since \\((1)\\) and \\((3)\\) both pick out exactly the circles; and the nearest-place property \\((2)\\) asks for belongs to an oval as readily as to a circle, so its wording still has to be mended.",
        "misconceptionId": "G9-WRONGQ:d1-A"
      },
      {
        "text": "\\((2)\\) fails, because many different closed curves answer to that description, a circle among them, so it does not single out the circle; putting \"at the same distance from the curve at every place\" in place of \"nearer to the curve at one place than at every other place\" repairs it",
        "correct": true,
        "feedback": "Correct. A definition has to answer to the circles and to nothing else. \\((1)\\) and \\((3)\\) each manage that, one by a property of its points and one by how it is traced. \\((2)\\) does not: an oval has an inside point that is nearer to the curve at one place than at every other, and so has a circle, taken with any inside point but the centre — so what \\((2)\\) describes is a whole crowd of figures rather than the circle alone. Turn \"nearer at one place than at every other\" into \"the same distance at every place\" and the only figure left answering to \\((2)\\) is a circle, with that point its centre."
      },
      {
        "text": "\\((3)\\) fails, because it spends one clause on holding one end of the rod fixed and another on turning the rod right round, where \\((1)\\) says the same thing with one distance and one fixed point; cutting \\((3)\\) down to the wording of \\((1)\\) repairs it",
        "correct": false,
        "feedback": "Chose \\((3)\\) as the failure, counting its clause on the fixed end and its clause on the turning rod against the brevity of \\((1)\\). Length of wording was read as a fault. \\((3)\\) names exactly the circles and explains them by a construction anyone can carry out, and cutting it back to \\((1)\\) would trade one sound definition for another; a definition is judged on what it picks out, not on how briefly it does so.",
        "misconceptionId": "G9-COUNT:d1-C"
      },
      {
        "text": "\\((1)\\) fails, because it leans on \"plane\" and \"distance\", both of which the Elements has already explained before it reaches the circle, so the definition of a circle borrows two terms it has not earned; putting \"flat surface\" in place of \"plane\", and \"how far apart two points are\" in place of \"distance\", repairs it",
        "correct": false,
        "feedback": "Chose \\((1)\\) as the failure, and offered \"flat surface\" and \"how far apart two points are\" as the repair. Using a word explained earlier was counted against the definition, and that is precisely what a definition is entitled to do: the Elements explains \"plane\" before it reaches circles so that the definition of a circle may lean on it. Both substitutes put unexplained wording where explained terms stood.",
        "misconceptionId": "G9-COUNT:d1-D"
      }
    ],
    "backward": "The distance from a fixed point to the points of a circle, from Stage 9 (S9-Ch7).",
    "forward": "Chapter 15, where the equal distances from a centre are what every circle theorem is argued from.",
    "misconceptions": [
      {
        "misconceptionId": "G9-WRONGQ:d1-A",
        "description": "Chose \\((2)\\) stands as it is and needs no repair, because it fixes the circle by a property of a point inside it instead of by the way the curve is drawn, which makes it sounder than \\((3)\\), where the circle has to wait on a rod being turned right round, and as sound as \\((1)\\), where the points of the curve are fixed by one distance from one fixed point",
        "rootCause": "Wrong Value Reported — Ranking it above \\((3)\\) and level with \\((1)\\).",
        "remediation": "A property of an inside point was taken as a sound basis, which it would be — provided the property belongs to circles alone. The ranking decides nothing, since \\((1)\\) and \\((3)\\) both pick out exactly the circles; and the nearest-place property \\((2)\\) asks for belongs to an oval as readily as to a circle, so its wording still has to be mended."
      },
      {
        "misconceptionId": "G9-COUNT:d1-C",
        "description": "Chose \\((3)\\) fails, because it spends one clause on holding one end of the rod fixed and another on turning the rod right round, where \\((1)\\) says the same thing with one distance and one fixed point; cutting \\((3)\\) down to the wording of \\((1)\\) repairs it",
        "rootCause": "Counting Off-By-One — Counting its clause on the fixed end and its clause on the turning rod against the brevity of \\((1)\\).",
        "remediation": "Length of wording was read as a fault. \\((3)\\) names exactly the circles and explains them by a construction anyone can carry out, and cutting it back to \\((1)\\) would trade one sound definition for another; a definition is judged on what it picks out, not on how briefly it does so."
      },
      {
        "misconceptionId": "G9-COUNT:d1-D",
        "description": "Chose \\((1)\\) fails, because it leans on \"plane\" and \"distance\", both of which the Elements has already explained before it reaches the circle, so the definition of a circle borrows two terms it has not earned; putting \"flat surface\" in place of \"plane\", and \"how far apart two points are\" in place of \"distance\", repairs it",
        "rootCause": "Counting Off-By-One — Offered \"flat surface\" and \"how far apart two points are\" as the repair.",
        "remediation": "Using a word explained earlier was counted against the definition, and that is precisely what a definition is entitled to do: the Elements explains \"plane\" before it reaches circles so that the definition of a circle may lean on it. Both substitutes put unexplained wording where explained terms stood."
      }
    ]
  },
  {
    "itemId": "d2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Verifying statements and finding counterexamples",
    "question": "Here is a claim: \"Every number that is a multiple of \\(8\\) and also a multiple of \\(3\\) has an even digit sum.\" What is the smallest number that breaks it?",
    "options": [
      {
        "text": "\\(72\\), whose digits add to \\(9\\), which is odd, and \\(72\\) is a multiple of \\(8\\) and of \\(3\\)",
        "correct": true,
        "feedback": "Correct. A number that is a multiple of \\(8\\) and of \\(3\\) is a multiple of \\(24\\), so the numbers to test are \\(24\\), \\(48\\), \\(72\\), ... in turn. For \\(24\\) the digits add to \\(6\\) and for \\(48\\) they add to \\(12\\), both even, so neither fails; for \\(72\\) they add to \\(9\\), which is odd. So \\(72\\) is the smallest number that breaks the claim."
      },
      {
        "text": "\\(16\\), whose digits add to \\(7\\), which is odd, although \\(16\\) is not a multiple of \\(3\\)",
        "correct": false,
        "feedback": "Chose \\(16\\), whose digits add to \\(7\\), which is odd, although \\(16\\) is not a multiple of \\(3\\). The digit sum is worked out correctly and \\(16\\) is the first multiple of \\(8\\) whose digit sum is odd. That settles a different claim, the one about multiples of \\(8\\) alone; here both conditions have to hold, and \\(16\\) is not a multiple of \\(3\\).",
        "misconceptionId": "G9-OTHER:d2-B"
      },
      {
        "text": "\\(24\\), whose digits add to \\(6\\), which is even",
        "correct": false,
        "feedback": "Chose \\(24\\), whose digits add to \\(6\\), which is even. This is the smallest number the claim covers, since a number that is a multiple of both \\(8\\) and \\(3\\) is a multiple of \\(24\\) — but \\(6\\) is even, so \\(24\\) obeys the claim. The first number in the domain and the first failure in the domain are different things.",
        "misconceptionId": "G9-OTHER:d2-C"
      },
      {
        "text": "\\(66\\), whose digits add to \\(12\\), which is even, although \\(66\\) is not a multiple of \\(8\\)",
        "correct": false,
        "feedback": "Chose \\(66\\), whose digits add to \\(12\\), which is even, although \\(66\\) is not a multiple of \\(8\\). This defeats the reverse statement, that a number with an even digit sum must be a multiple of \\(8\\) and of \\(3\\). The claim printed here runs the other way, from the two divisibility facts to the digit sum, so the number tested has to be a multiple of both.",
        "misconceptionId": "G9-REVERSE:d2-D"
      }
    ],
    "backward": "Common multiples and the test for divisibility by \\(3\\), from Chapter 1 (Ch1).",
    "forward": "The proof work ahead, where a claim with two conditions has to be tested only on the cases that meet both.",
    "misconceptions": [
      {
        "misconceptionId": "G9-OTHER:d2-B",
        "description": "Chose \\(16\\), whose digits add to \\(7\\), which is odd, although \\(16\\) is not a multiple of \\(3\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — The digit sum is worked out correctly and \\(16\\) is the first multiple of \\(8\\) whose digit sum is odd.",
        "remediation": "That settles a different claim, the one about multiples of \\(8\\) alone; here both conditions have to hold, and \\(16\\) is not a multiple of \\(3\\)."
      },
      {
        "misconceptionId": "G9-OTHER:d2-C",
        "description": "Chose \\(24\\), whose digits add to \\(6\\), which is even",
        "rootCause": "Not Yet Grouped (Grade 9) — This is the smallest number the claim covers, since a number that is a multiple of both \\(8\\) and \\(3\\) is a multiple of \\(24\\) — but \\(6\\) is even, so \\(24\\) obeys the claim.",
        "remediation": "The first number in the domain and the first failure in the domain are different things."
      },
      {
        "misconceptionId": "G9-REVERSE:d2-D",
        "description": "Chose \\(66\\), whose digits add to \\(12\\), which is even, although \\(66\\) is not a multiple of \\(8\\)",
        "rootCause": "Percentage Taken of the New Amount Instead of the Original — This defeats the reverse statement, that a number with an even digit sum must be a multiple of \\(8\\) and of \\(3\\).",
        "remediation": "The claim printed here runs the other way, from the two divisibility facts to the digit sum, so the number tested has to be a multiple of both."
      }
    ]
  },
  {
    "itemId": "d3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "The fifth postulate and its equivalent forms; what depends on it",
    "question": "A straight line crosses line LM at P and line ST at Q, with L and S on one side of PQ and M and T on the other. The two interior angles on the side where M and T lie are angle MPQ = \\((3x + 10)\\) degrees and angle TQP = (\\(2x\\) - \\(10\\)) degrees, and these two angles are in the ratio \\(13 : 7\\). On which side of PQ do LM and ST meet, and what settles it?",
    "options": [
      {
        "text": "\\(200\\) degrees: the two angles come to \\(200\\) degrees, which is well short of the \\(360\\) degrees that two interior angles on one side must reach before the lines can meet, so LM and ST never meet",
        "correct": false,
        "feedback": "Chose the comparison with \\(360\\) degrees. The postulate's threshold is two right angles, which is \\(180\\) degrees, and \\(200\\) degrees is above it, not below some larger bar. Comparing with \\(360\\) instead would pass almost every pair of lines as parallel, including this pair, whose angles on the other side of PQ already add to less than \\(180\\).",
        "misconceptionId": "G9-COMPARE:d3-A"
      },
      {
        "text": "\\(60\\) degrees: the two interior angles differ by \\(60\\) degrees, and a difference that is not zero means the lines may be expected to meet on the side of PQ where the larger of them, \\(130\\) degrees, lies",
        "correct": false,
        "feedback": "Chose the difference of \\(60\\) degrees. The two interior angles are combined by adding, because the postulate speaks of the angles taken together; their difference is not a quantity the postulate uses, and it cannot say which side is which, since a pair of \\(130\\) and \\(70\\) degrees and a pair of \\(100\\) and \\(40\\) degrees have different sums but could each be read as a difference pointing at the larger angle.",
        "misconceptionId": "G9-SIMULT:d3-B"
      },
      {
        "text": "\\(200\\) degrees: the two interior angles on the M and T side come to more than two right angles, so the two interior angles on the other side come to \\(160\\) degrees, and LM and ST meet on the side of PQ where L and S lie",
        "correct": true,
        "feedback": "Correct. From the ratio, \\(7(3x + 10) = 13\\)(\\(2x\\) - \\(10\\)), so \\(21x + 70 = 26x\\) - \\(130\\) and \\(x = 40\\), making the two angles \\(130\\) degrees and \\(70\\) degrees. Their sum is \\(200\\) degrees, more than two right angles, so this side is not where the lines meet. The four interior angles come to \\(360\\) degrees, so the pair on the L and S side comes to \\(160\\) degrees, which is less than two right angles, and the lines meet there."
      },
      {
        "text": "The two angles come out as \\(130\\) degrees and \\(70\\) degrees, and they would have to be equal for LM and ST to be parallel, so the lines are not parallel and meet on the side of PQ where M and T lie",
        "correct": false,
        "feedback": "Chose the equal-angle reading of \\(130\\) and \\(70\\) degrees. Equality is the test for the alternate pair and for the corresponding pair, not for two angles that both lie between the lines on the same side of PQ. This pair is tested against two right angles, and because \\(200\\) degrees exceeds that, the side where M and T lie is the side on which the lines do not meet.",
        "misconceptionId": "G9-SIMULT:d3-D"
      }
    ],
    "backward": "The four interior angles at a transversal and the co-interior sums, from Stage 9 (S9-Ch5).",
    "forward": "Chapter 12, where a line is shown to be parallel to another by checking exactly this total.",
    "misconceptions": [
      {
        "misconceptionId": "G9-COMPARE:d3-A",
        "description": "Chose \\(200\\) degrees: the two angles come to \\(200\\) degrees, which is well short of the \\(360\\) degrees that two interior angles on one side must reach before the lines can meet, so LM and ST never meet",
        "rootCause": "Values Not Actually Compared — The postulate's threshold is two right angles, which is \\(180\\) degrees, and \\(200\\) degrees is above it, not below some larger bar.",
        "remediation": "Comparing with \\(360\\) instead would pass almost every pair of lines as parallel, including this pair, whose angles on the other side of PQ already add to less than \\(180\\)."
      },
      {
        "misconceptionId": "G9-SIMULT:d3-B",
        "description": "Chose \\(60\\) degrees: the two interior angles differ by \\(60\\) degrees, and a difference that is not zero means the lines may be expected to meet on the side of PQ where the larger of them, \\(130\\) degrees, lies",
        "rootCause": "Simultaneous Equations Substitution Error — The two interior angles are combined by adding, because the postulate speaks of the angles taken together; their difference is not a quantity the postulate uses, and it cannot say which side is which, since a pair of \\(130\\) and \\(70\\) degrees and a pair of \\(100\\) and \\(40\\) degrees have different sums but could each be read as a difference pointing at the larger angle.",
        "remediation": "Substitute each x into the same original equation and check the pair satisfies both equations."
      },
      {
        "misconceptionId": "G9-SIMULT:d3-D",
        "description": "Chose The two angles come out as \\(130\\) degrees and \\(70\\) degrees, and they would have to be equal for LM and ST to be parallel, so the lines are not parallel and meet on the side of PQ where M and T lie",
        "rootCause": "Simultaneous Equations Substitution Error — Equality is the test for the alternate pair and for the corresponding pair, not for two angles that both lie between the lines on the same side of PQ.",
        "remediation": "This pair is tested against two right angles, and because \\(200\\) degrees exceeds that, the side where M and T lie is the side on which the lines do not meet."
      }
    ]
  },
  {
    "itemId": "d4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Inductive and deductive reasoning; theorems, conjectures and axioms",
    "question": "Devika multiplies the first few prime numbers together and adds \\(1\\) each time: \\(2 + 1 = 3\\); \\(2 × 3 + 1 = 7\\); \\(2 × 3 × 5 + 1 = 31\\); \\(2 × 3 × 5 × 7 + 1 = 211\\); and \\(2 × 3 × 5 × 7 × 11 + 1 = 2311\\). All five answers are prime. She says that multiplying the first \\(n\\) primes and adding \\(1\\) always gives a prime. What status does her claim have, and what settles it?",
    "options": [
      {
        "text": "The five cases made it a reasonable conjecture, and the first failure is at \\(n = 7\\), where \\(2 × 3 × 5 × 7 × 11 × 13 × 17 + 1 = 510\\,511\\), which has \\(19\\) as a factor",
        "correct": false,
        "feedback": "Chose \\(n = 7\\) as the first failure. The factor of \\(19\\) in \\(510\\,511\\) is real, so that case does fail, and the case before it fails too: \\(30\\,031\\) is \\(59 × 509\\). A first failure is the smallest \\(n\\) that breaks the claim, so every smaller \\(n\\) has to be checked before one is named.",
        "misconceptionId": "G9-COMPARE:d4-A"
      },
      {
        "text": "The claim fails at \\(n = 6\\), where \\(2 × 3 × 5 × 7 × 11 × 13 + 1 = 30\\,031 = 59 × 509\\), and this shows that hunting for a pattern among the primes gets a learner nowhere",
        "correct": false,
        "feedback": "Chose \\(n = 6\\) and concluded that pattern-hunting among primes is futile. The failure point is right and the verdict on pattern-hunting is not: these five products are what sent anyone to \\(30\\,031\\), and the same construction is how Euclid showed that the list of primes never ends.",
        "misconceptionId": "G9-NUMSET:d4-B"
      },
      {
        "text": "The claim fails at \\(n = 6\\), where \\(30\\,031 = 59 × 509\\), and the five prime answers \\(3\\), \\(7\\), \\(31\\), \\(211\\) and \\(2311\\) were never a reasonable conjecture, since five cases say nothing about the primes",
        "correct": false,
        "feedback": "Chose \\(n = 6\\) and dismissed the answers \\(3\\), \\(7\\), \\(31\\), \\(211\\) and \\(2311\\). The failure point is right and the dismissal is too strong: before \\(30\\,031\\) was worked out, those five primes were the whole of the evidence available, and what they made was a claim worth testing. Evidence that turns out to point the wrong way was still evidence.",
        "misconceptionId": "G9-PARTIAL:d4-C"
      },
      {
        "text": "Her five prime answers were real evidence, and \\(n = 6\\) disproves the claim: \\(2 × 3 × 5 × 7 × 11 × 13 + 1 = 30\\,031\\), which is \\(59 × 509\\) and so not prime",
        "correct": true,
        "feedback": "Correct. Five prime answers in a row are a serious reason to make the claim and no reason to stop testing it. The next case is \\(2 × 3 × 5 × 7 × 11 × 13 + 1 = 30\\,031\\), and \\(59 × 509 = 30\\,031\\), so this answer is not prime. That single case disproves a claim about every \\(n\\), so her claim is not left open: it is settled, and settled false, while the five that worked could never have settled it either way."
      }
    ],
    "backward": "Products of primes and testing a number for factors, from Chapter 1 (Ch1).",
    "forward": "Used wherever one failing case has to be weighed against many agreeing ones.",
    "misconceptions": [
      {
        "misconceptionId": "G9-COMPARE:d4-A",
        "description": "Chose The five cases made it a reasonable conjecture, and the first failure is at \\(n = 7\\), where \\(2 × 3 × 5 × 7 × 11 × 13 × 17 + 1 = 510\\,511\\), which has \\(19\\) as a factor",
        "rootCause": "Values Not Actually Compared — The factor of \\(19\\) in \\(510\\,511\\) is real, so that case does fail, and the case before it fails too: \\(30\\,031\\) is \\(59 × 509\\).",
        "remediation": "A first failure is the smallest \\(n\\) that breaks the claim, so every smaller \\(n\\) has to be checked before one is named."
      },
      {
        "misconceptionId": "G9-NUMSET:d4-B",
        "description": "Chose The claim fails at \\(n = 6\\), where \\(2 × 3 × 5 × 7 × 11 × 13 + 1 = 30\\,031 = 59 × 509\\), and this shows that hunting for a pattern among the primes gets a learner nowhere",
        "rootCause": "Number Set Classification Confused — The failure point is right and the verdict on pattern-hunting is not: these five products are what sent anyone to \\(30\\,031\\), and the same construction is how Euclid showed that the list of primes never ends.",
        "remediation": "A number is rational if it can be written as a fraction of integers; its decimal either stops or repeats."
      },
      {
        "misconceptionId": "G9-PARTIAL:d4-C",
        "description": "Chose The claim fails at \\(n = 6\\), where \\(30\\,031 = 59 × 509\\), and the five prime answers \\(3\\), \\(7\\), \\(31\\), \\(211\\) and \\(2311\\) were never a reasonable conjecture, since five cases say nothing about the primes",
        "rootCause": "Partial Operation Applied (Brackets Not Respected) — \\(7\\), \\(31\\), \\(211\\) and \\(2311\\).",
        "remediation": "The failure point is right and the dismissal is too strong: before \\(30\\,031\\) was worked out, those five primes were the whole of the evidence available, and what they made was a claim worth testing. Evidence that turns out to point the wrong way was still evidence."
      }
    ]
  },
  {
    "itemId": "d5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Statements: always true, sometimes true, false; quantifiers, converse, contrapositive",
    "question": "Varun writes two sentences: 'every multiple of \\(9\\) is a multiple of \\(3\\)' and 'every multiple of \\(3\\) is a multiple of \\(9\\)'. Which of the two holds, and what settles the other?",
    "options": [
      {
        "text": "The first holds, and the second fails unless the multiple of \\(3\\) is also a square: \\(9\\) and \\(36\\) are squares, and each of them is a multiple of \\(9\\)",
        "correct": false,
        "feedback": "Chose The first holds, and the second fails unless the multiple of \\(3\\) is also a square: \\(9\\) and \\(36\\) are squares, and each of them is a multiple of \\(9\\). The verdict on the two sentences is right, and \\(9\\) and \\(36\\) are squares that are multiples of \\(9\\) — but 'square' is a condition neither of Varun's sentences contains, so it is not what settles the second one; what settles it is a multiple of \\(3\\) that is not a multiple of \\(9\\), and \\(6\\) is the smallest.",
        "misconceptionId": "G9-OTHER:d5-A"
      },
      {
        "text": "The first holds and the second fails: a multiple of \\(9\\) is \\(9 × k\\), which is \\(3 × 3k\\), while \\(6\\) is a multiple of \\(3\\) and \\(6\\) is not a multiple of \\(9\\)",
        "correct": true,
        "feedback": "Correct. Every multiple of \\(9\\) can be written as \\(9 × k = 3 × (3k)\\), so it is a multiple of \\(3\\) and Varun's first sentence holds for every case; his second sentence asks the reverse, and \\(6 = 3 × 2\\) is a multiple of \\(3\\) while \\(6\\) is smaller than \\(9\\), so \\(6\\) is not a multiple of \\(9\\) and the second sentence fails."
      },
      {
        "text": "Both hold: \\(36\\) is a multiple of \\(9\\) and \\(36\\) is a multiple of \\(3\\)",
        "correct": false,
        "feedback": "Chose Both hold: \\(36\\) is a multiple of \\(9\\) and \\(36\\) is a multiple of \\(3\\). \\(36 = 9 × 4\\) and \\(36 = 3 × 12\\), so \\(36\\) satisfies both sentences at once, which is why it decides nothing between them; the test has to be a multiple of \\(3\\) that is not a multiple of \\(9\\).",
        "misconceptionId": "G9-OTHER:d5-C"
      },
      {
        "text": "The second holds, once the multiples of \\(3\\) meant are \\(9\\), \\(18\\), \\(27\\) and \\(36\\): \\(9 = 9 × 1\\), \\(18 = 9 × 2\\), \\(27 = 9 × 3\\) and \\(36 = 9 × 4\\), so each of those is a multiple of \\(9\\)",
        "correct": false,
        "feedback": "Chose The second holds, once the multiples of \\(3\\) meant are \\(9\\), \\(18\\), \\(27\\) and \\(36\\): \\(9 = 9 × 1\\), \\(18 = 9 × 2\\), \\(27 = 9 × 3\\) and \\(36 = 9 × 4\\), so each of those is a multiple of \\(9\\). All four products are right, so the list checks out, but it has replaced 'every multiple of \\(3\\)' with a list of multiples of \\(9\\), which changes what the sentence is about; \\(12\\) and \\(15\\) are multiples of \\(3\\) that the list leaves out.",
        "misconceptionId": "G9-INCOMPLETE:d5-D"
      }
    ],
    "backward": "Multiples and factors, from Chapter 1 (Ch1).",
    "forward": "The later proofs in which a statement and its reverse have to be established separately.",
    "misconceptions": [
      {
        "misconceptionId": "G9-OTHER:d5-A",
        "description": "Chose The first holds, and the second fails unless the multiple of \\(3\\) is also a square: \\(9\\) and \\(36\\) are squares, and each of them is a multiple of \\(9\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — The verdict on the two sentences is right, and \\(9\\) and \\(36\\) are squares that are multiples of \\(9\\) — but 'square' is a condition neither of Varun's sentences contains, so it is not what settles the second one; what settles it is a multiple of \\(3\\) that is not a multiple of \\(9\\), and \\(6\\) is the smallest.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G9-OTHER:d5-C",
        "description": "Chose Both hold: \\(36\\) is a multiple of \\(9\\) and \\(36\\) is a multiple of \\(3\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — \\(36 = 9 × 4\\) and \\(36 = 3 × 12\\), so \\(36\\) satisfies both sentences at once, which is why it decides nothing between them; the test has to be a multiple of \\(3\\) that is not a multiple of \\(9\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G9-INCOMPLETE:d5-D",
        "description": "Chose The second holds, once the multiples of \\(3\\) meant are \\(9\\), \\(18\\), \\(27\\) and \\(36\\): \\(9 = 9 × 1\\), \\(18 = 9 × 2\\), \\(27 = 9 × 3\\) and \\(36 = 9 × 4\\), so each of those is a multiple of \\(9\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — All four products are right, so the list checks out, but it has replaced 'every multiple of \\(3\\)' with a list of multiples of \\(9\\), which changes what the sentence is about; \\(12\\) and \\(15\\) are multiples of \\(3\\) that the list leaves out.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "d6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Checking a short proof",
    "question": "Given: \\(x\\) is a number with \\(x^{2} = 9x\\). A student argues that \\(x\\) must be \\(9\\): \\((1)\\) \\(x^{2} = 9x\\), which is given. \\((2)\\) \\(x^{2} − 9x = 0\\), because \\(9x\\) is taken from each side, and if equals are taken from equals the remainders are equal. \\((3)\\) \\(x(x − 9) = 0\\), because the common factor \\(x\\) is taken out of \\(x^{2} − 9x\\). \\((4)\\) \\(x − 9 = 0\\), because the product at line \\((3)\\) is \\(0\\) and \\(x\\) is not \\(0\\), so the other factor has to be. \\((5)\\) So \\(x = 9\\), because \\(9\\) is added to each side of line \\((4)\\). Which line asserts something neither the Given nor an earlier line establishes?",
    "options": [
      {
        "text": "Line \\(5\\), which settles on \\(x = 9\\) although nothing before it has ruled out \\(x = 0\\), so the second of the two answers is lost at the very last step of the working",
        "correct": false,
        "feedback": "Chose Line \\(5\\). Line \\((5)\\) is where the narrow answer is announced, and you are right that \\(x = 0\\) is the case being lost — but line \\((5)\\) only adds \\(9\\) to each side of line \\((4)\\), which nothing can be held against. The choosing between the two factors happened at line \\((4)\\).",
        "misconceptionId": "G9-INCOMPLETE:d6-A"
      },
      {
        "text": "Line \\(3\\), which writes \\(x^{2} − 9x\\) as \\(x(x − 9)\\) without naming the rule that licenses the factorising, so the product form is asserted on the page and never justified",
        "correct": false,
        "feedback": "Chose Line \\(3\\). Line \\((3)\\) does carry its reason: the common factor \\(x\\) is taken out, and multiplying \\(x\\) by \\(x − 9\\) brings \\(x^{2} − 9x\\) straight back, so the line can be checked in one move. Nothing is missing there.",
        "misconceptionId": "G9-FACTORISE:d6-B"
      },
      {
        "text": "Line \\(2\\), which cites a common notion about equals where a fact about squares is needed, since taking \\(9x\\) from \\(x^{2} = 9x\\) leaves \\(0 = 0\\) on both sides and not the \\(x^{2} − 9x = 0\\) recorded there",
        "correct": false,
        "feedback": "Chose Line \\(2\\). The common notion cited at line \\((2)\\) is the apt one: \\(9x\\) is taken from both sides of an equality, and equals taken from equals leave equals. The subtraction leaves \\(x^{2} − 9x\\) on the left, not \\(0\\), because only the \\(9x\\) is removed and \\(x^{2}\\) stays where it is; no fact about squares is needed to move a term across.",
        "misconceptionId": "G9-REARRANGE:d6-C"
      },
      {
        "text": "Line \\(4\\), which takes \\(x\\) to be other than \\(0\\) and so picks \\(x − 9\\) as the factor that vanishes, when \\(x = 0\\) satisfies the Given and a product is \\(0\\) as soon as either factor is",
        "correct": true,
        "feedback": "Correct. Lines \\((1)\\), \\((2)\\), \\((3)\\) and \\((5)\\) all offer reasons that hold up. Line \\((4)\\) offers one as well, and half of it is new to the page: that the product is \\(0\\) comes from line \\((3)\\), but that \\(x\\) is not \\(0\\) comes from nowhere at all. The Given is \\(x^{2} = 9x\\), and \\(x = 0\\) satisfies it, so no earlier line excludes that value; since a product is \\(0\\) whenever either factor is \\(0\\), line \\((4)\\) keeps one root and quietly drops the other."
      }
    ],
    "backward": "Taking out a common factor, from Chapter 6 (Ch6).",
    "forward": "Later work where every solution of an equation has to be accounted for, not only the expected one.",
    "misconceptions": [
      {
        "misconceptionId": "G9-INCOMPLETE:d6-A",
        "description": "Chose Line \\(5\\), which settles on \\(x = 9\\) although nothing before it has ruled out \\(x = 0\\), so the second of the two answers is lost at the very last step of the working",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Line \\((5)\\) is where the narrow answer is announced, and you are right that \\(x = 0\\) is the case being lost — but line \\((5)\\) only adds \\(9\\) to each side of line \\((4)\\), which nothing can be held against.",
        "remediation": "The choosing between the two factors happened at line \\((4)\\)."
      },
      {
        "misconceptionId": "G9-FACTORISE:d6-B",
        "description": "Chose Line \\(3\\), which writes \\(x^{2} − 9x\\) as \\(x(x − 9)\\) without naming the rule that licenses the factorising, so the product form is asserted on the page and never justified",
        "rootCause": "Factorisation Not Finished — Line \\((3)\\) does carry its reason: the common factor \\(x\\) is taken out, and multiplying \\(x\\) by \\(x − 9\\) brings \\(x^{2} − 9x\\) straight back, so the line can be checked in one move.",
        "remediation": "Nothing is missing there."
      },
      {
        "misconceptionId": "G9-REARRANGE:d6-C",
        "description": "Chose Line \\(2\\), which cites a common notion about equals where a fact about squares is needed, since taking \\(9x\\) from \\(x^{2} = 9x\\) leaves \\(0 = 0\\) on both sides and not the \\(x^{2} − 9x = 0\\) recorded there",
        "rootCause": "Inverse Operations Applied in Wrong Order — The common notion cited at line \\((2)\\) is the apt one: \\(9x\\) is taken from both sides of an equality, and equals taken from equals leave equals.",
        "remediation": "The subtraction leaves \\(x^{2} − 9x\\) on the left, not \\(0\\), because only the \\(9x\\) is removed and \\(x^{2}\\) stays where it is; no fact about squares is needed to move a term across."
      }
    ]
  },
  {
    "itemId": "d7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Euclid's framework: definitions, postulates, common notions, and what each one justifies",
    "question": "The Elements opens by saying that a point is that which has no part, and that a line is breadthless length. A student objects that these explain nothing. Which of these is the thing the Elements has to take without explanation, and why is it left that way?",
    "options": [
      {
        "text": "\"Triangle\": the Elements never says more about a triangle than that three straight lines bound it, and that is no more use than \"that which has no part\", so what a triangle is has to be taken as it stands",
        "correct": false,
        "feedback": "Chose \"triangle\", on the ground that \"three straight lines bound it\" is as thin as \"that which has no part\". A term the Elements does explain was picked: bounding by three straight lines is an explanation, and it reaches back through \"line\" to \"point\". A term explained from others is not one of the undefined starting points, however thin its explanation looks.",
        "misconceptionId": "G9-BOUNDS:d7-A"
      },
      {
        "text": "\"Drawing a straight line from one point to any other point\": the Elements sets this down in its first postulate and proves it nowhere, and what it can set down unproved is what it has to take without explanation",
        "correct": false,
        "feedback": "Chose the construction the first postulate grants. What is taken without proof was run together with what is taken without explanation. Drawing a line between two points is granted without proof, certainly, but it is something that may be done rather than a term left unexplained, and the question asks which idea goes unexplained.",
        "misconceptionId": "G9-INCOMPLETE:d7-B"
      },
      {
        "text": "\"Point\": every attempt to say what a point is — a place, a position, something with no part — leans on the idea of a point again, so the Elements names it and leaves the postulates to say what may be done with points",
        "correct": true,
        "feedback": "Correct. Ask of each candidate whether the Elements explains it from something simpler, and whether such an explanation could avoid the idea it names. \"Triangle\" and \"surface\" are both explained, from lines and from length and breadth; \"point\" is not, and every attempt at it — place, position, that which has no part — uses the idea again. So the Elements names it, and the postulates carry the work of saying how points behave."
      },
      {
        "text": "\"Surface\": a surface is explained as having length and breadth only, and length and breadth are themselves left standing, which is why a surface has to be granted before anything else can be said about figures",
        "correct": false,
        "feedback": "Chose \"surface\", on the ground that length and breadth are themselves left standing. A term built up from the undefined ones was mistaken for an undefined one: length and breadth lead back to line and point, and the Elements does reach them by that road, so \"surface\" sits above the starting point rather than at it.",
        "misconceptionId": "G9-WRONGQ:d7-D"
      }
    ],
    "backward": "The words geometry uses for its basic objects, points, lines and surfaces, from Stage 9 (S9-Ch5).",
    "forward": "Chapter 13, where a proof uses points and lines freely without stopping to say what they are.",
    "misconceptions": [
      {
        "misconceptionId": "G9-BOUNDS:d7-A",
        "description": "Chose \"Triangle\": the Elements never says more about a triangle than that three straight lines bound it, and that is no more use than \"that which has no part\", so what a triangle is has to be taken as it stands",
        "rootCause": "Bounds Misapplied (Upper/Lower Boundary) — On the ground that \"three straight lines bound it\" is as thin as \"that which has no part\".",
        "remediation": "A term the Elements does explain was picked: bounding by three straight lines is an explanation, and it reaches back through \"line\" to \"point\". A term explained from others is not one of the undefined starting points, however thin its explanation looks."
      },
      {
        "misconceptionId": "G9-INCOMPLETE:d7-B",
        "description": "Chose \"Drawing a straight line from one point to any other point\": the Elements sets this down in its first postulate and proves it nowhere, and what it can set down unproved is what it has to take without explanation",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — What is taken without proof was run together with what is taken without explanation.",
        "remediation": "Drawing a line between two points is granted without proof, certainly, but it is something that may be done rather than a term left unexplained, and the question asks which idea goes unexplained."
      },
      {
        "misconceptionId": "G9-WRONGQ:d7-D",
        "description": "Chose \"Surface\": a surface is explained as having length and breadth only, and length and breadth are themselves left standing, which is why a surface has to be granted before anything else can be said about figures",
        "rootCause": "Wrong Value Reported — On the ground that length and breadth are themselves left standing.",
        "remediation": "A term built up from the undefined ones was mistaken for an undefined one: length and breadth lead back to line and point, and the Elements does reach them by that road, so \"surface\" sits above the starting point rather than at it."
      }
    ]
  },
  {
    "itemId": "d8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Verifying statements and finding counterexamples",
    "question": "Vikram claims that for any two odd numbers, the sum is even and the product is odd. The claim is true. Four students have each tested one pair against it and recorded a verdict together with its reason. Which of the four judgements is correct, verdict and reason together?",
    "options": [
      {
        "text": "\\(7\\) and \\(9\\) do not break it, because \\(7 + 9 = 16\\), which is even, and \\(7 × 9 = 63\\), which is odd",
        "correct": true,
        "feedback": "Correct. Both halves of the claim have to hold for a pair to agree with it. For \\(7\\) and \\(9\\) the sum is \\(16\\), which is even, and the product is \\(63\\), which is odd, so this pair meets both halves and does not break the claim. Trying the pair is a real test for that reason: either half coming out the other way would have finished the claim off."
      },
      {
        "text": "\\(5\\) and \\(11\\) break it, because \\(5 + 11 = 16\\) and \\(5 × 11 = 55\\), and \\(55\\) is even",
        "correct": false,
        "feedback": "Chose \\(5\\) and \\(11\\) break it, because \\(5 + 11 = 16\\) and \\(5 × 11 = 55\\), and \\(55\\) is even. Both calculations are right, and then \\(55\\) is read wrongly: \\(55\\) ends in \\(5\\), so it is odd, which is what the claim predicts. This pair therefore supports the claim.",
        "misconceptionId": "G9-SIMULT:d8-B"
      },
      {
        "text": "\\(3\\) and \\(5\\) break it, because \\(3\\) and \\(5\\) are both odd, so their sum of \\(8\\) must come out odd as well",
        "correct": false,
        "feedback": "Chose \\(3\\) and \\(5\\) break it, because \\(3\\) and \\(5\\) are both odd, so their sum of \\(8\\) must come out odd as well. The sum is given correctly as \\(8\\), and \\(8\\) is even. What the two starting numbers are does not carry over to the sum: adding two odd numbers always lands on an even one, which is the claim rather than a counterexample to it.",
        "misconceptionId": "G9-WRONGQ:d8-C"
      },
      {
        "text": "\\(13\\) and \\(15\\) do not break it, because a claim about any two odd numbers is settled by algebra and not by trying out one pair",
        "correct": false,
        "feedback": "Chose \\(13\\) and \\(15\\) do not break it, because a claim about any two odd numbers is settled by algebra and not by trying out one pair. The verdict is sound, and the ground offered for it is not: algebra would be needed to establish the claim for every pair, while a disagreeing pair would overturn it with no algebra at all, so a pair tried out does count for something. Here \\(13 + 15 = 28\\) and \\(13 × 15 = 195\\), so both halves hold and the pair keeps the claim intact.",
        "misconceptionId": "G9-SIMULT:d8-D"
      }
    ],
    "backward": "Adding and multiplying odd and even numbers, from Chapter 4 (Ch4).",
    "forward": "The later proof work where a statement joining two assertions has to be checked on both before either is relied on.",
    "misconceptions": [
      {
        "misconceptionId": "G9-SIMULT:d8-B",
        "description": "Chose \\(5\\) and \\(11\\) break it, because \\(5 + 11 = 16\\) and \\(5 × 11 = 55\\), and \\(55\\) is even",
        "rootCause": "Simultaneous Equations Substitution Error — Both calculations are right, and then \\(55\\) is read wrongly: \\(55\\) ends in \\(5\\), so it is odd, which is what the claim predicts.",
        "remediation": "This pair therefore supports the claim."
      },
      {
        "misconceptionId": "G9-WRONGQ:d8-C",
        "description": "Chose \\(3\\) and \\(5\\) break it, because \\(3\\) and \\(5\\) are both odd, so their sum of \\(8\\) must come out odd as well",
        "rootCause": "Wrong Value Reported — The sum is given correctly as \\(8\\), and \\(8\\) is even.",
        "remediation": "What the two starting numbers are does not carry over to the sum: adding two odd numbers always lands on an even one, which is the claim rather than a counterexample to it."
      },
      {
        "misconceptionId": "G9-SIMULT:d8-D",
        "description": "Chose \\(13\\) and \\(15\\) do not break it, because a claim about any two odd numbers is settled by algebra and not by trying out one pair",
        "rootCause": "Simultaneous Equations Substitution Error — The verdict is sound, and the ground offered for it is not: algebra would be needed to establish the claim for every pair, while a disagreeing pair would overturn it with no algebra at all, so a pair tried out does count for something.",
        "remediation": "Here \\(13 + 15 = 28\\) and \\(13 × 15 = 195\\), so both halves hold and the pair keeps the claim intact."
      }
    ]
  },
  {
    "itemId": "d9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "The fifth postulate and its equivalent forms; what depends on it",
    "question": "Line CD is parallel to line AB, and R is a point on CD, so R is not on AB. How many lines through R are parallel to AB, and what settles it?",
    "options": [
      {
        "text": "Infinitely many: infinitely many straight lines can be drawn through R, and each of them runs alongside AB without ever being produced far enough to meet it, so each of them counts as a parallel to AB through R",
        "correct": false,
        "feedback": "Chose infinitely many, counting every line through R as a parallel. The count of lines through a point has been put in place of the count of parallels among them. Infinitely many lines do pass through R, and all but one of them cut AB; being produced far enough is not a matter of how long the drawing is, since the fifth postulate fixes that the crossing exists once the interior angles on one side fall short of two right angles.",
        "misconceptionId": "G9-COUNT:d9-A"
      },
      {
        "text": "Exactly one, and it is CD itself: CD passes through R and is parallel to AB, and the uniqueness in Playfair's form of the fifth postulate leaves room for no second one, so every other line through R meets AB somewhere",
        "correct": true,
        "feedback": "Correct. CD is already a line through R parallel to AB, so the count is at least one. Playfair's form of the fifth postulate allows no second parallel through a point, so the count is exactly one, and the line is CD itself. The consequence is that any other line drawn through R must cut AB, however distant the crossing."
      },
      {
        "text": "The number cannot be settled from the words alone: whether a line through R meets AB depends on how far R has been taken from AB, and unless that distance is given the count of parallels through R is open",
        "correct": false,
        "feedback": "Chose that the words do not settle it without the distance from R. The distance from R to AB is not needed. The configuration is pinned down by what is given: R lies on a line parallel to AB. Playfair's form answers the question for every such R at every distance, which is what makes it a postulate about the plane rather than about one picture.",
        "misconceptionId": "G9-WRONGQ:d9-C"
      },
      {
        "text": "More than one: CD is parallel to AB, and a second line through R drawn at an angle of less than \\(1\\) degree to CD also never meets AB, since the gap between the two widens far too slowly for them to cross",
        "correct": false,
        "feedback": "Chose more than one, on the strength of a slowly widening gap. The small-angle line is the case to test. Turning away from CD by any amount makes the interior angles on one side of a crossing line total less than two right angles, so that line meets AB. There is no smallest turn that escapes this, so CD is the only parallel through R.",
        "misconceptionId": "G9-INCOMPLETE:d9-D"
      }
    ],
    "backward": "Parallel lines and the angles a transversal makes with them, from Stage 9 (S9-Ch5).",
    "forward": "Chapter 14, where a parallelogram is built by taking a second parallel through a point and the angle facts that follow.",
    "misconceptions": [
      {
        "misconceptionId": "G9-COUNT:d9-A",
        "description": "Chose Infinitely many: infinitely many straight lines can be drawn through R, and each of them runs alongside AB without ever being produced far enough to meet it, so each of them counts as a parallel to AB through R",
        "rootCause": "Counting Off-By-One — Counting every line through R as a parallel.",
        "remediation": "The count of lines through a point has been put in place of the count of parallels among them. Infinitely many lines do pass through R, and all but one of them cut AB; being produced far enough is not a matter of how long the drawing is, since the fifth postulate fixes that the crossing exists once the interior angles on one side fall short of two right angles."
      },
      {
        "misconceptionId": "G9-WRONGQ:d9-C",
        "description": "Chose The number cannot be settled from the words alone: whether a line through R meets AB depends on how far R has been taken from AB, and unless that distance is given the count of parallels through R is open",
        "rootCause": "Wrong Value Reported — The distance from R to AB is not needed.",
        "remediation": "The configuration is pinned down by what is given: R lies on a line parallel to AB. Playfair's form answers the question for every such R at every distance, which is what makes it a postulate about the plane rather than about one picture."
      },
      {
        "misconceptionId": "G9-INCOMPLETE:d9-D",
        "description": "Chose More than one: CD is parallel to AB, and a second line through R drawn at an angle of less than \\(1\\) degree to CD also never meets AB, since the gap between the two widens far too slowly for them to cross",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — On the strength of a slowly widening gap.",
        "remediation": "The small-angle line is the case to test. Turning away from CD by any amount makes the interior angles on one side of a crossing line total less than two right angles, so that line meets AB. There is no smallest turn that escapes this, so CD is the only parallel through R."
      }
    ]
  },
  {
    "itemId": "d10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Inductive and deductive reasoning; theorems, conjectures and axioms",
    "question": "A class is asked to prove that the sum of any two odd numbers is even. Which of these would actually prove it?",
    "options": [
      {
        "text": "Set out the two odd numbers \\(7\\) and \\(9\\) as rows of dots, and show that their sum of \\(16\\) dots pairs off into \\(8\\) twos, since \\(2 × 8 = 16\\), which is a multiple of \\(2\\)",
        "correct": false,
        "feedback": "Chose the rows of \\(7\\) and \\(9\\) dots pairing into \\(8\\) twos, since \\(2 × 8 = 16\\). The dots settle the pair \\(7\\) and \\(9\\) and show nothing about any other pair; an arrangement can show why a general argument works, and to prove the claim these rows would have to stand for any odd numbers rather than for \\(7\\) and \\(9\\).",
        "misconceptionId": "G9-WRONGQ:d10-A"
      },
      {
        "text": "Add the two odd numbers \\(2471\\) and \\(6389\\) with care, reach the sum \\(8860\\), and check that \\(8860 = 2 × 4430\\), which is a multiple of \\(2\\)",
        "correct": false,
        "feedback": "Chose the single careful addition reaching \\(8860 = 2 × 4430\\). Care with one sum removes doubt about that sum only: \\(2471\\) and \\(6389\\) are two odd numbers out of endlessly many, and splitting \\(8860\\) into \\(2 × 4430\\) leaves the rest of the pairs untouched.",
        "misconceptionId": "G9-INCOMPLETE:d10-B"
      },
      {
        "text": "Add up \\(100\\) pairs of odd numbers chosen at random, from \\(3 + 5 = 8\\) and \\(11 + 13 = 24\\) to \\(97 + 99 = 196\\), and report that all \\(100\\) sums are multiples of \\(2\\)",
        "correct": false,
        "feedback": "Chose the \\(100\\) random pairs from \\(3 + 5 = 8\\) up to \\(97 + 99 = 196\\). A hundred sums that come out even are strong evidence and still only \\(100\\) pairs out of endlessly many; the claim is about every pair, so the argument has to say something that holds whatever the two odd numbers are.",
        "misconceptionId": "G9-SIMULT:d10-C"
      },
      {
        "text": "Write the two odd numbers as \\(2a + 1\\) and \\(2b + 1\\), where a and b are whole numbers; their sum is \\(2a + 2b + 2 = 2(a + b + 1)\\), which is a multiple of \\(2\\)",
        "correct": true,
        "feedback": "Correct. An odd number is one more than a multiple of \\(2\\), so the two numbers can be written \\(2a + 1\\) and \\(2b + 1\\); adding gives \\(2a + 2b + 2\\), and taking out the factor \\(2\\) gives \\(2(a + b + 1)\\), a multiple of \\(2\\) and so even. Because a and b stand for any whole numbers, every pair of odd numbers is covered at once."
      }
    ],
    "backward": "Writing an odd number as \\(2a + 1\\) and collecting like terms, from Chapter 2 (Ch2).",
    "forward": "Used wherever a claim about every number has to be argued with letters rather than checked with numbers.",
    "misconceptions": [
      {
        "misconceptionId": "G9-WRONGQ:d10-A",
        "description": "Chose Set out the two odd numbers \\(7\\) and \\(9\\) as rows of dots, and show that their sum of \\(16\\) dots pairs off into \\(8\\) twos, since \\(2 × 8 = 16\\), which is a multiple of \\(2\\)",
        "rootCause": "Wrong Value Reported — Since \\(2 × 8 = 16\\).",
        "remediation": "The dots settle the pair \\(7\\) and \\(9\\) and show nothing about any other pair; an arrangement can show why a general argument works, and to prove the claim these rows would have to stand for any odd numbers rather than for \\(7\\) and \\(9\\)."
      },
      {
        "misconceptionId": "G9-INCOMPLETE:d10-B",
        "description": "Chose Add the two odd numbers \\(2471\\) and \\(6389\\) with care, reach the sum \\(8860\\), and check that \\(8860 = 2 × 4430\\), which is a multiple of \\(2\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Care with one sum removes doubt about that sum only: \\(2471\\) and \\(6389\\) are two odd numbers out of endlessly many, and splitting \\(8860\\) into \\(2 × 4430\\) leaves the rest of the pairs untouched.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G9-SIMULT:d10-C",
        "description": "Chose Add up \\(100\\) pairs of odd numbers chosen at random, from \\(3 + 5 = 8\\) and \\(11 + 13 = 24\\) to \\(97 + 99 = 196\\), and report that all \\(100\\) sums are multiples of \\(2\\)",
        "rootCause": "Simultaneous Equations Substitution Error — A hundred sums that come out even are strong evidence and still only \\(100\\) pairs out of endlessly many; the claim is about every pair, so the argument has to say something that holds whatever the two odd numbers are.",
        "remediation": "Substitute each x into the same original equation and check the pair satisfies both equations."
      }
    ]
  },
  {
    "itemId": "d11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Statements: always true, sometimes true, false; quantifiers, converse, contrapositive",
    "question": "A fraction lies somewhere between \\(\\frac{2}{5}\\) and \\(\\frac{3}{5}\\). Must it be greater than \\(\\frac{1}{2}\\)? Decide whether that is always true, sometimes true or false, and name the pair of fractions that settles it.",
    "options": [
      {
        "text": "Sometimes true: \\(\\frac{11}{20}\\) lies between \\(\\frac{2}{5}\\) and \\(\\frac{3}{5}\\) and is greater than \\(\\frac{1}{2}\\), while \\(\\frac{9}{20}\\) also lies between them and is less than \\(\\frac{1}{2}\\)",
        "correct": true,
        "feedback": "Correct. Writing all of them in twentieths gives \\(\\frac{2}{5} = \\frac{8}{20}\\), \\(\\frac{3}{5} = \\frac{12}{20}\\) and \\(\\frac{1}{2} = \\frac{10}{20}\\); \\(\\frac{11}{20}\\) lies between \\(\\frac{8}{20}\\) and \\(\\frac{12}{20}\\) and above \\(\\frac{10}{20}\\), so the claim holds there, and \\(\\frac{9}{20}\\) also lies between \\(\\frac{8}{20}\\) and \\(\\frac{12}{20}\\) but below \\(\\frac{10}{20}\\), so the claim fails there — a case each way, which is what makes it sometimes true."
      },
      {
        "text": "Always true: \\(\\frac{11}{20}\\) lies between \\(\\frac{2}{5}\\) and \\(\\frac{3}{5}\\), and \\(\\frac{11}{20}\\) is greater than \\(\\frac{1}{2}\\)",
        "correct": false,
        "feedback": "Chose Always true: \\(\\frac{11}{20}\\) lies between \\(\\frac{2}{5}\\) and \\(\\frac{3}{5}\\), and \\(\\frac{11}{20}\\) is greater than \\(\\frac{1}{2}\\). Over twentieths, \\(\\frac{2}{5} = \\frac{8}{20}\\) and \\(\\frac{3}{5} = \\frac{12}{20}\\), so \\(\\frac{11}{20}\\) is inside the range, and \\(\\frac{11}{20}\\) is above \\(\\frac{10}{20}\\) — that is one case that works, and 'always' is a claim about every fraction in the range, with \\(\\frac{9}{20}\\) inside it as well.",
        "misconceptionId": "G9-OTHER:d11-B"
      },
      {
        "text": "False: \\(\\frac{9}{20}\\) lies between \\(\\frac{2}{5}\\) and \\(\\frac{3}{5}\\), and \\(\\frac{9}{20}\\) is less than \\(\\frac{1}{2}\\)",
        "correct": false,
        "feedback": "Chose False: \\(\\frac{9}{20}\\) lies between \\(\\frac{2}{5}\\) and \\(\\frac{3}{5}\\), and \\(\\frac{9}{20}\\) is less than \\(\\frac{1}{2}\\). \\(\\frac{9}{20}\\) is inside the range, since \\(\\frac{8}{20}\\) is less than \\(\\frac{9}{20}\\), and it is below \\(\\frac{10}{20}\\), so it does break 'always' — but 'false' says that no fraction in the range is above \\(\\frac{1}{2}\\), and \\(\\frac{11}{20}\\) is above it.",
        "misconceptionId": "G9-OTHER:d11-C"
      },
      {
        "text": "Sometimes true: \\(\\frac{11}{20}\\) lies between \\(\\frac{2}{5}\\) and \\(\\frac{3}{5}\\) and is greater than \\(\\frac{1}{2}\\), while \\(\\frac{7}{20}\\) is less than \\(\\frac{1}{2}\\)",
        "correct": false,
        "feedback": "Chose Sometimes true: \\(\\frac{11}{20}\\) lies between \\(\\frac{2}{5}\\) and \\(\\frac{3}{5}\\) and is greater than \\(\\frac{1}{2}\\), while \\(\\frac{7}{20}\\) is less than \\(\\frac{1}{2}\\). The verdict is right and \\(\\frac{11}{20}\\) is the right working case, but \\(\\frac{7}{20}\\) is below \\(\\frac{8}{20}\\), so it lies outside the range the question is about; the failing case has to be a fraction between \\(\\frac{2}{5}\\) and \\(\\frac{3}{5}\\), such as \\(\\frac{9}{20}\\).",
        "misconceptionId": "G9-OTHER:d11-D"
      }
    ],
    "backward": "Writing fractions over a common denominator to compare them, from Chapter 3 (Ch3).",
    "forward": "The later work where the range a claim is made over has to be fixed before the claim is used.",
    "misconceptions": [
      {
        "misconceptionId": "G9-OTHER:d11-B",
        "description": "Chose Always true: \\(\\frac{11}{20}\\) lies between \\(\\frac{2}{5}\\) and \\(\\frac{3}{5}\\), and \\(\\frac{11}{20}\\) is greater than \\(\\frac{1}{2}\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — Over twentieths, \\(\\frac{2}{5} = \\frac{8}{20}\\) and \\(\\frac{3}{5} = \\frac{12}{20}\\), so \\(\\frac{11}{20}\\) is inside the range, and \\(\\frac{11}{20}\\) is above \\(\\frac{10}{20}\\) — that is one case that works, and 'always' is a claim about every fraction in the range, with \\(\\frac{9}{20}\\) inside it as well.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G9-OTHER:d11-C",
        "description": "Chose False: \\(\\frac{9}{20}\\) lies between \\(\\frac{2}{5}\\) and \\(\\frac{3}{5}\\), and \\(\\frac{9}{20}\\) is less than \\(\\frac{1}{2}\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — \\(\\frac{9}{20}\\) is inside the range, since \\(\\frac{8}{20}\\) is less than \\(\\frac{9}{20}\\), and it is below \\(\\frac{10}{20}\\), so it does break 'always' — but 'false' says that no fraction in the range is above \\(\\frac{1}{2}\\), and \\(\\frac{11}{20}\\) is above it.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G9-OTHER:d11-D",
        "description": "Chose Sometimes true: \\(\\frac{11}{20}\\) lies between \\(\\frac{2}{5}\\) and \\(\\frac{3}{5}\\) and is greater than \\(\\frac{1}{2}\\), while \\(\\frac{7}{20}\\) is less than \\(\\frac{1}{2}\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — The verdict is right and \\(\\frac{11}{20}\\) is the right working case, but \\(\\frac{7}{20}\\) is below \\(\\frac{8}{20}\\), so it lies outside the range the question is about; the failing case has to be a fraction between \\(\\frac{2}{5}\\) and \\(\\frac{3}{5}\\), such as \\(\\frac{9}{20}\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "d12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Checking a short proof",
    "question": "Given: Four rays OA, OB, OC and OD leave the point O in that order round O, and angle AOC = angle BOD. A student proves that angle AOB = angle COD: \\((1)\\) angle AOC = angle AOB + angle BOC, because OB lies between OA and OC. \\((2)\\) angle BOD = angle BOC + angle COD, because OC lies between OB and OD. \\((3)\\) angle AOB + angle BOC = angle BOC + angle COD, because angle AOC = angle BOD is given, and equals may be put in place of equals. \\((4)\\) angle AOB = angle COD. Which reason belongs at line \\((4)\\)?",
    "options": [
      {
        "text": "By the definition of adjacent angles, angle AOB and angle BOC share the ray OB, and angles sharing a ray may be joined",
        "correct": false,
        "feedback": "Chose the adjacent-angle definition. The two angles do share the ray OB, and that is what let line \\((1)\\) break angle AOC into two parts; a definition of this kind cannot license the removal of an angle from both sides of an equality, which is the move line \\((4)\\) makes.",
        "misconceptionId": "G9-RATIO:d12-A"
      },
      {
        "text": "Angle AOB = angle COD, so the two sums in line \\((3)\\) have to agree once angle BOC is taken out of each of them",
        "correct": false,
        "feedback": "Chose angle AOB = angle COD as the reason. That equality is the conclusion the proof was set, and line \\((4)\\) is where it is reached; offering it as the reason makes the final line support itself.",
        "misconceptionId": "G9-OTHER:d12-B"
      },
      {
        "text": "Angle BOC is taken from each of the two equal sums in line \\((3)\\), and if equals are taken from equals the remainders are equal",
        "correct": true,
        "feedback": "Correct. Line \\((3)\\) is one equality between two sums, and angle BOC appears in both of them. Taking that same angle away from each side leaves angle AOB on the left and angle COD on the right, and equals taken from equals leave equals, so the two remainders are equal."
      },
      {
        "text": "Angle AOC = angle BOD is given, and equals may be put in place of equals, as lines \\((1)\\) and \\((2)\\) already did at line \\((3)\\)",
        "correct": false,
        "feedback": "Chose the given about angle AOC and angle BOD. That reason is already in place one line earlier: it is how line \\((3)\\) was obtained from lines \\((1)\\) and \\((2)\\). Line \\((4)\\) is a step past it and needs the reason for dropping angle BOC.",
        "misconceptionId": "G9-OTHER:d12-D"
      }
    ],
    "backward": "Adding and subtracting angles at a point, from Stage 9 (S9-Ch5).",
    "forward": "Proofs about parallelograms, where equal pieces are taken from equal wholes to compare what is left.",
    "misconceptions": [
      {
        "misconceptionId": "G9-RATIO:d12-A",
        "description": "Chose By the definition of adjacent angles, angle AOB and angle BOC share the ray OB, and angles sharing a ray may be joined",
        "rootCause": "Ratio Parts or Order Mixed Up — The two angles do share the ray OB, and that is what let line \\((1)\\) break angle AOC into two parts; a definition of this kind cannot license the removal of an angle from both sides of an equality, which is the move line \\((4)\\) makes.",
        "remediation": "Add the ratio parts to find one share, and keep the order of the ratio the same as the order in the question."
      },
      {
        "misconceptionId": "G9-OTHER:d12-B",
        "description": "Chose Angle AOB = angle COD, so the two sums in line \\((3)\\) have to agree once angle BOC is taken out of each of them",
        "rootCause": "Not Yet Grouped (Grade 9) — That equality is the conclusion the proof was set, and line \\((4)\\) is where it is reached; offering it as the reason makes the final line support itself.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G9-OTHER:d12-D",
        "description": "Chose Angle AOC = angle BOD is given, and equals may be put in place of equals, as lines \\((1)\\) and \\((2)\\) already did at line \\((3)\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — That reason is already in place one line earlier: it is how line \\((3)\\) was obtained from lines \\((1)\\) and \\((2)\\).",
        "remediation": "Line \\((4)\\) is a step past it and needs the reason for dropping angle BOC."
      }
    ]
  },
  {
    "itemId": "d13",
    "order": 13,
    "cluster": "C6",
    "clusterName": "Checking a short proof",
    "question": "Given: in triangle ABC, AB = AC, and D is the midpoint of BC. A student writes: \\((1)\\) BD = DC, because D is the midpoint of BC. \\((2)\\) AB = AC, which is given. \\((3)\\) AD is a side of both triangle ABD and triangle ACD, because D lies on BC. \\((4)\\) So the sides of triangle ABD match the sides of triangle ACD in length, pair by pair. Which line only repeats something the question has already given, so that \"given\" is the whole of its reason?",
    "options": [
      {
        "text": "Line \\((2)\\), which repeats the given AB = AC exactly as the question states it",
        "correct": true,
        "feedback": "Correct. Set each line beside the \"Given\". Lines \\((1)\\) and \\((3)\\) each draw something further out of the midpoint given, and line \\((4)\\) is drawn from the three above it; line \\((2)\\) says AB = AC, which is the given word for word, so there is nothing to justify and \"given\" is its whole reason."
      },
      {
        "text": "Line \\((1)\\), which puts the given that D is the midpoint of BC into other words",
        "correct": false,
        "feedback": "Chose line \\((1)\\). A deduction was read as a restatement. The question gives that D is the midpoint of BC; that BD = DC follows from what a midpoint is, so line \\((1)\\) draws something new out of the given and is right to name its reason.",
        "misconceptionId": "G9-TURNING:d13-B"
      },
      {
        "text": "Line \\((3)\\), which leans on the midpoint given a second time and so adds nothing that needs a reason of its own",
        "correct": false,
        "feedback": "Chose line \\((3)\\). The line was seen to lean on a given already used, and that was taken to make it a repetition. Line \\((3)\\) gets something new from that given — that D lies on BC, so AD runs to a point of BC and belongs to both triangles — and a line that draws a new conclusion needs its reason stated.",
        "misconceptionId": "G9-AREA:d13-C"
      },
      {
        "text": "Line \\((4)\\), which is the conclusion the argument was aiming at from the start",
        "correct": false,
        "feedback": "Chose line \\((4)\\). The conclusion was treated as beyond challenge because it is where the argument was heading. Line \\((4)\\) is the line that most needs its reason: it rests on the three lines above it, and being an argument's goal gives a line no standing of its own.",
        "misconceptionId": "G9-OTHER:d13-D"
      }
    ],
    "backward": "Reading a midpoint as two equal parts of a segment, from Stage 9 (S9-Ch5).",
    "forward": "Chapter 13, where a proof is set out line by line and every line but the givens carries a reason.",
    "misconceptions": [
      {
        "misconceptionId": "G9-TURNING:d13-B",
        "description": "Chose Line \\((1)\\), which puts the given that D is the midpoint of BC into other words",
        "rootCause": "Turning Point Misidentified on a Graph — A deduction was read as a restatement.",
        "remediation": "The question gives that D is the midpoint of BC; that BD = DC follows from what a midpoint is, so line \\((1)\\) draws something new out of the given and is right to name its reason."
      },
      {
        "misconceptionId": "G9-AREA:d13-C",
        "description": "Chose Line \\((3)\\), which leans on the midpoint given a second time and so adds nothing that needs a reason of its own",
        "rootCause": "Area Under a Graph Taken as the Wrong Shape — The line was seen to lean on a given already used, and that was taken to make it a repetition.",
        "remediation": "Line \\((3)\\) gets something new from that given — that D lies on BC, so AD runs to a point of BC and belongs to both triangles — and a line that draws a new conclusion needs its reason stated."
      },
      {
        "misconceptionId": "G9-OTHER:d13-D",
        "description": "Chose Line \\((4)\\), which is the conclusion the argument was aiming at from the start",
        "rootCause": "Not Yet Grouped (Grade 9) — The conclusion was treated as beyond challenge because it is where the argument was heading.",
        "remediation": "Line \\((4)\\) is the line that most needs its reason: it rests on the three lines above it, and being an argument's goal gives a line no standing of its own."
      }
    ]
  },
  {
    "itemId": "d14",
    "order": 14,
    "cluster": "C4",
    "clusterName": "Verifying statements and finding counterexamples",
    "question": "\"For every natural number \\(n\\), the square root of \\(n^{2}\\) is \\(n\\).\" That is true. The claim is now made for every integer \\(n\\). Which value breaks it?",
    "options": [
      {
        "text": "\\(n = 9\\), because the square root of \\(9^{2}\\) is \\(9\\), and the claim should have said that the square root of \\(n^{2}\\) is never negative",
        "correct": false,
        "feedback": "Chose \\(n = 9\\), because the square root of \\(9^{2}\\) is \\(9\\), and the claim should have said that the square root of \\(n^{2}\\) is never negative. The working on \\(9\\) is right and \\(9\\) is a natural number, so it is a case the claim already covers and passes. Altering the claim into one this value fits leaves the printed claim untested.",
        "misconceptionId": "G9-NUMSET:d14-A"
      },
      {
        "text": "\\(n = 0\\), because the square root of \\(0^{2}\\) has no value that can be set against \\(0\\)",
        "correct": false,
        "feedback": "Chose \\(n = 0\\), because the square root of \\(0^{2}\\) has no value that can be set against \\(0\\). There is a value: \\(0^{2}\\) is \\(0\\), and the square root of \\(0\\) is \\(0\\). That is equal to \\(n\\), so \\(n = 0\\) is one of the cases the claim gets right, and an integer where the claim holds cannot be the one that breaks it.",
        "misconceptionId": "G9-OTHER:d14-B"
      },
      {
        "text": "\\(n = −5\\), because \\((−5)^{2} = 25\\) and the square root of \\(25\\) is \\(5\\), and \\(5\\) is not equal to \\(−5\\)",
        "correct": true,
        "feedback": "Correct. For a natural number, squaring and then taking the square root returns the number you started with. Squaring destroys a minus sign, and the square root is taken as positive, so for a negative integer the two operations do not undo each other: \\((−5)^{2} = 25\\), the square root of \\(25\\) is \\(5\\), and \\(5\\) is not \\(−5\\). So \\(n = −5\\) breaks the claim."
      },
      {
        "text": "\\(n = −\\frac{1}{2}\\), because \\((−\\frac{1}{2})^{2} = \\frac{1}{4}\\) and the square root of \\(\\frac{1}{4}\\) is \\(\\frac{1}{2}\\), and \\(\\frac{1}{2}\\) is not equal to \\(−\\frac{1}{2}\\)",
        "correct": false,
        "feedback": "Chose \\(n = −\\frac{1}{2}\\), because \\((−\\frac{1}{2})^{2} = \\frac{1}{4}\\) and the square root of \\(\\frac{1}{4}\\) is \\(\\frac{1}{2}\\), and \\(\\frac{1}{2}\\) is not equal to \\(−\\frac{1}{2}\\). Every step of this is correct, and \\(−\\frac{1}{2}\\) is not an integer, so it lies outside the domain the claim was restated for. A negative whole number does the same job and stays inside it.",
        "misconceptionId": "G9-NUMSET:d14-D"
      }
    ],
    "backward": "Squares and square roots of integers, from Chapter 1 (Ch1).",
    "forward": "The later work where an identity that holds over the whole numbers has to be restated before it is used over the integers.",
    "misconceptions": [
      {
        "misconceptionId": "G9-NUMSET:d14-A",
        "description": "Chose \\(n = 9\\), because the square root of \\(9^{2}\\) is \\(9\\), and the claim should have said that the square root of \\(n^{2}\\) is never negative",
        "rootCause": "Number Set Classification Confused — The working on \\(9\\) is right and \\(9\\) is a natural number, so it is a case the claim already covers and passes.",
        "remediation": "Altering the claim into one this value fits leaves the printed claim untested."
      },
      {
        "misconceptionId": "G9-OTHER:d14-B",
        "description": "Chose \\(n = 0\\), because the square root of \\(0^{2}\\) has no value that can be set against \\(0\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — There is a value: \\(0^{2}\\) is \\(0\\), and the square root of \\(0\\) is \\(0\\).",
        "remediation": "That is equal to \\(n\\), so \\(n = 0\\) is one of the cases the claim gets right, and an integer where the claim holds cannot be the one that breaks it."
      },
      {
        "misconceptionId": "G9-NUMSET:d14-D",
        "description": "Chose \\(n = −\\frac{1}{2}\\), because \\((−\\frac{1}{2})^{2} = \\frac{1}{4}\\) and the square root of \\(\\frac{1}{4}\\) is \\(\\frac{1}{2}\\), and \\(\\frac{1}{2}\\) is not equal to \\(−\\frac{1}{2}\\)",
        "rootCause": "Number Set Classification Confused — Every step of this is correct, and \\(−\\frac{1}{2}\\) is not an integer, so it lies outside the domain the claim was restated for.",
        "remediation": "A negative whole number does the same job and stays inside it."
      }
    ]
  },
  {
    "itemId": "d15",
    "order": 15,
    "cluster": "C2",
    "clusterName": "The fifth postulate and its equivalent forms; what depends on it",
    "question": "Euclid proves the first \\(28\\) propositions of Book I without the fifth postulate, and Proposition \\(29\\) is the first in which he uses it. Four statements about the exterior angle of a triangle are set out below, each with a claim that it needs the fifth postulate. Which claim is correct?",
    "options": [
      {
        "text": "\"An exterior angle of a triangle is greater than either of the two interior opposite angles\" needs the fifth postulate, because the inequality is carried from one part of the figure to the other by the parallel-line angle facts",
        "correct": false,
        "feedback": "Chose the inequality, carried across by parallel-line facts. This is Euclid's Proposition \\(16\\), which stands inside the first \\(28\\), so it is proved before the fifth postulate is ever used, and its proof calls on no angle fact about parallels at all; on a saddle-shaped surface, where the fifth postulate fails while Euclid's other four hold, the inequality holds exactly as it does in the plane. What waits on the fifth is not the comparison but the exact value: that the exterior angle comes to the two interior opposite angles added together.",
        "misconceptionId": "G9-INEQUALITY:d15-A"
      },
      {
        "text": "\"An exterior angle of a triangle is equal to the sum of the two interior opposite angles\" needs the fifth postulate, because the equality is reached through the angles at a line parallel to the opposite side",
        "correct": true,
        "feedback": "Correct. The equality is proved by drawing, through the vertex, a line parallel to the opposite side, and then reading off the equal alternate angles and the equal corresponding angles at those parallels. The angle facts at parallel lines are Proposition \\(29\\), the first proposition for which the fifth postulate is needed, so the equality rests on the fifth."
      },
      {
        "text": "\"If two exterior angles of a triangle are each equal to the same angle, then they are equal to one another\" needs the fifth postulate, because two angles can only be compared once their sizes are fixed",
        "correct": false,
        "feedback": "Chose the statement about two angles equal to the same angle. That is Euclid's first common notion, that things equal to the same thing are equal to one another, applied here to angles. A common notion is taken as given before any postulate is used, and it says nothing about the sizes of the angles, only that two angles matching a third match each other.",
        "misconceptionId": "G9-INCOMPLETE:d15-C"
      },
      {
        "text": "\"An exterior angle of a triangle and the interior angle next to it together make two right angles\" needs the fifth postulate, because the exterior angle lies outside the triangle, and the fifth reaches angles outside a figure",
        "correct": false,
        "feedback": "Chose the statement about the straight angle, on the ground that the exterior angle lies outside. The side of the triangle is produced into a straight line, and the two angles on one side of a straight line at a point on it make two right angles. Being outside the triangle is not what decides the matter: that total holds from what an exterior angle is and from the fact about a straight line, with no postulate about parallels entering.",
        "misconceptionId": "G9-AREA:d15-D"
      }
    ],
    "backward": "Equal alternate and corresponding angles at a pair of parallel lines, from Stage 9 (S9-Ch5).",
    "forward": "Chapter 12, where the exterior angle of a triangle is used as a step with its reason attached.",
    "misconceptions": [
      {
        "misconceptionId": "G9-INEQUALITY:d15-A",
        "description": "Chose \"An exterior angle of a triangle is greater than either of the two interior opposite angles\" needs the fifth postulate, because the inequality is carried from one part of the figure to the other by the parallel-line angle facts",
        "rootCause": "Inequality Direction Reversed — Carried across by parallel-line facts.",
        "remediation": "This is Euclid's Proposition \\(16\\), which stands inside the first \\(28\\), so it is proved before the fifth postulate is ever used, and its proof calls on no angle fact about parallels at all; on a saddle-shaped surface, where the fifth postulate fails while Euclid's other four hold, the inequality holds exactly as it does in the plane. What waits on the fifth is not the comparison but the exact value: that the exterior angle comes to the two interior opposite angles added together."
      },
      {
        "misconceptionId": "G9-INCOMPLETE:d15-C",
        "description": "Chose \"If two exterior angles of a triangle are each equal to the same angle, then they are equal to one another\" needs the fifth postulate, because two angles can only be compared once their sizes are fixed",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — That is Euclid's first common notion, that things equal to the same thing are equal to one another, applied here to angles.",
        "remediation": "A common notion is taken as given before any postulate is used, and it says nothing about the sizes of the angles, only that two angles matching a third match each other."
      },
      {
        "misconceptionId": "G9-AREA:d15-D",
        "description": "Chose \"An exterior angle of a triangle and the interior angle next to it together make two right angles\" needs the fifth postulate, because the exterior angle lies outside the triangle, and the fifth reaches angles outside a figure",
        "rootCause": "Area Under a Graph Taken as the Wrong Shape — On the ground that the exterior angle lies outside.",
        "remediation": "The side of the triangle is produced into a straight line, and the two angles on one side of a straight line at a point on it make two right angles. Being outside the triangle is not what decides the matter: that total holds from what an exterior angle is and from the fact about a straight line, with no postulate about parallels entering."
      }
    ]
  },
  {
    "itemId": "d16",
    "order": 16,
    "cluster": "C5",
    "clusterName": "Inductive and deductive reasoning; theorems, conjectures and axioms",
    "question": "The odd numbers are taken in blocks: the first block is \\(1\\); the next two are \\(3\\) and \\(5\\); the next three are \\(7\\), \\(9\\) and \\(11\\); the next four are \\(13\\), \\(15\\), \\(17\\) and \\(19\\). The block totals are \\(1\\), \\(8\\), \\(27\\) and \\(64\\). Two rules are offered: the total of block \\(n\\) is \\(n^{3}\\), or the total of block \\(n\\) is \\(6n^{2} − 11n + 6\\). Which rule fits all four totals, and what status does it have?",
    "options": [
      {
        "text": "The four totals \\(1\\), \\(8\\), \\(27\\) and \\(64\\) are all the rule there is: they belong to blocks \\(1\\) to \\(4\\), and nothing at all is claimed about block \\(5\\) or the blocks after it",
        "correct": false,
        "feedback": "Chose the four totals as the whole of the rule. A rule that lists only the cases already added up predicts nothing, so nothing could ever disagree with it, and that also makes it useless: the four totals do point somewhere for block \\(5\\), and testing that is how a conjecture earns its keep.",
        "misconceptionId": "G9-INCOMPLETE:d16-A"
      },
      {
        "text": "The rule \\(6n^{2} − 11n + 6\\) fits all four totals, giving \\(1\\), \\(8\\) and \\(27\\) for blocks \\(1\\) to \\(3\\), and it is a conjecture, since only four blocks have been added up",
        "correct": false,
        "feedback": "Chose \\(6n^{2} − 11n + 6\\). It agrees with the first three totals, which is why it is worth trying, and at block \\(4\\) it gives \\(6 × 16 − 11 × 4 + 6 = 96 − 44 + 6 = 58\\) against the total of \\(64\\). A rule has to be checked against every term given, not against the first few.",
        "misconceptionId": "G9-PARTIAL:d16-B"
      },
      {
        "text": "The rule \\(n^{3}\\) fits all four totals, from \\(1^{3} = 1\\) to \\(4^{3} = 64\\), and it is a theorem of this chapter, so no proof of it is needed for block \\(5\\)",
        "correct": false,
        "feedback": "Chose \\(n^{3}\\) as a theorem of this chapter on the strength of \\(1^{3} = 1\\) up to \\(4^{3} = 64\\). Appearing in a chapter does not supply a rule with a proof, and neither do four cubes that match; what is on the page here is four block totals, while a theorem needs an argument showing why block \\(n\\) must total \\(n^{3}\\).",
        "misconceptionId": "G9-OTHER:d16-C"
      },
      {
        "text": "The rule \\(n^{3}\\) fits all four totals, and it is a conjecture: four blocks agree with it, and nothing here proves it for block \\(5\\) or any block after that",
        "correct": true,
        "feedback": "Correct. Try \\(n^{3}\\) on each block: \\(1^{3} = 1\\), \\(2^{3} = 8\\), \\(3^{3} = 27\\) and \\(4^{3} = 64\\), so it fits all four. Try the quadratic: it gives \\(1\\), \\(8\\) and \\(27\\) for the first three blocks and \\(6 × 16 − 11 × 4 + 6 = 58\\) for the fourth, where the total is \\(64\\), so it is out. A rule that survives four blocks is a conjecture about the blocks nobody has added up."
      }
    ],
    "backward": "Substituting a whole number into an expression such as \\(6n^{2} − 11n + 6\\), from Chapter 2 (Ch2).",
    "forward": "Needed wherever two rival rules have to be separated before either can be proved.",
    "misconceptions": [
      {
        "misconceptionId": "G9-INCOMPLETE:d16-A",
        "description": "Chose The four totals \\(1\\), \\(8\\), \\(27\\) and \\(64\\) are all the rule there is: they belong to blocks \\(1\\) to \\(4\\), and nothing at all is claimed about block \\(5\\) or the blocks after it",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — A rule that lists only the cases already added up predicts nothing, so nothing could ever disagree with it, and that also makes it useless: the four totals do point somewhere for block \\(5\\), and testing that is how a conjecture earns its keep.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G9-PARTIAL:d16-B",
        "description": "Chose The rule \\(6n^{2} − 11n + 6\\) fits all four totals, giving \\(1\\), \\(8\\) and \\(27\\) for blocks \\(1\\) to \\(3\\), and it is a conjecture, since only four blocks have been added up",
        "rootCause": "Partial Operation Applied (Brackets Not Respected) — It agrees with the first three totals, which is why it is worth trying, and at block \\(4\\) it gives \\(6 × 16 − 11 × 4 + 6 = 96 − 44 + 6 = 58\\) against the total of \\(64\\).",
        "remediation": "A rule has to be checked against every term given, not against the first few."
      },
      {
        "misconceptionId": "G9-OTHER:d16-C",
        "description": "Chose The rule \\(n^{3}\\) fits all four totals, from \\(1^{3} = 1\\) to \\(4^{3} = 64\\), and it is a theorem of this chapter, so no proof of it is needed for block \\(5\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — Appearing in a chapter does not supply a rule with a proof, and neither do four cubes that match; what is on the page here is four block totals, while a theorem needs an argument showing why block \\(n\\) must total \\(n^{3}\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "d17",
    "order": 17,
    "cluster": "C3",
    "clusterName": "Statements: always true, sometimes true, false; quantifiers, converse, contrapositive",
    "question": "Meena says that some triangle has two equal angles together with an angle of \\(120\\)° and an angle of \\(50\\)°. Which statement denies what Meena says?",
    "options": [
      {
        "text": "No quadrilateral has two equal angles together with an angle of \\(120\\)° and an angle of \\(50\\)° — the other two angles of such a quadrilateral would total \\(190\\)°",
        "correct": false,
        "feedback": "Chose No quadrilateral has two equal angles together with an angle of \\(120\\)° and an angle of \\(50\\)° — the other two angles of such a quadrilateral would total \\(190\\)°. The subtraction is right, since the four angles of a quadrilateral total \\(360\\)° and \\(360\\)° − \\(170\\)° = \\(190\\)°, but Meena spoke about triangles; a denial has to contradict her on the figures she named, not on a different kind of figure.",
        "misconceptionId": "G9-AREA:d17-A"
      },
      {
        "text": "It is not the case that no triangle has two equal angles together with an angle of \\(120\\)° and an angle of \\(50\\)° — the third angle would be \\(10\\)°",
        "correct": false,
        "feedback": "Chose It is not the case that no triangle has two equal angles together with an angle of \\(120\\)° and an angle of \\(50\\)° — the third angle would be \\(10\\)°. The third angle is \\(10\\)°, and the two negatives in 'it is not the case that no triangle' undo one another, so the sentence says that such a triangle does exist — which is Meena's own claim, agreeing with her instead of denying her.",
        "misconceptionId": "G9-REARRANGE:d17-B"
      },
      {
        "text": "No triangle has two equal angles together with an angle of \\(120\\)° and an angle of \\(50\\)° — the third angle would be \\(10\\)°, and no two of \\(120\\)°, \\(50\\)° and \\(10\\)° are equal",
        "correct": true,
        "feedback": "Correct. A triangle with an angle of \\(120\\)° and an angle of \\(50\\)° has \\(180\\)° − \\(170\\)° = \\(10\\)° left for its third angle, and \\(120\\)°, \\(50\\)° and \\(10\\)° are three different sizes, so no two angles of such a triangle are equal; Meena says some triangle does all three things at once, so the denial is that no triangle does."
      },
      {
        "text": "Every triangle that has no angle of \\(120\\)° and no angle of \\(50\\)° has no two equal angles — the angles \\(80\\)°, \\(55\\)° and \\(45\\)° are an example, since those three angles total \\(180\\)°",
        "correct": false,
        "feedback": "Chose Every triangle that has no angle of \\(120\\)° and no angle of \\(50\\)° has no two equal angles — the angles \\(80\\)°, \\(55\\)° and \\(45\\)° are an example, since those three angles total \\(180\\)°. The three angles do total \\(180\\)°, so that triangle fits the sentence, which is Meena's claim turned round with both halves negated; a triangle of \\(60\\)°, \\(60\\)° and \\(60\\)° fits its front half and breaks its back half, and either way it says nothing about what Meena claimed.",
        "misconceptionId": "G9-ROUND:d17-D"
      }
    ],
    "backward": "The three angles of a triangle total \\(180\\)°, from earlier years.",
    "forward": "The angle reasoning of Chapter 12 (Ch12), where each step has to say which fact it rests on.",
    "misconceptions": [
      {
        "misconceptionId": "G9-AREA:d17-A",
        "description": "Chose No quadrilateral has two equal angles together with an angle of \\(120\\)° and an angle of \\(50\\)° — the other two angles of such a quadrilateral would total \\(190\\)°",
        "rootCause": "Area Under a Graph Taken as the Wrong Shape — The subtraction is right, since the four angles of a quadrilateral total \\(360\\)° and \\(360\\)° − \\(170\\)° = \\(190\\)°, but Meena spoke about triangles; a denial has to contradict her on the figures she named, not on a different kind of figure.",
        "remediation": "Split the area under a speed-time graph into rectangles and triangles (½ × base × height), and stop at the time asked for."
      },
      {
        "misconceptionId": "G9-REARRANGE:d17-B",
        "description": "Chose It is not the case that no triangle has two equal angles together with an angle of \\(120\\)° and an angle of \\(50\\)° — the third angle would be \\(10\\)°",
        "rootCause": "Inverse Operations Applied in Wrong Order — The third angle is \\(10\\)°, and the two negatives in 'it is not the case that no triangle' undo one another, so the sentence says that such a triangle does exist — which is Meena's own claim, agreeing with her instead of denying her.",
        "remediation": "To change the subject, undo the operations in reverse order, doing the same to both sides each time."
      },
      {
        "misconceptionId": "G9-ROUND:d17-D",
        "description": "Chose Every triangle that has no angle of \\(120\\)° and no angle of \\(50\\)° has no two equal angles — the angles \\(80\\)°, \\(55\\)° and \\(45\\)° are an example, since those three angles total \\(180\\)°",
        "rootCause": "Rounding or Significant Figures Error — The three angles do total \\(180\\)°, so that triangle fits the sentence, which is Meena's claim turned round with both halves negated; a triangle of \\(60\\)°, \\(60\\)° and \\(60\\)° fits its front half and breaks its back half, and either way it says nothing about what Meena claimed.",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      }
    ]
  },
  {
    "itemId": "d18",
    "order": 18,
    "cluster": "C6",
    "clusterName": "Checking a short proof",
    "question": "Given: a and b are whole numbers, a is a multiple of \\(3\\), and \\(a + b\\) is a multiple of \\(3\\). A student sets out to prove that b is a multiple of \\(3\\), and argues: \\((1)\\) \\(a = 3p\\) for some whole number \\(p\\), since a is a multiple of \\(3\\). \\((2)\\) \\(a + b = 3q\\) for some whole number \\(q\\), since \\(a + b\\) is a multiple of \\(3\\). \\((3)\\) \\(b = (a + b) − a = 3q − 3p\\), by lines \\((2)\\) and \\((1)\\). \\((4)\\) Write \\(b = 3r\\), since b is a multiple of \\(3\\); then \\(3r = 3q − 3p\\), which is what line \\((3)\\) says. \\((5)\\) So b is a multiple of \\(3\\). At which line does the argument take as a premise the very thing it was asked to prove, and in what form?",
    "options": [
      {
        "text": "Line \\(4\\), which writes \\(b = 3r\\) before any line has shown it, so the divisibility of b that the proof still owes goes in as a premise",
        "correct": true,
        "feedback": "Correct. What the proof owes is that b is a multiple of \\(3\\). Line \\((3)\\) has already delivered \\(b = 3q − 3p\\), and taking the factor \\(3\\) out of that would finish the proof honestly. Line \\((4)\\) instead writes \\(b = 3r\\), which says b is a multiple of \\(3\\), and then checks that it agrees with line \\((3)\\); a figure that is checked against earlier working was never derived from it, and line \\((5)\\) only announces it."
      },
      {
        "text": "Line \\(1\\), which sets \\(a = 3p\\) on the strength of a being a multiple of \\(3\\), so a divisibility claim enters the working unproved",
        "correct": false,
        "feedback": "Chose Line \\(1\\). The Given states that a is a multiple of \\(3\\), and \\(3p\\) is what such a number looks like, so line \\((1)\\) unpacks a given instead of helping itself to anything; the line to look at is one that makes a claim about b.",
        "misconceptionId": "G9-WRONGOP:d18-B"
      },
      {
        "text": "Line \\(3\\), which draws on both of the givens a second time to reach \\(3q − 3p\\), so two facts already written do their work twice over",
        "correct": false,
        "feedback": "Chose Line \\(3\\). Lines \\((1)\\) and \\((2)\\) are on the page to be used, and using both in one subtraction is how b gets separated from \\(a + b\\); a given may be drawn on as often as the working needs it, and line \\((3)\\) reaches \\(3q − 3p\\) while claiming nothing about how b divides.",
        "misconceptionId": "G9-WRONGOP:d18-C"
      },
      {
        "text": "Line \\(2\\), which writes the given about \\(a + b\\) over again as \\(3q\\), so a statement about \\(a + b\\) stands in the proof with only itself behind it",
        "correct": false,
        "feedback": "Chose Line \\(2\\). Writing a given in the form the working will use does not amount to granting a conclusion: \\(a + b = 3q\\) says exactly what the Given says about \\(a + b\\), no more; the statement in danger here is the one about b by itself.",
        "misconceptionId": "G9-OTHER:d18-D"
      }
    ],
    "backward": "Writing a multiple of \\(3\\) in the form \\(3k\\) and taking out a common factor, from Chapter 2 (Ch2).",
    "forward": "Later proofs where what may be assumed and what must be shown are kept apart line by line.",
    "misconceptions": [
      {
        "misconceptionId": "G9-WRONGOP:d18-B",
        "description": "Chose Line \\(1\\), which sets \\(a = 3p\\) on the strength of a being a multiple of \\(3\\), so a divisibility claim enters the working unproved",
        "rootCause": "Wrong Operation Substituted — The Given states that a is a multiple of \\(3\\), and \\(3p\\) is what such a number looks like, so line \\((1)\\) unpacks a given instead of helping itself to anything; the line to look at is one that makes a claim about b.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G9-WRONGOP:d18-C",
        "description": "Chose Line \\(3\\), which draws on both of the givens a second time to reach \\(3q − 3p\\), so two facts already written do their work twice over",
        "rootCause": "Wrong Operation Substituted — Lines \\((1)\\) and \\((2)\\) are on the page to be used, and using both in one subtraction is how b gets separated from \\(a + b\\); a given may be drawn on as often as the working needs it, and line \\((3)\\) reaches \\(3q − 3p\\) while claiming nothing about how b divides.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G9-OTHER:d18-D",
        "description": "Chose Line \\(2\\), which writes the given about \\(a + b\\) over again as \\(3q\\), so a statement about \\(a + b\\) stands in the proof with only itself behind it",
        "rootCause": "Not Yet Grouped (Grade 9) — Writing a given in the form the working will use does not amount to granting a conclusion: \\(a + b = 3q\\) says exactly what the Given says about \\(a + b\\), no more; the statement in danger here is the one about b by itself.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "d19",
    "order": 19,
    "cluster": "C1",
    "clusterName": "Euclid's framework: definitions, postulates, common notions, and what each one justifies",
    "question": "Euclid's third postulate grants that a circle may be drawn with any centre and any radius. P and Q are two given points. Which of these does that postulate on its own license?",
    "options": [
      {
        "text": "Drawing the circle that passes through three given points not lying in one straight line, since any three such points can settle a centre and a radius between them",
        "correct": false,
        "feedback": "Chose the circle through three given points. The postulate was read as granting any circle that can be described. It grants a circle once a centre and a radius are in hand, and three points supply neither until a further argument produces them, so that circle takes more than this postulate.",
        "misconceptionId": "G9-OTHER:d19-A"
      },
      {
        "text": "Drawing the circle with centre P that passes through Q, since PQ is a radius already to hand",
        "correct": true,
        "feedback": "Correct. The postulate hands you two free choices, a centre and a radius. Take P for the centre and the distance PQ for the radius, and the circle it grants is exactly the circle with centre P through Q; nothing beyond the two given points is wanted."
      },
      {
        "text": "Drawing, through Q, the one straight line that never meets a given line not through Q, since fixing a circle fixes the distance between the two lines",
        "correct": false,
        "feedback": "Chose the line through Q that never meets the given line. That construction turns on the fifth postulate, which is about when two lines meet. A circle fixes a distance from one point, and no choice of centre and radius settles whether two straight lines ever meet.",
        "misconceptionId": "G9-OTHER:d19-C"
      },
      {
        "text": "Joining P and Q by a straight line, since that line has to be there before any circle can be drawn upon it",
        "correct": false,
        "feedback": "Chose joining P and Q. The construction named is a real one, and it is the first postulate that grants it. The third postulate says nothing about drawing straight lines, and a circle may be drawn whether or not PQ has been joined.",
        "misconceptionId": "G9-OTHER:d19-D"
      }
    ],
    "backward": "Locating a point at a stated distance from a fixed point, from Stage 9 (S9-Ch13).",
    "forward": "Chapter 13, where a construction is built from the postulates one licensed stage at a time.",
    "misconceptions": [
      {
        "misconceptionId": "G9-OTHER:d19-A",
        "description": "Chose Drawing the circle that passes through three given points not lying in one straight line, since any three such points can settle a centre and a radius between them",
        "rootCause": "Not Yet Grouped (Grade 9) — The postulate was read as granting any circle that can be described.",
        "remediation": "It grants a circle once a centre and a radius are in hand, and three points supply neither until a further argument produces them, so that circle takes more than this postulate."
      },
      {
        "misconceptionId": "G9-OTHER:d19-C",
        "description": "Chose Drawing, through Q, the one straight line that never meets a given line not through Q, since fixing a circle fixes the distance between the two lines",
        "rootCause": "Not Yet Grouped (Grade 9) — That construction turns on the fifth postulate, which is about when two lines meet.",
        "remediation": "A circle fixes a distance from one point, and no choice of centre and radius settles whether two straight lines ever meet."
      },
      {
        "misconceptionId": "G9-OTHER:d19-D",
        "description": "Chose Joining P and Q by a straight line, since that line has to be there before any circle can be drawn upon it",
        "rootCause": "Not Yet Grouped (Grade 9) — The construction named is a real one, and it is the first postulate that grants it.",
        "remediation": "The third postulate says nothing about drawing straight lines, and a circle may be drawn whether or not PQ has been joined."
      }
    ]
  },
  {
    "itemId": "d20",
    "order": 20,
    "cluster": "C4",
    "clusterName": "Verifying statements and finding counterexamples",
    "question": "Anitha writes down the numbers \\(2\\), \\(6\\), \\(12\\), \\(20\\), \\(30\\) and claims that the nth number of her list is \\(n^{2} + n\\). She has checked \\(n = 1\\), \\(2\\), \\(3\\), \\(4\\) and \\(5\\), and each one matches. What has she established?",
    "options": [
      {
        "text": "That the formula holds for every list that starts \\(2\\), \\(6\\), \\(12\\), because five terms are enough to fix a rule",
        "correct": false,
        "feedback": "Chose that the formula holds for every list that starts \\(2\\), \\(6\\), \\(12\\), because five terms are enough to fix a rule. Anitha's five checks are about her own list and say nothing about other lists: a list can begin \\(2\\), \\(6\\), \\(12\\) and continue in a different way, so its later terms need not match \\(n^{2} + n\\) at all.",
        "misconceptionId": "G9-OTHER:d20-A"
      },
      {
        "text": "That the formula is proved for every \\(n\\), because five checks in a row cannot all be accidents",
        "correct": false,
        "feedback": "Chose that the formula is proved for every \\(n\\), because five checks in a row cannot all be accidents. Five agreements are evidence and they are not a proof: a formula can agree with a list at the start and part company later, and no number of individual checks covers the positions not yet reached.",
        "misconceptionId": "G9-RATIO:d20-B"
      },
      {
        "text": "That the formula is disproved, because \\(n = 4\\) gives \\(20\\) while the fourth number in the list \\(2\\), \\(6\\), \\(12\\), \\(20\\), \\(30\\) is \\(12\\)",
        "correct": false,
        "feedback": "Chose that the formula is disproved, because \\(n = 4\\) gives \\(20\\) while the fourth number in the list \\(2\\), \\(6\\), \\(12\\), \\(20\\), \\(30\\) is \\(12\\). The formula does give \\(20\\) at \\(n = 4\\), and the fourth number in the list is \\(20\\) as well; counting \\(2\\) as the zeroth number instead of the first shifts every position by one. Count \\(2\\) as the first and the two agree.",
        "misconceptionId": "G9-COUNT:d20-C"
      },
      {
        "text": "That \\(n^{2} + n\\) gives the right value for \\(n = 1\\) to \\(5\\), and nothing yet about \\(n = 6\\) or beyond",
        "correct": true,
        "feedback": "Correct. Each check does establish something: at \\(n = 1\\) the formula gives \\(2\\), at \\(n = 2\\) it gives \\(6\\), and so on to \\(30\\) at \\(n = 5\\), so the formula and the list agree on those five positions. Nothing has been done at \\(n = 6\\), so nothing is yet known there."
      }
    ],
    "backward": "Finding the term of a sequence from its position-to-term rule, from Chapter 7 (Ch7).",
    "forward": "The later work where the rule behind a sequence has to be justified for every position rather than confirmed on the first few.",
    "misconceptions": [
      {
        "misconceptionId": "G9-OTHER:d20-A",
        "description": "Chose That the formula holds for every list that starts \\(2\\), \\(6\\), \\(12\\), because five terms are enough to fix a rule",
        "rootCause": "Not Yet Grouped (Grade 9) — \\(6\\), \\(12\\), because five terms are enough to fix a rule.",
        "remediation": "Anitha's five checks are about her own list and say nothing about other lists: a list can begin \\(2\\), \\(6\\), \\(12\\) and continue in a different way, so its later terms need not match \\(n^{2} + n\\) at all."
      },
      {
        "misconceptionId": "G9-RATIO:d20-B",
        "description": "Chose That the formula is proved for every \\(n\\), because five checks in a row cannot all be accidents",
        "rootCause": "Ratio Parts or Order Mixed Up — Because five checks in a row cannot all be accidents.",
        "remediation": "Five agreements are evidence and they are not a proof: a formula can agree with a list at the start and part company later, and no number of individual checks covers the positions not yet reached."
      },
      {
        "misconceptionId": "G9-COUNT:d20-C",
        "description": "Chose That the formula is disproved, because \\(n = 4\\) gives \\(20\\) while the fourth number in the list \\(2\\), \\(6\\), \\(12\\), \\(20\\), \\(30\\) is \\(12\\)",
        "rootCause": "Counting Off-By-One — Because \\(n = 4\\) gives \\(20\\) while the fourth number in the list \\(2\\), \\(6\\), \\(12\\), \\(20\\), \\(30\\) is \\(12\\).",
        "remediation": "The formula does give \\(20\\) at \\(n = 4\\), and the fourth number in the list is \\(20\\) as well; counting \\(2\\) as the zeroth number instead of the first shifts every position by one. Count \\(2\\) as the first and the two agree."
      }
    ]
  },
  {
    "itemId": "d21",
    "order": 21,
    "cluster": "C2",
    "clusterName": "The fifth postulate and its equivalent forms; what depends on it",
    "question": "The fifth postulate says that if a straight line crossing two straight lines makes the two interior angles on one side total less than two right angles, then the two lines, produced far enough, meet on that side. Its converse says that if the two lines meet on one side, then the two interior angles on that side total less than two right angles. Is the converse true, and why?",
    "options": [
      {
        "text": "The converse is true, and it is what the fifth postulate itself says: the postulate already states that two lines meet exactly when the interior angles on one side fall short of two right angles, so the converse needs no separate proof",
        "correct": false,
        "feedback": "Chose the reading that the converse is the postulate. The postulate runs one way only: from the angles to the meeting. The word exactly has been added, and that extra word is the converse smuggled back in. The two statements have to be settled separately, and in this case they are settled by different parts of Book I.",
        "misconceptionId": "G9-INCOMPLETE:d21-A"
      },
      {
        "text": "The converse is true, because the two lines and the crossing line make a triangle whose two angles are those interior angles, and Euclid's Proposition \\(17\\) says that any two angles of a triangle together come to less than two right angles",
        "correct": true,
        "feedback": "Correct. Take the point where the two lines meet on that side. It, together with the two crossing points, forms a triangle, and the two interior angles in question are two of that triangle's angles. Proposition \\(17\\) gives that any two angles of a triangle total less than two right angles, so the converse holds, and it holds without the fifth postulate."
      },
      {
        "text": "The converse is true, because the fifth postulate is true and the converse of a true statement is true as well, so once the postulate has been granted its converse comes with it and no separate argument about the angles is needed",
        "correct": false,
        "feedback": "Chose the rule that a converse inherits truth. Converses do not follow from their statements. Two angles lying side by side on a straight line come to two right angles, which is true, while its converse, that any two angles coming to two right angles lie side by side on a straight line, fails for two right angles marked at two separate points, which come to two right angles and lie along no one line. Here the converse happens to be true, but it needs its own proof, which is Proposition \\(17\\).",
        "misconceptionId": "G9-OTHER:d21-C"
      },
      {
        "text": "The converse is true, because it is the definition of two lines meeting: lines are said to meet when the interior angles on one side fall short of two right angles, which Euclid sets down as Definition \\(23\\), and a definition holds both ways",
        "correct": false,
        "feedback": "Chose the definition reading, with Definition \\(23\\) cited for it. Two lines meeting means that they have a point in common, and nothing about angles enters that; Definition \\(23\\) is where Euclid says what parallel lines are, not what meeting is. The angle condition is a test for meeting, proved about lines, and calling it the definition would make the postulate say nothing at all, since it would then only repeat itself.",
        "misconceptionId": "G9-INCOMPLETE:d21-D"
      }
    ],
    "backward": "Identifying the interior angles a transversal makes with two lines, from Stage 9 (S9-Ch5).",
    "forward": "Chapter 12, where a statement and its converse are used as separate reasons in an angle chain.",
    "misconceptions": [
      {
        "misconceptionId": "G9-INCOMPLETE:d21-A",
        "description": "Chose The converse is true, and it is what the fifth postulate itself says: the postulate already states that two lines meet exactly when the interior angles on one side fall short of two right angles, so the converse needs no separate proof",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — The postulate runs one way only: from the angles to the meeting.",
        "remediation": "The word exactly has been added, and that extra word is the converse smuggled back in. The two statements have to be settled separately, and in this case they are settled by different parts of Book I."
      },
      {
        "misconceptionId": "G9-OTHER:d21-C",
        "description": "Chose The converse is true, because the fifth postulate is true and the converse of a true statement is true as well, so once the postulate has been granted its converse comes with it and no separate argument about the angles is needed",
        "rootCause": "Not Yet Grouped (Grade 9) — Converses do not follow from their statements.",
        "remediation": "Two angles lying side by side on a straight line come to two right angles, which is true, while its converse, that any two angles coming to two right angles lie side by side on a straight line, fails for two right angles marked at two separate points, which come to two right angles and lie along no one line. Here the converse happens to be true, but it needs its own proof, which is Proposition \\(17\\)."
      },
      {
        "misconceptionId": "G9-INCOMPLETE:d21-D",
        "description": "Chose The converse is true, because it is the definition of two lines meeting: lines are said to meet when the interior angles on one side fall short of two right angles, which Euclid sets down as Definition \\(23\\), and a definition holds both ways",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — With Definition \\(23\\) cited for it.",
        "remediation": "Two lines meeting means that they have a point in common, and nothing about angles enters that; Definition \\(23\\) is where Euclid says what parallel lines are, not what meeting is. The angle condition is a test for meeting, proved about lines, and calling it the definition would make the postulate say nothing at all, since it would then only repeat itself."
      }
    ]
  },
  {
    "itemId": "d22",
    "order": 22,
    "cluster": "C5",
    "clusterName": "Inductive and deductive reasoning; theorems, conjectures and axioms",
    "question": "A dot pattern grows in steps: step \\(1\\) holds \\(1\\) dot, step \\(2\\) holds \\(1 + 2\\) dots, step \\(3\\) holds \\(1 + 2 + 3\\), and so on, so the first five steps hold \\(1\\), \\(3\\), \\(6\\), \\(10\\) and \\(15\\) dots. A student argues: \\((1)\\) The totals go up by \\(2\\), then \\(3\\), then \\(4\\), then \\(5\\), so step \\(n\\) seems to hold \\(1 + 2\\) + ... + \\(n\\) dots. \\((2)\\) Step 6 is counted and holds \\(21\\) dots, as the rule predicts. \\((3)\\) The dots of step \\(4\\) are set out as rows of \\(1\\), \\(2\\), \\(3\\) and \\(4\\), and a second copy turned upside down fits against them, making \\(4\\) rows of \\(5\\). \\((4)\\) For any \\(n\\), two copies of step \\(n\\) fit together into \\(n\\) rows of \\(n + 1\\) dots, so step \\(n\\) holds \\(\\frac{n(n + 1)}{2}\\) dots. Which line turns the conjecture into a proof?",
    "options": [
      {
        "text": "Line \\(1\\), where the gaps \\(2\\), \\(3\\), \\(4\\) and \\(5\\) are read off and the rule \\(1 + 2\\) + ... + \\(n\\) is stated: this is the claim the rest of the argument has to establish",
        "correct": false,
        "feedback": "Chose line \\(1\\). Line \\(1\\) is where the conjecture is made: reading the gaps off five counts tells you what to prove, and the proving is done further down. The line that states a claim is never the line that establishes it.",
        "misconceptionId": "G9-OTHER:d22-A"
      },
      {
        "text": "Line \\(2\\), where step \\(6\\) is counted and comes to \\(21\\), which is \\(1 + 2 + 3 + 4 + 5 + 6\\): this is a sixth case agreeing with the rule",
        "correct": false,
        "feedback": "Chose line \\(2\\), where \\(21\\) is counted and matches \\(1 + 2 + 3 + 4 + 5 + 6\\). That adds a sixth agreeing case to five, which leaves the conjecture better supported and unproved; a counted case can only confirm or break the rule at that one step.",
        "misconceptionId": "G9-COUNT:d22-B"
      },
      {
        "text": "Line \\(3\\), where step \\(4\\)'s \\(10\\) dots and a turned copy make \\(4\\) rows of \\(5\\), which is \\(20\\): this shows the two copies fitting at \\(n = 4\\)",
        "correct": false,
        "feedback": "Chose line \\(3\\), where step \\(4\\)'s \\(10\\) dots and a turned copy make \\(20\\). Line \\(3\\) does the real fitting, and only for step \\(4\\): \\(4\\) rows of \\(5\\) is where it stops. It is the move of line \\(4\\) with \\(n\\) fixed at \\(4\\), so it settles one step of the pattern and leaves the rest standing.",
        "misconceptionId": "G9-INCOMPLETE:d22-C"
      },
      {
        "text": "Line \\(4\\), where two copies of step \\(n\\) make \\(n\\) rows of \\(n + 1\\) dots for any \\(n\\), so step \\(n\\) holds \\(\\frac{n(n + 1)}{2}\\) dots with no case left to check",
        "correct": true,
        "feedback": "Correct. Two copies of step \\(n\\), one of them turned round, fill a block of \\(n\\) rows with \\(n + 1\\) dots in each, which is \\(n(n + 1)\\) dots altogether; one copy is therefore \\(\\frac{n(n + 1)}{2}\\). Because \\(n\\) stands for any whole number, every step is covered in that single line, which is what counting step \\(6\\) and fitting step \\(4\\) could not do."
      }
    ],
    "backward": "The running totals \\(1\\), \\(3\\), \\(6\\), \\(10\\) and the rule behind them, from Chapter 7 (Ch7).",
    "forward": "Used wherever an arrangement has to be turned into an argument that holds in every case.",
    "misconceptions": [
      {
        "misconceptionId": "G9-OTHER:d22-A",
        "description": "Chose Line \\(1\\), where the gaps \\(2\\), \\(3\\), \\(4\\) and \\(5\\) are read off and the rule \\(1 + 2\\) + ... + \\(n\\) is stated: this is the claim the rest of the argument has to establish",
        "rootCause": "Not Yet Grouped (Grade 9) — Line \\(1\\) is where the conjecture is made: reading the gaps off five counts tells you what to prove, and the proving is done further down.",
        "remediation": "The line that states a claim is never the line that establishes it."
      },
      {
        "misconceptionId": "G9-COUNT:d22-B",
        "description": "Chose Line \\(2\\), where step \\(6\\) is counted and comes to \\(21\\), which is \\(1 + 2 + 3 + 4 + 5 + 6\\): this is a sixth case agreeing with the rule",
        "rootCause": "Counting Off-By-One — Where \\(21\\) is counted and matches \\(1 + 2 + 3 + 4 + 5 + 6\\).",
        "remediation": "That adds a sixth agreeing case to five, which leaves the conjecture better supported and unproved; a counted case can only confirm or break the rule at that one step."
      },
      {
        "misconceptionId": "G9-INCOMPLETE:d22-C",
        "description": "Chose Line \\(3\\), where step \\(4\\)'s \\(10\\) dots and a turned copy make \\(4\\) rows of \\(5\\), which is \\(20\\): this shows the two copies fitting at \\(n = 4\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Where step \\(4\\)'s \\(10\\) dots and a turned copy make \\(20\\).",
        "remediation": "Line \\(3\\) does the real fitting, and only for step \\(4\\): \\(4\\) rows of \\(5\\) is where it stops. It is the move of line \\(4\\) with \\(n\\) fixed at \\(4\\), so it settles one step of the pattern and leaves the rest standing."
      }
    ]
  },
  {
    "itemId": "d23",
    "order": 23,
    "cluster": "C3",
    "clusterName": "Statements: always true, sometimes true, false; quantifiers, converse, contrapositive",
    "question": "Each option below pairs a statement about whole numbers with a claim about its converse. Which option gives a true statement whose converse is false, and names what breaks the converse?",
    "options": [
      {
        "text": "'If a whole number ends in \\(0\\), then it is a multiple of \\(5\\)' is true, and its converse fails at \\(15\\), which is \\(5 × 3\\) and ends in \\(5\\)",
        "correct": true,
        "feedback": "Correct. A number ending in \\(0\\) is \\(10 × k = 5 × 2k\\), so it is a multiple of \\(5\\) and the statement is true; its converse starts from a multiple of \\(5\\) and claims that the number ends in \\(0\\), and \\(15 = 5 × 3\\) is a multiple of \\(5\\) that ends in \\(5\\), so the converse is false."
      },
      {
        "text": "'If a whole number is a multiple of \\(4\\), then it is a multiple of \\(2\\)' is true, so its converse holds as well, as \\(8\\) shows: \\(8 = 2 × 4\\) and \\(8 = 4 × 2\\)",
        "correct": false,
        "feedback": "Chose 'If a whole number is a multiple of \\(4\\), then it is a multiple of \\(2\\)' is true, so its converse holds as well, as \\(8\\) shows: \\(8 = 2 × 4\\) and \\(8 = 4 × 2\\). The statement is true and \\(8\\) satisfies both halves of it — but the truth of a statement leaves its converse undecided, and this converse claims that every multiple of \\(2\\) is a multiple of \\(4\\), which \\(6 = 2 × 3\\) breaks.",
        "misconceptionId": "G9-INCOMPLETE:d23-B"
      },
      {
        "text": "'If a whole number ends in \\(0\\), then it is a multiple of \\(5\\)' is true, and its converse 'if a whole number is not a multiple of \\(5\\), then it does not end in \\(0\\)' holds too, as \\(14\\) shows",
        "correct": false,
        "feedback": "Chose 'If a whole number ends in \\(0\\), then it is a multiple of \\(5\\)' is true, and its converse 'if a whole number is not a multiple of \\(5\\), then it does not end in \\(0\\)' holds too, as \\(14\\) shows. The statement is the right one to start from, and the quoted sentence is true, since \\(14\\) is a multiple of neither — but that sentence swaps the two halves and negates both, which always holds when the original does; a converse swaps the halves and leaves them as they are, giving 'if a whole number is a multiple of \\(5\\), then it ends in \\(0\\)'.",
        "misconceptionId": "G9-NUMSET:d23-C"
      },
      {
        "text": "'If a whole number is a multiple of \\(10\\), then it is a multiple of \\(5\\) and of \\(2\\)' is true, and so is its converse, as \\(30\\) shows: \\(30 = 10 × 3\\)",
        "correct": false,
        "feedback": "Chose 'If a whole number is a multiple of \\(10\\), then it is a multiple of \\(5\\) and of \\(2\\)' is true, and so is its converse, as \\(30\\) shows: \\(30 = 10 × 3\\). Both directions really do hold here, and \\(30\\) fits them both, which is exactly why this pair is not the one wanted: a number that is a multiple of \\(5\\) and of \\(2\\) is a multiple of \\(10\\), so nothing breaks this converse.",
        "misconceptionId": "G9-SIMULT:d23-D"
      }
    ],
    "backward": "Divisibility by \\(2\\), \\(5\\) and \\(10\\), from Chapter 1 (Ch1).",
    "forward": "The proofs of Chapter 14 (Ch14), where a parallelogram property and its converse are established separately.",
    "misconceptions": [
      {
        "misconceptionId": "G9-INCOMPLETE:d23-B",
        "description": "Chose 'If a whole number is a multiple of \\(4\\), then it is a multiple of \\(2\\)' is true, so its converse holds as well, as \\(8\\) shows: \\(8 = 2 × 4\\) and \\(8 = 4 × 2\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — The statement is true and \\(8\\) satisfies both halves of it — but the truth of a statement leaves its converse undecided, and this converse claims that every multiple of \\(2\\) is a multiple of \\(4\\), which \\(6 = 2 × 3\\) breaks.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G9-NUMSET:d23-C",
        "description": "Chose 'If a whole number ends in \\(0\\), then it is a multiple of \\(5\\)' is true, and its converse 'if a whole number is not a multiple of \\(5\\), then it does not end in \\(0\\)' holds too, as \\(14\\) shows",
        "rootCause": "Number Set Classification Confused — The statement is the right one to start from, and the quoted sentence is true, since \\(14\\) is a multiple of neither — but that sentence swaps the two halves and negates both, which always holds when the original does; a converse swaps the halves and leaves them as they are, giving 'if a whole number is a multiple of \\(5\\), then it ends in \\(0\\)'.",
        "remediation": "A number is rational if it can be written as a fraction of integers; its decimal either stops or repeats."
      },
      {
        "misconceptionId": "G9-SIMULT:d23-D",
        "description": "Chose 'If a whole number is a multiple of \\(10\\), then it is a multiple of \\(5\\) and of \\(2\\)' is true, and so is its converse, as \\(30\\) shows: \\(30 = 10 × 3\\)",
        "rootCause": "Simultaneous Equations Substitution Error — Both directions really do hold here, and \\(30\\) fits them both, which is exactly why this pair is not the one wanted: a number that is a multiple of \\(5\\) and of \\(2\\) is a multiple of \\(10\\), so nothing breaks this converse.",
        "remediation": "Substitute each x into the same original equation and check the pair satisfies both equations."
      }
    ]
  },
  {
    "itemId": "d24",
    "order": 24,
    "cluster": "C6",
    "clusterName": "Checking a short proof",
    "question": "Given: \\(n\\) is a whole number, and the four numbers are \\(n\\), \\(n + 1\\), \\(n + 2\\) and \\(n + 3\\). A student writes a two-column proof that their sum is not a multiple of \\(4\\), and one statement is missing: \\((1)\\) Statement: the sum is \\(n + (n + 1) + (n + 2) + (n + 3)\\). Reason: the four numbers written with \\(n\\) as the smallest. \\((2)\\) Statement: the sum is \\(4n + 6\\). Reason: collecting like terms. \\((3)\\) Statement: ________. Reason: taking out the common factor \\(2\\). \\((4)\\) Statement: \\(2n + 3\\) is odd. Reason: \\(2n\\) is even, and three more than an even number is odd. \\((5)\\) Statement: the sum is not a multiple of \\(4\\). Reason: a multiple of \\(4\\) is \\(2\\) times an even number, and \\(2n + 3\\) is odd. Which statement belongs in the empty cell at line \\((3)\\)?",
    "options": [
      {
        "text": "the four numbers are \\(n\\), \\(n + 1\\), \\(n + 2\\) and \\(n + 3\\)",
        "correct": false,
        "feedback": "Chose the list of the four numbers. That is the Given, and line \\((1)\\) has already put it to work; a two-column proof moves on from its givens, and the reason beside line \\((3)\\) asks for a factorised sum rather than a list.",
        "misconceptionId": "G9-WRONGQ:d24-A"
      },
      {
        "text": "\\(4n + 6\\) has \\(2\\) as a common factor",
        "correct": false,
        "feedback": "Chose the common-factor sentence. That is the reason already printed beside line \\((3)\\), put into words a second time; the empty cell is in the statement column and has to say what the sum now equals.",
        "misconceptionId": "G9-OTHER:d24-B"
      },
      {
        "text": "the sum is \\(2(2n + 3)\\)",
        "correct": true,
        "feedback": "Correct. The reason beside line \\((3)\\) is the taking out of the factor \\(2\\), so the statement is \\(4n + 6\\) rewritten in that form: the sum is \\(2(2n + 3)\\). Line \\((4)\\) then needs a second factor to talk about, and \\(2n + 3\\) is the one line \\((3)\\) has produced, which is how the two lines fit together."
      },
      {
        "text": "\\(2n + 3\\) is an odd number",
        "correct": false,
        "feedback": "Chose \\(2n + 3\\) is an odd number. That statement is line \\((4)\\), one line further on, and it rests on this missing line; taking the factor \\(2\\) out of \\(4n + 6\\) cannot say anything about odd and even until the factorised form is on the page.",
        "misconceptionId": "G9-FACTORISE:d24-D"
      }
    ],
    "backward": "Taking a common factor out of an expression, from Chapter 6 (Ch6).",
    "forward": "Later proofs where a quantity has to be written in the form the next line will use.",
    "misconceptions": [
      {
        "misconceptionId": "G9-WRONGQ:d24-A",
        "description": "Chose the four numbers are \\(n\\), \\(n + 1\\), \\(n + 2\\) and \\(n + 3\\)",
        "rootCause": "Wrong Value Reported — That is the Given, and line \\((1)\\) has already put it to work; a two-column proof moves on from its givens, and the reason beside line \\((3)\\) asks for a factorised sum rather than a list.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G9-OTHER:d24-B",
        "description": "Chose \\(4n + 6\\) has \\(2\\) as a common factor",
        "rootCause": "Not Yet Grouped (Grade 9) — That is the reason already printed beside line \\((3)\\), put into words a second time; the empty cell is in the statement column and has to say what the sum now equals.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G9-FACTORISE:d24-D",
        "description": "Chose \\(2n + 3\\) is an odd number",
        "rootCause": "Factorisation Not Finished — That statement is line \\((4)\\), one line further on, and it rests on this missing line; taking the factor \\(2\\) out of \\(4n + 6\\) cannot say anything about odd and even until the factorised form is on the page.",
        "remediation": "Take out the highest common factor first, then check whether what is left factorises again."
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
    "question": "The Elements explains a boundary as the extremity of a thing, and a figure as what is contained by one boundary or by more than one. Which idea in this pair does the Elements never explain from anything simpler, and why is it left so?",
    "options": [
      {
        "text": "\"Extremity\": every way of saying what an extremity is — where a thing stops, its outermost part — already uses the idea, so the Elements names it and lets the postulates say what may be done with the figures it bounds",
        "correct": true,
        "feedback": "Correct. Ask of the two words whether either explains the other: \"figure\" is explained from \"boundary\", and \"boundary\" from \"extremity\". Then ask what explains \"extremity\", and every candidate — where a thing ends, its outermost part — brings the idea round again. So the Elements names it and relies on the postulates for what can be done with the figures it bounds."
      },
      {
        "text": "\"The whole is greater than the part\": the Elements proves this nowhere and appeals to it whenever a magnitude is set against a piece of itself, so it is the unexplained thing this pair of sentences rests on",
        "correct": false,
        "feedback": "Chose the common notion the Elements proves nowhere. A statement accepted without proof was offered where an unexplained term was wanted. \"The whole is greater than the part\" is a common notion, and it uses the words this pair explains rather than standing in need of explanation itself.",
        "misconceptionId": "G9-INCOMPLETE:r1-B"
      },
      {
        "text": "\"Figure\": the Elements says nothing about a figure beyond \"what is contained by one boundary or by more than one\", and that names what bounds a figure without saying what a figure itself is",
        "correct": false,
        "feedback": "Chose \"figure\", on the ground that naming what bounds a figure says nothing about the figure itself. A term the Elements does explain was picked: \"contained by one boundary or by more than one\" is an explanation, and it leads back to \"boundary\" and from there further still. Follow that chain to the word at which it stops.",
        "misconceptionId": "G9-BOUNDS:r1-C"
      },
      {
        "text": "\"Distance\": the treatments of geometry that start from distance rather than from points and lines leave distance unexplained, so the Elements must be leaving it unexplained in this pair of sentences as well",
        "correct": false,
        "feedback": "Chose \"distance\", on the strength of the treatments that start from it rather than from points and lines. What another system takes as basic was carried across to this one. Which words are left unexplained depends on the system: the Elements reaches distance through its own definitions, so it is not the word this pair rests on.",
        "misconceptionId": "G9-WRONGQ:r1-D"
      }
    ],
    "backward": "The words for the parts of a plane figure and for where it ends, from Stage 9 (S9-Ch5).",
    "forward": "Chapter 14, where a proof about a quadrilateral speaks of sides and vertices without defining them afresh.",
    "misconceptions": [
      {
        "misconceptionId": "G9-INCOMPLETE:r1-B",
        "description": "Chose \"The whole is greater than the part\": the Elements proves this nowhere and appeals to it whenever a magnitude is set against a piece of itself, so it is the unexplained thing this pair of sentences rests on",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — A statement accepted without proof was offered where an unexplained term was wanted.",
        "remediation": "\"The whole is greater than the part\" is a common notion, and it uses the words this pair explains rather than standing in need of explanation itself."
      },
      {
        "misconceptionId": "G9-BOUNDS:r1-C",
        "description": "Chose \"Figure\": the Elements says nothing about a figure beyond \"what is contained by one boundary or by more than one\", and that names what bounds a figure without saying what a figure itself is",
        "rootCause": "Bounds Misapplied (Upper/Lower Boundary) — On the ground that naming what bounds a figure says nothing about the figure itself.",
        "remediation": "A term the Elements does explain was picked: \"contained by one boundary or by more than one\" is an explanation, and it leads back to \"boundary\" and from there further still. Follow that chain to the word at which it stops."
      },
      {
        "misconceptionId": "G9-WRONGQ:r1-D",
        "description": "Chose \"Distance\": the treatments of geometry that start from distance rather than from points and lines leave distance unexplained, so the Elements must be leaving it unexplained in this pair of sentences as well",
        "rootCause": "Wrong Value Reported — On the strength of the treatments that start from it rather than from points and lines.",
        "remediation": "What another system takes as basic was carried across to this one. Which words are left unexplained depends on the system: the Elements reaches distance through its own definitions, so it is not the word this pair rests on."
      }
    ]
  },
  {
    "itemId": "r2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Verifying statements and finding counterexamples",
    "question": "Meera's statement is this: whenever the square of a whole number is even, the number itself must be even. It is a true statement. Below, four numbers appear, each with a decision about it and a reason given for it. Only one of the four gets both the decision and the reason right — which?",
    "options": [
      {
        "text": "Ritu offers \\(6\\): it does not break the statement, because \\(6^{2} = 36\\), which is a multiple of \\(4\\), and \\(6\\) is a multiple of \\(4\\) as well",
        "correct": false,
        "feedback": "Chose Ritu's \\(6\\): it does not break the statement, because \\(6^{2} = 36\\), which is a multiple of \\(4\\), and \\(6\\) is a multiple of \\(4\\) as well. The decision lands right, and the test underneath it is Meera's statement with its words swapped: she sets an even square against an even number, and this reads her as setting a multiple of \\(4\\) against a multiple of \\(4\\). On that swapped test the second half fails anyway, since \\(4 × 1 = 4\\) and \\(4 × 2 = 8\\), so \\(6\\) is not a multiple of \\(4\\) even though \\(36 = 4 × 9\\) is.",
        "misconceptionId": "G9-SWAP:r2-A"
      },
      {
        "text": "Sahil offers the square root of \\(8\\): it does not break the statement, because its square is \\(8\\), which is even, and the square root of \\(8\\) is even too",
        "correct": false,
        "feedback": "Chose Sahil's square root of \\(8\\): it does not break the statement, because its square is \\(8\\), which is even, and the square root of \\(8\\) is even too. The square really is \\(8\\), and \\(8\\) is even. The second half does not hold: the square root of \\(8\\) lies between \\(2\\) and \\(3\\), since \\(2 × 2 = 4\\) and \\(3 × 3 = 9\\), so it is not a whole number, and only whole numbers are even or odd. Meera speaks of whole numbers, so this candidate sits outside her statement rather than inside it passing her test.",
        "misconceptionId": "G9-WRONGQ:r2-B"
      },
      {
        "text": "Latha offers \\(10\\): it does not break the statement, because \\(10^{2} = 100\\), which is even, and \\(10\\) is even as well",
        "correct": true,
        "feedback": "Correct. The statement starts from a whole number whose square is even. For \\(10\\) the square is \\(100\\), which is even, so the statement does apply here, and it predicts that \\(10\\) is even, which it is. Evenness on both sides is all the reason needs: no other divisor has to be brought in. So this case agrees with the statement, and in fact no whole number can defeat it, since an odd number's square is always odd."
      },
      {
        "text": "Dev offers \\(9\\): it breaks the statement, because \\(9^{2} = 18\\), which is even, while \\(9\\) is odd",
        "correct": false,
        "feedback": "Chose Dev's \\(9\\): it breaks the statement, because \\(9^{2} = 18\\), which is even, while \\(9\\) is odd. The square of \\(9\\) is \\(9 × 9 = 81\\), not \\(18\\); \\(18\\) is \\(9\\) doubled. Since \\(81\\) is odd, the statement makes no prediction about \\(9\\), and the case cannot defeat it.",
        "misconceptionId": "G9-OTHER:r2-D"
      }
    ],
    "backward": "The parity of a square and of the number it comes from, from Chapter 4 (Ch4).",
    "forward": "The proofs ahead, where the reason behind a statement has to be given instead of cases being collected in its favour.",
    "misconceptions": [
      {
        "misconceptionId": "G9-SWAP:r2-A",
        "description": "Chose Ritu offers \\(6\\): it does not break the statement, because \\(6^{2} = 36\\), which is a multiple of \\(4\\), and \\(6\\) is a multiple of \\(4\\) as well",
        "rootCause": "Values Swapped (Order Confused) — Because \\(6^{2} = 36\\), which is a multiple of \\(4\\), and \\(6\\) is a multiple of \\(4\\) as well.",
        "remediation": "The decision lands right, and the test underneath it is Meera's statement with its words swapped: she sets an even square against an even number, and this reads her as setting a multiple of \\(4\\) against a multiple of \\(4\\). On that swapped test the second half fails anyway, since \\(4 × 1 = 4\\) and \\(4 × 2 = 8\\), so \\(6\\) is not a multiple of \\(4\\) even though \\(36 = 4 × 9\\) is."
      },
      {
        "misconceptionId": "G9-WRONGQ:r2-B",
        "description": "Chose Sahil offers the square root of \\(8\\): it does not break the statement, because its square is \\(8\\), which is even, and the square root of \\(8\\) is even too",
        "rootCause": "Wrong Value Reported — Because its square is \\(8\\), which is even, and the square root of \\(8\\) is even too.",
        "remediation": "The square really is \\(8\\), and \\(8\\) is even. The second half does not hold: the square root of \\(8\\) lies between \\(2\\) and \\(3\\), since \\(2 × 2 = 4\\) and \\(3 × 3 = 9\\), so it is not a whole number, and only whole numbers are even or odd. Meera speaks of whole numbers, so this candidate sits outside her statement rather than inside it passing her test."
      },
      {
        "misconceptionId": "G9-OTHER:r2-D",
        "description": "Chose Dev offers \\(9\\): it breaks the statement, because \\(9^{2} = 18\\), which is even, while \\(9\\) is odd",
        "rootCause": "Not Yet Grouped (Grade 9) — Because \\(9^{2} = 18\\), which is even, while \\(9\\) is odd.",
        "remediation": "The square of \\(9\\) is \\(9 × 9 = 81\\), not \\(18\\); \\(18\\) is \\(9\\) doubled. Since \\(81\\) is odd, the statement makes no prediction about \\(9\\), and the case cannot defeat it."
      }
    ]
  },
  {
    "itemId": "r3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "The fifth postulate and its equivalent forms; what depends on it",
    "question": "Euclid proves Proposition \\(5\\), that a triangle with two equal sides has the angles opposite those sides equal, among the first \\(28\\) propositions, before the fifth postulate is used at Proposition \\(29\\). A student claims that each of the four results below needs the fifth postulate. Which claim is correct?",
    "options": [
      {
        "text": "\"Through the apex of such a triangle a line can be drawn parallel to the base\" needs the fifth postulate, because it is Proposition \\(31\\), which comes later in Book I than Proposition \\(29\\), where the fifth is first used, so the fifth stands behind it",
        "correct": false,
        "feedback": "Chose the parallel through the apex, on the strength of its place in the order. Position in the order is not the same as dependence. That construction is Proposition \\(31\\), which does come after \\(29\\), but its proof copies an angle by Proposition \\(23\\) and then calls on Proposition \\(27\\), that equal alternate angles make two lines parallel, and both \\(23\\) and \\(27\\) are inside the first \\(28\\). A proposition can be stated late and still owe nothing to the fifth.",
        "misconceptionId": "G9-OTHER:r3-A"
      },
      {
        "text": "\"If each of the two equal angles is equal to some third angle, then those two angles are equal to one another\" needs the fifth postulate, because angles are set equal only once Proposition \\(32\\), from Proposition \\(29\\), has fixed the three at \\(180\\) degrees",
        "correct": false,
        "feedback": "Chose the statement about angles equal to a third angle, with Proposition \\(32\\) fixing their sizes first. That statement is the first common notion, that things equal to the same thing are equal to one another, and it is assumed at the start, ahead of every postulate. It compares angles without needing any of their sizes, so the total of \\(180\\) degrees never enters and nothing in it waits on the fifth.",
        "misconceptionId": "G9-COMPARE:r3-B"
      },
      {
        "text": "\"Any two whole numbers have a greatest common measure\" needs the fifth postulate, because it is proved in Book VII, and the later books of the Elements all rest on Book I, where the fifth is used from Proposition \\(29\\) onwards",
        "correct": false,
        "feedback": "Chose the result about whole numbers, on the ground that Book VII rests on Book I. That is a proposition of Book VII, and its proof works with numbers and with the common notions, not with lines, angles or any postulate about a line falling on two lines. The fifth postulate makes a claim about two straight lines, so a statement with no lines in it cannot depend on it.",
        "misconceptionId": "G9-NUMSET:r3-C"
      },
      {
        "text": "\"If the angle between the two equal sides is \\(40\\) degrees, then each of the two equal angles is \\(70\\) degrees\" needs the fifth postulate, because the two equal angles are found by taking \\(40\\) degrees from the angle sum of the triangle",
        "correct": true,
        "feedback": "Correct. The two angles opposite the equal sides are equal, by Proposition \\(5\\). To turn that into \\(70\\) degrees each, the three angles must be known to total two right angles, so that \\(180\\) - \\(40 = 140\\) is shared equally. The angle sum is Proposition \\(32\\), which is proved from Proposition \\(29\\), and \\(29\\) is the first use of the fifth postulate, so this value needs the fifth."
      }
    ],
    "backward": "The equal base angles of a triangle with two equal sides, from Stage 9 (S9-Ch9).",
    "forward": "Chapter 13, where equal angles in a triangle are used inside a written proof rather than read off.",
    "misconceptions": [
      {
        "misconceptionId": "G9-OTHER:r3-A",
        "description": "Chose \"Through the apex of such a triangle a line can be drawn parallel to the base\" needs the fifth postulate, because it is Proposition \\(31\\), which comes later in Book I than Proposition \\(29\\), where the fifth is first used, so the fifth stands behind it",
        "rootCause": "Not Yet Grouped (Grade 9) — On the strength of its place in the order.",
        "remediation": "Position in the order is not the same as dependence. That construction is Proposition \\(31\\), which does come after \\(29\\), but its proof copies an angle by Proposition \\(23\\) and then calls on Proposition \\(27\\), that equal alternate angles make two lines parallel, and both \\(23\\) and \\(27\\) are inside the first \\(28\\). A proposition can be stated late and still owe nothing to the fifth."
      },
      {
        "misconceptionId": "G9-COMPARE:r3-B",
        "description": "Chose \"If each of the two equal angles is equal to some third angle, then those two angles are equal to one another\" needs the fifth postulate, because angles are set equal only once Proposition \\(32\\), from Proposition \\(29\\), has fixed the three at \\(180\\) degrees",
        "rootCause": "Values Not Actually Compared — With Proposition \\(32\\) fixing their sizes first.",
        "remediation": "That statement is the first common notion, that things equal to the same thing are equal to one another, and it is assumed at the start, ahead of every postulate. It compares angles without needing any of their sizes, so the total of \\(180\\) degrees never enters and nothing in it waits on the fifth."
      },
      {
        "misconceptionId": "G9-NUMSET:r3-C",
        "description": "Chose \"Any two whole numbers have a greatest common measure\" needs the fifth postulate, because it is proved in Book VII, and the later books of the Elements all rest on Book I, where the fifth is used from Proposition \\(29\\) onwards",
        "rootCause": "Number Set Classification Confused — On the ground that Book VII rests on Book I.",
        "remediation": "That is a proposition of Book VII, and its proof works with numbers and with the common notions, not with lines, angles or any postulate about a line falling on two lines. The fifth postulate makes a claim about two straight lines, so a statement with no lines in it cannot depend on it."
      }
    ]
  },
  {
    "itemId": "r4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Inductive and deductive reasoning; theorems, conjectures and axioms",
    "question": "Ravi wants to show that the four angles of any quadrilateral add to \\(360\\) degrees. Which of these arguments would prove that, rather than support it?",
    "options": [
      {
        "text": "Quote the result from the list at the back of the textbook, where the angle sum of a quadrilateral is printed as \\(360\\) degrees beside the \\(180\\) degrees of a triangle",
        "correct": false,
        "feedback": "Chose the appeal to the printed list, where \\(360\\) degrees stands beside the \\(180\\) degrees of a triangle. The list records results whose proofs were given elsewhere; quoting an entry tells you what is true and not why, and what Ravi needs is the argument the entry stands in for.",
        "misconceptionId": "G9-AREA:r4-A"
      },
      {
        "text": "Draw a diagonal, which splits the quadrilateral into two triangles whose six angles are exactly the four angles of the quadrilateral; each triangle's angles add to \\(180\\) degrees, so the four add to \\(360\\)",
        "correct": true,
        "feedback": "Correct. A diagonal cuts any quadrilateral into two triangles, and the two triangles' angles together are the quadrilateral's four angles, with nothing added and nothing left out; each triangle contributes \\(180\\) degrees, so the total is \\(2 × 180 = 360\\) degrees. That holds for every quadrilateral, and none has to be measured."
      },
      {
        "text": "Measure the four angles in twenty quadrilaterals of different shapes, from a square's \\(90\\), \\(90\\), \\(90\\) and \\(90\\) to a kite's \\(120\\), \\(75\\), \\(90\\) and \\(75\\), and report that every set added to \\(360\\) degrees",
        "correct": false,
        "feedback": "Chose the twenty measured quadrilaterals, from the square's \\(90\\), \\(90\\), \\(90\\) and \\(90\\) to the kite's \\(120\\), \\(75\\), \\(90\\) and \\(75\\). Twenty sets of measurements in agreement are a reason to believe the claim and not a proof of it; measuring carries its own error as well, so a set totalling \\(359\\) or \\(361\\) degrees would prove nothing either way.",
        "misconceptionId": "G9-OTHER:r4-C"
      },
      {
        "text": "Check the two ends of the range: a square, whose four angles are \\(90\\) degrees each, and a very flat quadrilateral with angles of \\(170\\), \\(170\\), \\(10\\) and \\(10\\) degrees; if it holds at both ends it holds in between",
        "correct": false,
        "feedback": "Chose the check at the two ends, the square and the quadrilateral with angles \\(170\\), \\(170\\), \\(10\\) and \\(10\\). Those are two quadrilaterals out of endlessly many, and quadrilaterals do not lie along a line with two ends: there is no in-between for a result to be carried across from a square to a flat one.",
        "misconceptionId": "G9-OTHER:r4-D"
      }
    ],
    "backward": "The angle sum of a triangle, from earlier years.",
    "forward": "Used wherever a polygon result has to be built out of triangles instead of measured.",
    "misconceptions": [
      {
        "misconceptionId": "G9-AREA:r4-A",
        "description": "Chose Quote the result from the list at the back of the textbook, where the angle sum of a quadrilateral is printed as \\(360\\) degrees beside the \\(180\\) degrees of a triangle",
        "rootCause": "Area Under a Graph Taken as the Wrong Shape — Where \\(360\\) degrees stands beside the \\(180\\) degrees of a triangle.",
        "remediation": "The list records results whose proofs were given elsewhere; quoting an entry tells you what is true and not why, and what Ravi needs is the argument the entry stands in for."
      },
      {
        "misconceptionId": "G9-OTHER:r4-C",
        "description": "Chose Measure the four angles in twenty quadrilaterals of different shapes, from a square's \\(90\\), \\(90\\), \\(90\\) and \\(90\\) to a kite's \\(120\\), \\(75\\), \\(90\\) and \\(75\\), and report that every set added to \\(360\\) degrees",
        "rootCause": "Not Yet Grouped (Grade 9) — From the square's \\(90\\), \\(90\\), \\(90\\) and \\(90\\) to the kite's \\(120\\), \\(75\\), \\(90\\) and \\(75\\).",
        "remediation": "Twenty sets of measurements in agreement are a reason to believe the claim and not a proof of it; measuring carries its own error as well, so a set totalling \\(359\\) or \\(361\\) degrees would prove nothing either way."
      },
      {
        "misconceptionId": "G9-OTHER:r4-D",
        "description": "Chose Check the two ends of the range: a square, whose four angles are \\(90\\) degrees each, and a very flat quadrilateral with angles of \\(170\\), \\(170\\), \\(10\\) and \\(10\\) degrees; if it holds at both ends it holds in between",
        "rootCause": "Not Yet Grouped (Grade 9) — The square and the quadrilateral with angles \\(170\\), \\(170\\), \\(10\\) and \\(10\\).",
        "remediation": "Those are two quadrilaterals out of endlessly many, and quadrilaterals do not lie along a line with two ends: there is no in-between for a result to be carried across from a square to a flat one."
      }
    ]
  },
  {
    "itemId": "r5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Statements: always true, sometimes true, false; quantifiers, converse, contrapositive",
    "question": "Lakshmi writes: 'every square of a whole number ends in \\(0\\), \\(1\\), \\(4\\), \\(5\\), \\(6\\) or \\(9\\)', and then: 'every whole number ending in \\(0\\), \\(1\\), \\(4\\), \\(5\\), \\(6\\) or \\(9\\) is a square'. Which of the two holds, and what settles the other?",
    "options": [
      {
        "text": "The first holds and the second fails: the squares of \\(0\\) to \\(9\\) end in \\(0\\), \\(1\\), \\(4\\), \\(5\\), \\(6\\) or \\(9\\), so every square does, while \\(6\\) ends in \\(6\\) and is not a square",
        "correct": true,
        "feedback": "Correct. The squares of \\(0\\) to \\(9\\) are \\(0\\), \\(1\\), \\(4\\), \\(9\\), \\(16\\), \\(25\\), \\(36\\), \\(49\\), \\(64\\) and \\(81\\), whose last digits are \\(0\\), \\(1\\), \\(4\\), \\(9\\), \\(6\\), \\(5\\), \\(6\\), \\(9\\), \\(4\\) and \\(1\\), and a number's last digit depends only on the last digit of what was squared, so every square ends in one of those six digits; the reverse sentence fails at \\(6\\), which ends in \\(6\\) and lies between the squares \\(4\\) and \\(9\\)."
      },
      {
        "text": "The first holds and the second fails, as \\(81\\) shows: \\(81\\) is a square and \\(81\\) ends in \\(1\\)",
        "correct": false,
        "feedback": "Chose The first holds and the second fails, as \\(81\\) shows: \\(81\\) is a square and \\(81\\) ends in \\(1\\). The verdict on the two sentences is right, and \\(81 = 9 × 9\\) does end in \\(1\\) — but \\(81\\) agrees with both sentences at once, so it shows neither of them failing; the second sentence has to be tested on a number that ends in one of those six digits and is not a square, such as \\(6\\).",
        "misconceptionId": "G9-OTHER:r5-B"
      },
      {
        "text": "The second holds, once the numbers meant are the squares themselves: \\(16\\), \\(25\\) and \\(36\\) end in \\(6\\), \\(5\\) and \\(6\\), and \\(49\\), \\(64\\) and \\(81\\) end in \\(9\\), \\(4\\) and \\(1\\), so every one of them ends in one of the six digits",
        "correct": false,
        "feedback": "Chose The second holds, once the numbers meant are the squares themselves: \\(16\\), \\(25\\) and \\(36\\) end in \\(6\\), \\(5\\) and \\(6\\), and \\(49\\), \\(64\\) and \\(81\\) end in \\(9\\), \\(4\\) and \\(1\\), so every one of them ends in one of the six digits. All six last digits are read off correctly, but the second sentence is about every whole number ending in \\(0\\), \\(1\\), \\(4\\), \\(5\\), \\(6\\) or \\(9\\), and narrowing it to the squares makes it say only that squares are squares; \\(6\\) and \\(11\\) end in such digits and are not squares.",
        "misconceptionId": "G9-NUMSET:r5-C"
      },
      {
        "text": "The first fails: \\(24\\) is not a square and \\(24\\) ends in \\(4\\), so some number ending in \\(4\\) is not a square",
        "correct": false,
        "feedback": "Chose The first fails: \\(24\\) is not a square and \\(24\\) ends in \\(4\\), so some number ending in \\(4\\) is not a square. \\(24\\) ends in \\(4\\) and lies between \\(16\\) and \\(25\\), so it is not a square, and the sentence written is true — but it is the second of Lakshmi's sentences that it refutes, not the first: her first sentence starts from a square and says what its last digit may be.",
        "misconceptionId": "G9-WRONGQ:r5-D"
      }
    ],
    "backward": "Squares of whole numbers and their last digits, from Chapter 2 (Ch2).",
    "forward": "The later proof work where a general rule has to be justified for every case rather than exhibited on one.",
    "misconceptions": [
      {
        "misconceptionId": "G9-OTHER:r5-B",
        "description": "Chose The first holds and the second fails, as \\(81\\) shows: \\(81\\) is a square and \\(81\\) ends in \\(1\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — The verdict on the two sentences is right, and \\(81 = 9 × 9\\) does end in \\(1\\) — but \\(81\\) agrees with both sentences at once, so it shows neither of them failing; the second sentence has to be tested on a number that ends in one of those six digits and is not a square, such as \\(6\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G9-NUMSET:r5-C",
        "description": "Chose The second holds, once the numbers meant are the squares themselves: \\(16\\), \\(25\\) and \\(36\\) end in \\(6\\), \\(5\\) and \\(6\\), and \\(49\\), \\(64\\) and \\(81\\) end in \\(9\\), \\(4\\) and \\(1\\), so every one of them ends in one of the six digits",
        "rootCause": "Number Set Classification Confused — All six last digits are read off correctly, but the second sentence is about every whole number ending in \\(0\\), \\(1\\), \\(4\\), \\(5\\), \\(6\\) or \\(9\\), and narrowing it to the squares makes it say only that squares are squares; \\(6\\) and \\(11\\) end in such digits and are not squares.",
        "remediation": "A number is rational if it can be written as a fraction of integers; its decimal either stops or repeats."
      },
      {
        "misconceptionId": "G9-WRONGQ:r5-D",
        "description": "Chose The first fails: \\(24\\) is not a square and \\(24\\) ends in \\(4\\), so some number ending in \\(4\\) is not a square",
        "rootCause": "Wrong Value Reported — \\(24\\) ends in \\(4\\) and lies between \\(16\\) and \\(25\\), so it is not a square, and the sentence written is true — but it is the second of Lakshmi's sentences that it refutes, not the first: her first sentence starts from a square and says what its last digit may be.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      }
    ]
  },
  {
    "itemId": "r6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Checking a short proof",
    "question": "Given: In triangle PQR, PQ = PR, and S is a point on QR between Q and R, with P joined to S. A student argues: \\((1)\\) angle PQS = angle PRS, because PQ = PR. \\((2)\\) angle QPS + angle PQS + angle PSQ = \\(180\\)°, because the three angles of triangle PQS add to \\(180\\)°. \\((3)\\) angle RPS + angle PRS + angle PSR = \\(180\\)°, because the three angles of triangle PRS add to \\(180\\)°. \\((4)\\) angle PSQ = angle PSR, because PS meets QR at S and the two angles it makes there are equal halves of the straight angle QSR. \\((5)\\) So angle QPS = angle RPS, because lines \\((2)\\) and \\((3)\\) are two totals of \\(180\\)°, and equals taken from equals leave equals, so the two remainders agree. Which line claims something the Given does not supply and no earlier line has shown?",
    "options": [
      {
        "text": "Line \\(1\\), which gets the angles at Q and R equal from PQ = PR, although a statement about two sides cannot by itself say anything about the sizes of two angles",
        "correct": false,
        "feedback": "Chose Line \\(1\\). PQ = PR is given, and the angles opposite two equal sides of a triangle are equal, a result already in hand, so the move from the sides to the angles is a real one; line \\((1)\\) makes that move without naming the result, which leaves its reason thin rather than missing.",
        "misconceptionId": "G9-WRONGQ:r6-A"
      },
      {
        "text": "Line \\(5\\), which takes equals from equals and leans on a common notion where a fact comparing triangle PQS with triangle PRS as wholes is what is wanted here",
        "correct": false,
        "feedback": "Chose Line \\(5\\). Line \\((5)\\) takes two equal totals of \\(180\\)° and removes equal pieces from each, and the common notion about equals taken from equals is the right warrant for that; what makes line \\((5)\\) worthless is that one of the pieces it removes comes from line \\((4)\\).",
        "misconceptionId": "G9-OTHER:r6-B"
      },
      {
        "text": "Line \\(2\\), which uses the angle sum of triangle PQS, although nothing in the Given says that P, Q and S are the corners of a triangle at all, S being a point taken on QR",
        "correct": false,
        "feedback": "Chose Line \\(2\\). P, Q and S do form a triangle: PQ is a side of triangle PQR, S lies on QR, and PS is drawn, so the angle sum applies to triangle PQS exactly as line \\((2)\\) uses it.",
        "misconceptionId": "G9-AREA:r6-C"
      },
      {
        "text": "Line \\(4\\), which halves the straight angle at S, although S is only placed between Q and R and nothing fixes PS so that the two angles it makes there come out equal",
        "correct": true,
        "feedback": "Correct. Lines \\((1)\\), \\((2)\\), \\((3)\\) and \\((5)\\) all offer reasons that carry them: the equal sides, the angle sum of each triangle, and the subtraction of equals. Line \\((4)\\) offers one that does not carry it. PS does meet QR at S, and what a line meeting another produces there is two angles totalling \\(180\\)°, not two equal halves of that total; halves would need PS at right angles to QR, and S is placed anywhere between Q and R. So the two angles at S may be any pair adding to \\(180\\)°, and lines \\((2)\\), \\((3)\\) and \\((5)\\) all lean on this."
      }
    ],
    "backward": "The three angles of a triangle adding to \\(180\\)°, from Stage 9 (S9-Ch5).",
    "forward": "Proofs about two triangles, where a pair of equal angles must be established before the rest of the argument leans on it.",
    "misconceptions": [
      {
        "misconceptionId": "G9-WRONGQ:r6-A",
        "description": "Chose Line \\(1\\), which gets the angles at Q and R equal from PQ = PR, although a statement about two sides cannot by itself say anything about the sizes of two angles",
        "rootCause": "Wrong Value Reported — PQ = PR is given, and the angles opposite two equal sides of a triangle are equal, a result already in hand, so the move from the sides to the angles is a real one; line \\((1)\\) makes that move without naming the result, which leaves its reason thin rather than missing.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G9-OTHER:r6-B",
        "description": "Chose Line \\(5\\), which takes equals from equals and leans on a common notion where a fact comparing triangle PQS with triangle PRS as wholes is what is wanted here",
        "rootCause": "Not Yet Grouped (Grade 9) — Line \\((5)\\) takes two equal totals of \\(180\\)° and removes equal pieces from each, and the common notion about equals taken from equals is the right warrant for that; what makes line \\((5)\\) worthless is that one of the pieces it removes comes from line \\((4)\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G9-AREA:r6-C",
        "description": "Chose Line \\(2\\), which uses the angle sum of triangle PQS, although nothing in the Given says that P, Q and S are the corners of a triangle at all, S being a point taken on QR",
        "rootCause": "Area Under a Graph Taken as the Wrong Shape — P, Q and S do form a triangle: PQ is a side of triangle PQR, S lies on QR, and PS is drawn, so the angle sum applies to triangle PQS exactly as line \\((2)\\) uses it.",
        "remediation": "Split the area under a speed-time graph into rectangles and triangles (½ × base × height), and stop at the time asked for."
      }
    ]
  },
  {
    "itemId": "r7",
    "order": 7,
    "cluster": "C6",
    "clusterName": "Checking a short proof",
    "question": "Given: the ray OQ lies inside angle POR, and angle POQ = angle QOR. A student writes: \\((1)\\) Angle POQ = angle QOR, which is given. \\((2)\\) Angle POR is made up of angle POQ and angle QOR, because OQ lies inside angle POR. \\((3)\\) Angle POR is greater than angle POQ, by the common notion that the whole is greater than the part. \\((4)\\) So angle POR is twice angle POQ. Which line only repeats something the question has already given, so that \"given\" is the whole of its reason?",
    "options": [
      {
        "text": "Lines \\((1)\\) and \\((2)\\) together, since each of them puts the \"Given\" into other words",
        "correct": false,
        "feedback": "Chose lines \\((1)\\) and \\((2)\\). Two lines were marked as repetitions where only one is. Line \\((2)\\) is not in the \"Given\": what is given is that OQ lies inside angle POR, and that angle POR is made up of the two smaller angles is drawn from that, so line \\((2)\\) earns its reason.",
        "misconceptionId": "G9-PARTIAL:r7-A"
      },
      {
        "text": "Line \\((3)\\), since the common notion it cites is itself handed to you, so line \\((3)\\) brings in no reason of its own",
        "correct": false,
        "feedback": "Chose line \\((3)\\). A common notion cited as a reason was taken for one of the question's givens. A common notion is something a line may appeal to, not something the question supplies: line \\((3)\\) uses it to reach a new statement, that the whole angle exceeds one of its parts.",
        "misconceptionId": "G9-RATIO:r7-B"
      },
      {
        "text": "Line \\((1)\\), since it copies the equality of the two angles as the question states it",
        "correct": true,
        "feedback": "Correct. Compare each line with the \"Given\". Lines \\((2)\\) and \\((3)\\) each draw something from it, and line \\((4)\\) follows from \\((1)\\) and \\((2)\\) together; line \\((1)\\) states the equality of the two angles exactly as the question supplies it, so no reason beyond \"given\" is available or wanted."
      },
      {
        "text": "Line \\((4)\\), since it is the statement the whole argument was built to reach",
        "correct": false,
        "feedback": "Chose line \\((4)\\). The destination of the argument was treated as needing no support. Line \\((4)\\) is where the earlier lines are finally put to work — equal parts making up a whole give a whole of twice one part — and that is reasoning, not repetition.",
        "misconceptionId": "G9-RATIO:r7-D"
      }
    ],
    "backward": "Adding two adjacent angles to make the angle they lie in, from Stage 9 (S9-Ch5).",
    "forward": "Chapter 12, where an angle argument is written out with the reason for each line beside it.",
    "misconceptions": [
      {
        "misconceptionId": "G9-PARTIAL:r7-A",
        "description": "Chose Lines \\((1)\\) and \\((2)\\) together, since each of them puts the \"Given\" into other words",
        "rootCause": "Partial Operation Applied (Brackets Not Respected) — Two lines were marked as repetitions where only one is.",
        "remediation": "Line \\((2)\\) is not in the \"Given\": what is given is that OQ lies inside angle POR, and that angle POR is made up of the two smaller angles is drawn from that, so line \\((2)\\) earns its reason."
      },
      {
        "misconceptionId": "G9-RATIO:r7-B",
        "description": "Chose Line \\((3)\\), since the common notion it cites is itself handed to you, so line \\((3)\\) brings in no reason of its own",
        "rootCause": "Ratio Parts or Order Mixed Up — A common notion cited as a reason was taken for one of the question's givens.",
        "remediation": "A common notion is something a line may appeal to, not something the question supplies: line \\((3)\\) uses it to reach a new statement, that the whole angle exceeds one of its parts."
      },
      {
        "misconceptionId": "G9-RATIO:r7-D",
        "description": "Chose Line \\((4)\\), since it is the statement the whole argument was built to reach",
        "rootCause": "Ratio Parts or Order Mixed Up — The destination of the argument was treated as needing no support.",
        "remediation": "Line \\((4)\\) is where the earlier lines are finally put to work — equal parts making up a whole give a whole of twice one part — and that is reasoning, not repetition."
      }
    ]
  },
  {
    "itemId": "r8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Verifying statements and finding counterexamples",
    "question": "Farhan works out \\(n^{3} + 2n\\) for \\(n = 1\\), \\(2\\), \\(3\\), \\(4\\) and \\(5\\), getting \\(3\\), \\(12\\), \\(33\\), \\(72\\) and \\(135\\), and finds that each one is a multiple of \\(3\\). What has he established?",
    "options": [
      {
        "text": "That the claim is as good as settled, because five cases in a row make it very likely and nothing further is needed",
        "correct": false,
        "feedback": "Chose that the claim is as good as settled, because five cases in a row make it very likely and nothing further is needed. Likely is not settled, and in mathematics the gap matters: there are claims that hold for the first five values, or the first fifty, and then fail. Five cases tell you about five values of \\(n\\).",
        "misconceptionId": "G9-OTHER:r8-A"
      },
      {
        "text": "That \\(n^{3} + 2n\\) is a multiple of \\(3\\) at \\(n = 1\\), \\(2\\), \\(3\\), \\(4\\) and \\(5\\), and that no case beyond \\(n = 5\\) has been tested",
        "correct": true,
        "feedback": "Correct. The five values are \\(3\\), \\(12\\), \\(33\\), \\(72\\) and \\(135\\), and each is divisible by \\(3\\), so the claim is confirmed at exactly those five positions. No value of \\(n\\) above \\(5\\) has been put in, so those positions remain open."
      },
      {
        "text": "That nothing at all has been learned, because a claim about every \\(n\\) cannot be touched by particular values of \\(n\\)",
        "correct": false,
        "feedback": "Chose that nothing at all has been learned, because a claim about every \\(n\\) cannot be touched by particular values of \\(n\\). Particular values do touch a general claim: a single one that failed would end it, and each one that works is one case the claim has survived. What the five cases do not do is cover the values not yet tried.",
        "misconceptionId": "G9-OTHER:r8-C"
      },
      {
        "text": "That every expression of the form \\(n^{3} + kn\\) is a multiple of \\(3\\), because the five cases fix the pattern",
        "correct": false,
        "feedback": "Chose that every expression of the form \\(n^{3} + kn\\) is a multiple of \\(3\\), because the five cases fix the pattern. The checks were all done with \\(k = 2\\), so they say nothing about other values of \\(k\\); with \\(k = 1\\) and \\(n = 1\\) the expression gives \\(2\\), which is not a multiple of \\(3\\).",
        "misconceptionId": "G9-OTHER:r8-D"
      }
    ],
    "backward": "Working out a power and testing the result for divisibility by \\(3\\), from Chapter 1 (Ch1).",
    "forward": "The later work where a divisibility claim about every \\(n\\) has to be argued from the form of the expression rather than from a run of cases.",
    "misconceptions": [
      {
        "misconceptionId": "G9-OTHER:r8-A",
        "description": "Chose That the claim is as good as settled, because five cases in a row make it very likely and nothing further is needed",
        "rootCause": "Not Yet Grouped (Grade 9) — Because five cases in a row make it very likely and nothing further is needed.",
        "remediation": "Likely is not settled, and in mathematics the gap matters: there are claims that hold for the first five values, or the first fifty, and then fail. Five cases tell you about five values of \\(n\\)."
      },
      {
        "misconceptionId": "G9-OTHER:r8-C",
        "description": "Chose That nothing at all has been learned, because a claim about every \\(n\\) cannot be touched by particular values of \\(n\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — Because a claim about every \\(n\\) cannot be touched by particular values of \\(n\\).",
        "remediation": "Particular values do touch a general claim: a single one that failed would end it, and each one that works is one case the claim has survived. What the five cases do not do is cover the values not yet tried."
      },
      {
        "misconceptionId": "G9-OTHER:r8-D",
        "description": "Chose That every expression of the form \\(n^{3} + kn\\) is a multiple of \\(3\\), because the five cases fix the pattern",
        "rootCause": "Not Yet Grouped (Grade 9) — Because the five cases fix the pattern.",
        "remediation": "The checks were all done with \\(k = 2\\), so they say nothing about other values of \\(k\\); with \\(k = 1\\) and \\(n = 1\\) the expression gives \\(2\\), which is not a multiple of \\(3\\)."
      }
    ]
  },
  {
    "itemId": "r9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "The fifth postulate and its equivalent forms; what depends on it",
    "question": "Euclid's Proposition \\(28\\) says that if a straight line crossing two straight lines makes the two interior angles on one side total two right angles, then the two lines never meet. He proves it without the fifth postulate. Is the converse of Proposition \\(28\\) true, which sentence is that converse, and why is it true?",
    "options": [
      {
        "text": "The converse is true because it says what never meeting means: two lines are called parallel when the interior angles they make with a crossing line total two right angles, which makes it a definition",
        "correct": false,
        "feedback": "Chose the definition reading. Euclid defines parallel straight lines as lines in the same plane that do not meet one another however far they are produced, with no angles in the definition. The total of two right angles is a property proved about such lines, and it is the very thing Proposition \\(29\\) has to establish.",
        "misconceptionId": "G9-OTHER:r9-A"
      },
      {
        "text": "The converse, that if those two interior angles do not total two right angles then the two lines meet, is true, and it may be had from Proposition \\(28\\) alone, without any appeal to Proposition \\(29\\)",
        "correct": false,
        "feedback": "Chose the sentence with both parts negated, got from Proposition \\(28\\) alone. Negating the condition and the conclusion while leaving them in place gives the inverse, which is a third sentence again: the converse exchanges the two parts and negates neither, running from the lines never meeting to the total of two right angles, while the contrapositive exchanges them and negates both, giving that if the lines do meet then those angles do not total two right angles. Only the contrapositive comes free with Proposition \\(28\\). The inverse does not, because an inverse carries exactly what the converse carries, each being the contrapositive of the other, so this sentence waits on Proposition \\(29\\) and the fifth postulate in the same way the converse does, and Proposition \\(28\\) alone will never deliver it.",
        "misconceptionId": "G9-PROPORTION:r9-B"
      },
      {
        "text": "The converse is true because it is the fifth postulate written out again: the postulate already settles what the two interior angles do when two lines never meet however far produced",
        "correct": false,
        "feedback": "Chose the reading that this is the fifth postulate again. The fifth postulate speaks of interior angles totalling less than two right angles and concludes that the lines meet. It says nothing at all about lines that never meet, so it cannot be the same sentence as one whose condition is that they never meet.",
        "misconceptionId": "G9-OTHER:r9-C"
      },
      {
        "text": "The converse, that if the two lines never meet then those two interior angles total two right angles, is true, and it is Proposition \\(29\\), the first proposition for which Euclid needs the fifth postulate",
        "correct": true,
        "feedback": "Correct. The converse exchanges the two parts without negating either: it starts from the lines never meeting and ends at the total of two right angles. That statement is Proposition \\(29\\), and unlike Proposition \\(28\\) it cannot be had without the fifth postulate, so the converse is true but on a different footing from the proposition it came from."
      }
    ],
    "backward": "The equal and supplementary angle pairs at two parallel lines, from Stage 9 (S9-Ch5).",
    "forward": "Chapter 15, where results proved about a circle are used alongside their converses, each cited separately.",
    "misconceptions": [
      {
        "misconceptionId": "G9-OTHER:r9-A",
        "description": "Chose The converse is true because it says what never meeting means: two lines are called parallel when the interior angles they make with a crossing line total two right angles, which makes it a definition",
        "rootCause": "Not Yet Grouped (Grade 9) — Euclid defines parallel straight lines as lines in the same plane that do not meet one another however far they are produced, with no angles in the definition.",
        "remediation": "The total of two right angles is a property proved about such lines, and it is the very thing Proposition \\(29\\) has to establish."
      },
      {
        "misconceptionId": "G9-PROPORTION:r9-B",
        "description": "Chose The converse, that if those two interior angles do not total two right angles then the two lines meet, is true, and it may be had from Proposition \\(28\\) alone, without any appeal to Proposition \\(29\\)",
        "rootCause": "Direct and Inverse Proportion Confused — Got from Proposition \\(28\\) alone.",
        "remediation": "Negating the condition and the conclusion while leaving them in place gives the inverse, which is a third sentence again: the converse exchanges the two parts and negates neither, running from the lines never meeting to the total of two right angles, while the contrapositive exchanges them and negates both, giving that if the lines do meet then those angles do not total two right angles. Only the contrapositive comes free with Proposition \\(28\\). The inverse does not, because an inverse carries exactly what the converse carries, each being the contrapositive of the other, so this sentence waits on Proposition \\(29\\) and the fifth postulate in the same way the converse does, and Proposition \\(28\\) alone will never deliver it."
      },
      {
        "misconceptionId": "G9-OTHER:r9-C",
        "description": "Chose The converse is true because it is the fifth postulate written out again: the postulate already settles what the two interior angles do when two lines never meet however far produced",
        "rootCause": "Not Yet Grouped (Grade 9) — The fifth postulate speaks of interior angles totalling less than two right angles and concludes that the lines meet.",
        "remediation": "It says nothing at all about lines that never meet, so it cannot be the same sentence as one whose condition is that they never meet."
      }
    ]
  },
  {
    "itemId": "r10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Inductive and deductive reasoning; theorems, conjectures and axioms",
    "question": "A student notices something about two-digit numbers and their reverses, and argues: \\((1)\\) \\(52 − 25 = 27\\), \\(71 − 17 = 54\\), \\(94 − 49 = 45\\) and \\(63 − 36 = 27\\), and each answer is a multiple of \\(9\\). \\((2)\\) In words: subtracting a two-digit number from the number with the same two digits the other way round always leaves a multiple of \\(9\\). \\((3)\\) Write the larger number as \\(10a + b\\), so the reverse is \\(10b + a\\); then \\((10a + b) − (10b + a) = 9a − 9b = 9(a − b)\\), a multiple of \\(9\\) whatever the digits a and b are. \\((4)\\) Checking line \\(3\\) on \\(52\\): \\(a = 5\\) and \\(b = 2\\), and \\(9 × (5 − 2) = 27\\). \\((5)\\) \\(81 − 18 = 63\\) and \\(72 − 27 = 45\\), both multiples of \\(9\\). Which line turns the conjecture into a proof?",
    "options": [
      {
        "text": "Line \\(5\\), where \\(81 − 18 = 63\\) and \\(72 − 27 = 45\\) are worked out and both are multiples of \\(9\\): this adds two cases to the four in line \\(1\\)",
        "correct": false,
        "feedback": "Chose line \\(5\\), where \\(81 − 18 = 63\\) and \\(72 − 27 = 45\\). Two further subtractions bring the evidence up to six cases out of all the two-digit numbers, which strengthens the conjecture without proving it; the line that reaches all of them works in letters, not in digits.",
        "misconceptionId": "G9-INCOMPLETE:r10-A"
      },
      {
        "text": "Line \\(2\\), where the four answers \\(27\\), \\(54\\), \\(45\\) and \\(27\\) are put into words as always leaving a multiple of \\(9\\): this states in words what is to be proved",
        "correct": false,
        "feedback": "Chose line \\(2\\), where \\(27\\), \\(54\\), \\(45\\) and \\(27\\) become the words \"always leaves a multiple of \\(9\\)\". Putting the pattern into words makes the wording general, which is not the same as making the claim proved: line \\(2\\) says of every two-digit number what line \\(1\\) found of four of them, and it offers no reason why.",
        "misconceptionId": "G9-OTHER:r10-B"
      },
      {
        "text": "Line \\(3\\), where the numbers become \\(10a + b\\) and \\(10b + a\\) and the difference comes out as \\(9(a − b)\\), a multiple of \\(9\\) for any digits a and b",
        "correct": true,
        "feedback": "Correct. Any two-digit number is \\(10a + b\\) with a and b its digits, and its reverse is \\(10b + a\\); subtracting gives \\(9a − 9b\\), and taking the \\(9\\) out gives \\(9(a − b)\\), which is \\(9\\) times a whole number. Since a and b were given no values, all the two-digit numbers are covered in one line."
      },
      {
        "text": "Line \\(4\\), where \\(a = 5\\) and \\(b = 2\\) are put into \\(9(a − b)\\) to give \\(9 × 3 = 27\\), matching \\(52 − 25\\): this tests the algebra at one pair of digits",
        "correct": false,
        "feedback": "Chose line \\(4\\), where \\(9 × 3 = 27\\) is matched against \\(52 − 25\\). That checks the algebra of line \\(3\\) at the single pair \\(a = 5\\) and \\(b = 2\\); a check like that can catch an error in the working and adds nothing to how far the result reaches.",
        "misconceptionId": "G9-SIMULT:r10-D"
      }
    ],
    "backward": "Writing a two-digit number as \\(10a + b\\) and taking out a common factor, from Chapter 2 (Ch2).",
    "forward": "Used wherever a pattern in the digits has to be argued algebraically before it is relied on.",
    "misconceptions": [
      {
        "misconceptionId": "G9-INCOMPLETE:r10-A",
        "description": "Chose Line \\(5\\), where \\(81 − 18 = 63\\) and \\(72 − 27 = 45\\) are worked out and both are multiples of \\(9\\): this adds two cases to the four in line \\(1\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Where \\(81 − 18 = 63\\) and \\(72 − 27 = 45\\).",
        "remediation": "Two further subtractions bring the evidence up to six cases out of all the two-digit numbers, which strengthens the conjecture without proving it; the line that reaches all of them works in letters, not in digits."
      },
      {
        "misconceptionId": "G9-OTHER:r10-B",
        "description": "Chose Line \\(2\\), where the four answers \\(27\\), \\(54\\), \\(45\\) and \\(27\\) are put into words as always leaving a multiple of \\(9\\): this states in words what is to be proved",
        "rootCause": "Not Yet Grouped (Grade 9) — Where \\(27\\), \\(54\\), \\(45\\) and \\(27\\) become the words \"always leaves a multiple of \\(9\\)\".",
        "remediation": "Putting the pattern into words makes the wording general, which is not the same as making the claim proved: line \\(2\\) says of every two-digit number what line \\(1\\) found of four of them, and it offers no reason why."
      },
      {
        "misconceptionId": "G9-SIMULT:r10-D",
        "description": "Chose Line \\(4\\), where \\(a = 5\\) and \\(b = 2\\) are put into \\(9(a − b)\\) to give \\(9 × 3 = 27\\), matching \\(52 − 25\\): this tests the algebra at one pair of digits",
        "rootCause": "Simultaneous Equations Substitution Error — Where \\(9 × 3 = 27\\) is matched against \\(52 − 25\\).",
        "remediation": "That checks the algebra of line \\(3\\) at the single pair \\(a = 5\\) and \\(b = 2\\); a check like that can catch an error in the working and adds nothing to how far the result reaches."
      }
    ]
  },
  {
    "itemId": "r11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Statements: always true, sometimes true, false; quantifiers, converse, contrapositive",
    "question": "Among these pairs of statements about quadrilaterals, which is a true statement whose converse is false, and what breaks the converse?",
    "options": [
      {
        "text": "'If a quadrilateral is a rhombus, then its four sides are equal' is true, and its converse holds as well, since a quadrilateral with four equal sides is a rhombus",
        "correct": false,
        "feedback": "Chose 'If a quadrilateral is a rhombus, then its four sides are equal' is true, and its converse holds as well, since a quadrilateral with four equal sides is a rhombus. Both halves are right — a rhombus has four equal sides, and four equal sides make a rhombus — and that is why this pair answers nothing: where a converse is true, there is no figure that breaks it.",
        "misconceptionId": "G9-SIMULT:r11-A"
      },
      {
        "text": "'If a quadrilateral is a square, then its four sides are equal' is true, and its converse fails for a rhombus with angles of \\(60\\)°, \\(120\\)°, \\(60\\)° and \\(120\\)°, which has four equal sides and is not a square",
        "correct": true,
        "feedback": "Correct. Every square has four equal sides, so the statement is true; its converse starts from four equal sides and claims a square, and a rhombus with angles of \\(60\\)°, \\(120\\)°, \\(60\\)° and \\(120\\)° has four equal sides while two of its angles are \\(60\\)°, so it is not a square and the converse is false."
      },
      {
        "text": "'If a quadrilateral has four equal sides, then it is a square' is the statement, and what breaks it is a rhombus with angles of \\(60\\)°, \\(120\\)°, \\(60\\)° and \\(120\\)°, while its converse holds for every square",
        "correct": false,
        "feedback": "Chose 'If a quadrilateral has four equal sides, then it is a square' is the statement, and what breaks it is a rhombus with angles of \\(60\\)°, \\(120\\)°, \\(60\\)° and \\(120\\)°, while its converse holds for every square. The rhombus does break that sentence, and the converse named is true for every square — but the pair has been put the wrong way round: what is wanted is a true statement with a false converse, and here the statement is the one that fails.",
        "misconceptionId": "G9-ROUND:r11-C"
      },
      {
        "text": "The statement 'a square has four equal sides' is true, and its converse 'if a quadrilateral is not a square, then its four sides are not equal' fails for a rhombus with angles of \\(60\\)° and \\(120\\)°",
        "correct": false,
        "feedback": "Chose The statement 'a square has four equal sides' is true, and its converse 'if a quadrilateral is not a square, then its four sides are not equal' fails for a rhombus with angles of \\(60\\)° and \\(120\\)°. The statement is the right one and the rhombus is the right figure, but the quoted sentence negates both halves and leaves them in their original order, which is the inverse; the converse reads 'if a quadrilateral has four equal sides, then it is a square'.",
        "misconceptionId": "G9-PROPORTION:r11-D"
      }
    ],
    "backward": "The properties of a square and a rhombus, from Stage 9 (S9-Ch7).",
    "forward": "The parallelogram proofs of Chapter 14 (Ch14), where a property and the property that implies it are kept apart.",
    "misconceptions": [
      {
        "misconceptionId": "G9-SIMULT:r11-A",
        "description": "Chose 'If a quadrilateral is a rhombus, then its four sides are equal' is true, and its converse holds as well, since a quadrilateral with four equal sides is a rhombus",
        "rootCause": "Simultaneous Equations Substitution Error — Both halves are right — a rhombus has four equal sides, and four equal sides make a rhombus — and that is why this pair answers nothing: where a converse is true, there is no figure that breaks it.",
        "remediation": "Substitute each x into the same original equation and check the pair satisfies both equations."
      },
      {
        "misconceptionId": "G9-ROUND:r11-C",
        "description": "Chose 'If a quadrilateral has four equal sides, then it is a square' is the statement, and what breaks it is a rhombus with angles of \\(60\\)°, \\(120\\)°, \\(60\\)° and \\(120\\)°, while its converse holds for every square",
        "rootCause": "Rounding or Significant Figures Error — The rhombus does break that sentence, and the converse named is true for every square — but the pair has been put the wrong way round: what is wanted is a true statement with a false converse, and here the statement is the one that fails.",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      },
      {
        "misconceptionId": "G9-PROPORTION:r11-D",
        "description": "Chose The statement 'a square has four equal sides' is true, and its converse 'if a quadrilateral is not a square, then its four sides are not equal' fails for a rhombus with angles of \\(60\\)° and \\(120\\)°",
        "rootCause": "Direct and Inverse Proportion Confused — The statement is the right one and the rhombus is the right figure, but the quoted sentence negates both halves and leaves them in their original order, which is the inverse; the converse reads 'if a quadrilateral has four equal sides, then it is a square'.",
        "remediation": "Direct: both grow together (y = kx). Inverse: one grows as the other shrinks (y = k/x). Find k first."
      }
    ]
  },
  {
    "itemId": "r12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Checking a short proof",
    "question": "Given: In triangle ABC, AB = AC and angle BAC = \\(50\\)°. A student sets out to prove that angle ABC = \\(65\\)°, and argues: \\((1)\\) angle BAC = \\(50\\)°, which is given. \\((2)\\) angle ABC = angle ACB, since the angles facing the two equal sides AB and AC are equal. \\((3)\\) angle ABC = \\(65\\)°, so angle ACB = \\(65\\)° as well by line \\((2)\\). \\((4)\\) \\(50\\)° + \\(65\\)° + \\(65\\)° = \\(180\\)°, and the three angles of triangle ABC add to \\(180\\)°, so the three sizes fit together. \\((5)\\) So angle ABC = \\(65\\)°. Which line of the working assumes the result the proof is meant to produce, and in what form?",
    "options": [
      {
        "text": "Line \\(3\\), where angle ABC is set at \\(65\\)° by hand and line \\((2)\\) passes that same \\(65\\)° to angle ACB, so the size in question is supplied",
        "correct": true,
        "feedback": "Correct. The proof owes the size of angle ABC. Line \\((3)\\) sets it at \\(65\\)° as a premise and line \\((2)\\) only spreads that figure to angle ACB, so \\(65\\)° was never obtained from the \\(50\\)° and the equal sides; the honest route is \\(50\\)° + \\(2\\) × angle ABC = \\(180\\)°, which yields \\(65\\)° rather than confirming it, and lines \\((4)\\) and \\((5)\\) do no more than check and repeat."
      },
      {
        "text": "Line \\(4\\), which brings the given \\(50\\)° into the sum after line \\((1)\\) has used it, so one given is made to carry two pieces of the working",
        "correct": false,
        "feedback": "Chose Line \\(4\\). The \\(50\\)° does stand in two places, at line \\((1)\\) and inside the sum, but using a given wherever the working needs it is ordinary bookkeeping; line \\((4)\\) tests three sizes for fit, and the size being tested reached the page one line before.",
        "misconceptionId": "G9-OTHER:r12-B"
      },
      {
        "text": "Line \\(1\\), which copies the given \\(50\\)° at A into the working, so the proof opens with a size nothing in it has reasoned out",
        "correct": false,
        "feedback": "Chose Line \\(1\\). The \\(50\\)° at A is handed over by the Given, and writing a given down is how a proof starts; nothing about the angle at B comes out of line \\((1)\\), and the angle at B is where the working has to arrive.",
        "misconceptionId": "G9-OTHER:r12-C"
      },
      {
        "text": "Line \\(2\\), which has the angles at B and C equal because AB and AC are, so an equality of angles is claimed before either has a size",
        "correct": false,
        "feedback": "Chose Line \\(2\\). The two angles facing the equal sides AB and AC are equal, a result settled in earlier years, so line \\((2)\\) may say so without knowing either size; an equality between two angles is not where a particular number entered the proof.",
        "misconceptionId": "G9-INCOMPLETE:r12-D"
      }
    ],
    "backward": "The angle sum of a triangle, from Stage 9 (S9-Ch5).",
    "forward": "Later proofs where an unknown is found from an equation instead of guessed and verified.",
    "misconceptions": [
      {
        "misconceptionId": "G9-OTHER:r12-B",
        "description": "Chose Line \\(4\\), which brings the given \\(50\\)° into the sum after line \\((1)\\) has used it, so one given is made to carry two pieces of the working",
        "rootCause": "Not Yet Grouped (Grade 9) — The \\(50\\)° does stand in two places, at line \\((1)\\) and inside the sum, but using a given wherever the working needs it is ordinary bookkeeping; line \\((4)\\) tests three sizes for fit, and the size being tested reached the page one line before.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G9-OTHER:r12-C",
        "description": "Chose Line \\(1\\), which copies the given \\(50\\)° at A into the working, so the proof opens with a size nothing in it has reasoned out",
        "rootCause": "Not Yet Grouped (Grade 9) — The \\(50\\)° at A is handed over by the Given, and writing a given down is how a proof starts; nothing about the angle at B comes out of line \\((1)\\), and the angle at B is where the working has to arrive.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G9-INCOMPLETE:r12-D",
        "description": "Chose Line \\(2\\), which has the angles at B and C equal because AB and AC are, so an equality of angles is claimed before either has a size",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — The two angles facing the equal sides AB and AC are equal, a result settled in earlier years, so line \\((2)\\) may say so without knowing either size; an equality between two angles is not where a particular number entered the proof.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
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
  title: "Euclid, Reasoning and Proof — Advanced Core",
  subtitle: "Grade 9 · Level 2 · Advanced Core",
  description: "Euclid's definitions, postulates and common notions, the fifth postulate and its equivalents, statements, quantifiers, converse and contrapositive, verifying and counterexamples, inductive and deductive reasoning, checking a short proof — warm-up, diagnostic, and spaced recheck for advanced core.",
  clusterNames: CLUSTER_NAMES,
  gateReviewHTML: "<p><strong>Warm-up done.</strong> Nearly every question now takes two or three steps rather than one. Expect to apply a rule and then test whether its converse also holds, or to find a case that works and a case that fails before you can say that a statement is only sometimes true. A statement and its converse are different statements: one can be true while the other is false, and a few questions here turn on exactly that. Read each option to the end — two options often share the same verdict and differ only in the case they offer to settle it, and only one of those cases does settle it.</p>",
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
