// Sequences, Functions and Graphs — Grade 7, Level 2 (Advanced Core).
// Warm-up, diagnostic and spaced recheck items, converted from
// ch06-sequences-functions-graphs-level-2.json (v4 text bank) by seed/tools/convertG7Json.js.
// Run with: node seed/mathSeedG7Ch6SequencesFunctionsGraphsL2.js
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const MathChapter = require('../model/MathChapter');
const MathQuestion = require('../model/MathQuestion');

const GRADE = "grade-7";
const GRADE_LABEL = "Grade 7";
const CHAPTER_SLUG = "ch-6-sequences-functions-graphs";
const CHAPTER_NAME = "Sequences, Functions and Graphs";
const LEVEL = 2;

const CLUSTER_NAMES = {
  "C1": "Term-to-term rules and sequences",
  "C2": "The nth term",
  "C3": "Functions",
  "C4": "Tables of values and coordinates",
  "C5": "Straight-line graphs",
  "C6": "Interpreting graphs"
};

const warmupItems = [
  {
    "itemId": "w1",
    "order": 1,
    "cluster": "C1",
    "clusterName": "Term-to-term rules and sequences",
    "question": "What is the rule for \\(−3\\), \\(−9\\), \\(−15\\), \\(−21\\)?",
    "options": [
      {
        "text": "add \\(6\\)",
        "correct": false,
        "feedback": "Chose add \\(6\\). Saw that the gap between neighbours is \\(6\\) and took it as adding, but adding \\(6\\) to \\(−9\\) gives \\(−3\\), not \\(−15\\); the terms fall, so the rule is subtract \\(6\\).",
        "misconceptionId": "G7-SEQSTEP:w1-A"
      },
      {
        "text": "subtract \\(3\\)",
        "correct": false,
        "feedback": "Chose subtract \\(3\\). Used the size of the first term as the step; subtracting \\(3\\) from \\(−3\\) gives \\(−6\\), not \\(−9\\), so the rule is subtract \\(6\\).",
        "misconceptionId": "G7-SEQSTEP:w1-B"
      },
      {
        "text": "subtract \\(6\\)",
        "correct": true,
        "feedback": "Correct. Each term is \\(6\\) less than the one before (\\(−3 − 6 = −9\\), \\(−9 − 6 = −15\\)), so the rule is subtract \\(6\\)."
      },
      {
        "text": "subtract \\(12\\)",
        "correct": false,
        "feedback": "Chose subtract \\(12\\). Used the gap between alternate terms \\((−9 − (−21) = 12)\\) as one step; subtracting \\(12\\) from \\(−3\\) gives \\(−15\\), not \\(−9\\), so the rule is subtract \\(6\\).",
        "misconceptionId": "G7-SEQSTEP:w1-D"
      }
    ],
    "retryHint": "Subtract one term from the next to find the gap, then decide whether the terms rise or fall.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-SEQSTEP:w1-A",
        "description": "Chose add \\(6\\)",
        "rootCause": "Sequence Step Found From the Wrong Gap (Sequence Rule) — Saw that the gap between neighbours is \\(6\\) and took it as adding, but adding \\(6\\) to \\(−9\\) gives \\(−3\\), not \\(−15\\); the terms fall, so the rule is subtract \\(6\\).",
        "remediation": "The step is the gap between neighbouring terms. If the gaps are not equal, test dividing: a multiplying rule has the same ratio each time."
      },
      {
        "misconceptionId": "G7-SEQSTEP:w1-B",
        "description": "Chose subtract \\(3\\)",
        "rootCause": "Sequence Step Found From the Wrong Gap (Sequence Rule) — Used the size of the first term as the step; subtracting \\(3\\) from \\(−3\\) gives \\(−6\\), not \\(−9\\), so the rule is subtract \\(6\\).",
        "remediation": "The step is the gap between neighbouring terms. If the gaps are not equal, test dividing: a multiplying rule has the same ratio each time."
      },
      {
        "misconceptionId": "G7-SEQSTEP:w1-D",
        "description": "Chose subtract \\(12\\)",
        "rootCause": "Sequence Step Found From the Wrong Gap (Sequence Rule) — Used the gap between alternate terms \\((−9 − (−21) = 12)\\) as one step; subtracting \\(12\\) from \\(−3\\) gives \\(−15\\), not \\(−9\\), so the rule is subtract \\(6\\).",
        "remediation": "The step is the gap between neighbouring terms. If the gaps are not equal, test dividing: a multiplying rule has the same ratio each time."
      }
    ]
  },
  {
    "itemId": "w2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Tables of values and coordinates",
    "question": "Which table matches \\(y = x + 9\\)?",
    "options": [
      {
        "text": "(\\(−2\\), \\(7\\)), (\\(−1\\), \\(8\\)), (\\(0\\), \\(9\\))",
        "correct": true,
        "feedback": "Correct. Add \\(9\\) to each \\(x\\): \\(−2 + 9 = 7\\), \\(−1 + 9 = 8\\), \\(0 + 9 = 9\\)."
      },
      {
        "text": "(\\(−2\\), \\(−11\\)), (\\(−1\\), \\(−10\\)), (\\(0\\), \\(−9\\))",
        "correct": false,
        "feedback": "Chose (\\(−2\\), \\(−11\\)), (\\(−1\\), \\(−10\\)), (\\(0\\), \\(−9\\)). Subtracted \\(9\\) instead of adding it (\\(−2 − 9 = −11\\), \\(−1 − 9 = −10\\), \\(0 − 9 = −9\\)); the rule adds \\(9\\), so \\(−2 + 9 = 7\\).",
        "misconceptionId": "G7-OPSWAP:w2-B"
      },
      {
        "text": "(\\(−2\\), \\(−18\\)), (\\(−1\\), \\(−9\\)), (\\(0\\), \\(0\\))",
        "correct": false,
        "feedback": "Chose (\\(−2\\), \\(−18\\)), (\\(−1\\), \\(−9\\)), (\\(0\\), \\(0\\)). Multiplied \\(x\\) by \\(9\\) (\\(−2 × 9 = −18\\), \\(−1 × 9 = −9\\)) instead of adding \\(9\\); the rule adds, so \\(−2 + 9 = 7\\).",
        "misconceptionId": "G7-OPSWAP:w2-C"
      },
      {
        "text": "(\\(−2\\), \\(11\\)), (\\(−1\\), \\(10\\)), (\\(0\\), \\(9\\))",
        "correct": false,
        "feedback": "Chose (\\(−2\\), \\(11\\)), (\\(−1\\), \\(10\\)), (\\(0\\), \\(9\\)). Dropped the minus sign on each negative \\(x\\), so \\(9 + 2 = 11\\) and \\(9 + 1 = 10\\); with \\(x = −2\\) and \\(x = −1\\) the values are \\(7\\) and \\(8\\).",
        "misconceptionId": "G7-SIGN:w2-D"
      }
    ],
    "retryHint": "Work out \\(y\\) for each \\(x\\) in turn, adding the number the rule gives, and watch the sign of each negative \\(x\\).",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-OPSWAP:w2-B",
        "description": "Chose (\\(−2\\), \\(−11\\)), (\\(−1\\), \\(−10\\)), (\\(0\\), \\(−9\\))",
        "rootCause": "Wrong Operation Substituted — Subtracted \\(9\\) instead of adding it (\\(−2 − 9 = −11\\), \\(−1 − 9 = −10\\), \\(0 − 9 = −9\\)); the rule adds \\(9\\), so \\(−2 + 9 = 7\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G7-OPSWAP:w2-C",
        "description": "Chose (\\(−2\\), \\(−18\\)), (\\(−1\\), \\(−9\\)), (\\(0\\), \\(0\\))",
        "rootCause": "Wrong Operation Substituted — Multiplied \\(x\\) by \\(9\\) (\\(−2 × 9 = −18\\), \\(−1 × 9 = −9\\)) instead of adding \\(9\\); the rule adds, so \\(−2 + 9 = 7\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G7-SIGN:w2-D",
        "description": "Chose (\\(−2\\), \\(11\\)), (\\(−1\\), \\(10\\)), (\\(0\\), \\(9\\))",
        "rootCause": "Sign Error (Negative Numbers) — Dropped the minus sign on each negative \\(x\\), so \\(9 + 2 = 11\\) and \\(9 + 1 = 10\\); with \\(x = −2\\) and \\(x = −1\\) the values are \\(7\\) and \\(8\\).",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      }
    ]
  },
  {
    "itemId": "w3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "The nth term",
    "question": "Day \\(n\\) has \\(\\frac{n}{4} + 110\\) sweets in a jar. How many on day \\(36\\)?",
    "options": [
      {
        "text": "\\(254\\) sweets",
        "correct": false,
        "feedback": "Chose \\(254\\) sweets. Multiplied by \\(4\\) instead of dividing: \\(4 × 36 = 144\\) and \\(144 + 110 = 254\\). A quarter of \\(36\\) is \\(9\\), so \\(9 + 110 = 119\\).",
        "misconceptionId": "G7-OPSWAP:w3-A"
      },
      {
        "text": "\\(146\\) sweets",
        "correct": false,
        "feedback": "Chose \\(146\\) sweets. Used the whole day number instead of a quarter of it: \\(36 + 110 = 146\\). A quarter of \\(36\\) is \\(36 ÷ 4 = 9\\), so \\(9 + 110 = 119\\).",
        "misconceptionId": "G7-WRONGOP:w3-B"
      },
      {
        "text": "\\(9\\) sweets",
        "correct": false,
        "feedback": "Chose \\(9\\) sweets. Found a quarter of \\(36\\), \\(36 ÷ 4 = 9\\), and stopped before adding the \\(110\\). The jar holds \\(9 + 110 = 119\\).",
        "misconceptionId": "G7-SOLVEEND:w3-C"
      },
      {
        "text": "\\(119\\) sweets",
        "correct": true,
        "feedback": "Correct. On day \\(36\\) a quarter of \\(36\\) is \\(36 ÷ 4 = 9\\), then \\(9 + 110 = 119\\)."
      }
    ],
    "retryHint": "Work out the \\(\\frac{n}{4}\\) part on its own first, then add the \\(110\\).",
    "backward": "No Stage 7 source covers a term from an nth term with a fraction of \\(n\\); new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-OPSWAP:w3-A",
        "description": "Chose \\(254\\) sweets",
        "rootCause": "Wrong Operation Substituted — Multiplied by \\(4\\) instead of dividing: \\(4 × 36 = 144\\) and \\(144 + 110 = 254\\).",
        "remediation": "A quarter of \\(36\\) is \\(9\\), so \\(9 + 110 = 119\\)."
      },
      {
        "misconceptionId": "G7-WRONGOP:w3-B",
        "description": "Chose \\(146\\) sweets",
        "rootCause": "Wrong Operation Substituted — Used the whole day number instead of a quarter of it: \\(36 + 110 = 146\\).",
        "remediation": "A quarter of \\(36\\) is \\(36 ÷ 4 = 9\\), so \\(9 + 110 = 119\\)."
      },
      {
        "misconceptionId": "G7-SOLVEEND:w3-C",
        "description": "Chose \\(9\\) sweets",
        "rootCause": "Equation Solving Stopped Early (Last Step Skipped) — Found a quarter of \\(36\\), \\(36 ÷ 4 = 9\\), and stopped before adding the \\(110\\).",
        "remediation": "The jar holds \\(9 + 110 = 119\\)."
      }
    ]
  },
  {
    "itemId": "w4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Straight-line graphs",
    "question": "A line goes through (\\(0\\), \\(−3\\)) and rises \\(5\\) for each \\(1\\) across. Which equation?",
    "options": [
      {
        "text": "\\(y = −3x + 5\\)",
        "correct": false,
        "feedback": "Chose \\(y = −3x + 5\\). Swapped the two numbers, writing \\(−3x + 5\\), so \\(−3\\) multiplies \\(x\\); the rise of \\(5\\) per \\(1\\) across goes beside \\(x\\) and the \\(−3\\) is the constant.",
        "misconceptionId": "G7-GRADIENT:w4-A"
      },
      {
        "text": "\\(y = 5x − 3\\)",
        "correct": true,
        "feedback": "Correct. The point (\\(0\\), \\(−3\\)) is on the \\(y\\) axis, so the constant is \\(−3\\), and a rise of \\(5\\) per \\(1\\) across gives \\(5x\\): \\(y = 5x − 3\\)."
      },
      {
        "text": "\\(y = 5x + 3\\)",
        "correct": false,
        "feedback": "Chose \\(y = 5x + 3\\). Dropped the minus sign of the point (\\(0\\), \\(−3\\)), making the constant \\(3\\); the line crosses the \\(y\\) axis below \\(0\\), so the constant is \\(−3\\).",
        "misconceptionId": "G7-INTERCEPT:w4-C"
      },
      {
        "text": "\\(y = −5x − 3\\)",
        "correct": false,
        "feedback": "Chose \\(y = −5x − 3\\). Gave the rise a minus sign because the intercept is negative, writing \\(−5x\\); the line rises, so the gradient is \\(5\\), with no minus sign.",
        "misconceptionId": "G7-GRADIENT:w4-D"
      }
    ],
    "retryHint": "The point on the \\(y\\) axis gives the constant; the rise per \\(1\\) across gives the number beside \\(x\\).",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-GRADIENT:w4-A",
        "description": "Chose \\(y = −3x + 5\\)",
        "rootCause": "Gradient of a Graph Misread — Swapped the two numbers, writing \\(−3x + 5\\), so \\(−3\\) multiplies \\(x\\); the rise of \\(5\\) per \\(1\\) across goes beside \\(x\\) and the \\(−3\\) is the constant.",
        "remediation": "The gradient is how steep the graph is (change in y ÷ change in x), not how high it is; uphill left to right is positive."
      },
      {
        "misconceptionId": "G7-INTERCEPT:w4-C",
        "description": "Chose \\(y = 5x + 3\\)",
        "rootCause": "Axis Crossing Taken for the Point Asked For — Dropped the minus sign of the point (\\(0\\), \\(−3\\)), making the constant \\(3\\); the line crosses the \\(y\\) axis below \\(0\\), so the constant is \\(−3\\).",
        "remediation": "An axis crossing is where the other coordinate is 0; check whether the question wants that point or a different one on the curve."
      },
      {
        "misconceptionId": "G7-GRADIENT:w4-D",
        "description": "Chose \\(y = −5x − 3\\)",
        "rootCause": "Gradient of a Graph Misread — Gave the rise a minus sign because the intercept is negative, writing \\(−5x\\); the line rises, so the gradient is \\(5\\), with no minus sign.",
        "remediation": "The gradient is how steep the graph is (change in y ÷ change in x), not how high it is; uphill left to right is positive."
      }
    ]
  },
  {
    "itemId": "w5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Functions",
    "question": "A machine divides every input by \\(4\\) and outputs \\(38\\). Which input?",
    "options": [
      {
        "text": "input \\(34\\)",
        "correct": false,
        "feedback": "Chose input \\(34\\). Subtracted \\(4\\) from \\(38\\) as the opposite step: \\(38 − 4 = 34\\). The opposite of dividing is multiplying: \\(38 × 4 = 152\\).",
        "misconceptionId": "G7-WRONGOP:w5-A"
      },
      {
        "text": "input \\(9.5\\)",
        "correct": false,
        "feedback": "Chose input \\(9.5\\). Divided \\(38\\) by \\(4\\) again instead of undoing the division: \\(38 ÷ 4 = 9.5\\). Dividing is undone by multiplying: \\(38 × 4 = 152\\).",
        "misconceptionId": "G7-REARRANGE:w5-B"
      },
      {
        "text": "input \\(42\\)",
        "correct": false,
        "feedback": "Chose input \\(42\\). Added \\(4\\) to \\(38\\) as the opposite step: \\(38 + 4 = 42\\). The opposite of dividing is multiplying: \\(38 × 4 = 152\\).",
        "misconceptionId": "G7-WRONGOP:w5-C"
      },
      {
        "text": "input \\(152\\)",
        "correct": true,
        "feedback": "Correct. Multiplying undoes dividing by \\(4\\): \\(38 × 4 = 152\\), and \\(152 ÷ 4 = 38\\)."
      }
    ],
    "retryHint": "Decide which operation reverses the machine's, then use it on the output.",
    "backward": "No Stage 7 source covers finding an input by undoing a machine; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-WRONGOP:w5-A",
        "description": "Chose input \\(34\\)",
        "rootCause": "Wrong Operation Substituted — Subtracted \\(4\\) from \\(38\\) as the opposite step: \\(38 − 4 = 34\\).",
        "remediation": "The opposite of dividing is multiplying: \\(38 × 4 = 152\\)."
      },
      {
        "misconceptionId": "G7-REARRANGE:w5-B",
        "description": "Chose input \\(9.5\\)",
        "rootCause": "Inverse Operations Applied in Wrong Order — Divided \\(38\\) by \\(4\\) again instead of undoing the division: \\(38 ÷ 4 = 9.5\\).",
        "remediation": "Dividing is undone by multiplying: \\(38 × 4 = 152\\)."
      },
      {
        "misconceptionId": "G7-WRONGOP:w5-C",
        "description": "Chose input \\(42\\)",
        "rootCause": "Wrong Operation Substituted — Added \\(4\\) to \\(38\\) as the opposite step: \\(38 + 4 = 42\\).",
        "remediation": "The opposite of dividing is multiplying: \\(38 × 4 = 152\\)."
      }
    ]
  },
  {
    "itemId": "w6",
    "order": 6,
    "cluster": "C4",
    "clusterName": "Tables of values and coordinates",
    "question": "Where do \\(y = x + 4\\) and the table agree? Table: (\\(0\\), \\(1\\)), (\\(1\\), \\(3\\)), (\\(2\\), \\(5\\)), (\\(3\\), \\(7\\)), (\\(4\\), \\(9\\))",
    "options": [
      {
        "text": "\\(x = 7\\), where both give \\(3\\)",
        "correct": false,
        "feedback": "Chose \\(x = 7\\), where both give \\(3\\). Swapped the coordinates of the matching pair (\\(3\\), \\(7\\)), writing \\(7\\) for \\(x\\) and \\(3\\) for \\(y\\); at \\(x = 7\\) the rule gives \\(7 + 4 = 11\\).",
        "misconceptionId": "G7-COORDORDER:w6-A"
      },
      {
        "text": "\\(x = 4\\), where both give \\(9\\)",
        "correct": false,
        "feedback": "Chose \\(x = 4\\), where both give \\(9\\). Took the first \\(x\\) where the table is above the rule, \\(9\\) against \\(8\\), instead of where they are equal; at \\(x = 4\\) the rule gives \\(4 + 4 = 8\\), not \\(9\\).",
        "misconceptionId": "G7-WRONGOP:w6-B"
      },
      {
        "text": "\\(x = 3\\), where both give \\(7\\)",
        "correct": true,
        "feedback": "Correct. Work out \\(x + 4\\) for each row: at \\(x = 3\\) the rule gives \\(3 + 4 = 7\\) and the table gives \\(7\\)."
      },
      {
        "text": "\\(x = 0\\), where both give \\(1\\)",
        "correct": false,
        "feedback": "Chose \\(x = 0\\), where both give \\(1\\). Took the first row of the table, (\\(0\\), \\(1\\)), without testing the rule; at \\(x = 0\\) the rule gives \\(0 + 4 = 4\\), not \\(1\\).",
        "misconceptionId": "G7-INCOMPLETE:w6-D"
      }
    ],
    "retryHint": "Work out the rule for each \\(x\\) in the table and compare it with the table \\(y\\).",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-COORDORDER:w6-A",
        "description": "Chose \\(x = 7\\), where both give \\(3\\)",
        "rootCause": "Coordinates Written in the Wrong Order (x and y) — Swapped the coordinates of the matching pair (\\(3\\), \\(7\\)), writing \\(7\\) for \\(x\\) and \\(3\\) for \\(y\\); at \\(x = 7\\) the rule gives \\(7 + 4 = 11\\).",
        "remediation": "A pair is (x, y): across first, then up. Positive x is right of the vertical axis, positive y is above the horizontal axis; quadrants are numbered anticlockwise from the top right."
      },
      {
        "misconceptionId": "G7-WRONGOP:w6-B",
        "description": "Chose \\(x = 4\\), where both give \\(9\\)",
        "rootCause": "Wrong Operation Substituted — Took the first \\(x\\) where the table is above the rule, \\(9\\) against \\(8\\), instead of where they are equal; at \\(x = 4\\) the rule gives \\(4 + 4 = 8\\), not \\(9\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:w6-D",
        "description": "Chose \\(x = 0\\), where both give \\(1\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Took the first row of the table, (\\(0\\), \\(1\\)), without testing the rule; at \\(x = 0\\) the rule gives \\(0 + 4 = 4\\), not \\(1\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "w7",
    "order": 7,
    "cluster": "C2",
    "clusterName": "The nth term",
    "question": "The 15th layer of a tower has \\(8n − 5\\) blocks. How many?",
    "options": [
      {
        "text": "\\(115\\) blocks",
        "correct": true,
        "feedback": "Correct. Layer \\(15\\) means \\(n = 15\\): \\(8 × 15 = 120\\), then \\(120 − 5 = 115\\)."
      },
      {
        "text": "\\(120\\) blocks",
        "correct": false,
        "feedback": "Chose \\(120\\) blocks. Found \\(8 × 15 = 120\\) and left out the \\(5\\) to take away. Taking \\(5\\) away gives \\(120 − 5 = 115\\).",
        "misconceptionId": "G7-INCOMPLETE:w7-B"
      },
      {
        "text": "\\(125\\) blocks",
        "correct": false,
        "feedback": "Chose \\(125\\) blocks. Added the \\(5\\) instead of taking it away: \\(8 × 15 = 120\\) and \\(120 + 5 = 125\\). The rule takes \\(5\\) off: \\(120 − 5 = 115\\).",
        "misconceptionId": "G7-OPSWAP:w7-C"
      },
      {
        "text": "\\(18\\) blocks",
        "correct": false,
        "feedback": "Chose \\(18\\) blocks. Added \\(8\\) and \\(15\\) instead of multiplying them: \\(8 + 15 − 5 = 18\\). The coefficient multiplies the layer number: \\(8 × 15 = 120\\), then \\(120 − 5 = 115\\).",
        "misconceptionId": "G7-OPSWAP:w7-D"
      }
    ],
    "retryHint": "Multiply the layer number by \\(8\\) first, then take away \\(5\\).",
    "backward": "No Stage 7 source covers a term from an nth term with a negative constant; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-INCOMPLETE:w7-B",
        "description": "Chose \\(120\\) blocks",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Found \\(8 × 15 = 120\\) and left out the \\(5\\) to take away.",
        "remediation": "Taking \\(5\\) away gives \\(120 − 5 = 115\\)."
      },
      {
        "misconceptionId": "G7-OPSWAP:w7-C",
        "description": "Chose \\(125\\) blocks",
        "rootCause": "Wrong Operation Substituted — Added the \\(5\\) instead of taking it away: \\(8 × 15 = 120\\) and \\(120 + 5 = 125\\).",
        "remediation": "The rule takes \\(5\\) off: \\(120 − 5 = 115\\)."
      },
      {
        "misconceptionId": "G7-OPSWAP:w7-D",
        "description": "Chose \\(18\\) blocks",
        "rootCause": "Wrong Operation Substituted — Added \\(8\\) and \\(15\\) instead of multiplying them: \\(8 + 15 − 5 = 18\\).",
        "remediation": "The coefficient multiplies the layer number: \\(8 × 15 = 120\\), then \\(120 − 5 = 115\\)."
      }
    ]
  },
  {
    "itemId": "w8",
    "order": 8,
    "cluster": "C5",
    "clusterName": "Straight-line graphs",
    "question": "Which point lies on the line \\(x = 6\\)?",
    "options": [
      {
        "text": "(\\(−2\\), \\(6\\))",
        "correct": false,
        "feedback": "Chose (\\(−2\\), \\(6\\)). Swapped the coordinates, putting \\(6\\) second; on \\(x = 6\\) the first coordinate is \\(6\\), so the point is (\\(6\\), \\(−2\\)).",
        "misconceptionId": "G7-COORDORDER:w8-A"
      },
      {
        "text": "(\\(6\\), \\(−2\\))",
        "correct": true,
        "feedback": "Correct. Every point on \\(x = 6\\) has first coordinate \\(6\\), whatever the second one is, so (\\(6\\), \\(−2\\)) lies on it."
      },
      {
        "text": "(\\(0\\), \\(6\\))",
        "correct": false,
        "feedback": "Chose (\\(0\\), \\(6\\)). Read \\(x = 6\\) as a line through (\\(0\\), \\(6\\)), the point on the \\(y\\) axis; but (\\(0\\), \\(6\\)) has \\(x = 0\\), and the line \\(x = 6\\) crosses the \\(x\\) axis at (\\(6\\), \\(0\\)).",
        "misconceptionId": "G7-INTERCEPT:w8-C"
      },
      {
        "text": "(\\(−6\\), \\(−2\\))",
        "correct": false,
        "feedback": "Chose (\\(−6\\), \\(−2\\)). Copied the minus sign of the second coordinate onto the first, making \\(x = −6\\); every point on the line has \\(x = 6\\).",
        "misconceptionId": "G7-COORDORDER:w8-D"
      }
    ],
    "retryHint": "Check each point: the first number of a pair is its \\(x\\).",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-COORDORDER:w8-A",
        "description": "Chose (\\(−2\\), \\(6\\))",
        "rootCause": "Coordinates Written in the Wrong Order (x and y) — Swapped the coordinates, putting \\(6\\) second; on \\(x = 6\\) the first coordinate is \\(6\\), so the point is (\\(6\\), \\(−2\\)).",
        "remediation": "A pair is (x, y): across first, then up. Positive x is right of the vertical axis, positive y is above the horizontal axis; quadrants are numbered anticlockwise from the top right."
      },
      {
        "misconceptionId": "G7-INTERCEPT:w8-C",
        "description": "Chose (\\(0\\), \\(6\\))",
        "rootCause": "Axis Crossing Taken for the Point Asked For — Read \\(x = 6\\) as a line through (\\(0\\), \\(6\\)), the point on the \\(y\\) axis; but (\\(0\\), \\(6\\)) has \\(x = 0\\), and the line \\(x = 6\\) crosses the \\(x\\) axis at (\\(6\\), \\(0\\)).",
        "remediation": "An axis crossing is where the other coordinate is 0; check whether the question wants that point or a different one on the curve."
      },
      {
        "misconceptionId": "G7-COORDORDER:w8-D",
        "description": "Chose (\\(−6\\), \\(−2\\))",
        "rootCause": "Coordinates Written in the Wrong Order (x and y) — Copied the minus sign of the second coordinate onto the first, making \\(x = −6\\); every point on the line has \\(x = 6\\).",
        "remediation": "A pair is (x, y): across first, then up. Positive x is right of the vertical axis, positive y is above the horizontal axis; quadrants are numbered anticlockwise from the top right."
      }
    ]
  }
];

