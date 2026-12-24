// Sequences, Functions and Graphs — Grade 7, Level 4 (Speed & Strategy).
// Warm-up, diagnostic and spaced recheck items, converted from
// ch06-sequences-functions-graphs-level-4.json (v4 text bank) by seed/tools/convertG7Json.js.
// Run with: node seed/mathSeedG7Ch6SequencesFunctionsGraphsL4.js
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const MathChapter = require('../model/MathChapter');
const MathQuestion = require('../model/MathQuestion');

const GRADE = "grade-7";
const GRADE_LABEL = "Grade 7";
const CHAPTER_SLUG = "ch-6-sequences-functions-graphs";
const CHAPTER_NAME = "Sequences, Functions and Graphs";
const LEVEL = 4;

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
    "tier": "H",
    "question": "Which rule fits \\(192\\), \\(48\\), \\(12\\), and what comes next?",
    "options": [
      {
        "text": "divide by \\(4\\); \\(3\\)",
        "correct": true,
        "feedback": "Correct. The gaps \\(144\\) and \\(36\\) differ, so test dividing: \\(192 ÷ 48 = 4\\) and \\(48 ÷ 12 = 4\\). The rule is divide by \\(4\\), and the next term is \\(12 ÷ 4 = 3\\)."
      },
      {
        "text": "subtract \\(144\\); \\(−132\\)",
        "correct": false,
        "feedback": "Chose subtract \\(144\\); \\(−132\\). Took the first gap \\((192 − 48 = 144)\\) as the rule and applied it to \\(12\\) \\((12 − 144 = −132)\\); but \\(48 − 144 = −96\\), not \\(12\\), so the rule is not subtract \\(144\\).",
        "misconceptionId": "G7-SEQSTEP:w1-B"
      },
      {
        "text": "subtract \\(36\\); \\(−24\\)",
        "correct": false,
        "feedback": "Chose subtract \\(36\\); \\(−24\\). Took the last gap \\((48 − 12 = 36)\\) as the rule and applied it \\((12 − 36 = −24)\\); but \\(192 − 36 = 156\\), not \\(48\\), so the rule is not subtract \\(36\\).",
        "misconceptionId": "G7-SEQSTEP:w1-C"
      },
      {
        "text": "divide by \\(16\\); \\(\\frac{3}{4}\\)",
        "correct": false,
        "feedback": "Chose divide by \\(16\\); \\(\\frac{3}{4}\\). Divided terms two places apart \\((192 ÷ 12 = 16)\\) as if they were neighbours and divided \\((12 ÷ 16 = \\frac{3}{4})\\); neighbours give \\(192 ÷ 48 = 4\\).",
        "misconceptionId": "G7-SEQSTEP:w1-D"
      }
    ],
    "retryHint": "Check whether the gaps are equal; if they are not, compare each term with the one before by dividing.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-SEQSTEP:w1-B",
        "description": "Chose subtract \\(144\\); \\(−132\\)",
        "rootCause": "Sequence Step Found From the Wrong Gap (Sequence Rule) — Took the first gap \\((192 − 48 = 144)\\) as the rule and applied it to \\(12\\) \\((12 − 144 = −132)\\); but \\(48 − 144 = −96\\), not \\(12\\), so the rule is not subtract \\(144\\).",
        "remediation": "The step is the gap between neighbouring terms. If the gaps are not equal, test dividing: a multiplying rule has the same ratio each time."
      },
      {
        "misconceptionId": "G7-SEQSTEP:w1-C",
        "description": "Chose subtract \\(36\\); \\(−24\\)",
        "rootCause": "Sequence Step Found From the Wrong Gap (Sequence Rule) — Took the last gap \\((48 − 12 = 36)\\) as the rule and applied it \\((12 − 36 = −24)\\); but \\(192 − 36 = 156\\), not \\(48\\), so the rule is not subtract \\(36\\).",
        "remediation": "The step is the gap between neighbouring terms. If the gaps are not equal, test dividing: a multiplying rule has the same ratio each time."
      },
      {
        "misconceptionId": "G7-SEQSTEP:w1-D",
        "description": "Chose divide by \\(16\\); \\(\\frac{3}{4}\\)",
        "rootCause": "Sequence Step Found From the Wrong Gap (Sequence Rule) — Divided terms two places apart \\((192 ÷ 12 = 16)\\) as if they were neighbours and divided \\((12 ÷ 16 = \\frac{3}{4})\\); neighbours give \\(192 ÷ 48 = 4\\).",
        "remediation": "The step is the gap between neighbouring terms. If the gaps are not equal, test dividing: a multiplying rule has the same ratio each time."
      }
    ]
  },
  {
    "itemId": "w2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Tables of values and coordinates",
    "tier": "H",
    "question": "Pairs (\\(0\\), \\(6\\)), (\\(1\\), \\(11\\)) and (\\(2\\), \\(16\\)) follow one rule. Find \\(y\\) when \\(x = 50\\).",
    "options": [
      {
        "text": "\\(250\\)",
        "correct": false,
        "feedback": "Chose \\(250\\). Found the gradient \\(5\\) and used \\(y = 5x\\), leaving out the intercept \\(6\\); \\(5 × 50 = 250\\) and the pairs show \\(y = 6\\) at \\(x = 0\\), so \\(y = 250 + 6 = 256\\).",
        "misconceptionId": "G7-GRADIENT:w2-A"
      },
      {
        "text": "\\(256\\)",
        "correct": true,
        "feedback": "Correct. \\(y\\) rises \\(5\\) for each \\(1\\) of \\(x\\) and is \\(6\\) at \\(x = 0\\), so the rule is \\(y = 5x + 6\\); at \\(x = 50\\), \\(5 × 50 + 6 = 250 + 6 = 256\\)."
      },
      {
        "text": "\\(280\\)",
        "correct": false,
        "feedback": "Chose \\(280\\). Added \\(6\\) to \\(x\\) before multiplying by \\(5\\) (\\(50 + 6 = 56\\), \\(5 × 56 = 280\\)); only \\(x\\) is multiplied, so \\(5 × 50 = 250\\) and then \\(250 + 6 = 256\\).",
        "misconceptionId": "G7-REARRANGE:w2-C"
      },
      {
        "text": "\\(244\\)",
        "correct": false,
        "feedback": "Chose \\(244\\). Took the \\(6\\) away from \\(5 × 50 = 250\\) instead of adding it \\((250 − 6 = 244)\\); the pairs show \\(y = 6\\) at \\(x = 0\\), so the rule adds \\(6\\).",
        "misconceptionId": "G7-OPSWAP:w2-D"
      }
    ],
    "retryHint": "Find how much \\(y\\) rises for each \\(1\\) of \\(x\\), find \\(y\\) when \\(x = 0\\), then put \\(50\\) into the rule.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-GRADIENT:w2-A",
        "description": "Chose \\(250\\)",
        "rootCause": "Gradient of a Graph Misread — Found the gradient \\(5\\) and used \\(y = 5x\\), leaving out the intercept \\(6\\); \\(5 × 50 = 250\\) and the pairs show \\(y = 6\\) at \\(x = 0\\), so \\(y = 250 + 6 = 256\\).",
        "remediation": "The gradient is how steep the graph is (change in y ÷ change in x), not how high it is; uphill left to right is positive."
      },
      {
        "misconceptionId": "G7-REARRANGE:w2-C",
        "description": "Chose \\(280\\)",
        "rootCause": "Inverse Operations Applied in Wrong Order — Added \\(6\\) to \\(x\\) before multiplying by \\(5\\) (\\(50 + 6 = 56\\), \\(5 × 56 = 280\\)); only \\(x\\) is multiplied, so \\(5 × 50 = 250\\) and then \\(250 + 6 = 256\\).",
        "remediation": "To change the subject, undo the operations in reverse order, doing the same to both sides each time."
      },
      {
        "misconceptionId": "G7-OPSWAP:w2-D",
        "description": "Chose \\(244\\)",
        "rootCause": "Wrong Operation Substituted — Took the \\(6\\) away from \\(5 × 50 = 250\\) instead of adding it \\((250 − 6 = 244)\\); the pairs show \\(y = 6\\) at \\(x = 0\\), so the rule adds \\(6\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "w3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "The nth term",
    "tier": "C",
    "question": "In \\(6n − 3\\), which term equals \\(105\\)?",
    "options": [
      {
        "text": "the 17th term",
        "correct": false,
        "feedback": "Chose the 17th term. Took \\(3\\) away from \\(105\\) instead of adding it: \\(105 − 3 = 102\\) and \\(102 ÷ 6 = 17\\). Undoing a take away of \\(3\\) means adding \\(3\\): \\(105 + 3 = 108\\) and \\(108 ÷ 6 = 18\\).",
        "misconceptionId": "G7-OPSWAP:w3-A"
      },
      {
        "text": "the 108th term",
        "correct": false,
        "feedback": "Chose the 108th term. Added the \\(3\\) to reach \\(108\\) and gave \\(108\\) as the position, skipping the divide by \\(6\\). Dividing gives \\(108 ÷ 6 = 18\\).",
        "misconceptionId": "G7-POSITION:w3-B"
      },
      {
        "text": "the 18th term",
        "correct": true,
        "feedback": "Correct. Solve \\(6n − 3 = 105\\): \\(105 + 3 = 108\\), and \\(108 ÷ 6 = 18\\), so it is the 18th term."
      },
      {
        "text": "the 105th term",
        "correct": false,
        "feedback": "Chose the 105th term. Gave the number \\(105\\) as the position, but \\(105\\) is the term. Check: \\(6 × 105 − 3 = 627\\), so the 105th term is not \\(105\\).",
        "misconceptionId": "G7-POSITION:w3-D"
      }
    ],
    "retryHint": "Undo the subtract \\(3\\) first, then undo the multiplying by \\(6\\).",
    "backward": "No Stage 7 source covers finding which term has a given value from the nth term; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-OPSWAP:w3-A",
        "description": "Chose the 17th term",
        "rootCause": "Wrong Operation Substituted — Took \\(3\\) away from \\(105\\) instead of adding it: \\(105 − 3 = 102\\) and \\(102 ÷ 6 = 17\\).",
        "remediation": "Undoing a take away of \\(3\\) means adding \\(3\\): \\(105 + 3 = 108\\) and \\(108 ÷ 6 = 18\\)."
      },
      {
        "misconceptionId": "G7-POSITION:w3-B",
        "description": "Chose the 108th term",
        "rootCause": "Position and Value Mixed Up (Nth Rule) — Added the \\(3\\) to reach \\(108\\) and gave \\(108\\) as the position, skipping the divide by \\(6\\).",
        "remediation": "Dividing gives \\(108 ÷ 6 = 18\\)."
      },
      {
        "misconceptionId": "G7-POSITION:w3-D",
        "description": "Chose the 105th term",
        "rootCause": "Position and Value Mixed Up (Nth Rule) — Gave the number \\(105\\) as the position, but \\(105\\) is the term.",
        "remediation": "Check: \\(6 × 105 − 3 = 627\\), so the 105th term is not \\(105\\)."
      }
    ]
  },
  {
    "itemId": "w4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Straight-line graphs",
    "tier": "H",
    "question": "A line has intercept \\(4\\) and passes through (\\(2\\), \\(8\\)). Which equation?",
    "options": [
      {
        "text": "\\(y = 4x + 2\\)",
        "correct": false,
        "feedback": "Chose \\(y = 4x + 2\\). Swapped the gradient and the intercept, writing \\(4x + 2\\); the intercept is given as \\(4\\), and the gradient is the rise \\(8 − 4 = 4\\) over the run \\(2\\).",
        "misconceptionId": "G7-GRADIENT:w4-A"
      },
      {
        "text": "\\(y = 4x + 4\\)",
        "correct": false,
        "feedback": "Chose \\(y = 4x + 4\\). Divided the point's \\(y\\) coordinate by its \\(x\\), \\(8 ÷ 2 = 4\\), without taking away the intercept; the rise from the \\(y\\) axis is \\(8 − 4 = 4\\), so the gradient is \\(2\\).",
        "misconceptionId": "G7-GRADIENT:w4-B"
      },
      {
        "text": "\\(y = 2x + 8\\)",
        "correct": false,
        "feedback": "Chose \\(y = 2x + 8\\). Used the point's \\(y\\) coordinate, \\(8\\), as the intercept; \\(8\\) is the height at \\(x = 2\\), and the intercept is given as \\(4\\).",
        "misconceptionId": "G7-INTERCEPT:w4-C"
      },
      {
        "text": "\\(y = 2x + 4\\)",
        "correct": true,
        "feedback": "Correct. The line rises from \\(4\\) at \\(x = 0\\) to \\(8\\) at \\(x = 2\\), a rise of \\(8 − 4 = 4\\) over a run of \\(2\\), so the gradient is \\(2\\) and \\(y = 2x + 4\\)."
      }
    ],
    "retryHint": "Find how far the line rises between \\(x = 0\\) and \\(x = 2\\), then divide by the run.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-GRADIENT:w4-A",
        "description": "Chose \\(y = 4x + 2\\)",
        "rootCause": "Gradient of a Graph Misread — Swapped the gradient and the intercept, writing \\(4x + 2\\); the intercept is given as \\(4\\), and the gradient is the rise \\(8 − 4 = 4\\) over the run \\(2\\).",
        "remediation": "The gradient is how steep the graph is (change in y ÷ change in x), not how high it is; uphill left to right is positive."
      },
      {
        "misconceptionId": "G7-GRADIENT:w4-B",
        "description": "Chose \\(y = 4x + 4\\)",
        "rootCause": "Gradient of a Graph Misread — Divided the point's \\(y\\) coordinate by its \\(x\\), \\(8 ÷ 2 = 4\\), without taking away the intercept; the rise from the \\(y\\) axis is \\(8 − 4 = 4\\), so the gradient is \\(2\\).",
        "remediation": "The gradient is how steep the graph is (change in y ÷ change in x), not how high it is; uphill left to right is positive."
      },
      {
        "misconceptionId": "G7-INTERCEPT:w4-C",
        "description": "Chose \\(y = 2x + 8\\)",
        "rootCause": "Axis Crossing Taken for the Point Asked For — Used the point's \\(y\\) coordinate, \\(8\\), as the intercept; \\(8\\) is the height at \\(x = 2\\), and the intercept is given as \\(4\\).",
        "remediation": "An axis crossing is where the other coordinate is 0; check whether the question wants that point or a different one on the curve."
      }
    ]
  },
  {
    "itemId": "w5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Functions",
    "tier": "C",
    "question": "Which machine matches \\(y = 5x + 4\\)?",
    "options": [
      {
        "text": "add \\(4\\), then multiply by \\(5\\)",
        "correct": false,
        "feedback": "Chose add \\(4\\), then multiply by \\(5\\). Added \\(4\\) before multiplying: at \\(x = 2\\) this gives \\((2 + 4) × 5 = 30\\), but \\(y = 5x + 4\\) gives \\(14\\).",
        "misconceptionId": "G7-REARRANGE:w5-A"
      },
      {
        "text": "multiply by \\(4\\), then add \\(5\\)",
        "correct": false,
        "feedback": "Chose multiply by \\(4\\), then add \\(5\\). Swapped the \\(5\\) and the \\(4\\): at \\(x = 2\\) this gives \\(2 × 4 + 5 = 13\\), but \\(y = 5x + 4\\) gives \\(14\\).",
        "misconceptionId": "G7-SWAP:w5-B"
      },
      {
        "text": "add \\(5\\), then multiply by \\(4\\)",
        "correct": false,
        "feedback": "Chose add \\(5\\), then multiply by \\(4\\). Swapped the numbers and the order: at \\(x = 2\\) this gives \\((2 + 5) × 4 = 28\\), but \\(y = 5x + 4\\) gives \\(14\\).",
        "misconceptionId": "G7-SWAP:w5-C"
      },
      {
        "text": "multiply by \\(5\\), then add \\(4\\)",
        "correct": true,
        "feedback": "Correct. In \\(5x + 4\\) the \\(x\\) is multiplied by \\(5\\) first and then \\(4\\) is added; check at \\(x = 2\\): \\(2 × 5 + 4 = 14\\)."
      }
    ],
    "retryHint": "Test each machine on \\(x = 2\\) and compare with the equation.",
    "backward": "No Stage 7 source covers reading an equation as a machine in words; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-REARRANGE:w5-A",
        "description": "Chose add \\(4\\), then multiply by \\(5\\)",
        "rootCause": "Inverse Operations Applied in Wrong Order — Added \\(4\\) before multiplying: at \\(x = 2\\) this gives \\((2 + 4) × 5 = 30\\), but \\(y = 5x + 4\\) gives \\(14\\).",
        "remediation": "To change the subject, undo the operations in reverse order, doing the same to both sides each time."
      },
      {
        "misconceptionId": "G7-SWAP:w5-B",
        "description": "Chose multiply by \\(4\\), then add \\(5\\)",
        "rootCause": "Values Swapped (Order Confused) — Swapped the \\(5\\) and the \\(4\\): at \\(x = 2\\) this gives \\(2 × 4 + 5 = 13\\), but \\(y = 5x + 4\\) gives \\(14\\).",
        "remediation": "Label each value before using it, and check it goes in the right place in the formula or answer."
      },
      {
        "misconceptionId": "G7-SWAP:w5-C",
        "description": "Chose add \\(5\\), then multiply by \\(4\\)",
        "rootCause": "Values Swapped (Order Confused) — Swapped the numbers and the order: at \\(x = 2\\) this gives \\((2 + 5) × 4 = 28\\), but \\(y = 5x + 4\\) gives \\(14\\).",
        "remediation": "Label each value before using it, and check it goes in the right place in the formula or answer."
      }
    ]
  },
  {
    "itemId": "w6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Interpreting graphs",
    "tier": "C",
    "question": "Rule \\(y = 15x + 50\\) and the table: which statement is true? Table: (\\(0\\), \\(20\\)), (\\(1\\), \\(45\\)), (\\(2\\), \\(70\\)), (\\(3\\), \\(95\\)), (\\(4\\), \\(120\\))",
    "options": [
      {
        "text": "Up to \\(x = 3\\) the table is higher; after that the rule is higher",
        "correct": false,
        "feedback": "Chose Up to \\(x = 3\\) the table is higher; after that the rule is higher. Read the order backwards; at \\(x = 0\\) the rule gives \\(15 × 0 + 50 = 50\\) and the table gives \\(20\\), so the rule is higher first.",
        "misconceptionId": "G7-GRAPHSTORY:w6-A"
      },
      {
        "text": "Up to \\(x = 3\\) the rule is higher; after that the table is higher",
        "correct": true,
        "feedback": "Correct. At \\(x = 0\\) the rule gives \\(50\\) against \\(20\\) in the table, so the rule is higher; they are equal at \\(x = 3\\), where \\(15 × 3 + 50 = 95\\); at \\(x = 4\\) the rule gives \\(15 × 4 + 50 = 110\\) against \\(120\\)."
      },
      {
        "text": "They are equal at \\(x = 95\\) and \\(y = 3\\)",
        "correct": false,
        "feedback": "Chose They are equal at \\(x = 95\\) and \\(y = 3\\). Swapped the coordinates of the matching pair (\\(3\\), \\(95\\)), writing \\(95\\) for \\(x\\) and \\(3\\) for \\(y\\); the first number of a pair is \\(x\\).",
        "misconceptionId": "G7-COORDORDER:w6-C"
      },
      {
        "text": "The table is higher for every \\(x\\)",
        "correct": false,
        "feedback": "Chose The table is higher for every \\(x\\). Judged by the last row, \\(120\\) against \\(110\\), and ignored the earlier rows; at \\(x = 0\\) the table gives \\(20\\) and the rule gives \\(50\\), so the table is lower there.",
        "misconceptionId": "G7-GRAPHSTORY:w6-D"
      }
    ],
    "retryHint": "Work out the rule at \\(x = 0\\), \\(1\\), \\(2\\), \\(3\\), \\(4\\) and compare each value with the table.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-GRAPHSTORY:w6-A",
        "description": "Chose Up to \\(x = 3\\) the table is higher; after that the rule is higher",
        "rootCause": "Graph Story Misread (Flat, Rising and Falling Sections) — Read the order backwards; at \\(x = 0\\) the rule gives \\(15 × 0 + 50 = 50\\) and the table gives \\(20\\), so the rule is higher first.",
        "remediation": "Read the graph section by section: rising means increasing, flat means no change, falling means decreasing. Find the rate of the section you need, not the first one."
      },
      {
        "misconceptionId": "G7-COORDORDER:w6-C",
        "description": "Chose They are equal at \\(x = 95\\) and \\(y = 3\\)",
        "rootCause": "Coordinates Written in the Wrong Order (x and y) — Swapped the coordinates of the matching pair (\\(3\\), \\(95\\)), writing \\(95\\) for \\(x\\) and \\(3\\) for \\(y\\); the first number of a pair is \\(x\\).",
        "remediation": "A pair is (x, y): across first, then up. Positive x is right of the vertical axis, positive y is above the horizontal axis; quadrants are numbered anticlockwise from the top right."
      },
      {
        "misconceptionId": "G7-GRAPHSTORY:w6-D",
        "description": "Chose The table is higher for every \\(x\\)",
        "rootCause": "Graph Story Misread (Flat, Rising and Falling Sections) — Judged by the last row, \\(120\\) against \\(110\\), and ignored the earlier rows; at \\(x = 0\\) the table gives \\(20\\) and the rule gives \\(50\\), so the table is lower there.",
        "remediation": "Read the graph section by section: rising means increasing, flat means no change, falling means decreasing. Find the rate of the section you need, not the first one."
      }
    ]
  },
  {
    "itemId": "w7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Term-to-term rules and sequences",
    "tier": "H",
    "question": "Which step is first wrong in continuing \\(3\\), \\(12\\), \\(48\\)? Step 1: \\(12 ÷ 3 = 4\\) and \\(48 ÷ 12 = 4\\). Step 2: So the rule is multiply by \\(4\\). Step 3: The next term is \\(48 × 4 = 192\\).",
    "options": [
      {
        "text": "No step is wrong in continuing \\(3\\), \\(12\\), \\(48\\)",
        "correct": true,
        "feedback": "Correct. Every line checks: \\(12 ÷ 3 = 4\\) and \\(48 ÷ 12 = 4\\), so the rule is multiply by \\(4\\), and \\(48 × 4 = 192\\)."
      },
      {
        "text": "Step 1: \\(12 ÷ 3 = 4\\) and \\(48 ÷ 12 = 4\\)",
        "correct": false,
        "feedback": "Chose Step 1: \\(12 ÷ 3 = 4\\) and \\(48 ÷ 12 = 4\\). Doubted the division because finding a rule usually starts with subtracting; but the gaps \\(9\\) and \\(36\\) differ while the ratios \\(4\\) and \\(4\\) agree, so Step 1 is right.",
        "misconceptionId": "G7-STEP:w7-B"
      },
      {
        "text": "Step 2: So the rule is multiply by \\(4\\)",
        "correct": false,
        "feedback": "Chose Step 2: So the rule is multiply by \\(4\\). Read the equal ratios as an adding rule, expecting add \\(4\\); adding \\(4\\) to \\(3\\) gives \\(7\\), not \\(12\\), so multiply by \\(4\\) is the right rule.",
        "misconceptionId": "G7-SEQSTEP:w7-C"
      },
      {
        "text": "Step 3: The next term is \\(48 × 4 = 192\\)",
        "correct": false,
        "feedback": "Chose Step 3: The next term is \\(48 × 4 = 192\\). Doubted \\(192\\) because the jump from \\(48\\) is large; but \\(48 × 4 = 40 × 4 + 8 × 4 = 160 + 32 = 192\\), so Step 3 is right.",
        "misconceptionId": "G7-STEP:w7-D"
      }
    ],
    "retryHint": "Check each line against the line before it, using the numbers.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-STEP:w7-B",
        "description": "Chose Step 1: \\(12 ÷ 3 = 4\\) and \\(48 ÷ 12 = 4\\)",
        "rootCause": "Error Location Misidentified — Doubted the division because finding a rule usually starts with subtracting; but the gaps \\(9\\) and \\(36\\) differ while the ratios \\(4\\) and \\(4\\) agree, so Step 1 is right.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G7-SEQSTEP:w7-C",
        "description": "Chose Step 2: So the rule is multiply by \\(4\\)",
        "rootCause": "Sequence Step Found From the Wrong Gap (Sequence Rule) — Read the equal ratios as an adding rule, expecting add \\(4\\); adding \\(4\\) to \\(3\\) gives \\(7\\), not \\(12\\), so multiply by \\(4\\) is the right rule.",
        "remediation": "The step is the gap between neighbouring terms. If the gaps are not equal, test dividing: a multiplying rule has the same ratio each time."
      },
      {
        "misconceptionId": "G7-STEP:w7-D",
        "description": "Chose Step 3: The next term is \\(48 × 4 = 192\\)",
        "rootCause": "Error Location Misidentified — Doubted \\(192\\) because the jump from \\(48\\) is large; but \\(48 × 4 = 40 × 4 + 8 × 4 = 160 + 32 = 192\\), so Step 3 is right.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      }
    ]
  },
  {
    "itemId": "w8",
    "order": 8,
    "cluster": "C6",
    "clusterName": "Interpreting graphs",
    "tier": "H",
    "question": "Litres in a tank against minutes. When does it hold \\(280\\) litres? Table: (\\(0\\), \\(40\\)), (\\(3\\), \\(220\\)), (\\(7\\), \\(340\\))",
    "options": [
      {
        "text": "After \\(4\\) minutes",
        "correct": false,
        "feedback": "Chose After \\(4\\) minutes. Used the first rate, \\(60\\) a minute, all the way: \\(280 − 40 = 240\\) and \\(240 ÷ 60 = 4\\); the rate drops to \\(30\\) a minute after \\(3\\) minutes.",
        "misconceptionId": "G7-GRAPHSTORY:w8-A"
      },
      {
        "text": "After \\(2\\) minutes",
        "correct": false,
        "feedback": "Chose After \\(2\\) minutes. Found the time in the second section only, \\(280 − 220 = 60\\) and \\(60 ÷ 30 = 2\\), and forgot the first \\(3\\) minutes; add them: \\(3 + 2 = 5\\).",
        "misconceptionId": "G7-INCOMPLETE:w8-B"
      },
      {
        "text": "After \\(5\\) minutes",
        "correct": true,
        "feedback": "Correct. The tank is at \\(220\\) after \\(3\\) minutes and then gains \\(120 ÷ 4 = 30\\) a minute; \\(280 − 220 = 60\\) more litres takes \\(60 ÷ 30 = 2\\) minutes, so \\(3 + 2 = 5\\) minutes."
      },
      {
        "text": "After \\(3\\) minutes",
        "correct": false,
        "feedback": "Chose After \\(3\\) minutes. Read the minutes of the row just below \\(280\\) litres, which is \\(220\\) litres at \\(3\\) minutes, without going on to \\(280\\); \\(60\\) more litres still need \\(2\\) more minutes.",
        "misconceptionId": "G7-INCOMPLETE:w8-D"
      }
    ],
    "retryHint": "Find the rate between the two rows either side of \\(280\\), then count the minutes from the lower row.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-GRAPHSTORY:w8-A",
        "description": "Chose After \\(4\\) minutes",
        "rootCause": "Graph Story Misread (Flat, Rising and Falling Sections) — Used the first rate, \\(60\\) a minute, all the way: \\(280 − 40 = 240\\) and \\(240 ÷ 60 = 4\\); the rate drops to \\(30\\) a minute after \\(3\\) minutes.",
        "remediation": "Read the graph section by section: rising means increasing, flat means no change, falling means decreasing. Find the rate of the section you need, not the first one."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:w8-B",
        "description": "Chose After \\(2\\) minutes",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Found the time in the second section only, \\(280 − 220 = 60\\) and \\(60 ÷ 30 = 2\\), and forgot the first \\(3\\) minutes; add them: \\(3 + 2 = 5\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:w8-D",
        "description": "Chose After \\(3\\) minutes",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Read the minutes of the row just below \\(280\\) litres, which is \\(220\\) litres at \\(3\\) minutes, without going on to \\(280\\); \\(60\\) more litres still need \\(2\\) more minutes.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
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
    "tier": "S",
    "question": "Figures \\(1\\), \\(2\\), \\(3\\) use \\(8\\), \\(13\\), \\(18\\) sticks. How many sticks does figure \\(7\\) use?",
    "options": [
      {
        "text": "\\(33\\) sticks",
        "correct": false,
        "feedback": "Chose \\(33\\) sticks. Stopped at figure \\(6\\) \\((18 + 3 × 5 = 33)\\), one figure short; figure \\(7\\) needs \\(4\\) more steps from figure \\(3\\), \\(18 + 20 = 38\\).",
        "misconceptionId": "G7-POSITION:d1-A"
      },
      {
        "text": "\\(35\\) sticks",
        "correct": false,
        "feedback": "Chose \\(35\\) sticks. Multiplied the figure number by the step \\((7 × 5 = 35)\\) and ignored the \\(3\\) sticks the first figure has beyond one lot of \\(5\\) \\((8 − 5 = 3)\\); the count is \\(18 + 4 × 5 = 38\\).",
        "misconceptionId": "G7-INCOMPLETE:d1-B"
      },
      {
        "text": "\\(43\\) sticks",
        "correct": false,
        "feedback": "Chose \\(43\\) sticks. Went on to figure \\(8\\) \\((18 + 5 × 5 = 43)\\), one figure too far; figure \\(7\\) needs \\(18 + 4 × 5 = 38\\) sticks.",
        "misconceptionId": "G7-POSITION:d1-C"
      },
      {
        "text": "\\(38\\) sticks",
        "correct": true,
        "feedback": "Correct. Each figure adds \\(5\\) sticks \\((13 − 8 = 5)\\). From figure \\(3\\) to figure \\(7\\) is \\(4\\) more steps, so \\(18 + 4 × 5 = 18 + 20 = 38\\) sticks."
      }
    ],
    "backward": "No Stage 7 source covers extending a spatial pattern; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-POSITION:d1-A",
        "description": "Chose \\(33\\) sticks",
        "rootCause": "Position and Value Mixed Up (Nth Rule) — Stopped at figure \\(6\\) \\((18 + 3 × 5 = 33)\\), one figure short; figure \\(7\\) needs \\(4\\) more steps from figure \\(3\\), \\(18 + 20 = 38\\).",
        "remediation": "The position n says where a term is; the term is its value. To find which term has a value, solve the nth-term rule for n, and check by substituting."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:d1-B",
        "description": "Chose \\(35\\) sticks",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Multiplied the figure number by the step \\((7 × 5 = 35)\\) and ignored the \\(3\\) sticks the first figure has beyond one lot of \\(5\\) \\((8 − 5 = 3)\\); the count is \\(18 + 4 × 5 = 38\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G7-POSITION:d1-C",
        "description": "Chose \\(43\\) sticks",
        "rootCause": "Position and Value Mixed Up (Nth Rule) — Went on to figure \\(8\\) \\((18 + 5 × 5 = 43)\\), one figure too far; figure \\(7\\) needs \\(18 + 4 × 5 = 38\\) sticks.",
        "remediation": "The position n says where a term is; the term is its value. To find which term has a value, solve the nth-term rule for n, and check by substituting."
      }
    ]
  },
  {
    "itemId": "d2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Tables of values and coordinates",
    "tier": "S",
    "question": "Point A moves \\(4\\) right and \\(5\\) down. Where does it land?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 404 404\" width=\"404\" height=\"404\" role=\"img\" aria-label=\"A coordinate grid with x from −6 to 6 and y from −6 to 6; point A at (−3, 2).\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with x from −6 to 6 and y from −6 to 6; point A at (−3, 2).</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"34\" x2=\"118\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"34\" x2=\"146\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"34\" x2=\"174\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"34\" x2=\"202\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"230\" y1=\"34\" x2=\"230\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"258\" y1=\"34\" x2=\"258\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"286\" y1=\"34\" x2=\"286\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"314\" y1=\"34\" x2=\"314\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"342\" y1=\"34\" x2=\"342\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"370\" y1=\"34\" x2=\"370\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"370\" x2=\"370\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"342\" x2=\"370\" y2=\"342\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"314\" x2=\"370\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"286\" x2=\"370\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"258\" x2=\"370\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"230\" x2=\"370\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"202\" x2=\"370\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"174\" x2=\"370\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"146\" x2=\"370\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"370\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"370\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"370\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"370\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"202\" x2=\"382\" y2=\"202\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"388,202 379,197 379,207\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"202\" y1=\"380\" x2=\"202\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"202,16 197,25 207,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"386\" y=\"222\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">x</text>\n<text class=\"axis-name\" x=\"212\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">y</text>\n<text class=\"xt\" x=\"34\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−6</text>\n<text class=\"xt\" x=\"62\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−5</text>\n<text class=\"xt\" x=\"90\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−4</text>\n<text class=\"xt\" x=\"118\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−3</text>\n<text class=\"xt\" x=\"146\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"xt\" x=\"174\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"xt\" x=\"230\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"258\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"286\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"xt\" x=\"314\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"xt\" x=\"342\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"xt\" x=\"370\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"yt\" x=\"197\" y=\"374\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−6</text>\n<text class=\"yt\" x=\"197\" y=\"346\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−5</text>\n<text class=\"yt\" x=\"197\" y=\"318\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−4</text>\n<text class=\"yt\" x=\"197\" y=\"290\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−3</text>\n<text class=\"yt\" x=\"197\" y=\"262\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"yt\" x=\"197\" y=\"234\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"yt\" x=\"197\" y=\"178\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"yt\" x=\"197\" y=\"150\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"197\" y=\"122\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"yt\" x=\"197\" y=\"94\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"197\" y=\"66\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"yt\" x=\"197\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"origin\" x=\"197\" y=\"217\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<circle class=\"pt\" id=\"pt-A\" cx=\"118\" cy=\"146\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"125\" y=\"138\" text-anchor=\"start\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">A</text>\n</svg></div>",
    "options": [
      {
        "text": "(\\(1\\), \\(−3\\))",
        "correct": true,
        "feedback": "Correct. Point A is at (\\(−3\\), \\(2\\)); \\(4\\) right gives \\(x = −3 + 4 = 1\\) and \\(5\\) down gives \\(y = 2 − 5 = −3\\)."
      },
      {
        "text": "(\\(1\\), \\(7\\))",
        "correct": false,
        "feedback": "Chose (\\(1\\), \\(7\\)). Moved \\(5\\) up instead of \\(5\\) down \\((2 + 5 = 7)\\); down takes \\(5\\) away from \\(y\\), so \\(2 − 5 = −3\\).",
        "misconceptionId": "G7-WRONGOP:d2-B"
      },
      {
        "text": "(\\(−7\\), \\(−3\\))",
        "correct": false,
        "feedback": "Chose (\\(−7\\), \\(−3\\)). Moved \\(4\\) left instead of \\(4\\) right \\((−3 − 4 = −7)\\); right adds \\(4\\) to \\(x\\), so \\(−3 + 4 = 1\\).",
        "misconceptionId": "G7-WRONGOP:d2-C"
      },
      {
        "text": "(\\(−7\\), \\(7\\))",
        "correct": false,
        "feedback": "Chose (\\(−7\\), \\(7\\)). Moved left and up instead of right and down (\\(−3 − 4 = −7\\) and \\(2 + 5 = 7\\)); right adds \\(4\\) and down takes away \\(5\\).",
        "misconceptionId": "G7-WRONGOP:d2-D"
      }
    ],
    "backward": "No Stage 7 source covers moving a point on a coordinate grid; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-WRONGOP:d2-B",
        "description": "Chose (\\(1\\), \\(7\\))",
        "rootCause": "Wrong Operation Substituted — Moved \\(5\\) up instead of \\(5\\) down \\((2 + 5 = 7)\\); down takes \\(5\\) away from \\(y\\), so \\(2 − 5 = −3\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G7-WRONGOP:d2-C",
        "description": "Chose (\\(−7\\), \\(−3\\))",
        "rootCause": "Wrong Operation Substituted — Moved \\(4\\) left instead of \\(4\\) right \\((−3 − 4 = −7)\\); right adds \\(4\\) to \\(x\\), so \\(−3 + 4 = 1\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G7-WRONGOP:d2-D",
        "description": "Chose (\\(−7\\), \\(7\\))",
        "rootCause": "Wrong Operation Substituted — Moved left and up instead of right and down (\\(−3 − 4 = −7\\) and \\(2 + 5 = 7\\)); right adds \\(4\\) and down takes away \\(5\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "d3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "The nth term",
    "tier": "T",
    "question": "Which step is first wrong? Finding the nth term of \\(9\\), \\(5\\), \\(1\\), \\(−3\\). Step 1: The terms fall by \\(4\\) each time, so start with \\(−4n\\). Step 2: Take away the \\(−4\\) from the first term \\(9\\): \\(9 − 4 = 5\\), so add \\(5\\). Step 3: So the nth term is \\(−4n + 5\\).",
    "options": [
      {
        "text": "Step 1: The terms fall by \\(4\\) each time, so start with \\(−4n\\)",
        "correct": false,
        "feedback": "Chose Step 1: The terms fall by \\(4\\) each time, so start with \\(−4n\\). Believed a falling sequence needs a positive \\(4n\\) and doubted the sign. But \\(−4n\\) falls: \\(−4 × 1 = −4\\); then \\(−4 × 2 = −8\\), as the terms do.",
        "misconceptionId": "G7-SIGN:d3-A"
      },
      {
        "text": "Step 2: Take away the \\(−4\\) from the first term \\(9\\): \\(9 − 4 = 5\\), so add \\(5\\)",
        "correct": true,
        "feedback": "Correct. Step 1 is right. Taking away \\(−4\\) adds \\(4\\), so Step 2 should read \\(9 − (−4) = 13\\), not \\(9 − 4 = 5\\); the rule is \\(−4n + 13\\), and Step 2 is the first wrong step."
      },
      {
        "text": "No step is wrong in finding the nth term of \\(9\\), \\(5\\), \\(1\\), \\(−3\\)",
        "correct": false,
        "feedback": "Chose No step is wrong in finding the nth term of \\(9\\), \\(5\\), \\(1\\), \\(−3\\). Accepted \\(9 − 4 = 5\\) as the constant. Check the rule \\(−4n + 5\\) at \\(n = 1\\): \\(−4 × 1 + 5 = 1\\), not the first term \\(9\\).",
        "misconceptionId": "G7-NTHRULE:d3-C"
      },
      {
        "text": "Step 3: So the nth term is \\(−4n + 5\\)",
        "correct": false,
        "feedback": "Chose Step 3: So the nth term is \\(−4n + 5\\). Thought the constant should be taken away, giving \\(−4n − 5\\), and doubted the last line. Step 3 copies the \\(5\\) from Step 2 correctly; the slip is earlier, since \\(−4 × 1 + 5 = 1\\), not \\(9\\).",
        "misconceptionId": "G7-STEP:d3-D"
      }
    ],
    "backward": "No Stage 7 source covers the first wrong step in finding an nth term with a negative coefficient; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-SIGN:d3-A",
        "description": "Chose Step 1: The terms fall by \\(4\\) each time, so start with \\(−4n\\)",
        "rootCause": "Sign Error (Negative Numbers) — Believed a falling sequence needs a positive \\(4n\\) and doubted the sign.",
        "remediation": "But \\(−4n\\) falls: \\(−4 × 1 = −4\\); then \\(−4 × 2 = −8\\), as the terms do."
      },
      {
        "misconceptionId": "G7-NTHRULE:d3-C",
        "description": "Chose No step is wrong in finding the nth term of \\(9\\), \\(5\\), \\(1\\), \\(−3\\)",
        "rootCause": "Nth Rule Built Wrongly (Starting Value Missed) — Accepted \\(9 − 4 = 5\\) as the constant.",
        "remediation": "Check the rule \\(−4n + 5\\) at \\(n = 1\\): \\(−4 × 1 + 5 = 1\\), not the first term \\(9\\)."
      },
      {
        "misconceptionId": "G7-STEP:d3-D",
        "description": "Chose Step 3: So the nth term is \\(−4n + 5\\)",
        "rootCause": "Error Location Misidentified — Thought the constant should be taken away, giving \\(−4n − 5\\), and doubted the last line.",
        "remediation": "Step 3 copies the \\(5\\) from Step 2 correctly; the slip is earlier, since \\(−4 × 1 + 5 = 1\\), not \\(9\\)."
      }
    ]
  },
  {
    "itemId": "d4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Straight-line graphs",
    "tier": "H",
    "question": "Which equation is line L?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 404 516\" width=\"404\" height=\"516\" role=\"img\" aria-label=\"A coordinate grid with x from −6 to 6 and y from −8 to 8; a straight line labelled line L passes through (−2, 8) and (2, −4).\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with x from −6 to 6 and y from −8 to 8; a straight line labelled line L passes through (−2, 8) and (2, −4).</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"482\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"482\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"482\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"34\" x2=\"118\" y2=\"482\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"34\" x2=\"146\" y2=\"482\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"34\" x2=\"174\" y2=\"482\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"34\" x2=\"202\" y2=\"482\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"230\" y1=\"34\" x2=\"230\" y2=\"482\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"258\" y1=\"34\" x2=\"258\" y2=\"482\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"286\" y1=\"34\" x2=\"286\" y2=\"482\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"314\" y1=\"34\" x2=\"314\" y2=\"482\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"342\" y1=\"34\" x2=\"342\" y2=\"482\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"370\" y1=\"34\" x2=\"370\" y2=\"482\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"482\" x2=\"370\" y2=\"482\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"454\" x2=\"370\" y2=\"454\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"426\" x2=\"370\" y2=\"426\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"398\" x2=\"370\" y2=\"398\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"370\" x2=\"370\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"342\" x2=\"370\" y2=\"342\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"314\" x2=\"370\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"286\" x2=\"370\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"258\" x2=\"370\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"230\" x2=\"370\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"202\" x2=\"370\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"174\" x2=\"370\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"146\" x2=\"370\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"370\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"370\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"370\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"370\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"258\" x2=\"382\" y2=\"258\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"388,258 379,253 379,263\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"202\" y1=\"492\" x2=\"202\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"202,16 197,25 207,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"386\" y=\"278\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">x</text>\n<text class=\"axis-name\" x=\"212\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">y</text>\n<text class=\"xt\" x=\"34\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−6</text>\n<text class=\"xt\" x=\"62\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−5</text>\n<text class=\"xt\" x=\"90\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−4</text>\n<text class=\"xt\" x=\"118\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−3</text>\n<text class=\"xt\" x=\"146\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"xt\" x=\"174\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"xt\" x=\"230\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"258\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"286\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"xt\" x=\"314\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"xt\" x=\"342\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"xt\" x=\"370\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"yt\" x=\"197\" y=\"486\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−8</text>\n<text class=\"yt\" x=\"197\" y=\"458\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−7</text>\n<text class=\"yt\" x=\"197\" y=\"430\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−6</text>\n<text class=\"yt\" x=\"197\" y=\"402\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−5</text>\n<text class=\"yt\" x=\"197\" y=\"374\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−4</text>\n<text class=\"yt\" x=\"197\" y=\"346\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−3</text>\n<text class=\"yt\" x=\"197\" y=\"318\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"yt\" x=\"197\" y=\"290\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"yt\" x=\"197\" y=\"234\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"yt\" x=\"197\" y=\"206\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"197\" y=\"178\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"yt\" x=\"197\" y=\"150\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"197\" y=\"122\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"yt\" x=\"197\" y=\"94\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"yt\" x=\"197\" y=\"66\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"yt\" x=\"197\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"origin\" x=\"197\" y=\"273\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<line class=\"line\" x1=\"146\" y1=\"34\" x2=\"295.33\" y2=\"482\" stroke=\"#1d4ed8\" stroke-width=\"2.5\"/>\n<text class=\"line-label\" x=\"301.33\" y=\"476\" text-anchor=\"start\" font-size=\"14\" font-weight=\"bold\" fill=\"#1d4ed8\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">line L</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(y = 3x + 2\\)",
        "correct": false,
        "feedback": "Chose \\(y = 3x + 2\\). Dropped the minus sign on the gradient, writing \\(3x\\); line L falls from (\\(−2\\), \\(8\\)) to (\\(2\\), \\(−4\\)), so the gradient is \\(−3\\).",
        "misconceptionId": "G7-GRADIENT:d4-A"
      },
      {
        "text": "\\(y = 2x − 3\\)",
        "correct": false,
        "feedback": "Chose \\(y = 2x − 3\\). Swapped the gradient and the intercept, writing \\(2x − 3\\); the gradient is \\(−3\\) and the intercept is \\(2\\).",
        "misconceptionId": "G7-GRADIENT:d4-B"
      },
      {
        "text": "\\(y = −3x + 2\\)",
        "correct": true,
        "feedback": "Correct. The rise is \\(−4 − 8 = −12\\) and the run is \\(2 − (−2) = 4\\), so the gradient is \\(−3\\); at \\(x = 2\\), \\(−3 × 2 = −6\\) and \\(−4 + 6 = 2\\), so the intercept is \\(2\\)."
      },
      {
        "text": "\\(y = −3x + 8\\)",
        "correct": false,
        "feedback": "Chose \\(y = −3x + 8\\). Took the first point's \\(y\\) coordinate, \\(8\\), as the intercept; \\(8\\) is the height at \\(x = −2\\), and the line crosses the \\(y\\) axis at (\\(0\\), \\(2\\)).",
        "misconceptionId": "G7-INTERCEPT:d4-D"
      }
    ],
    "backward": "No Stage 7 source covers writing the equation of a line from a picture; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-GRADIENT:d4-A",
        "description": "Chose \\(y = 3x + 2\\)",
        "rootCause": "Gradient of a Graph Misread — Dropped the minus sign on the gradient, writing \\(3x\\); line L falls from (\\(−2\\), \\(8\\)) to (\\(2\\), \\(−4\\)), so the gradient is \\(−3\\).",
        "remediation": "The gradient is how steep the graph is (change in y ÷ change in x), not how high it is; uphill left to right is positive."
      },
      {
        "misconceptionId": "G7-GRADIENT:d4-B",
        "description": "Chose \\(y = 2x − 3\\)",
        "rootCause": "Gradient of a Graph Misread — Swapped the gradient and the intercept, writing \\(2x − 3\\); the gradient is \\(−3\\) and the intercept is \\(2\\).",
        "remediation": "The gradient is how steep the graph is (change in y ÷ change in x), not how high it is; uphill left to right is positive."
      },
      {
        "misconceptionId": "G7-INTERCEPT:d4-D",
        "description": "Chose \\(y = −3x + 8\\)",
        "rootCause": "Axis Crossing Taken for the Point Asked For — Took the first point's \\(y\\) coordinate, \\(8\\), as the intercept; \\(8\\) is the height at \\(x = −2\\), and the line crosses the \\(y\\) axis at (\\(0\\), \\(2\\)).",
        "remediation": "An axis crossing is where the other coordinate is 0; check whether the question wants that point or a different one on the curve."
      }
    ]
  },
  {
    "itemId": "d5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Functions",
    "tier": "C",
    "question": "In \\(y = 5x − 4\\), the input goes up by \\(3\\). The output ☐",
    "options": [
      {
        "text": "goes up by \\(5\\)",
        "correct": false,
        "feedback": "Chose goes up by \\(5\\). Took the \\(5\\) in \\(5x\\) as the whole change; \\(5\\) is the rise for each \\(1\\) of input, and the input rises by \\(3\\), so \\(3 × 5 = 15\\).",
        "misconceptionId": "G7-GRADIENT:d5-A"
      },
      {
        "text": "goes up by \\(15\\)",
        "correct": true,
        "feedback": "Correct. Each \\(1\\) of input adds \\(5\\) to the output, so \\(3\\) adds \\(3 × 5 = 15\\); check \\(x = 1\\) gives \\(1\\), \\(x = 4\\) gives \\(16\\), and \\(16 − 1 = 15\\)."
      },
      {
        "text": "goes up by \\(3\\)",
        "correct": false,
        "feedback": "Chose goes up by \\(3\\). Matched the output's rise to the input's rise of \\(3\\); the rule multiplies by \\(5\\), so the output rises by \\(3 × 5 = 15\\).",
        "misconceptionId": "G7-GRADIENT:d5-C"
      },
      {
        "text": "goes up by \\(11\\)",
        "correct": false,
        "feedback": "Chose goes up by \\(11\\). Put the change \\(3\\) through the whole rule: \\(5 × 3 − 4 = 11\\); the \\(−4\\) is in both outputs and cancels, so the rise is \\(15\\).",
        "misconceptionId": "G7-GRADIENT:d5-D"
      }
    ],
    "backward": "No Stage 7 source covers how an output changes when the input changes; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-GRADIENT:d5-A",
        "description": "Chose goes up by \\(5\\)",
        "rootCause": "Gradient of a Graph Misread — Took the \\(5\\) in \\(5x\\) as the whole change; \\(5\\) is the rise for each \\(1\\) of input, and the input rises by \\(3\\), so \\(3 × 5 = 15\\).",
        "remediation": "The gradient is how steep the graph is (change in y ÷ change in x), not how high it is; uphill left to right is positive."
      },
      {
        "misconceptionId": "G7-GRADIENT:d5-C",
        "description": "Chose goes up by \\(3\\)",
        "rootCause": "Gradient of a Graph Misread — Matched the output's rise to the input's rise of \\(3\\); the rule multiplies by \\(5\\), so the output rises by \\(3 × 5 = 15\\).",
        "remediation": "The gradient is how steep the graph is (change in y ÷ change in x), not how high it is; uphill left to right is positive."
      },
      {
        "misconceptionId": "G7-GRADIENT:d5-D",
        "description": "Chose goes up by \\(11\\)",
        "rootCause": "Gradient of a Graph Misread — Put the change \\(3\\) through the whole rule: \\(5 × 3 − 4 = 11\\); the \\(−4\\) is in both outputs and cancels, so the rise is \\(15\\).",
        "remediation": "The gradient is how steep the graph is (change in y ÷ change in x), not how high it is; uphill left to right is positive."
      }
    ]
  },
  {
    "itemId": "d6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Interpreting graphs",
    "tier": "T",
    "question": "Metres cycled against minutes. How far at \\(6\\) minutes?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 292 292\" width=\"292\" height=\"292\" role=\"img\" aria-label=\"A coordinate grid with x from 0 to 8 and y from 0 to 400; one square across is 1 and one square up is 50; the ride graph is drawn in straight sections through (0, 0), (2, 250), (4, 250), (8, 400).\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with x from 0 to 8 and y from 0 to 400; one square across is 1 and one square up is 50; the ride graph is drawn in straight sections through (0, 0), (2, 250), (4, 250), (8, 400).</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"34\" x2=\"118\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"34\" x2=\"146\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"34\" x2=\"174\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"34\" x2=\"202\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"230\" y1=\"34\" x2=\"230\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"258\" y1=\"34\" x2=\"258\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"258\" x2=\"258\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"230\" x2=\"258\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"202\" x2=\"258\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"174\" x2=\"258\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"146\" x2=\"258\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"258\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"258\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"258\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"258\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"258\" x2=\"270\" y2=\"258\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"276,258 267,253 267,263\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"34\" y1=\"268\" x2=\"34\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"34,16 29,25 39,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"274\" y=\"278\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">x</text>\n<text class=\"axis-name\" x=\"44\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">y</text>\n<text class=\"xt\" x=\"62\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"90\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"118\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"xt\" x=\"146\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"xt\" x=\"174\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"xt\" x=\"202\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"xt\" x=\"230\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"xt\" x=\"258\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"yt\" x=\"29\" y=\"234\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">50</text>\n<text class=\"yt\" x=\"29\" y=\"206\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">100</text>\n<text class=\"yt\" x=\"29\" y=\"178\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">150</text>\n<text class=\"yt\" x=\"29\" y=\"150\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">200</text>\n<text class=\"yt\" x=\"29\" y=\"122\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">250</text>\n<text class=\"yt\" x=\"29\" y=\"94\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">300</text>\n<text class=\"yt\" x=\"29\" y=\"66\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">350</text>\n<text class=\"yt\" x=\"29\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">400</text>\n<text class=\"origin\" x=\"29\" y=\"273\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<polyline class=\"graph\" points=\"34,258 90,118 146,118 258,34\" fill=\"none\" stroke=\"#1d4ed8\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<circle class=\"gvert\" cx=\"34\" cy=\"258\" r=\"3\" fill=\"#1d4ed8\"/>\n<circle class=\"gvert\" cx=\"90\" cy=\"118\" r=\"3\" fill=\"#1d4ed8\"/>\n<circle class=\"gvert\" cx=\"146\" cy=\"118\" r=\"3\" fill=\"#1d4ed8\"/>\n<circle class=\"gvert\" cx=\"258\" cy=\"34\" r=\"3\" fill=\"#1d4ed8\"/>\n<text class=\"graph-label\" x=\"60.8\" y=\"236\" text-anchor=\"start\" font-size=\"14\" font-weight=\"bold\" fill=\"#1d4ed8\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">ride</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(300\\) metres",
        "correct": false,
        "feedback": "Chose \\(300\\) metres. Divided the total \\(400\\) by \\(8\\) minutes for one steady rate, \\(400 ÷ 8 = 50\\), and multiplied by \\(6\\), \\(50 × 6 = 300\\); the rate changes, and the graph rises only \\(150\\) between \\(4\\) and \\(8\\) minutes, so at \\(6\\) minutes it is \\(250 + 75 = 325\\).",
        "misconceptionId": "G7-INCOMPLETE:d6-A"
      },
      {
        "text": "\\(250\\) metres",
        "correct": false,
        "feedback": "Chose \\(250\\) metres. Read the flat height of \\(250\\) as the value at \\(6\\) minutes; the flat section ends at \\(4\\) minutes and then rises \\(150\\) by \\(8\\) minutes, so at \\(6\\) minutes it is \\(250 + 75 = 325\\).",
        "misconceptionId": "G7-GRAPHSTORY:d6-B"
      },
      {
        "text": "\\(750\\) metres",
        "correct": false,
        "feedback": "Chose \\(750\\) metres. Kept the first rate, \\(250 ÷ 2 = 125\\) metres a minute, for \\(6\\) minutes, \\(125 × 6 = 750\\); the graph is flat after \\(2\\) minutes and reaches only \\(400\\) at \\(8\\) minutes, so use the last section: \\(250 + 75 = 325\\).",
        "misconceptionId": "G7-GRAPHSTORY:d6-C"
      },
      {
        "text": "\\(325\\) metres",
        "correct": true,
        "feedback": "Correct. The last section rises \\(400 − 250 = 150\\) in \\(4\\) minutes, so from \\(4\\) to \\(6\\) minutes it rises half of that, \\(75\\), and \\(250 + 75 = 325\\)."
      }
    ],
    "backward": "No Stage 7 source covers reading a journey with a flat section and a changed rate; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-INCOMPLETE:d6-A",
        "description": "Chose \\(300\\) metres",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Divided the total \\(400\\) by \\(8\\) minutes for one steady rate, \\(400 ÷ 8 = 50\\), and multiplied by \\(6\\), \\(50 × 6 = 300\\); the rate changes, and the graph rises only \\(150\\) between \\(4\\) and \\(8\\) minutes, so at \\(6\\) minutes it is \\(250 + 75 = 325\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G7-GRAPHSTORY:d6-B",
        "description": "Chose \\(250\\) metres",
        "rootCause": "Graph Story Misread (Flat, Rising and Falling Sections) — Read the flat height of \\(250\\) as the value at \\(6\\) minutes; the flat section ends at \\(4\\) minutes and then rises \\(150\\) by \\(8\\) minutes, so at \\(6\\) minutes it is \\(250 + 75 = 325\\).",
        "remediation": "Read the graph section by section: rising means increasing, flat means no change, falling means decreasing. Find the rate of the section you need, not the first one."
      },
      {
        "misconceptionId": "G7-GRAPHSTORY:d6-C",
        "description": "Chose \\(750\\) metres",
        "rootCause": "Graph Story Misread (Flat, Rising and Falling Sections) — Kept the first rate, \\(250 ÷ 2 = 125\\) metres a minute, for \\(6\\) minutes, \\(125 × 6 = 750\\); the graph is flat after \\(2\\) minutes and reaches only \\(400\\) at \\(8\\) minutes, so use the last section: \\(250 + 75 = 325\\).",
        "remediation": "Read the graph section by section: rising means increasing, flat means no change, falling means decreasing. Find the rate of the section you need, not the first one."
      }
    ]
  },
  {
    "itemId": "d7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Term-to-term rules and sequences",
    "tier": "S",
    "question": "Find the 6th term of \\(21.4\\), \\(22\\), \\(22.6\\), \\(23.2\\).",
    "options": [
      {
        "text": "\\(24.4\\)",
        "correct": true,
        "feedback": "Correct. The step is \\(22 − 21.4 = 0.6\\). The 5th term is \\(23.2 + 0.6 = 23.8\\), and the 6th is \\(23.8 + 0.6 = 24.4\\)."
      },
      {
        "text": "\\(23.8\\)",
        "correct": false,
        "feedback": "Chose \\(23.8\\). Stopped at the 5th term \\((23.2 + 0.6 = 23.8)\\); the 6th term is one step further, \\(23.8 + 0.6 = 24.4\\).",
        "misconceptionId": "G7-POSITION:d7-B"
      },
      {
        "text": "\\(25\\)",
        "correct": false,
        "feedback": "Chose \\(25\\). Went on to the 7th term \\((24.4 + 0.6 = 25)\\), one step too far; the 6th term is \\(24.4\\).",
        "misconceptionId": "G7-POSITION:d7-C"
      },
      {
        "text": "\\(35.2\\)",
        "correct": false,
        "feedback": "Chose \\(35.2\\). Read the step \\(0.6\\) as \\(6\\), adding two lots of \\(6\\) to \\(23.2\\) \\((23.2 + 12 = 35.2)\\); the step is \\(22 − 21.4 = 0.6\\), so two steps add \\(1.2\\).",
        "misconceptionId": "G7-POSITION:d7-D"
      }
    ],
    "backward": "No Stage 7 source covers extending a decimal sequence to a later term; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-POSITION:d7-B",
        "description": "Chose \\(23.8\\)",
        "rootCause": "Position and Value Mixed Up (Nth Rule) — Stopped at the 5th term \\((23.2 + 0.6 = 23.8)\\); the 6th term is one step further, \\(23.8 + 0.6 = 24.4\\).",
        "remediation": "The position n says where a term is; the term is its value. To find which term has a value, solve the nth-term rule for n, and check by substituting."
      },
      {
        "misconceptionId": "G7-POSITION:d7-C",
        "description": "Chose \\(25\\)",
        "rootCause": "Position and Value Mixed Up (Nth Rule) — Went on to the 7th term \\((24.4 + 0.6 = 25)\\), one step too far; the 6th term is \\(24.4\\).",
        "remediation": "The position n says where a term is; the term is its value. To find which term has a value, solve the nth-term rule for n, and check by substituting."
      },
      {
        "misconceptionId": "G7-POSITION:d7-D",
        "description": "Chose \\(35.2\\)",
        "rootCause": "Position and Value Mixed Up (Nth Rule) — Read the step \\(0.6\\) as \\(6\\), adding two lots of \\(6\\) to \\(23.2\\) \\((23.2 + 12 = 35.2)\\); the step is \\(22 − 21.4 = 0.6\\), so two steps add \\(1.2\\).",
        "remediation": "The position n says where a term is; the term is its value. To find which term has a value, solve the nth-term rule for n, and check by substituting."
      }
    ]
  },
  {
    "itemId": "d8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Tables of values and coordinates",
    "tier": "C",
    "question": "Fill the boxes in order: (\\(4\\), ☐) and (☐, \\(17\\)) on \\(y = 3x − 1\\).",
    "options": [
      {
        "text": "\\(11\\) and \\(16\\)",
        "correct": false,
        "feedback": "Chose \\(11\\) and \\(16\\). Took \\(1\\) away from \\(17\\) \\((17 − 1 = 16)\\) instead of adding it back, and did not divide; undoing \\(3x − 1\\) gives \\((17 + 1) ÷ 3 = 6\\).",
        "misconceptionId": "G7-OPSWAP:d8-A"
      },
      {
        "text": "\\(13\\) and \\(6\\)",
        "correct": false,
        "feedback": "Chose \\(13\\) and \\(6\\). Added \\(1\\) to \\(3 × 4\\) instead of subtracting it \\((12 + 1 = 13)\\); the rule subtracts \\(1\\), so \\(12 − 1 = 11\\).",
        "misconceptionId": "G7-OPSWAP:d8-B"
      },
      {
        "text": "\\(11\\) and \\(6\\)",
        "correct": true,
        "feedback": "Correct. At \\(x = 4\\), \\(3 × 4 − 1 = 11\\). For \\(y = 17\\), \\(17 + 1 = 18\\) and \\(18 ÷ 3 = 6\\)."
      },
      {
        "text": "\\(11\\) and \\(18\\)",
        "correct": false,
        "feedback": "Chose \\(11\\) and \\(18\\). Added \\(1\\) to \\(17\\) to undo the subtraction \\((17 + 1 = 18)\\) but did not then divide by \\(3\\); \\(18 ÷ 3 = 6\\).",
        "misconceptionId": "G7-REARRANGE:d8-D"
      }
    ],
    "backward": "No Stage 7 source covers finding missing coordinates on a line; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-OPSWAP:d8-A",
        "description": "Chose \\(11\\) and \\(16\\)",
        "rootCause": "Wrong Operation Substituted — Took \\(1\\) away from \\(17\\) \\((17 − 1 = 16)\\) instead of adding it back, and did not divide; undoing \\(3x − 1\\) gives \\((17 + 1) ÷ 3 = 6\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G7-OPSWAP:d8-B",
        "description": "Chose \\(13\\) and \\(6\\)",
        "rootCause": "Wrong Operation Substituted — Added \\(1\\) to \\(3 × 4\\) instead of subtracting it \\((12 + 1 = 13)\\); the rule subtracts \\(1\\), so \\(12 − 1 = 11\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G7-REARRANGE:d8-D",
        "description": "Chose \\(11\\) and \\(18\\)",
        "rootCause": "Inverse Operations Applied in Wrong Order — Added \\(1\\) to \\(17\\) to undo the subtraction \\((17 + 1 = 18)\\) but did not then divide by \\(3\\); \\(18 ÷ 3 = 6\\).",
        "remediation": "To change the subject, undo the operations in reverse order, doing the same to both sides each time."
      }
    ]
  },
  {
    "itemId": "d9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "The nth term",
    "tier": "H",
    "question": "Tiles in patterns \\(1\\), \\(2\\), \\(3\\): \\(5\\), \\(8\\), \\(11\\). How many tiles in pattern \\(46\\)?",
    "options": [
      {
        "text": "\\(138\\) tiles",
        "correct": false,
        "feedback": "Chose \\(138\\) tiles. Used the difference \\(3\\) as the whole rule: \\(3 × 46 = 138\\), with no constant. At \\(n = 1\\), \\(3n\\) gives \\(3\\), but the first pattern has \\(5\\).",
        "misconceptionId": "G7-NTHRULE:d9-A"
      },
      {
        "text": "\\(140\\) tiles",
        "correct": true,
        "feedback": "Correct. The difference is \\(3\\) and \\(5 − 3 = 2\\), so the rule is \\(3n + 2\\). Then \\(3 × 46 = 138\\) and \\(138 + 2 = 140\\)."
      },
      {
        "text": "\\(143\\) tiles",
        "correct": false,
        "feedback": "Chose \\(143\\) tiles. Used the first term as the constant: \\(5 + 3 × 46 = 5 + 138 = 143\\). But \\(3n + 5\\) gives \\(8\\) at \\(n = 1\\), not \\(5\\).",
        "misconceptionId": "G7-NTHRULE:d9-C"
      },
      {
        "text": "\\(136\\) tiles",
        "correct": false,
        "feedback": "Chose \\(136\\) tiles. Took the gap of \\(2\\) away instead of adding it: \\(3 × 46 − 2 = 136\\). But \\(3 × 1 − 2 = 1\\), not the first term \\(5\\).",
        "misconceptionId": "G7-OPSWAP:d9-D"
      }
    ],
    "backward": "No Stage 7 source covers the nth term of a pattern and a far term of it; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-NTHRULE:d9-A",
        "description": "Chose \\(138\\) tiles",
        "rootCause": "Nth Rule Built Wrongly (Starting Value Missed) — Used the difference \\(3\\) as the whole rule: \\(3 × 46 = 138\\), with no constant.",
        "remediation": "At \\(n = 1\\), \\(3n\\) gives \\(3\\), but the first pattern has \\(5\\)."
      },
      {
        "misconceptionId": "G7-NTHRULE:d9-C",
        "description": "Chose \\(143\\) tiles",
        "rootCause": "Nth Rule Built Wrongly (Starting Value Missed) — Used the first term as the constant: \\(5 + 3 × 46 = 5 + 138 = 143\\).",
        "remediation": "But \\(3n + 5\\) gives \\(8\\) at \\(n = 1\\), not \\(5\\)."
      },
      {
        "misconceptionId": "G7-OPSWAP:d9-D",
        "description": "Chose \\(136\\) tiles",
        "rootCause": "Wrong Operation Substituted — Took the gap of \\(2\\) away instead of adding it: \\(3 × 46 − 2 = 136\\).",
        "remediation": "But \\(3 × 1 − 2 = 1\\), not the first term \\(5\\)."
      }
    ]
  },
  {
    "itemId": "d10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Straight-line graphs",
    "tier": "T",
    "question": "Which statement about the line \\(x = −3\\) is true?",
    "options": [
      {
        "text": "it crosses the \\(x\\) axis at (\\(−3\\), \\(0\\))",
        "correct": true,
        "feedback": "Correct. Every point on \\(x = −3\\) has \\(x = −3\\), so the line is vertical and meets the \\(x\\) axis where \\(y = 0\\), at (\\(−3\\), \\(0\\))."
      },
      {
        "text": "it crosses the \\(y\\) axis at (\\(0\\), \\(−3\\))",
        "correct": false,
        "feedback": "Chose it crosses the \\(y\\) axis at (\\(0\\), \\(−3\\)). Read \\(x = −3\\) as a line through (\\(0\\), \\(−3\\)), the point on the \\(y\\) axis; but (\\(0\\), \\(−3\\)) has \\(x = 0\\), and the line \\(x = −3\\) never meets the \\(y\\) axis.",
        "misconceptionId": "G7-INTERCEPT:d10-B"
      },
      {
        "text": "it is parallel to the \\(x\\) axis",
        "correct": false,
        "feedback": "Chose it is parallel to the \\(x\\) axis. Took the line to be flat, parallel to the \\(x\\) axis; a flat line is \\(y = b\\), and \\(x = −3\\) is vertical, parallel to the \\(y\\) axis.",
        "misconceptionId": "G7-AXISLINE:d10-C"
      },
      {
        "text": "it passes through the origin",
        "correct": false,
        "feedback": "Chose it passes through the origin. Took the line to pass through (\\(0\\), \\(0\\)) because the equation has no \\(y\\) term; at the origin \\(x = 0\\), but every point on the line has \\(x = −3\\).",
        "misconceptionId": "G7-AXISLINE:d10-D"
      }
    ],
    "backward": "No Stage 7 source covers the line \\(x = a\\) and where it crosses the axes; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-INTERCEPT:d10-B",
        "description": "Chose it crosses the \\(y\\) axis at (\\(0\\), \\(−3\\))",
        "rootCause": "Axis Crossing Taken for the Point Asked For — Read \\(x = −3\\) as a line through (\\(0\\), \\(−3\\)), the point on the \\(y\\) axis; but (\\(0\\), \\(−3\\)) has \\(x = 0\\), and the line \\(x = −3\\) never meets the \\(y\\) axis.",
        "remediation": "An axis crossing is where the other coordinate is 0; check whether the question wants that point or a different one on the curve."
      },
      {
        "misconceptionId": "G7-AXISLINE:d10-C",
        "description": "Chose it is parallel to the \\(x\\) axis",
        "rootCause": "Vertical and Horizontal Lines Confused (Axis Lines) — Took the line to be flat, parallel to the \\(x\\) axis; a flat line is \\(y = b\\), and \\(x = −3\\) is vertical, parallel to the \\(y\\) axis.",
        "remediation": "x = a is a vertical line (parallel to the y axis) through (a, 0); y = b is a horizontal line (parallel to the x axis) through (0, b)."
      },
      {
        "misconceptionId": "G7-AXISLINE:d10-D",
        "description": "Chose it passes through the origin",
        "rootCause": "Vertical and Horizontal Lines Confused (Axis Lines) — Took the line to pass through (\\(0\\), \\(0\\)) because the equation has no \\(y\\) term; at the origin \\(x = 0\\), but every point on the line has \\(x = −3\\).",
        "remediation": "x = a is a vertical line (parallel to the y axis) through (a, 0); y = b is a horizontal line (parallel to the x axis) through (0, b)."
      }
    ]
  },
  {
    "itemId": "d11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Functions",
    "tier": "C",
    "question": "Taxi fares: ₹ \\(90\\) for \\(10\\) km, ₹ \\(150\\) for \\(20\\) km. Fare for \\(25\\) km?",
    "options": [
      {
        "text": "₹ \\(225\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(225\\). Multiplied \\(25\\) km by ₹ \\(9\\), the fare for \\(10\\) km shared out per km: \\(25 × 9 = 225\\). That ignores the starting charge; the extra rate is ₹ \\(6\\) per km.",
        "misconceptionId": "G7-INCOMPLETE:d11-A"
      },
      {
        "text": "₹ \\(195\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(195\\). Added \\(5 × 9 = 45\\) to ₹ \\(150\\), using \\(90 ÷ 10 = 9\\) as the rate per km. The rate comes from the difference: \\((150 − 90) ÷ 10 = 6\\), so \\(150 + 30 = 180\\).",
        "misconceptionId": "G7-OTHER:d11-B"
      },
      {
        "text": "₹ \\(175\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(175\\). Added \\(25\\) km to ₹ \\(150\\), mixing the distance with the money: \\(150 + 25 = 175\\). The extra \\(5\\) km cost \\(5 × 6 = 30\\).",
        "misconceptionId": "G7-OTHER:d11-C"
      },
      {
        "text": "₹ \\(180\\)",
        "correct": true,
        "feedback": "Correct. The extra \\(10\\) km cost \\(150 − 90 = 60\\), so ₹ \\(6\\) per km; \\(5\\) more km add \\(5 × 6 = 30\\): \\(150 + 30 = 180\\), so the fare is ₹ \\(180\\)."
      }
    ],
    "backward": "No Stage 7 source covers finding a rule from two fares and extending it; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-INCOMPLETE:d11-A",
        "description": "Chose ₹ \\(225\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Multiplied \\(25\\) km by ₹ \\(9\\), the fare for \\(10\\) km shared out per km: \\(25 × 9 = 225\\).",
        "remediation": "That ignores the starting charge; the extra rate is ₹ \\(6\\) per km."
      },
      {
        "misconceptionId": "G7-OTHER:d11-B",
        "description": "Chose ₹ \\(195\\)",
        "rootCause": "Not Yet Grouped (Grade 7) — Added \\(5 × 9 = 45\\) to ₹ \\(150\\), using \\(90 ÷ 10 = 9\\) as the rate per km.",
        "remediation": "The rate comes from the difference: \\((150 − 90) ÷ 10 = 6\\), so \\(150 + 30 = 180\\)."
      },
      {
        "misconceptionId": "G7-OTHER:d11-C",
        "description": "Chose ₹ \\(175\\)",
        "rootCause": "Not Yet Grouped (Grade 7) — Added \\(25\\) km to ₹ \\(150\\), mixing the distance with the money: \\(150 + 25 = 175\\).",
        "remediation": "The extra \\(5\\) km cost \\(5 × 6 = 30\\)."
      }
    ]
  },
  {
    "itemId": "d12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Interpreting graphs",
    "tier": "S",
    "question": "A tank holds \\(360\\) litres and loses \\(15\\) litres each minute. Which rule gives the litres \\(y\\) after \\(x\\) minutes?",
    "options": [
      {
        "text": "\\(y = 360x − 15\\)",
        "correct": false,
        "feedback": "Chose \\(y = 360x − 15\\). Used the start as the rate; at \\(2\\) minutes this gives \\(360 × 2 − 15 = 705\\) litres, but the tank has lost water and holds \\(360 − 15 × 2 = 330\\).",
        "misconceptionId": "G7-OTHER:d12-A"
      },
      {
        "text": "\\(y = 15x − 360\\)",
        "correct": false,
        "feedback": "Chose \\(y = 15x − 360\\). Put the start and the loss the wrong way round; at the start, \\(x = 0\\), this gives \\(15 × 0 − 360 = −360\\) litres, but the tank holds \\(360\\).",
        "misconceptionId": "G7-SWAP:d12-B"
      },
      {
        "text": "\\(y = 360 − 15x\\)",
        "correct": true,
        "feedback": "Correct. The tank starts at \\(360\\) and loses \\(15\\) each minute, so \\(y = 360 − 15x\\); at \\(2\\) minutes \\(360 − 15 × 2 = 330\\)."
      },
      {
        "text": "\\(y = 360 + 15x\\)",
        "correct": false,
        "feedback": "Chose \\(y = 360 + 15x\\). Dropped the minus sign, so the tank gains water; at \\(2\\) minutes this gives \\(360 + 15 × 2 = 390\\) litres, but it loses \\(30\\) and holds \\(360 − 30 = 330\\).",
        "misconceptionId": "G7-SIGN:d12-D"
      }
    ],
    "backward": "No Stage 7 source covers matching a story to its rule; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-OTHER:d12-A",
        "description": "Chose \\(y = 360x − 15\\)",
        "rootCause": "Not Yet Grouped (Grade 7) — Used the start as the rate; at \\(2\\) minutes this gives \\(360 × 2 − 15 = 705\\) litres, but the tank has lost water and holds \\(360 − 15 × 2 = 330\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G7-SWAP:d12-B",
        "description": "Chose \\(y = 15x − 360\\)",
        "rootCause": "Values Swapped (Order Confused) — Put the start and the loss the wrong way round; at the start, \\(x = 0\\), this gives \\(15 × 0 − 360 = −360\\) litres, but the tank holds \\(360\\).",
        "remediation": "Label each value before using it, and check it goes in the right place in the formula or answer."
      },
      {
        "misconceptionId": "G7-SIGN:d12-D",
        "description": "Chose \\(y = 360 + 15x\\)",
        "rootCause": "Sign Error (Negative Numbers) — Dropped the minus sign, so the tank gains water; at \\(2\\) minutes this gives \\(360 + 15 × 2 = 390\\) litres, but it loses \\(30\\) and holds \\(360 − 30 = 330\\).",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      }
    ]
  },
  {
    "itemId": "d13",
    "order": 13,
    "cluster": "C1",
    "clusterName": "Term-to-term rules and sequences",
    "tier": "H",
    "question": "Fences of \\(1\\), \\(2\\), \\(3\\) panels need \\(8\\), \\(11\\), \\(14\\) posts. How many panels need \\(71\\) posts?",
    "options": [
      {
        "text": "\\(21\\) panels",
        "correct": false,
        "feedback": "Chose \\(21\\) panels. Subtracted the \\(8\\) posts of the first fence and divided by \\(3\\) \\(((71 − 8) ÷ 3 = 21)\\) but left out the first panel, which is also counted; \\(21 + 1 = 22\\).",
        "misconceptionId": "G7-COUNT:d13-A"
      },
      {
        "text": "\\(24\\) panels",
        "correct": false,
        "feedback": "Chose \\(24\\) panels. Divided the posts by the step (\\(71 ÷ 3\\) is a little under \\(24\\)) and rounded up to \\(24\\), ignoring that the first fence already uses \\(8\\) posts.",
        "misconceptionId": "G7-INCOMPLETE:d13-B"
      },
      {
        "text": "\\(22\\) panels",
        "correct": true,
        "feedback": "Correct. Each extra panel adds \\(3\\) posts \\((11 − 8 = 3)\\). From \\(8\\) posts to \\(71\\) posts is \\(63\\) more, and \\(63 ÷ 3 = 21\\) extra panels, so \\(1 + 21 = 22\\) panels."
      },
      {
        "text": "\\(63\\) panels",
        "correct": false,
        "feedback": "Chose \\(63\\) panels. Subtracted the posts of the first fence \\((71 − 8 = 63)\\) and stopped, giving the extra posts rather than a number of panels; each extra panel adds \\(3\\) posts, and \\(63 ÷ 3 = 21\\).",
        "misconceptionId": "G7-WRONGQ:d13-D"
      }
    ],
    "backward": "No Stage 7 source covers working back from a total in a spatial pattern; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-COUNT:d13-A",
        "description": "Chose \\(21\\) panels",
        "rootCause": "Counting Off-By-One — Subtracted the \\(8\\) posts of the first fence and divided by \\(3\\) \\(((71 − 8) ÷ 3 = 21)\\) but left out the first panel, which is also counted; \\(21 + 1 = 22\\).",
        "remediation": "Count with a small case first and decide whether the end points are included."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:d13-B",
        "description": "Chose \\(24\\) panels",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Divided the posts by the step (\\(71 ÷ 3\\) is a little under \\(24\\)) and rounded up to \\(24\\), ignoring that the first fence already uses \\(8\\) posts.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G7-WRONGQ:d13-D",
        "description": "Chose \\(63\\) panels",
        "rootCause": "Wrong Value Reported — Subtracted the posts of the first fence \\((71 − 8 = 63)\\) and stopped, giving the extra posts rather than a number of panels; each extra panel adds \\(3\\) posts, and \\(63 ÷ 3 = 21\\).",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      }
    ]
  },
  {
    "itemId": "d14",
    "order": 14,
    "cluster": "C4",
    "clusterName": "Tables of values and coordinates",
    "tier": "T",
    "question": "Which step is first wrong? Rule \\(y = 4x − 5\\), \\(x = −3\\). Step 1: \\(4 × (−3) = −12\\). Step 2: \\(−12 − 5 = −7\\). Step 3: The pair is (\\(−3\\), \\(−7\\)).",
    "options": [
      {
        "text": "Step 2",
        "correct": true,
        "feedback": "Correct. Step 1 is right: \\(4 × (−3) = −12\\). Step 2 is wrong: taking \\(5\\) away from \\(−12\\) gives \\(−17\\), not \\(−7\\)."
      },
      {
        "text": "Step 1",
        "correct": false,
        "feedback": "Chose Step 1. Doubted that \\(4 × (−3)\\) is negative; a positive times a negative is negative, so \\(4 × (−3) = −12\\) is right.",
        "misconceptionId": "G7-SIGN:d14-B"
      },
      {
        "text": "Step 3",
        "correct": false,
        "feedback": "Chose Step 3. Saw the wrong \\(y\\) value in the pair, but it was copied from Step 2; the first wrong step is Step 2, where \\(−12 − 5\\) should be \\(−17\\).",
        "misconceptionId": "G7-STEP:d14-C"
      },
      {
        "text": "No step is wrong",
        "correct": false,
        "feedback": "Chose No step is wrong. Read \\(−12 − 5\\) as \\(−12 + 5 = −7\\) and accepted it; taking \\(5\\) away from \\(−12\\) gives \\(−17\\).",
        "misconceptionId": "G7-OTHER:d14-D"
      }
    ],
    "backward": "No Stage 7 source covers finding the first wrong step with a table value; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-SIGN:d14-B",
        "description": "Chose Step 1",
        "rootCause": "Sign Error (Negative Numbers) — Doubted that \\(4 × (−3)\\) is negative; a positive times a negative is negative, so \\(4 × (−3) = −12\\) is right.",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G7-STEP:d14-C",
        "description": "Chose Step 3",
        "rootCause": "Error Location Misidentified — Saw the wrong \\(y\\) value in the pair, but it was copied from Step 2; the first wrong step is Step 2, where \\(−12 − 5\\) should be \\(−17\\).",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G7-OTHER:d14-D",
        "description": "Chose No step is wrong",
        "rootCause": "Not Yet Grouped (Grade 7) — Read \\(−12 − 5\\) as \\(−12 + 5 = −7\\) and accepted it; taking \\(5\\) away from \\(−12\\) gives \\(−17\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "d15",
    "order": 15,
    "cluster": "C2",
    "clusterName": "The nth term",
    "tier": "C",
    "question": "Find the 144th term of \\(\\frac{3n}{4} + 25\\).",
    "options": [
      {
        "text": "\\(61\\)",
        "correct": false,
        "feedback": "Chose \\(61\\). Took a quarter of \\(144\\) and forgot the \\(3\\): \\(144 ÷ 4 = 36\\), and \\(36 + 25 = 61\\). Three quarters is \\(3 × 36 = 108\\), and \\(108 + 25 = 133\\).",
        "misconceptionId": "G7-OTHER:d15-A"
      },
      {
        "text": "\\(108\\)",
        "correct": false,
        "feedback": "Chose \\(108\\). Found three quarters of \\(144\\), \\(108\\), and left out the \\(25\\). Adding it gives \\(108 + 25 = 133\\).",
        "misconceptionId": "G7-INCOMPLETE:d15-B"
      },
      {
        "text": "\\(217\\)",
        "correct": false,
        "feedback": "Chose \\(217\\). Turned the fraction upside down, \\(\\frac{4n}{3}\\): \\(4 × 144 = 576\\) and \\(576 ÷ 3 = 192\\), then \\(192 + 25 = 217\\). Three quarters of \\(144\\) is \\(108\\), so the term is \\(133\\).",
        "misconceptionId": "G7-OTHER:d15-C"
      },
      {
        "text": "\\(133\\)",
        "correct": true,
        "feedback": "Correct. Put \\(n = 144\\): \\(3 × 144 = 432\\), and \\(432 ÷ 4 = 108\\), then \\(108 + 25 = 133\\)."
      }
    ],
    "backward": "No Stage 7 source covers a term from an nth term with a fraction coefficient; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-OTHER:d15-A",
        "description": "Chose \\(61\\)",
        "rootCause": "Not Yet Grouped (Grade 7) — Took a quarter of \\(144\\) and forgot the \\(3\\): \\(144 ÷ 4 = 36\\), and \\(36 + 25 = 61\\).",
        "remediation": "Three quarters is \\(3 × 36 = 108\\), and \\(108 + 25 = 133\\)."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:d15-B",
        "description": "Chose \\(108\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Found three quarters of \\(144\\), \\(108\\), and left out the \\(25\\).",
        "remediation": "Adding it gives \\(108 + 25 = 133\\)."
      },
      {
        "misconceptionId": "G7-OTHER:d15-C",
        "description": "Chose \\(217\\)",
        "rootCause": "Not Yet Grouped (Grade 7) — Turned the fraction upside down, \\(\\frac{4n}{3}\\): \\(4 × 144 = 576\\) and \\(576 ÷ 3 = 192\\), then \\(192 + 25 = 217\\).",
        "remediation": "Three quarters of \\(144\\) is \\(108\\), so the term is \\(133\\)."
      }
    ]
  },
  {
    "itemId": "d16",
    "order": 16,
    "cluster": "C5",
    "clusterName": "Straight-line graphs",
    "tier": "S",
    "question": "Find the gradient and the intercept of \\(y = −5x\\).",
    "options": [
      {
        "text": "gradient \\(5\\) and intercept \\(0\\)",
        "correct": false,
        "feedback": "Chose gradient \\(5\\) and intercept \\(0\\). Dropped the minus sign, reading the gradient as \\(5\\); the \\(−5\\) beside \\(x\\) means the line falls, gradient \\(−5\\).",
        "misconceptionId": "G7-GRADIENT:d16-A"
      },
      {
        "text": "gradient \\(−5\\) and intercept \\(0\\)",
        "correct": true,
        "feedback": "Correct. The \\(−5\\) multiplies \\(x\\), so the gradient is \\(−5\\); there is no constant, and at \\(x = 0\\), \\(−5 × 0 = 0\\), so the intercept is \\(0\\)."
      },
      {
        "text": "gradient \\(−5\\) and intercept \\(−5\\)",
        "correct": false,
        "feedback": "Chose gradient \\(−5\\) and intercept \\(−5\\). Read the \\(−5\\) as both the gradient and the intercept; there is no constant, so the intercept is \\(0\\).",
        "misconceptionId": "G7-GRADIENT:d16-C"
      },
      {
        "text": "gradient \\(0\\) and intercept \\(−5\\)",
        "correct": false,
        "feedback": "Chose gradient \\(0\\) and intercept \\(−5\\). Took the lone number \\(−5\\) as the constant, so the gradient became \\(0\\); but \\(−5\\) multiplies \\(x\\), so it is the gradient.",
        "misconceptionId": "G7-GRADIENT:d16-D"
      }
    ],
    "backward": "No Stage 7 source covers reading a gradient and an intercept from an equation; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-GRADIENT:d16-A",
        "description": "Chose gradient \\(5\\) and intercept \\(0\\)",
        "rootCause": "Gradient of a Graph Misread — Dropped the minus sign, reading the gradient as \\(5\\); the \\(−5\\) beside \\(x\\) means the line falls, gradient \\(−5\\).",
        "remediation": "The gradient is how steep the graph is (change in y ÷ change in x), not how high it is; uphill left to right is positive."
      },
      {
        "misconceptionId": "G7-GRADIENT:d16-C",
        "description": "Chose gradient \\(−5\\) and intercept \\(−5\\)",
        "rootCause": "Gradient of a Graph Misread — Read the \\(−5\\) as both the gradient and the intercept; there is no constant, so the intercept is \\(0\\).",
        "remediation": "The gradient is how steep the graph is (change in y ÷ change in x), not how high it is; uphill left to right is positive."
      },
      {
        "misconceptionId": "G7-GRADIENT:d16-D",
        "description": "Chose gradient \\(0\\) and intercept \\(−5\\)",
        "rootCause": "Gradient of a Graph Misread — Took the lone number \\(−5\\) as the constant, so the gradient became \\(0\\); but \\(−5\\) multiplies \\(x\\), so it is the gradient.",
        "remediation": "The gradient is how steep the graph is (change in y ÷ change in x), not how high it is; uphill left to right is positive."
      }
    ]
  },
  {
    "itemId": "d17",
    "order": 17,
    "cluster": "C3",
    "clusterName": "Functions",
    "tier": "H",
    "question": "Machine: subtract \\(4\\), then multiply by \\(3\\). Output \\(150\\). Which step is first wrong? Step 1: \\(150 ÷ 3 = 50\\). Step 2: \\(50 − 4 = 46\\). Step 3: The input is \\(46\\).",
    "options": [
      {
        "text": "Step 2: the subtraction",
        "correct": true,
        "feedback": "Correct. Undoing subtract \\(4\\) means adding \\(4\\): \\(50 + 4 = 54\\), not \\(50 − 4 = 46\\); check \\((54 − 4) × 3 = 150\\)."
      },
      {
        "text": "No step is wrong",
        "correct": false,
        "feedback": "Chose No step is wrong. Checked \\(150 ÷ 3 = 50\\) and \\(50 − 4 = 46\\) as sums but not whether subtracting undoes subtract \\(4\\); test: \\((46 − 4) × 3 = 126\\), not \\(150\\).",
        "misconceptionId": "G7-REARRANGE:d17-B"
      },
      {
        "text": "Step 1: the division",
        "correct": false,
        "feedback": "Chose Step 1: the division. Doubted dividing by \\(3\\) first; multiply by \\(3\\) is the last operation of the machine, so it is undone first and \\(150 ÷ 3 = 50\\) is right.",
        "misconceptionId": "G7-REARRANGE:d17-C"
      },
      {
        "text": "Step 3: the conclusion",
        "correct": false,
        "feedback": "Chose Step 3: the conclusion. Doubted the final statement; it only repeats the result of Step 2, so the slip is earlier: \\(50 − 4 = 46\\) should be \\(50 + 4 = 54\\).",
        "misconceptionId": "G7-STEP:d17-D"
      }
    ],
    "backward": "No Stage 7 source covers finding the first wrong step when a two-step machine is undone; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-REARRANGE:d17-B",
        "description": "Chose No step is wrong",
        "rootCause": "Inverse Operations Applied in Wrong Order — Checked \\(150 ÷ 3 = 50\\) and \\(50 − 4 = 46\\) as sums but not whether subtracting undoes subtract \\(4\\); test: \\((46 − 4) × 3 = 126\\), not \\(150\\).",
        "remediation": "To change the subject, undo the operations in reverse order, doing the same to both sides each time."
      },
      {
        "misconceptionId": "G7-REARRANGE:d17-C",
        "description": "Chose Step 1: the division",
        "rootCause": "Inverse Operations Applied in Wrong Order — Doubted dividing by \\(3\\) first; multiply by \\(3\\) is the last operation of the machine, so it is undone first and \\(150 ÷ 3 = 50\\) is right.",
        "remediation": "To change the subject, undo the operations in reverse order, doing the same to both sides each time."
      },
      {
        "misconceptionId": "G7-STEP:d17-D",
        "description": "Chose Step 3: the conclusion",
        "rootCause": "Error Location Misidentified — Doubted the final statement; it only repeats the result of Step 2, so the slip is earlier: \\(50 − 4 = 46\\) should be \\(50 + 4 = 54\\).",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      }
    ]
  },
  {
    "itemId": "d18",
    "order": 18,
    "cluster": "C6",
    "clusterName": "Interpreting graphs",
    "tier": "H",
    "question": "Which step is first wrong in reading where line L and line M meet? Step 1: Line L crosses the \\(y\\) axis at (\\(0\\), \\(−2\\)) and line M at (\\(0\\), \\(7\\)). Step 2: Line L rises and line M falls, so they meet. Step 3: They meet where line M crosses the \\(y\\) axis, at (\\(0\\), \\(7\\)).<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 348 404\" width=\"348\" height=\"404\" role=\"img\" aria-label=\"A coordinate grid with x from −2 to 8 and y from −4 to 8; a straight line labelled line L passes through (0, −2) and (2, 2); a straight line labelled line M passes through (0, 7) and (2, 5).\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with x from −2 to 8 and y from −4 to 8; a straight line labelled line L passes through (0, −2) and (2, 2); a straight line labelled line M passes through (0, 7) and (2, 5).</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"34\" x2=\"118\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"34\" x2=\"146\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"34\" x2=\"174\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"34\" x2=\"202\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"230\" y1=\"34\" x2=\"230\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"258\" y1=\"34\" x2=\"258\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"286\" y1=\"34\" x2=\"286\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"314\" y1=\"34\" x2=\"314\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"370\" x2=\"314\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"342\" x2=\"314\" y2=\"342\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"314\" x2=\"314\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"286\" x2=\"314\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"258\" x2=\"314\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"230\" x2=\"314\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"202\" x2=\"314\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"174\" x2=\"314\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"146\" x2=\"314\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"314\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"314\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"314\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"314\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"258\" x2=\"326\" y2=\"258\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"332,258 323,253 323,263\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"90\" y1=\"380\" x2=\"90\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"90,16 85,25 95,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"330\" y=\"278\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">x</text>\n<text class=\"axis-name\" x=\"100\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">y</text>\n<text class=\"xt\" x=\"34\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"xt\" x=\"62\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"xt\" x=\"118\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"146\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"174\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"xt\" x=\"202\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"xt\" x=\"230\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"xt\" x=\"258\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"xt\" x=\"286\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"xt\" x=\"314\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"yt\" x=\"85\" y=\"374\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−4</text>\n<text class=\"yt\" x=\"85\" y=\"346\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−3</text>\n<text class=\"yt\" x=\"85\" y=\"318\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"yt\" x=\"85\" y=\"290\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"yt\" x=\"85\" y=\"234\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"yt\" x=\"85\" y=\"206\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"85\" y=\"178\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"yt\" x=\"85\" y=\"150\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"85\" y=\"122\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"yt\" x=\"85\" y=\"94\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"yt\" x=\"85\" y=\"66\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"yt\" x=\"85\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"origin\" x=\"85\" y=\"273\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<line class=\"line\" x1=\"62\" y1=\"370\" x2=\"230\" y2=\"34\" stroke=\"#1d4ed8\" stroke-width=\"2.5\"/>\n<text class=\"line-label\" x=\"236\" y=\"48\" text-anchor=\"start\" font-size=\"14\" font-weight=\"bold\" fill=\"#1d4ed8\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">line L</text>\n<line class=\"line\" x1=\"62\" y1=\"34\" x2=\"314\" y2=\"286\" stroke=\"#1d4ed8\" stroke-width=\"2.5\"/>\n<text class=\"line-label\" x=\"308\" y=\"300\" text-anchor=\"end\" font-size=\"14\" font-weight=\"bold\" fill=\"#1d4ed8\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">line M</text>\n</svg></div>",
    "options": [
      {
        "text": "Step 2: Line L rises and line M falls, so they meet",
        "correct": false,
        "feedback": "Chose Step 2: Line L rises and line M falls, so they meet. Thought a rising line and a falling line cannot meet; as \\(x\\) grows line L climbs from \\(−2\\) and line M drops from \\(7\\), so they must cross, at (\\(3\\), \\(4\\)).",
        "misconceptionId": "G7-STEP:d18-A"
      },
      {
        "text": "Step 1: Line L crosses the \\(y\\) axis at (\\(0\\), \\(−2\\)) and line M at (\\(0\\), \\(7\\))",
        "correct": false,
        "feedback": "Chose Step 1: Line L crosses the \\(y\\) axis at (\\(0\\), \\(−2\\)) and line M at (\\(0\\), \\(7\\)). Thought both lines cross the \\(y\\) axis at the same point; line L goes through (\\(0\\), \\(−2\\)) and line M through (\\(0\\), \\(7\\)), two different points.",
        "misconceptionId": "G7-STEP:d18-B"
      },
      {
        "text": "Step 3: They meet where line M crosses the \\(y\\) axis, at (\\(0\\), \\(7\\))",
        "correct": true,
        "feedback": "Correct. Line M crosses the \\(y\\) axis at (\\(0\\), \\(7\\)), but line L is at \\(−2\\) there, so (\\(0\\), \\(7\\)) is not on line L; the lines meet at (\\(3\\), \\(4\\)), where line L is \\(2 × 3 − 2 = 4\\) and line M is \\(7 − 3 = 4\\)."
      },
      {
        "text": "No step is wrong in this working",
        "correct": false,
        "feedback": "Chose No step is wrong in this working. Accepted that the meeting point is where a line starts; a meeting point lies on both lines, and (\\(0\\), \\(7\\)) is not on line L, which is at \\(−2\\) when \\(x = 0\\).",
        "misconceptionId": "G7-GRAPHSTORY:d18-D"
      }
    ],
    "backward": "No Stage 7 source covers finding the first wrong step in reading where two lines meet; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-STEP:d18-A",
        "description": "Chose Step 2: Line L rises and line M falls, so they meet",
        "rootCause": "Error Location Misidentified — Thought a rising line and a falling line cannot meet; as \\(x\\) grows line L climbs from \\(−2\\) and line M drops from \\(7\\), so they must cross, at (\\(3\\), \\(4\\)).",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G7-STEP:d18-B",
        "description": "Chose Step 1: Line L crosses the \\(y\\) axis at (\\(0\\), \\(−2\\)) and line M at (\\(0\\), \\(7\\))",
        "rootCause": "Error Location Misidentified — Thought both lines cross the \\(y\\) axis at the same point; line L goes through (\\(0\\), \\(−2\\)) and line M through (\\(0\\), \\(7\\)), two different points.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G7-GRAPHSTORY:d18-D",
        "description": "Chose No step is wrong in this working",
        "rootCause": "Graph Story Misread (Flat, Rising and Falling Sections) — Accepted that the meeting point is where a line starts; a meeting point lies on both lines, and (\\(0\\), \\(7\\)) is not on line L, which is at \\(−2\\) when \\(x = 0\\).",
        "remediation": "Read the graph section by section: rising means increasing, flat means no change, falling means decreasing. Find the rate of the section you need, not the first one."
      }
    ]
  },
  {
    "itemId": "d19",
    "order": 19,
    "cluster": "C2",
    "clusterName": "The nth term",
    "tier": "H",
    "question": "Sequences \\(4\\), \\(9\\), \\(14\\), \\(19\\) and \\(45\\), \\(42\\), \\(39\\), \\(36\\): from which term is the first sequence larger?",
    "options": [
      {
        "text": "from the 6th term onwards",
        "correct": false,
        "feedback": "Chose from the 6th term onwards. Solved \\(5n − 1 = 48 − 3n\\) to get \\(8n = 49\\) and \\(n = 6.125\\), then rounded down to \\(6\\). At the 6th term the first gives \\(29\\) and the second \\(30\\), still behind; the 7th gives \\(34\\) against \\(27\\).",
        "misconceptionId": "G7-POSITION:d19-A"
      },
      {
        "text": "from the 25th term onwards",
        "correct": false,
        "feedback": "Chose from the 25th term onwards. Wrote the falling sequence with a positive coefficient, \\(3n + 48\\), so \\(5n − 1 &gt; 3n + 48\\) gives \\(2n &gt; 49\\) and \\(n &gt; 24.5\\). But the second sequence falls: its first term is \\(48 − 3 = 45\\).",
        "misconceptionId": "G7-NTHRULE:d19-B"
      },
      {
        "text": "from the 11th term onwards",
        "correct": false,
        "feedback": "Chose from the 11th term onwards. Wrote the first sequence as \\(n + 5\\), adding its difference to \\(n\\), so \\(n + 5 &gt; 48 − 3n\\) gives \\(4n &gt; 43\\) and \\(n &gt; 10.75\\). But \\(n + 5\\) gives \\(6\\) at \\(n = 1\\), and the first term is \\(4\\).",
        "misconceptionId": "G7-OTHER:d19-C"
      },
      {
        "text": "from the 7th term onwards",
        "correct": true,
        "feedback": "Correct. The rules are \\(5n − 1\\) and \\(48 − 3n\\). At \\(n = 6\\) they give \\(29\\) and \\(30\\); at \\(n = 7\\) they give \\(34\\) and \\(27\\), and the first stays ahead after that."
      }
    ],
    "backward": "No Stage 7 source covers comparing two sequences through their nth terms; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-POSITION:d19-A",
        "description": "Chose from the 6th term onwards",
        "rootCause": "Position and Value Mixed Up (Nth Rule) — Solved \\(5n − 1 = 48 − 3n\\) to get \\(8n = 49\\) and \\(n = 6.125\\), then rounded down to \\(6\\).",
        "remediation": "At the 6th term the first gives \\(29\\) and the second \\(30\\), still behind; the 7th gives \\(34\\) against \\(27\\)."
      },
      {
        "misconceptionId": "G7-NTHRULE:d19-B",
        "description": "Chose from the 25th term onwards",
        "rootCause": "Nth Rule Built Wrongly (Starting Value Missed) — Wrote the falling sequence with a positive coefficient, \\(3n + 48\\), so \\(5n − 1 &gt; 3n + 48\\) gives \\(2n &gt; 49\\) and \\(n &gt; 24.5\\).",
        "remediation": "But the second sequence falls: its first term is \\(48 − 3 = 45\\)."
      },
      {
        "misconceptionId": "G7-OTHER:d19-C",
        "description": "Chose from the 11th term onwards",
        "rootCause": "Not Yet Grouped (Grade 7) — Wrote the first sequence as \\(n + 5\\), adding its difference to \\(n\\), so \\(n + 5 &gt; 48 − 3n\\) gives \\(4n &gt; 43\\) and \\(n &gt; 10.75\\).",
        "remediation": "But \\(n + 5\\) gives \\(6\\) at \\(n = 1\\), and the first term is \\(4\\)."
      }
    ]
  },
  {
    "itemId": "d20",
    "order": 20,
    "cluster": "C5",
    "clusterName": "Straight-line graphs",
    "tier": "H",
    "question": "Which step is first wrong for the line through (\\(−1\\), \\(5\\)) and (\\(3\\), \\(−3\\))? Step 1: rise \\(−3 − 5 = −8\\). Step 2: run \\(3 − 1 = 2\\). Step 3: gradient \\(−8 ÷ 2 = −4\\). Step 4: at (\\(−1\\), \\(5\\)), \\(−4 × (−1) = 4\\), so the intercept is \\(5 − 4 = 1\\).",
    "options": [
      {
        "text": "Step 1: rise \\(−3 − 5 = −8\\)",
        "correct": false,
        "feedback": "Chose Step 1: rise \\(−3 − 5 = −8\\). Took \\(−3 − 5\\) as \\(−2\\), subtracting \\(3\\) from \\(5\\) and ignoring the minus sign; but \\(−3 − 5 = −8\\), so Step 1 is right.",
        "misconceptionId": "G7-STEP:d20-A"
      },
      {
        "text": "Step 2: run \\(3 − 1 = 2\\)",
        "correct": true,
        "feedback": "Correct. Step 2 takes \\(3 − 1 = 2\\), losing the sign of the \\(−1\\); \\(x\\) goes from \\(−1\\) to \\(3\\), so the run is \\(3 − (−1) = 4\\), and the gradient is \\(−8 ÷ 4 = −2\\)."
      },
      {
        "text": "Step 3: gradient \\(−8 ÷ 2 = −4\\)",
        "correct": false,
        "feedback": "Chose Step 3: gradient \\(−8 ÷ 2 = −4\\). Expected a positive answer because both numbers looked large, writing \\(4\\); but \\(−8 ÷ 2 = −4\\) follows from Step 2, so Step 3 is right.",
        "misconceptionId": "G7-STEP:d20-C"
      },
      {
        "text": "Step 4: at (\\(−1\\), \\(5\\)), \\(−4 × (−1) = 4\\), so the intercept is \\(5 − 4 = 1\\)",
        "correct": false,
        "feedback": "Chose Step 4: at (\\(−1\\), \\(5\\)), \\(−4 × (−1) = 4\\), so the intercept is \\(5 − 4 = 1\\). Treated \\(−4 × (−1)\\) as \\(−4\\), expecting the intercept \\(5 − (−4) = 9\\); but \\(−4 × (−1) = 4\\), so Step 4 follows from Step 3.",
        "misconceptionId": "G7-STEP:d20-D"
      }
    ],
    "backward": "No Stage 7 source covers finding the first wrong step in a gradient working; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-STEP:d20-A",
        "description": "Chose Step 1: rise \\(−3 − 5 = −8\\)",
        "rootCause": "Error Location Misidentified — Took \\(−3 − 5\\) as \\(−2\\), subtracting \\(3\\) from \\(5\\) and ignoring the minus sign; but \\(−3 − 5 = −8\\), so Step 1 is right.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G7-STEP:d20-C",
        "description": "Chose Step 3: gradient \\(−8 ÷ 2 = −4\\)",
        "rootCause": "Error Location Misidentified — Expected a positive answer because both numbers looked large, writing \\(4\\); but \\(−8 ÷ 2 = −4\\) follows from Step 2, so Step 3 is right.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G7-STEP:d20-D",
        "description": "Chose Step 4: at (\\(−1\\), \\(5\\)), \\(−4 × (−1) = 4\\), so the intercept is \\(5 − 4 = 1\\)",
        "rootCause": "Error Location Misidentified — Treated \\(−4 × (−1)\\) as \\(−4\\), expecting the intercept \\(5 − (−4) = 9\\); but \\(−4 × (−1) = 4\\), so Step 4 follows from Step 3.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      }
    ]
  }
];

