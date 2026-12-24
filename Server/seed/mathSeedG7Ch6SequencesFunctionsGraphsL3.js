// Sequences, Functions and Graphs — Grade 7, Level 3 (Synthesis).
// Warm-up, diagnostic and spaced recheck items, converted from
// ch06-sequences-functions-graphs-level-3.json (v4 text bank) by seed/tools/convertG7Json.js.
// Run with: node seed/mathSeedG7Ch6SequencesFunctionsGraphsL3.js
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const MathChapter = require('../model/MathChapter');
const MathQuestion = require('../model/MathQuestion');

const GRADE = "grade-7";
const GRADE_LABEL = "Grade 7";
const CHAPTER_SLUG = "ch-6-sequences-functions-graphs";
const CHAPTER_NAME = "Sequences, Functions and Graphs";
const LEVEL = 3;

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
    "question": "Find the missing term in \\(28.5\\), \\(27.8\\), ☐, \\(26.4\\).",
    "options": [
      {
        "text": "\\(25.7\\)",
        "correct": false,
        "feedback": "Chose \\(25.7\\). Subtracted the step from the last term \\((26.4 − 0.7 = 25.7)\\), finding the term after the list; the missing term lies before \\(26.4\\), and \\(27.8 − 0.7 = 27.1\\).",
        "misconceptionId": "G7-POSITION:w1-A"
      },
      {
        "text": "\\(28.5\\)",
        "correct": false,
        "feedback": "Chose \\(28.5\\). Added the step to \\(27.8\\) \\((27.8 + 0.7 = 28.5)\\) instead of subtracting it; the terms fall, so the missing term is \\(27.8 − 0.7 = 27.1\\).",
        "misconceptionId": "G7-OPSWAP:w1-B"
      },
      {
        "text": "\\(27.1\\)",
        "correct": true,
        "feedback": "Correct. Each term is \\(0.7\\) less than the one before \\((28.5 − 27.8 = 0.7)\\), so the missing term is \\(27.8 − 0.7 = 27.1\\), and \\(27.1 − 0.7 = 26.4\\) fits."
      },
      {
        "text": "\\(26.5\\)",
        "correct": false,
        "feedback": "Chose \\(26.5\\). Found the gap as \\(1.3\\) by taking the smaller digit from the larger in each place, then subtracted it \\((27.8 − 1.3 = 26.5)\\); the gap is \\(28.5 − 27.8 = 0.7\\).",
        "misconceptionId": "G7-COMPARE:w1-D"
      }
    ],
    "retryHint": "Find the gap between the two neighbours you can see, then subtract it once from the term before the blank.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-POSITION:w1-A",
        "description": "Chose \\(25.7\\)",
        "rootCause": "Position and Value Mixed Up (Nth Rule) — Subtracted the step from the last term \\((26.4 − 0.7 = 25.7)\\), finding the term after the list; the missing term lies before \\(26.4\\), and \\(27.8 − 0.7 = 27.1\\).",
        "remediation": "The position n says where a term is; the term is its value. To find which term has a value, solve the nth-term rule for n, and check by substituting."
      },
      {
        "misconceptionId": "G7-OPSWAP:w1-B",
        "description": "Chose \\(28.5\\)",
        "rootCause": "Wrong Operation Substituted — Added the step to \\(27.8\\) \\((27.8 + 0.7 = 28.5)\\) instead of subtracting it; the terms fall, so the missing term is \\(27.8 − 0.7 = 27.1\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G7-COMPARE:w1-D",
        "description": "Chose \\(26.5\\)",
        "rootCause": "Values Not Actually Compared — Found the gap as \\(1.3\\) by taking the smaller digit from the larger in each place, then subtracted it \\((27.8 − 1.3 = 26.5)\\); the gap is \\(28.5 − 27.8 = 0.7\\).",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
      }
    ]
  },
  {
    "itemId": "w2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Tables of values and coordinates",
    "question": "On \\(y = 5x + 2\\), which pair has \\(x = −3\\)?",
    "options": [
      {
        "text": "(\\(−3\\), \\(−17\\))",
        "correct": false,
        "feedback": "Chose (\\(−3\\), \\(−17\\)). Took \\(2\\) away from \\(−15\\) instead of adding it \\((−15 − 2 = −17)\\); the rule adds \\(2\\), so \\(−15 + 2 = −13\\).",
        "misconceptionId": "G7-OPSWAP:w2-A"
      },
      {
        "text": "(\\(−3\\), \\(17\\))",
        "correct": false,
        "feedback": "Chose (\\(−3\\), \\(17\\)). Treated \\(5 × (−3)\\) as \\(15\\), losing the minus sign, and added \\(2\\) \\((15 + 2 = 17)\\); \\(5 × (−3) = −15\\), so \\(−15 + 2 = −13\\).",
        "misconceptionId": "G7-SIGN:w2-B"
      },
      {
        "text": "(\\(−13\\), \\(−3\\))",
        "correct": false,
        "feedback": "Chose (\\(−13\\), \\(−3\\)). Worked out the right numbers but wrote the \\(y\\) value first; a pair is (\\(x\\), \\(y\\)), so with \\(x = −3\\) it is (\\(−3\\), \\(−13\\)).",
        "misconceptionId": "G7-COORDORDER:w2-C"
      },
      {
        "text": "(\\(−3\\), \\(−13\\))",
        "correct": true,
        "feedback": "Correct. \\(5 × (−3) + 2 = −15 + 2 = −13\\), so the pair is (\\(−3\\), \\(−13\\))."
      }
    ],
    "retryHint": "Substitute \\(x\\) into the rule, keep the minus sign through the multiplication, then write \\(x\\) first.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-OPSWAP:w2-A",
        "description": "Chose (\\(−3\\), \\(−17\\))",
        "rootCause": "Wrong Operation Substituted — Took \\(2\\) away from \\(−15\\) instead of adding it \\((−15 − 2 = −17)\\); the rule adds \\(2\\), so \\(−15 + 2 = −13\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G7-SIGN:w2-B",
        "description": "Chose (\\(−3\\), \\(17\\))",
        "rootCause": "Sign Error (Negative Numbers) — Treated \\(5 × (−3)\\) as \\(15\\), losing the minus sign, and added \\(2\\) \\((15 + 2 = 17)\\); \\(5 × (−3) = −15\\), so \\(−15 + 2 = −13\\).",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G7-COORDORDER:w2-C",
        "description": "Chose (\\(−13\\), \\(−3\\))",
        "rootCause": "Coordinates Written in the Wrong Order (x and y) — Worked out the right numbers but wrote the \\(y\\) value first; a pair is (\\(x\\), \\(y\\)), so with \\(x = −3\\) it is (\\(−3\\), \\(−13\\)).",
        "remediation": "A pair is (x, y): across first, then up. Positive x is right of the vertical axis, positive y is above the horizontal axis; quadrants are numbered anticlockwise from the top right."
      }
    ]
  },
  {
    "itemId": "w3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "The nth term",
    "question": "The table lists position and term. Find the nth term. Table: (\\(1\\), \\(11\\)), (\\(2\\), \\(8\\)), (\\(3\\), \\(5\\))",
    "options": [
      {
        "text": "\\(14 − 3n\\)",
        "correct": true,
        "feedback": "Correct. The terms fall by \\(3\\), so start with \\(−3n\\). At \\(n = 1\\); \\(−3 + 14 = 11\\), so the constant \\(14\\) is \\(11 + 3\\)."
      },
      {
        "text": "\\(3n + 8\\)",
        "correct": false,
        "feedback": "Chose \\(3n + 8\\). Used a positive coefficient for a falling sequence, with the constant \\(11 − 3 = 8\\). At \\(n = 2\\), \\(3 × 2 + 8 = 14\\), but the second term is \\(8\\).",
        "misconceptionId": "G7-NTHRULE:w3-B"
      },
      {
        "text": "\\(11 − 3n\\)",
        "correct": false,
        "feedback": "Chose \\(11 − 3n\\). Took the first term \\(11\\) as the constant, but \\(−3 × 1 + 11 = 8\\), not the first term \\(11\\). The constant must be \\(14\\).",
        "misconceptionId": "G7-NTHRULE:w3-C"
      },
      {
        "text": "\\(−3n\\)",
        "correct": false,
        "feedback": "Chose \\(−3n\\). Used the difference \\(−3\\) as the whole rule, with no constant. At \\(n = 1\\), \\(−3n\\) gives \\(−3\\), but the first term is \\(11\\).",
        "misconceptionId": "G7-NTHRULE:w3-D"
      }
    ],
    "retryHint": "Find how much the term changes each time, then check the rule against the first pair.",
    "backward": "No Stage 7 source covers the nth term of a decreasing linear sequence; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-NTHRULE:w3-B",
        "description": "Chose \\(3n + 8\\)",
        "rootCause": "Nth Rule Built Wrongly (Starting Value Missed) — Used a positive coefficient for a falling sequence, with the constant \\(11 − 3 = 8\\).",
        "remediation": "At \\(n = 2\\), \\(3 × 2 + 8 = 14\\), but the second term is \\(8\\)."
      },
      {
        "misconceptionId": "G7-NTHRULE:w3-C",
        "description": "Chose \\(11 − 3n\\)",
        "rootCause": "Nth Rule Built Wrongly (Starting Value Missed) — Took the first term \\(11\\) as the constant, but \\(−3 × 1 + 11 = 8\\), not the first term \\(11\\).",
        "remediation": "The constant must be \\(14\\)."
      },
      {
        "misconceptionId": "G7-NTHRULE:w3-D",
        "description": "Chose \\(−3n\\)",
        "rootCause": "Nth Rule Built Wrongly (Starting Value Missed) — Used the difference \\(−3\\) as the whole rule, with no constant.",
        "remediation": "At \\(n = 1\\), \\(−3n\\) gives \\(−3\\), but the first term is \\(11\\)."
      }
    ]
  },
  {
    "itemId": "w4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Straight-line graphs",
    "question": "Which line is parallel to \\(y = 4 − 3x\\)?",
    "options": [
      {
        "text": "\\(y = 4x − 3\\)",
        "correct": false,
        "feedback": "Chose \\(y = 4x − 3\\). Read the numbers in the order printed, taking \\(4\\) as the gradient and \\(−3\\) as the intercept; \\(y = 4 − 3x\\) has gradient \\(−3\\), not \\(4\\).",
        "misconceptionId": "G7-GRADIENT:w4-A"
      },
      {
        "text": "\\(y = −3x + 7\\)",
        "correct": true,
        "feedback": "Correct. Rewrite \\(y = 4 − 3x\\) as \\(y = −3x + 4\\), gradient \\(−3\\); \\(y = −3x + 7\\) has the same gradient and a different intercept."
      },
      {
        "text": "\\(y = 3x + 7\\)",
        "correct": false,
        "feedback": "Chose \\(y = 3x + 7\\). Dropped the minus sign on the gradient, writing \\(3x\\); \\(y = 4 − 3x\\) falls, but \\(y = 3x + 7\\) rises.",
        "misconceptionId": "G7-GRADIENT:w4-C"
      },
      {
        "text": "\\(y = −5x + 4\\)",
        "correct": false,
        "feedback": "Chose \\(y = −5x + 4\\). Kept the intercept \\(4\\) and changed the gradient to \\(−5\\), taking parallel to mean the same intercept; the gradient of \\(y = 4 − 3x\\) is \\(−3\\).",
        "misconceptionId": "G7-GRADIENT:w4-D"
      }
    ],
    "retryHint": "Rewrite the given equation with the \\(x\\) term first, then compare the gradients.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-GRADIENT:w4-A",
        "description": "Chose \\(y = 4x − 3\\)",
        "rootCause": "Gradient of a Graph Misread — Read the numbers in the order printed, taking \\(4\\) as the gradient and \\(−3\\) as the intercept; \\(y = 4 − 3x\\) has gradient \\(−3\\), not \\(4\\).",
        "remediation": "The gradient is how steep the graph is (change in y ÷ change in x), not how high it is; uphill left to right is positive."
      },
      {
        "misconceptionId": "G7-GRADIENT:w4-C",
        "description": "Chose \\(y = 3x + 7\\)",
        "rootCause": "Gradient of a Graph Misread — Dropped the minus sign on the gradient, writing \\(3x\\); \\(y = 4 − 3x\\) falls, but \\(y = 3x + 7\\) rises.",
        "remediation": "The gradient is how steep the graph is (change in y ÷ change in x), not how high it is; uphill left to right is positive."
      },
      {
        "misconceptionId": "G7-GRADIENT:w4-D",
        "description": "Chose \\(y = −5x + 4\\)",
        "rootCause": "Gradient of a Graph Misread — Kept the intercept \\(4\\) and changed the gradient to \\(−5\\), taking parallel to mean the same intercept; the gradient of \\(y = 4 − 3x\\) is \\(−3\\).",
        "remediation": "The gradient is how steep the graph is (change in y ÷ change in x), not how high it is; uphill left to right is positive."
      }
    ]
  },
  {
    "itemId": "w5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Functions",
    "question": "\\(y = 3x + 6\\) gives \\(y = 129\\). Which input was used?",
    "options": [
      {
        "text": "input \\(49\\)",
        "correct": false,
        "feedback": "Chose input \\(49\\). Divided \\(129\\) by \\(3\\) first and then added \\(6\\): \\(129 ÷ 3 = 43\\), \\(43 + 6 = 49\\). Undo in reverse: \\(129 − 6 = 123\\), then \\(123 ÷ 3 = 41\\).",
        "misconceptionId": "G7-REARRANGE:w5-A"
      },
      {
        "text": "input \\(123\\)",
        "correct": false,
        "feedback": "Chose input \\(123\\). Subtracted \\(6\\) from \\(129\\) and stopped; the multiplication by \\(3\\) is still to be undone: \\(123 ÷ 3 = 41\\).",
        "misconceptionId": "G7-REARRANGE:w5-B"
      },
      {
        "text": "input \\(41\\)",
        "correct": true,
        "feedback": "Correct. \\(129 − 6 = 123\\), then \\(123 ÷ 3 = 41\\); check \\(3 × 41 + 6 = 129\\)."
      },
      {
        "text": "input \\(45\\)",
        "correct": false,
        "feedback": "Chose input \\(45\\). Added \\(6\\) to \\(129\\) instead of subtracting it: \\(129 + 6 = 135\\), then \\(135 ÷ 3 = 45\\). Undoing add \\(6\\) means subtract \\(6\\).",
        "misconceptionId": "G7-OPSWAP:w5-D"
      }
    ],
    "retryHint": "Write the equation with the output filled in, then undo it one operation at a time.",
    "backward": "No Stage 7 source covers finding an input from \\(y = 3x + 6\\); new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-REARRANGE:w5-A",
        "description": "Chose input \\(49\\)",
        "rootCause": "Inverse Operations Applied in Wrong Order — Divided \\(129\\) by \\(3\\) first and then added \\(6\\): \\(129 ÷ 3 = 43\\), \\(43 + 6 = 49\\).",
        "remediation": "Undo in reverse: \\(129 − 6 = 123\\), then \\(123 ÷ 3 = 41\\)."
      },
      {
        "misconceptionId": "G7-REARRANGE:w5-B",
        "description": "Chose input \\(123\\)",
        "rootCause": "Inverse Operations Applied in Wrong Order — Subtracted \\(6\\) from \\(129\\) and stopped; the multiplication by \\(3\\) is still to be undone: \\(123 ÷ 3 = 41\\).",
        "remediation": "To change the subject, undo the operations in reverse order, doing the same to both sides each time."
      },
      {
        "misconceptionId": "G7-OPSWAP:w5-D",
        "description": "Chose input \\(45\\)",
        "rootCause": "Wrong Operation Substituted — Added \\(6\\) to \\(129\\) instead of subtracting it: \\(129 + 6 = 135\\), then \\(135 ÷ 3 = 45\\).",
        "remediation": "Undoing add \\(6\\) means subtract \\(6\\)."
      }
    ]
  },
  {
    "itemId": "w6",
    "order": 6,
    "cluster": "C2",
    "clusterName": "The nth term",
    "question": "Where do \\(2n + 3\\) and \\(n + 8\\) give the same value?",
    "options": [
      {
        "text": "\\(n = 8\\), where both give \\(19\\)",
        "correct": false,
        "feedback": "Chose \\(n = 8\\), where both give \\(19\\). Took the \\(8\\) in \\(n + 8\\) as the value of \\(n\\) without testing it; at \\(n = 8\\) the first gives \\(2 × 8 + 3 = 19\\) but the second gives \\(8 + 8 = 16\\).",
        "misconceptionId": "G7-INCOMPLETE:w6-A"
      },
      {
        "text": "\\(n = 13\\), where both give \\(5\\)",
        "correct": false,
        "feedback": "Chose \\(n = 13\\), where both give \\(5\\). Swapped the two numbers of the matching pair, writing \\(13\\) for \\(n\\) and \\(5\\) for the value; the input is \\(5\\) and the value is \\(13\\).",
        "misconceptionId": "G7-SWAP:w6-B"
      },
      {
        "text": "\\(n = 11\\), where both give \\(25\\)",
        "correct": false,
        "feedback": "Chose \\(n = 11\\), where both give \\(25\\). Moved the \\(3\\) across as an add, \\(8 + 3 = 11\\), instead of taking it away; at \\(n = 11\\) the first gives \\(2 × 11 + 3 = 25\\) and the second gives \\(11 + 8 = 19\\), which differ.",
        "misconceptionId": "G7-OPSWAP:w6-C"
      },
      {
        "text": "\\(n = 5\\), where both give \\(13\\)",
        "correct": true,
        "feedback": "Correct. Work out both at \\(n = 5\\): \\(2 × 5 + 3 = 13\\) and \\(5 + 8 = 13\\)."
      }
    ],
    "retryHint": "Work out both expressions for \\(n = 1\\), \\(2\\), \\(3\\) and so on until the two values match.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-INCOMPLETE:w6-A",
        "description": "Chose \\(n = 8\\), where both give \\(19\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Took the \\(8\\) in \\(n + 8\\) as the value of \\(n\\) without testing it; at \\(n = 8\\) the first gives \\(2 × 8 + 3 = 19\\) but the second gives \\(8 + 8 = 16\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G7-SWAP:w6-B",
        "description": "Chose \\(n = 13\\), where both give \\(5\\)",
        "rootCause": "Values Swapped (Order Confused) — Swapped the two numbers of the matching pair, writing \\(13\\) for \\(n\\) and \\(5\\) for the value; the input is \\(5\\) and the value is \\(13\\).",
        "remediation": "Label each value before using it, and check it goes in the right place in the formula or answer."
      },
      {
        "misconceptionId": "G7-OPSWAP:w6-C",
        "description": "Chose \\(n = 11\\), where both give \\(25\\)",
        "rootCause": "Wrong Operation Substituted — Moved the \\(3\\) across as an add, \\(8 + 3 = 11\\), instead of taking it away; at \\(n = 11\\) the first gives \\(2 × 11 + 3 = 25\\) and the second gives \\(11 + 8 = 19\\), which differ.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "w7",
    "order": 7,
    "cluster": "C3",
    "clusterName": "Functions",
    "question": "The machine is \\(y = 2x + 9\\). Which machine undoes it?",
    "options": [
      {
        "text": "subtract \\(9\\), then divide by \\(2\\)",
        "correct": true,
        "feedback": "Correct. Undo in reverse with opposites: subtract \\(9\\), then divide by \\(2\\); check from \\(15\\): \\(15 − 9 = 6\\), \\(6 ÷ 2 = 3\\)."
      },
      {
        "text": "subtract \\(2\\), then divide by \\(9\\)",
        "correct": false,
        "feedback": "Chose subtract \\(2\\), then divide by \\(9\\). Swapped the \\(2\\) and the \\(9\\); from \\(15\\) this gives \\(15 − 2 = 13\\), and \\(13 ÷ 9\\) is not \\(3\\).",
        "misconceptionId": "G7-SWAP:w7-B"
      },
      {
        "text": "add \\(9\\), then divide by \\(2\\)",
        "correct": false,
        "feedback": "Chose add \\(9\\), then divide by \\(2\\). Added \\(9\\) where the machine added \\(9\\); from \\(15\\) this gives \\(15 + 9 = 24\\), \\(24 ÷ 2 = 12\\), not \\(3\\).",
        "misconceptionId": "G7-MACHINE:w7-C"
      },
      {
        "text": "divide by \\(2\\), then subtract \\(9\\)",
        "correct": false,
        "feedback": "Chose divide by \\(2\\), then subtract \\(9\\). Reversed each operation but kept the machine's order; from \\(15\\) this gives \\(15 ÷ 2 − 9 = −1.5\\), not \\(3\\).",
        "misconceptionId": "G7-MACHINE:w7-D"
      }
    ],
    "retryHint": "Test each machine on input \\(3\\): the right one takes the output \\(15\\) back to \\(3\\).",
    "backward": "No Stage 7 source covers writing the inverse of a machine given as an equation; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-SWAP:w7-B",
        "description": "Chose subtract \\(2\\), then divide by \\(9\\)",
        "rootCause": "Values Swapped (Order Confused) — Swapped the \\(2\\) and the \\(9\\); from \\(15\\) this gives \\(15 − 2 = 13\\), and \\(13 ÷ 9\\) is not \\(3\\).",
        "remediation": "Label each value before using it, and check it goes in the right place in the formula or answer."
      },
      {
        "misconceptionId": "G7-MACHINE:w7-C",
        "description": "Chose add \\(9\\), then divide by \\(2\\)",
        "rootCause": "Function Machine Undone in the Wrong Order (Inverse Operation) — Added \\(9\\) where the machine added \\(9\\); from \\(15\\) this gives \\(15 + 9 = 24\\), \\(24 ÷ 2 = 12\\), not \\(3\\).",
        "remediation": "Undo a machine from its output: reverse the order of the steps and use each inverse (subtract instead of add, divide instead of multiply)."
      },
      {
        "misconceptionId": "G7-MACHINE:w7-D",
        "description": "Chose divide by \\(2\\), then subtract \\(9\\)",
        "rootCause": "Function Machine Undone in the Wrong Order (Inverse Operation) — Reversed each operation but kept the machine's order; from \\(15\\) this gives \\(15 ÷ 2 − 9 = −1.5\\), not \\(3\\).",
        "remediation": "Undo a machine from its output: reverse the order of the steps and use each inverse (subtract instead of add, divide instead of multiply)."
      }
    ]
  },
  {
    "itemId": "w8",
    "order": 8,
    "cluster": "C6",
    "clusterName": "Interpreting graphs",
    "question": "Litres in a tank by the minute. Which story fits the table? Table: (\\(0\\), \\(0\\)), (\\(2\\), \\(80\\)), (\\(4\\), \\(80\\)), (\\(6\\), \\(20\\))",
    "options": [
      {
        "text": "It fills, stays the same, then fills more slowly",
        "correct": false,
        "feedback": "Chose It fills, stays the same, then fills more slowly. Read the fall from \\(80\\) to \\(20\\) as a slower rise; the litres go down, so water is leaving.",
        "misconceptionId": "G7-GRADIENT:w8-A"
      },
      {
        "text": "It fills, stays the same, then some is let out",
        "correct": true,
        "feedback": "Correct. The litres rise from \\(0\\) to \\(80\\), stay at \\(80\\), then fall from \\(80\\) to \\(20\\), so some water is let out but not all of it."
      },
      {
        "text": "It fills, some is let out, then it stays the same",
        "correct": false,
        "feedback": "Chose It fills, some is let out, then it stays the same. Put the flat and falling sections in the wrong order; the litres stay at \\(80\\) from \\(2\\) to \\(4\\) minutes and fall afterwards.",
        "misconceptionId": "G7-GRAPHSTORY:w8-C"
      },
      {
        "text": "It fills, stays the same, then is emptied",
        "correct": false,
        "feedback": "Chose It fills, stays the same, then is emptied. Read the last row as empty; the tank still holds \\(20\\) litres at \\(6\\) minutes, not \\(0\\).",
        "misconceptionId": "G7-GRAPHSTORY:w8-D"
      }
    ],
    "retryHint": "Compare each litres value with the one before it: larger, equal or smaller.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-GRADIENT:w8-A",
        "description": "Chose It fills, stays the same, then fills more slowly",
        "rootCause": "Gradient of a Graph Misread — Read the fall from \\(80\\) to \\(20\\) as a slower rise; the litres go down, so water is leaving.",
        "remediation": "The gradient is how steep the graph is (change in y ÷ change in x), not how high it is; uphill left to right is positive."
      },
      {
        "misconceptionId": "G7-GRAPHSTORY:w8-C",
        "description": "Chose It fills, some is let out, then it stays the same",
        "rootCause": "Graph Story Misread (Flat, Rising and Falling Sections) — Put the flat and falling sections in the wrong order; the litres stay at \\(80\\) from \\(2\\) to \\(4\\) minutes and fall afterwards.",
        "remediation": "Read the graph section by section: rising means increasing, flat means no change, falling means decreasing. Find the rate of the section you need, not the first one."
      },
      {
        "misconceptionId": "G7-GRAPHSTORY:w8-D",
        "description": "Chose It fills, stays the same, then is emptied",
        "rootCause": "Graph Story Misread (Flat, Rising and Falling Sections) — Read the last row as empty; the tank still holds \\(20\\) litres at \\(6\\) minutes, not \\(0\\).",
        "remediation": "Read the graph section by section: rising means increasing, flat means no change, falling means decreasing. Find the rate of the section you need, not the first one."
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
    "question": "The sequence \\(2\\), \\(6\\), \\(18\\) keeps its rule. Which term is \\(162\\)?",
    "options": [
      {
        "text": "the 41st term",
        "correct": false,
        "feedback": "Chose the 41st term. Read the rule as add \\(4\\) from the first gap \\((6 − 2 = 4)\\) and counted \\((162 − 2) ÷ 4 + 1 = 41\\); but the gaps \\(4\\) and \\(12\\) differ, so the rule is not add \\(4\\).",
        "misconceptionId": "G7-SEQSTEP:d1-A"
      },
      {
        "text": "the 5th term",
        "correct": true,
        "feedback": "Correct. The gaps \\(4\\) and \\(12\\) differ, but \\(6 ÷ 2 = 3\\) and \\(18 ÷ 6 = 3\\), so the rule is multiply by \\(3\\): \\(18 × 3 = 54\\) and \\(54 × 3 = 162\\), so \\(162\\) is the 5th term."
      },
      {
        "text": "the 4th term",
        "correct": false,
        "feedback": "Chose the 4th term. Stopped when the sequence reached \\(54\\) \\((18 × 3 = 54)\\), the 4th term, without going on to \\(162\\); \\(54 × 3 = 162\\) is the next term.",
        "misconceptionId": "G7-INCOMPLETE:d1-C"
      },
      {
        "text": "the 9th term",
        "correct": false,
        "feedback": "Chose the 9th term. Divided \\(162\\) by the 3rd term, \\(18\\), and read the answer, \\(162 ÷ 18 = 9\\), as the position; the quotient is a multiplier, not a position, and listing \\(2\\), \\(6\\), \\(18\\), \\(54\\), \\(162\\) puts \\(162\\) 5th.",
        "misconceptionId": "G7-POSITION:d1-D"
      }
    ],
    "backward": "No Stage 7 source covers choosing a multiplying rule and counting on to a position; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-SEQSTEP:d1-A",
        "description": "Chose the 41st term",
        "rootCause": "Sequence Step Found From the Wrong Gap (Sequence Rule) — Read the rule as add \\(4\\) from the first gap \\((6 − 2 = 4)\\) and counted \\((162 − 2) ÷ 4 + 1 = 41\\); but the gaps \\(4\\) and \\(12\\) differ, so the rule is not add \\(4\\).",
        "remediation": "The step is the gap between neighbouring terms. If the gaps are not equal, test dividing: a multiplying rule has the same ratio each time."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:d1-C",
        "description": "Chose the 4th term",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Stopped when the sequence reached \\(54\\) \\((18 × 3 = 54)\\), the 4th term, without going on to \\(162\\); \\(54 × 3 = 162\\) is the next term.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G7-POSITION:d1-D",
        "description": "Chose the 9th term",
        "rootCause": "Position and Value Mixed Up (Nth Rule) — Divided \\(162\\) by the 3rd term, \\(18\\), and read the answer, \\(162 ÷ 18 = 9\\), as the position; the quotient is a multiplier, not a position, and listing \\(2\\), \\(6\\), \\(18\\), \\(54\\), \\(162\\) puts \\(162\\) 5th.",
        "remediation": "The position n says where a term is; the term is its value. To find which term has a value, solve the nth-term rule for n, and check by substituting."
      }
    ]
  },
  {
    "itemId": "d2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Tables of values and coordinates",
    "question": "On the rule shown by this table, \\(y = 265\\) for which \\(x\\)? Table: (\\(0\\), \\(−5\\)), (\\(1\\), \\(0\\)), (\\(2\\), \\(5\\))",
    "options": [
      {
        "text": "\\(x = 54\\)",
        "correct": true,
        "feedback": "Correct. The table rises \\(5\\) for each \\(1\\) of \\(x\\) and has \\(y = −5\\) at \\(x = 0\\), so the rule is \\(y = 5x − 5\\); \\(5x − 5 = 265\\) gives \\(5x = 270\\), so \\(x = 54\\)."
      },
      {
        "text": "\\(x = 53\\)",
        "correct": false,
        "feedback": "Chose \\(x = 53\\). Left the constant out and used \\(y = 5x\\), so \\(265 ÷ 5 = 53\\); the table has \\(y = −5\\) at \\(x = 0\\), so \\(5x − 5 = 265\\) gives \\(5x = 270\\).",
        "misconceptionId": "G7-OTHER:d2-B"
      },
      {
        "text": "\\(x = 52\\)",
        "correct": false,
        "feedback": "Chose \\(x = 52\\). Read the rule as \\(y = 5x + 5\\) and solved \\(5x + 5 = 265\\), so \\(5x = 260\\) and \\(x = 52\\); the table has \\(y = −5\\) at \\(x = 0\\), so the constant is \\(−5\\) and \\(5x − 5 = 265\\) gives \\(5x = 270\\).",
        "misconceptionId": "G7-OTHER:d2-C"
      },
      {
        "text": "\\(x = 260\\)",
        "correct": false,
        "feedback": "Chose \\(x = 260\\). Took \\(5\\) away from the \\(y\\) value, \\(265 − 5 = 260\\), and stopped without dividing by \\(5\\); the rule \\(5x − 5 = 265\\) needs \\(5x = 270\\) and then \\(x = 54\\).",
        "misconceptionId": "G7-SOLVEEND:d2-D"
      }
    ],
    "backward": "No Stage 7 source covers finding an input from a rule shown by a table; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-OTHER:d2-B",
        "description": "Chose \\(x = 53\\)",
        "rootCause": "Not Yet Grouped (Grade 7) — Left the constant out and used \\(y = 5x\\), so \\(265 ÷ 5 = 53\\); the table has \\(y = −5\\) at \\(x = 0\\), so \\(5x − 5 = 265\\) gives \\(5x = 270\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G7-OTHER:d2-C",
        "description": "Chose \\(x = 52\\)",
        "rootCause": "Not Yet Grouped (Grade 7) — Read the rule as \\(y = 5x + 5\\) and solved \\(5x + 5 = 265\\), so \\(5x = 260\\) and \\(x = 52\\); the table has \\(y = −5\\) at \\(x = 0\\), so the constant is \\(−5\\) and \\(5x − 5 = 265\\) gives \\(5x = 270\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G7-SOLVEEND:d2-D",
        "description": "Chose \\(x = 260\\)",
        "rootCause": "Equation Solving Stopped Early (Last Step Skipped) — Took \\(5\\) away from the \\(y\\) value, \\(265 − 5 = 260\\), and stopped without dividing by \\(5\\); the rule \\(5x − 5 = 265\\) needs \\(5x = 270\\) and then \\(x = 54\\).",
        "remediation": "Keep going until the letter stands alone: 4p = 36 still needs dividing by 4. Then substitute back to check."
      }
    ]
  },
  {
    "itemId": "d3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "The nth term",
    "question": "Which term of \\(5\\), \\(9\\), \\(13\\), \\(17\\) is \\(97\\)?",
    "options": [
      {
        "text": "the 23rd term",
        "correct": false,
        "feedback": "Chose the 23rd term. Counted the steps of \\(4\\) from the first term, \\((97 − 5) ÷ 4 = 23\\), and gave \\(23\\) as the position. The \\(5\\) is itself the 1st term, so the 24th term is \\(97\\).",
        "misconceptionId": "G7-POSITION:d3-A"
      },
      {
        "text": "the 93rd term",
        "correct": false,
        "feedback": "Chose the 93rd term. Wrote the rule as \\(n + 4\\), adding the difference to \\(n\\), and solved \\(n + 4 = 97\\) to get \\(93\\). But \\(n + 4\\) gives \\(5\\) at \\(n = 1\\) and \\(6\\) at \\(n = 2\\), not \\(9\\); the rule is \\(4n + 1\\).",
        "misconceptionId": "G7-NTHRULE:d3-B"
      },
      {
        "text": "the 96th term",
        "correct": false,
        "feedback": "Chose the 96th term. Reached \\(4n = 96\\) and gave \\(96\\) as the position, skipping the divide by \\(4\\). Dividing gives \\(96 ÷ 4 = 24\\).",
        "misconceptionId": "G7-POSITION:d3-C"
      },
      {
        "text": "the 24th term",
        "correct": true,
        "feedback": "Correct. The rule is \\(4n + 1\\), since \\(5 − 4 = 1\\). Then \\(4n + 1 = 97\\) gives \\(4n = 96\\), so \\(n = 96 ÷ 4 = 24\\)."
      }
    ],
    "backward": "No Stage 7 source covers finding which term has a given value from the sequence; new at Stage 8.",
    "forward": "Level 4 D19 compares two sequences through their nth terms.",
    "misconceptions": [
      {
        "misconceptionId": "G7-POSITION:d3-A",
        "description": "Chose the 23rd term",
        "rootCause": "Position and Value Mixed Up (Nth Rule) — Counted the steps of \\(4\\) from the first term, \\((97 − 5) ÷ 4 = 23\\), and gave \\(23\\) as the position.",
        "remediation": "The \\(5\\) is itself the 1st term, so the 24th term is \\(97\\)."
      },
      {
        "misconceptionId": "G7-NTHRULE:d3-B",
        "description": "Chose the 93rd term",
        "rootCause": "Nth Rule Built Wrongly (Starting Value Missed) — Wrote the rule as \\(n + 4\\), adding the difference to \\(n\\), and solved \\(n + 4 = 97\\) to get \\(93\\).",
        "remediation": "But \\(n + 4\\) gives \\(5\\) at \\(n = 1\\) and \\(6\\) at \\(n = 2\\), not \\(9\\); the rule is \\(4n + 1\\)."
      },
      {
        "misconceptionId": "G7-POSITION:d3-C",
        "description": "Chose the 96th term",
        "rootCause": "Position and Value Mixed Up (Nth Rule) — Reached \\(4n = 96\\) and gave \\(96\\) as the position, skipping the divide by \\(4\\).",
        "remediation": "Dividing gives \\(96 ÷ 4 = 24\\)."
      }
    ]
  },
  {
    "itemId": "d4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Straight-line graphs",
    "question": "A line passes through (\\(1\\), \\(5\\)) and (\\(3\\), \\(9\\)). Which line is parallel to it, through (\\(2\\), \\(1\\))?",
    "options": [
      {
        "text": "\\(y = 2x + 1\\)",
        "correct": false,
        "feedback": "Chose \\(y = 2x + 1\\). Took the \\(y\\) coordinate of (\\(2\\), \\(1\\)) as the intercept; \\(1\\) is the height at \\(x = 2\\), and \\(2 × 2 = 4\\) means the intercept is \\(1 − 4 = −3\\).",
        "misconceptionId": "G7-INTERCEPT:d4-A"
      },
      {
        "text": "\\(y = 4x − 7\\)",
        "correct": false,
        "feedback": "Chose \\(y = 4x − 7\\). Used the rise alone, \\(9 − 5 = 4\\), as the gradient without dividing by the run \\(2\\), then found the intercept \\(1 − 4 × 2 = −7\\); the gradient is \\(4 ÷ 2 = 2\\).",
        "misconceptionId": "G7-GRADIENT:d4-B"
      },
      {
        "text": "\\(y = 2x − 3\\)",
        "correct": true,
        "feedback": "Correct. The gradient is \\(4 ÷ 2 = 2\\) (rise \\(9 − 5 = 4\\), run \\(3 − 1 = 2\\)) and a parallel line has the same gradient; at \\(x = 2\\), \\(2 × 2 = 4\\) and \\(1 − 4 = −3\\), so the equation is \\(y = 2x − 3\\)."
      },
      {
        "text": "\\(y = −2x + 5\\)",
        "correct": false,
        "feedback": "Chose \\(y = −2x + 5\\). Gave the gradient a minus sign, \\(−2\\), and then found the intercept \\(1 + 2 × 2 = 5\\); the line rises from (\\(1\\), \\(5\\)) to (\\(3\\), \\(9\\)), so the gradient is \\(2\\).",
        "misconceptionId": "G7-GRADIENT:d4-D"
      }
    ],
    "backward": "No Stage 7 source covers writing the equation of a parallel line through a point; new at Stage 8.",
    "forward": "Level 4 D4 writes the equation of a line from a picture.",
    "misconceptions": [
      {
        "misconceptionId": "G7-INTERCEPT:d4-A",
        "description": "Chose \\(y = 2x + 1\\)",
        "rootCause": "Axis Crossing Taken for the Point Asked For — Took the \\(y\\) coordinate of (\\(2\\), \\(1\\)) as the intercept; \\(1\\) is the height at \\(x = 2\\), and \\(2 × 2 = 4\\) means the intercept is \\(1 − 4 = −3\\).",
        "remediation": "An axis crossing is where the other coordinate is 0; check whether the question wants that point or a different one on the curve."
      },
      {
        "misconceptionId": "G7-GRADIENT:d4-B",
        "description": "Chose \\(y = 4x − 7\\)",
        "rootCause": "Gradient of a Graph Misread — Used the rise alone, \\(9 − 5 = 4\\), as the gradient without dividing by the run \\(2\\), then found the intercept \\(1 − 4 × 2 = −7\\); the gradient is \\(4 ÷ 2 = 2\\).",
        "remediation": "The gradient is how steep the graph is (change in y ÷ change in x), not how high it is; uphill left to right is positive."
      },
      {
        "misconceptionId": "G7-GRADIENT:d4-D",
        "description": "Chose \\(y = −2x + 5\\)",
        "rootCause": "Gradient of a Graph Misread — Gave the gradient a minus sign, \\(−2\\), and then found the intercept \\(1 + 2 × 2 = 5\\); the line rises from (\\(1\\), \\(5\\)) to (\\(3\\), \\(9\\)), so the gradient is \\(2\\).",
        "remediation": "The gradient is how steep the graph is (change in y ÷ change in x), not how high it is; uphill left to right is positive."
      }
    ]
  },
  {
    "itemId": "d5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Functions",
    "question": "\\(y\\) is found by: subtract \\(2\\), then multiply by \\(4\\). Which \\(x\\) gives \\(y = 52\\)?",
    "options": [
      {
        "text": "\\(x = 11\\)",
        "correct": false,
        "feedback": "Chose \\(x = 11\\). Divided \\(52\\) by \\(4\\) to get \\(13\\) and then subtracted \\(2\\) again, \\(13 − 2 = 11\\), instead of undoing subtract \\(2\\) by adding \\(2\\).",
        "misconceptionId": "G7-REARRANGE:d5-A"
      },
      {
        "text": "\\(x = 13\\)",
        "correct": false,
        "feedback": "Chose \\(x = 13\\). Undid only the multiplication, \\(52 ÷ 4 = 13\\), and left out undoing subtract \\(2\\); adding \\(2\\) gives \\(13 + 2 = 15\\).",
        "misconceptionId": "G7-REARRANGE:d5-B"
      },
      {
        "text": "\\(x = 15\\)",
        "correct": true,
        "feedback": "Correct. The machine is \\(y = 4(x − 2)\\); undo multiply by \\(4\\) first, \\(52 ÷ 4 = 13\\), then undo subtract \\(2\\) by adding \\(2\\), \\(13 + 2 = 15\\); check \\((15 − 2) × 4 = 52\\)."
      },
      {
        "text": "\\(x = 54\\)",
        "correct": false,
        "feedback": "Chose \\(x = 54\\). Undid subtract \\(2\\) first, \\(52 + 2 = 54\\), and never divided by \\(4\\); the multiplication is the last step, so it is undone first: \\(52 ÷ 4 = 13\\), then \\(13 + 2 = 15\\).",
        "misconceptionId": "G7-REARRANGE:d5-D"
      }
    ],
    "backward": "No Stage 7 source covers finding an input from a two-step machine written in words; new at Stage 8.",
    "forward": "Level 4 D17 finds the first wrong step when a machine is undone.",
    "misconceptions": [
      {
        "misconceptionId": "G7-REARRANGE:d5-A",
        "description": "Chose \\(x = 11\\)",
        "rootCause": "Inverse Operations Applied in Wrong Order — Divided \\(52\\) by \\(4\\) to get \\(13\\) and then subtracted \\(2\\) again, \\(13 − 2 = 11\\), instead of undoing subtract \\(2\\) by adding \\(2\\).",
        "remediation": "To change the subject, undo the operations in reverse order, doing the same to both sides each time."
      },
      {
        "misconceptionId": "G7-REARRANGE:d5-B",
        "description": "Chose \\(x = 13\\)",
        "rootCause": "Inverse Operations Applied in Wrong Order — Undid only the multiplication, \\(52 ÷ 4 = 13\\), and left out undoing subtract \\(2\\); adding \\(2\\) gives \\(13 + 2 = 15\\).",
        "remediation": "To change the subject, undo the operations in reverse order, doing the same to both sides each time."
      },
      {
        "misconceptionId": "G7-REARRANGE:d5-D",
        "description": "Chose \\(x = 54\\)",
        "rootCause": "Inverse Operations Applied in Wrong Order — Undid subtract \\(2\\) first, \\(52 + 2 = 54\\), and never divided by \\(4\\); the multiplication is the last step, so it is undone first: \\(52 ÷ 4 = 13\\), then \\(13 + 2 = 15\\).",
        "remediation": "To change the subject, undo the operations in reverse order, doing the same to both sides each time."
      }
    ]
  },
  {
    "itemId": "d6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Interpreting graphs",
    "question": "Fares in rupees of two firms against kilometres. Which statement is true?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 292 292\" width=\"292\" height=\"292\" role=\"img\" aria-label=\"A coordinate grid with x from 0 to 8 and y from 0 to 160; one square across is 1 and one square up is 20; a straight line labelled line L passes through (0, 60) and (3, 120); a straight line labelled line M passes through (0, 20) and (3, 140).\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with x from 0 to 8 and y from 0 to 160; one square across is 1 and one square up is 20; a straight line labelled line L passes through (0, 60) and (3, 120); a straight line labelled line M passes through (0, 20) and (3, 140).</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"34\" x2=\"118\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"34\" x2=\"146\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"34\" x2=\"174\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"34\" x2=\"202\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"230\" y1=\"34\" x2=\"230\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"258\" y1=\"34\" x2=\"258\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"258\" x2=\"258\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"230\" x2=\"258\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"202\" x2=\"258\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"174\" x2=\"258\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"146\" x2=\"258\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"258\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"258\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"258\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"258\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"258\" x2=\"270\" y2=\"258\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"276,258 267,253 267,263\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"34\" y1=\"268\" x2=\"34\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"34,16 29,25 39,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"274\" y=\"278\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">x</text>\n<text class=\"axis-name\" x=\"44\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">y</text>\n<text class=\"xt\" x=\"62\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"90\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"118\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"xt\" x=\"146\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"xt\" x=\"174\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"xt\" x=\"202\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"xt\" x=\"230\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"xt\" x=\"258\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"yt\" x=\"29\" y=\"234\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">20</text>\n<text class=\"yt\" x=\"29\" y=\"206\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">40</text>\n<text class=\"yt\" x=\"29\" y=\"178\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">60</text>\n<text class=\"yt\" x=\"29\" y=\"150\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">80</text>\n<text class=\"yt\" x=\"29\" y=\"122\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">100</text>\n<text class=\"yt\" x=\"29\" y=\"94\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">120</text>\n<text class=\"yt\" x=\"29\" y=\"66\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">140</text>\n<text class=\"yt\" x=\"29\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">160</text>\n<text class=\"origin\" x=\"29\" y=\"273\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<line class=\"line\" x1=\"34\" y1=\"174\" x2=\"174\" y2=\"34\" stroke=\"#1d4ed8\" stroke-width=\"2.5\"/>\n<text class=\"line-label\" x=\"180\" y=\"48\" text-anchor=\"start\" font-size=\"14\" font-weight=\"bold\" fill=\"#1d4ed8\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">line L</text>\n<line class=\"line\" x1=\"34\" y1=\"230\" x2=\"132\" y2=\"34\" stroke=\"#1d4ed8\" stroke-width=\"2.5\"/>\n<text class=\"line-label\" x=\"40\" y=\"244\" text-anchor=\"start\" font-size=\"14\" font-weight=\"bold\" fill=\"#1d4ed8\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">line M</text>\n</svg></div>",
    "options": [
      {
        "text": "Up to \\(2\\) kilometres line L costs more; after that line M costs more",
        "correct": true,
        "feedback": "Correct. The lines cross at \\(2\\) kilometres and ₹ \\(100\\): line L is \\(20 × 2 + 60 = 100\\) and line M is \\(40 × 2 + 20 = 100\\). At \\(1\\) kilometre line L is \\(80\\) and line M is \\(60\\); at \\(4\\) kilometres line L is \\(140\\) and line M is \\(180\\)."
      },
      {
        "text": "Both fares are ₹ \\(2\\) at \\(100\\) kilometres",
        "correct": false,
        "feedback": "Chose Both fares are ₹ \\(2\\) at \\(100\\) kilometres. Swapped the coordinates of the meeting point (\\(2\\), \\(100\\)), reading \\(100\\) as the kilometres and \\(2\\) as the rupees; the kilometres come first, so \\(2\\) kilometres and ₹ \\(100\\).",
        "misconceptionId": "G7-COORDORDER:d6-B"
      },
      {
        "text": "Line L costs more for every distance",
        "correct": false,
        "feedback": "Chose Line L costs more for every distance. Judged by the start charge, ₹ \\(60\\) against ₹ \\(20\\), and ignored that line M rises faster; at \\(4\\) kilometres line L costs \\(20 × 4 + 60 = 140\\) and line M costs \\(40 × 4 + 20 = 180\\).",
        "misconceptionId": "G7-INCOMPLETE:d6-C"
      },
      {
        "text": "Up to \\(2\\) kilometres line M costs more; after that line L costs more",
        "correct": false,
        "feedback": "Chose Up to \\(2\\) kilometres line M costs more; after that line L costs more. Read the order backwards; at \\(1\\) kilometre line L costs \\(20 × 1 + 60 = 80\\) and line M costs \\(40 × 1 + 20 = 60\\), so line L is higher before the crossing.",
        "misconceptionId": "G7-GRAPHSTORY:d6-D"
      }
    ],
    "backward": "No Stage 7 source covers reading where two lines meet and what comes before and after it; new at Stage 8.",
    "forward": "Level 4 D18 finds the first wrong step in reading where two lines meet.",
    "misconceptions": [
      {
        "misconceptionId": "G7-COORDORDER:d6-B",
        "description": "Chose Both fares are ₹ \\(2\\) at \\(100\\) kilometres",
        "rootCause": "Coordinates Written in the Wrong Order (x and y) — Swapped the coordinates of the meeting point (\\(2\\), \\(100\\)), reading \\(100\\) as the kilometres and \\(2\\) as the rupees; the kilometres come first, so \\(2\\) kilometres and ₹ \\(100\\).",
        "remediation": "A pair is (x, y): across first, then up. Positive x is right of the vertical axis, positive y is above the horizontal axis; quadrants are numbered anticlockwise from the top right."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:d6-C",
        "description": "Chose Line L costs more for every distance",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Judged by the start charge, ₹ \\(60\\) against ₹ \\(20\\), and ignored that line M rises faster; at \\(4\\) kilometres line L costs \\(20 × 4 + 60 = 140\\) and line M costs \\(40 × 4 + 20 = 180\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G7-GRAPHSTORY:d6-D",
        "description": "Chose Up to \\(2\\) kilometres line M costs more; after that line L costs more",
        "rootCause": "Graph Story Misread (Flat, Rising and Falling Sections) — Read the order backwards; at \\(1\\) kilometre line L costs \\(20 × 1 + 60 = 80\\) and line M costs \\(40 × 1 + 20 = 60\\), so line L is higher before the crossing.",
        "remediation": "Read the graph section by section: rising means increasing, flat means no change, falling means decreasing. Find the rate of the section you need, not the first one."
      }
    ]
  },
  {
    "itemId": "d7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Term-to-term rules and sequences",
    "question": "Which step is first wrong in continuing \\(19\\), \\(12\\), \\(5\\)? Step 1: \\(19 − 12 = 7\\) and \\(12 − 5 = 7\\), so subtract \\(7\\). Step 2: Subtracting \\(7\\) from \\(5\\) gives \\(7 − 5 = 2\\). Step 3: So the next term is \\(2\\).",
    "options": [
      {
        "text": "No step is wrong in continuing \\(19\\), \\(12\\), \\(5\\)",
        "correct": false,
        "feedback": "Chose No step is wrong in continuing \\(19\\), \\(12\\), \\(5\\). Accepted Step 2 because \\(7 − 5 = 2\\) is true arithmetic; but taking \\(7\\) away from \\(5\\) is \\(5 − 7 = −2\\), not \\(7 − 5\\).",
        "misconceptionId": "G7-STEP:d7-A"
      },
      {
        "text": "Step 2: Subtracting \\(7\\) from \\(5\\) gives \\(7 − 5 = 2\\)",
        "correct": true,
        "feedback": "Correct. Step 1 is right: \\(19 − 12 = 7\\) and \\(12 − 5 = 7\\). Step 2 is the first wrong step: subtracting \\(7\\) from \\(5\\) gives \\(5 − 7 = −2\\), not \\(7 − 5 = 2\\), so Step 3 should read \\(−2\\)."
      },
      {
        "text": "Step 1: \\(19 − 12 = 7\\) and \\(12 − 5 = 7\\), so subtract \\(7\\)",
        "correct": false,
        "feedback": "Chose Step 1: \\(19 − 12 = 7\\) and \\(12 − 5 = 7\\), so subtract \\(7\\). Doubted the equal gaps because they are positive while the terms fall; the gaps \\(7\\) and \\(7\\) are right, and they give the rule subtract \\(7\\).",
        "misconceptionId": "G7-STEP:d7-C"
      },
      {
        "text": "Step 3: So the next term is \\(2\\)",
        "correct": false,
        "feedback": "Chose Step 3: So the next term is \\(2\\). Blamed the last line, which only repeats the result of Step 2; the slip came earlier, where \\(5 − 7\\) became \\(7 − 5\\).",
        "misconceptionId": "G7-STEP:d7-D"
      }
    ],
    "backward": "No Stage 7 source covers spotting the first wrong step in a decreasing sequence; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-STEP:d7-A",
        "description": "Chose No step is wrong in continuing \\(19\\), \\(12\\), \\(5\\)",
        "rootCause": "Error Location Misidentified — Accepted Step 2 because \\(7 − 5 = 2\\) is true arithmetic; but taking \\(7\\) away from \\(5\\) is \\(5 − 7 = −2\\), not \\(7 − 5\\).",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G7-STEP:d7-C",
        "description": "Chose Step 1: \\(19 − 12 = 7\\) and \\(12 − 5 = 7\\), so subtract \\(7\\)",
        "rootCause": "Error Location Misidentified — Doubted the equal gaps because they are positive while the terms fall; the gaps \\(7\\) and \\(7\\) are right, and they give the rule subtract \\(7\\).",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G7-STEP:d7-D",
        "description": "Chose Step 3: So the next term is \\(2\\)",
        "rootCause": "Error Location Misidentified — Blamed the last line, which only repeats the result of Step 2; the slip came earlier, where \\(5 − 7\\) became \\(7 − 5\\).",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      }
    ]
  },
  {
    "itemId": "d8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Tables of values and coordinates",
    "question": "Which step is first wrong? \\(y = 5x − 3\\) at \\(x = −2\\). Step 1: \\(5 × (−2) = −10\\). Step 2: \\(−10 − 3 = −13\\). Step 3: The pair is (\\(−2\\), \\(−13\\)).",
    "options": [
      {
        "text": "Step 1",
        "correct": false,
        "feedback": "Chose Step 1. Doubted that \\(5 × (−2)\\) is negative, because two numbers are multiplied; a positive times a negative is negative, so \\(5 × (−2) = −10\\) is right.",
        "misconceptionId": "G7-SIGN:d8-A"
      },
      {
        "text": "Step 2",
        "correct": false,
        "feedback": "Chose Step 2. Read \\(−10 − 3\\) as \\(−10 + 3 = −7\\) and called the step wrong; taking \\(3\\) away from \\(−10\\) goes further below zero, so \\(−10 − 3 = −13\\) is right.",
        "misconceptionId": "G7-STEP:d8-B"
      },
      {
        "text": "Step 3",
        "correct": false,
        "feedback": "Chose Step 3. Thought the pair should list the \\(y\\) value first, as (\\(−13\\), \\(−2\\)); a pair is written (\\(x\\), \\(y\\)), so (\\(−2\\), \\(−13\\)) is right.",
        "misconceptionId": "G7-COORDORDER:d8-C"
      },
      {
        "text": "No step is wrong",
        "correct": true,
        "feedback": "Correct. Step 1: \\(5 × (−2) = −10\\). Step 2: \\(−10 − 3 = −13\\). Step 3: \\(x = −2\\) and \\(y = −13\\) give (\\(−2\\), \\(−13\\)). Every step is right."
      }
    ],
    "backward": "No Stage 7 source covers finding the first wrong step with a table value; new at Stage 8.",
    "forward": "Level 4 D14 finds the first wrong step in a table value with a negative \\(x\\).",
    "misconceptions": [
      {
        "misconceptionId": "G7-SIGN:d8-A",
        "description": "Chose Step 1",
        "rootCause": "Sign Error (Negative Numbers) — Doubted that \\(5 × (−2)\\) is negative, because two numbers are multiplied; a positive times a negative is negative, so \\(5 × (−2) = −10\\) is right.",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G7-STEP:d8-B",
        "description": "Chose Step 2",
        "rootCause": "Error Location Misidentified — Read \\(−10 − 3\\) as \\(−10 + 3 = −7\\) and called the step wrong; taking \\(3\\) away from \\(−10\\) goes further below zero, so \\(−10 − 3 = −13\\) is right.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G7-COORDORDER:d8-C",
        "description": "Chose Step 3",
        "rootCause": "Coordinates Written in the Wrong Order (x and y) — Thought the pair should list the \\(y\\) value first, as (\\(−13\\), \\(−2\\)); a pair is written (\\(x\\), \\(y\\)), so (\\(−2\\), \\(−13\\)) is right.",
        "remediation": "A pair is (x, y): across first, then up. Positive x is right of the vertical axis, positive y is above the horizontal axis; quadrants are numbered anticlockwise from the top right."
      }
    ]
  },
  {
    "itemId": "d9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "The nth term",
    "question": "Which step is first wrong? Finding the nth term of \\(12\\), \\(9\\), \\(6\\), \\(3\\). Step 1: The terms fall by \\(3\\) each time, so start with \\(−3n\\). Step 2: At \\(n = 1\\); \\(−3 × 1 = −3\\), and \\(12 − (−3) = 15\\). Step 3: So the nth term is \\(−3n + 15\\).",
    "options": [
      {
        "text": "Step 1: The terms fall by \\(3\\) each time, so start with \\(−3n\\)",
        "correct": false,
        "feedback": "Chose Step 1: The terms fall by \\(3\\) each time, so start with \\(−3n\\). Believed a falling sequence must start with a positive \\(3n\\), so doubted the sign. With \\(3n + 15\\) the first term would be \\(3 + 15 = 18\\), not \\(12\\); \\(−3 × 1 + 15 = 12\\) is right.",
        "misconceptionId": "G7-SIGN:d9-A"
      },
      {
        "text": "Step 2: At \\(n = 1\\); \\(−3 × 1 = −3\\), and \\(12 − (−3) = 15\\)",
        "correct": false,
        "feedback": "Chose Step 2: At \\(n = 1\\); \\(−3 × 1 = −3\\), and \\(12 − (−3) = 15\\). Read \\(12 − (−3)\\) as \\(12 − 3 = 9\\) and thought \\(15\\) was too big. Taking away \\(−3\\) adds \\(3\\), so \\(12 − (−3) = 15\\); then \\(−3 × 1 + 15 = 12\\).",
        "misconceptionId": "G7-STEP:d9-B"
      },
      {
        "text": "Step 3: So the nth term is \\(−3n + 15\\)",
        "correct": false,
        "feedback": "Chose Step 3: So the nth term is \\(−3n + 15\\). Expected the constant to come first, \\(15 − 3n\\), and doubted the order. The two forms are equal: both give \\(12\\) at \\(n = 1\\) and \\(9\\) at \\(n = 2\\).",
        "misconceptionId": "G7-STEP:d9-C"
      },
      {
        "text": "No step is wrong in finding the nth term of \\(12\\), \\(9\\), \\(6\\), \\(3\\)",
        "correct": true,
        "feedback": "Correct. Every step holds. Step 2 gives \\(12 − (−3) = 15\\), and the rule \\(−3n + 15\\) gives \\(−3 + 15 = 12\\); \\(−6 + 15 = 9\\); \\(−9 + 15 = 6\\)."
      }
    ],
    "backward": "No Stage 7 source covers checking written working for an nth term; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-SIGN:d9-A",
        "description": "Chose Step 1: The terms fall by \\(3\\) each time, so start with \\(−3n\\)",
        "rootCause": "Sign Error (Negative Numbers) — Believed a falling sequence must start with a positive \\(3n\\), so doubted the sign.",
        "remediation": "With \\(3n + 15\\) the first term would be \\(3 + 15 = 18\\), not \\(12\\); \\(−3 × 1 + 15 = 12\\) is right."
      },
      {
        "misconceptionId": "G7-STEP:d9-B",
        "description": "Chose Step 2: At \\(n = 1\\); \\(−3 × 1 = −3\\), and \\(12 − (−3) = 15\\)",
        "rootCause": "Error Location Misidentified — Read \\(12 − (−3)\\) as \\(12 − 3 = 9\\) and thought \\(15\\) was too big.",
        "remediation": "Taking away \\(−3\\) adds \\(3\\), so \\(12 − (−3) = 15\\); then \\(−3 × 1 + 15 = 12\\)."
      },
      {
        "misconceptionId": "G7-STEP:d9-C",
        "description": "Chose Step 3: So the nth term is \\(−3n + 15\\)",
        "rootCause": "Error Location Misidentified — Expected the constant to come first, \\(15 − 3n\\), and doubted the order.",
        "remediation": "The two forms are equal: both give \\(12\\) at \\(n = 1\\) and \\(9\\) at \\(n = 2\\)."
      }
    ]
  },
  {
    "itemId": "d10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Straight-line graphs",
    "question": "Which step is first wrong for the line through (\\(−3\\), \\(2\\)) and (\\(1\\), \\(−6\\))? Step 1: rise \\(−6 − 2 = −8\\) and run \\(1 − (−3) = 4\\). Step 2: gradient \\(−8 ÷ 4 = −2\\). Step 3: at (\\(−3\\), \\(2\\)), \\(−2 × (−3) = 6\\), so the intercept is \\(2 − 6 = −4\\).",
    "options": [
      {
        "text": "Step 1: rise \\(−6 − 2 = −8\\) and run \\(1 − (−3) = 4\\)",
        "correct": false,
        "feedback": "Chose Step 1: rise \\(−6 − 2 = −8\\) and run \\(1 − (−3) = 4\\). Took \\(−6 − 2\\) as \\(−4\\), subtracting \\(2\\) from \\(6\\) and ignoring the minus sign; but \\(−6 − 2 = −8\\) and \\(1 − (−3) = 4\\), so Step 1 is right.",
        "misconceptionId": "G7-STEP:d10-A"
      },
      {
        "text": "Step 2: gradient \\(−8 ÷ 4 = −2\\)",
        "correct": false,
        "feedback": "Chose Step 2: gradient \\(−8 ÷ 4 = −2\\). Expected the gradient to be \\(2\\), dropping the minus sign from \\(−8 ÷ 4\\); but a negative over a positive is negative, so \\(−8 ÷ 4 = −2\\) and Step 2 is right.",
        "misconceptionId": "G7-STEP:d10-B"
      },
      {
        "text": "No step is wrong in this gradient working",
        "correct": true,
        "feedback": "Correct. Rise \\(−8\\), run \\(4\\), gradient \\(−8 ÷ 4 = −2\\); at \\(x = −3\\), \\(−2 × (−3) = 6\\) and \\(6 − 4 = 2\\), so the line \\(y = −2x − 4\\) fits and nothing is wrong."
      },
      {
        "text": "Step 3: at (\\(−3\\), \\(2\\)), \\(−2 × (−3) = 6\\), so the intercept is \\(2 − 6 = −4\\)",
        "correct": false,
        "feedback": "Chose Step 3: at (\\(−3\\), \\(2\\)), \\(−2 × (−3) = 6\\), so the intercept is \\(2 − 6 = −4\\). Moved the \\(6\\) across without changing its sign, expecting the intercept \\(2 + 6 = 8\\); but \\(2 − 6 = −4\\), so Step 3 is right.",
        "misconceptionId": "G7-STEP:d10-D"
      }
    ],
    "backward": "No Stage 7 source covers finding the first wrong step in a gradient working; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-STEP:d10-A",
        "description": "Chose Step 1: rise \\(−6 − 2 = −8\\) and run \\(1 − (−3) = 4\\)",
        "rootCause": "Error Location Misidentified — Took \\(−6 − 2\\) as \\(−4\\), subtracting \\(2\\) from \\(6\\) and ignoring the minus sign; but \\(−6 − 2 = −8\\) and \\(1 − (−3) = 4\\), so Step 1 is right.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G7-STEP:d10-B",
        "description": "Chose Step 2: gradient \\(−8 ÷ 4 = −2\\)",
        "rootCause": "Error Location Misidentified — Expected the gradient to be \\(2\\), dropping the minus sign from \\(−8 ÷ 4\\); but a negative over a positive is negative, so \\(−8 ÷ 4 = −2\\) and Step 2 is right.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G7-STEP:d10-D",
        "description": "Chose Step 3: at (\\(−3\\), \\(2\\)), \\(−2 × (−3) = 6\\), so the intercept is \\(2 − 6 = −4\\)",
        "rootCause": "Error Location Misidentified — Moved the \\(6\\) across without changing its sign, expecting the intercept \\(2 + 6 = 8\\); but \\(2 − 6 = −4\\), so Step 3 is right.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      }
    ]
  },
  {
    "itemId": "d11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Functions",
    "question": "Which extra pair stops this table being a function? Table: (\\(10\\), \\(23\\)), (\\(20\\), \\(43\\)), (\\(30\\), \\(63\\))",
    "options": [
      {
        "text": "(\\(20\\), \\(41\\))",
        "correct": true,
        "feedback": "Correct. The input \\(20\\) would have two outputs, \\(43\\) and \\(41\\), so one input gives two outputs. The other pairs bring a new input or only repeat an output."
      },
      {
        "text": "(\\(20\\), \\(43\\))",
        "correct": false,
        "feedback": "Chose (\\(20\\), \\(43\\)). Counted the input \\(20\\) as repeated; but (\\(20\\), \\(43\\)) is already in the table, so the input \\(20\\) still has only the output \\(43\\).",
        "misconceptionId": "G7-COUNT:d11-B"
      },
      {
        "text": "(\\(25\\), \\(41\\))",
        "correct": false,
        "feedback": "Chose (\\(25\\), \\(41\\)). Tested the pair against the pattern \\(y = 2x + 3\\), where \\(2 × 25 + 3 = 53\\), not \\(41\\); but a table need not follow one rule, and the input \\(25\\) is new, so it has one output.",
        "misconceptionId": "G7-OTHER:d11-C"
      },
      {
        "text": "(\\(40\\), \\(23\\))",
        "correct": false,
        "feedback": "Chose (\\(40\\), \\(23\\)). Counted the output \\(23\\) as repeated, from (\\(10\\), \\(23\\)); only a repeated input with a different output breaks a function, and the input \\(40\\) is new.",
        "misconceptionId": "G7-COUNT:d11-D"
      }
    ],
    "backward": "No Stage 7 source covers finding a pair that breaks the one-output test; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-COUNT:d11-B",
        "description": "Chose (\\(20\\), \\(43\\))",
        "rootCause": "Counting Off-By-One — Counted the input \\(20\\) as repeated; but (\\(20\\), \\(43\\)) is already in the table, so the input \\(20\\) still has only the output \\(43\\).",
        "remediation": "Count with a small case first and decide whether the end points are included."
      },
      {
        "misconceptionId": "G7-OTHER:d11-C",
        "description": "Chose (\\(25\\), \\(41\\))",
        "rootCause": "Not Yet Grouped (Grade 7) — Tested the pair against the pattern \\(y = 2x + 3\\), where \\(2 × 25 + 3 = 53\\), not \\(41\\); but a table need not follow one rule, and the input \\(25\\) is new, so it has one output.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G7-COUNT:d11-D",
        "description": "Chose (\\(40\\), \\(23\\))",
        "rootCause": "Counting Off-By-One — Counted the output \\(23\\) as repeated, from (\\(10\\), \\(23\\)); only a repeated input with a different output breaks a function, and the input \\(40\\) is new.",
        "remediation": "Count with a small case first and decide whether the end points are included."
      }
    ]
  },
  {
    "itemId": "d12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Interpreting graphs",
    "question": "Litres in a tank against minutes. When does it hold \\(350\\) litres?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 292 292\" width=\"292\" height=\"292\" role=\"img\" aria-label=\"A coordinate grid with x from 0 to 8 and y from 0 to 400; one square across is 1 and one square up is 50; the tank graph is drawn in straight sections through (0, 100), (4, 300), (8, 400).\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with x from 0 to 8 and y from 0 to 400; one square across is 1 and one square up is 50; the tank graph is drawn in straight sections through (0, 100), (4, 300), (8, 400).</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"34\" x2=\"118\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"34\" x2=\"146\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"34\" x2=\"174\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"34\" x2=\"202\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"230\" y1=\"34\" x2=\"230\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"258\" y1=\"34\" x2=\"258\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"258\" x2=\"258\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"230\" x2=\"258\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"202\" x2=\"258\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"174\" x2=\"258\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"146\" x2=\"258\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"258\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"258\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"258\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"258\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"258\" x2=\"270\" y2=\"258\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"276,258 267,253 267,263\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"34\" y1=\"268\" x2=\"34\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"34,16 29,25 39,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"274\" y=\"278\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">x</text>\n<text class=\"axis-name\" x=\"44\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">y</text>\n<text class=\"xt\" x=\"62\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"90\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"118\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"xt\" x=\"146\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"xt\" x=\"174\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"xt\" x=\"202\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"xt\" x=\"230\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"xt\" x=\"258\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"yt\" x=\"29\" y=\"234\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">50</text>\n<text class=\"yt\" x=\"29\" y=\"206\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">100</text>\n<text class=\"yt\" x=\"29\" y=\"178\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">150</text>\n<text class=\"yt\" x=\"29\" y=\"150\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">200</text>\n<text class=\"yt\" x=\"29\" y=\"122\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">250</text>\n<text class=\"yt\" x=\"29\" y=\"94\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">300</text>\n<text class=\"yt\" x=\"29\" y=\"66\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">350</text>\n<text class=\"yt\" x=\"29\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">400</text>\n<text class=\"origin\" x=\"29\" y=\"273\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<polyline class=\"graph\" points=\"34,202 146,90 258,34\" fill=\"none\" stroke=\"#1d4ed8\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<circle class=\"gvert\" cx=\"34\" cy=\"202\" r=\"3\" fill=\"#1d4ed8\"/>\n<circle class=\"gvert\" cx=\"146\" cy=\"90\" r=\"3\" fill=\"#1d4ed8\"/>\n<circle class=\"gvert\" cx=\"258\" cy=\"34\" r=\"3\" fill=\"#1d4ed8\"/>\n<text class=\"graph-label\" x=\"55.2\" y=\"210.8\" text-anchor=\"start\" font-size=\"14\" font-weight=\"bold\" fill=\"#1d4ed8\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">tank</text>\n</svg></div>",
    "options": [
      {
        "text": "After \\(5\\) minutes",
        "correct": false,
        "feedback": "Chose After \\(5\\) minutes. Used the first rate, \\(50\\) a minute, all the way: \\(350 − 100 = 250\\) and \\(250 ÷ 50 = 5\\); after \\(4\\) minutes the rate drops to \\(25\\) a minute, so the last \\(50\\) litres take \\(2\\) minutes more.",
        "misconceptionId": "G7-GRAPHSTORY:d12-A"
      },
      {
        "text": "After \\(6\\) minutes",
        "correct": true,
        "feedback": "Correct. The graph is at \\(300\\) litres after \\(4\\) minutes and then rises \\(25\\) a minute; \\(350 − 300 = 50\\) more litres takes \\(50 ÷ 25 = 2\\) minutes, so \\(4 + 2 = 6\\) minutes."
      },
      {
        "text": "After \\(7\\) minutes",
        "correct": false,
        "feedback": "Chose After \\(7\\) minutes. Divided \\(350\\) by the first rate, \\(350 ÷ 50 = 7\\), and ignored the \\(100\\) litres at the start; the tank already holds \\(100\\) at \\(0\\) minutes, and the rate changes after \\(4\\) minutes.",
        "misconceptionId": "G7-GRAPHSTORY:d12-C"
      },
      {
        "text": "After \\(2\\) minutes",
        "correct": false,
        "feedback": "Chose After \\(2\\) minutes. Found the time in the second section only, \\(350 − 300 = 50\\) and \\(50 ÷ 25 = 2\\), and forgot the first \\(4\\) minutes; add them: \\(4 + 2 = 6\\).",
        "misconceptionId": "G7-INCOMPLETE:d12-D"
      }
    ],
    "backward": "No Stage 7 source covers working back from a value in a graph with two rates; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-GRAPHSTORY:d12-A",
        "description": "Chose After \\(5\\) minutes",
        "rootCause": "Graph Story Misread (Flat, Rising and Falling Sections) — Used the first rate, \\(50\\) a minute, all the way: \\(350 − 100 = 250\\) and \\(250 ÷ 50 = 5\\); after \\(4\\) minutes the rate drops to \\(25\\) a minute, so the last \\(50\\) litres take \\(2\\) minutes more.",
        "remediation": "Read the graph section by section: rising means increasing, flat means no change, falling means decreasing. Find the rate of the section you need, not the first one."
      },
      {
        "misconceptionId": "G7-GRAPHSTORY:d12-C",
        "description": "Chose After \\(7\\) minutes",
        "rootCause": "Graph Story Misread (Flat, Rising and Falling Sections) — Divided \\(350\\) by the first rate, \\(350 ÷ 50 = 7\\), and ignored the \\(100\\) litres at the start; the tank already holds \\(100\\) at \\(0\\) minutes, and the rate changes after \\(4\\) minutes.",
        "remediation": "Read the graph section by section: rising means increasing, flat means no change, falling means decreasing. Find the rate of the section you need, not the first one."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:d12-D",
        "description": "Chose After \\(2\\) minutes",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Found the time in the second section only, \\(350 − 300 = 50\\) and \\(50 ÷ 25 = 2\\), and forgot the first \\(4\\) minutes; add them: \\(4 + 2 = 6\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "d13",
    "order": 13,
    "cluster": "C1",
    "clusterName": "Term-to-term rules and sequences",
    "question": "Terms fall by \\(7\\) each time; the 4th is \\(−1\\). Find the 1st.",
    "options": [
      {
        "text": "\\(27\\)",
        "correct": false,
        "feedback": "Chose \\(27\\). Went back four steps of \\(7\\) from \\(−1\\) \\((−1 + 28 = 27)\\), one for each term, but the 4th term is only three steps from the 1st; \\(−1 + 21 = 20\\).",
        "misconceptionId": "G7-INCOMPLETE:d13-A"
      },
      {
        "text": "\\(13\\)",
        "correct": false,
        "feedback": "Chose \\(13\\). Went back only two steps of \\(7\\) \\((−1 + 14 = 13)\\); the 4th term is three steps from the 1st, so \\(−1 + 21 = 20\\).",
        "misconceptionId": "G7-INCOMPLETE:d13-B"
      },
      {
        "text": "\\(20\\)",
        "correct": true,
        "feedback": "Correct. From the 1st term to the 4th is three steps, each taking away \\(7\\), a total of \\(21\\). Working back, add \\(21\\): \\(−1 + 21 = 20\\), and \\(20 − 7 = 13\\), \\(13 − 7 = 6\\), \\(6 − 7 = −1\\) checks."
      },
      {
        "text": "\\(−22\\)",
        "correct": false,
        "feedback": "Chose \\(−22\\). Subtracted three steps of \\(7\\) from \\(−1\\) \\((−1 − 21 = −22)\\), going forward instead of back; to go back, add \\(21\\), giving \\(20\\).",
        "misconceptionId": "G7-WRONGOP:d13-D"
      }
    ],
    "backward": "No Stage 7 source covers working back to the first term of a decreasing sequence; new at Stage 8.",
    "forward": "Level 4 D13 works back from a later value to the position in a spatial pattern.",
    "misconceptions": [
      {
        "misconceptionId": "G7-INCOMPLETE:d13-A",
        "description": "Chose \\(27\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Went back four steps of \\(7\\) from \\(−1\\) \\((−1 + 28 = 27)\\), one for each term, but the 4th term is only three steps from the 1st; \\(−1 + 21 = 20\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:d13-B",
        "description": "Chose \\(13\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Went back only two steps of \\(7\\) \\((−1 + 14 = 13)\\); the 4th term is three steps from the 1st, so \\(−1 + 21 = 20\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G7-WRONGOP:d13-D",
        "description": "Chose \\(−22\\)",
        "rootCause": "Wrong Operation Substituted — Subtracted three steps of \\(7\\) from \\(−1\\) \\((−1 − 21 = −22)\\), going forward instead of back; to go back, add \\(21\\), giving \\(20\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "d14",
    "order": 14,
    "cluster": "C4",
    "clusterName": "Tables of values and coordinates",
    "question": "Which equation passes through both (\\(2\\), \\(8\\)) and (\\(−1\\), \\(−7\\))?",
    "options": [
      {
        "text": "\\(y = 5x + 2\\)",
        "correct": false,
        "feedback": "Chose \\(y = 5x + 2\\). Found the gradient \\(5\\) but gave the intercept the wrong sign; at \\(x = 2\\), \\(5 × 2 + 2 = 12\\), not \\(8\\).",
        "misconceptionId": "G7-GRADIENT:d14-A"
      },
      {
        "text": "\\(y = 5x − 2\\)",
        "correct": true,
        "feedback": "Correct. \\(y\\) rises \\(15\\) while \\(x\\) rises \\(3\\), so the gradient is \\(5\\); at \\(x = 2\\), \\(5 × 2 − 2 = 8\\) and at \\(x = −1\\), \\(5 × (−1) − 2 = −7\\)."
      },
      {
        "text": "\\(y = 2x − 5\\)",
        "correct": false,
        "feedback": "Chose \\(y = 2x − 5\\). Tested only the pair (\\(−1\\), \\(−7\\)), which it fits \\((2 × (−1) − 5 = −7)\\), and did not test (\\(2\\), \\(8\\)), where \\(2 × 2 − 5 = −1\\).",
        "misconceptionId": "G7-INCOMPLETE:d14-C"
      },
      {
        "text": "\\(y = 3x + 2\\)",
        "correct": false,
        "feedback": "Chose \\(y = 3x + 2\\). Tested only the pair (\\(2\\), \\(8\\)), which it fits \\((3 × 2 + 2 = 8)\\), and did not test (\\(−1\\), \\(−7\\)), where \\(3 × (−1) + 2 = −1\\).",
        "misconceptionId": "G7-INCOMPLETE:d14-D"
      }
    ],
    "backward": "No Stage 7 source covers finding the equation through two pairs; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-GRADIENT:d14-A",
        "description": "Chose \\(y = 5x + 2\\)",
        "rootCause": "Gradient of a Graph Misread — Found the gradient \\(5\\) but gave the intercept the wrong sign; at \\(x = 2\\), \\(5 × 2 + 2 = 12\\), not \\(8\\).",
        "remediation": "The gradient is how steep the graph is (change in y ÷ change in x), not how high it is; uphill left to right is positive."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:d14-C",
        "description": "Chose \\(y = 2x − 5\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Tested only the pair (\\(−1\\), \\(−7\\)), which it fits \\((2 × (−1) − 5 = −7)\\), and did not test (\\(2\\), \\(8\\)), where \\(2 × 2 − 5 = −1\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:d14-D",
        "description": "Chose \\(y = 3x + 2\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Tested only the pair (\\(2\\), \\(8\\)), which it fits \\((3 × 2 + 2 = 8)\\), and did not test (\\(−1\\), \\(−7\\)), where \\(3 × (−1) + 2 = −1\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "d15",
    "order": 15,
    "cluster": "C2",
    "clusterName": "The nth term",
    "question": "From which term is \\(6n − 20\\) greater than \\(4n + 10\\)?",
    "options": [
      {
        "text": "from the 16th term onwards",
        "correct": true,
        "feedback": "Correct. At the 15th term both give \\(70\\), so they are equal. At the 16th term \\(6 × 16 − 20 = 76\\) beats \\(4 × 16 + 10 = 74\\), and the gap grows by \\(2\\) each term."
      },
      {
        "text": "from the 30th term onwards",
        "correct": false,
        "feedback": "Chose from the 30th term onwards. Reached \\(2n = 30\\) and read \\(30\\) as the term, skipping the divide by \\(2\\). Dividing gives \\(n = 15\\) for equal, and the 16th term is the first greater: \\(76\\) against \\(74\\).",
        "misconceptionId": "G7-POSITION:d15-B"
      },
      {
        "text": "from the 15th term onwards",
        "correct": false,
        "feedback": "Chose from the 15th term onwards. Started at the 15th term, where the rules are equal: \\(6 × 15 − 20 = 70\\) and \\(4 × 15 + 10 = 70\\). Greater needs the first ahead, which is the 16th term: \\(76\\) against \\(74\\).",
        "misconceptionId": "G7-OTHER:d15-C"
      },
      {
        "text": "from the 1st term onwards",
        "correct": false,
        "feedback": "Chose from the 1st term onwards. Moved the − \\(20\\) across without changing its sign, \\(6n &gt; 4n + 10 − 20\\), which gives \\(2n &gt; −10\\), true for every term. At the 1st term \\(6 × 1 − 20 = −14\\) is less than \\(4 × 1 + 10 = 14\\).",
        "misconceptionId": "G7-REARRANGE:d15-D"
      }
    ],
    "backward": "No Stage 7 source covers comparing two nth term rules; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-POSITION:d15-B",
        "description": "Chose from the 30th term onwards",
        "rootCause": "Position and Value Mixed Up (Nth Rule) — Reached \\(2n = 30\\) and read \\(30\\) as the term, skipping the divide by \\(2\\).",
        "remediation": "Dividing gives \\(n = 15\\) for equal, and the 16th term is the first greater: \\(76\\) against \\(74\\)."
      },
      {
        "misconceptionId": "G7-OTHER:d15-C",
        "description": "Chose from the 15th term onwards",
        "rootCause": "Not Yet Grouped (Grade 7) — Started at the 15th term, where the rules are equal: \\(6 × 15 − 20 = 70\\) and \\(4 × 15 + 10 = 70\\).",
        "remediation": "Greater needs the first ahead, which is the 16th term: \\(76\\) against \\(74\\)."
      },
      {
        "misconceptionId": "G7-REARRANGE:d15-D",
        "description": "Chose from the 1st term onwards",
        "rootCause": "Inverse Operations Applied in Wrong Order — Moved the − \\(20\\) across without changing its sign, \\(6n &gt; 4n + 10 − 20\\), which gives \\(2n &gt; −10\\), true for every term.",
        "remediation": "At the 1st term \\(6 × 1 − 20 = −14\\) is less than \\(4 × 1 + 10 = 14\\)."
      }
    ]
  },
  {
    "itemId": "d16",
    "order": 16,
    "cluster": "C5",
    "clusterName": "Straight-line graphs",
    "question": "Line L passes through (\\(0\\), \\(4\\)) and (\\(2\\), \\(−2\\)). Which line is steeper than L, either way?",
    "options": [
      {
        "text": "\\(y = 2x + 4\\)",
        "correct": false,
        "feedback": "Chose \\(y = 2x + 4\\). Chose the line with the same intercept, \\(4\\), as line L; its gradient \\(2\\) has size \\(2\\), which is less than \\(3\\).",
        "misconceptionId": "G7-GRADIENT:d16-A"
      },
      {
        "text": "\\(y = x + 9\\)",
        "correct": false,
        "feedback": "Chose \\(y = x + 9\\). Picked the line with the largest intercept, \\(9\\), mistaking height for steepness; its gradient \\(1\\) has size \\(1\\).",
        "misconceptionId": "G7-GRADIENT:d16-B"
      },
      {
        "text": "\\(y = −2x + 6\\)",
        "correct": false,
        "feedback": "Chose \\(y = −2x + 6\\). Read steeper as a greater gradient; \\(−2\\) is greater than \\(−3\\), but steepness is the size, and the gradient \\(−2\\) has size \\(2\\), less than \\(3\\).",
        "misconceptionId": "G7-GRADIENT:d16-C"
      },
      {
        "text": "\\(y = −4x + 1\\)",
        "correct": true,
        "feedback": "Correct. Line L has rise \\(−2 − 4 = −6\\) and run \\(2 − 0 = 2\\), so gradient \\(−3\\), size \\(3\\); \\(y = −4x + 1\\) has size \\(4\\), which is greater than \\(3\\)."
      }
    ],
    "backward": "No Stage 7 source covers comparing the steepness of lines; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-GRADIENT:d16-A",
        "description": "Chose \\(y = 2x + 4\\)",
        "rootCause": "Gradient of a Graph Misread — Chose the line with the same intercept, \\(4\\), as line L; its gradient \\(2\\) has size \\(2\\), which is less than \\(3\\).",
        "remediation": "The gradient is how steep the graph is (change in y ÷ change in x), not how high it is; uphill left to right is positive."
      },
      {
        "misconceptionId": "G7-GRADIENT:d16-B",
        "description": "Chose \\(y = x + 9\\)",
        "rootCause": "Gradient of a Graph Misread — Picked the line with the largest intercept, \\(9\\), mistaking height for steepness; its gradient \\(1\\) has size \\(1\\).",
        "remediation": "The gradient is how steep the graph is (change in y ÷ change in x), not how high it is; uphill left to right is positive."
      },
      {
        "misconceptionId": "G7-GRADIENT:d16-C",
        "description": "Chose \\(y = −2x + 6\\)",
        "rootCause": "Gradient of a Graph Misread — Read steeper as a greater gradient; \\(−2\\) is greater than \\(−3\\), but steepness is the size, and the gradient \\(−2\\) has size \\(2\\), less than \\(3\\).",
        "remediation": "The gradient is how steep the graph is (change in y ÷ change in x), not how high it is; uphill left to right is positive."
      }
    ]
  },
  {
    "itemId": "d17",
    "order": 17,
    "cluster": "C3",
    "clusterName": "Functions",
    "question": "\\(y = \\frac{x}{2} + 9\\). The output is \\(64\\). Which input was used?",
    "options": [
      {
        "text": "input \\(110\\)",
        "correct": true,
        "feedback": "Correct. Undo in reverse: \\(64 − 9 = 55\\), then multiply by \\(2\\): \\(55 × 2 = 110\\); check \\(110 ÷ 2 + 9 = 64\\)."
      },
      {
        "text": "input \\(119\\)",
        "correct": false,
        "feedback": "Chose input \\(119\\). Multiplied \\(64\\) by \\(2\\) first and then subtracted \\(9\\): \\(128 − 9 = 119\\). Undo in reverse: \\(64 − 9 = 55\\), then \\(55 × 2 = 110\\).",
        "misconceptionId": "G7-REARRANGE:d17-B"
      },
      {
        "text": "input \\(27.5\\)",
        "correct": false,
        "feedback": "Chose input \\(27.5\\). Divided \\(55\\) by \\(2\\) instead of multiplying: \\((64 − 9) ÷ 2 = 27.5\\). Undoing \\(\\frac{x}{2}\\) means multiplying by \\(2\\): \\(55 × 2 = 110\\).",
        "misconceptionId": "G7-OPSWAP:d17-C"
      },
      {
        "text": "input \\(146\\)",
        "correct": false,
        "feedback": "Chose input \\(146\\). Added \\(9\\) to \\(64\\) instead of subtracting it: \\(64 + 9 = 73\\), \\(73 × 2 = 146\\). Undoing add \\(9\\) means subtract \\(9\\).",
        "misconceptionId": "G7-OPSWAP:d17-D"
      }
    ],
    "backward": "No Stage 7 source covers working back from an output through an equation with a half; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-REARRANGE:d17-B",
        "description": "Chose input \\(119\\)",
        "rootCause": "Inverse Operations Applied in Wrong Order — Multiplied \\(64\\) by \\(2\\) first and then subtracted \\(9\\): \\(128 − 9 = 119\\).",
        "remediation": "Undo in reverse: \\(64 − 9 = 55\\), then \\(55 × 2 = 110\\)."
      },
      {
        "misconceptionId": "G7-OPSWAP:d17-C",
        "description": "Chose input \\(27.5\\)",
        "rootCause": "Wrong Operation Substituted — Divided \\(55\\) by \\(2\\) instead of multiplying: \\((64 − 9) ÷ 2 = 27.5\\).",
        "remediation": "Undoing \\(\\frac{x}{2}\\) means multiplying by \\(2\\): \\(55 × 2 = 110\\)."
      },
      {
        "misconceptionId": "G7-OPSWAP:d17-D",
        "description": "Chose input \\(146\\)",
        "rootCause": "Wrong Operation Substituted — Added \\(9\\) to \\(64\\) instead of subtracting it: \\(64 + 9 = 73\\), \\(73 × 2 = 146\\).",
        "remediation": "Undoing add \\(9\\) means subtract \\(9\\)."
      }
    ]
  },
  {
    "itemId": "d18",
    "order": 18,
    "cluster": "C6",
    "clusterName": "Interpreting graphs",
    "question": "Line L has intercept \\(3\\) and line M has intercept \\(−2\\). Which statement is true?",
    "options": [
      {
        "text": "They never meet, because their intercepts differ",
        "correct": false,
        "feedback": "Chose They never meet, because their intercepts differ. Took different intercepts to mean parallel lines; \\(y = x + 3\\) and \\(y = 2x − 2\\) have intercepts \\(3\\) and \\(−2\\) and cross at (\\(5\\), \\(8\\)), since \\(5 + 3 = 8\\) and \\(2 × 5 − 2 = 8\\).",
        "misconceptionId": "G7-INTERCEPT:d18-A"
      },
      {
        "text": "They always meet on the \\(y\\) axis",
        "correct": false,
        "feedback": "Chose They always meet on the \\(y\\) axis. Took the meeting point to be the intercept; the lines cut the \\(y\\) axis at \\(3\\) and at \\(−2\\), which are different points, and \\(y = x + 3\\) and \\(y = 2x − 2\\) meet at (\\(5\\), \\(8\\)), off the axis.",
        "misconceptionId": "G7-INTERCEPT:d18-B"
      },
      {
        "text": "They always meet at one point",
        "correct": false,
        "feedback": "Chose They always meet at one point. Assumed every pair of lines crosses; \\(y = 2x + 3\\) and \\(y = 2x − 2\\) both have gradient \\(2\\), so the second is always \\(5\\) below the first, as \\(2x + 3 − 5 = 2x − 2\\), and they never meet.",
        "misconceptionId": "G7-GRADIENT:d18-C"
      },
      {
        "text": "They meet exactly when their gradients differ",
        "correct": true,
        "feedback": "Correct. Equal gradients make parallel lines, and with intercepts \\(3\\) and \\(−2\\) they never meet; different gradients always cross once, as \\(y = x + 3\\) and \\(y = 2x − 2\\) do at (\\(5\\), \\(8\\)), where \\(5 + 3 = 8\\) and \\(2 × 5 − 2 = 8\\)."
      }
    ],
    "backward": "No Stage 7 source covers deciding when two lines meet; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-INTERCEPT:d18-A",
        "description": "Chose They never meet, because their intercepts differ",
        "rootCause": "Axis Crossing Taken for the Point Asked For — Took different intercepts to mean parallel lines; \\(y = x + 3\\) and \\(y = 2x − 2\\) have intercepts \\(3\\) and \\(−2\\) and cross at (\\(5\\), \\(8\\)), since \\(5 + 3 = 8\\) and \\(2 × 5 − 2 = 8\\).",
        "remediation": "An axis crossing is where the other coordinate is 0; check whether the question wants that point or a different one on the curve."
      },
      {
        "misconceptionId": "G7-INTERCEPT:d18-B",
        "description": "Chose They always meet on the \\(y\\) axis",
        "rootCause": "Axis Crossing Taken for the Point Asked For — Took the meeting point to be the intercept; the lines cut the \\(y\\) axis at \\(3\\) and at \\(−2\\), which are different points, and \\(y = x + 3\\) and \\(y = 2x − 2\\) meet at (\\(5\\), \\(8\\)), off the axis.",
        "remediation": "An axis crossing is where the other coordinate is 0; check whether the question wants that point or a different one on the curve."
      },
      {
        "misconceptionId": "G7-GRADIENT:d18-C",
        "description": "Chose They always meet at one point",
        "rootCause": "Gradient of a Graph Misread — Assumed every pair of lines crosses; \\(y = 2x + 3\\) and \\(y = 2x − 2\\) both have gradient \\(2\\), so the second is always \\(5\\) below the first, as \\(2x + 3 − 5 = 2x − 2\\), and they never meet.",
        "remediation": "The gradient is how steep the graph is (change in y ÷ change in x), not how high it is; uphill left to right is positive."
      }
    ]
  },
  {
    "itemId": "d19",
    "order": 19,
    "cluster": "C1",
    "clusterName": "Term-to-term rules and sequences",
    "question": "Which is the first term above \\(50\\) in \\(2.5\\), \\(6\\), \\(9.5\\), \\(13\\)?",
    "options": [
      {
        "text": "\\(48\\)",
        "correct": false,
        "feedback": "Chose \\(48\\). Stopped at the last term below \\(50\\) \\((2.5 + 13 × 3.5 = 48)\\) instead of the first one above it; the next term is \\(48 + 3.5 = 51.5\\).",
        "misconceptionId": "G7-POSITION:d19-A"
      },
      {
        "text": "\\(51.5\\)",
        "correct": true,
        "feedback": "Correct. The step is \\(6 − 2.5 = 3.5\\). From \\(2.5\\), \\(13\\) steps reach \\(2.5 + 45.5 = 48\\), which is below \\(50\\), and \\(14\\) steps reach \\(2.5 + 49 = 51.5\\), the first term above \\(50\\)."
      },
      {
        "text": "\\(55\\)",
        "correct": false,
        "feedback": "Chose \\(55\\). Went one term too far, \\(15\\) steps of \\(3.5\\) from the start \\((2.5 + 52.5 = 55)\\); \\(14\\) steps already pass \\(50\\), at \\(51.5\\).",
        "misconceptionId": "G7-POSITION:d19-C"
      },
      {
        "text": "\\(53.5\\)",
        "correct": false,
        "feedback": "Chose \\(53.5\\). Added one step to \\(50\\) \\((50 + 3.5 = 53.5)\\) as if \\(50\\) were a term; \\(50\\) is not in the sequence, and the first term above it is \\(51.5\\).",
        "misconceptionId": "G7-POSITION:d19-D"
      }
    ],
    "backward": "No Stage 7 source covers finding the first term of a decimal sequence past a target; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-POSITION:d19-A",
        "description": "Chose \\(48\\)",
        "rootCause": "Position and Value Mixed Up (Nth Rule) — Stopped at the last term below \\(50\\) \\((2.5 + 13 × 3.5 = 48)\\) instead of the first one above it; the next term is \\(48 + 3.5 = 51.5\\).",
        "remediation": "The position n says where a term is; the term is its value. To find which term has a value, solve the nth-term rule for n, and check by substituting."
      },
      {
        "misconceptionId": "G7-POSITION:d19-C",
        "description": "Chose \\(55\\)",
        "rootCause": "Position and Value Mixed Up (Nth Rule) — Went one term too far, \\(15\\) steps of \\(3.5\\) from the start \\((2.5 + 52.5 = 55)\\); \\(14\\) steps already pass \\(50\\), at \\(51.5\\).",
        "remediation": "The position n says where a term is; the term is its value. To find which term has a value, solve the nth-term rule for n, and check by substituting."
      },
      {
        "misconceptionId": "G7-POSITION:d19-D",
        "description": "Chose \\(53.5\\)",
        "rootCause": "Position and Value Mixed Up (Nth Rule) — Added one step to \\(50\\) \\((50 + 3.5 = 53.5)\\) as if \\(50\\) were a term; \\(50\\) is not in the sequence, and the first term above it is \\(51.5\\).",
        "remediation": "The position n says where a term is; the term is its value. To find which term has a value, solve the nth-term rule for n, and check by substituting."
      }
    ]
  },
  {
    "itemId": "d20",
    "order": 20,
    "cluster": "C4",
    "clusterName": "Tables of values and coordinates",
    "question": "Which rule gives this table? Table: (\\(−2\\), \\(9\\)), (\\(1\\), \\(0\\)), (\\(3\\), \\(−6\\))",
    "options": [
      {
        "text": "\\(y = 3x + 3\\)",
        "correct": false,
        "feedback": "Chose \\(y = 3x + 3\\). Found the intercept \\(3\\) but read the falling \\(y\\) values as rising; \\(y\\) goes from \\(9\\) to \\(0\\) as \\(x\\) goes from \\(−2\\) to \\(1\\), so the gradient is \\(−3\\).",
        "misconceptionId": "G7-GRADIENT:d20-A"
      },
      {
        "text": "\\(y = −3x\\)",
        "correct": false,
        "feedback": "Chose \\(y = −3x\\). Found the gradient \\(−3\\) but took the \\(y\\) value \\(0\\) at \\(x = 1\\) as the intercept; the rule must give \\(y = 0\\) at \\(x = 1\\), and \\(−3 × 1 + 3 = 0\\), so the intercept is \\(3\\).",
        "misconceptionId": "G7-GRADIENT:d20-B"
      },
      {
        "text": "\\(y = −3x + 3\\)",
        "correct": true,
        "feedback": "Correct. \\(y\\) falls \\(9\\) as \\(x\\) rises \\(3\\), so the gradient is \\(−3\\); \\(y = 0\\) at \\(x = 1\\) and \\(−3 × 1 + 3 = 0\\), so the intercept is \\(3\\) and the rule is \\(y = −3x + 3\\)."
      },
      {
        "text": "\\(y = −9x + 9\\)",
        "correct": false,
        "feedback": "Chose \\(y = −9x + 9\\). Used the fall of \\(9\\) from \\(x = −2\\) to \\(x = 1\\) as the gradient without dividing by the \\(3\\) steps of \\(x\\); the fall for each \\(1\\) of \\(x\\) is \\(9 ÷ 3 = 3\\).",
        "misconceptionId": "G7-GRADIENT:d20-D"
      }
    ],
    "backward": "No Stage 7 source covers finding the rule from a table of values; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-GRADIENT:d20-A",
        "description": "Chose \\(y = 3x + 3\\)",
        "rootCause": "Gradient of a Graph Misread — Found the intercept \\(3\\) but read the falling \\(y\\) values as rising; \\(y\\) goes from \\(9\\) to \\(0\\) as \\(x\\) goes from \\(−2\\) to \\(1\\), so the gradient is \\(−3\\).",
        "remediation": "The gradient is how steep the graph is (change in y ÷ change in x), not how high it is; uphill left to right is positive."
      },
      {
        "misconceptionId": "G7-GRADIENT:d20-B",
        "description": "Chose \\(y = −3x\\)",
        "rootCause": "Gradient of a Graph Misread — Found the gradient \\(−3\\) but took the \\(y\\) value \\(0\\) at \\(x = 1\\) as the intercept; the rule must give \\(y = 0\\) at \\(x = 1\\), and \\(−3 × 1 + 3 = 0\\), so the intercept is \\(3\\).",
        "remediation": "The gradient is how steep the graph is (change in y ÷ change in x), not how high it is; uphill left to right is positive."
      },
      {
        "misconceptionId": "G7-GRADIENT:d20-D",
        "description": "Chose \\(y = −9x + 9\\)",
        "rootCause": "Gradient of a Graph Misread — Used the fall of \\(9\\) from \\(x = −2\\) to \\(x = 1\\) as the gradient without dividing by the \\(3\\) steps of \\(x\\); the fall for each \\(1\\) of \\(x\\) is \\(9 ÷ 3 = 3\\).",
        "remediation": "The gradient is how steep the graph is (change in y ÷ change in x), not how high it is; uphill left to right is positive."
      }
    ]
  },
  {
    "itemId": "d21",
    "order": 21,
    "cluster": "C2",
    "clusterName": "The nth term",
    "question": "Tiles in patterns \\(1\\), \\(2\\), \\(3\\): \\(7\\), \\(11\\), \\(15\\). Which pattern needs \\(483\\) tiles?",
    "options": [
      {
        "text": "the 479th pattern",
        "correct": false,
        "feedback": "Chose the 479th pattern. Wrote the rule as \\(n + 4\\), adding the difference to \\(n\\), and solved \\(n + 4 = 483\\) to get \\(479\\). But \\(n + 4\\) gives \\(5\\) at \\(n = 1\\), not \\(7\\); the rule is \\(4n + 3\\).",
        "misconceptionId": "G7-NTHRULE:d21-A"
      },
      {
        "text": "the 120th pattern",
        "correct": true,
        "feedback": "Correct. The difference is \\(4\\) and \\(7 − 4 = 3\\), so the rule is \\(4n + 3\\). Then \\(4n = 483 − 3 = 480\\), and \\(n = 480 ÷ 4 = 120\\)."
      },
      {
        "text": "the 119th pattern",
        "correct": false,
        "feedback": "Chose the 119th pattern. Used the first term \\(7\\) as the constant, \\(4n + 7 = 483\\), so \\(4n = 476\\) and \\(n = 119\\). But \\(4n + 7\\) gives \\(11\\) at \\(n = 1\\), not \\(7\\); the constant is \\(7 − 4 = 3\\).",
        "misconceptionId": "G7-NTHRULE:d21-C"
      },
      {
        "text": "the 480th pattern",
        "correct": false,
        "feedback": "Chose the 480th pattern. Took \\(3\\) away, \\(483 − 3 = 480\\), and gave \\(480\\) as the pattern number, skipping the divide by \\(4\\). Dividing gives \\(480 ÷ 4 = 120\\).",
        "misconceptionId": "G7-POSITION:d21-D"
      }
    ],
    "backward": "No Stage 7 source covers the nth term of a pattern and the pattern with a given count; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-NTHRULE:d21-A",
        "description": "Chose the 479th pattern",
        "rootCause": "Nth Rule Built Wrongly (Starting Value Missed) — Wrote the rule as \\(n + 4\\), adding the difference to \\(n\\), and solved \\(n + 4 = 483\\) to get \\(479\\).",
        "remediation": "But \\(n + 4\\) gives \\(5\\) at \\(n = 1\\), not \\(7\\); the rule is \\(4n + 3\\)."
      },
      {
        "misconceptionId": "G7-NTHRULE:d21-C",
        "description": "Chose the 119th pattern",
        "rootCause": "Nth Rule Built Wrongly (Starting Value Missed) — Used the first term \\(7\\) as the constant, \\(4n + 7 = 483\\), so \\(4n = 476\\) and \\(n = 119\\).",
        "remediation": "But \\(4n + 7\\) gives \\(11\\) at \\(n = 1\\), not \\(7\\); the constant is \\(7 − 4 = 3\\)."
      },
      {
        "misconceptionId": "G7-POSITION:d21-D",
        "description": "Chose the 480th pattern",
        "rootCause": "Position and Value Mixed Up (Nth Rule) — Took \\(3\\) away, \\(483 − 3 = 480\\), and gave \\(480\\) as the pattern number, skipping the divide by \\(4\\).",
        "remediation": "Dividing gives \\(480 ÷ 4 = 120\\)."
      }
    ]
  },
  {
    "itemId": "d22",
    "order": 22,
    "cluster": "C5",
    "clusterName": "Straight-line graphs",
    "question": "Which line is parallel to line L and crosses the \\(y\\) axis at \\(4\\)?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 404 404\" width=\"404\" height=\"404\" role=\"img\" aria-label=\"A coordinate grid with x from −6 to 6 and y from −6 to 6; a straight line labelled line L passes through (−2, 5) and (2, −3).\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with x from −6 to 6 and y from −6 to 6; a straight line labelled line L passes through (−2, 5) and (2, −3).</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"34\" x2=\"118\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"34\" x2=\"146\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"34\" x2=\"174\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"34\" x2=\"202\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"230\" y1=\"34\" x2=\"230\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"258\" y1=\"34\" x2=\"258\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"286\" y1=\"34\" x2=\"286\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"314\" y1=\"34\" x2=\"314\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"342\" y1=\"34\" x2=\"342\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"370\" y1=\"34\" x2=\"370\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"370\" x2=\"370\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"342\" x2=\"370\" y2=\"342\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"314\" x2=\"370\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"286\" x2=\"370\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"258\" x2=\"370\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"230\" x2=\"370\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"202\" x2=\"370\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"174\" x2=\"370\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"146\" x2=\"370\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"370\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"370\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"370\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"370\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"202\" x2=\"382\" y2=\"202\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"388,202 379,197 379,207\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"202\" y1=\"380\" x2=\"202\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"202,16 197,25 207,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"386\" y=\"222\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">x</text>\n<text class=\"axis-name\" x=\"212\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">y</text>\n<text class=\"xt\" x=\"34\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−6</text>\n<text class=\"xt\" x=\"62\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−5</text>\n<text class=\"xt\" x=\"90\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−4</text>\n<text class=\"xt\" x=\"118\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−3</text>\n<text class=\"xt\" x=\"146\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"xt\" x=\"174\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"xt\" x=\"230\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"258\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"286\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"xt\" x=\"314\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"xt\" x=\"342\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"xt\" x=\"370\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"yt\" x=\"197\" y=\"374\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−6</text>\n<text class=\"yt\" x=\"197\" y=\"346\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−5</text>\n<text class=\"yt\" x=\"197\" y=\"318\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−4</text>\n<text class=\"yt\" x=\"197\" y=\"290\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−3</text>\n<text class=\"yt\" x=\"197\" y=\"262\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"yt\" x=\"197\" y=\"234\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"yt\" x=\"197\" y=\"178\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"yt\" x=\"197\" y=\"150\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"197\" y=\"122\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"yt\" x=\"197\" y=\"94\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"197\" y=\"66\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"yt\" x=\"197\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"origin\" x=\"197\" y=\"217\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<line class=\"line\" x1=\"132\" y1=\"34\" x2=\"300\" y2=\"370\" stroke=\"#1d4ed8\" stroke-width=\"2.5\"/>\n<text class=\"line-label\" x=\"306\" y=\"364\" text-anchor=\"start\" font-size=\"14\" font-weight=\"bold\" fill=\"#1d4ed8\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">line L</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(y = −2x + 4\\)",
        "correct": true,
        "feedback": "Correct. Line L has rise \\(−3 − 5 = −8\\) and run \\(2 − (−2) = 4\\), so gradient \\(−2\\); a parallel line with intercept \\(4\\) is \\(y = −2x + 4\\)."
      },
      {
        "text": "\\(y = −4x + 2\\)",
        "correct": false,
        "feedback": "Chose \\(y = −4x + 2\\). Swapped the gradient and the intercept, writing \\(−4x + 2\\); the gradient is \\(−2\\) and the intercept is \\(4\\).",
        "misconceptionId": "G7-GRADIENT:d22-B"
      },
      {
        "text": "\\(y = −2x + 1\\)",
        "correct": false,
        "feedback": "Chose \\(y = −2x + 1\\). Kept line L's own intercept, \\(1\\), so this is line L itself; the new line must cross the \\(y\\) axis at \\(4\\).",
        "misconceptionId": "G7-INTERCEPT:d22-C"
      },
      {
        "text": "\\(y = 2x + 4\\)",
        "correct": false,
        "feedback": "Chose \\(y = 2x + 4\\). Dropped the minus sign on the gradient, writing \\(2x\\); line L falls from (\\(−2\\), \\(5\\)) to (\\(2\\), \\(−3\\)), so the gradient is \\(−2\\).",
        "misconceptionId": "G7-GRADIENT:d22-D"
      }
    ],
    "backward": "No Stage 7 source covers finding a line parallel to a line in a picture; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-GRADIENT:d22-B",
        "description": "Chose \\(y = −4x + 2\\)",
        "rootCause": "Gradient of a Graph Misread — Swapped the gradient and the intercept, writing \\(−4x + 2\\); the gradient is \\(−2\\) and the intercept is \\(4\\).",
        "remediation": "The gradient is how steep the graph is (change in y ÷ change in x), not how high it is; uphill left to right is positive."
      },
      {
        "misconceptionId": "G7-INTERCEPT:d22-C",
        "description": "Chose \\(y = −2x + 1\\)",
        "rootCause": "Axis Crossing Taken for the Point Asked For — Kept line L's own intercept, \\(1\\), so this is line L itself; the new line must cross the \\(y\\) axis at \\(4\\).",
        "remediation": "An axis crossing is where the other coordinate is 0; check whether the question wants that point or a different one on the curve."
      },
      {
        "misconceptionId": "G7-GRADIENT:d22-D",
        "description": "Chose \\(y = 2x + 4\\)",
        "rootCause": "Gradient of a Graph Misread — Dropped the minus sign on the gradient, writing \\(2x\\); line L falls from (\\(−2\\), \\(5\\)) to (\\(2\\), \\(−3\\)), so the gradient is \\(−2\\).",
        "remediation": "The gradient is how steep the graph is (change in y ÷ change in x), not how high it is; uphill left to right is positive."
      }
    ]
  },
  {
    "itemId": "d23",
    "order": 23,
    "cluster": "C3",
    "clusterName": "Functions",
    "question": "Bus: ₹ \\(10\\) plus ₹ \\(2\\) per km, then ₹ \\(20\\) off. Fare ₹ \\(320\\); distance ☐ km.",
    "options": [
      {
        "text": "\\(175\\) km",
        "correct": false,
        "feedback": "Chose \\(175\\) km. Added the ₹ \\(10\\) start instead of subtracting it: \\(340 + 10 = 350\\), then \\(350 ÷ 2 = 175\\). The start is taken off: \\(340 − 10 = 330\\).",
        "misconceptionId": "G7-OPSWAP:d23-A"
      },
      {
        "text": "\\(155\\) km",
        "correct": false,
        "feedback": "Chose \\(155\\) km. Took the ₹ \\(10\\) off ₹ \\(320\\) and divided by \\(2\\): \\(310 ÷ 2 = 155\\); but the ₹ \\(20\\) discount was never added back, so the fare before discount is \\(340\\).",
        "misconceptionId": "G7-INCOMPLETE:d23-B"
      },
      {
        "text": "\\(165\\) km",
        "correct": true,
        "feedback": "Correct. Undo the ₹ \\(20\\) off: \\(320 + 20 = 340\\); undo the ₹ \\(10\\) start: \\(340 − 10 = 330\\); divide by \\(2\\): \\(330 ÷ 2 = 165\\) km."
      },
      {
        "text": "\\(145\\) km",
        "correct": false,
        "feedback": "Chose \\(145\\) km. Subtracted the ₹ \\(20\\) discount again instead of adding it back: \\(320 − 20 − 10 = 290\\), \\(290 ÷ 2 = 145\\). Adding it back gives \\(340\\).",
        "misconceptionId": "G7-OPSWAP:d23-D"
      }
    ],
    "backward": "No Stage 7 source covers a fare situation as a function and working back to the distance; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-OPSWAP:d23-A",
        "description": "Chose \\(175\\) km",
        "rootCause": "Wrong Operation Substituted — Added the ₹ \\(10\\) start instead of subtracting it: \\(340 + 10 = 350\\), then \\(350 ÷ 2 = 175\\).",
        "remediation": "The start is taken off: \\(340 − 10 = 330\\)."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:d23-B",
        "description": "Chose \\(155\\) km",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Took the ₹ \\(10\\) off ₹ \\(320\\) and divided by \\(2\\): \\(310 ÷ 2 = 155\\); but the ₹ \\(20\\) discount was never added back, so the fare before discount is \\(340\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G7-OPSWAP:d23-D",
        "description": "Chose \\(145\\) km",
        "rootCause": "Wrong Operation Substituted — Subtracted the ₹ \\(20\\) discount again instead of adding it back: \\(320 − 20 − 10 = 290\\), \\(290 ÷ 2 = 145\\).",
        "remediation": "Adding it back gives \\(340\\)."
      }
    ]
  },
  {
    "itemId": "d24",
    "order": 24,
    "cluster": "C6",
    "clusterName": "Interpreting graphs",
    "question": "Which step is first wrong? Meeting point of \\(y = 2x + 1\\); \\(y = 3x − 2\\). Step 1: At \\(x = 3\\), \\(2x + 1 = 7\\). Step 2: At \\(x = 3\\), \\(3x − 2 = 7\\). Step 3: Both give \\(7\\), so the lines meet where \\(x = 3\\). Step 4: So the meeting point is (\\(3\\), \\(3\\)).",
    "options": [
      {
        "text": "Step 1: At \\(x = 3\\), \\(2x + 1 = 7\\)",
        "correct": false,
        "feedback": "Chose Step 1: At \\(x = 3\\), \\(2x + 1 = 7\\). Added instead of multiplying, \\(2 + 3 + 1 = 6\\), and doubted the line; \\(2 × 3 = 6\\) and \\(6 + 1 = 7\\), so the step is right.",
        "misconceptionId": "G7-OPSWAP:d24-A"
      },
      {
        "text": "Step 2: At \\(x = 3\\), \\(3x − 2 = 7\\)",
        "correct": false,
        "feedback": "Chose Step 2: At \\(x = 3\\), \\(3x − 2 = 7\\). Took the \\(2\\) away before multiplying, \\(3 − 2 = 1\\) and \\(1 × 3 = 3\\), and doubted the line; \\(3 × 3 = 9\\) and \\(9 − 2 = 7\\), so the step is right.",
        "misconceptionId": "G7-REARRANGE:d24-B"
      },
      {
        "text": "Step 3: Both give \\(7\\), so the lines meet where \\(x = 3\\)",
        "correct": false,
        "feedback": "Chose Step 3: Both give \\(7\\), so the lines meet where \\(x = 3\\). Thought the lines should meet where \\(x = 7\\) because both values are \\(7\\); the input that gave both \\(7\\) is \\(x = 3\\), so the step is right.",
        "misconceptionId": "G7-STEP:d24-C"
      },
      {
        "text": "Step 4: So the meeting point is (\\(3\\), \\(3\\))",
        "correct": true,
        "feedback": "Correct. The meeting point needs both coordinates: \\(x = 3\\) and \\(y = 7\\), so (\\(3\\), \\(7\\)), not (\\(3\\), \\(3\\)); at \\(x = 3\\) both rules give \\(7\\)."
      }
    ],
    "backward": "No Stage 7 source covers finding the first wrong step in reading where two lines meet; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-OPSWAP:d24-A",
        "description": "Chose Step 1: At \\(x = 3\\), \\(2x + 1 = 7\\)",
        "rootCause": "Wrong Operation Substituted — Added instead of multiplying, \\(2 + 3 + 1 = 6\\), and doubted the line; \\(2 × 3 = 6\\) and \\(6 + 1 = 7\\), so the step is right.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G7-REARRANGE:d24-B",
        "description": "Chose Step 2: At \\(x = 3\\), \\(3x − 2 = 7\\)",
        "rootCause": "Inverse Operations Applied in Wrong Order — Took the \\(2\\) away before multiplying, \\(3 − 2 = 1\\) and \\(1 × 3 = 3\\), and doubted the line; \\(3 × 3 = 9\\) and \\(9 − 2 = 7\\), so the step is right.",
        "remediation": "To change the subject, undo the operations in reverse order, doing the same to both sides each time."
      },
      {
        "misconceptionId": "G7-STEP:d24-C",
        "description": "Chose Step 3: Both give \\(7\\), so the lines meet where \\(x = 3\\)",
        "rootCause": "Error Location Misidentified — Thought the lines should meet where \\(x = 7\\) because both values are \\(7\\); the input that gave both \\(7\\) is \\(x = 3\\), so the step is right.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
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
    "question": "Readings \\(−18.5\\), \\(−14\\), \\(−9.5\\), \\(−5\\) keep rising by the same amount. First reading above \\(40\\)?",
    "options": [
      {
        "text": "\\(40\\)",
        "correct": false,
        "feedback": "Chose \\(40\\). Counted \\(13\\) steps from the start \\((−18.5 + 58.5 = 40)\\) and called that a reading above \\(40\\); it only equals \\(40\\), so one more step is needed, giving \\(44.5\\).",
        "misconceptionId": "G7-SOLVEEND:r1-A"
      },
      {
        "text": "\\(41\\)",
        "correct": false,
        "feedback": "Chose \\(41\\). Ignored the minus sign on \\(−18.5\\), working from \\(18.5\\) with steps of \\(4.5\\) \\((18.5 + 22.5 = 41)\\); the readings start below zero, so \\(14\\) steps give \\(−18.5 + 63 = 44.5\\).",
        "misconceptionId": "G7-SIGN:r1-B"
      },
      {
        "text": "\\(35.5\\)",
        "correct": false,
        "feedback": "Chose \\(35.5\\). Stopped at the last reading below \\(40\\) (\\(12\\) steps: \\(−18.5 + 54 = 35.5\\)) and skipped the reading of exactly \\(40\\); the first reading above \\(40\\) comes after \\(14\\) steps, \\(44.5\\).",
        "misconceptionId": "G7-POSITION:r1-C"
      },
      {
        "text": "\\(44.5\\)",
        "correct": true,
        "feedback": "Correct. The step is \\(−14 − (−18.5) = 4.5\\). After \\(13\\) steps the reading is \\(−18.5 + 58.5 = 40\\), which is not above \\(40\\); after \\(14\\) steps it is \\(−18.5 + 63 = 44.5\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the first term of a decimal sequence past a target.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-SOLVEEND:r1-A",
        "description": "Chose \\(40\\)",
        "rootCause": "Equation Solving Stopped Early (Last Step Skipped) — Counted \\(13\\) steps from the start \\((−18.5 + 58.5 = 40)\\) and called that a reading above \\(40\\); it only equals \\(40\\), so one more step is needed, giving \\(44.5\\).",
        "remediation": "Keep going until the letter stands alone: 4p = 36 still needs dividing by 4. Then substitute back to check."
      },
      {
        "misconceptionId": "G7-SIGN:r1-B",
        "description": "Chose \\(41\\)",
        "rootCause": "Sign Error (Negative Numbers) — Ignored the minus sign on \\(−18.5\\), working from \\(18.5\\) with steps of \\(4.5\\) \\((18.5 + 22.5 = 41)\\); the readings start below zero, so \\(14\\) steps give \\(−18.5 + 63 = 44.5\\).",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G7-POSITION:r1-C",
        "description": "Chose \\(35.5\\)",
        "rootCause": "Position and Value Mixed Up (Nth Rule) — Stopped at the last reading below \\(40\\) (\\(12\\) steps: \\(−18.5 + 54 = 35.5\\)) and skipped the reading of exactly \\(40\\); the first reading above \\(40\\) comes after \\(14\\) steps, \\(44.5\\).",
        "remediation": "The position n says where a term is; the term is its value. To find which term has a value, solve the nth-term rule for n, and check by substituting."
      }
    ]
  },
  {
    "itemId": "r2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Tables of values and coordinates",
    "question": "Points A, B and C lie on one line. Which rule fits them?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 404 628\" width=\"404\" height=\"628\" role=\"img\" aria-label=\"A coordinate grid with x from −6 to 6 and y from −10 to 10; point A at (−1, 10); point B at (1, 2); point C at (2, −2).\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with x from −6 to 6 and y from −10 to 10; point A at (−1, 10); point B at (1, 2); point C at (2, −2).</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"594\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"594\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"594\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"34\" x2=\"118\" y2=\"594\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"34\" x2=\"146\" y2=\"594\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"34\" x2=\"174\" y2=\"594\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"34\" x2=\"202\" y2=\"594\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"230\" y1=\"34\" x2=\"230\" y2=\"594\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"258\" y1=\"34\" x2=\"258\" y2=\"594\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"286\" y1=\"34\" x2=\"286\" y2=\"594\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"314\" y1=\"34\" x2=\"314\" y2=\"594\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"342\" y1=\"34\" x2=\"342\" y2=\"594\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"370\" y1=\"34\" x2=\"370\" y2=\"594\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"594\" x2=\"370\" y2=\"594\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"566\" x2=\"370\" y2=\"566\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"538\" x2=\"370\" y2=\"538\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"510\" x2=\"370\" y2=\"510\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"482\" x2=\"370\" y2=\"482\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"454\" x2=\"370\" y2=\"454\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"426\" x2=\"370\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"398\" x2=\"370\" y2=\"398\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"370\" x2=\"370\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"342\" x2=\"370\" y2=\"342\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"314\" x2=\"370\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"286\" x2=\"370\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"258\" x2=\"370\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"230\" x2=\"370\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"202\" x2=\"370\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"174\" x2=\"370\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"146\" x2=\"370\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"370\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"370\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"370\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"370\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"314\" x2=\"382\" y2=\"314\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"388,314 379,309 379,319\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"202\" y1=\"604\" x2=\"202\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"202,16 197,25 207,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"386\" y=\"334\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">x</text>\n<text class=\"axis-name\" x=\"212\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">y</text>\n<text class=\"xt\" x=\"34\" y=\"329\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−6</text>\n<text class=\"xt\" x=\"62\" y=\"329\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−5</text>\n<text class=\"xt\" x=\"90\" y=\"329\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−4</text>\n<text class=\"xt\" x=\"118\" y=\"329\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−3</text>\n<text class=\"xt\" x=\"146\" y=\"329\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"xt\" x=\"174\" y=\"329\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"xt\" x=\"230\" y=\"329\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"258\" y=\"329\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"286\" y=\"329\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"xt\" x=\"314\" y=\"329\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"xt\" x=\"342\" y=\"329\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"xt\" x=\"370\" y=\"329\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"yt\" x=\"197\" y=\"598\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−10</text>\n<text class=\"yt\" x=\"197\" y=\"570\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−9</text>\n<text class=\"yt\" x=\"197\" y=\"542\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−8</text>\n<text class=\"yt\" x=\"197\" y=\"514\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−7</text>\n<text class=\"yt\" x=\"197\" y=\"486\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−6</text>\n<text class=\"yt\" x=\"197\" y=\"458\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−5</text>\n<text class=\"yt\" x=\"197\" y=\"430\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−4</text>\n<text class=\"yt\" x=\"197\" y=\"402\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−3</text>\n<text class=\"yt\" x=\"197\" y=\"374\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"yt\" x=\"197\" y=\"346\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"yt\" x=\"197\" y=\"290\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"yt\" x=\"197\" y=\"262\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"197\" y=\"234\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"yt\" x=\"197\" y=\"206\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"197\" y=\"178\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"yt\" x=\"197\" y=\"150\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"yt\" x=\"197\" y=\"122\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"yt\" x=\"197\" y=\"94\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"yt\" x=\"197\" y=\"66\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">9</text>\n<text class=\"yt\" x=\"197\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">10</text>\n<text class=\"origin\" x=\"197\" y=\"329\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<circle class=\"pt\" id=\"pt-A\" cx=\"174\" cy=\"34\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"166\" y=\"39\" text-anchor=\"end\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">A</text>\n<circle class=\"pt\" id=\"pt-B\" cx=\"230\" cy=\"258\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"237\" y=\"250\" text-anchor=\"start\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">B</text>\n<circle class=\"pt\" id=\"pt-C\" cx=\"258\" cy=\"370\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"265\" y=\"362\" text-anchor=\"start\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">C</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(y = 6x − 4\\)",
        "correct": false,
        "feedback": "Chose \\(y = 6x − 4\\). Swapped the gradient and the intercept, so the \\(−4\\) and the \\(6\\) changed places; the gradient is \\(−4\\) and the intercept is \\(6\\).",
        "misconceptionId": "G7-GRADIENT:r2-A"
      },
      {
        "text": "\\(y = −4x + 6\\)",
        "correct": true,
        "feedback": "Correct. \\(y\\) falls \\(12\\) as \\(x\\) rises \\(3\\), so the gradient is \\(−4\\); \\(−4 × 1 + 6 = 2\\), which is point B, so the intercept is \\(6\\) and the rule is \\(y = −4x + 6\\)."
      },
      {
        "text": "\\(y = 4x + 6\\)",
        "correct": false,
        "feedback": "Chose \\(y = 4x + 6\\). Found the intercept \\(6\\) but read the falling points as rising; \\(y\\) goes from \\(10\\) to \\(2\\) as \\(x\\) goes from \\(−1\\) to \\(1\\), so the gradient is \\(−4\\).",
        "misconceptionId": "G7-GRADIENT:r2-C"
      },
      {
        "text": "\\(y = −4x − 6\\)",
        "correct": false,
        "feedback": "Chose \\(y = −4x − 6\\). Gave the intercept the same minus sign as the gradient; the rule must give \\(y = 2\\) at \\(x = 1\\), and \\(−4 × 1 + 6 = 2\\), so the intercept is positive \\(6\\).",
        "misconceptionId": "G7-GRADIENT:r2-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the rule from points.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-GRADIENT:r2-A",
        "description": "Chose \\(y = 6x − 4\\)",
        "rootCause": "Gradient of a Graph Misread — Swapped the gradient and the intercept, so the \\(−4\\) and the \\(6\\) changed places; the gradient is \\(−4\\) and the intercept is \\(6\\).",
        "remediation": "The gradient is how steep the graph is (change in y ÷ change in x), not how high it is; uphill left to right is positive."
      },
      {
        "misconceptionId": "G7-GRADIENT:r2-C",
        "description": "Chose \\(y = 4x + 6\\)",
        "rootCause": "Gradient of a Graph Misread — Found the intercept \\(6\\) but read the falling points as rising; \\(y\\) goes from \\(10\\) to \\(2\\) as \\(x\\) goes from \\(−1\\) to \\(1\\), so the gradient is \\(−4\\).",
        "remediation": "The gradient is how steep the graph is (change in y ÷ change in x), not how high it is; uphill left to right is positive."
      },
      {
        "misconceptionId": "G7-GRADIENT:r2-D",
        "description": "Chose \\(y = −4x − 6\\)",
        "rootCause": "Gradient of a Graph Misread — Gave the intercept the same minus sign as the gradient; the rule must give \\(y = 2\\) at \\(x = 1\\), and \\(−4 × 1 + 6 = 2\\), so the intercept is positive \\(6\\).",
        "remediation": "The gradient is how steep the graph is (change in y ÷ change in x), not how high it is; uphill left to right is positive."
      }
    ]
  },
  {
    "itemId": "r3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "The nth term",
    "question": "Matches for each row are in the table. Which row needs \\(513\\) matches? Table: (\\(1\\), \\(9\\)), (\\(2\\), \\(15\\)), (\\(3\\), \\(21\\))",
    "options": [
      {
        "text": "the 84th row",
        "correct": false,
        "feedback": "Chose the 84th row. Counted the steps of \\(6\\) from the first row, \\((513 − 9) ÷ 6 = 84\\), and gave \\(84\\) as the row number. The \\(9\\) is row \\(1\\) itself, so one more is needed: row \\(85\\).",
        "misconceptionId": "G7-POSITION:r3-A"
      },
      {
        "text": "the 86th row",
        "correct": false,
        "feedback": "Chose the 86th row. Added the \\(3\\) instead of taking it away: \\(513 + 3 = 516\\) and \\(516 ÷ 6 = 86\\). Undoing an add of \\(3\\) means taking \\(3\\) away: \\(513 − 3 = 510\\) and \\(510 ÷ 6 = 85\\).",
        "misconceptionId": "G7-OPSWAP:r3-B"
      },
      {
        "text": "the 85th row",
        "correct": true,
        "feedback": "Correct. The difference is \\(6\\) and \\(9 − 6 = 3\\), so the rule is \\(6n + 3\\). Then \\(6n = 513 − 3 = 510\\), and \\(n = 510 ÷ 6 = 85\\)."
      },
      {
        "text": "the 510th row",
        "correct": false,
        "feedback": "Chose the 510th row. Took \\(3\\) away, \\(513 − 3 = 510\\), and gave \\(510\\) as the row, skipping the divide by \\(6\\). Dividing gives \\(510 ÷ 6 = 85\\).",
        "misconceptionId": "G7-POSITION:r3-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the nth term of a pattern and the pattern with a given count, from a table.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-POSITION:r3-A",
        "description": "Chose the 84th row",
        "rootCause": "Position and Value Mixed Up (Nth Rule) — Counted the steps of \\(6\\) from the first row, \\((513 − 9) ÷ 6 = 84\\), and gave \\(84\\) as the row number.",
        "remediation": "The \\(9\\) is row \\(1\\) itself, so one more is needed: row \\(85\\)."
      },
      {
        "misconceptionId": "G7-OPSWAP:r3-B",
        "description": "Chose the 86th row",
        "rootCause": "Wrong Operation Substituted — Added the \\(3\\) instead of taking it away: \\(513 + 3 = 516\\) and \\(516 ÷ 6 = 86\\).",
        "remediation": "Undoing an add of \\(3\\) means taking \\(3\\) away: \\(513 − 3 = 510\\) and \\(510 ÷ 6 = 85\\)."
      },
      {
        "misconceptionId": "G7-POSITION:r3-D",
        "description": "Chose the 510th row",
        "rootCause": "Position and Value Mixed Up (Nth Rule) — Took \\(3\\) away, \\(513 − 3 = 510\\), and gave \\(510\\) as the row, skipping the divide by \\(6\\).",
        "remediation": "Dividing gives \\(510 ÷ 6 = 85\\)."
      }
    ]
  },
  {
    "itemId": "r4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Straight-line graphs",
    "question": "Line L passes through (\\(1\\), \\(7\\)) and (\\(3\\), \\(1\\)). Which parallel line has intercept \\(−6\\)?",
    "options": [
      {
        "text": "\\(y = −3x − 6\\)",
        "correct": true,
        "feedback": "Correct. The rise is \\(1 − 7 = −6\\) and the run is \\(3 − 1 = 2\\), so the gradient is \\(−6 ÷ 2 = −3\\); with intercept \\(−6\\) the line is \\(y = −3x − 6\\)."
      },
      {
        "text": "\\(y = 3x − 6\\)",
        "correct": false,
        "feedback": "Chose \\(y = 3x − 6\\). Dropped the minus sign on the gradient, writing \\(3x\\); the line through (\\(1\\), \\(7\\)) and (\\(3\\), \\(1\\)) falls, so the gradient is \\(−3\\).",
        "misconceptionId": "G7-GRADIENT:r4-B"
      },
      {
        "text": "\\(y = −3x + 6\\)",
        "correct": false,
        "feedback": "Chose \\(y = −3x + 6\\). Dropped the minus sign on the intercept, making it \\(6\\); the intercept asked for is \\(−6\\).",
        "misconceptionId": "G7-INTERCEPT:r4-C"
      },
      {
        "text": "\\(y = −2x − 6\\)",
        "correct": false,
        "feedback": "Chose \\(y = −2x − 6\\). Took the run, \\(2\\), as the size of the gradient and kept the fall's minus sign, writing \\(−2x\\); the gradient is \\(−6 ÷ 2 = −3\\).",
        "misconceptionId": "G7-GRADIENT:r4-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding a line parallel to a line through two points.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-GRADIENT:r4-B",
        "description": "Chose \\(y = 3x − 6\\)",
        "rootCause": "Gradient of a Graph Misread — Dropped the minus sign on the gradient, writing \\(3x\\); the line through (\\(1\\), \\(7\\)) and (\\(3\\), \\(1\\)) falls, so the gradient is \\(−3\\).",
        "remediation": "The gradient is how steep the graph is (change in y ÷ change in x), not how high it is; uphill left to right is positive."
      },
      {
        "misconceptionId": "G7-INTERCEPT:r4-C",
        "description": "Chose \\(y = −3x + 6\\)",
        "rootCause": "Axis Crossing Taken for the Point Asked For — Dropped the minus sign on the intercept, making it \\(6\\); the intercept asked for is \\(−6\\).",
        "remediation": "An axis crossing is where the other coordinate is 0; check whether the question wants that point or a different one on the curve."
      },
      {
        "misconceptionId": "G7-GRADIENT:r4-D",
        "description": "Chose \\(y = −2x − 6\\)",
        "rootCause": "Gradient of a Graph Misread — Took the run, \\(2\\), as the size of the gradient and kept the fall's minus sign, writing \\(−2x\\); the gradient is \\(−6 ÷ 2 = −3\\).",
        "remediation": "The gradient is how steep the graph is (change in y ÷ change in x), not how high it is; uphill left to right is positive."
      }
    ]
  },
  {
    "itemId": "r5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Functions",
    "question": "Tank: \\(30\\) litres plus \\(5\\) litres per minute, then \\(20\\) removed. Now \\(865\\) litres; minutes ☐.",
    "options": [
      {
        "text": "\\(171\\) minutes",
        "correct": true,
        "feedback": "Correct. Undo the \\(20\\) removed: \\(865 + 20 = 885\\); undo the \\(30\\) start: \\(885 − 30 = 855\\); divide by \\(5\\): \\(855 ÷ 5 = 171\\) minutes."
      },
      {
        "text": "\\(167\\) minutes",
        "correct": false,
        "feedback": "Chose \\(167\\) minutes. Took the \\(30\\) litres off \\(865\\) and divided by \\(5\\): \\(835 ÷ 5 = 167\\); the \\(20\\) litres removed were never added back.",
        "misconceptionId": "G7-OTHER:r5-B"
      },
      {
        "text": "\\(147\\) minutes",
        "correct": false,
        "feedback": "Chose \\(147\\) minutes. Divided \\(885\\) by \\(5\\) before taking off the start: \\(885 ÷ 5 = 177\\), then \\(177 − 30 = 147\\). The \\(30\\) must come off before dividing.",
        "misconceptionId": "G7-REARRANGE:r5-C"
      },
      {
        "text": "\\(177\\) minutes",
        "correct": false,
        "feedback": "Chose \\(177\\) minutes. Added the \\(20\\) litres back and divided by \\(5\\): \\(865 + 20 = 885\\), \\(885 ÷ 5 = 177\\); the \\(30\\) litres at the start were never taken off.",
        "misconceptionId": "G7-INCOMPLETE:r5-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for a situation as a function and working back to the input.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-OTHER:r5-B",
        "description": "Chose \\(167\\) minutes",
        "rootCause": "Not Yet Grouped (Grade 7) — Took the \\(30\\) litres off \\(865\\) and divided by \\(5\\): \\(835 ÷ 5 = 167\\); the \\(20\\) litres removed were never added back.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G7-REARRANGE:r5-C",
        "description": "Chose \\(147\\) minutes",
        "rootCause": "Inverse Operations Applied in Wrong Order — Divided \\(885\\) by \\(5\\) before taking off the start: \\(885 ÷ 5 = 177\\), then \\(177 − 30 = 147\\).",
        "remediation": "The \\(30\\) must come off before dividing."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:r5-D",
        "description": "Chose \\(177\\) minutes",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Added the \\(20\\) litres back and divided by \\(5\\): \\(865 + 20 = 885\\), \\(885 ÷ 5 = 177\\); the \\(30\\) litres at the start were never taken off.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "r6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Interpreting graphs",
    "question": "Which step is first wrong? Meeting point of \\(y = 40x + 20\\); \\(y = 25x + 110\\). Step 1: At \\(x = 6\\), \\(40x + 20 = 260\\). Step 2: At \\(x = 6\\), \\(25x + 110 = 260\\). Step 3: So the meeting point is (\\(6\\), \\(6\\)). Step 4: Both rules agree at \\(x = 6\\).",
    "options": [
      {
        "text": "Step 1: At \\(x = 6\\), \\(40x + 20 = 260\\)",
        "correct": false,
        "feedback": "Chose Step 1: At \\(x = 6\\), \\(40x + 20 = 260\\). Added \\(20\\) to \\(40\\) before multiplying, \\(40 + 20 = 60\\) and \\(60 × 6 = 360\\), and doubted the line; \\(40 × 6 = 240\\) and \\(240 + 20 = 260\\), so the step is right.",
        "misconceptionId": "G7-REARRANGE:r6-A"
      },
      {
        "text": "Step 3: So the meeting point is (\\(6\\), \\(6\\))",
        "correct": true,
        "feedback": "Correct. Both coordinates are needed: \\(x = 6\\) and \\(y = 260\\), so (\\(6\\), \\(260\\)), not (\\(6\\), \\(6\\)); at \\(x = 6\\) both rules give \\(260\\)."
      },
      {
        "text": "Step 2: At \\(x = 6\\), \\(25x + 110 = 260\\)",
        "correct": false,
        "feedback": "Chose Step 2: At \\(x = 6\\), \\(25x + 110 = 260\\). Multiplied \\(110\\) by \\(6\\) as well, \\(110 × 6 = 660\\), and doubted the line; \\(25 × 6 = 150\\) and \\(150 + 110 = 260\\), so the step is right.",
        "misconceptionId": "G7-STEP:r6-C"
      },
      {
        "text": "Step 4: Both rules agree at \\(x = 6\\)",
        "correct": false,
        "feedback": "Chose Step 4: Both rules agree at \\(x = 6\\). Blamed the last line for being a bare claim; both rules do give \\(260\\) at \\(x = 6\\), so they agree there, and the slip is in Step 3.",
        "misconceptionId": "G7-STEP:r6-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the first wrong step in reading where two lines meet.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-REARRANGE:r6-A",
        "description": "Chose Step 1: At \\(x = 6\\), \\(40x + 20 = 260\\)",
        "rootCause": "Inverse Operations Applied in Wrong Order — Added \\(20\\) to \\(40\\) before multiplying, \\(40 + 20 = 60\\) and \\(60 × 6 = 360\\), and doubted the line; \\(40 × 6 = 240\\) and \\(240 + 20 = 260\\), so the step is right.",
        "remediation": "To change the subject, undo the operations in reverse order, doing the same to both sides each time."
      },
      {
        "misconceptionId": "G7-STEP:r6-C",
        "description": "Chose Step 2: At \\(x = 6\\), \\(25x + 110 = 260\\)",
        "rootCause": "Error Location Misidentified — Multiplied \\(110\\) by \\(6\\) as well, \\(110 × 6 = 660\\), and doubted the line; \\(25 × 6 = 150\\) and \\(150 + 110 = 260\\), so the step is right.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G7-STEP:r6-D",
        "description": "Chose Step 4: Both rules agree at \\(x = 6\\)",
        "rootCause": "Error Location Misidentified — Blamed the last line for being a bare claim; both rules do give \\(260\\) at \\(x = 6\\), so they agree there, and the slip is in Step 3.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      }
    ]
  },
  {
    "itemId": "r7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Term-to-term rules and sequences",
    "question": "Readings drop \\(9\\) each day; day \\(5\\) reads \\(−7\\). What was day \\(1\\)?",
    "options": [
      {
        "text": "\\(36\\)",
        "correct": false,
        "feedback": "Chose \\(36\\). Found the total change over four steps \\((4 × 9 = 36)\\) but did not combine it with the \\(−7\\); adding it gives \\(−7 + 36 = 29\\).",
        "misconceptionId": "G7-OTHER:r7-A"
      },
      {
        "text": "\\(38\\)",
        "correct": false,
        "feedback": "Chose \\(38\\). Went back five steps of \\(9\\), one for each day \\((−7 + 45 = 38)\\), but day \\(5\\) is only four steps from day \\(1\\); \\(−7 + 36 = 29\\).",
        "misconceptionId": "G7-INCOMPLETE:r7-B"
      },
      {
        "text": "\\(29\\)",
        "correct": true,
        "feedback": "Correct. From day \\(1\\) to day \\(5\\) is four steps of \\(9\\), a total of \\(36\\). Working back, add \\(36\\): \\(−7 + 36 = 29\\), and \\(29 − 9 = 20\\), \\(20 − 9 = 11\\), \\(11 − 9 = 2\\), \\(2 − 9 = −7\\) checks."
      },
      {
        "text": "\\(43\\)",
        "correct": false,
        "feedback": "Chose \\(43\\). Dropped the minus sign on \\(−7\\) and added \\(7\\) to \\(36\\) \\((36 + 7 = 43)\\); the reading is below zero, so go back by \\(−7 + 36 = 29\\).",
        "misconceptionId": "G7-SIGN:r7-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for working back to the first term of a decreasing sequence.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-OTHER:r7-A",
        "description": "Chose \\(36\\)",
        "rootCause": "Not Yet Grouped (Grade 7) — Found the total change over four steps \\((4 × 9 = 36)\\) but did not combine it with the \\(−7\\); adding it gives \\(−7 + 36 = 29\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:r7-B",
        "description": "Chose \\(38\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Went back five steps of \\(9\\), one for each day \\((−7 + 45 = 38)\\), but day \\(5\\) is only four steps from day \\(1\\); \\(−7 + 36 = 29\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G7-SIGN:r7-D",
        "description": "Chose \\(43\\)",
        "rootCause": "Sign Error (Negative Numbers) — Dropped the minus sign on \\(−7\\) and added \\(7\\) to \\(36\\) \\((36 + 7 = 43)\\); the reading is below zero, so go back by \\(−7 + 36 = 29\\).",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      }
    ]
  },
  {
    "itemId": "r8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Tables of values and coordinates",
    "question": "Which equation passes through points A and B?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 404 516\" width=\"404\" height=\"516\" role=\"img\" aria-label=\"A coordinate grid with x from −6 to 6 and y from −8 to 8; point A at (−1, −7); point B at (3, 5).\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with x from −6 to 6 and y from −8 to 8; point A at (−1, −7); point B at (3, 5).</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"482\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"482\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"482\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"34\" x2=\"118\" y2=\"482\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"34\" x2=\"146\" y2=\"482\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"34\" x2=\"174\" y2=\"482\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"34\" x2=\"202\" y2=\"482\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"230\" y1=\"34\" x2=\"230\" y2=\"482\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"258\" y1=\"34\" x2=\"258\" y2=\"482\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"286\" y1=\"34\" x2=\"286\" y2=\"482\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"314\" y1=\"34\" x2=\"314\" y2=\"482\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"342\" y1=\"34\" x2=\"342\" y2=\"482\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"370\" y1=\"34\" x2=\"370\" y2=\"482\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"482\" x2=\"370\" y2=\"482\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"454\" x2=\"370\" y2=\"454\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"426\" x2=\"370\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"398\" x2=\"370\" y2=\"398\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"370\" x2=\"370\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"342\" x2=\"370\" y2=\"342\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"314\" x2=\"370\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"286\" x2=\"370\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"258\" x2=\"370\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"230\" x2=\"370\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"202\" x2=\"370\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"174\" x2=\"370\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"146\" x2=\"370\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"370\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"370\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"370\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"370\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"258\" x2=\"382\" y2=\"258\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"388,258 379,253 379,263\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"202\" y1=\"492\" x2=\"202\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"202,16 197,25 207,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"386\" y=\"278\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">x</text>\n<text class=\"axis-name\" x=\"212\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">y</text>\n<text class=\"xt\" x=\"34\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−6</text>\n<text class=\"xt\" x=\"62\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−5</text>\n<text class=\"xt\" x=\"90\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−4</text>\n<text class=\"xt\" x=\"118\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−3</text>\n<text class=\"xt\" x=\"146\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"xt\" x=\"174\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"xt\" x=\"230\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"258\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"286\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"xt\" x=\"314\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"xt\" x=\"342\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"xt\" x=\"370\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"yt\" x=\"197\" y=\"486\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−8</text>\n<text class=\"yt\" x=\"197\" y=\"458\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−7</text>\n<text class=\"yt\" x=\"197\" y=\"430\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−6</text>\n<text class=\"yt\" x=\"197\" y=\"402\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−5</text>\n<text class=\"yt\" x=\"197\" y=\"374\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−4</text>\n<text class=\"yt\" x=\"197\" y=\"346\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−3</text>\n<text class=\"yt\" x=\"197\" y=\"318\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"yt\" x=\"197\" y=\"290\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"yt\" x=\"197\" y=\"234\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"yt\" x=\"197\" y=\"206\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"197\" y=\"178\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"yt\" x=\"197\" y=\"150\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"197\" y=\"122\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"yt\" x=\"197\" y=\"94\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"yt\" x=\"197\" y=\"66\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"yt\" x=\"197\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"origin\" x=\"197\" y=\"273\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<circle class=\"pt\" id=\"pt-A\" cx=\"174\" cy=\"454\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"166\" y=\"459\" text-anchor=\"end\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">A</text>\n<circle class=\"pt\" id=\"pt-B\" cx=\"286\" cy=\"118\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"293\" y=\"110\" text-anchor=\"start\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">B</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(y = −3x − 4\\)",
        "correct": false,
        "feedback": "Chose \\(y = −3x − 4\\). Read the rising line as falling and gave the gradient a minus sign; \\(y\\) rises \\(12\\) as \\(x\\) rises \\(4\\), so at \\(x = −1\\) this rule gives \\(−1\\), not \\(−7\\).",
        "misconceptionId": "G7-GRADIENT:r8-A"
      },
      {
        "text": "\\(y = −4x + 3\\)",
        "correct": false,
        "feedback": "Chose \\(y = −4x + 3\\). Swapped the gradient and the intercept, so the \\(3\\) and the \\(−4\\) changed places; at \\(x = −1\\) this rule gives \\(7\\), not \\(−7\\).",
        "misconceptionId": "G7-GRADIENT:r8-B"
      },
      {
        "text": "\\(y = 2x − 5\\)",
        "correct": false,
        "feedback": "Chose \\(y = 2x − 5\\). Tested only point A, which it fits \\((2 × (−1) − 5 = −7)\\), and did not test point B, where \\(2 × 3 − 5 = 1\\).",
        "misconceptionId": "G7-INCOMPLETE:r8-C"
      },
      {
        "text": "\\(y = 3x − 4\\)",
        "correct": true,
        "feedback": "Correct. \\(y\\) rises \\(12\\) while \\(x\\) rises \\(4\\), so the gradient is \\(3\\); at \\(x = 3\\), \\(3 × 3 − 4 = 5\\), which is point B."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the equation through two pairs.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-GRADIENT:r8-A",
        "description": "Chose \\(y = −3x − 4\\)",
        "rootCause": "Gradient of a Graph Misread — Read the rising line as falling and gave the gradient a minus sign; \\(y\\) rises \\(12\\) as \\(x\\) rises \\(4\\), so at \\(x = −1\\) this rule gives \\(−1\\), not \\(−7\\).",
        "remediation": "The gradient is how steep the graph is (change in y ÷ change in x), not how high it is; uphill left to right is positive."
      },
      {
        "misconceptionId": "G7-GRADIENT:r8-B",
        "description": "Chose \\(y = −4x + 3\\)",
        "rootCause": "Gradient of a Graph Misread — Swapped the gradient and the intercept, so the \\(3\\) and the \\(−4\\) changed places; at \\(x = −1\\) this rule gives \\(7\\), not \\(−7\\).",
        "remediation": "The gradient is how steep the graph is (change in y ÷ change in x), not how high it is; uphill left to right is positive."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:r8-C",
        "description": "Chose \\(y = 2x − 5\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Tested only point A, which it fits \\((2 × (−1) − 5 = −7)\\), and did not test point B, where \\(2 × 3 − 5 = 1\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "r9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "The nth term",
    "question": "Row \\(n\\) seats: \\(5n + 8\\) or \\(3n + 40\\). From which row is \\(5n + 8\\) larger?",
    "options": [
      {
        "text": "from the 17th row onwards",
        "correct": true,
        "feedback": "Correct. At row \\(16\\) both give \\(88\\), so they are equal. At row \\(17\\), \\(5 × 17 + 8 = 93\\) beats \\(3 × 17 + 40 = 91\\), and the gap grows by \\(2\\) each row."
      },
      {
        "text": "from the 5th row onwards",
        "correct": false,
        "feedback": "Chose from the 5th row onwards. Added the \\(n\\) parts, \\(5n + 3n = 8n\\), instead of subtracting them, so \\(8n &gt; 32\\) gives \\(n &gt; 4\\). At the 5th row the first gives \\(5 × 5 + 8 = 33\\) and the other \\(3 × 5 + 40 = 55\\), still behind.",
        "misconceptionId": "G7-OPSWAP:r9-B"
      },
      {
        "text": "from the 16th row onwards",
        "correct": false,
        "feedback": "Chose from the 16th row onwards. Stopped at the 16th row, where the halls are level: \\(5 × 16 + 8 = 88\\) and \\(3 × 16 + 40 = 88\\). The first is larger from the 17th row: \\(93\\) against \\(91\\).",
        "misconceptionId": "G7-POSITION:r9-C"
      },
      {
        "text": "never, as \\(40\\) is more than \\(8\\)",
        "correct": false,
        "feedback": "Chose never, as \\(40\\) is more than \\(8\\). Compared only the constants, \\(40\\) against \\(8\\), and ignored the \\(n\\) parts that grow. At row \\(20\\), \\(5 × 20 + 8 = 108\\) beats \\(3 × 20 + 40 = 100\\).",
        "misconceptionId": "G7-COMPARE:r9-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for comparing two nth term rules, in a seating context.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-OPSWAP:r9-B",
        "description": "Chose from the 5th row onwards",
        "rootCause": "Wrong Operation Substituted — Added the \\(n\\) parts, \\(5n + 3n = 8n\\), instead of subtracting them, so \\(8n &gt; 32\\) gives \\(n &gt; 4\\).",
        "remediation": "At the 5th row the first gives \\(5 × 5 + 8 = 33\\) and the other \\(3 × 5 + 40 = 55\\), still behind."
      },
      {
        "misconceptionId": "G7-POSITION:r9-C",
        "description": "Chose from the 16th row onwards",
        "rootCause": "Position and Value Mixed Up (Nth Rule) — Stopped at the 16th row, where the halls are level: \\(5 × 16 + 8 = 88\\) and \\(3 × 16 + 40 = 88\\).",
        "remediation": "The first is larger from the 17th row: \\(93\\) against \\(91\\)."
      },
      {
        "misconceptionId": "G7-COMPARE:r9-D",
        "description": "Chose never, as \\(40\\) is more than \\(8\\)",
        "rootCause": "Values Not Actually Compared — Compared only the constants, \\(40\\) against \\(8\\), and ignored the \\(n\\) parts that grow.",
        "remediation": "At row \\(20\\), \\(5 × 20 + 8 = 108\\) beats \\(3 × 20 + 40 = 100\\)."
      }
    ]
  },
  {
    "itemId": "r10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Straight-line graphs",
    "question": "Which line is steeper than L, either way?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 404 404\" width=\"404\" height=\"404\" role=\"img\" aria-label=\"A coordinate grid with x from −6 to 6 and y from −6 to 6; a straight line labelled line L passes through (−3, 4) and (1, −4).\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with x from −6 to 6 and y from −6 to 6; a straight line labelled line L passes through (−3, 4) and (1, −4).</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"34\" x2=\"118\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"34\" x2=\"146\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"34\" x2=\"174\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"34\" x2=\"202\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"230\" y1=\"34\" x2=\"230\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"258\" y1=\"34\" x2=\"258\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"286\" y1=\"34\" x2=\"286\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"314\" y1=\"34\" x2=\"314\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"342\" y1=\"34\" x2=\"342\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"370\" y1=\"34\" x2=\"370\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"370\" x2=\"370\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"342\" x2=\"370\" y2=\"342\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"314\" x2=\"370\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"286\" x2=\"370\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"258\" x2=\"370\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"230\" x2=\"370\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"202\" x2=\"370\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"174\" x2=\"370\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"146\" x2=\"370\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"370\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"370\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"370\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"370\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"202\" x2=\"382\" y2=\"202\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"388,202 379,197 379,207\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"202\" y1=\"380\" x2=\"202\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"202,16 197,25 207,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"386\" y=\"222\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">x</text>\n<text class=\"axis-name\" x=\"212\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">y</text>\n<text class=\"xt\" x=\"34\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−6</text>\n<text class=\"xt\" x=\"62\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−5</text>\n<text class=\"xt\" x=\"90\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−4</text>\n<text class=\"xt\" x=\"118\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−3</text>\n<text class=\"xt\" x=\"146\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"xt\" x=\"174\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"xt\" x=\"230\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"258\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"286\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"xt\" x=\"314\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"xt\" x=\"342\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"xt\" x=\"370\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"yt\" x=\"197\" y=\"374\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−6</text>\n<text class=\"yt\" x=\"197\" y=\"346\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−5</text>\n<text class=\"yt\" x=\"197\" y=\"318\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−4</text>\n<text class=\"yt\" x=\"197\" y=\"290\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−3</text>\n<text class=\"yt\" x=\"197\" y=\"262\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"yt\" x=\"197\" y=\"234\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"yt\" x=\"197\" y=\"178\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"yt\" x=\"197\" y=\"150\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"197\" y=\"122\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"yt\" x=\"197\" y=\"94\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"197\" y=\"66\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"yt\" x=\"197\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"origin\" x=\"197\" y=\"217\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<line class=\"line\" x1=\"90\" y1=\"34\" x2=\"258\" y2=\"370\" stroke=\"#1d4ed8\" stroke-width=\"2.5\"/>\n<text class=\"line-label\" x=\"264\" y=\"364\" text-anchor=\"start\" font-size=\"14\" font-weight=\"bold\" fill=\"#1d4ed8\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">line L</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(y = −x + 7\\)",
        "correct": false,
        "feedback": "Chose \\(y = −x + 7\\). Read steeper as greater than \\(−2\\); \\(−1\\) is greater than \\(−2\\), but the gradient \\(−1\\) has size \\(1\\), less than \\(2\\).",
        "misconceptionId": "G7-GRADIENT:r10-A"
      },
      {
        "text": "\\(y = 2x + 3\\)",
        "correct": false,
        "feedback": "Chose \\(y = 2x + 3\\). Took the rising line to beat the falling line; the gradient \\(2\\) has size \\(2\\), the same as line L, not greater.",
        "misconceptionId": "G7-GRADIENT:r10-B"
      },
      {
        "text": "\\(y = 3x − 6\\)",
        "correct": true,
        "feedback": "Correct. Line L has rise \\(−4 − 4 = −8\\) and run \\(1 − (−3) = 4\\), so gradient \\(−2\\), size \\(2\\); \\(y = 3x − 6\\) has size \\(3\\), which is greater than \\(2\\)."
      },
      {
        "text": "\\(y = −2x + 9\\)",
        "correct": false,
        "feedback": "Chose \\(y = −2x + 9\\). Copied the gradient \\(−2\\) of line L, reading steeper as at least as steep; \\(y = −2x + 9\\) is parallel to line L, with the same size \\(2\\).",
        "misconceptionId": "G7-GRADIENT:r10-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for comparing the steepness of lines.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-GRADIENT:r10-A",
        "description": "Chose \\(y = −x + 7\\)",
        "rootCause": "Gradient of a Graph Misread — Read steeper as greater than \\(−2\\); \\(−1\\) is greater than \\(−2\\), but the gradient \\(−1\\) has size \\(1\\), less than \\(2\\).",
        "remediation": "The gradient is how steep the graph is (change in y ÷ change in x), not how high it is; uphill left to right is positive."
      },
      {
        "misconceptionId": "G7-GRADIENT:r10-B",
        "description": "Chose \\(y = 2x + 3\\)",
        "rootCause": "Gradient of a Graph Misread — Took the rising line to beat the falling line; the gradient \\(2\\) has size \\(2\\), the same as line L, not greater.",
        "remediation": "The gradient is how steep the graph is (change in y ÷ change in x), not how high it is; uphill left to right is positive."
      },
      {
        "misconceptionId": "G7-GRADIENT:r10-D",
        "description": "Chose \\(y = −2x + 9\\)",
        "rootCause": "Gradient of a Graph Misread — Copied the gradient \\(−2\\) of line L, reading steeper as at least as steep; \\(y = −2x + 9\\) is parallel to line L, with the same size \\(2\\).",
        "remediation": "The gradient is how steep the graph is (change in y ÷ change in x), not how high it is; uphill left to right is positive."
      }
    ]
  },
  {
    "itemId": "r11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Functions",
    "question": "A number is halved, then \\(6\\) is added, giving \\(85\\). Which number?",
    "options": [
      {
        "text": "the number \\(91\\)",
        "correct": false,
        "feedback": "Chose the number \\(91\\). Added \\(6\\) to \\(85\\) instead of subtracting it: \\(85 + 6 = 91\\), and the halving was not undone. Subtract \\(6\\) \\((79)\\), then double \\((158)\\).",
        "misconceptionId": "G7-OPSWAP:r11-A"
      },
      {
        "text": "the number \\(158\\)",
        "correct": true,
        "feedback": "Correct. Undo in reverse: \\(85 − 6 = 79\\), then double: \\(79 × 2 = 158\\); check \\(158 ÷ 2 + 6 = 85\\)."
      },
      {
        "text": "the number \\(164\\)",
        "correct": false,
        "feedback": "Chose the number \\(164\\). Doubled \\(85\\) first and then subtracted \\(6\\): \\(170 − 6 = 164\\). Undo in the reverse order: \\(85 − 6 = 79\\), then \\(79 × 2 = 158\\).",
        "misconceptionId": "G7-REARRANGE:r11-C"
      },
      {
        "text": "the number \\(79\\)",
        "correct": false,
        "feedback": "Chose the number \\(79\\). Subtracted \\(6\\) from \\(85\\) and stopped; the halving is still to be undone: \\(79 × 2 = 158\\).",
        "misconceptionId": "G7-REARRANGE:r11-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for working back from an output through a machine with a half.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-OPSWAP:r11-A",
        "description": "Chose the number \\(91\\)",
        "rootCause": "Wrong Operation Substituted — Added \\(6\\) to \\(85\\) instead of subtracting it: \\(85 + 6 = 91\\), and the halving was not undone.",
        "remediation": "Subtract \\(6\\) \\((79)\\), then double \\((158)\\)."
      },
      {
        "misconceptionId": "G7-REARRANGE:r11-C",
        "description": "Chose the number \\(164\\)",
        "rootCause": "Inverse Operations Applied in Wrong Order — Doubled \\(85\\) first and then subtracted \\(6\\): \\(170 − 6 = 164\\).",
        "remediation": "Undo in the reverse order: \\(85 − 6 = 79\\), then \\(79 × 2 = 158\\)."
      },
      {
        "misconceptionId": "G7-REARRANGE:r11-D",
        "description": "Chose the number \\(79\\)",
        "rootCause": "Inverse Operations Applied in Wrong Order — Subtracted \\(6\\) from \\(85\\) and stopped; the halving is still to be undone: \\(79 × 2 = 158\\).",
        "remediation": "To change the subject, undo the operations in reverse order, doing the same to both sides each time."
      }
    ]
  },
  {
    "itemId": "r12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Interpreting graphs",
    "question": "Two lines have gradients \\(2\\) and \\(5\\). Which statement is true?",
    "options": [
      {
        "text": "They always meet on the \\(y\\) axis",
        "correct": false,
        "feedback": "Chose They always meet on the \\(y\\) axis. Took the meeting point to be the intercept; \\(y = 2x + 1\\) and \\(y = 5x − 8\\) cut the \\(y\\) axis at \\(1\\) and \\(−8\\), and meet at (\\(3\\), \\(7\\)), off the axis.",
        "misconceptionId": "G7-INTERCEPT:r12-A"
      },
      {
        "text": "They meet only when their intercepts are equal",
        "correct": false,
        "feedback": "Chose They meet only when their intercepts are equal. Thought the lines need the same intercept to meet; \\(y = 2x + 1\\) and \\(y = 5x − 8\\) have different intercepts and still meet at (\\(3\\), \\(7\\)), since \\(2 × 3 + 1 = 7\\) and \\(5 × 3 − 8 = 7\\).",
        "misconceptionId": "G7-INTERCEPT:r12-B"
      },
      {
        "text": "They never meet, because their gradients differ",
        "correct": false,
        "feedback": "Chose They never meet, because their gradients differ. Took different gradients to mean parallel lines; parallel lines have the same gradient, and \\(2\\) and \\(5\\) are different, so the lines cross.",
        "misconceptionId": "G7-GRADIENT:r12-C"
      },
      {
        "text": "They meet at exactly one point, whatever the intercepts",
        "correct": true,
        "feedback": "Correct. Lines with different gradients are not parallel, so they cross once; \\(y = 2x + 1\\) and \\(y = 5x − 8\\) meet at (\\(3\\), \\(7\\)), where \\(2 × 3 + 1 = 7\\) and \\(5 × 3 − 8 = 7\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for deciding when two lines meet.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-INTERCEPT:r12-A",
        "description": "Chose They always meet on the \\(y\\) axis",
        "rootCause": "Axis Crossing Taken for the Point Asked For — Took the meeting point to be the intercept; \\(y = 2x + 1\\) and \\(y = 5x − 8\\) cut the \\(y\\) axis at \\(1\\) and \\(−8\\), and meet at (\\(3\\), \\(7\\)), off the axis.",
        "remediation": "An axis crossing is where the other coordinate is 0; check whether the question wants that point or a different one on the curve."
      },
      {
        "misconceptionId": "G7-INTERCEPT:r12-B",
        "description": "Chose They meet only when their intercepts are equal",
        "rootCause": "Axis Crossing Taken for the Point Asked For — Thought the lines need the same intercept to meet; \\(y = 2x + 1\\) and \\(y = 5x − 8\\) have different intercepts and still meet at (\\(3\\), \\(7\\)), since \\(2 × 3 + 1 = 7\\) and \\(5 × 3 − 8 = 7\\).",
        "remediation": "An axis crossing is where the other coordinate is 0; check whether the question wants that point or a different one on the curve."
      },
      {
        "misconceptionId": "G7-GRADIENT:r12-C",
        "description": "Chose They never meet, because their gradients differ",
        "rootCause": "Gradient of a Graph Misread — Took different gradients to mean parallel lines; parallel lines have the same gradient, and \\(2\\) and \\(5\\) are different, so the lines cross.",
        "remediation": "The gradient is how steep the graph is (change in y ÷ change in x), not how high it is; uphill left to right is positive."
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
  title: "Sequences, Functions and Graphs — Synthesis",
  subtitle: "Grade 7 · Level 3 · Synthesis",
  description: "Term-to-term rules, the nth term, function machines, tables of values and coordinates, straight-line graphs, gradient and intercept, and interpreting real-life graphs — warm-up, diagnostic, and spaced recheck for synthesis.",
  clusterNames: CLUSTER_NAMES,
  gateReviewHTML: "<p><strong>Warm-up done.</strong> This level joins ideas together: working back from an output to the input it came from, working back from a result, joining two ideas in one question, judging whether a statement is true, and finding the first wrong step in someone's working. Many join two, so write your working before you choose. It is untimed. In this chapter a sequence is a list of numbers, the letters n, x and y stand for numbers, and a point on a grid is written as a pair of numbers in brackets. Some questions show a picture of a coordinate grid. Multiplication between numbers is written × and division ÷.</p><p>You will meet all six topics, mixed together. Take your time.</p>",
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