const diagnosticItems = [
  {
    "itemId": "d1",
    "order": 1,
    "cluster": "C1",
    "clusterName": "Term-to-term rules and sequences",
    "question": "Find the missing term in \\(−8\\), \\(−21\\), ☐, \\(−47\\).",
    "options": [
      {
        "text": "\\(−8\\)",
        "correct": false,
        "feedback": "Chose \\(−8\\). Added the step to \\(−21\\) \\((−21 + 13 = −8)\\) instead of subtracting it; the terms fall, so the missing term is \\(−21 − 13 = −34\\).",
        "misconceptionId": "G7-OPSWAP:d1-A"
      },
      {
        "text": "\\(34\\)",
        "correct": false,
        "feedback": "Chose \\(34\\). Ignored the minus signs, working with \\(8\\), \\(21\\) and \\(47\\) \\((21 + 13 = 34)\\), and wrote a positive answer; the terms are negative, so the answer is \\(−34\\).",
        "misconceptionId": "G7-SIGN:d1-B"
      },
      {
        "text": "\\(−34\\)",
        "correct": true,
        "feedback": "Correct. From \\(−8\\) to \\(−21\\) the terms fall by \\(13\\), so the missing term is \\(−21 − 13 = −34\\), and \\(−34 − 13 = −47\\) fits."
      },
      {
        "text": "\\(−29\\)",
        "correct": false,
        "feedback": "Chose \\(−29\\). Subtracted the size of the first term, \\(8\\), from \\(−21\\) \\((−21 − 8 = −29)\\) instead of the step \\(13\\); the step is the gap from \\(−8\\) to \\(−21\\), and \\(−21 − 13 = −34\\).",
        "misconceptionId": "G7-SEQSTEP:d1-D"
      }
    ],
    "backward": "No Stage 7 source covers finding a missing term in a decreasing sequence; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-OPSWAP:d1-A",
        "description": "Chose \\(−8\\)",
        "rootCause": "Wrong Operation Substituted — Added the step to \\(−21\\) \\((−21 + 13 = −8)\\) instead of subtracting it; the terms fall, so the missing term is \\(−21 − 13 = −34\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G7-SIGN:d1-B",
        "description": "Chose \\(34\\)",
        "rootCause": "Sign Error (Negative Numbers) — Ignored the minus signs, working with \\(8\\), \\(21\\) and \\(47\\) \\((21 + 13 = 34)\\), and wrote a positive answer; the terms are negative, so the answer is \\(−34\\).",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G7-SEQSTEP:d1-D",
        "description": "Chose \\(−29\\)",
        "rootCause": "Sequence Step Found From the Wrong Gap (Sequence Rule) — Subtracted the size of the first term, \\(8\\), from \\(−21\\) \\((−21 − 8 = −29)\\) instead of the step \\(13\\); the step is the gap from \\(−8\\) to \\(−21\\), and \\(−21 − 13 = −34\\).",
        "remediation": "The step is the gap between neighbouring terms. If the gaps are not equal, test dividing: a multiplying rule has the same ratio each time."
      }
    ]
  },
  {
    "itemId": "d2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Tables of values and coordinates",
    "question": "Which pair lies on \\(y = 4x − 3\\)?",
    "options": [
      {
        "text": "(\\(−2\\), \\(5\\))",
        "correct": false,
        "feedback": "Chose (\\(−2\\), \\(5\\)). Treated \\(4 × (−2)\\) as \\(8\\), losing the minus sign, and then took \\(3\\) away \\((8 − 3 = 5)\\); \\(4 × (−2) = −8\\), so \\(−8 − 3 = −11\\).",
        "misconceptionId": "G7-SIGN:d2-A"
      },
      {
        "text": "(\\(−2\\), \\(−11\\))",
        "correct": true,
        "feedback": "Correct. At \\(x = −2\\), \\(4 × (−2) − 3 = −8 − 3 = −11\\), so the pair is (\\(−2\\), \\(−11\\))."
      },
      {
        "text": "(\\(−11\\), \\(−2\\))",
        "correct": false,
        "feedback": "Chose (\\(−11\\), \\(−2\\)). Worked out the right numbers but wrote \\(y\\) before \\(x\\); a pair is (\\(x\\), \\(y\\)), so with \\(x = −2\\) it is (\\(−2\\), \\(−11\\)).",
        "misconceptionId": "G7-COORDORDER:d2-C"
      },
      {
        "text": "(\\(−2\\), \\(−5\\))",
        "correct": false,
        "feedback": "Chose (\\(−2\\), \\(−5\\)). Added \\(3\\) instead of subtracting it \\((−8 + 3 = −5)\\); the rule subtracts \\(3\\), so \\(−8 − 3 = −11\\).",
        "misconceptionId": "G7-OPSWAP:d2-D"
      }
    ],
    "backward": "No Stage 7 source covers finding a pair on a line; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-SIGN:d2-A",
        "description": "Chose (\\(−2\\), \\(5\\))",
        "rootCause": "Sign Error (Negative Numbers) — Treated \\(4 × (−2)\\) as \\(8\\), losing the minus sign, and then took \\(3\\) away \\((8 − 3 = 5)\\); \\(4 × (−2) = −8\\), so \\(−8 − 3 = −11\\).",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G7-COORDORDER:d2-C",
        "description": "Chose (\\(−11\\), \\(−2\\))",
        "rootCause": "Coordinates Written in the Wrong Order (x and y) — Worked out the right numbers but wrote \\(y\\) before \\(x\\); a pair is (\\(x\\), \\(y\\)), so with \\(x = −2\\) it is (\\(−2\\), \\(−11\\)).",
        "remediation": "A pair is (x, y): across first, then up. Positive x is right of the vertical axis, positive y is above the horizontal axis; quadrants are numbered anticlockwise from the top right."
      },
      {
        "misconceptionId": "G7-OPSWAP:d2-D",
        "description": "Chose (\\(−2\\), \\(−5\\))",
        "rootCause": "Wrong Operation Substituted — Added \\(3\\) instead of subtracting it \\((−8 + 3 = −5)\\); the rule subtracts \\(3\\), so \\(−8 − 3 = −11\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "d3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "The nth term",
    "question": "Find the nth term of \\(9\\), \\(14\\), \\(19\\), \\(24\\).",
    "options": [
      {
        "text": "\\(5n\\)",
        "correct": false,
        "feedback": "Chose \\(5n\\). Used the difference \\(5\\) as the whole rule, with no constant. At \\(n = 1\\), \\(5n\\) gives \\(5\\), but the first term is \\(9\\); the missing \\(4\\) is \\(9 − 5\\).",
        "misconceptionId": "G7-NTHRULE:d3-A"
      },
      {
        "text": "\\(n + 5\\)",
        "correct": false,
        "feedback": "Chose \\(n + 5\\). Added the difference \\(5\\) to \\(n\\) instead of multiplying \\(n\\) by it. At \\(n = 1\\), \\(n + 5\\) gives \\(1 + 5 = 6\\), but the first term is \\(9\\).",
        "misconceptionId": "G7-OPSWAP:d3-B"
      },
      {
        "text": "\\(5n − 4\\)",
        "correct": false,
        "feedback": "Chose \\(5n − 4\\). Found \\(5n\\) but took the gap of \\(4\\) away instead of adding it. At \\(n = 1\\), \\(5 × 1 − 4 = 1\\), but the first term is \\(9\\); \\(5 × 1 + 4 = 9\\).",
        "misconceptionId": "G7-OPSWAP:d3-C"
      },
      {
        "text": "\\(5n + 4\\)",
        "correct": true,
        "feedback": "Correct. The difference is \\(5\\), so start with \\(5n\\). At \\(n = 1\\), \\(5 × 1 = 5\\), and \\(9 − 5 = 4\\), so add \\(4\\)."
      }
    ],
    "backward": "No Stage 7 source covers the nth term of an increasing linear sequence; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-NTHRULE:d3-A",
        "description": "Chose \\(5n\\)",
        "rootCause": "Nth Rule Built Wrongly (Starting Value Missed) — Used the difference \\(5\\) as the whole rule, with no constant.",
        "remediation": "At \\(n = 1\\), \\(5n\\) gives \\(5\\), but the first term is \\(9\\); the missing \\(4\\) is \\(9 − 5\\)."
      },
      {
        "misconceptionId": "G7-OPSWAP:d3-B",
        "description": "Chose \\(n + 5\\)",
        "rootCause": "Wrong Operation Substituted — Added the difference \\(5\\) to \\(n\\) instead of multiplying \\(n\\) by it.",
        "remediation": "At \\(n = 1\\), \\(n + 5\\) gives \\(1 + 5 = 6\\), but the first term is \\(9\\)."
      },
      {
        "misconceptionId": "G7-OPSWAP:d3-C",
        "description": "Chose \\(5n − 4\\)",
        "rootCause": "Wrong Operation Substituted — Found \\(5n\\) but took the gap of \\(4\\) away instead of adding it.",
        "remediation": "At \\(n = 1\\), \\(5 × 1 − 4 = 1\\), but the first term is \\(9\\); \\(5 × 1 + 4 = 9\\)."
      }
    ]
  },
  {
    "itemId": "d4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Straight-line graphs",
    "question": "Which line is parallel to \\(y = 2x + 5\\)?",
    "options": [
      {
        "text": "\\(y = 2x − 6\\)",
        "correct": true,
        "feedback": "Correct. Parallel lines have the same gradient; \\(y = 2x + 5\\) has gradient \\(2\\), and \\(y = 2x − 6\\) has gradient \\(2\\) with a different intercept, \\(−6\\)."
      },
      {
        "text": "\\(y = 5x + 2\\)",
        "correct": false,
        "feedback": "Chose \\(y = 5x + 2\\). Swapped the gradient and the intercept, writing \\(5x + 2\\), so the gradient is \\(5\\); parallel lines share the gradient \\(2\\).",
        "misconceptionId": "G7-GRADIENT:d4-B"
      },
      {
        "text": "\\(y = 4x + 5\\)",
        "correct": false,
        "feedback": "Chose \\(y = 4x + 5\\). Kept the intercept \\(5\\) and changed the gradient to \\(4\\), taking parallel to mean the same intercept; \\(y = 4x + 5\\) has gradient \\(4\\), not \\(2\\).",
        "misconceptionId": "G7-GRADIENT:d4-C"
      },
      {
        "text": "\\(y = −2x − 6\\)",
        "correct": false,
        "feedback": "Chose \\(y = −2x − 6\\). Reversed the direction, taking parallel lines to tilt opposite ways, so gradient \\(−2\\); \\(y = −2x − 6\\) falls while \\(y = 2x + 5\\) rises.",
        "misconceptionId": "G7-GRADIENT:d4-D"
      }
    ],
    "backward": "No Stage 7 source covers which lines are parallel; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-GRADIENT:d4-B",
        "description": "Chose \\(y = 5x + 2\\)",
        "rootCause": "Gradient of a Graph Misread — Swapped the gradient and the intercept, writing \\(5x + 2\\), so the gradient is \\(5\\); parallel lines share the gradient \\(2\\).",
        "remediation": "The gradient is how steep the graph is (change in y ÷ change in x), not how high it is; uphill left to right is positive."
      },
      {
        "misconceptionId": "G7-GRADIENT:d4-C",
        "description": "Chose \\(y = 4x + 5\\)",
        "rootCause": "Gradient of a Graph Misread — Kept the intercept \\(5\\) and changed the gradient to \\(4\\), taking parallel to mean the same intercept; \\(y = 4x + 5\\) has gradient \\(4\\), not \\(2\\).",
        "remediation": "The gradient is how steep the graph is (change in y ÷ change in x), not how high it is; uphill left to right is positive."
      },
      {
        "misconceptionId": "G7-GRADIENT:d4-D",
        "description": "Chose \\(y = −2x − 6\\)",
        "rootCause": "Gradient of a Graph Misread — Reversed the direction, taking parallel lines to tilt opposite ways, so gradient \\(−2\\); \\(y = −2x − 6\\) falls while \\(y = 2x + 5\\) rises.",
        "remediation": "The gradient is how steep the graph is (change in y ÷ change in x), not how high it is; uphill left to right is positive."
      }
    ]
  },
  {
    "itemId": "d5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Functions",
    "question": "Machine: multiply by \\(4\\), then add \\(8\\). Output \\(140\\). Which input?",
    "options": [
      {
        "text": "input \\(132\\)",
        "correct": false,
        "feedback": "Chose input \\(132\\). Subtracted \\(8\\) from \\(140\\) and stopped; multiplying by \\(4\\) is still to be undone: \\(132 ÷ 4 = 33\\).",
        "misconceptionId": "G7-REARRANGE:d5-A"
      },
      {
        "text": "input \\(27\\)",
        "correct": false,
        "feedback": "Chose input \\(27\\). Undid the steps in the machine's own order: \\(140 ÷ 4 = 35\\), then \\(35 − 8 = 27\\). Undo in reverse: \\(140 − 8 = 132\\), then \\(132 ÷ 4 = 33\\).",
        "misconceptionId": "G7-MACHINE:d5-B"
      },
      {
        "text": "input \\(33\\)",
        "correct": true,
        "feedback": "Correct. Undo in reverse order: \\(140 − 8 = 132\\), then \\(132 ÷ 4 = 33\\); check \\(33 × 4 + 8 = 140\\)."
      },
      {
        "text": "input \\(37\\)",
        "correct": false,
        "feedback": "Chose input \\(37\\). Added \\(8\\) to \\(140\\) instead of subtracting it: \\(140 + 8 = 148\\), then \\(148 ÷ 4 = 37\\). Undoing add \\(8\\) means subtract \\(8\\).",
        "misconceptionId": "G7-OPSWAP:d5-D"
      }
    ],
    "backward": "No Stage 7 source covers finding an input by undoing a two-step machine; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-REARRANGE:d5-A",
        "description": "Chose input \\(132\\)",
        "rootCause": "Inverse Operations Applied in Wrong Order — Subtracted \\(8\\) from \\(140\\) and stopped; multiplying by \\(4\\) is still to be undone: \\(132 ÷ 4 = 33\\).",
        "remediation": "To change the subject, undo the operations in reverse order, doing the same to both sides each time."
      },
      {
        "misconceptionId": "G7-MACHINE:d5-B",
        "description": "Chose input \\(27\\)",
        "rootCause": "Function Machine Undone in the Wrong Order (Inverse Operation) — Undid the steps in the machine's own order: \\(140 ÷ 4 = 35\\), then \\(35 − 8 = 27\\).",
        "remediation": "Undo in reverse: \\(140 − 8 = 132\\), then \\(132 ÷ 4 = 33\\)."
      },
      {
        "misconceptionId": "G7-OPSWAP:d5-D",
        "description": "Chose input \\(37\\)",
        "rootCause": "Wrong Operation Substituted — Added \\(8\\) to \\(140\\) instead of subtracting it: \\(140 + 8 = 148\\), then \\(148 ÷ 4 = 37\\).",
        "remediation": "Undoing add \\(8\\) means subtract \\(8\\)."
      }
    ]
  },
  {
    "itemId": "d6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Interpreting graphs",
    "question": "Where does the table's line meet \\(y = 3x − 2\\)? Table: (\\(0\\), \\(6\\)), (\\(1\\), \\(5\\)), (\\(2\\), \\(4\\)), (\\(3\\), \\(3\\)), (\\(4\\), \\(2\\)), (\\(5\\), \\(1\\))",
    "options": [
      {
        "text": "\\(x = 5\\), where both give \\(1\\)",
        "correct": false,
        "feedback": "Chose \\(x = 5\\), where both give \\(1\\). Took the last row of the table, (\\(5\\), \\(1\\)), without testing the rule; at \\(x = 5\\) the rule gives \\(3 × 5 − 2 = 13\\), not \\(1\\).",
        "misconceptionId": "G7-GRAPHSTORY:d6-A"
      },
      {
        "text": "\\(x = 4\\), where both give \\(2\\)",
        "correct": false,
        "feedback": "Chose \\(x = 4\\), where both give \\(2\\). Swapped the coordinates of the matching pair (\\(2\\), \\(4\\)), writing \\(4\\) for \\(x\\) and \\(2\\) for \\(y\\); at \\(x = 4\\) the table gives \\(2\\) but the rule gives \\(3 × 4 − 2 = 10\\).",
        "misconceptionId": "G7-COORDORDER:d6-B"
      },
      {
        "text": "\\(x = 3\\), where both give \\(3\\)",
        "correct": false,
        "feedback": "Chose \\(x = 3\\), where both give \\(3\\). Matched the table \\(y\\) with \\(x\\) at (\\(3\\), \\(3\\)) instead of testing the rule; at \\(x = 3\\) the rule gives \\(3 × 3 − 2 = 7\\), not \\(3\\).",
        "misconceptionId": "G7-WRONGOP:d6-C"
      },
      {
        "text": "\\(x = 2\\), where both give \\(4\\)",
        "correct": true,
        "feedback": "Correct. Work out \\(3x − 2\\) down the table: at \\(x = 2\\) the rule gives \\(3 × 2 − 2 = 4\\) and the table gives \\(4\\), and no other row agrees."
      }
    ],
    "backward": "No Stage 7 source covers finding where a rule and a table agree; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-GRAPHSTORY:d6-A",
        "description": "Chose \\(x = 5\\), where both give \\(1\\)",
        "rootCause": "Graph Story Misread (Flat, Rising and Falling Sections) — Took the last row of the table, (\\(5\\), \\(1\\)), without testing the rule; at \\(x = 5\\) the rule gives \\(3 × 5 − 2 = 13\\), not \\(1\\).",
        "remediation": "Read the graph section by section: rising means increasing, flat means no change, falling means decreasing. Find the rate of the section you need, not the first one."
      },
      {
        "misconceptionId": "G7-COORDORDER:d6-B",
        "description": "Chose \\(x = 4\\), where both give \\(2\\)",
        "rootCause": "Coordinates Written in the Wrong Order (x and y) — Swapped the coordinates of the matching pair (\\(2\\), \\(4\\)), writing \\(4\\) for \\(x\\) and \\(2\\) for \\(y\\); at \\(x = 4\\) the table gives \\(2\\) but the rule gives \\(3 × 4 − 2 = 10\\).",
        "remediation": "A pair is (x, y): across first, then up. Positive x is right of the vertical axis, positive y is above the horizontal axis; quadrants are numbered anticlockwise from the top right."
      },
      {
        "misconceptionId": "G7-WRONGOP:d6-C",
        "description": "Chose \\(x = 3\\), where both give \\(3\\)",
        "rootCause": "Wrong Operation Substituted — Matched the table \\(y\\) with \\(x\\) at (\\(3\\), \\(3\\)) instead of testing the rule; at \\(x = 3\\) the rule gives \\(3 × 3 − 2 = 7\\), not \\(3\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "d7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Term-to-term rules and sequences",
    "question": "What comes next: \\(19\\), \\(8\\), \\(−3\\), \\(−14\\)?",
    "options": [
      {
        "text": "\\(−25\\)",
        "correct": true,
        "feedback": "Correct. Each term is \\(11\\) less than the one before \\((19 − 8 = 11)\\), so the next is \\(−14 − 11 = −25\\)."
      },
      {
        "text": "\\(−19\\)",
        "correct": false,
        "feedback": "Chose \\(−19\\). Found the gap across zero as \\(8 − 3 = 5\\) instead of \\(8 + 3 = 11\\), then subtracted it \\((−14 − 5 = −19)\\); from \\(8\\) down to \\(−3\\) is \\(11\\).",
        "misconceptionId": "G7-WRONGOP:d7-B"
      },
      {
        "text": "\\(−36\\)",
        "correct": false,
        "feedback": "Chose \\(−36\\). Used the gap between alternate terms \\((19 − (−3) = 22)\\) as the step and subtracted it \\((−14 − 22 = −36)\\); neighbours differ by \\(11\\).",
        "misconceptionId": "G7-SEQSTEP:d7-C"
      },
      {
        "text": "\\(−3\\)",
        "correct": false,
        "feedback": "Chose \\(−3\\). Added the step to the last term \\((−14 + 11 = −3)\\) although the terms fall; the next term is \\(−14 − 11 = −25\\).",
        "misconceptionId": "G7-SEQSTEP:d7-D"
      }
    ],
    "backward": "No Stage 7 source covers continuing a decreasing sequence that crosses zero; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-WRONGOP:d7-B",
        "description": "Chose \\(−19\\)",
        "rootCause": "Wrong Operation Substituted — Found the gap across zero as \\(8 − 3 = 5\\) instead of \\(8 + 3 = 11\\), then subtracted it \\((−14 − 5 = −19)\\); from \\(8\\) down to \\(−3\\) is \\(11\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G7-SEQSTEP:d7-C",
        "description": "Chose \\(−36\\)",
        "rootCause": "Sequence Step Found From the Wrong Gap (Sequence Rule) — Used the gap between alternate terms \\((19 − (−3) = 22)\\) as the step and subtracted it \\((−14 − 22 = −36)\\); neighbours differ by \\(11\\).",
        "remediation": "The step is the gap between neighbouring terms. If the gaps are not equal, test dividing: a multiplying rule has the same ratio each time."
      },
      {
        "misconceptionId": "G7-SEQSTEP:d7-D",
        "description": "Chose \\(−3\\)",
        "rootCause": "Sequence Step Found From the Wrong Gap (Sequence Rule) — Added the step to the last term \\((−14 + 11 = −3)\\) although the terms fall; the next term is \\(−14 − 11 = −25\\).",
        "remediation": "The step is the gap between neighbouring terms. If the gaps are not equal, test dividing: a multiplying rule has the same ratio each time."
      }
    ]
  },
  {
    "itemId": "d8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Tables of values and coordinates",
    "question": "Complete \\(y\\) for \\(y = 3x − 4\\) when \\(x = −2\\), \\(0\\), \\(3\\).",
    "options": [
      {
        "text": "\\(−2\\), \\(4\\), \\(13\\)",
        "correct": false,
        "feedback": "Chose \\(−2\\), \\(4\\), \\(13\\). Added \\(4\\) instead of subtracting it (\\(−6 + 4 = −2\\), \\(0 + 4 = 4\\), \\(9 + 4 = 13\\)); the rule subtracts \\(4\\), so the values are \\(−10\\), \\(−4\\) and \\(5\\).",
        "misconceptionId": "G7-OPSWAP:d8-A"
      },
      {
        "text": "\\(−10\\), \\(−4\\), \\(5\\)",
        "correct": true,
        "feedback": "Correct. \\(3 × (−2) − 4 = −6 − 4 = −10\\); \\(3 × 0 − 4 = −4\\); \\(3 × 3 − 4 = 9 − 4 = 5\\)."
      },
      {
        "text": "\\(2\\), \\(−4\\), \\(5\\)",
        "correct": false,
        "feedback": "Chose \\(2\\), \\(−4\\), \\(5\\). Treated \\(3 × (−2)\\) as \\(6\\), losing the minus sign, so the first value became \\(6 − 4 = 2\\); \\(3 × (−2) = −6\\) and \\(−6 − 4 = −10\\).",
        "misconceptionId": "G7-SIGN:d8-C"
      },
      {
        "text": "\\(−18\\), \\(−12\\), \\(−3\\)",
        "correct": false,
        "feedback": "Chose \\(−18\\), \\(−12\\), \\(−3\\). Took \\(4\\) away from \\(x\\) before multiplying by \\(3\\) (\\(3 × (−6) = −18\\), \\(3 × (−4) = −12\\), \\(3 × (−1) = −3\\)); only \\(x\\) is multiplied, so \\(3x\\) comes first and then \\(4\\) is taken away.",
        "misconceptionId": "G7-REARRANGE:d8-D"
      }
    ],
    "backward": "No Stage 7 source covers completing a table of values with a negative input; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-OPSWAP:d8-A",
        "description": "Chose \\(−2\\), \\(4\\), \\(13\\)",
        "rootCause": "Wrong Operation Substituted — Added \\(4\\) instead of subtracting it (\\(−6 + 4 = −2\\), \\(0 + 4 = 4\\), \\(9 + 4 = 13\\)); the rule subtracts \\(4\\), so the values are \\(−10\\), \\(−4\\) and \\(5\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G7-SIGN:d8-C",
        "description": "Chose \\(2\\), \\(−4\\), \\(5\\)",
        "rootCause": "Sign Error (Negative Numbers) — Treated \\(3 × (−2)\\) as \\(6\\), losing the minus sign, so the first value became \\(6 − 4 = 2\\); \\(3 × (−2) = −6\\) and \\(−6 − 4 = −10\\).",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G7-REARRANGE:d8-D",
        "description": "Chose \\(−18\\), \\(−12\\), \\(−3\\)",
        "rootCause": "Inverse Operations Applied in Wrong Order — Took \\(4\\) away from \\(x\\) before multiplying by \\(3\\) (\\(3 × (−6) = −18\\), \\(3 × (−4) = −12\\), \\(3 × (−1) = −3\\)); only \\(x\\) is multiplied, so \\(3x\\) comes first and then \\(4\\) is taken away.",
        "remediation": "To change the subject, undo the operations in reverse order, doing the same to both sides each time."
      }
    ]
  },
  {
    "itemId": "d9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "The nth term",
    "question": "Is \\(83\\) a term of \\(4n + 3\\), and why?",
    "options": [
      {
        "text": "Yes, it is the 20th term",
        "correct": true,
        "feedback": "Correct. Solve \\(4n + 3 = 83\\): \\(83 − 3 = 80\\), and \\(80 ÷ 4 = 20\\), so \\(83\\) is the 20th term."
      },
      {
        "text": "Yes, it is the 80th term",
        "correct": false,
        "feedback": "Chose Yes, it is the 80th term. Took \\(3\\) from \\(83\\) to get \\(80\\) and gave \\(80\\) as the position, skipping the divide by \\(4\\). Check: \\(4 × 80 + 3 = 323\\), not \\(83\\).",
        "misconceptionId": "G7-POSITION:d9-B"
      },
      {
        "text": "No, \\(83\\) is not a multiple of \\(4\\)",
        "correct": false,
        "feedback": "Chose No, \\(83\\) is not a multiple of \\(4\\). Tested \\(83\\) against the \\(4\\) times table and ignored the \\(3\\). Terms of \\(4n + 3\\) are \\(3\\) more than a multiple of \\(4\\), and \\(83 − 3 = 80 = 4 × 20\\).",
        "misconceptionId": "G7-INCOMPLETE:d9-C"
      },
      {
        "text": "No, \\(83 + 3 = 86\\) is not a multiple of \\(4\\)",
        "correct": false,
        "feedback": "Chose No, \\(83 + 3 = 86\\) is not a multiple of \\(4\\). Added \\(3\\) to \\(83\\) instead of taking it away, getting \\(86\\), which is not in the \\(4\\) times table \\((4 × 21 = 84)\\). Undoing an add of \\(3\\) means taking \\(3\\) away: \\(83 − 3 = 80 = 4 × 20\\).",
        "misconceptionId": "G7-OPSWAP:d9-D"
      }
    ],
    "backward": "No Stage 7 source covers whether a number is a term of an nth term rule; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-POSITION:d9-B",
        "description": "Chose Yes, it is the 80th term",
        "rootCause": "Position and Value Mixed Up (Nth Rule) — Took \\(3\\) from \\(83\\) to get \\(80\\) and gave \\(80\\) as the position, skipping the divide by \\(4\\).",
        "remediation": "Check: \\(4 × 80 + 3 = 323\\), not \\(83\\)."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:d9-C",
        "description": "Chose No, \\(83\\) is not a multiple of \\(4\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Tested \\(83\\) against the \\(4\\) times table and ignored the \\(3\\).",
        "remediation": "Terms of \\(4n + 3\\) are \\(3\\) more than a multiple of \\(4\\), and \\(83 − 3 = 80 = 4 × 20\\)."
      },
      {
        "misconceptionId": "G7-OPSWAP:d9-D",
        "description": "Chose No, \\(83 + 3 = 86\\) is not a multiple of \\(4\\)",
        "rootCause": "Wrong Operation Substituted — Added \\(3\\) to \\(83\\) instead of taking it away, getting \\(86\\), which is not in the \\(4\\) times table \\((4 × 21 = 84)\\).",
        "remediation": "Undoing an add of \\(3\\) means taking \\(3\\) away: \\(83 − 3 = 80 = 4 × 20\\)."
      }
    ]
  },
  {
    "itemId": "d10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Straight-line graphs",
    "question": "Find the gradient of the line through (\\(−2\\), \\(3\\)) and (\\(2\\), \\(−5\\)).",
    "options": [
      {
        "text": "gradient \\(2\\)",
        "correct": false,
        "feedback": "Chose gradient \\(2\\). Subtracted the \\(y\\) values one way, \\(3 − (−5) = 8\\), and the \\(x\\) values the other way, \\(2 − (−2) = 4\\), giving \\(8 ÷ 4 = 2\\); both must be taken in the same order, so \\(−8 ÷ 4 = −2\\).",
        "misconceptionId": "G7-GRADIENT:d10-A"
      },
      {
        "text": "gradient \\(−2\\)",
        "correct": true,
        "feedback": "Correct. The rise is \\(−5 − 3 = −8\\) and the run is \\(2 − (−2) = 4\\), so the gradient is \\(−8 ÷ 4 = −2\\)."
      },
      {
        "text": "gradient \\(−8\\)",
        "correct": false,
        "feedback": "Chose gradient \\(−8\\). Used the rise alone, \\(−5 − 3 = −8\\), and never divided by the run, \\(2 − (−2) = 4\\); the gradient is \\(−8 ÷ 4 = −2\\).",
        "misconceptionId": "G7-GRADIENT:d10-C"
      },
      {
        "text": "gradient \\(−\\frac{1}{2}\\)",
        "correct": false,
        "feedback": "Chose gradient \\(−\\frac{1}{2}\\). Divided the run by the rise, \\(4 ÷ (−8) = −\\frac{1}{2}\\), upside down; the gradient is the rise over the run.",
        "misconceptionId": "G7-GRADIENT:d10-D"
      }
    ],
    "backward": "No Stage 7 source covers finding a gradient from two points; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-GRADIENT:d10-A",
        "description": "Chose gradient \\(2\\)",
        "rootCause": "Gradient of a Graph Misread — Subtracted the \\(y\\) values one way, \\(3 − (−5) = 8\\), and the \\(x\\) values the other way, \\(2 − (−2) = 4\\), giving \\(8 ÷ 4 = 2\\); both must be taken in the same order, so \\(−8 ÷ 4 = −2\\).",
        "remediation": "The gradient is how steep the graph is (change in y ÷ change in x), not how high it is; uphill left to right is positive."
      },
      {
        "misconceptionId": "G7-GRADIENT:d10-C",
        "description": "Chose gradient \\(−8\\)",
        "rootCause": "Gradient of a Graph Misread — Used the rise alone, \\(−5 − 3 = −8\\), and never divided by the run, \\(2 − (−2) = 4\\); the gradient is \\(−8 ÷ 4 = −2\\).",
        "remediation": "The gradient is how steep the graph is (change in y ÷ change in x), not how high it is; uphill left to right is positive."
      },
      {
        "misconceptionId": "G7-GRADIENT:d10-D",
        "description": "Chose gradient \\(−\\frac{1}{2}\\)",
        "rootCause": "Gradient of a Graph Misread — Divided the run by the rise, \\(4 ÷ (−8) = −\\frac{1}{2}\\), upside down; the gradient is the rise over the run.",
        "remediation": "The gradient is how steep the graph is (change in y ÷ change in x), not how high it is; uphill left to right is positive."
      }
    ]
  },
  {
    "itemId": "d11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Functions",
    "question": "Is this a function, and why? Table: (\\(1\\), \\(5\\)), (\\(2\\), \\(9\\)), (\\(3\\), \\(5\\)), (\\(4\\), \\(11\\))",
    "options": [
      {
        "text": "No, because the output \\(5\\) appears twice",
        "correct": false,
        "feedback": "Chose No, because the output \\(5\\) appears twice. Counted the repeated output \\(5\\), from inputs \\(1\\) and \\(3\\), as a fault; two inputs may share an output. Only a repeated input with different outputs breaks the rule.",
        "misconceptionId": "G7-COUNT:d11-A"
      },
      {
        "text": "Yes, because the inputs go up by \\(1\\) each time",
        "correct": false,
        "feedback": "Chose Yes, because the inputs go up by \\(1\\) each time. Counted the steady rise of the inputs as the test; a function needs each input to have one output, and a steady rise does not show that.",
        "misconceptionId": "G7-GRADIENT:d11-B"
      },
      {
        "text": "No, because the outputs do not go up by the same amount",
        "correct": false,
        "feedback": "Chose No, because the outputs do not go up by the same amount. Subtracted neighbouring outputs (\\(9 − 5 = 4\\), \\(5 − 9 = −4\\), \\(11 − 5 = 6\\)) expecting a constant step; a function needs no constant step, only one output per input.",
        "misconceptionId": "G7-INCOMPLETE:d11-C"
      },
      {
        "text": "Yes, because no input appears twice",
        "correct": true,
        "feedback": "Correct. The inputs \\(1\\), \\(2\\), \\(3\\) and \\(4\\) are all different, so each has exactly one output; the repeated output \\(5\\) is allowed."
      }
    ],
    "backward": "No Stage 7 source covers deciding whether a table is a function; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-COUNT:d11-A",
        "description": "Chose No, because the output \\(5\\) appears twice",
        "rootCause": "Counting Off-By-One — Counted the repeated output \\(5\\), from inputs \\(1\\) and \\(3\\), as a fault; two inputs may share an output.",
        "remediation": "Only a repeated input with different outputs breaks the rule."
      },
      {
        "misconceptionId": "G7-GRADIENT:d11-B",
        "description": "Chose Yes, because the inputs go up by \\(1\\) each time",
        "rootCause": "Gradient of a Graph Misread — Counted the steady rise of the inputs as the test; a function needs each input to have one output, and a steady rise does not show that.",
        "remediation": "The gradient is how steep the graph is (change in y ÷ change in x), not how high it is; uphill left to right is positive."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:d11-C",
        "description": "Chose No, because the outputs do not go up by the same amount",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Subtracted neighbouring outputs (\\(9 − 5 = 4\\), \\(5 − 9 = −4\\), \\(11 − 5 = 6\\)) expecting a constant step; a function needs no constant step, only one output per input.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "d12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Interpreting graphs",
    "question": "Two girls' savings in rupees against weeks. What does the meeting point tell you?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 292 292\" width=\"292\" height=\"292\" role=\"img\" aria-label=\"A coordinate grid with x from 0 to 8 and y from 0 to 200; one square across is 1 and one square up is 25 rupees; a straight line passes through (0, 50) and (2, 100); a straight line passes through (0, 100) and (2, 125).\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with x from 0 to 8 and y from 0 to 200; one square across is 1 and one square up is 25 rupees; a straight line passes through (0, 50) and (2, 100); a straight line passes through (0, 100) and (2, 125).</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"34\" x2=\"118\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"34\" x2=\"146\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"34\" x2=\"174\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"34\" x2=\"202\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"230\" y1=\"34\" x2=\"230\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"258\" y1=\"34\" x2=\"258\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"258\" x2=\"258\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"230\" x2=\"258\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"202\" x2=\"258\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"174\" x2=\"258\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"146\" x2=\"258\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"258\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"258\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"258\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"258\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"258\" x2=\"270\" y2=\"258\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"276,258 267,253 267,263\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"34\" y1=\"268\" x2=\"34\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"34,16 29,25 39,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"274\" y=\"278\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">x</text>\n<text class=\"axis-name\" x=\"44\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">y (rupees)</text>\n<text class=\"xt\" x=\"62\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"90\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"118\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"xt\" x=\"146\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"xt\" x=\"174\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"xt\" x=\"202\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"xt\" x=\"230\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"xt\" x=\"258\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"yt\" x=\"29\" y=\"234\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">25</text>\n<text class=\"yt\" x=\"29\" y=\"206\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">50</text>\n<text class=\"yt\" x=\"29\" y=\"178\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">75</text>\n<text class=\"yt\" x=\"29\" y=\"150\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">100</text>\n<text class=\"yt\" x=\"29\" y=\"122\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">125</text>\n<text class=\"yt\" x=\"29\" y=\"94\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">150</text>\n<text class=\"yt\" x=\"29\" y=\"66\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">175</text>\n<text class=\"yt\" x=\"29\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">200</text>\n<text class=\"origin\" x=\"29\" y=\"273\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<line class=\"line\" x1=\"34\" y1=\"202\" x2=\"202\" y2=\"34\" stroke=\"#1d4ed8\" stroke-width=\"2.5\"/>\n<line class=\"line\" x1=\"34\" y1=\"146\" x2=\"258\" y2=\"34\" stroke=\"#1d4ed8\" stroke-width=\"2.5\"/>\n</svg></div>",
    "options": [
      {
        "text": "After \\(150\\) weeks both have ₹ \\(4\\)",
        "correct": false,
        "feedback": "Chose After \\(150\\) weeks both have ₹ \\(4\\). Swapped the coordinates of the meeting point (\\(4\\), \\(150\\)), reading \\(150\\) as the weeks and \\(4\\) as the rupees; the first coordinate is the weeks, so \\(4\\) weeks and ₹ \\(150\\).",
        "misconceptionId": "G7-COORDORDER:d12-A"
      },
      {
        "text": "Both save ₹ \\(4\\) every week",
        "correct": false,
        "feedback": "Chose Both save ₹ \\(4\\) every week. Read the \\(4\\) of the meeting point as a rate; it is the number of weeks at the crossing, and the two lines rise at different rates, \\(50\\) and \\(25\\) every \\(2\\) weeks.",
        "misconceptionId": "G7-GRADIENT:d12-B"
      },
      {
        "text": "After \\(4\\) weeks both have ₹ \\(150\\)",
        "correct": true,
        "feedback": "Correct. The lines cross at \\(4\\) weeks and ₹ \\(150\\): the first line is at \\(50 + 2 × 50 = 150\\) after \\(4\\) weeks, rising \\(50\\) every \\(2\\) weeks, and the second is at \\(100 + 2 × 25 = 150\\), rising \\(25\\) every \\(2\\) weeks."
      },
      {
        "text": "Both started with ₹ \\(150\\)",
        "correct": false,
        "feedback": "Chose Both started with ₹ \\(150\\). Read the \\(150\\) of the meeting point as the starting amount; the lines start on the \\(y\\) axis at \\(50\\) and \\(100\\), and \\(150\\) is what both have after \\(4\\) weeks.",
        "misconceptionId": "G7-GRAPHSTORY:d12-D"
      }
    ],
    "backward": "No Stage 7 source covers saying what the meeting point of two lines tells you; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-COORDORDER:d12-A",
        "description": "Chose After \\(150\\) weeks both have ₹ \\(4\\)",
        "rootCause": "Coordinates Written in the Wrong Order (x and y) — Swapped the coordinates of the meeting point (\\(4\\), \\(150\\)), reading \\(150\\) as the weeks and \\(4\\) as the rupees; the first coordinate is the weeks, so \\(4\\) weeks and ₹ \\(150\\).",
        "remediation": "A pair is (x, y): across first, then up. Positive x is right of the vertical axis, positive y is above the horizontal axis; quadrants are numbered anticlockwise from the top right."
      },
      {
        "misconceptionId": "G7-GRADIENT:d12-B",
        "description": "Chose Both save ₹ \\(4\\) every week",
        "rootCause": "Gradient of a Graph Misread — Read the \\(4\\) of the meeting point as a rate; it is the number of weeks at the crossing, and the two lines rise at different rates, \\(50\\) and \\(25\\) every \\(2\\) weeks.",
        "remediation": "The gradient is how steep the graph is (change in y ÷ change in x), not how high it is; uphill left to right is positive."
      },
      {
        "misconceptionId": "G7-GRAPHSTORY:d12-D",
        "description": "Chose Both started with ₹ \\(150\\)",
        "rootCause": "Graph Story Misread (Flat, Rising and Falling Sections) — Read the \\(150\\) of the meeting point as the starting amount; the lines start on the \\(y\\) axis at \\(50\\) and \\(100\\), and \\(150\\) is what both have after \\(4\\) weeks.",
        "remediation": "Read the graph section by section: rising means increasing, flat means no change, falling means decreasing. Find the rate of the section you need, not the first one."
      }
    ]
  },
  {
    "itemId": "d13",
    "order": 13,
    "cluster": "C1",
    "clusterName": "Term-to-term rules and sequences",
    "question": "What comes next: \\(21.5\\), \\(24\\), \\(26.5\\), \\(29\\)?",
    "options": [
      {
        "text": "\\(31\\)",
        "correct": false,
        "feedback": "Chose \\(31\\). Ignored the \\(0.5\\) of the step, adding \\(2\\) to \\(29\\) \\((29 + 2 = 31)\\); the step is \\(24 − 21.5 = 2.5\\).",
        "misconceptionId": "G7-INCOMPLETE:d13-A"
      },
      {
        "text": "\\(34\\)",
        "correct": false,
        "feedback": "Chose \\(34\\). Used the gap between alternate terms \\((26.5 − 21.5 = 5)\\) as the step \\((29 + 5 = 34)\\); neighbours differ by \\(2.5\\).",
        "misconceptionId": "G7-SEQSTEP:d13-B"
      },
      {
        "text": "\\(29.5\\)",
        "correct": false,
        "feedback": "Chose \\(29.5\\). Added only the \\(0.5\\) part of the step \\((29 + 0.5 = 29.5)\\), dropping the \\(2\\); the step is \\(2.5\\).",
        "misconceptionId": "G7-INCOMPLETE:d13-C"
      },
      {
        "text": "\\(31.5\\)",
        "correct": true,
        "feedback": "Correct. Each term is \\(2.5\\) more than the one before \\((24 − 21.5 = 2.5)\\), so the next is \\(29 + 2.5 = 31.5\\)."
      }
    ],
    "backward": "No Stage 7 source covers continuing a sequence with a decimal step; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-INCOMPLETE:d13-A",
        "description": "Chose \\(31\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Ignored the \\(0.5\\) of the step, adding \\(2\\) to \\(29\\) \\((29 + 2 = 31)\\); the step is \\(24 − 21.5 = 2.5\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G7-SEQSTEP:d13-B",
        "description": "Chose \\(34\\)",
        "rootCause": "Sequence Step Found From the Wrong Gap (Sequence Rule) — Used the gap between alternate terms \\((26.5 − 21.5 = 5)\\) as the step \\((29 + 5 = 34)\\); neighbours differ by \\(2.5\\).",
        "remediation": "The step is the gap between neighbouring terms. If the gaps are not equal, test dividing: a multiplying rule has the same ratio each time."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:d13-C",
        "description": "Chose \\(29.5\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Added only the \\(0.5\\) part of the step \\((29 + 0.5 = 29.5)\\), dropping the \\(2\\); the step is \\(2.5\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "d14",
    "order": 14,
    "cluster": "C4",
    "clusterName": "Tables of values and coordinates",
    "question": "Complete the pair (☐, \\(13\\)) on \\(y = 2x + 5\\).",
    "options": [
      {
        "text": "(\\(31\\), \\(13\\))",
        "correct": false,
        "feedback": "Chose (\\(31\\), \\(13\\)). Used \\(13\\) as the \\(x\\) value \\((2 × 13 + 5 = 31)\\) instead of working back from \\(y = 13\\); the pair must give \\(y = 13\\), and \\(2 × 4 + 5 = 13\\).",
        "misconceptionId": "G7-WRONGOP:d14-A"
      },
      {
        "text": "(\\(9\\), \\(13\\))",
        "correct": false,
        "feedback": "Chose (\\(9\\), \\(13\\)). Added \\(5\\) to \\(13\\) and halved (\\(13 + 5 = 18\\), \\(18 ÷ 2 = 9\\)) instead of undoing the adding of \\(5\\) by subtracting; \\(13 − 5 = 8\\) and \\(8 ÷ 2 = 4\\).",
        "misconceptionId": "G7-REARRANGE:d14-B"
      },
      {
        "text": "(\\(4\\), \\(13\\))",
        "correct": true,
        "feedback": "Correct. Undo the rule: \\(13 − 5 = 8\\), then \\(8 ÷ 2 = 4\\), so the pair is (\\(4\\), \\(13\\))."
      },
      {
        "text": "(\\(8\\), \\(13\\))",
        "correct": false,
        "feedback": "Chose (\\(8\\), \\(13\\)). Took \\(5\\) away from \\(13\\) \\((13 − 5 = 8)\\) and stopped; \\(8\\) is the value of \\(2x\\), so \\(x = 8 ÷ 2 = 4\\).",
        "misconceptionId": "G7-SOLVEEND:d14-D"
      }
    ],
    "backward": "No Stage 7 source covers finding a missing coordinate on a line; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-WRONGOP:d14-A",
        "description": "Chose (\\(31\\), \\(13\\))",
        "rootCause": "Wrong Operation Substituted — Used \\(13\\) as the \\(x\\) value \\((2 × 13 + 5 = 31)\\) instead of working back from \\(y = 13\\); the pair must give \\(y = 13\\), and \\(2 × 4 + 5 = 13\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G7-REARRANGE:d14-B",
        "description": "Chose (\\(9\\), \\(13\\))",
        "rootCause": "Inverse Operations Applied in Wrong Order — Added \\(5\\) to \\(13\\) and halved (\\(13 + 5 = 18\\), \\(18 ÷ 2 = 9\\)) instead of undoing the adding of \\(5\\) by subtracting; \\(13 − 5 = 8\\) and \\(8 ÷ 2 = 4\\).",
        "remediation": "To change the subject, undo the operations in reverse order, doing the same to both sides each time."
      },
      {
        "misconceptionId": "G7-SOLVEEND:d14-D",
        "description": "Chose (\\(8\\), \\(13\\))",
        "rootCause": "Equation Solving Stopped Early (Last Step Skipped) — Took \\(5\\) away from \\(13\\) \\((13 − 5 = 8)\\) and stopped; \\(8\\) is the value of \\(2x\\), so \\(x = 8 ÷ 2 = 4\\).",
        "remediation": "Keep going until the letter stands alone: 4p = 36 still needs dividing by 4. Then substitute back to check."
      }
    ]
  },
  {
    "itemId": "d15",
    "order": 15,
    "cluster": "C2",
    "clusterName": "The nth term",
    "question": "Find the nth term of \\(\\frac{3}{4}\\), \\(1\\), \\(\\frac{5}{4}\\), \\(\\frac{3}{2}\\).",
    "options": [
      {
        "text": "\\(\\frac{n}{4} + \\frac{1}{2}\\)",
        "correct": true,
        "feedback": "Correct. The difference is \\(\\frac{1}{4}\\), so start with \\(\\frac{n}{4}\\). At \\(n = 1\\), \\(\\frac{n}{4}\\) is \\(\\frac{1}{4}\\), and \\(\\frac{3}{4} − \\frac{1}{4} = \\frac{1}{2}\\), so add \\(\\frac{1}{2}\\)."
      },
      {
        "text": "\\(\\frac{n}{4}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{n}{4}\\). Used the difference \\(\\frac{1}{4}\\) as the whole rule, with no constant. At \\(n = 1\\), \\(\\frac{n}{4}\\) gives \\(\\frac{1}{4}\\), but the first term is \\(\\frac{3}{4}\\); \\(\\frac{3}{4} − \\frac{1}{4} = \\frac{1}{2}\\) is missing.",
        "misconceptionId": "G7-NTHRULE:d15-B"
      },
      {
        "text": "\\(n + \\frac{1}{4}\\)",
        "correct": false,
        "feedback": "Chose \\(n + \\frac{1}{4}\\). Added the difference \\(\\frac{1}{4}\\) to \\(n\\) instead of multiplying \\(n\\) by it. At \\(n = 1\\), \\(n + \\frac{1}{4}\\) gives \\(1 + \\frac{1}{4} = \\frac{5}{4}\\), but the first term is \\(\\frac{3}{4}\\).",
        "misconceptionId": "G7-OPSWAP:d15-C"
      },
      {
        "text": "\\(\\frac{n}{4} − \\frac{1}{2}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{n}{4} − \\frac{1}{2}\\). Found \\(\\frac{n}{4}\\) but took the gap of \\(\\frac{1}{2}\\) away instead of adding it. At \\(n = 1\\), \\(\\frac{1}{4} − \\frac{1}{2} = −\\frac{1}{4}\\), but the first term is \\(\\frac{3}{4}\\); \\(\\frac{1}{4} + \\frac{1}{2} = \\frac{3}{4}\\).",
        "misconceptionId": "G7-OPSWAP:d15-D"
      }
    ],
    "backward": "No Stage 7 source covers the nth term of a sequence of fractions; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-NTHRULE:d15-B",
        "description": "Chose \\(\\frac{n}{4}\\)",
        "rootCause": "Nth Rule Built Wrongly (Starting Value Missed) — Used the difference \\(\\frac{1}{4}\\) as the whole rule, with no constant.",
        "remediation": "At \\(n = 1\\), \\(\\frac{n}{4}\\) gives \\(\\frac{1}{4}\\), but the first term is \\(\\frac{3}{4}\\); \\(\\frac{3}{4} − \\frac{1}{4} = \\frac{1}{2}\\) is missing."
      },
      {
        "misconceptionId": "G7-OPSWAP:d15-C",
        "description": "Chose \\(n + \\frac{1}{4}\\)",
        "rootCause": "Wrong Operation Substituted — Added the difference \\(\\frac{1}{4}\\) to \\(n\\) instead of multiplying \\(n\\) by it.",
        "remediation": "At \\(n = 1\\), \\(n + \\frac{1}{4}\\) gives \\(1 + \\frac{1}{4} = \\frac{5}{4}\\), but the first term is \\(\\frac{3}{4}\\)."
      },
      {
        "misconceptionId": "G7-OPSWAP:d15-D",
        "description": "Chose \\(\\frac{n}{4} − \\frac{1}{2}\\)",
        "rootCause": "Wrong Operation Substituted — Found \\(\\frac{n}{4}\\) but took the gap of \\(\\frac{1}{2}\\) away instead of adding it.",
        "remediation": "At \\(n = 1\\), \\(\\frac{1}{4} − \\frac{1}{2} = −\\frac{1}{4}\\), but the first term is \\(\\frac{3}{4}\\); \\(\\frac{1}{4} + \\frac{1}{2} = \\frac{3}{4}\\)."
      }
    ]
  },
  {
    "itemId": "d16",
    "order": 16,
    "cluster": "C5",
    "clusterName": "Straight-line graphs",
    "question": "Which line is parallel to the \\(x\\) axis and passes through (\\(4\\), \\(−6\\))?",
    "options": [
      {
        "text": "\\(x = 4\\)",
        "correct": false,
        "feedback": "Chose \\(x = 4\\). Used the first coordinate with \\(x\\), writing the vertical line \\(x = 4\\); a line parallel to the \\(x\\) axis is horizontal.",
        "misconceptionId": "G7-COORDORDER:d16-A"
      },
      {
        "text": "\\(y = −6\\)",
        "correct": true,
        "feedback": "Correct. A line parallel to the \\(x\\) axis is horizontal, so \\(y\\) never changes; through (\\(4\\), \\(−6\\)) that is \\(y = −6\\)."
      },
      {
        "text": "\\(x = −6\\)",
        "correct": false,
        "feedback": "Chose \\(x = −6\\). Used the second coordinate with \\(x\\), writing the vertical line \\(x = −6\\), which is parallel to the \\(y\\) axis and misses (\\(4\\), \\(−6\\)).",
        "misconceptionId": "G7-COORDORDER:d16-C"
      },
      {
        "text": "\\(y = 4\\)",
        "correct": false,
        "feedback": "Chose \\(y = 4\\). Used the first coordinate \\(4\\) for a horizontal line, writing \\(y = 4\\); the height of the line is the second coordinate, \\(−6\\), and (\\(4\\), \\(−6\\)) is not on \\(y = 4\\).",
        "misconceptionId": "G7-COORDORDER:d16-D"
      }
    ],
    "backward": "No Stage 7 source covers horizontal and vertical lines through a point; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-COORDORDER:d16-A",
        "description": "Chose \\(x = 4\\)",
        "rootCause": "Coordinates Written in the Wrong Order (x and y) — Used the first coordinate with \\(x\\), writing the vertical line \\(x = 4\\); a line parallel to the \\(x\\) axis is horizontal.",
        "remediation": "A pair is (x, y): across first, then up. Positive x is right of the vertical axis, positive y is above the horizontal axis; quadrants are numbered anticlockwise from the top right."
      },
      {
        "misconceptionId": "G7-COORDORDER:d16-C",
        "description": "Chose \\(x = −6\\)",
        "rootCause": "Coordinates Written in the Wrong Order (x and y) — Used the second coordinate with \\(x\\), writing the vertical line \\(x = −6\\), which is parallel to the \\(y\\) axis and misses (\\(4\\), \\(−6\\)).",
        "remediation": "A pair is (x, y): across first, then up. Positive x is right of the vertical axis, positive y is above the horizontal axis; quadrants are numbered anticlockwise from the top right."
      },
      {
        "misconceptionId": "G7-COORDORDER:d16-D",
        "description": "Chose \\(y = 4\\)",
        "rootCause": "Coordinates Written in the Wrong Order (x and y) — Used the first coordinate \\(4\\) for a horizontal line, writing \\(y = 4\\); the height of the line is the second coordinate, \\(−6\\), and (\\(4\\), \\(−6\\)) is not on \\(y = 4\\).",
        "remediation": "A pair is (x, y): across first, then up. Positive x is right of the vertical axis, positive y is above the horizontal axis; quadrants are numbered anticlockwise from the top right."
      }
    ]
  },
  {
    "itemId": "d17",
    "order": 17,
    "cluster": "C3",
    "clusterName": "Functions",
    "question": "Which machine undoes: multiply by \\(5\\), then add \\(3\\)?",
    "options": [
      {
        "text": "divide by \\(5\\), then subtract \\(3\\)",
        "correct": false,
        "feedback": "Chose divide by \\(5\\), then subtract \\(3\\). Reversed each operation but kept the machine's own order; from \\(13\\) this gives \\(13 ÷ 5 − 3 = −0.4\\), not \\(2\\).",
        "misconceptionId": "G7-MACHINE:d17-A"
      },
      {
        "text": "add \\(3\\), then divide by \\(5\\)",
        "correct": false,
        "feedback": "Chose add \\(3\\), then divide by \\(5\\). Added \\(3\\) instead of subtracting it; from \\(13\\) this gives \\(13 + 3 = 16\\), \\(16 ÷ 5 = 3.2\\), not \\(2\\).",
        "misconceptionId": "G7-OPSWAP:d17-B"
      },
      {
        "text": "subtract \\(5\\), then divide by \\(3\\)",
        "correct": false,
        "feedback": "Chose subtract \\(5\\), then divide by \\(3\\). Swapped the two numbers of the machine; from \\(13\\) this gives \\(13 − 5 = 8\\), and \\(8 ÷ 3\\) is not \\(2\\).",
        "misconceptionId": "G7-MACHINE:d17-C"
      },
      {
        "text": "subtract \\(3\\), then divide by \\(5\\)",
        "correct": true,
        "feedback": "Correct. Undo in the reverse order with opposite operations: subtract \\(3\\), then divide by \\(5\\); check from \\(13\\): \\(13 − 3 = 10\\), \\(10 ÷ 5 = 2\\)."
      }
    ],
    "backward": "No Stage 7 source covers writing the inverse of a two-step machine; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-MACHINE:d17-A",
        "description": "Chose divide by \\(5\\), then subtract \\(3\\)",
        "rootCause": "Function Machine Undone in the Wrong Order (Inverse Operation) — Reversed each operation but kept the machine's own order; from \\(13\\) this gives \\(13 ÷ 5 − 3 = −0.4\\), not \\(2\\).",
        "remediation": "Undo a machine from its output: reverse the order of the steps and use each inverse (subtract instead of add, divide instead of multiply)."
      },
      {
        "misconceptionId": "G7-OPSWAP:d17-B",
        "description": "Chose add \\(3\\), then divide by \\(5\\)",
        "rootCause": "Wrong Operation Substituted — Added \\(3\\) instead of subtracting it; from \\(13\\) this gives \\(13 + 3 = 16\\), \\(16 ÷ 5 = 3.2\\), not \\(2\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G7-MACHINE:d17-C",
        "description": "Chose subtract \\(5\\), then divide by \\(3\\)",
        "rootCause": "Function Machine Undone in the Wrong Order (Inverse Operation) — Swapped the two numbers of the machine; from \\(13\\) this gives \\(13 − 5 = 8\\), and \\(8 ÷ 3\\) is not \\(2\\).",
        "remediation": "Undo a machine from its output: reverse the order of the steps and use each inverse (subtract instead of add, divide instead of multiply)."
      }
    ]
  },
  {
    "itemId": "d18",
    "order": 18,
    "cluster": "C6",
    "clusterName": "Interpreting graphs",
    "question": "Distance from home against minutes. Which story fits the graph?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 292 292\" width=\"292\" height=\"292\" role=\"img\" aria-label=\"A coordinate grid with x from 0 to 8 and y from 0 to 8; the walk graph is drawn in straight sections through (0, 0), (2, 6), (5, 6), (8, 2).\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with x from 0 to 8 and y from 0 to 8; the walk graph is drawn in straight sections through (0, 0), (2, 6), (5, 6), (8, 2).</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"34\" x2=\"118\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"34\" x2=\"146\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"34\" x2=\"174\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"34\" x2=\"202\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"230\" y1=\"34\" x2=\"230\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"258\" y1=\"34\" x2=\"258\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"258\" x2=\"258\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"230\" x2=\"258\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"202\" x2=\"258\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"174\" x2=\"258\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"146\" x2=\"258\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"258\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"258\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"258\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"258\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"258\" x2=\"270\" y2=\"258\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"276,258 267,253 267,263\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"34\" y1=\"268\" x2=\"34\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"34,16 29,25 39,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"274\" y=\"278\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">x</text>\n<text class=\"axis-name\" x=\"44\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">y</text>\n<text class=\"xt\" x=\"62\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"90\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"118\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"xt\" x=\"146\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"xt\" x=\"174\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"xt\" x=\"202\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"xt\" x=\"230\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"xt\" x=\"258\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"yt\" x=\"29\" y=\"234\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"yt\" x=\"29\" y=\"206\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"29\" y=\"178\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"yt\" x=\"29\" y=\"150\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"29\" y=\"122\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"yt\" x=\"29\" y=\"94\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"yt\" x=\"29\" y=\"66\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"yt\" x=\"29\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"origin\" x=\"29\" y=\"273\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<polyline class=\"graph\" points=\"34,258 90,90 174,90 258,202\" fill=\"none\" stroke=\"#1d4ed8\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<circle class=\"gvert\" cx=\"34\" cy=\"258\" r=\"3\" fill=\"#1d4ed8\"/>\n<circle class=\"gvert\" cx=\"90\" cy=\"90\" r=\"3\" fill=\"#1d4ed8\"/>\n<circle class=\"gvert\" cx=\"174\" cy=\"90\" r=\"3\" fill=\"#1d4ed8\"/>\n<circle class=\"gvert\" cx=\"258\" cy=\"202\" r=\"3\" fill=\"#1d4ed8\"/>\n<text class=\"graph-label\" x=\"52.4\" y=\"252.8\" text-anchor=\"start\" font-size=\"14\" font-weight=\"bold\" fill=\"#1d4ed8\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">walk</text>\n</svg></div>",
    "options": [
      {
        "text": "Walks away, stops, then walks on more slowly",
        "correct": false,
        "feedback": "Chose Walks away, stops, then walks on more slowly. Read the falling section as a gentler rise; from \\(5\\) to \\(8\\) minutes the distance goes down from \\(6\\) to \\(2\\), so the walker is coming back.",
        "misconceptionId": "G7-GRADIENT:d18-A"
      },
      {
        "text": "Walks away, stops, then walks part of the way back",
        "correct": true,
        "feedback": "Correct. The distance rises from \\(0\\) to \\(6\\), stays at \\(6\\) for \\(3\\) minutes, then falls from \\(6\\) to \\(2\\), so the walk goes away, stops, then comes back part of the way."
      },
      {
        "text": "Walks away, walks back, then stops",
        "correct": false,
        "feedback": "Chose Walks away, walks back, then stops. Put the last two sections in the wrong order; the flat section comes first, from \\(2\\) to \\(5\\) minutes, and the fall comes last.",
        "misconceptionId": "G7-GRAPHSTORY:d18-C"
      },
      {
        "text": "Walks away, stops, then walks all the way home",
        "correct": false,
        "feedback": "Chose Walks away, stops, then walks all the way home. Read the end of the graph as home; the graph ends at a distance of \\(2\\) from home, not \\(0\\), so the walker is still away.",
        "misconceptionId": "G7-GRAPHREAD:d18-D"
      }
    ],
    "backward": "No Stage 7 source covers matching a story to the shape of a graph; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-GRADIENT:d18-A",
        "description": "Chose Walks away, stops, then walks on more slowly",
        "rootCause": "Gradient of a Graph Misread — Read the falling section as a gentler rise; from \\(5\\) to \\(8\\) minutes the distance goes down from \\(6\\) to \\(2\\), so the walker is coming back.",
        "remediation": "The gradient is how steep the graph is (change in y ÷ change in x), not how high it is; uphill left to right is positive."
      },
      {
        "misconceptionId": "G7-GRAPHSTORY:d18-C",
        "description": "Chose Walks away, walks back, then stops",
        "rootCause": "Graph Story Misread (Flat, Rising and Falling Sections) — Put the last two sections in the wrong order; the flat section comes first, from \\(2\\) to \\(5\\) minutes, and the fall comes last.",
        "remediation": "Read the graph section by section: rising means increasing, flat means no change, falling means decreasing. Find the rate of the section you need, not the first one."
      },
      {
        "misconceptionId": "G7-GRAPHREAD:d18-D",
        "description": "Chose Walks away, stops, then walks all the way home",
        "rootCause": "Graph Read at the Wrong Grid Line — Read the end of the graph as home; the graph ends at a distance of \\(2\\) from home, not \\(0\\), so the walker is still away.",
        "remediation": "Check what one square stands for on each axis, go from the given value to the graph, then straight across to the other axis."
      }
    ]
  },
  {
    "itemId": "d19",
    "order": 19,
    "cluster": "C1",
    "clusterName": "Term-to-term rules and sequences",
    "question": "Which sequence starts at \\(40\\) and has the rule subtract \\(7\\)?",
    "options": [
      {
        "text": "\\(40\\), \\(33\\), \\(26\\), \\(19\\)",
        "correct": true,
        "feedback": "Correct. Start at \\(40\\) and take away \\(7\\) each time: \\(40 − 7 = 33\\), \\(33 − 7 = 26\\), \\(26 − 7 = 19\\)."
      },
      {
        "text": "\\(40\\), \\(47\\), \\(54\\), \\(61\\)",
        "correct": false,
        "feedback": "Chose \\(40\\), \\(47\\), \\(54\\), \\(61\\). Added \\(7\\) each time \\((40 + 7 = 47)\\) instead of subtracting it; subtracting \\(7\\) gives \\(40 − 7 = 33\\).",
        "misconceptionId": "G7-OPSWAP:d19-B"
      },
      {
        "text": "\\(40\\), \\(33\\), \\(19\\), \\(−2\\)",
        "correct": false,
        "feedback": "Chose \\(40\\), \\(33\\), \\(19\\), \\(−2\\). Subtracted a bigger amount each time, \\(7\\) then \\(14\\) then \\(21\\) (\\(33 − 14 = 19\\), \\(19 − 21 = −2\\)); the rule takes away \\(7\\) every time, so the third term is \\(33 − 7 = 26\\).",
        "misconceptionId": "G7-SEQSTEP:d19-C"
      },
      {
        "text": "\\(47\\), \\(40\\), \\(33\\), \\(26\\)",
        "correct": false,
        "feedback": "Chose \\(47\\), \\(40\\), \\(33\\), \\(26\\). Took \\(40\\) as the second term and built a first term before it \\((40 + 7 = 47)\\); the sequence starts at \\(40\\), so the second term is \\(40 − 7 = 33\\).",
        "misconceptionId": "G7-SEQSTEP:d19-D"
      }
    ],
    "backward": "No Stage 7 source covers generating a decreasing sequence from its rule; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-OPSWAP:d19-B",
        "description": "Chose \\(40\\), \\(47\\), \\(54\\), \\(61\\)",
        "rootCause": "Wrong Operation Substituted — Added \\(7\\) each time \\((40 + 7 = 47)\\) instead of subtracting it; subtracting \\(7\\) gives \\(40 − 7 = 33\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G7-SEQSTEP:d19-C",
        "description": "Chose \\(40\\), \\(33\\), \\(19\\), \\(−2\\)",
        "rootCause": "Sequence Step Found From the Wrong Gap (Sequence Rule) — Subtracted a bigger amount each time, \\(7\\) then \\(14\\) then \\(21\\) (\\(33 − 14 = 19\\), \\(19 − 21 = −2\\)); the rule takes away \\(7\\) every time, so the third term is \\(33 − 7 = 26\\).",
        "remediation": "The step is the gap between neighbouring terms. If the gaps are not equal, test dividing: a multiplying rule has the same ratio each time."
      },
      {
        "misconceptionId": "G7-SEQSTEP:d19-D",
        "description": "Chose \\(47\\), \\(40\\), \\(33\\), \\(26\\)",
        "rootCause": "Sequence Step Found From the Wrong Gap (Sequence Rule) — Took \\(40\\) as the second term and built a first term before it \\((40 + 7 = 47)\\); the sequence starts at \\(40\\), so the second term is \\(40 − 7 = 33\\).",
        "remediation": "The step is the gap between neighbouring terms. If the gaps are not equal, test dividing: a multiplying rule has the same ratio each time."
      }
    ]
  },
  {
    "itemId": "d20",
    "order": 20,
    "cluster": "C4",
    "clusterName": "Tables of values and coordinates",
    "question": "Which rule gives this table? Table: (\\(−2\\), \\(12\\)), (\\(0\\), \\(8\\)), (\\(2\\), \\(4\\)), (\\(4\\), \\(0\\))",
    "options": [
      {
        "text": "\\(y = −2x + 12\\)",
        "correct": false,
        "feedback": "Chose \\(y = −2x + 12\\). Took the first \\(y\\) value, \\(12\\), as the intercept; the intercept is \\(y\\) at \\(x = 0\\), which is \\(8\\).",
        "misconceptionId": "G7-INTERCEPT:d20-A"
      },
      {
        "text": "\\(y = 2x + 8\\)",
        "correct": false,
        "feedback": "Chose \\(y = 2x + 8\\). Found the intercept \\(8\\) but read the falling \\(y\\) values as a rise; \\(y\\) goes down \\(4\\) as \\(x\\) goes up \\(2\\), so the gradient is \\(−2\\).",
        "misconceptionId": "G7-GRADIENT:d20-B"
      },
      {
        "text": "\\(y = −2x + 8\\)",
        "correct": true,
        "feedback": "Correct. \\(y\\) falls \\(4\\) while \\(x\\) rises \\(2\\), so the gradient is \\(−2\\); \\(y = 8\\) at \\(x = 0\\), so the rule is \\(y = −2x + 8\\)."
      },
      {
        "text": "\\(y = −4x + 8\\)",
        "correct": false,
        "feedback": "Chose \\(y = −4x + 8\\). Used the fall of \\(4\\) between rows as the gradient, but \\(x\\) goes up by \\(2\\) between rows; the fall for each \\(1\\) of \\(x\\) is \\(4 ÷ 2 = 2\\).",
        "misconceptionId": "G7-GRADIENT:d20-D"
      }
    ],
    "backward": "No Stage 7 source covers finding the rule from a table of values; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-INTERCEPT:d20-A",
        "description": "Chose \\(y = −2x + 12\\)",
        "rootCause": "Axis Crossing Taken for the Point Asked For — Took the first \\(y\\) value, \\(12\\), as the intercept; the intercept is \\(y\\) at \\(x = 0\\), which is \\(8\\).",
        "remediation": "An axis crossing is where the other coordinate is 0; check whether the question wants that point or a different one on the curve."
      },
      {
        "misconceptionId": "G7-GRADIENT:d20-B",
        "description": "Chose \\(y = 2x + 8\\)",
        "rootCause": "Gradient of a Graph Misread — Found the intercept \\(8\\) but read the falling \\(y\\) values as a rise; \\(y\\) goes down \\(4\\) as \\(x\\) goes up \\(2\\), so the gradient is \\(−2\\).",
        "remediation": "The gradient is how steep the graph is (change in y ÷ change in x), not how high it is; uphill left to right is positive."
      },
      {
        "misconceptionId": "G7-GRADIENT:d20-D",
        "description": "Chose \\(y = −4x + 8\\)",
        "rootCause": "Gradient of a Graph Misread — Used the fall of \\(4\\) between rows as the gradient, but \\(x\\) goes up by \\(2\\) between rows; the fall for each \\(1\\) of \\(x\\) is \\(4 ÷ 2 = 2\\).",
        "remediation": "The gradient is how steep the graph is (change in y ÷ change in x), not how high it is; uphill left to right is positive."
      }
    ]
  },
  {
    "itemId": "d21",
    "order": 21,
    "cluster": "C2",
    "clusterName": "The nth term",
    "question": "Find the 20th term of \\(150 − 2n\\).",
    "options": [
      {
        "text": "\\(190\\)",
        "correct": false,
        "feedback": "Chose \\(190\\). Added the \\(2n\\) instead of taking it away: \\(2 × 20 = 40\\) and \\(150 + 40 = 190\\). The rule takes \\(2n\\) off \\(150\\): \\(150 − 40 = 110\\).",
        "misconceptionId": "G7-OPSWAP:d21-A"
      },
      {
        "text": "\\(130\\)",
        "correct": false,
        "feedback": "Chose \\(130\\). Took the position off, \\(150 − 20 = 130\\), instead of \\(2\\) lots of it. The \\(2n\\) is \\(2 × 20 = 40\\), and \\(150 − 40 = 110\\).",
        "misconceptionId": "G7-WRONGOP:d21-B"
      },
      {
        "text": "\\(40\\)",
        "correct": false,
        "feedback": "Chose \\(40\\). Found \\(2 × 20 = 40\\) and stopped, without taking it from \\(150\\). The term is \\(150 − 40 = 110\\).",
        "misconceptionId": "G7-SOLVEEND:d21-C"
      },
      {
        "text": "\\(110\\)",
        "correct": true,
        "feedback": "Correct. Put \\(n = 20\\): \\(2 × 20 = 40\\), then \\(150 − 40 = 110\\)."
      }
    ],
    "backward": "No Stage 7 source covers a term of a decreasing nth term rule; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-OPSWAP:d21-A",
        "description": "Chose \\(190\\)",
        "rootCause": "Wrong Operation Substituted — Added the \\(2n\\) instead of taking it away: \\(2 × 20 = 40\\) and \\(150 + 40 = 190\\).",
        "remediation": "The rule takes \\(2n\\) off \\(150\\): \\(150 − 40 = 110\\)."
      },
      {
        "misconceptionId": "G7-WRONGOP:d21-B",
        "description": "Chose \\(130\\)",
        "rootCause": "Wrong Operation Substituted — Took the position off, \\(150 − 20 = 130\\), instead of \\(2\\) lots of it.",
        "remediation": "The \\(2n\\) is \\(2 × 20 = 40\\), and \\(150 − 40 = 110\\)."
      },
      {
        "misconceptionId": "G7-SOLVEEND:d21-C",
        "description": "Chose \\(40\\)",
        "rootCause": "Equation Solving Stopped Early (Last Step Skipped) — Found \\(2 × 20 = 40\\) and stopped, without taking it from \\(150\\).",
        "remediation": "The term is \\(150 − 40 = 110\\)."
      }
    ]
  },
  {
    "itemId": "d22",
    "order": 22,
    "cluster": "C5",
    "clusterName": "Straight-line graphs",
    "question": "Which line is the steepest?",
    "options": [
      {
        "text": "\\(y = 2x + 6\\)",
        "correct": false,
        "feedback": "Chose \\(y = 2x + 6\\). Added the gradient and the intercept in each equation, and picked the largest total, \\(8\\), from \\(y = 2x + 6\\); steepness depends on the gradient alone.",
        "misconceptionId": "G7-GRADIENT:d22-A"
      },
      {
        "text": "\\(y = 4x − 3\\)",
        "correct": false,
        "feedback": "Chose \\(y = 4x − 3\\). Compared the gradients as signed numbers, \\(4\\) greater than \\(−5\\), and ignored that \\(−5\\) is a steeper fall; the size \\(5\\) is greater than the size \\(4\\).",
        "misconceptionId": "G7-GRADIENT:d22-B"
      },
      {
        "text": "\\(y = −5x + 1\\)",
        "correct": true,
        "feedback": "Correct. Steepness is the size of the gradient, ignoring the sign: the sizes are \\(2\\), \\(3\\), \\(4\\) and \\(5\\), and the greatest is \\(5\\), so \\(y = −5x + 1\\)."
      },
      {
        "text": "\\(y = −3x + 9\\)",
        "correct": false,
        "feedback": "Chose \\(y = −3x + 9\\). Picked the line with the largest intercept, \\(9\\), mistaking height at the \\(y\\) axis for steepness; the gradient \\(−3\\) has size \\(3\\), less than \\(5\\).",
        "misconceptionId": "G7-GRADIENT:d22-D"
      }
    ],
    "backward": "No Stage 7 source covers comparing the steepness of lines; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-GRADIENT:d22-A",
        "description": "Chose \\(y = 2x + 6\\)",
        "rootCause": "Gradient of a Graph Misread — Added the gradient and the intercept in each equation, and picked the largest total, \\(8\\), from \\(y = 2x + 6\\); steepness depends on the gradient alone.",
        "remediation": "The gradient is how steep the graph is (change in y ÷ change in x), not how high it is; uphill left to right is positive."
      },
      {
        "misconceptionId": "G7-GRADIENT:d22-B",
        "description": "Chose \\(y = 4x − 3\\)",
        "rootCause": "Gradient of a Graph Misread — Compared the gradients as signed numbers, \\(4\\) greater than \\(−5\\), and ignored that \\(−5\\) is a steeper fall; the size \\(5\\) is greater than the size \\(4\\).",
        "remediation": "The gradient is how steep the graph is (change in y ÷ change in x), not how high it is; uphill left to right is positive."
      },
      {
        "misconceptionId": "G7-GRADIENT:d22-D",
        "description": "Chose \\(y = −3x + 9\\)",
        "rootCause": "Gradient of a Graph Misread — Picked the line with the largest intercept, \\(9\\), mistaking height at the \\(y\\) axis for steepness; the gradient \\(−3\\) has size \\(3\\), less than \\(5\\).",
        "remediation": "The gradient is how steep the graph is (change in y ÷ change in x), not how high it is; uphill left to right is positive."
      }
    ]
  },
  {
    "itemId": "d23",
    "order": 23,
    "cluster": "C3",
    "clusterName": "Functions",
    "question": "\\(y = 4x − 5\\). Which pair has \\(x = −6\\)?",
    "options": [
      {
        "text": "(\\(−6\\), \\(−29\\))",
        "correct": true,
        "feedback": "Correct. \\(4 × (−6) = −24\\), then \\(−24 − 5 = −29\\), so the pair is (\\(−6\\), \\(−29\\))."
      },
      {
        "text": "(\\(−29\\), \\(−6\\))",
        "correct": false,
        "feedback": "Chose (\\(−29\\), \\(−6\\)). Wrote the output first and the input second, swapping the two numbers. A pair is (input, output), so it is (\\(−6\\), \\(−29\\)).",
        "misconceptionId": "G7-SWAP:d23-B"
      },
      {
        "text": "(\\(−6\\), \\(19\\))",
        "correct": false,
        "feedback": "Chose (\\(−6\\), \\(19\\)). Multiplied \\(4\\) by \\(6\\) and lost the negative sign: \\(4 × 6 = 24\\), \\(24 − 5 = 19\\). With \\(x = −6\\) it is \\(4 × (−6) = −24\\), then \\(−24 − 5 = −29\\).",
        "misconceptionId": "G7-SIGN:d23-C"
      },
      {
        "text": "(\\(−6\\), \\(−19\\))",
        "correct": false,
        "feedback": "Chose (\\(−6\\), \\(−19\\)). Added \\(5\\) to \\(−24\\) instead of subtracting it: \\(−24 + 5 = −19\\). The rule subtracts \\(5\\): \\(−24 − 5 = −29\\).",
        "misconceptionId": "G7-OPSWAP:d23-D"
      }
    ],
    "backward": "No Stage 7 source covers evaluating a rule at a negative input and writing a pair; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-SWAP:d23-B",
        "description": "Chose (\\(−29\\), \\(−6\\))",
        "rootCause": "Values Swapped (Order Confused) — Wrote the output first and the input second, swapping the two numbers.",
        "remediation": "A pair is (input, output), so it is (\\(−6\\), \\(−29\\))."
      },
      {
        "misconceptionId": "G7-SIGN:d23-C",
        "description": "Chose (\\(−6\\), \\(19\\))",
        "rootCause": "Sign Error (Negative Numbers) — Multiplied \\(4\\) by \\(6\\) and lost the negative sign: \\(4 × 6 = 24\\), \\(24 − 5 = 19\\).",
        "remediation": "With \\(x = −6\\) it is \\(4 × (−6) = −24\\), then \\(−24 − 5 = −29\\)."
      },
      {
        "misconceptionId": "G7-OPSWAP:d23-D",
        "description": "Chose (\\(−6\\), \\(−19\\))",
        "rootCause": "Wrong Operation Substituted — Added \\(5\\) to \\(−24\\) instead of subtracting it: \\(−24 + 5 = −19\\).",
        "remediation": "The rule subtracts \\(5\\): \\(−24 − 5 = −29\\)."
      }
    ]
  },
  {
    "itemId": "d24",
    "order": 24,
    "cluster": "C6",
    "clusterName": "Interpreting graphs",
    "question": "Tank gains \\(20\\) litres a minute; \\(470\\) litres at \\(7\\) minutes. Litres at \\(2\\) minutes?",
    "options": [
      {
        "text": "\\(330\\) litres",
        "correct": false,
        "feedback": "Chose \\(330\\) litres. Worked back to the start, \\(470 − 20 × 7 = 330\\), and stopped; the question is at \\(2\\) minutes, so add \\(20 × 2 = 40\\) to get \\(370\\).",
        "misconceptionId": "G7-SOLVEEND:d24-A"
      },
      {
        "text": "\\(370\\) litres",
        "correct": true,
        "feedback": "Correct. At \\(7\\) minutes the gain from the start is \\(20 × 7 = 140\\), so the start is \\(470 − 140 = 330\\); at \\(2\\) minutes add \\(20 × 2 = 40\\), \\(330 + 40 = 370\\)."
      },
      {
        "text": "\\(450\\) litres",
        "correct": false,
        "feedback": "Chose \\(450\\) litres. Took one \\(20\\) away from \\(470\\), \\(470 − 20 = 450\\), as if the rate were the whole gain; the gain from \\(2\\) to \\(7\\) minutes is \\(5 × 20 = 100\\), so \\(470 − 100 = 370\\).",
        "misconceptionId": "G7-OTHER:d24-C"
      },
      {
        "text": "\\(430\\) litres",
        "correct": false,
        "feedback": "Chose \\(430\\) litres. Subtracted only \\(2\\) minutes of gain from \\(470\\), \\(470 − 20 × 2 = 430\\); going back from \\(7\\) minutes to \\(2\\) minutes is \\(5\\) minutes, so \\(470 − 20 × 5 = 370\\).",
        "misconceptionId": "G7-INCOMPLETE:d24-D"
      }
    ],
    "backward": "No Stage 7 source covers working back from a value in a rule; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-SOLVEEND:d24-A",
        "description": "Chose \\(330\\) litres",
        "rootCause": "Equation Solving Stopped Early (Last Step Skipped) — Worked back to the start, \\(470 − 20 × 7 = 330\\), and stopped; the question is at \\(2\\) minutes, so add \\(20 × 2 = 40\\) to get \\(370\\).",
        "remediation": "Keep going until the letter stands alone: 4p = 36 still needs dividing by 4. Then substitute back to check."
      },
      {
        "misconceptionId": "G7-OTHER:d24-C",
        "description": "Chose \\(450\\) litres",
        "rootCause": "Not Yet Grouped (Grade 7) — Took one \\(20\\) away from \\(470\\), \\(470 − 20 = 450\\), as if the rate were the whole gain; the gain from \\(2\\) to \\(7\\) minutes is \\(5 × 20 = 100\\), so \\(470 − 100 = 370\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:d24-D",
        "description": "Chose \\(430\\) litres",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Subtracted only \\(2\\) minutes of gain from \\(470\\), \\(470 − 20 × 2 = 430\\); going back from \\(7\\) minutes to \\(2\\) minutes is \\(5\\) minutes, so \\(470 − 20 × 5 = 370\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  }
];