const recheckItems = [
  {
    "itemId": "r1",
    "order": 1,
    "cluster": "C3",
    "clusterName": "Functions",
    "question": "Machine: multiply by \\(4\\), then subtract \\(6\\). Output \\(154\\). Which step is first wrong? Step 1: \\(154 − 6 = 148\\). Step 2: \\(148 ÷ 4 = 37\\). Step 3: The input is \\(37\\).",
    "options": [
      {
        "text": "No step is wrong",
        "correct": false,
        "feedback": "Chose No step is wrong. Trusted the working because \\(148 ÷ 4\\) divides exactly, giving \\(37\\) with no remainder; an exact division does not show that the first line undid subtract \\(6\\) the right way.",
        "misconceptionId": "G7-WRONGOP:r1-A"
      },
      {
        "text": "Step 2",
        "correct": false,
        "feedback": "Chose Step 2. Thought the division should wait until after the input was found, so \\(148 ÷ 4\\) looked out of place; the last operation, multiply by \\(4\\), is undone second, so the order of the lines is right.",
        "misconceptionId": "G7-REARRANGE:r1-B"
      },
      {
        "text": "Step 1",
        "correct": true,
        "feedback": "Correct. Undoing subtract \\(6\\) means adding \\(6\\): \\(154 + 6 = 160\\), not \\(154 − 6 = 148\\); then \\(160 ÷ 4 = 40\\)."
      },
      {
        "text": "Step 3",
        "correct": false,
        "feedback": "Chose Step 3. Took \"The input is \\(37\\)\" as unsupported because it shows no check by putting \\(37\\) back in; it is only the answer carried from the line before, so the slip is earlier.",
        "misconceptionId": "G7-INCOMPLETE:r1-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the first wrong step when a two-step machine is undone.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-WRONGOP:r1-A",
        "description": "Chose No step is wrong",
        "rootCause": "Wrong Operation Substituted — Trusted the working because \\(148 ÷ 4\\) divides exactly, giving \\(37\\) with no remainder; an exact division does not show that the first line undid subtract \\(6\\) the right way.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G7-REARRANGE:r1-B",
        "description": "Chose Step 2",
        "rootCause": "Inverse Operations Applied in Wrong Order — Thought the division should wait until after the input was found, so \\(148 ÷ 4\\) looked out of place; the last operation, multiply by \\(4\\), is undone second, so the order of the lines is right.",
        "remediation": "To change the subject, undo the operations in reverse order, doing the same to both sides each time."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:r1-D",
        "description": "Chose Step 3",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Took \"The input is \\(37\\)\" as unsupported because it shows no check by putting \\(37\\) back in; it is only the answer carried from the line before, so the slip is earlier.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "r2",
    "order": 2,
    "cluster": "C6",
    "clusterName": "Interpreting graphs",
    "question": "Which step is first wrong in finding where \\(y = 3x + 2\\); \\(y = 14 − x\\) meet? Step 1: At \\(x = 0\\) the rules give \\(2\\) and \\(14\\). Step 2: So the lines meet on the \\(y\\) axis, at (\\(0\\), \\(2\\)). Step 3: So (\\(0\\), \\(2\\)) is on both lines.",
    "options": [
      {
        "text": "Step 1: At \\(x = 0\\) the rules give \\(2\\) and \\(14\\)",
        "correct": false,
        "feedback": "Chose Step 1: At \\(x = 0\\) the rules give \\(2\\) and \\(14\\). Added the \\(3\\) and the \\(2\\), \\(3 + 2 = 5\\), and doubted the value at \\(x = 0\\); the \\(3\\) multiplies \\(x\\), so \\(3 × 0 + 2 = 2\\), and \\(14 − 0 = 14\\), so the step is right.",
        "misconceptionId": "G7-WRONGOP:r2-A"
      },
      {
        "text": "No step is wrong in this working",
        "correct": false,
        "feedback": "Chose No step is wrong in this working. Accepted that lines which both cross the \\(y\\) axis must meet there; they cross it at \\(2\\) and at \\(14\\), and they meet at (\\(3\\), \\(11\\)), off the axis.",
        "misconceptionId": "G7-INTERCEPT:r2-B"
      },
      {
        "text": "Step 3: So (\\(0\\), \\(2\\)) is on both lines",
        "correct": false,
        "feedback": "Chose Step 3: So (\\(0\\), \\(2\\)) is on both lines. Blamed the last line because it states the result; it only repeats the point from Step 2, which is where the slip is, since the second line is at \\(14\\) when \\(x = 0\\).",
        "misconceptionId": "G7-STEP:r2-C"
      },
      {
        "text": "Step 2: So the lines meet on the \\(y\\) axis, at (\\(0\\), \\(2\\))",
        "correct": true,
        "feedback": "Correct. The rules give \\(2\\) and \\(14\\) at \\(x = 0\\), which are different points on the \\(y\\) axis, so the lines do not meet there; they meet at (\\(3\\), \\(11\\)), where \\(3 × 3 + 2 = 11\\) and \\(14 − 3 = 11\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the first wrong step in reading where two lines meet.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-WRONGOP:r2-A",
        "description": "Chose Step 1: At \\(x = 0\\) the rules give \\(2\\) and \\(14\\)",
        "rootCause": "Wrong Operation Substituted — Added the \\(3\\) and the \\(2\\), \\(3 + 2 = 5\\), and doubted the value at \\(x = 0\\); the \\(3\\) multiplies \\(x\\), so \\(3 × 0 + 2 = 2\\), and \\(14 − 0 = 14\\), so the step is right.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G7-INTERCEPT:r2-B",
        "description": "Chose No step is wrong in this working",
        "rootCause": "Axis Crossing Taken for the Point Asked For — Accepted that lines which both cross the \\(y\\) axis must meet there; they cross it at \\(2\\) and at \\(14\\), and they meet at (\\(3\\), \\(11\\)), off the axis.",
        "remediation": "An axis crossing is where the other coordinate is 0; check whether the question wants that point or a different one on the curve."
      },
      {
        "misconceptionId": "G7-STEP:r2-C",
        "description": "Chose Step 3: So (\\(0\\), \\(2\\)) is on both lines",
        "rootCause": "Error Location Misidentified — Blamed the last line because it states the result; it only repeats the point from Step 2, which is where the slip is, since the second line is at \\(14\\) when \\(x = 0\\).",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      }
    ]
  },
  {
    "itemId": "r3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "The nth term",
    "question": "Sequence \\(8\\), \\(12\\), \\(16\\), \\(20\\) and the table: from which term is the first sequence larger? Table: (\\(1\\), \\(64\\)), (\\(2\\), \\(61\\)), (\\(3\\), \\(58\\))",
    "options": [
      {
        "text": "from the 10th term onwards",
        "correct": true,
        "feedback": "Correct. The rules are \\(4n + 4\\) and \\(67 − 3n\\). At \\(n = 9\\) both give \\(40\\); at \\(n = 10\\) they give \\(44\\) and \\(37\\), and the first stays ahead after that."
      },
      {
        "text": "from the 9th term onwards",
        "correct": false,
        "feedback": "Chose from the 9th term onwards. Stopped at the 9th term, where the two are level: \\(4 × 9 + 4 = 40\\) and \\(67 − 3 × 9 = 40\\). The first is larger only from the 10th term: \\(44\\) against \\(37\\).",
        "misconceptionId": "G7-POSITION:r3-B"
      },
      {
        "text": "from the 11th term onwards",
        "correct": false,
        "feedback": "Chose from the 11th term onwards. Wrote the first sequence as \\(4n − 4\\), with the sign of its constant wrong, since \\(4 × 1 − 4 = 0\\) but the first term is \\(8\\). Then \\(7n &gt; 71\\) gives the 11th term, one too late.",
        "misconceptionId": "G7-SIGN:r3-C"
      },
      {
        "text": "from the 64th term onwards",
        "correct": false,
        "feedback": "Chose from the 64th term onwards. Wrote the falling sequence with a positive coefficient, \\(3n + 67\\), so \\(4n + 4 &gt; 3n + 67\\) gives \\(n &gt; 63\\). But the table falls: its first value is \\(64\\), and \\(67 − 3 = 64\\).",
        "misconceptionId": "G7-NTHRULE:r3-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for comparing two sequences through their nth terms, from a list and a table.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-POSITION:r3-B",
        "description": "Chose from the 9th term onwards",
        "rootCause": "Position and Value Mixed Up (Nth Rule) — Stopped at the 9th term, where the two are level: \\(4 × 9 + 4 = 40\\) and \\(67 − 3 × 9 = 40\\).",
        "remediation": "The first is larger only from the 10th term: \\(44\\) against \\(37\\)."
      },
      {
        "misconceptionId": "G7-SIGN:r3-C",
        "description": "Chose from the 11th term onwards",
        "rootCause": "Sign Error (Negative Numbers) — Wrote the first sequence as \\(4n − 4\\), with the sign of its constant wrong, since \\(4 × 1 − 4 = 0\\) but the first term is \\(8\\).",
        "remediation": "Then \\(7n &gt; 71\\) gives the 11th term, one too late."
      },
      {
        "misconceptionId": "G7-NTHRULE:r3-D",
        "description": "Chose from the 64th term onwards",
        "rootCause": "Nth Rule Built Wrongly (Starting Value Missed) — Wrote the falling sequence with a positive coefficient, \\(3n + 67\\), so \\(4n + 4 &gt; 3n + 67\\) gives \\(n &gt; 63\\).",
        "remediation": "But the table falls: its first value is \\(64\\), and \\(67 − 3 = 64\\)."
      }
    ]
  },
  {
    "itemId": "r4",
    "order": 4,
    "cluster": "C2",
    "clusterName": "The nth term",
    "question": "Which step is first wrong? Finding the nth term of \\(14\\), \\(11\\), \\(8\\), \\(5\\). Step 1: The terms fall by \\(3\\) each time, so start with \\(−3n\\). Step 2: At \\(n = 1\\); \\(−3n\\) gives \\(−3 × 1 = −3\\). Step 3: Take away \\(−3\\) from the first term \\(14\\): \\(14 − 3 = 11\\), so the nth term is \\(−3n + 11\\).",
    "options": [
      {
        "text": "Step 1: The terms fall by \\(3\\) each time, so start with \\(−3n\\)",
        "correct": false,
        "feedback": "Chose Step 1: The terms fall by \\(3\\) each time, so start with \\(−3n\\). Read \\(−3n\\) as \\(n − 3\\) and doubted the form of the rule. The rule \\(−3n\\) means \\(−3\\) times \\(n\\): at \\(n = 2\\) it gives \\(−3 × 2 = −6\\), while \\(n − 3\\) gives \\(2 − 3 = −1\\).",
        "misconceptionId": "G7-STEP:r4-A"
      },
      {
        "text": "Step 3: Take away \\(−3\\) from the first term \\(14\\): \\(14 − 3 = 11\\), so the nth term is \\(−3n + 11\\)",
        "correct": true,
        "feedback": "Correct. Steps \\(1\\) and \\(2\\) are right. Taking away \\(−3\\) adds \\(3\\), so Step 3 should read \\(14 − (−3) = 17\\), not \\(14 − 3 = 11\\); the rule is \\(−3n + 17\\), and Step 3 is the first wrong step."
      },
      {
        "text": "Step 2: At \\(n = 1\\); \\(−3n\\) gives \\(−3 × 1 = −3\\)",
        "correct": false,
        "feedback": "Chose Step 2: At \\(n = 1\\); \\(−3n\\) gives \\(−3 × 1 = −3\\). Thought \\(−3 × 1\\) should be positive \\(3\\), losing the minus sign. A positive times a negative is negative: \\(−3 × 1 = −3\\), so Step 2 is right.",
        "misconceptionId": "G7-SIGN:r4-C"
      },
      {
        "text": "No step is wrong in finding the nth term of \\(14\\), \\(11\\), \\(8\\), \\(5\\)",
        "correct": false,
        "feedback": "Chose No step is wrong in finding the nth term of \\(14\\), \\(11\\), \\(8\\), \\(5\\). Accepted \\(14 − 3 = 11\\) as the constant. Check the rule \\(−3n + 11\\) at \\(n = 1\\): \\(−3 × 1 + 11 = 8\\), not the first term \\(14\\).",
        "misconceptionId": "G7-NTHRULE:r4-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the first wrong step in finding an nth term with a negative coefficient.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-STEP:r4-A",
        "description": "Chose Step 1: The terms fall by \\(3\\) each time, so start with \\(−3n\\)",
        "rootCause": "Error Location Misidentified — Read \\(−3n\\) as \\(n − 3\\) and doubted the form of the rule.",
        "remediation": "The rule \\(−3n\\) means \\(−3\\) times \\(n\\): at \\(n = 2\\) it gives \\(−3 × 2 = −6\\), while \\(n − 3\\) gives \\(2 − 3 = −1\\)."
      },
      {
        "misconceptionId": "G7-SIGN:r4-C",
        "description": "Chose Step 2: At \\(n = 1\\); \\(−3n\\) gives \\(−3 × 1 = −3\\)",
        "rootCause": "Sign Error (Negative Numbers) — Thought \\(−3 × 1\\) should be positive \\(3\\), losing the minus sign.",
        "remediation": "A positive times a negative is negative: \\(−3 × 1 = −3\\), so Step 2 is right."
      },
      {
        "misconceptionId": "G7-NTHRULE:r4-D",
        "description": "Chose No step is wrong in finding the nth term of \\(14\\), \\(11\\), \\(8\\), \\(5\\)",
        "rootCause": "Nth Rule Built Wrongly (Starting Value Missed) — Accepted \\(14 − 3 = 11\\) as the constant.",
        "remediation": "Check the rule \\(−3n + 11\\) at \\(n = 1\\): \\(−3 × 1 + 11 = 8\\), not the first term \\(14\\)."
      }
    ]
  },
  {
    "itemId": "r5",
    "order": 5,
    "cluster": "C5",
    "clusterName": "Straight-line graphs",
    "question": "A line passes through (\\(1\\), \\(−2\\)) and (\\(3\\), \\(4\\)). Which equation is it?",
    "options": [
      {
        "text": "\\(y = −5x + 3\\)",
        "correct": false,
        "feedback": "Chose \\(y = −5x + 3\\). Swapped the two numbers, writing \\(−5x + 3\\); the gradient is \\(3\\) and the intercept is \\(−5\\).",
        "misconceptionId": "G7-GRADIENT:r5-A"
      },
      {
        "text": "\\(y = 3x + 5\\)",
        "correct": false,
        "feedback": "Chose \\(y = 3x + 5\\). Dropped the minus sign on the intercept, making it \\(5\\); the working gives \\(−2 − 3 = −5\\).",
        "misconceptionId": "G7-INTERCEPT:r5-B"
      },
      {
        "text": "\\(y = 3x + 1\\)",
        "correct": false,
        "feedback": "Chose \\(y = 3x + 1\\). Added the \\(3\\) instead of subtracting it, getting \\(−2 + 3 = 1\\) for the intercept; at \\(x = 1\\) the \\(3x\\) part is \\(3\\), so the intercept is \\(−2 − 3 = −5\\).",
        "misconceptionId": "G7-OPSWAP:r5-C"
      },
      {
        "text": "\\(y = 3x − 5\\)",
        "correct": true,
        "feedback": "Correct. The gradient is \\((4 − (−2)) ÷ (3 − 1) = 6 ÷ 2 = 3\\); at \\(x = 1\\), \\(3 × 1 = 3\\) and \\(−2 − 3 = −5\\), so the intercept is \\(−5\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for writing the equation of a line from two points.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-GRADIENT:r5-A",
        "description": "Chose \\(y = −5x + 3\\)",
        "rootCause": "Gradient of a Graph Misread — Swapped the two numbers, writing \\(−5x + 3\\); the gradient is \\(3\\) and the intercept is \\(−5\\).",
        "remediation": "The gradient is how steep the graph is (change in y ÷ change in x), not how high it is; uphill left to right is positive."
      },
      {
        "misconceptionId": "G7-INTERCEPT:r5-B",
        "description": "Chose \\(y = 3x + 5\\)",
        "rootCause": "Axis Crossing Taken for the Point Asked For — Dropped the minus sign on the intercept, making it \\(5\\); the working gives \\(−2 − 3 = −5\\).",
        "remediation": "An axis crossing is where the other coordinate is 0; check whether the question wants that point or a different one on the curve."
      },
      {
        "misconceptionId": "G7-OPSWAP:r5-C",
        "description": "Chose \\(y = 3x + 1\\)",
        "rootCause": "Wrong Operation Substituted — Added the \\(3\\) instead of subtracting it, getting \\(−2 + 3 = 1\\) for the intercept; at \\(x = 1\\) the \\(3x\\) part is \\(3\\), so the intercept is \\(−2 − 3 = −5\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "r6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Interpreting graphs",
    "question": "Litres in a pool, from the table. How many litres at \\(6\\) minutes? Table: (\\(0\\), \\(40\\)), (\\(2\\), \\(240\\)), (\\(4\\), \\(240\\)), (\\(8\\), \\(460\\))",
    "options": [
      {
        "text": "\\(330\\) litres",
        "correct": false,
        "feedback": "Chose \\(330\\) litres. Multiplied the last rate by \\(6\\) minutes, \\(55 × 6 = 330\\), and left out the \\(240\\) litres already there at \\(4\\) minutes; add them in: \\(240 + 110 = 350\\).",
        "misconceptionId": "G7-GRAPHSTORY:r6-A"
      },
      {
        "text": "\\(350\\) litres",
        "correct": true,
        "feedback": "Correct. From \\(4\\) to \\(8\\) minutes the pool gains \\(460 − 240 = 220\\), which is \\(55\\) a minute; from \\(4\\) to \\(6\\) minutes that is \\(2 × 55 = 110\\), and \\(240 + 110 = 350\\)."
      },
      {
        "text": "\\(295\\) litres",
        "correct": false,
        "feedback": "Chose \\(295\\) litres. Added the rate once, \\(240 + 55 = 295\\), which is only one more minute; from \\(4\\) to \\(6\\) minutes is \\(2\\) minutes, so \\(240 + 2 × 55 = 350\\).",
        "misconceptionId": "G7-INCOMPLETE:r6-C"
      },
      {
        "text": "\\(440\\) litres",
        "correct": false,
        "feedback": "Chose \\(440\\) litres. Used the first rate, \\((240 − 40) ÷ 2 = 100\\) a minute, for the \\(2\\) minutes after \\(4\\): \\(2 × 100 = 200\\) and \\(240 + 200 = 440\\); the rate after \\(4\\) minutes is \\(55\\), so \\(240 + 110 = 350\\).",
        "misconceptionId": "G7-GRAPHSTORY:r6-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for reading a journey with a flat section and a changed rate.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-GRAPHSTORY:r6-A",
        "description": "Chose \\(330\\) litres",
        "rootCause": "Graph Story Misread (Flat, Rising and Falling Sections) — Multiplied the last rate by \\(6\\) minutes, \\(55 × 6 = 330\\), and left out the \\(240\\) litres already there at \\(4\\) minutes; add them in: \\(240 + 110 = 350\\).",
        "remediation": "Read the graph section by section: rising means increasing, flat means no change, falling means decreasing. Find the rate of the section you need, not the first one."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:r6-C",
        "description": "Chose \\(295\\) litres",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Added the rate once, \\(240 + 55 = 295\\), which is only one more minute; from \\(4\\) to \\(6\\) minutes is \\(2\\) minutes, so \\(240 + 2 × 55 = 350\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G7-GRAPHSTORY:r6-D",
        "description": "Chose \\(440\\) litres",
        "rootCause": "Graph Story Misread (Flat, Rising and Falling Sections) — Used the first rate, \\((240 − 40) ÷ 2 = 100\\) a minute, for the \\(2\\) minutes after \\(4\\): \\(2 × 100 = 200\\) and \\(240 + 200 = 440\\); the rate after \\(4\\) minutes is \\(55\\), so \\(240 + 110 = 350\\).",
        "remediation": "Read the graph section by section: rising means increasing, flat means no change, falling means decreasing. Find the rate of the section you need, not the first one."
      }
    ]
  },
  {
    "itemId": "r7",
    "order": 7,
    "cluster": "C2",
    "clusterName": "The nth term",
    "question": "Sticks in fences are in the table. How many sticks in fence \\(30\\)? Table: (\\(1\\), \\(7\\)), (\\(2\\), \\(11\\)), (\\(3\\), \\(15\\))",
    "options": [
      {
        "text": "\\(123\\) sticks",
        "correct": true,
        "feedback": "Correct. The difference is \\(4\\) and \\(7 − 4 = 3\\), so the rule is \\(4n + 3\\). Then \\(4 × 30 = 120\\) and \\(120 + 3 = 123\\)."
      },
      {
        "text": "\\(34\\) sticks",
        "correct": false,
        "feedback": "Chose \\(34\\) sticks. Added the difference to the fence number, \\(30 + 4 = 34\\), instead of multiplying. The rule \\(4n + 3\\) gives \\(4 × 30 + 3 = 123\\).",
        "misconceptionId": "G7-OPSWAP:r7-B"
      },
      {
        "text": "\\(94\\) sticks",
        "correct": false,
        "feedback": "Chose \\(94\\) sticks. Swapped the coefficient and the constant, \\(3n + 4\\): \\(3 × 30 + 4 = 94\\). But \\(3n + 4\\) gives \\(7\\) at \\(n = 1\\) and \\(10\\) at \\(n = 2\\), not \\(11\\).",
        "misconceptionId": "G7-NTHRULE:r7-C"
      },
      {
        "text": "\\(120\\) sticks",
        "correct": false,
        "feedback": "Chose \\(120\\) sticks. Used the difference \\(4\\) as the whole rule: \\(4 × 30 = 120\\), with no constant. At \\(n = 1\\), \\(4n\\) gives \\(4\\), but the first fence has \\(7\\).",
        "misconceptionId": "G7-NTHRULE:r7-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the nth term of a pattern from a table and a far term of it.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-OPSWAP:r7-B",
        "description": "Chose \\(34\\) sticks",
        "rootCause": "Wrong Operation Substituted — Added the difference to the fence number, \\(30 + 4 = 34\\), instead of multiplying.",
        "remediation": "The rule \\(4n + 3\\) gives \\(4 × 30 + 3 = 123\\)."
      },
      {
        "misconceptionId": "G7-NTHRULE:r7-C",
        "description": "Chose \\(94\\) sticks",
        "rootCause": "Nth Rule Built Wrongly (Starting Value Missed) — Swapped the coefficient and the constant, \\(3n + 4\\): \\(3 × 30 + 4 = 94\\).",
        "remediation": "But \\(3n + 4\\) gives \\(7\\) at \\(n = 1\\) and \\(10\\) at \\(n = 2\\), not \\(11\\)."
      },
      {
        "misconceptionId": "G7-NTHRULE:r7-D",
        "description": "Chose \\(120\\) sticks",
        "rootCause": "Nth Rule Built Wrongly (Starting Value Missed) — Used the difference \\(4\\) as the whole rule: \\(4 × 30 = 120\\), with no constant.",
        "remediation": "At \\(n = 1\\), \\(4n\\) gives \\(4\\), but the first fence has \\(7\\)."
      }
    ]
  },
  {
    "itemId": "r8",
    "order": 8,
    "cluster": "C5",
    "clusterName": "Straight-line graphs",
    "question": "Which statement about line L is true?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 404 404\" width=\"404\" height=\"404\" role=\"img\" aria-label=\"A coordinate grid with x from −6 to 6 and y from −6 to 6; a straight line labelled line L passes through (−5, −4) and (3, −4).\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with x from −6 to 6 and y from −6 to 6; a straight line labelled line L passes through (−5, −4) and (3, −4).</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"34\" x2=\"118\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"34\" x2=\"146\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"34\" x2=\"174\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"34\" x2=\"202\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"230\" y1=\"34\" x2=\"230\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"258\" y1=\"34\" x2=\"258\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"286\" y1=\"34\" x2=\"286\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"314\" y1=\"34\" x2=\"314\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"342\" y1=\"34\" x2=\"342\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"370\" y1=\"34\" x2=\"370\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"370\" x2=\"370\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"342\" x2=\"370\" y2=\"342\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"314\" x2=\"370\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"286\" x2=\"370\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"258\" x2=\"370\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"230\" x2=\"370\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"202\" x2=\"370\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"174\" x2=\"370\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"146\" x2=\"370\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"370\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"370\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"370\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"370\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"202\" x2=\"382\" y2=\"202\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"388,202 379,197 379,207\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"202\" y1=\"380\" x2=\"202\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"202,16 197,25 207,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"386\" y=\"222\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">x</text>\n<text class=\"axis-name\" x=\"212\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">y</text>\n<text class=\"xt\" x=\"34\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−6</text>\n<text class=\"xt\" x=\"62\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−5</text>\n<text class=\"xt\" x=\"90\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−4</text>\n<text class=\"xt\" x=\"118\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−3</text>\n<text class=\"xt\" x=\"146\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"xt\" x=\"174\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"xt\" x=\"230\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"258\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"286\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"xt\" x=\"314\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"xt\" x=\"342\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"xt\" x=\"370\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"yt\" x=\"197\" y=\"374\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−6</text>\n<text class=\"yt\" x=\"197\" y=\"346\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−5</text>\n<text class=\"yt\" x=\"197\" y=\"318\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−4</text>\n<text class=\"yt\" x=\"197\" y=\"290\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−3</text>\n<text class=\"yt\" x=\"197\" y=\"262\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−2</text>\n<text class=\"yt\" x=\"197\" y=\"234\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">−1</text>\n<text class=\"yt\" x=\"197\" y=\"178\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"yt\" x=\"197\" y=\"150\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"197\" y=\"122\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"yt\" x=\"197\" y=\"94\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"197\" y=\"66\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"yt\" x=\"197\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"origin\" x=\"197\" y=\"217\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<line class=\"line\" x1=\"34\" y1=\"314\" x2=\"370\" y2=\"314\" stroke=\"#1d4ed8\" stroke-width=\"2.5\"/>\n<text class=\"line-label\" x=\"364\" y=\"308\" text-anchor=\"end\" font-size=\"14\" font-weight=\"bold\" fill=\"#1d4ed8\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">line L</text>\n</svg></div>",
    "options": [
      {
        "text": "it crosses the \\(y\\) axis at (\\(−4\\), \\(0\\))",
        "correct": false,
        "feedback": "Chose it crosses the \\(y\\) axis at (\\(−4\\), \\(0\\)). Swapped the coordinates inside the pair, writing (\\(−4\\), \\(0\\)); that point is on the \\(x\\) axis, but the line meets the \\(y\\) axis where \\(x = 0\\), at (\\(0\\), \\(−4\\)).",
        "misconceptionId": "G7-INTERCEPT:r8-A"
      },
      {
        "text": "it crosses the \\(y\\) axis at (\\(0\\), \\(4\\))",
        "correct": false,
        "feedback": "Chose it crosses the \\(y\\) axis at (\\(0\\), \\(4\\)). Dropped the minus sign of the height, reading \\(y = 4\\); the line is below the \\(x\\) axis, at \\(y = −4\\).",
        "misconceptionId": "G7-SIGN:r8-B"
      },
      {
        "text": "it crosses the \\(y\\) axis at (\\(0\\), \\(−4\\))",
        "correct": true,
        "feedback": "Correct. Line L is horizontal at height \\(−4\\), so every point has \\(y = −4\\) and it meets the \\(y\\) axis, where \\(x = 0\\), at (\\(0\\), \\(−4\\))."
      },
      {
        "text": "it crosses the \\(x\\) axis at (\\(−4\\), \\(0\\))",
        "correct": false,
        "feedback": "Chose it crosses the \\(x\\) axis at (\\(−4\\), \\(0\\)). Read the height \\(−4\\) as a crossing of the \\(x\\) axis; a horizontal line is parallel to the \\(x\\) axis and never meets it, and (\\(−4\\), \\(0\\)) has \\(y = 0\\), not \\(−4\\).",
        "misconceptionId": "G7-INTERCEPT:r8-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for horizontal lines and where they cross the axes.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-INTERCEPT:r8-A",
        "description": "Chose it crosses the \\(y\\) axis at (\\(−4\\), \\(0\\))",
        "rootCause": "Axis Crossing Taken for the Point Asked For — Swapped the coordinates inside the pair, writing (\\(−4\\), \\(0\\)); that point is on the \\(x\\) axis, but the line meets the \\(y\\) axis where \\(x = 0\\), at (\\(0\\), \\(−4\\)).",
        "remediation": "An axis crossing is where the other coordinate is 0; check whether the question wants that point or a different one on the curve."
      },
      {
        "misconceptionId": "G7-SIGN:r8-B",
        "description": "Chose it crosses the \\(y\\) axis at (\\(0\\), \\(4\\))",
        "rootCause": "Sign Error (Negative Numbers) — Dropped the minus sign of the height, reading \\(y = 4\\); the line is below the \\(x\\) axis, at \\(y = −4\\).",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G7-INTERCEPT:r8-D",
        "description": "Chose it crosses the \\(x\\) axis at (\\(−4\\), \\(0\\))",
        "rootCause": "Axis Crossing Taken for the Point Asked For — Read the height \\(−4\\) as a crossing of the \\(x\\) axis; a horizontal line is parallel to the \\(x\\) axis and never meets it, and (\\(−4\\), \\(0\\)) has \\(y = 0\\), not \\(−4\\).",
        "remediation": "An axis crossing is where the other coordinate is 0; check whether the question wants that point or a different one on the curve."
      }
    ]
  },
  {
    "itemId": "r9",
    "order": 9,
    "cluster": "C1",
    "clusterName": "Term-to-term rules and sequences",
    "question": "Bracelets of \\(1\\), \\(2\\), \\(3\\) charms use \\(10\\), \\(14\\), \\(18\\) beads. How many charms use \\(90\\) beads?",
    "options": [
      {
        "text": "\\(20\\) charms",
        "correct": false,
        "feedback": "Chose \\(20\\) charms. Counted only the extra charms beyond the first bracelet \\((80 ÷ 4 = 20)\\) and gave that as the total; the first charm also counts, \\(20 + 1 = 21\\).",
        "misconceptionId": "G7-COUNT:r9-A"
      },
      {
        "text": "\\(21\\) charms",
        "correct": true,
        "feedback": "Correct. Each extra charm adds \\(4\\) beads \\((14 − 10 = 4)\\). From \\(10\\) beads to \\(90\\) beads is \\(80\\) more, and \\(80 ÷ 4 = 20\\) extra charms, so \\(1 + 20 = 21\\) charms."
      },
      {
        "text": "\\(25\\) charms",
        "correct": false,
        "feedback": "Chose \\(25\\) charms. Added the \\(10\\) beads of the first bracelet to \\(90\\) instead of taking them away \\(((90 + 10) ÷ 4 = 25)\\); taking them away gives \\((90 − 10) ÷ 4 = 20\\) extra charms.",
        "misconceptionId": "G7-WRONGOP:r9-C"
      },
      {
        "text": "\\(9\\) charms",
        "correct": false,
        "feedback": "Chose \\(9\\) charms. Divided \\(90\\) by the \\(10\\) beads of the first bracelet \\((90 ÷ 10 = 9)\\) instead of using the step of \\(4\\) beads per extra charm.",
        "misconceptionId": "G7-WRONGOP:r9-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for working back from a total in a spatial pattern.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-COUNT:r9-A",
        "description": "Chose \\(20\\) charms",
        "rootCause": "Counting Off-By-One — Counted only the extra charms beyond the first bracelet \\((80 ÷ 4 = 20)\\) and gave that as the total; the first charm also counts, \\(20 + 1 = 21\\).",
        "remediation": "Count with a small case first and decide whether the end points are included."
      },
      {
        "misconceptionId": "G7-WRONGOP:r9-C",
        "description": "Chose \\(25\\) charms",
        "rootCause": "Wrong Operation Substituted — Added the \\(10\\) beads of the first bracelet to \\(90\\) instead of taking them away \\(((90 + 10) ÷ 4 = 25)\\); taking them away gives \\((90 − 10) ÷ 4 = 20\\) extra charms.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G7-WRONGOP:r9-D",
        "description": "Chose \\(9\\) charms",
        "rootCause": "Wrong Operation Substituted — Divided \\(90\\) by the \\(10\\) beads of the first bracelet \\((90 ÷ 10 = 9)\\) instead of using the step of \\(4\\) beads per extra charm.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "r10",
    "order": 10,
    "cluster": "C4",
    "clusterName": "Tables of values and coordinates",
    "question": "Which step is first wrong? Rule \\(y = 3x − 7\\), \\(x = −4\\). Step 1: Put in \\(x\\): \\(y = 3 × (−4) − 7\\). Step 2: \\(3 × (−4) = −12\\). Step 3: \\(−12 − 7 = −5\\), so the pair is (\\(−4\\), \\(−5\\)).",
    "options": [
      {
        "text": "Step 1",
        "correct": false,
        "feedback": "Chose Step 1. Thought the minus sign of \\(x\\) and the minus sign before \\(7\\) clash and must change to a plus; they do not, since the first belongs to \\(x\\) and the second is a subtraction, so \\(y = 3 × (−4) − 7\\) is right.",
        "misconceptionId": "G7-SIGN:r10-A"
      },
      {
        "text": "Step 2",
        "correct": false,
        "feedback": "Chose Step 2. Read \\(3 × (−4)\\) as \\(3 − 4 = −1\\); the brackets mean multiply, so \\(3 × (−4) = −12\\) is right.",
        "misconceptionId": "G7-STEP:r10-B"
      },
      {
        "text": "Step 3",
        "correct": true,
        "feedback": "Correct. Steps \\(1\\) and \\(2\\) are right. Step 3 is wrong: taking \\(7\\) away from \\(−12\\) gives \\(−19\\), not \\(−5\\)."
      },
      {
        "text": "No step is wrong",
        "correct": false,
        "feedback": "Chose No step is wrong. Read \\(−12 − 7\\) as \\(−12 + 7 = −5\\) and accepted the pair; taking \\(7\\) away from \\(−12\\) gives \\(−19\\).",
        "misconceptionId": "G7-OTHER:r10-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the first wrong step with a table value.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-SIGN:r10-A",
        "description": "Chose Step 1",
        "rootCause": "Sign Error (Negative Numbers) — Thought the minus sign of \\(x\\) and the minus sign before \\(7\\) clash and must change to a plus; they do not, since the first belongs to \\(x\\) and the second is a subtraction, so \\(y = 3 × (−4) − 7\\) is right.",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G7-STEP:r10-B",
        "description": "Chose Step 2",
        "rootCause": "Error Location Misidentified — Read \\(3 × (−4)\\) as \\(3 − 4 = −1\\); the brackets mean multiply, so \\(3 × (−4) = −12\\) is right.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G7-OTHER:r10-D",
        "description": "Chose No step is wrong",
        "rootCause": "Not Yet Grouped (Grade 7) — Read \\(−12 − 7\\) as \\(−12 + 7 = −5\\) and accepted the pair; taking \\(7\\) away from \\(−12\\) gives \\(−19\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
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
  title: "Sequences, Functions and Graphs — Speed & Strategy",
  subtitle: "Grade 7 · Level 4 · Speed & Strategy · Olympiad Simulation",
  description: "A 25-minute timed diagnostic mixing Speed, Core, Hard and Trap items across every sequences, functions and graphs cluster.",
  clusterNames: CLUSTER_NAMES,
  gateReviewHTML: "<p><strong>Warm-up done.</strong> The first 16 diagnostic questions are timed: you have 25 minutes for them. Some are quick; others take two or three steps, so plan your time. Some look routine but hide a common pitfall: read each question carefully before you answer. The last 4 diagnostic questions are challenge questions and are not timed. The re-check questions after the diagnostic are not timed either. If a question is eating your time, make your best choice and move on.</p><p>Each question carries a tier letter, which records how we built the question rather than telling you anything you need in order to answer it.</p><p>You will meet all six topics, mixed together. The clock starts when you continue, and it stops after question 16.</p>",
  timedSeconds: 1500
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