const recheckItems = [
  {
    "itemId": "r1",
    "order": 1,
    "cluster": "C1",
    "clusterName": "Term-to-term rules and sequences",
    "question": "Starting at \\(15\\), repeat subtract \\(9\\). Which list is produced?",
    "options": [
      {
        "text": "\\(15\\), \\(24\\), \\(33\\), \\(42\\)",
        "correct": false,
        "feedback": "Chose \\(15\\), \\(24\\), \\(33\\), \\(42\\). Added \\(9\\) each time \\((15 + 9 = 24)\\) instead of subtracting it; subtracting gives \\(15 − 9 = 6\\).",
        "misconceptionId": "G7-OPSWAP:r1-A"
      },
      {
        "text": "\\(15\\), \\(6\\), \\(−3\\), \\(−12\\)",
        "correct": true,
        "feedback": "Correct. Start at \\(15\\) and take away \\(9\\) each time: \\(15 − 9 = 6\\), \\(6 − 9 = −3\\), \\(−3 − 9 = −12\\)."
      },
      {
        "text": "\\(15\\), \\(6\\), \\(3\\), \\(−6\\)",
        "correct": false,
        "feedback": "Chose \\(15\\), \\(6\\), \\(3\\), \\(−6\\). Worked out \\(6 − 9\\) as \\(9 − 6 = 3\\) and ignored that the answer goes below zero; \\(6 − 9 = −3\\), so the third term is \\(−3\\).",
        "misconceptionId": "G7-INCOMPLETE:r1-C"
      },
      {
        "text": "\\(15\\), \\(6\\), \\(−2\\), \\(−9\\)",
        "correct": false,
        "feedback": "Chose \\(15\\), \\(6\\), \\(−2\\), \\(−9\\). Took away less each time, \\(9\\) then \\(8\\) then \\(7\\) (\\(6 − 8 = −2\\), \\(−2 − 7 = −9\\)); the rule takes away \\(9\\) every time, so the third term is \\(6 − 9 = −3\\).",
        "misconceptionId": "G7-SEQSTEP:r1-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for generating a sequence from its rule.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-OPSWAP:r1-A",
        "description": "Chose \\(15\\), \\(24\\), \\(33\\), \\(42\\)",
        "rootCause": "Wrong Operation Substituted — Added \\(9\\) each time \\((15 + 9 = 24)\\) instead of subtracting it; subtracting gives \\(15 − 9 = 6\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:r1-C",
        "description": "Chose \\(15\\), \\(6\\), \\(3\\), \\(−6\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Worked out \\(6 − 9\\) as \\(9 − 6 = 3\\) and ignored that the answer goes below zero; \\(6 − 9 = −3\\), so the third term is \\(−3\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G7-SEQSTEP:r1-D",
        "description": "Chose \\(15\\), \\(6\\), \\(−2\\), \\(−9\\)",
        "rootCause": "Sequence Step Found From the Wrong Gap (Sequence Rule) — Took away less each time, \\(9\\) then \\(8\\) then \\(7\\) (\\(6 − 8 = −2\\), \\(−2 − 7 = −9\\)); the rule takes away \\(9\\) every time, so the third term is \\(6 − 9 = −3\\).",
        "remediation": "The step is the gap between neighbouring terms. If the gaps are not equal, test dividing: a multiplying rule has the same ratio each time."
      }
    ]
  },
  {
    "itemId": "r2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Tables of values and coordinates",
    "question": "Points A, B and C lie on one line. Which rule fits them?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 404 404\" width=\"404\" height=\"404\" role=\"img\" aria-label=\"A coordinate grid with x from −6 to 6 and y from −6 to 6; point A at (−1, 4); point B at (0, 1); point C at (1, −2).\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with x from −6 to 6 and y from −6 to 6; point A at (−1, 4); point B at (0, 1); point C at (1, −2).</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"34\" x2=\"118\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"34\" x2=\"146\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"34\" x2=\"174\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"34\" x2=\"202\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"230\" y1=\"34\" x2=\"230\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"258\" y1=\"34\" x2=\"258\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"286\" y1=\"34\" x2=\"286\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"314\" y1=\"34\" x2=\"314\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"342\" y1=\"34\" x2=\"342\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"370\" y1=\"34\" x2=\"370\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"370\" x2=\"370\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"342\" x2=\"370\" y2=\"342\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"314\" x2=\"370\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"286\" x2=\"370\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"258\" x2=\"370\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"230\" x2=\"370\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"202\" x2=\"370\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"174\" x2=\"370\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"146\" x2=\"370\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"370\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"370\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"370\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"370\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"202\" x2=\"382\" y2=\"202\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"388,202 379,197 379,207\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"202\" y1=\"380\" x2=\"202\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"202,16 197,25 207,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"386\" y=\"222\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">x</text>\n<text class=\"axis-name\" x=\"212\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">y</text>\n<text class=\"xt\" x=\"34\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−6</text>\n<text class=\"xt\" x=\"62\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−5</text>\n<text class=\"xt\" x=\"90\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−4</text>\n<text class=\"xt\" x=\"118\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−3</text>\n<text class=\"xt\" x=\"146\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"xt\" x=\"174\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"xt\" x=\"230\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"258\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"286\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"xt\" x=\"314\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"xt\" x=\"342\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"xt\" x=\"370\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"yt\" x=\"197\" y=\"374\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−6</text>\n<text class=\"yt\" x=\"197\" y=\"346\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−5</text>\n<text class=\"yt\" x=\"197\" y=\"318\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−4</text>\n<text class=\"yt\" x=\"197\" y=\"290\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−3</text>\n<text class=\"yt\" x=\"197\" y=\"262\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"yt\" x=\"197\" y=\"234\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"yt\" x=\"197\" y=\"178\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"yt\" x=\"197\" y=\"150\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"197\" y=\"122\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"yt\" x=\"197\" y=\"94\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"197\" y=\"66\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"yt\" x=\"197\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"origin\" x=\"197\" y=\"217\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<circle class=\"pt\" id=\"pt-A\" cx=\"174\" cy=\"90\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"181\" y=\"82\" text-anchor=\"start\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">A</text>\n<circle class=\"pt\" id=\"pt-B\" cx=\"202\" cy=\"174\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"209\" y=\"166\" text-anchor=\"start\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">B</text>\n<circle class=\"pt\" id=\"pt-C\" cx=\"230\" cy=\"258\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"237\" y=\"250\" text-anchor=\"start\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">C</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(y = −3x − 1\\)",
        "correct": false,
        "feedback": "Chose \\(y = −3x − 1\\). Gave the intercept the same minus sign as the gradient; point B is at \\(y = 1\\), above the horizontal axis, so the intercept is positive \\(1\\).",
        "misconceptionId": "G7-GRADIENT:r2-A"
      },
      {
        "text": "\\(y = 3x + 1\\)",
        "correct": false,
        "feedback": "Chose \\(y = 3x + 1\\). Found the intercept \\(1\\) but read the falling points as a rise; \\(y\\) goes from \\(4\\) to \\(1\\) as \\(x\\) goes from \\(−1\\) to \\(0\\), so the gradient is \\(−3\\).",
        "misconceptionId": "G7-GRADIENT:r2-B"
      },
      {
        "text": "\\(y = x − 3\\)",
        "correct": false,
        "feedback": "Chose \\(y = x − 3\\). Swapped the gradient and the intercept, so the \\(−3\\) and the \\(1\\) changed places; the gradient is \\(−3\\) and the intercept is \\(1\\).",
        "misconceptionId": "G7-GRADIENT:r2-C"
      },
      {
        "text": "\\(y = −3x + 1\\)",
        "correct": true,
        "feedback": "Correct. \\(y\\) falls \\(3\\) for each \\(1\\) of \\(x\\), so the gradient is \\(−3\\); point B at \\(x = 0\\) has \\(y = 1\\), so the rule is \\(y = −3x + 1\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the rule from points.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-GRADIENT:r2-A",
        "description": "Chose \\(y = −3x − 1\\)",
        "rootCause": "Gradient of a Graph Misread — Gave the intercept the same minus sign as the gradient; point B is at \\(y = 1\\), above the horizontal axis, so the intercept is positive \\(1\\).",
        "remediation": "The gradient is how steep the graph is (change in y ÷ change in x), not how high it is; uphill left to right is positive."
      },
      {
        "misconceptionId": "G7-GRADIENT:r2-B",
        "description": "Chose \\(y = 3x + 1\\)",
        "rootCause": "Gradient of a Graph Misread — Found the intercept \\(1\\) but read the falling points as a rise; \\(y\\) goes from \\(4\\) to \\(1\\) as \\(x\\) goes from \\(−1\\) to \\(0\\), so the gradient is \\(−3\\).",
        "remediation": "The gradient is how steep the graph is (change in y ÷ change in x), not how high it is; uphill left to right is positive."
      },
      {
        "misconceptionId": "G7-GRADIENT:r2-C",
        "description": "Chose \\(y = x − 3\\)",
        "rootCause": "Gradient of a Graph Misread — Swapped the gradient and the intercept, so the \\(−3\\) and the \\(1\\) changed places; the gradient is \\(−3\\) and the intercept is \\(1\\).",
        "remediation": "The gradient is how steep the graph is (change in y ÷ change in x), not how high it is; uphill left to right is positive."
      }
    ]
  },
  {
    "itemId": "r3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "The nth term",
    "question": "A tank holds \\(160 − 3n\\) litres after \\(n\\) minutes. How many after \\(12\\) minutes?",
    "options": [
      {
        "text": "\\(196\\) litres",
        "correct": false,
        "feedback": "Chose \\(196\\) litres. Added the \\(3n\\) instead of taking it away: \\(3 × 12 = 36\\) and \\(160 + 36 = 196\\). The tank loses water, so \\(160 − 36 = 124\\).",
        "misconceptionId": "G7-OPSWAP:r3-A"
      },
      {
        "text": "\\(1884\\) litres",
        "correct": false,
        "feedback": "Chose \\(1884\\) litres. Took \\(3\\) off the \\(160\\) first and then multiplied: \\(160 − 3 = 157\\) and \\(157 × 12 = 1884\\). Multiply first: \\(3 × 12 = 36\\), then \\(160 − 36 = 124\\).",
        "misconceptionId": "G7-MACHINE:r3-B"
      },
      {
        "text": "\\(124\\) litres",
        "correct": true,
        "feedback": "Correct. After \\(12\\) minutes \\(3 × 12 = 36\\) litres have gone: \\(160 − 36 = 124\\)."
      },
      {
        "text": "\\(145\\) litres",
        "correct": false,
        "feedback": "Chose \\(145\\) litres. Took the \\(3\\) and the \\(12\\) off separately: \\(160 − 3 − 12 = 145\\). The two multiply, \\(3 × 12 = 36\\), and \\(160 − 36 = 124\\).",
        "misconceptionId": "G7-MACHINE:r3-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for a term of a decreasing nth term rule, in a tank context.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-OPSWAP:r3-A",
        "description": "Chose \\(196\\) litres",
        "rootCause": "Wrong Operation Substituted — Added the \\(3n\\) instead of taking it away: \\(3 × 12 = 36\\) and \\(160 + 36 = 196\\).",
        "remediation": "The tank loses water, so \\(160 − 36 = 124\\)."
      },
      {
        "misconceptionId": "G7-MACHINE:r3-B",
        "description": "Chose \\(1884\\) litres",
        "rootCause": "Function Machine Undone in the Wrong Order (Inverse Operation) — Took \\(3\\) off the \\(160\\) first and then multiplied: \\(160 − 3 = 157\\) and \\(157 × 12 = 1884\\).",
        "remediation": "Multiply first: \\(3 × 12 = 36\\), then \\(160 − 36 = 124\\)."
      },
      {
        "misconceptionId": "G7-MACHINE:r3-D",
        "description": "Chose \\(145\\) litres",
        "rootCause": "Function Machine Undone in the Wrong Order (Inverse Operation) — Took the \\(3\\) and the \\(12\\) off separately: \\(160 − 3 − 12 = 145\\).",
        "remediation": "The two multiply, \\(3 × 12 = 36\\), and \\(160 − 36 = 124\\)."
      }
    ]
  },
  {
    "itemId": "r4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Straight-line graphs",
    "question": "Which line is steeper than \\(y = 3x − 1\\)?",
    "options": [
      {
        "text": "\\(y = −4x − 2\\)",
        "correct": true,
        "feedback": "Correct. Steepness is the size of the gradient; \\(y = 3x − 1\\) has size \\(3\\) and \\(y = −4x − 2\\) has size \\(4\\), which is greater than \\(3\\)."
      },
      {
        "text": "\\(y = x + 9\\)",
        "correct": false,
        "feedback": "Chose \\(y = x + 9\\). Compared the intercepts, \\(9\\) against \\(−1\\), and took the larger as steeper; steepness comes from the gradient, and the gradient \\(1\\) is smaller than \\(3\\).",
        "misconceptionId": "G7-GRADIENT:r4-B"
      },
      {
        "text": "\\(y = 3x + 5\\)",
        "correct": false,
        "feedback": "Chose \\(y = 3x + 5\\). Picked a line with gradient \\(3\\), the same as \\(y = 3x − 1\\), reading equal as steeper; equal gradients are equally steep, not greater.",
        "misconceptionId": "G7-GRADIENT:r4-C"
      },
      {
        "text": "\\(y = −2x + 3\\)",
        "correct": false,
        "feedback": "Chose \\(y = −2x + 3\\). Took a falling line to be steeper than any rising line; the gradient \\(−2\\) has size \\(2\\), which is less than \\(3\\).",
        "misconceptionId": "G7-GRADIENT:r4-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for comparing the steepness of lines.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-GRADIENT:r4-B",
        "description": "Chose \\(y = x + 9\\)",
        "rootCause": "Gradient of a Graph Misread — Compared the intercepts, \\(9\\) against \\(−1\\), and took the larger as steeper; steepness comes from the gradient, and the gradient \\(1\\) is smaller than \\(3\\).",
        "remediation": "The gradient is how steep the graph is (change in y ÷ change in x), not how high it is; uphill left to right is positive."
      },
      {
        "misconceptionId": "G7-GRADIENT:r4-C",
        "description": "Chose \\(y = 3x + 5\\)",
        "rootCause": "Gradient of a Graph Misread — Picked a line with gradient \\(3\\), the same as \\(y = 3x − 1\\), reading equal as steeper; equal gradients are equally steep, not greater.",
        "remediation": "The gradient is how steep the graph is (change in y ÷ change in x), not how high it is; uphill left to right is positive."
      },
      {
        "misconceptionId": "G7-GRADIENT:r4-D",
        "description": "Chose \\(y = −2x + 3\\)",
        "rootCause": "Gradient of a Graph Misread — Took a falling line to be steeper than any rising line; the gradient \\(−2\\) has size \\(2\\), which is less than \\(3\\).",
        "remediation": "The gradient is how steep the graph is (change in y ÷ change in x), not how high it is; uphill left to right is positive."
      }
    ]
  },
  {
    "itemId": "r5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Functions",
    "question": "A point on \\(y = 6x + 9\\) has \\(x = −7\\). Which pair is it?",
    "options": [
      {
        "text": "(\\(−7\\), \\(−42\\))",
        "correct": false,
        "feedback": "Chose (\\(−7\\), \\(−42\\)). Multiplied \\(6\\) by \\(−7\\) and left out the \\(9\\): \\(6 × (−7) = −42\\). The rule also adds \\(9\\): \\(−42 + 9 = −33\\).",
        "misconceptionId": "G7-INCOMPLETE:r5-A"
      },
      {
        "text": "(\\(−7\\), \\(−33\\))",
        "correct": true,
        "feedback": "Correct. \\(6 × (−7) = −42\\), then \\(−42 + 9 = −33\\), so the pair is (\\(−7\\), \\(−33\\))."
      },
      {
        "text": "(\\(−7\\), \\(2\\))",
        "correct": false,
        "feedback": "Chose (\\(−7\\), \\(2\\)). Added \\(−7\\) and \\(9\\) without multiplying by \\(6\\): \\(−7 + 9 = 2\\). The \\(6\\) multiplies \\(x\\) first: \\(−42\\), then \\(−42 + 9 = −33\\).",
        "misconceptionId": "G7-INCOMPLETE:r5-C"
      },
      {
        "text": "(\\(−7\\), \\(51\\))",
        "correct": false,
        "feedback": "Chose (\\(−7\\), \\(51\\)). Used \\(7\\) in place of \\(−7\\) and lost the sign: \\(6 × 7 = 42\\), \\(42 + 9 = 51\\). With \\(−7\\) it is \\(−42 + 9 = −33\\).",
        "misconceptionId": "G7-SIGN:r5-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for evaluating a rule at a negative input and writing a pair.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-INCOMPLETE:r5-A",
        "description": "Chose (\\(−7\\), \\(−42\\))",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Multiplied \\(6\\) by \\(−7\\) and left out the \\(9\\): \\(6 × (−7) = −42\\).",
        "remediation": "The rule also adds \\(9\\): \\(−42 + 9 = −33\\)."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:r5-C",
        "description": "Chose (\\(−7\\), \\(2\\))",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Added \\(−7\\) and \\(9\\) without multiplying by \\(6\\): \\(−7 + 9 = 2\\).",
        "remediation": "The \\(6\\) multiplies \\(x\\) first: \\(−42\\), then \\(−42 + 9 = −33\\)."
      },
      {
        "misconceptionId": "G7-SIGN:r5-D",
        "description": "Chose (\\(−7\\), \\(51\\))",
        "rootCause": "Sign Error (Negative Numbers) — Used \\(7\\) in place of \\(−7\\) and lost the sign: \\(6 × 7 = 42\\), \\(42 + 9 = 51\\).",
        "remediation": "With \\(−7\\) it is \\(−42 + 9 = −33\\)."
      }
    ]
  },
  {
    "itemId": "r6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Interpreting graphs",
    "question": "Gym: ₹ \\(430\\) after \\(10\\) visits at ₹ \\(12\\) each plus a fee. Total after \\(6\\) visits?",
    "options": [
      {
        "text": "₹ \\(382\\)",
        "correct": true,
        "feedback": "Correct. The \\(10\\) visits cost \\(12 × 10 = 120\\), so the fee is \\(430 − 120 = 310\\); \\(6\\) visits cost \\(12 × 6 = 72\\), and \\(310 + 72 = 382\\)."
      },
      {
        "text": "₹ \\(310\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(310\\). Worked back to the fee, \\(430 − 12 × 10 = 310\\), and stopped; the question is for \\(6\\) visits, so add \\(12 × 6 = 72\\) to get \\(382\\).",
        "misconceptionId": "G7-SOLVEEND:r6-B"
      },
      {
        "text": "₹ \\(258\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(258\\). Shared the total in proportion, \\(430 × 6 = 2580\\) and \\(2580 ÷ 10 = 258\\), as if the fee also grew with the visits; the fee is paid once, so \\(310 + 72 = 382\\).",
        "misconceptionId": "G7-GRAPHSTORY:r6-C"
      },
      {
        "text": "₹ \\(72\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(72\\). Multiplied the rate by the \\(6\\) visits, \\(12 × 6 = 72\\), and left out the fee; add it: \\(310 + 72 = 382\\).",
        "misconceptionId": "G7-INCOMPLETE:r6-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for working back from a value in a rule.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-SOLVEEND:r6-B",
        "description": "Chose ₹ \\(310\\)",
        "rootCause": "Equation Solving Stopped Early (Last Step Skipped) — Worked back to the fee, \\(430 − 12 × 10 = 310\\), and stopped; the question is for \\(6\\) visits, so add \\(12 × 6 = 72\\) to get \\(382\\).",
        "remediation": "Keep going until the letter stands alone: 4p = 36 still needs dividing by 4. Then substitute back to check."
      },
      {
        "misconceptionId": "G7-GRAPHSTORY:r6-C",
        "description": "Chose ₹ \\(258\\)",
        "rootCause": "Graph Story Misread (Flat, Rising and Falling Sections) — Shared the total in proportion, \\(430 × 6 = 2580\\) and \\(2580 ÷ 10 = 258\\), as if the fee also grew with the visits; the fee is paid once, so \\(310 + 72 = 382\\).",
        "remediation": "Read the graph section by section: rising means increasing, flat means no change, falling means decreasing. Find the rate of the section you need, not the first one."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:r6-D",
        "description": "Chose ₹ \\(72\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Multiplied the rate by the \\(6\\) visits, \\(12 × 6 = 72\\), and left out the fee; add it: \\(310 + 72 = 382\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "r7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Term-to-term rules and sequences",
    "question": "Heights in metres: \\(22\\), \\(9\\), \\(−4\\), \\(−17\\). What comes next?",
    "options": [
      {
        "text": "\\(−22\\)",
        "correct": false,
        "feedback": "Chose \\(−22\\). Found the gap across zero as \\(9 − 4 = 5\\) instead of \\(9 + 4 = 13\\) and subtracted it \\((−17 − 5 = −22)\\); from \\(9\\) down to \\(−4\\) is \\(13\\).",
        "misconceptionId": "G7-WRONGOP:r7-A"
      },
      {
        "text": "\\(30\\)",
        "correct": false,
        "feedback": "Chose \\(30\\). Ignored the minus sign on \\(−17\\) and added the step to \\(17\\) \\((17 + 13 = 30)\\); the heights are below zero, so the next is \\(−17 − 13 = −30\\).",
        "misconceptionId": "G7-SIGN:r7-B"
      },
      {
        "text": "\\(−13\\)",
        "correct": false,
        "feedback": "Chose \\(−13\\). Gave the size of the step as the next term, writing \\(−13\\) instead of applying it to \\(−17\\); the next height is \\(−17 − 13 = −30\\).",
        "misconceptionId": "G7-WRONGOP:r7-C"
      },
      {
        "text": "\\(−30\\)",
        "correct": true,
        "feedback": "Correct. Each height is \\(13\\) less than the one before \\((22 − 9 = 13)\\), so the next is \\(−17 − 13 = −30\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for continuing a sequence that crosses zero.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-WRONGOP:r7-A",
        "description": "Chose \\(−22\\)",
        "rootCause": "Wrong Operation Substituted — Found the gap across zero as \\(9 − 4 = 5\\) instead of \\(9 + 4 = 13\\) and subtracted it \\((−17 − 5 = −22)\\); from \\(9\\) down to \\(−4\\) is \\(13\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G7-SIGN:r7-B",
        "description": "Chose \\(30\\)",
        "rootCause": "Sign Error (Negative Numbers) — Ignored the minus sign on \\(−17\\) and added the step to \\(17\\) \\((17 + 13 = 30)\\); the heights are below zero, so the next is \\(−17 − 13 = −30\\).",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G7-WRONGOP:r7-C",
        "description": "Chose \\(−13\\)",
        "rootCause": "Wrong Operation Substituted — Gave the size of the step as the next term, writing \\(−13\\) instead of applying it to \\(−17\\); the next height is \\(−17 − 13 = −30\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "r8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Tables of values and coordinates",
    "question": "Which list completes (\\(−3\\), ☐), (\\(1\\), ☐), (\\(4\\), ☐) on \\(y = 2x − 7\\)?",
    "options": [
      {
        "text": "\\(13\\), \\(5\\), \\(−1\\)",
        "correct": false,
        "feedback": "Chose \\(13\\), \\(5\\), \\(−1\\). Took \\(2x\\) away from \\(7\\) instead of taking \\(7\\) away from \\(2x\\) (\\(7 − 2 × (−3) = 13\\), \\(7 − 2 × 1 = 5\\), \\(7 − 2 × 4 = −1\\)); the rule is \\(2x − 7\\), so \\(−3\\) gives \\(−13\\).",
        "misconceptionId": "G7-WRONGOP:r8-A"
      },
      {
        "text": "\\(−1\\), \\(−5\\), \\(1\\)",
        "correct": false,
        "feedback": "Chose \\(−1\\), \\(−5\\), \\(1\\). Treated \\(2 × (−3)\\) as \\(6\\), losing the minus sign, so the first value became \\(6 − 7 = −1\\); \\(2 × (−3) = −6\\) and \\(−6 − 7 = −13\\).",
        "misconceptionId": "G7-SIGN:r8-B"
      },
      {
        "text": "\\(−13\\), \\(−5\\), \\(1\\)",
        "correct": true,
        "feedback": "Correct. \\(2 × (−3) − 7 = −6 − 7 = −13\\); \\(2 × 1 − 7 = −5\\); \\(2 × 4 − 7 = 8 − 7 = 1\\)."
      },
      {
        "text": "\\(−10\\), \\(−6\\), \\(−3\\)",
        "correct": false,
        "feedback": "Chose \\(−10\\), \\(−6\\), \\(−3\\). Forgot to multiply \\(x\\) by \\(2\\) and only took \\(7\\) away from each \\(x\\) (\\(−3 − 7 = −10\\), \\(1 − 7 = −6\\), \\(4 − 7 = −3\\)); the rule doubles \\(x\\) first, giving \\(−13\\), \\(−5\\) and \\(1\\).",
        "misconceptionId": "G7-INCOMPLETE:r8-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for completing a table of values with a negative input.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-WRONGOP:r8-A",
        "description": "Chose \\(13\\), \\(5\\), \\(−1\\)",
        "rootCause": "Wrong Operation Substituted — Took \\(2x\\) away from \\(7\\) instead of taking \\(7\\) away from \\(2x\\) (\\(7 − 2 × (−3) = 13\\), \\(7 − 2 × 1 = 5\\), \\(7 − 2 × 4 = −1\\)); the rule is \\(2x − 7\\), so \\(−3\\) gives \\(−13\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G7-SIGN:r8-B",
        "description": "Chose \\(−1\\), \\(−5\\), \\(1\\)",
        "rootCause": "Sign Error (Negative Numbers) — Treated \\(2 × (−3)\\) as \\(6\\), losing the minus sign, so the first value became \\(6 − 7 = −1\\); \\(2 × (−3) = −6\\) and \\(−6 − 7 = −13\\).",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:r8-D",
        "description": "Chose \\(−10\\), \\(−6\\), \\(−3\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Forgot to multiply \\(x\\) by \\(2\\) and only took \\(7\\) away from each \\(x\\) (\\(−3 − 7 = −10\\), \\(1 − 7 = −6\\), \\(4 − 7 = −3\\)); the rule doubles \\(x\\) first, giving \\(−13\\), \\(−5\\) and \\(1\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "r9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "The nth term",
    "question": "The list follows \\(7n − 4\\). Is \\(108\\) in it, and why?",
    "options": [
      {
        "text": "Yes, it is the 112th term",
        "correct": false,
        "feedback": "Chose Yes, it is the 112th term. Added the \\(4\\) to \\(108\\) to get \\(112\\) but gave \\(112\\) as the position, skipping the divide by \\(7\\). Check: \\(7 × 112 − 4 = 780\\), not \\(108\\).",
        "misconceptionId": "G7-POSITION:r9-A"
      },
      {
        "text": "No, every term of \\(7n − 4\\) is odd",
        "correct": false,
        "feedback": "Chose No, every term of \\(7n − 4\\) is odd. Assumed every term is odd because the first term \\(7 × 1 − 4 = 3\\) is odd. The 2nd term is \\(7 × 2 − 4 = 10\\), which is even, so terms alternate.",
        "misconceptionId": "G7-OTHER:r9-B"
      },
      {
        "text": "No, the 108th term is \\(752\\), not \\(108\\)",
        "correct": false,
        "feedback": "Chose No, the 108th term is \\(752\\), not \\(108\\). Read \\(108\\) as the position instead of the term: \\(7 × 108 − 4 = 752\\). The question gives the term \\(108\\) and asks for its position.",
        "misconceptionId": "G7-POSITION:r9-C"
      },
      {
        "text": "Yes, it is the 16th term",
        "correct": true,
        "feedback": "Correct. Solve \\(7n − 4 = 108\\): \\(108 + 4 = 112\\), and \\(112 ÷ 7 = 16\\), so \\(108\\) is the 16th term."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for whether a number is a term of an nth term rule.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-POSITION:r9-A",
        "description": "Chose Yes, it is the 112th term",
        "rootCause": "Position and Value Mixed Up (Nth Rule) — Added the \\(4\\) to \\(108\\) to get \\(112\\) but gave \\(112\\) as the position, skipping the divide by \\(7\\).",
        "remediation": "Check: \\(7 × 112 − 4 = 780\\), not \\(108\\)."
      },
      {
        "misconceptionId": "G7-OTHER:r9-B",
        "description": "Chose No, every term of \\(7n − 4\\) is odd",
        "rootCause": "Not Yet Grouped (Grade 7) — Assumed every term is odd because the first term \\(7 × 1 − 4 = 3\\) is odd.",
        "remediation": "The 2nd term is \\(7 × 2 − 4 = 10\\), which is even, so terms alternate."
      },
      {
        "misconceptionId": "G7-POSITION:r9-C",
        "description": "Chose No, the 108th term is \\(752\\), not \\(108\\)",
        "rootCause": "Position and Value Mixed Up (Nth Rule) — Read \\(108\\) as the position instead of the term: \\(7 × 108 − 4 = 752\\).",
        "remediation": "The question gives the term \\(108\\) and asks for its position."
      }
    ]
  },
  {
    "itemId": "r10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Straight-line graphs",
    "question": "Find the gradient of line L.<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 404 516\" width=\"404\" height=\"516\" role=\"img\" aria-label=\"A coordinate grid with x from −6 to 6 and y from −8 to 8; a straight line labelled line L passes through (−2, 5) and (2, −7).\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with x from −6 to 6 and y from −8 to 8; a straight line labelled line L passes through (−2, 5) and (2, −7).</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"482\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"482\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"482\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"34\" x2=\"118\" y2=\"482\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"34\" x2=\"146\" y2=\"482\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"34\" x2=\"174\" y2=\"482\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"34\" x2=\"202\" y2=\"482\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"230\" y1=\"34\" x2=\"230\" y2=\"482\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"258\" y1=\"34\" x2=\"258\" y2=\"482\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"286\" y1=\"34\" x2=\"286\" y2=\"482\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"314\" y1=\"34\" x2=\"314\" y2=\"482\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"342\" y1=\"34\" x2=\"342\" y2=\"482\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"370\" y1=\"34\" x2=\"370\" y2=\"482\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"482\" x2=\"370\" y2=\"482\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"454\" x2=\"370\" y2=\"454\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"426\" x2=\"370\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"398\" x2=\"370\" y2=\"398\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"370\" x2=\"370\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"342\" x2=\"370\" y2=\"342\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"314\" x2=\"370\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"286\" x2=\"370\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"258\" x2=\"370\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"230\" x2=\"370\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"202\" x2=\"370\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"174\" x2=\"370\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"146\" x2=\"370\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"370\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"370\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"370\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"370\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"258\" x2=\"382\" y2=\"258\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"388,258 379,253 379,263\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"202\" y1=\"492\" x2=\"202\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"202,16 197,25 207,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"386\" y=\"278\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">x</text>\n<text class=\"axis-name\" x=\"212\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">y</text>\n<text class=\"xt\" x=\"34\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−6</text>\n<text class=\"xt\" x=\"62\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−5</text>\n<text class=\"xt\" x=\"90\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−4</text>\n<text class=\"xt\" x=\"118\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−3</text>\n<text class=\"xt\" x=\"146\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"xt\" x=\"174\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"xt\" x=\"230\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"258\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"286\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"xt\" x=\"314\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"xt\" x=\"342\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"xt\" x=\"370\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"yt\" x=\"197\" y=\"486\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−8</text>\n<text class=\"yt\" x=\"197\" y=\"458\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−7</text>\n<text class=\"yt\" x=\"197\" y=\"430\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−6</text>\n<text class=\"yt\" x=\"197\" y=\"402\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−5</text>\n<text class=\"yt\" x=\"197\" y=\"374\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−4</text>\n<text class=\"yt\" x=\"197\" y=\"346\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−3</text>\n<text class=\"yt\" x=\"197\" y=\"318\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"yt\" x=\"197\" y=\"290\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"yt\" x=\"197\" y=\"234\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"yt\" x=\"197\" y=\"206\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"197\" y=\"178\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"yt\" x=\"197\" y=\"150\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"197\" y=\"122\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"yt\" x=\"197\" y=\"94\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"yt\" x=\"197\" y=\"66\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"yt\" x=\"197\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"origin\" x=\"197\" y=\"273\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<line class=\"line\" x1=\"118\" y1=\"34\" x2=\"267.33\" y2=\"482\" stroke=\"#1d4ed8\" stroke-width=\"2.5\"/>\n<text class=\"line-label\" x=\"273.33\" y=\"476\" text-anchor=\"start\" font-size=\"14\" font-weight=\"bold\" fill=\"#1d4ed8\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">line L</text>\n</svg></div>",
    "options": [
      {
        "text": "gradient \\(3\\)",
        "correct": false,
        "feedback": "Chose gradient \\(3\\). Counted \\(12\\) squares down over \\(4\\) across and ignored the fall, giving \\(12 ÷ 4 = 3\\); the line goes down, so the gradient is \\(−3\\).",
        "misconceptionId": "G7-GRADIENT:r10-A"
      },
      {
        "text": "gradient \\(−\\frac{1}{3}\\)",
        "correct": false,
        "feedback": "Chose gradient \\(−\\frac{1}{3}\\). Divided the run by the rise, \\(4 ÷ (−12) = −\\frac{1}{3}\\), upside down; the gradient is the rise over the run.",
        "misconceptionId": "G7-GRADIENT:r10-B"
      },
      {
        "text": "gradient \\(−3\\)",
        "correct": true,
        "feedback": "Correct. From (\\(−2\\), \\(5\\)) to (\\(2\\), \\(−7\\)) the rise is \\(−7 − 5 = −12\\) and the run is \\(2 − (−2) = 4\\), so the gradient is \\(−12 ÷ 4 = −3\\)."
      },
      {
        "text": "gradient \\(4\\)",
        "correct": false,
        "feedback": "Chose gradient \\(4\\). Took the run, \\(4\\), as the gradient; the gradient is the rise over the run, \\(−12 ÷ 4 = −3\\).",
        "misconceptionId": "G7-GRADIENT:r10-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding a gradient from two points.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-GRADIENT:r10-A",
        "description": "Chose gradient \\(3\\)",
        "rootCause": "Gradient of a Graph Misread — Counted \\(12\\) squares down over \\(4\\) across and ignored the fall, giving \\(12 ÷ 4 = 3\\); the line goes down, so the gradient is \\(−3\\).",
        "remediation": "The gradient is how steep the graph is (change in y ÷ change in x), not how high it is; uphill left to right is positive."
      },
      {
        "misconceptionId": "G7-GRADIENT:r10-B",
        "description": "Chose gradient \\(−\\frac{1}{3}\\)",
        "rootCause": "Gradient of a Graph Misread — Divided the run by the rise, \\(4 ÷ (−12) = −\\frac{1}{3}\\), upside down; the gradient is the rise over the run.",
        "remediation": "The gradient is how steep the graph is (change in y ÷ change in x), not how high it is; uphill left to right is positive."
      },
      {
        "misconceptionId": "G7-GRADIENT:r10-D",
        "description": "Chose gradient \\(4\\)",
        "rootCause": "Gradient of a Graph Misread — Took the run, \\(4\\), as the gradient; the gradient is the rise over the run, \\(−12 ÷ 4 = −3\\).",
        "remediation": "The gradient is how steep the graph is (change in y ÷ change in x), not how high it is; uphill left to right is positive."
      }
    ]
  },
  {
    "itemId": "r11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Functions",
    "question": "Is this list of pairs a function, and why? (\\(3\\), \\(4\\)), (\\(6\\), \\(9\\)), (\\(3\\), \\(11\\)), (\\(8\\), \\(14\\))",
    "options": [
      {
        "text": "Yes, because every input is paired with an output",
        "correct": false,
        "feedback": "Chose Yes, because every input is paired with an output. Counted the pairs and found each input has an output, but missed that the input \\(3\\) is paired with both \\(4\\) and \\(11\\).",
        "misconceptionId": "G7-COUNT:r11-A"
      },
      {
        "text": "No, because the input \\(3\\) has two different outputs",
        "correct": true,
        "feedback": "Correct. The input \\(3\\) appears in (\\(3\\), \\(4\\)) and (\\(3\\), \\(11\\)) with two different outputs, so one input gives two outputs and it is not a function."
      },
      {
        "text": "No, because the outputs \\(4\\), \\(9\\), \\(11\\) and \\(14\\) do not rise steadily",
        "correct": false,
        "feedback": "Chose No, because the outputs \\(4\\), \\(9\\), \\(11\\) and \\(14\\) do not rise steadily. Subtracted neighbouring outputs (\\(9 − 4 = 5\\), \\(11 − 9 = 2\\), \\(14 − 11 = 3\\)) and wanted equal steps; a function needs one output per input, not equal steps.",
        "misconceptionId": "G7-GRADIENT:r11-C"
      },
      {
        "text": "Yes, because the outputs \\(4\\), \\(9\\), \\(11\\) and \\(14\\) are all different",
        "correct": false,
        "feedback": "Chose Yes, because the outputs \\(4\\), \\(9\\), \\(11\\) and \\(14\\) are all different. Checked the outputs for repeats instead of the inputs; all four outputs differ, but the input \\(3\\) is used twice.",
        "misconceptionId": "G7-WRONGOP:r11-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for deciding whether a table is a function.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-COUNT:r11-A",
        "description": "Chose Yes, because every input is paired with an output",
        "rootCause": "Counting Off-By-One — Counted the pairs and found each input has an output, but missed that the input \\(3\\) is paired with both \\(4\\) and \\(11\\).",
        "remediation": "Count with a small case first and decide whether the end points are included."
      },
      {
        "misconceptionId": "G7-GRADIENT:r11-C",
        "description": "Chose No, because the outputs \\(4\\), \\(9\\), \\(11\\) and \\(14\\) do not rise steadily",
        "rootCause": "Gradient of a Graph Misread — Subtracted neighbouring outputs (\\(9 − 4 = 5\\), \\(11 − 9 = 2\\), \\(14 − 11 = 3\\)) and wanted equal steps; a function needs one output per input, not equal steps.",
        "remediation": "The gradient is how steep the graph is (change in y ÷ change in x), not how high it is; uphill left to right is positive."
      },
      {
        "misconceptionId": "G7-WRONGOP:r11-D",
        "description": "Chose Yes, because the outputs \\(4\\), \\(9\\), \\(11\\) and \\(14\\) are all different",
        "rootCause": "Wrong Operation Substituted — Checked the outputs for repeats instead of the inputs; all four outputs differ, but the input \\(3\\) is used twice.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "r12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Interpreting graphs",
    "question": "Two pools' litres against minutes: lines meet at (\\(6\\), \\(120\\)). What does that tell you?",
    "options": [
      {
        "text": "After \\(6\\) minutes both pools hold \\(120\\) litres",
        "correct": true,
        "feedback": "Correct. The first number of a meeting point is the time and the second is the amount, so at \\(6\\) minutes both pools hold \\(120\\) litres."
      },
      {
        "text": "Both pools fill \\(120\\) litres every minute",
        "correct": false,
        "feedback": "Chose Both pools fill \\(120\\) litres every minute. Read the \\(120\\) of the meeting point as a rate; it is the amount of water at the crossing, not the litres gained in a minute.",
        "misconceptionId": "G7-WRONGQ:r12-B"
      },
      {
        "text": "After \\(6\\) minutes the pools hold \\(120\\) litres altogether",
        "correct": false,
        "feedback": "Chose After \\(6\\) minutes the pools hold \\(120\\) litres altogether. Added the two pools together, as if \\(120\\) were the total of both; the point is on both lines, so each pool holds \\(120\\) litres at \\(6\\) minutes.",
        "misconceptionId": "G7-GRAPHSTORY:r12-C"
      },
      {
        "text": "Both pools start with \\(120\\) litres",
        "correct": false,
        "feedback": "Chose Both pools start with \\(120\\) litres. Read the \\(120\\) of the meeting point as the starting amount; the starts are on the \\(y\\) axis at \\(x = 0\\), and \\(120\\) is what each pool holds after \\(6\\) minutes.",
        "misconceptionId": "G7-GRAPHSTORY:r12-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for saying what the meeting point of two lines tells you.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-WRONGQ:r12-B",
        "description": "Chose Both pools fill \\(120\\) litres every minute",
        "rootCause": "Wrong Value Reported — Read the \\(120\\) of the meeting point as a rate; it is the amount of water at the crossing, not the litres gained in a minute.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G7-GRAPHSTORY:r12-C",
        "description": "Chose After \\(6\\) minutes the pools hold \\(120\\) litres altogether",
        "rootCause": "Graph Story Misread (Flat, Rising and Falling Sections) — Added the two pools together, as if \\(120\\) were the total of both; the point is on both lines, so each pool holds \\(120\\) litres at \\(6\\) minutes.",
        "remediation": "Read the graph section by section: rising means increasing, flat means no change, falling means decreasing. Find the rate of the section you need, not the first one."
      },
      {
        "misconceptionId": "G7-GRAPHSTORY:r12-D",
        "description": "Chose Both pools start with \\(120\\) litres",
        "rootCause": "Graph Story Misread (Flat, Rising and Falling Sections) — Read the \\(120\\) of the meeting point as the starting amount; the starts are on the \\(y\\) axis at \\(x = 0\\), and \\(120\\) is what each pool holds after \\(6\\) minutes.",
        "remediation": "Read the graph section by section: rising means increasing, flat means no change, falling means decreasing. Find the rate of the section you need, not the first one."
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
  title: "Sequences, Functions and Graphs — Advanced Core",
  subtitle: "Grade 7 · Level 2 · Advanced Core",
  description: "Term-to-term rules, the nth term, function machines, tables of values and coordinates, straight-line graphs, gradient and intercept, and interpreting real-life graphs — warm-up, diagnostic, and spaced recheck for advanced core.",
  clusterNames: CLUSTER_NAMES,
  gateReviewHTML: "<p><strong>Warm-up done.</strong> This level goes one step further than Level 1: the same six topics, with larger numbers and questions that take two steps. It is untimed. Write your working on paper before you choose. In this chapter a sequence is a list of numbers, the letters n, x and y stand for numbers, and a point on a grid is written as a pair of numbers in brackets. Some questions show a picture of a coordinate grid. Multiplication between numbers is written × and division ÷.</p><p>You will meet all six topics, mixed together. Take your time.</p>",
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
