// Sequences, Functions and Graphs — Grade 6, Level 2 (Advanced Core).
// Warm-up, diagnostic and spaced recheck items, converted from
// ch08-sequences-functions-graphs-level-2.json (v4 text bank) by seed/tools/convertG6Json.js.
// Run with: node seed/mathSeedG6Ch8SequencesFunctionsGraphsL2.js
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const MathChapter = require('../model/MathChapter');
const MathQuestion = require('../model/MathQuestion');

const GRADE = "grade-6";
const GRADE_LABEL = "Grade 6";
const CHAPTER_SLUG = "ch-8-sequences-functions-graphs";
const CHAPTER_NAME = "Sequences, Functions and Graphs";
const LEVEL = 2;

const CLUSTER_NAMES = {
  "C1": "Sequences and term-to-term rules",
  "C2": "The nth term",
  "C3": "Functions",
  "C4": "Words and functions in two variables",
  "C5": "Coordinates, straight-line graphs and rates",
  "C6": "Synthesis"
};

const warmupItems = [
  {
    "itemId": "w1",
    "order": 1,
    "cluster": "C1",
    "clusterName": "Sequences and term-to-term rules",
    "question": "What are the next two terms of \\(8\\), \\(11\\), \\(14\\), …?",
    "options": [
      {
        "text": "\\(22\\), \\(30\\)",
        "correct": false,
        "feedback": "Chose \\(22\\), \\(30\\). Added the first term \\(8\\) each time, \\(14 + 8 = 22\\) and \\(22 + 8 = 30\\), taking \\(8\\) for the step; the step is \\(11 − 8 = 3\\).",
        "misconceptionId": "G6-STEPCOUNT:w1-A"
      },
      {
        "text": "\\(15\\), \\(16\\)",
        "correct": false,
        "feedback": "Chose \\(15\\), \\(16\\). Counted on by \\(1\\) each time, \\(14 + 1 = 15\\) and \\(15 + 1 = 16\\), instead of by the gap; the gap is \\(11 − 8 = 3\\).",
        "misconceptionId": "G6-COUNT:w1-B"
      },
      {
        "text": "\\(17\\), \\(20\\)",
        "correct": true,
        "feedback": "Correct. The step is \\(11 − 8 = 3\\), so the next terms are \\(14 + 3 = 17\\) and \\(17 + 3 = 20\\)."
      },
      {
        "text": "\\(14\\), \\(17\\)",
        "correct": false,
        "feedback": "Chose \\(14\\), \\(17\\). Wrote \\(14\\) again before taking a step, so each term came one place late; the next two terms are \\(14 + 3 = 17\\) and \\(17 + 3 = 20\\).",
        "misconceptionId": "G6-STEPCOUNT:w1-D"
      }
    ],
    "retryHint": "Find the gap between two neighbouring terms, then keep adding it.",
    "backward": "6Nn15 from earlier years covers continuing a number sequence.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-STEPCOUNT:w1-A",
        "description": "Chose \\(22\\), \\(30\\)",
        "rootCause": "Counting Pattern Step Misapplied — Added the first term \\(8\\) each time, \\(14 + 8 = 22\\) and \\(22 + 8 = 30\\), taking \\(8\\) for the step; the step is \\(11 − 8 = 3\\).",
        "remediation": "Find the size of one step, check the direction (up or down), and count the steps one at a time."
      },
      {
        "misconceptionId": "G6-COUNT:w1-B",
        "description": "Chose \\(15\\), \\(16\\)",
        "rootCause": "Counting Off-By-One — Counted on by \\(1\\) each time, \\(14 + 1 = 15\\) and \\(15 + 1 = 16\\), instead of by the gap; the gap is \\(11 − 8 = 3\\).",
        "remediation": "Count with a small case first and decide whether the end points are included."
      },
      {
        "misconceptionId": "G6-STEPCOUNT:w1-D",
        "description": "Chose \\(14\\), \\(17\\)",
        "rootCause": "Counting Pattern Step Misapplied — Wrote \\(14\\) again before taking a step, so each term came one place late; the next two terms are \\(14 + 3 = 17\\) and \\(17 + 3 = 20\\).",
        "remediation": "Find the size of one step, check the direction (up or down), and count the steps one at a time."
      }
    ]
  },
  {
    "itemId": "w2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Words and functions in two variables",
    "question": "A pen costs ₹\\(5\\) more than a pencil: pencil \\(x\\), pen \\(y\\). Which rule?",
    "options": [
      {
        "text": "\\(y = x + 5\\)",
        "correct": true,
        "feedback": "Correct. The pen is \\(5\\) more than the pencil, so its price \\(y\\) is the pencil's price \\(x\\) plus \\(5\\), which is \\(y = x + 5\\)."
      },
      {
        "text": "\\(y = 5x\\)",
        "correct": false,
        "feedback": "Chose \\(y = 5x\\). Multiplied the pencil's price by \\(5\\) because \\(5\\) is the number in the story; a price gap is added, so a ₹\\(8\\) pencil gives a pen at \\(8 + 5 = 13\\), not \\(40\\).",
        "misconceptionId": "G6-RULE:w2-B"
      },
      {
        "text": "\\(x = y + 5\\)",
        "correct": false,
        "feedback": "Chose \\(x = y + 5\\). Swapped the letters, so the pencil became the dearer one; the pen \\(y\\) is \\(5\\) more, and with a ₹\\(8\\) pencil it costs \\(8 + 5 = 13\\).",
        "misconceptionId": "G6-SWAP:w2-C"
      },
      {
        "text": "\\(y = \\frac{x}{5}\\)",
        "correct": false,
        "feedback": "Chose \\(y = \\frac{x}{5}\\). Divided the pencil's price by \\(5\\) where a gap needed adding; a ₹\\(10\\) pencil would give a pen at \\(10 ÷ 5 = 2\\), cheaper than the pencil.",
        "misconceptionId": "G6-RULE:w2-D"
      }
    ],
    "retryHint": "Say in words how the pen's price comes from the pencil's price, then write it with \\(x\\) and \\(y\\).",
    "backward": "6Ps5 from earlier years covers stating a relationship in letters, extended here beyond one letter to a rule linking two quantities.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-RULE:w2-B",
        "description": "Chose \\(y = 5x\\)",
        "rootCause": "Sequence Rule Misread — Multiplied the pencil's price by \\(5\\) because \\(5\\) is the number in the story; a price gap is added, so a ₹\\(8\\) pencil gives a pen at \\(8 + 5 = 13\\), not \\(40\\).",
        "remediation": "Check the gaps between terms: equal gaps mean add or subtract the same number; growing or shrinking gaps may mean multiply or divide."
      },
      {
        "misconceptionId": "G6-SWAP:w2-C",
        "description": "Chose \\(x = y + 5\\)",
        "rootCause": "Values Swapped (Order Confused) — Swapped the letters, so the pencil became the dearer one; the pen \\(y\\) is \\(5\\) more, and with a ₹\\(8\\) pencil it costs \\(8 + 5 = 13\\).",
        "remediation": "Label each value before using it, and check it goes in the right place in the formula or answer."
      },
      {
        "misconceptionId": "G6-RULE:w2-D",
        "description": "Chose \\(y = \\frac{x}{5}\\)",
        "rootCause": "Sequence Rule Misread — Divided the pencil's price by \\(5\\) where a gap needed adding; a ₹\\(10\\) pencil would give a pen at \\(10 ÷ 5 = 2\\), cheaper than the pencil.",
        "remediation": "Check the gaps between terms: equal gaps mean add or subtract the same number; growing or shrinking gaps may mean multiply or divide."
      }
    ]
  },
  {
    "itemId": "w3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "The nth term",
    "question": "Fill the blank: when \\(n = 6\\), the term \\(9n − 8\\) is ☐.",
    "options": [
      {
        "text": "\\(54\\)",
        "correct": false,
        "feedback": "Chose \\(54\\). Dropped the − \\(8\\) and worked out only \\(9 × 6 = 54\\); the rule has − \\(8\\) as well, so the term is \\(54 − 8 = 46\\).",
        "misconceptionId": "G6-INCOMPLETE:w3-A"
      },
      {
        "text": "\\(62\\)",
        "correct": false,
        "feedback": "Chose \\(62\\). Added the \\(8\\) instead of subtracting it, \\(9 × 6 + 8 = 62\\); the rule subtracts, so \\(54 − 8 = 46\\).",
        "misconceptionId": "G6-OPSWAP:w3-B"
      },
      {
        "text": "\\(7\\)",
        "correct": false,
        "feedback": "Chose \\(7\\). Read \\(9n\\) as \\(9\\) plus \\(n\\) and worked out \\(9 + 6 − 8 = 7\\); \\(9n\\) means \\(9\\) times \\(n\\), so \\(9 × 6 − 8 = 46\\).",
        "misconceptionId": "G6-WRONGOP:w3-C"
      },
      {
        "text": "\\(46\\)",
        "correct": true,
        "feedback": "Correct. \\(n = 6\\) gives \\(9 × 6 − 8 = 54 − 8 = 46\\)."
      }
    ],
    "retryHint": "Put \\(6\\) in place of \\(n\\), multiply first, then subtract.",
    "backward": "From Chapter 7 covers substituting a number into a rule.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-INCOMPLETE:w3-A",
        "description": "Chose \\(54\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Dropped the − \\(8\\) and worked out only \\(9 × 6 = 54\\); the rule has − \\(8\\) as well, so the term is \\(54 − 8 = 46\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G6-OPSWAP:w3-B",
        "description": "Chose \\(62\\)",
        "rootCause": "Wrong Operation Substituted — Added the \\(8\\) instead of subtracting it, \\(9 × 6 + 8 = 62\\); the rule subtracts, so \\(54 − 8 = 46\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G6-WRONGOP:w3-C",
        "description": "Chose \\(7\\)",
        "rootCause": "Wrong Operation Substituted — Read \\(9n\\) as \\(9\\) plus \\(n\\) and worked out \\(9 + 6 − 8 = 7\\); \\(9n\\) means \\(9\\) times \\(n\\), so \\(9 × 6 − 8 = 46\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "w4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Coordinates, straight-line graphs and rates",
    "question": "A pair gives across, then up. Which pair is \\(6\\) across, \\(1\\) down?",
    "options": [
      {
        "text": "(\\(−1\\), \\(6\\))",
        "correct": false,
        "feedback": "Chose (\\(−1\\), \\(6\\)). Wrote the up-or-down number first, so the pair is the wrong way round; across comes first, giving (\\(6\\), \\(−1\\)).",
        "misconceptionId": "G6-SWAP:w4-A"
      },
      {
        "text": "(\\(6\\), \\(−1\\))",
        "correct": true,
        "feedback": "Correct. The across number is \\(6\\), and going down \\(1\\) is an up-number of \\(−1\\), so the pair is (\\(6\\), \\(−1\\))."
      },
      {
        "text": "(\\(6\\), \\(1\\))",
        "correct": false,
        "feedback": "Chose (\\(6\\), \\(1\\)). Dropped the minus sign although the point is down; going down \\(1\\) is \\(−1\\), giving (\\(6\\), \\(−1\\)).",
        "misconceptionId": "G6-SIGN:w4-C"
      },
      {
        "text": "(\\(−6\\), \\(1\\))",
        "correct": false,
        "feedback": "Chose (\\(−6\\), \\(1\\)). Moved the minus sign onto the across number; the \\(6\\) across is positive and the \\(1\\) down is \\(−1\\), giving (\\(6\\), \\(−1\\)).",
        "misconceptionId": "G6-SIGN:w4-D"
      }
    ],
    "retryHint": "Write the across number first, then the up number, and decide whether down is positive or negative.",
    "backward": "From Chapter 2 negative numbers are used here, and ordered pairs have no Stage 6 source, extended here beyond 6Ps4's ordered lists to a point written as a pair.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-SWAP:w4-A",
        "description": "Chose (\\(−1\\), \\(6\\))",
        "rootCause": "Values Swapped (Order Confused) — Wrote the up-or-down number first, so the pair is the wrong way round; across comes first, giving (\\(6\\), \\(−1\\)).",
        "remediation": "Label each value before using it, and check it goes in the right place in the formula or answer."
      },
      {
        "misconceptionId": "G6-SIGN:w4-C",
        "description": "Chose (\\(6\\), \\(1\\))",
        "rootCause": "Sign Error (Negative Numbers) — Dropped the minus sign although the point is down; going down \\(1\\) is \\(−1\\), giving (\\(6\\), \\(−1\\)).",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G6-SIGN:w4-D",
        "description": "Chose (\\(−6\\), \\(1\\))",
        "rootCause": "Sign Error (Negative Numbers) — Moved the minus sign onto the across number; the \\(6\\) across is positive and the \\(1\\) down is \\(−1\\), giving (\\(6\\), \\(−1\\)).",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      }
    ]
  },
  {
    "itemId": "w5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Functions",
    "question": "In input → × \\(7\\), the input \\(8\\) gives output ☐.",
    "options": [
      {
        "text": "\\(15\\)",
        "correct": false,
        "feedback": "Chose \\(15\\). Added \\(7\\) to \\(8\\), \\(8 + 7 = 15\\), instead of multiplying; the machine multiplies, so \\(8 × 7 = 56\\).",
        "misconceptionId": "G6-OPSWAP:w5-A"
      },
      {
        "text": "\\(49\\)",
        "correct": false,
        "feedback": "Chose \\(49\\). Multiplied the \\(7\\) of the machine by itself, \\(7 × 7 = 49\\), and never used the input \\(8\\); the output is \\(8 × 7 = 56\\).",
        "misconceptionId": "G6-MACHINE:w5-B"
      },
      {
        "text": "\\(8\\)",
        "correct": false,
        "feedback": "Chose \\(8\\). Wrote the input again as the output; the machine still multiplies, so \\(8 × 7 = 56\\).",
        "misconceptionId": "G6-MACHINE:w5-C"
      },
      {
        "text": "\\(56\\)",
        "correct": true,
        "feedback": "Correct. The machine multiplies the input by \\(7\\), so \\(8 × 7 = 56\\)."
      }
    ],
    "retryHint": "Use the step on the input given, not on the number in the machine.",
    "backward": "No Stage 6 source covers a function machine; this warm-up rehearses the same skill as the first diagnostic.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-OPSWAP:w5-A",
        "description": "Chose \\(15\\)",
        "rootCause": "Wrong Operation Substituted — Added \\(7\\) to \\(8\\), \\(8 + 7 = 15\\), instead of multiplying; the machine multiplies, so \\(8 × 7 = 56\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G6-MACHINE:w5-B",
        "description": "Chose \\(49\\)",
        "rootCause": "Function Machine Undone in the Wrong Order (Inverse Operation) — Multiplied the \\(7\\) of the machine by itself, \\(7 × 7 = 49\\), and never used the input \\(8\\); the output is \\(8 × 7 = 56\\).",
        "remediation": "Undo a machine from its output: reverse the order of the steps and use each inverse (subtract instead of add, divide instead of multiply)."
      },
      {
        "misconceptionId": "G6-MACHINE:w5-C",
        "description": "Chose \\(8\\)",
        "rootCause": "Function Machine Undone in the Wrong Order (Inverse Operation) — Wrote the input again as the output; the machine still multiplies, so \\(8 × 7 = 56\\).",
        "remediation": "Undo a machine from its output: reverse the order of the steps and use each inverse (subtract instead of add, divide instead of multiply)."
      }
    ]
  },
  {
    "itemId": "w6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "Which sequence has the same values as \\(y = 6x\\) at \\(x = 1\\), \\(2\\), \\(3\\)?",
    "options": [
      {
        "text": "\\(7\\), \\(8\\), \\(9\\)",
        "correct": false,
        "feedback": "Chose \\(7\\), \\(8\\), \\(9\\). Added \\(6\\) to each input, reading \\(6x\\) as \\(x + 6\\); \\(6x\\) multiplies, so \\(x = 1\\), \\(2\\), \\(3\\) give \\(6\\), \\(12\\), \\(18\\).",
        "misconceptionId": "G6-WRONGOP:w6-A"
      },
      {
        "text": "\\(6\\), \\(7\\), \\(8\\)",
        "correct": false,
        "feedback": "Chose \\(6\\), \\(7\\), \\(8\\). Took \\(6\\) as the first term and counted on by \\(1\\), the step of the inputs; \\(6 × 1\\), \\(6 × 2\\) and \\(6 × 3\\) give \\(6\\), \\(12\\), \\(18\\).",
        "misconceptionId": "G6-COUNT:w6-B"
      },
      {
        "text": "\\(6\\), \\(12\\), \\(18\\)",
        "correct": true,
        "feedback": "Correct. \\(y = 6x\\) gives \\(6 × 1 = 6\\), \\(6 × 2 = 12\\) and \\(6 × 3 = 18\\), which is the sequence \\(6\\), \\(12\\), \\(18\\)."
      },
      {
        "text": "\\(12\\), \\(18\\), \\(24\\)",
        "correct": false,
        "feedback": "Chose \\(12\\), \\(18\\), \\(24\\). Started the list at \\(x = 2\\) instead of \\(x = 1\\), working out \\(6 × 2\\), \\(6 × 3\\) and \\(6 × 4\\); the inputs \\(1\\), \\(2\\), \\(3\\) give \\(6\\), \\(12\\), \\(18\\).",
        "misconceptionId": "G6-WRONGOP:w6-D"
      }
    ],
    "retryHint": "Work out \\(y\\) for each input in turn and write the outputs as a list.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-WRONGOP:w6-A",
        "description": "Chose \\(7\\), \\(8\\), \\(9\\)",
        "rootCause": "Wrong Operation Substituted — Added \\(6\\) to each input, reading \\(6x\\) as \\(x + 6\\); \\(6x\\) multiplies, so \\(x = 1\\), \\(2\\), \\(3\\) give \\(6\\), \\(12\\), \\(18\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G6-COUNT:w6-B",
        "description": "Chose \\(6\\), \\(7\\), \\(8\\)",
        "rootCause": "Counting Off-By-One — Took \\(6\\) as the first term and counted on by \\(1\\), the step of the inputs; \\(6 × 1\\), \\(6 × 2\\) and \\(6 × 3\\) give \\(6\\), \\(12\\), \\(18\\).",
        "remediation": "Count with a small case first and decide whether the end points are included."
      },
      {
        "misconceptionId": "G6-WRONGOP:w6-D",
        "description": "Chose \\(12\\), \\(18\\), \\(24\\)",
        "rootCause": "Wrong Operation Substituted — Started the list at \\(x = 2\\) instead of \\(x = 1\\), working out \\(6 × 2\\), \\(6 × 3\\) and \\(6 × 4\\); the inputs \\(1\\), \\(2\\), \\(3\\) give \\(6\\), \\(12\\), \\(18\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "w7",
    "order": 7,
    "cluster": "C2",
    "clusterName": "The nth term",
    "question": "Rule \\(n − 4\\): the term \\(17\\) sits in which position?",
    "options": [
      {
        "text": "\\(n = 21\\)",
        "correct": true,
        "feedback": "Correct. \\(n − 4 = 17\\), so \\(n = 17 + 4 = 21\\); check \\(21 − 4 = 17\\)."
      },
      {
        "text": "\\(n = 17\\)",
        "correct": false,
        "feedback": "Chose \\(n = 17\\). Gave the term as the position; \\(n = 17\\) would make the term \\(17 − 4 = 13\\), not \\(17\\), so the position is \\(17 + 4 = 21\\).",
        "misconceptionId": "G6-POSITION:w7-B"
      },
      {
        "text": "\\(n = 20\\)",
        "correct": false,
        "feedback": "Chose \\(n = 20\\). Counted the steps from the first term \\(−3\\), as \\(17 − (−3) = 20\\), and gave the steps as the position; the first term is position \\(1\\), so the position is \\(20 + 1 = 21\\).",
        "misconceptionId": "G6-POSITION:w7-C"
      },
      {
        "text": "\\(n = 13\\)",
        "correct": false,
        "feedback": "Chose \\(n = 13\\). Took \\(4\\) away from \\(17\\) instead of adding it back; \\(n = 13\\) would make the term \\(13 − 4 = 9\\), not \\(17\\), so the position is \\(17 + 4 = 21\\).",
        "misconceptionId": "G6-OPSWAP:w7-D"
      }
    ],
    "retryHint": "Undo the subtraction on the term to find \\(n\\).",
    "backward": "From Chapter 7 covers substituting a number into a rule.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-POSITION:w7-B",
        "description": "Chose \\(n = 17\\)",
        "rootCause": "Position and Value Mixed Up (Nth Rule) — Gave the term as the position; \\(n = 17\\) would make the term \\(17 − 4 = 13\\), not \\(17\\), so the position is \\(17 + 4 = 21\\).",
        "remediation": "The position n says where a term is; the term is its value. To find which term has a value, solve the nth-term rule for n, and check by substituting."
      },
      {
        "misconceptionId": "G6-POSITION:w7-C",
        "description": "Chose \\(n = 20\\)",
        "rootCause": "Position and Value Mixed Up (Nth Rule) — Counted the steps from the first term \\(−3\\), as \\(17 − (−3) = 20\\), and gave the steps as the position; the first term is position \\(1\\), so the position is \\(20 + 1 = 21\\).",
        "remediation": "The position n says where a term is; the term is its value. To find which term has a value, solve the nth-term rule for n, and check by substituting."
      },
      {
        "misconceptionId": "G6-OPSWAP:w7-D",
        "description": "Chose \\(n = 13\\)",
        "rootCause": "Wrong Operation Substituted — Took \\(4\\) away from \\(17\\) instead of adding it back; \\(n = 13\\) would make the term \\(13 − 4 = 9\\), not \\(17\\), so the position is \\(17 + 4 = 21\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "w8",
    "order": 8,
    "cluster": "C5",
    "clusterName": "Coordinates, straight-line graphs and rates",
    "question": "A pair is (\\(x\\), \\(y\\)). What is \\(x\\) in (\\(−6\\), \\(9\\))?",
    "options": [
      {
        "text": "\\(x = 9\\)",
        "correct": false,
        "feedback": "Chose \\(x = 9\\). Read the second number as \\(x\\); \\(x\\) is the first number of the pair, \\(−6\\).",
        "misconceptionId": "G6-PAIRS:w8-A"
      },
      {
        "text": "\\(x = −6\\)",
        "correct": true,
        "feedback": "Correct. The first number of a pair is \\(x\\), so \\(x = −6\\)."
      },
      {
        "text": "\\(x = 6\\)",
        "correct": false,
        "feedback": "Chose \\(x = 6\\). Dropped the minus sign from \\(−6\\); \\(x\\) keeps its sign, so \\(x = −6\\).",
        "misconceptionId": "G6-SIGN:w8-C"
      },
      {
        "text": "\\(x = 3\\)",
        "correct": false,
        "feedback": "Chose \\(x = 3\\). Added the two numbers, \\(−6 + 9 = 3\\), instead of reading the first one; \\(x\\) is \\(−6\\).",
        "misconceptionId": "G6-WRONGOP:w8-D"
      }
    ],
    "retryHint": "Decide which place in the pair belongs to \\(x\\), then copy that number with its sign.",
    "backward": "From Chapter 2 negative numbers are used here, and ordered pairs have no Stage 6 source, extended here beyond 6Ps4's ordered lists to a point written as a pair.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-PAIRS:w8-A",
        "description": "Chose \\(x = 9\\)",
        "rootCause": "Adding in a Good Order Not Used (Method Choice) — Read the second number as \\(x\\); \\(x\\) is the first number of the pair, \\(−6\\).",
        "remediation": "Look for numbers that make 10 or 100 together and add those first; pick the method that suits the numbers."
      },
      {
        "misconceptionId": "G6-SIGN:w8-C",
        "description": "Chose \\(x = 6\\)",
        "rootCause": "Sign Error (Negative Numbers) — Dropped the minus sign from \\(−6\\); \\(x\\) keeps its sign, so \\(x = −6\\).",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G6-WRONGOP:w8-D",
        "description": "Chose \\(x = 3\\)",
        "rootCause": "Wrong Operation Substituted — Added the two numbers, \\(−6 + 9 = 3\\), instead of reading the first one; \\(x\\) is \\(−6\\).",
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
    "clusterName": "Sequences and term-to-term rules",
    "question": "Find the missing term in \\(3\\), \\(10\\), ☐, \\(24\\).",
    "options": [
      {
        "text": "\\(14\\)",
        "correct": false,
        "feedback": "Chose \\(14\\). Subtracted the terms either side, \\(24 − 10 = 14\\), and gave the gap across two steps as the term; the missing term is one step after \\(10\\), \\(10 + 7 = 17\\).",
        "misconceptionId": "G6-POSITION:d1-A"
      },
      {
        "text": "\\(34\\)",
        "correct": false,
        "feedback": "Chose \\(34\\). Added the terms either side, \\(10 + 24 = 34\\), and gave the total as the missing term; the missing term is one step after \\(10\\), \\(10 + 7 = 17\\).",
        "misconceptionId": "G6-STEPCOUNT:d1-B"
      },
      {
        "text": "\\(17\\)",
        "correct": true,
        "feedback": "Correct. The step is \\(10 − 3 = 7\\), so the missing term is \\(10 + 7 = 17\\), and \\(17 + 7 = 24\\) checks it."
      },
      {
        "text": "\\(13\\)",
        "correct": false,
        "feedback": "Chose \\(13\\). Added the first term \\(3\\) to \\(10\\), \\(10 + 3 = 13\\), taking \\(3\\) for the step; the step is \\(10 − 3 = 7\\), so the term is \\(10 + 7 = 17\\).",
        "misconceptionId": "G6-STEPCOUNT:d1-D"
      }
    ],
    "backward": "6Nn15 from earlier years covers recognising a number sequence and continuing it, extended here beyond continuing to a missing term.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-POSITION:d1-A",
        "description": "Chose \\(14\\)",
        "rootCause": "Position and Value Mixed Up (Nth Rule) — Subtracted the terms either side, \\(24 − 10 = 14\\), and gave the gap across two steps as the term; the missing term is one step after \\(10\\), \\(10 + 7 = 17\\).",
        "remediation": "The position n says where a term is; the term is its value. To find which term has a value, solve the nth-term rule for n, and check by substituting."
      },
      {
        "misconceptionId": "G6-STEPCOUNT:d1-B",
        "description": "Chose \\(34\\)",
        "rootCause": "Counting Pattern Step Misapplied — Added the terms either side, \\(10 + 24 = 34\\), and gave the total as the missing term; the missing term is one step after \\(10\\), \\(10 + 7 = 17\\).",
        "remediation": "Find the size of one step, check the direction (up or down), and count the steps one at a time."
      },
      {
        "misconceptionId": "G6-STEPCOUNT:d1-D",
        "description": "Chose \\(13\\)",
        "rootCause": "Counting Pattern Step Misapplied — Added the first term \\(3\\) to \\(10\\), \\(10 + 3 = 13\\), taking \\(3\\) for the step; the step is \\(10 − 3 = 7\\), so the term is \\(10 + 7 = 17\\).",
        "remediation": "Find the size of one step, check the direction (up or down), and count the steps one at a time."
      }
    ]
  },
  {
    "itemId": "d2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Words and functions in two variables",
    "question": "Rule \\(y = x + 8\\). Which \\(y\\) values go with \\(x = −3\\), \\(0\\), \\(6\\)?",
    "options": [
      {
        "text": "\\(−11\\), \\(−8\\), \\(−2\\)",
        "correct": false,
        "feedback": "Chose \\(−11\\), \\(−8\\), \\(−2\\). Took \\(8\\) away from each \\(x\\) instead of adding it, giving \\(−3 − 8 = −11\\), \\(0 − 8 = −8\\) and \\(6 − 8 = −2\\); the rule adds \\(8\\).",
        "misconceptionId": "G6-OPSWAP:d2-A"
      },
      {
        "text": "\\(5\\), \\(8\\), \\(14\\)",
        "correct": true,
        "feedback": "Correct. Add \\(8\\) to each \\(x\\): \\(−3 + 8 = 5\\), \\(0 + 8 = 8\\) and \\(6 + 8 = 14\\)."
      },
      {
        "text": "\\(−24\\), \\(0\\), \\(48\\)",
        "correct": false,
        "feedback": "Chose \\(−24\\), \\(0\\), \\(48\\). Multiplied each \\(x\\) by \\(8\\), giving \\(8 × (−3) = −24\\), \\(8 × 0 = 0\\) and \\(8 × 6 = 48\\); the rule adds \\(8\\) to \\(x\\).",
        "misconceptionId": "G6-WRONGOP:d2-C"
      },
      {
        "text": "\\(11\\), \\(8\\), \\(14\\)",
        "correct": false,
        "feedback": "Chose \\(11\\), \\(8\\), \\(14\\). Dropped the minus sign on \\(−3\\) and worked out \\(3 + 8 = 11\\); with the sign kept, \\(−3 + 8 = 5\\).",
        "misconceptionId": "G6-SIGN:d2-D"
      }
    ],
    "backward": "6Ps4 from earlier years covers listing inputs and outputs in order, extended here beyond listing to a table of values for a rule that includes a negative input.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-OPSWAP:d2-A",
        "description": "Chose \\(−11\\), \\(−8\\), \\(−2\\)",
        "rootCause": "Wrong Operation Substituted — Took \\(8\\) away from each \\(x\\) instead of adding it, giving \\(−3 − 8 = −11\\), \\(0 − 8 = −8\\) and \\(6 − 8 = −2\\); the rule adds \\(8\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G6-WRONGOP:d2-C",
        "description": "Chose \\(−24\\), \\(0\\), \\(48\\)",
        "rootCause": "Wrong Operation Substituted — Multiplied each \\(x\\) by \\(8\\), giving \\(8 × (−3) = −24\\), \\(8 × 0 = 0\\) and \\(8 × 6 = 48\\); the rule adds \\(8\\) to \\(x\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G6-SIGN:d2-D",
        "description": "Chose \\(11\\), \\(8\\), \\(14\\)",
        "rootCause": "Sign Error (Negative Numbers) — Dropped the minus sign on \\(−3\\) and worked out \\(3 + 8 = 11\\); with the sign kept, \\(−3 + 8 = 5\\).",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      }
    ]
  },
  {
    "itemId": "d3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "The nth term",
    "question": "What is the 10th term when the nth term is \\(4n + 3\\)?",
    "options": [
      {
        "text": "\\(47\\)",
        "correct": false,
        "feedback": "Chose \\(47\\). Counted the gaps instead of the terms: added \\(10\\) steps of \\(4\\) to the first term \\(7\\), so \\(7 + 10 × 4 = 47\\); the 10th term is \\(4 × 10 + 3 = 43\\).",
        "misconceptionId": "G6-COUNT:d3-A"
      },
      {
        "text": "\\(40\\)",
        "correct": false,
        "feedback": "Chose \\(40\\). Dropped the + \\(3\\) and kept only \\(4 × 10 = 40\\); the rule has + \\(3\\) as well, so the term is \\(40 + 3 = 43\\).",
        "misconceptionId": "G6-INCOMPLETE:d3-B"
      },
      {
        "text": "\\(70\\)",
        "correct": false,
        "feedback": "Chose \\(70\\). Added \\(4 + 3 = 7\\) first and then multiplied by \\(10\\); the \\(3\\) is added after the multiplying, so \\(4 × 10 + 3 = 43\\).",
        "misconceptionId": "G6-MACHINE:d3-C"
      },
      {
        "text": "\\(43\\)",
        "correct": true,
        "feedback": "Correct. \\(n = 10\\) gives \\(4 × 10 + 3 = 40 + 3 = 43\\)."
      }
    ],
    "backward": "From Chapter 7 covers substituting a number into a rule; the far term has no Stage 6 source, extended here, and the form an ± b is extended here beyond 7As.\\(02\\)'s \\(n \\pm a\\) and an.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-COUNT:d3-A",
        "description": "Chose \\(47\\)",
        "rootCause": "Counting Off-By-One — Counted the gaps instead of the terms: added \\(10\\) steps of \\(4\\) to the first term \\(7\\), so \\(7 + 10 × 4 = 47\\); the 10th term is \\(4 × 10 + 3 = 43\\).",
        "remediation": "Count with a small case first and decide whether the end points are included."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:d3-B",
        "description": "Chose \\(40\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Dropped the + \\(3\\) and kept only \\(4 × 10 = 40\\); the rule has + \\(3\\) as well, so the term is \\(40 + 3 = 43\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G6-MACHINE:d3-C",
        "description": "Chose \\(70\\)",
        "rootCause": "Function Machine Undone in the Wrong Order (Inverse Operation) — Added \\(4 + 3 = 7\\) first and then multiplied by \\(10\\); the \\(3\\) is added after the multiplying, so \\(4 × 10 + 3 = 43\\).",
        "remediation": "Undo a machine from its output: reverse the order of the steps and use each inverse (subtract instead of add, divide instead of multiply)."
      }
    ]
  },
  {
    "itemId": "d4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Coordinates, straight-line graphs and rates",
    "question": "Quadrants go anticlockwise from \\(x &gt; 0\\), \\(y &gt; 0\\). Which pair is in quadrant \\(2\\)?",
    "options": [
      {
        "text": "(\\(−4\\), \\(3\\))",
        "correct": true,
        "feedback": "Correct. Quadrant \\(1\\) has \\(x &gt; 0\\) and \\(y &gt; 0\\); one quarter turn anticlockwise gives quadrant \\(2\\), with \\(x &lt; 0\\) and \\(y &gt; 0\\), so (\\(−4\\), \\(3\\)) is in it."
      },
      {
        "text": "(\\(4\\), \\(−3\\))",
        "correct": false,
        "feedback": "Chose (\\(4\\), \\(−3\\)). Counted clockwise from quadrant \\(1\\), which reaches \\(x &gt; 0\\), \\(y &lt; 0\\) first; anticlockwise reaches \\(x &lt; 0\\), \\(y &gt; 0\\), so (\\(−4\\), \\(3\\)) is in quadrant \\(2\\).",
        "misconceptionId": "G6-COORDORDER:d4-B"
      },
      {
        "text": "(\\(−4\\), \\(−3\\))",
        "correct": false,
        "feedback": "Chose (\\(−4\\), \\(−3\\)). Turned half a turn instead of one quarter, which reaches \\(x &lt; 0\\), \\(y &lt; 0\\); one quarter turn gives \\(x &lt; 0\\), \\(y &gt; 0\\), so (\\(−4\\), \\(3\\)) is in quadrant \\(2\\).",
        "misconceptionId": "G6-WRONGOP:d4-C"
      },
      {
        "text": "(\\(4\\), \\(3\\))",
        "correct": false,
        "feedback": "Chose (\\(4\\), \\(3\\)). Stayed in quadrant \\(1\\) because both numbers are positive there; quadrant \\(2\\) is one quarter turn on, with \\(x &lt; 0\\) and \\(y &gt; 0\\), as in (\\(−4\\), \\(3\\)).",
        "misconceptionId": "G6-NEGATIVE:d4-D"
      }
    ],
    "backward": "Quadrants have no Stage 6 source; extended here beyond 6Ps4's ordered lists to the signs of a pair.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-COORDORDER:d4-B",
        "description": "Chose (\\(4\\), \\(−3\\))",
        "rootCause": "Coordinates Written in the Wrong Order (x and y) — Counted clockwise from quadrant \\(1\\), which reaches \\(x &gt; 0\\), \\(y &lt; 0\\) first; anticlockwise reaches \\(x &lt; 0\\), \\(y &gt; 0\\), so (\\(−4\\), \\(3\\)) is in quadrant \\(2\\).",
        "remediation": "A pair is (x, y): across first, then up. Positive x is right of the vertical axis, positive y is above the horizontal axis; quadrants are numbered anticlockwise from the top right."
      },
      {
        "misconceptionId": "G6-WRONGOP:d4-C",
        "description": "Chose (\\(−4\\), \\(−3\\))",
        "rootCause": "Wrong Operation Substituted — Turned half a turn instead of one quarter, which reaches \\(x &lt; 0\\), \\(y &lt; 0\\); one quarter turn gives \\(x &lt; 0\\), \\(y &gt; 0\\), so (\\(−4\\), \\(3\\)) is in quadrant \\(2\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G6-NEGATIVE:d4-D",
        "description": "Chose (\\(4\\), \\(3\\))",
        "rootCause": "Negative Number Error (Temperature) — Stayed in quadrant \\(1\\) because both numbers are positive there; quadrant \\(2\\) is one quarter turn on, with \\(x &lt; 0\\) and \\(y &gt; 0\\), as in (\\(−4\\), \\(3\\)).",
        "remediation": "Numbers below zero are negative; to cross zero, count to zero first, then on, and a difference in degrees is never negative."
      }
    ]
  },
  {
    "itemId": "d5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Functions",
    "question": "Find the output of input → × \\(6\\) → + \\(5\\) for input \\(8\\).",
    "options": [
      {
        "text": "\\(78\\)",
        "correct": false,
        "feedback": "Chose \\(78\\). Added \\(5\\) first and multiplied second, \\((8 + 5) × 6 = 78\\), which swaps the order of the steps; the machine multiplies first.",
        "misconceptionId": "G6-MACHINE:d5-A"
      },
      {
        "text": "\\(48\\)",
        "correct": false,
        "feedback": "Chose \\(48\\). Stopped after the first step, \\(8 × 6 = 48\\), and never added the \\(5\\); the second step gives \\(48 + 5 = 53\\).",
        "misconceptionId": "G6-STEPCOUNT:d5-B"
      },
      {
        "text": "\\(53\\)",
        "correct": true,
        "feedback": "Correct. The steps run in order: \\(8 × 6 = 48\\), then \\(48 + 5 = 53\\)."
      },
      {
        "text": "\\(19\\)",
        "correct": false,
        "feedback": "Chose \\(19\\). Added the input and both numbers of the machine, \\(8 + 6 + 5 = 19\\), which never multiplies; \\(8 × 6 = 48\\) and \\(48 + 5 = 53\\).",
        "misconceptionId": "G6-MACHINE:d5-D"
      }
    ],
    "backward": "No Stage 6 source covers a function machine, so this is new in this chapter.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-MACHINE:d5-A",
        "description": "Chose \\(78\\)",
        "rootCause": "Function Machine Undone in the Wrong Order (Inverse Operation) — Added \\(5\\) first and multiplied second, \\((8 + 5) × 6 = 78\\), which swaps the order of the steps; the machine multiplies first.",
        "remediation": "Undo a machine from its output: reverse the order of the steps and use each inverse (subtract instead of add, divide instead of multiply)."
      },
      {
        "misconceptionId": "G6-STEPCOUNT:d5-B",
        "description": "Chose \\(48\\)",
        "rootCause": "Counting Pattern Step Misapplied — Stopped after the first step, \\(8 × 6 = 48\\), and never added the \\(5\\); the second step gives \\(48 + 5 = 53\\).",
        "remediation": "Find the size of one step, check the direction (up or down), and count the steps one at a time."
      },
      {
        "misconceptionId": "G6-MACHINE:d5-D",
        "description": "Chose \\(19\\)",
        "rootCause": "Function Machine Undone in the Wrong Order (Inverse Operation) — Added the input and both numbers of the machine, \\(8 + 6 + 5 = 19\\), which never multiplies; \\(8 × 6 = 48\\) and \\(48 + 5 = 53\\).",
        "remediation": "Undo a machine from its output: reverse the order of the steps and use each inverse (subtract instead of add, divide instead of multiply)."
      }
    ]
  },
  {
    "itemId": "d6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "Find the 10th term of \\(6\\), \\(11\\), \\(16\\), \\(21\\), …",
    "options": [
      {
        "text": "\\(50\\)",
        "correct": false,
        "feedback": "Chose \\(50\\). Multiplied the difference \\(5\\) by the position \\(10\\) and left out the offset \\(1\\), treating the rule as \\(5n\\); the rule is \\(5n + 1\\), so the 10th term is \\(5 × 10 + 1 = 51\\).",
        "misconceptionId": "G6-INCOMPLETE:d6-A"
      },
      {
        "text": "\\(60\\)",
        "correct": false,
        "feedback": "Chose \\(60\\). Multiplied the first term \\(6\\) by the position \\(10\\); the terms go up by \\(5\\) each time, so the 10th term is \\(5 × 10 + 1 = 51\\).",
        "misconceptionId": "G6-OTHER:d6-B"
      },
      {
        "text": "\\(56\\)",
        "correct": false,
        "feedback": "Chose \\(56\\). Added \\(10\\) steps of \\(5\\) to the first term, one step too many; the 10th term is \\(9\\) steps from the first, so \\(6 + 5 × 9 = 51\\).",
        "misconceptionId": "G6-STEPCOUNT:d6-C"
      },
      {
        "text": "\\(51\\)",
        "correct": true,
        "feedback": "Correct. The terms go up by \\(5\\) and \\(6\\) is \\(1\\) more than \\(5\\), so the nth term is \\(5n + 1\\) and the 10th term is \\(5 × 10 + 1 = 51\\)."
      }
    ],
    "backward": "6Ps5 from earlier years covers a letter standing for a number in a rule such as \\(3n − 1\\), extended here beyond 7As.\\(02\\)'s \\(n \\pm a\\) and an to finding the rule \\(5n + 1\\) from the terms and using it for a far term.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-INCOMPLETE:d6-A",
        "description": "Chose \\(50\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Multiplied the difference \\(5\\) by the position \\(10\\) and left out the offset \\(1\\), treating the rule as \\(5n\\); the rule is \\(5n + 1\\), so the 10th term is \\(5 × 10 + 1 = 51\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G6-OTHER:d6-B",
        "description": "Chose \\(60\\)",
        "rootCause": "Not Yet Grouped (Grade 6) — Multiplied the first term \\(6\\) by the position \\(10\\); the terms go up by \\(5\\) each time, so the 10th term is \\(5 × 10 + 1 = 51\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G6-STEPCOUNT:d6-C",
        "description": "Chose \\(56\\)",
        "rootCause": "Counting Pattern Step Misapplied — Added \\(10\\) steps of \\(5\\) to the first term, one step too many; the 10th term is \\(9\\) steps from the first, so \\(6 + 5 × 9 = 51\\).",
        "remediation": "Find the size of one step, check the direction (up or down), and count the steps one at a time."
      }
    ]
  },
  {
    "itemId": "d7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Sequences and term-to-term rules",
    "question": "First term \\(7\\), rule + \\(5\\). What are the first four terms?",
    "options": [
      {
        "text": "\\(7\\), \\(12\\), \\(17\\), \\(22\\)",
        "correct": true,
        "feedback": "Correct. Start at \\(7\\), then \\(7 + 5 = 12\\), \\(12 + 5 = 17\\) and \\(17 + 5 = 22\\)."
      },
      {
        "text": "\\(5\\), \\(12\\), \\(19\\), \\(26\\)",
        "correct": false,
        "feedback": "Chose \\(5\\), \\(12\\), \\(19\\), \\(26\\). Swapped the first term and the step, starting at \\(5\\) and adding \\(7\\) each time; the first term is \\(7\\) and the step is \\(5\\).",
        "misconceptionId": "G6-SWAP:d7-B"
      },
      {
        "text": "\\(12\\), \\(17\\), \\(22\\), \\(27\\)",
        "correct": false,
        "feedback": "Chose \\(12\\), \\(17\\), \\(22\\), \\(27\\). Added the step to \\(7\\) before writing anything and left the first term out; \\(7\\) itself is the first term, so the four terms end at \\(7 + 5 + 5 + 5 = 22\\).",
        "misconceptionId": "G6-STEPCOUNT:d7-C"
      },
      {
        "text": "\\(7\\), \\(12\\), \\(17\\), \\(22\\), \\(27\\)",
        "correct": false,
        "feedback": "Chose \\(7\\), \\(12\\), \\(17\\), \\(22\\), \\(27\\). Added the step one time too many and listed five terms; four terms end at \\(7 + 5 + 5 + 5 = 22\\).",
        "misconceptionId": "G6-STEPCOUNT:d7-D"
      }
    ],
    "backward": "6Ps4 from earlier years covers listing terms in order, extended here beyond listing to making terms from a first term and a rule.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-SWAP:d7-B",
        "description": "Chose \\(5\\), \\(12\\), \\(19\\), \\(26\\)",
        "rootCause": "Values Swapped (Order Confused) — Swapped the first term and the step, starting at \\(5\\) and adding \\(7\\) each time; the first term is \\(7\\) and the step is \\(5\\).",
        "remediation": "Label each value before using it, and check it goes in the right place in the formula or answer."
      },
      {
        "misconceptionId": "G6-STEPCOUNT:d7-C",
        "description": "Chose \\(12\\), \\(17\\), \\(22\\), \\(27\\)",
        "rootCause": "Counting Pattern Step Misapplied — Added the step to \\(7\\) before writing anything and left the first term out; \\(7\\) itself is the first term, so the four terms end at \\(7 + 5 + 5 + 5 = 22\\).",
        "remediation": "Find the size of one step, check the direction (up or down), and count the steps one at a time."
      },
      {
        "misconceptionId": "G6-STEPCOUNT:d7-D",
        "description": "Chose \\(7\\), \\(12\\), \\(17\\), \\(22\\), \\(27\\)",
        "rootCause": "Counting Pattern Step Misapplied — Added the step one time too many and listed five terms; four terms end at \\(7 + 5 + 5 + 5 = 22\\).",
        "remediation": "Find the size of one step, check the direction (up or down), and count the steps one at a time."
      }
    ]
  },
  {
    "itemId": "d8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Words and functions in two variables",
    "question": "\\(1\\) kg of rice costs ₹\\(70\\). Which rule gives rupees \\(y\\) from kilograms \\(x\\)?",
    "options": [
      {
        "text": "\\(y = x + 70\\)",
        "correct": false,
        "feedback": "Chose \\(y = x + 70\\). Added \\(70\\) to the kilograms because \\(70\\) is the number in the story; each kilogram costs \\(70\\), so \\(2\\) kg cost \\(2 × 70 = 140\\) rupees, not \\(2 + 70 = 72\\).",
        "misconceptionId": "G6-OTHER:d8-A"
      },
      {
        "text": "\\(y = 70x\\)",
        "correct": true,
        "feedback": "Correct. Each kilogram costs \\(70\\) rupees, so the rupees \\(y\\) are \\(70\\) times the kilograms \\(x\\), which is \\(y = 70x\\)."
      },
      {
        "text": "\\(x = 70y\\)",
        "correct": false,
        "feedback": "Chose \\(x = 70y\\). Swapped the letters, making the kilograms \\(70\\) times the rupees; \\(2\\) kg cost \\(140\\) rupees, so \\(y = 140\\) when \\(x = 2\\), and \\(x = 70y\\) would need \\(y\\) to be tiny.",
        "misconceptionId": "G6-SWAP:d8-C"
      },
      {
        "text": "\\(y = 70\\)",
        "correct": false,
        "feedback": "Chose \\(y = 70\\). Wrote the rate alone and dropped \\(x\\); the rupees grow with the kilograms, so \\(2\\) kg cost \\(140\\) rupees and not \\(70\\).",
        "misconceptionId": "G6-OTHER:d8-D"
      }
    ],
    "backward": "6Ps5 from earlier years covers stating a relationship in letters, extended here beyond one letter to a rate rule linking two quantities.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-OTHER:d8-A",
        "description": "Chose \\(y = x + 70\\)",
        "rootCause": "Not Yet Grouped (Grade 6) — Added \\(70\\) to the kilograms because \\(70\\) is the number in the story; each kilogram costs \\(70\\), so \\(2\\) kg cost \\(2 × 70 = 140\\) rupees, not \\(2 + 70 = 72\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G6-SWAP:d8-C",
        "description": "Chose \\(x = 70y\\)",
        "rootCause": "Values Swapped (Order Confused) — Swapped the letters, making the kilograms \\(70\\) times the rupees; \\(2\\) kg cost \\(140\\) rupees, so \\(y = 140\\) when \\(x = 2\\), and \\(x = 70y\\) would need \\(y\\) to be tiny.",
        "remediation": "Label each value before using it, and check it goes in the right place in the formula or answer."
      },
      {
        "misconceptionId": "G6-OTHER:d8-D",
        "description": "Chose \\(y = 70\\)",
        "rootCause": "Not Yet Grouped (Grade 6) — Wrote the rate alone and dropped \\(x\\); the rupees grow with the kilograms, so \\(2\\) kg cost \\(140\\) rupees and not \\(70\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "d9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "The nth term",
    "question": "Which position holds \\(40\\) when the nth term is \\(4n + 8\\)?",
    "options": [
      {
        "text": "\\(n = 8\\)",
        "correct": true,
        "feedback": "Correct. \\(4n + 8 = 40\\), so \\(4n = 40 − 8 = 32\\) and \\(n = 32 ÷ 4 = 8\\); check \\(4 × 8 + 8 = 40\\)."
      },
      {
        "text": "\\(n = 12\\)",
        "correct": false,
        "feedback": "Chose \\(n = 12\\). Added the \\(8\\) to \\(40\\) instead of subtracting it and then divided by \\(4\\), \\((40 + 8) ÷ 4 = 12\\); the constant is taken away, so \\((40 − 8) ÷ 4 = 8\\).",
        "misconceptionId": "G6-OPSWAP:d9-B"
      },
      {
        "text": "\\(n = 2\\)",
        "correct": false,
        "feedback": "Chose \\(n = 2\\). Divided \\(40\\) by \\(4\\) first and then subtracted \\(8\\), \\(10 − 8 = 2\\); the inverse steps go in the opposite order, subtract \\(8\\) first and then divide: \\((40 − 8) ÷ 4 = 8\\).",
        "misconceptionId": "G6-WRONGOP:d9-C"
      },
      {
        "text": "\\(n = 32\\)",
        "correct": false,
        "feedback": "Chose \\(n = 32\\). Subtracted \\(8\\) from \\(40\\) and stopped, because the \\(4\\) in \\(4n\\) was never undone; \\(n = 32\\) would make the term \\(4 × 32 + 8 = 136\\), so divide \\(32\\) by \\(4\\) to get \\(n = 8\\).",
        "misconceptionId": "G6-REARRANGE:d9-D"
      }
    ],
    "backward": "From Chapter 7 covers substituting into a rule; working back from a term to its position has no Stage 6 source, extended here, and the form an ± b is extended here beyond 7As.\\(02\\)'s \\(n \\pm a\\) and an.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-OPSWAP:d9-B",
        "description": "Chose \\(n = 12\\)",
        "rootCause": "Wrong Operation Substituted — Added the \\(8\\) to \\(40\\) instead of subtracting it and then divided by \\(4\\), \\((40 + 8) ÷ 4 = 12\\); the constant is taken away, so \\((40 − 8) ÷ 4 = 8\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G6-WRONGOP:d9-C",
        "description": "Chose \\(n = 2\\)",
        "rootCause": "Wrong Operation Substituted — Divided \\(40\\) by \\(4\\) first and then subtracted \\(8\\), \\(10 − 8 = 2\\); the inverse steps go in the opposite order, subtract \\(8\\) first and then divide: \\((40 − 8) ÷ 4 = 8\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G6-REARRANGE:d9-D",
        "description": "Chose \\(n = 32\\)",
        "rootCause": "Inverse Operations Applied in Wrong Order — Subtracted \\(8\\) from \\(40\\) and stopped, because the \\(4\\) in \\(4n\\) was never undone; \\(n = 32\\) would make the term \\(4 × 32 + 8 = 136\\), so divide \\(32\\) by \\(4\\) to get \\(n = 8\\).",
        "remediation": "To change the subject, undo the operations in reverse order, doing the same to both sides each time."
      }
    ]
  },
  {
    "itemId": "d10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Coordinates, straight-line graphs and rates",
    "question": "Which equation names the line through (\\(2\\), \\(−3\\)) and (\\(5\\), \\(−3\\))?",
    "options": [
      {
        "text": "\\(x = −3\\)",
        "correct": false,
        "feedback": "Chose \\(x = −3\\). Used the letter \\(x\\) for the number \\(−3\\) that both points share; that number is the \\(y\\)-value, so the line is \\(y = −3\\).",
        "misconceptionId": "G6-OTHER:d10-A"
      },
      {
        "text": "\\(y = −3\\)",
        "correct": true,
        "feedback": "Correct. Both points have \\(y = −3\\), so every point of the line has \\(y = −3\\) and the line is \\(y = −3\\)."
      },
      {
        "text": "\\(x = 3\\)",
        "correct": false,
        "feedback": "Chose \\(x = 3\\). Subtracted the two \\(x\\)-values, \\(5 − 2 = 3\\), and named the line by that gap; the points share \\(y = −3\\), so the line is \\(y = −3\\).",
        "misconceptionId": "G6-RULE:d10-C"
      },
      {
        "text": "\\(y = 3\\)",
        "correct": false,
        "feedback": "Chose \\(y = 3\\). Dropped the minus sign from \\(−3\\); both points have \\(y = −3\\), so the line is \\(y = −3\\).",
        "misconceptionId": "G6-SIGN:d10-D"
      }
    ],
    "backward": "Lines parallel to an axis have no Stage 6 source; extended here beyond 6Ps5's rule in letters to naming a line by its fixed coordinate.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-OTHER:d10-A",
        "description": "Chose \\(x = −3\\)",
        "rootCause": "Not Yet Grouped (Grade 6) — Used the letter \\(x\\) for the number \\(−3\\) that both points share; that number is the \\(y\\)-value, so the line is \\(y = −3\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G6-RULE:d10-C",
        "description": "Chose \\(x = 3\\)",
        "rootCause": "Sequence Rule Misread — Subtracted the two \\(x\\)-values, \\(5 − 2 = 3\\), and named the line by that gap; the points share \\(y = −3\\), so the line is \\(y = −3\\).",
        "remediation": "Check the gaps between terms: equal gaps mean add or subtract the same number; growing or shrinking gaps may mean multiply or divide."
      },
      {
        "misconceptionId": "G6-SIGN:d10-D",
        "description": "Chose \\(y = 3\\)",
        "rootCause": "Sign Error (Negative Numbers) — Dropped the minus sign from \\(−3\\); both points have \\(y = −3\\), so the line is \\(y = −3\\).",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      }
    ]
  },
  {
    "itemId": "d11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Functions",
    "question": "input → × \\(4\\) → − \\(3\\) maps \\(2\\), \\(6\\), \\(17\\) to \\(5\\), \\(21\\), ☐. Find the missing output.",
    "options": [
      {
        "text": "\\(56\\)",
        "correct": false,
        "feedback": "Chose \\(56\\). Took \\(3\\) off first and multiplied second, \\((17 − 3) × 4 = 56\\), which swaps the order of the steps; the machine multiplies first.",
        "misconceptionId": "G6-MACHINE:d11-A"
      },
      {
        "text": "\\(68\\)",
        "correct": false,
        "feedback": "Chose \\(68\\). Stopped after the first step, \\(17 × 4 = 68\\), and never took the \\(3\\) away; the second step gives \\(68 − 3 = 65\\).",
        "misconceptionId": "G6-STEPCOUNT:d11-B"
      },
      {
        "text": "\\(71\\)",
        "correct": false,
        "feedback": "Chose \\(71\\). Added \\(3\\) to \\(68\\), \\(68 + 3 = 71\\), instead of taking it away; the second step is − \\(3\\), so \\(68 − 3 = 65\\).",
        "misconceptionId": "G6-OPSWAP:d11-C"
      },
      {
        "text": "\\(65\\)",
        "correct": true,
        "feedback": "Correct. The steps run in order: \\(17 × 4 = 68\\), then \\(68 − 3 = 65\\), and the two rows shown agree: \\(2 × 4 − 3 = 5\\) and \\(6 × 4 − 3 = 21\\)."
      }
    ],
    "backward": "6Ps4, using ordered lists and tables, from earlier years, covers reading inputs and outputs in order, extended here beyond that to the machine rule behind a table.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-MACHINE:d11-A",
        "description": "Chose \\(56\\)",
        "rootCause": "Function Machine Undone in the Wrong Order (Inverse Operation) — Took \\(3\\) off first and multiplied second, \\((17 − 3) × 4 = 56\\), which swaps the order of the steps; the machine multiplies first.",
        "remediation": "Undo a machine from its output: reverse the order of the steps and use each inverse (subtract instead of add, divide instead of multiply)."
      },
      {
        "misconceptionId": "G6-STEPCOUNT:d11-B",
        "description": "Chose \\(68\\)",
        "rootCause": "Counting Pattern Step Misapplied — Stopped after the first step, \\(17 × 4 = 68\\), and never took the \\(3\\) away; the second step gives \\(68 − 3 = 65\\).",
        "remediation": "Find the size of one step, check the direction (up or down), and count the steps one at a time."
      },
      {
        "misconceptionId": "G6-OPSWAP:d11-C",
        "description": "Chose \\(71\\)",
        "rootCause": "Wrong Operation Substituted — Added \\(3\\) to \\(68\\), \\(68 + 3 = 71\\), instead of taking it away; the second step is − \\(3\\), so \\(68 − 3 = 65\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "d12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "Is every term of \\(4n + 3\\) odd?",
    "options": [
      {
        "text": "Yes, because \\(n = 1\\) gives \\(7\\), which is odd.",
        "correct": false,
        "feedback": "Chose Yes, because \\(n = 1\\) gives \\(7\\), which is odd. Gave the right verdict but tested only \\(n = 1\\), where \\(4 × 1 + 3 = 7\\); one odd term does not show that every term is odd.",
        "misconceptionId": "G6-ALWAYSTRUE:d12-A"
      },
      {
        "text": "No, because \\(4n\\) is even, so every term is even.",
        "correct": false,
        "feedback": "Chose No, because \\(4n\\) is even, so every term is even. Looked at \\(4n\\) alone and ignored the + \\(3\\); \\(n = 1\\) gives \\(4 × 1 + 3 = 7\\), which is odd.",
        "misconceptionId": "G6-INCOMPLETE:d12-B"
      },
      {
        "text": "Yes, because \\(4n\\) is always even, so \\(4n + 3\\) is odd.",
        "correct": true,
        "feedback": "Correct. \\(4n\\) is a multiple of \\(4\\), so it is even for every \\(n\\), and an even number plus \\(3\\) is odd; for example \\(4 × 1 + 3 = 7\\) and \\(4 × 2 + 3 = 11\\)."
      },
      {
        "text": "No, because when \\(n\\) is even the term is even.",
        "correct": false,
        "feedback": "Chose No, because when \\(n\\) is even the term is even. Took the evenness of \\(n\\) as the evenness of the term; \\(n = 2\\) gives \\(4 × 2 + 3 = 11\\), which is odd.",
        "misconceptionId": "G6-PARITY:d12-D"
      }
    ],
    "backward": "New in this chapter; no Stage 6 source covers testing a claim about every term of a rule.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-ALWAYSTRUE:d12-A",
        "description": "Chose Yes, because \\(n = 1\\) gives \\(7\\), which is odd.",
        "rootCause": "Statement Judged True or False From Too Few Cases (Not Checked) — Gave the right verdict but tested only \\(n = 1\\), where \\(4 × 1 + 3 = 7\\); one odd term does not show that every term is odd.",
        "remediation": "Test several values, including 0, 1 and a negative. One match does not make a statement always true; one failure makes it not always true."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:d12-B",
        "description": "Chose No, because \\(4n\\) is even, so every term is even.",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Looked at \\(4n\\) alone and ignored the + \\(3\\); \\(n = 1\\) gives \\(4 × 1 + 3 = 7\\), which is odd.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G6-PARITY:d12-D",
        "description": "Chose No, because when \\(n\\) is even the term is even.",
        "rootCause": "Odd or Even Judged by the Wrong Digit — Took the evenness of \\(n\\) as the evenness of the term; \\(n = 2\\) gives \\(4 × 2 + 3 = 11\\), which is odd.",
        "remediation": "Only the ones digit decides: 0, 2, 4, 6 or 8 means even. Odd + odd and even + even are even; odd + even is odd."
      }
    ]
  },
  {
    "itemId": "d13",
    "order": 13,
    "cluster": "C1",
    "clusterName": "Sequences and term-to-term rules",
    "question": "A sequence of \\(6\\) terms starts \\(8\\), \\(13\\), \\(18\\). What is the last term?",
    "options": [
      {
        "text": "\\(38\\)",
        "correct": false,
        "feedback": "Chose \\(38\\). Added the step \\(5\\) six times to \\(8\\), \\(8 + 6 × 5 = 38\\), which is one step too many; \\(6\\) terms have only \\(5\\) steps between them.",
        "misconceptionId": "G6-INCOMPLETE:d13-A"
      },
      {
        "text": "\\(30\\)",
        "correct": false,
        "feedback": "Chose \\(30\\). Multiplied the number of terms by the step, \\(6 × 5 = 30\\), and left out the first term \\(8\\); the last term is \\(8 + 5 × 5 = 33\\).",
        "misconceptionId": "G6-INCOMPLETE:d13-B"
      },
      {
        "text": "\\(28\\)",
        "correct": false,
        "feedback": "Chose \\(28\\). Added the step \\(5\\) four times to \\(8\\), \\(8 + 4 × 5 = 28\\), which is one step too few; the last term is \\(5\\) steps after the first.",
        "misconceptionId": "G6-WRONGOP:d13-C"
      },
      {
        "text": "\\(33\\)",
        "correct": true,
        "feedback": "Correct. The step is \\(13 − 8 = 5\\), and \\(6\\) terms have \\(5\\) steps between the first and the last, so the last term is \\(8 + 5 × 5 = 33\\)."
      }
    ],
    "backward": "6Nn15 from earlier years covers recognising a number sequence, extended here beyond continuing it to the last term of a finite sequence.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-INCOMPLETE:d13-A",
        "description": "Chose \\(38\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Added the step \\(5\\) six times to \\(8\\), \\(8 + 6 × 5 = 38\\), which is one step too many; \\(6\\) terms have only \\(5\\) steps between them.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:d13-B",
        "description": "Chose \\(30\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Multiplied the number of terms by the step, \\(6 × 5 = 30\\), and left out the first term \\(8\\); the last term is \\(8 + 5 × 5 = 33\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G6-WRONGOP:d13-C",
        "description": "Chose \\(28\\)",
        "rootCause": "Wrong Operation Substituted — Added the step \\(5\\) four times to \\(8\\), \\(8 + 4 × 5 = 28\\), which is one step too few; the last term is \\(5\\) steps after the first.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "d14",
    "order": 14,
    "cluster": "C4",
    "clusterName": "Words and functions in two variables",
    "question": "\\(y\\) rupees for \\(x\\) kg: \\(y = 40x\\). Which statement is true?",
    "options": [
      {
        "text": "\\(2\\) kg cost ₹\\(42\\)",
        "correct": false,
        "feedback": "Chose \\(2\\) kg cost ₹\\(42\\). Added \\(40\\) to \\(2\\) instead of multiplying; the rule says \\(y\\) is \\(40\\) times \\(x\\), so \\(x = 2\\) gives \\(40 × 2 = 80\\), not \\(2 + 40 = 42\\).",
        "misconceptionId": "G6-OPSWAP:d14-A"
      },
      {
        "text": "\\(2\\) kg cost ₹\\(20\\)",
        "correct": false,
        "feedback": "Chose \\(2\\) kg cost ₹\\(20\\). Divided \\(40\\) by \\(2\\) where the rule multiplies them; \\(y = 40x\\) gives \\(40 × 2 = 80\\) rupees for \\(2\\) kg, not \\(40 ÷ 2 = 20\\).",
        "misconceptionId": "G6-WRONGOP:d14-B"
      },
      {
        "text": "\\(2\\) kg cost ₹\\(80\\)",
        "correct": true,
        "feedback": "Correct. \\(y = 40x\\) with \\(x = 2\\) gives \\(y = 40 × 2 = 80\\), so \\(2\\) kg cost ₹\\(80\\)."
      },
      {
        "text": "\\(80\\) kg cost ₹\\(2\\)",
        "correct": false,
        "feedback": "Chose \\(80\\) kg cost ₹\\(2\\). Swapped the roles of the letters, so \\(80\\) became the kilograms; in \\(y = 40x\\) the \\(80\\) is the cost when \\(x = 2\\).",
        "misconceptionId": "G6-SWAP:d14-D"
      }
    ],
    "backward": "6Ps5 from earlier years covers stating a relationship in letters, extended here beyond writing a rule to reading what it says.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-OPSWAP:d14-A",
        "description": "Chose \\(2\\) kg cost ₹\\(42\\)",
        "rootCause": "Wrong Operation Substituted — Added \\(40\\) to \\(2\\) instead of multiplying; the rule says \\(y\\) is \\(40\\) times \\(x\\), so \\(x = 2\\) gives \\(40 × 2 = 80\\), not \\(2 + 40 = 42\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G6-WRONGOP:d14-B",
        "description": "Chose \\(2\\) kg cost ₹\\(20\\)",
        "rootCause": "Wrong Operation Substituted — Divided \\(40\\) by \\(2\\) where the rule multiplies them; \\(y = 40x\\) gives \\(40 × 2 = 80\\) rupees for \\(2\\) kg, not \\(40 ÷ 2 = 20\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G6-SWAP:d14-D",
        "description": "Chose \\(80\\) kg cost ₹\\(2\\)",
        "rootCause": "Values Swapped (Order Confused) — Swapped the roles of the letters, so \\(80\\) became the kilograms; in \\(y = 40x\\) the \\(80\\) is the cost when \\(x = 2\\).",
        "remediation": "Label each value before using it, and check it goes in the right place in the formula or answer."
      }
    ]
  },
  {
    "itemId": "d15",
    "order": 15,
    "cluster": "C2",
    "clusterName": "The nth term",
    "question": "\\(3n + 1\\) gives \\(4\\), \\(7\\), \\(10\\), \\(13\\), …. What does the \\(3\\) stand for?",
    "options": [
      {
        "text": "the step from one term to the next, because \\(7 − 4 = 3\\)",
        "correct": true,
        "feedback": "Correct. Each term is \\(3\\) more than the one before, \\(7 − 4 = 3\\) and \\(10 − 7 = 3\\), so the \\(3\\) in \\(3n\\) is the step between terms."
      },
      {
        "text": "the position of each term, because \\(n\\) counts \\(1\\), \\(2\\), \\(3\\)",
        "correct": false,
        "feedback": "Chose the position of each term, because \\(n\\) counts \\(1\\), \\(2\\), \\(3\\). Mixed the \\(3\\) up with the letter \\(n\\); the position is \\(n\\), and the \\(3\\) multiplies it, so one more position adds \\(3\\) to the term.",
        "misconceptionId": "G6-WRONGOP:d15-B"
      },
      {
        "text": "the first term, because \\(3\\) is the first number written in the rule",
        "correct": false,
        "feedback": "Chose the first term, because \\(3\\) is the first number written in the rule. Read the \\(3\\) as the first term because it comes first; the first term is \\(3 × 1 + 1 = 4\\), and the \\(3\\) is the step from one term to the next.",
        "misconceptionId": "G6-STEPCOUNT:d15-C"
      },
      {
        "text": "the 3rd term, because the rule starts with a \\(3\\)",
        "correct": false,
        "feedback": "Chose the 3rd term, because the rule starts with a \\(3\\). Read the \\(3\\) as a position number; the 3rd term is \\(3 × 3 + 1 = 10\\), and the \\(3\\) is the step from one term to the next.",
        "misconceptionId": "G6-STEPCOUNT:d15-D"
      }
    ],
    "backward": "The words position and term have no Stage 6 source; extended here beyond 6Ps5's stating of a rule in letters.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-WRONGOP:d15-B",
        "description": "Chose the position of each term, because \\(n\\) counts \\(1\\), \\(2\\), \\(3\\)",
        "rootCause": "Wrong Operation Substituted — Mixed the \\(3\\) up with the letter \\(n\\); the position is \\(n\\), and the \\(3\\) multiplies it, so one more position adds \\(3\\) to the term.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G6-STEPCOUNT:d15-C",
        "description": "Chose the first term, because \\(3\\) is the first number written in the rule",
        "rootCause": "Counting Pattern Step Misapplied — Read the \\(3\\) as the first term because it comes first; the first term is \\(3 × 1 + 1 = 4\\), and the \\(3\\) is the step from one term to the next.",
        "remediation": "Find the size of one step, check the direction (up or down), and count the steps one at a time."
      },
      {
        "misconceptionId": "G6-STEPCOUNT:d15-D",
        "description": "Chose the 3rd term, because the rule starts with a \\(3\\)",
        "rootCause": "Counting Pattern Step Misapplied — Read the \\(3\\) as a position number; the 3rd term is \\(3 × 3 + 1 = 10\\), and the \\(3\\) is the step from one term to the next.",
        "remediation": "Find the size of one step, check the direction (up or down), and count the steps one at a time."
      }
    ]
  },
  {
    "itemId": "d16",
    "order": 16,
    "cluster": "C5",
    "clusterName": "Coordinates, straight-line graphs and rates",
    "question": "Rule \\(y = 4x\\). Which pairs does it give for \\(x = 1\\), \\(2\\)?",
    "options": [
      {
        "text": "(\\(4\\), \\(1\\)), (\\(8\\), \\(2\\))",
        "correct": false,
        "feedback": "Chose (\\(4\\), \\(1\\)), (\\(8\\), \\(2\\)). Swapped each pair, putting \\(y\\) first; \\(x\\) comes first, so the pairs are (\\(1\\), \\(4\\)) and (\\(2\\), \\(8\\)).",
        "misconceptionId": "G6-SWAP:d16-A"
      },
      {
        "text": "(\\(1\\), \\(4\\)), (\\(2\\), \\(8\\))",
        "correct": true,
        "feedback": "Correct. For \\(x = 1\\) the rule gives \\(y = 4 × 1 = 4\\) and for \\(x = 2\\) it gives \\(y = 4 × 2 = 8\\), so the pairs are (\\(1\\), \\(4\\)) and (\\(2\\), \\(8\\))."
      },
      {
        "text": "(\\(1\\), \\(5\\)), (\\(2\\), \\(6\\))",
        "correct": false,
        "feedback": "Chose (\\(1\\), \\(5\\)), (\\(2\\), \\(6\\)). Added \\(4\\) to \\(x\\) for each pair, \\(1 + 4 = 5\\) and \\(2 + 4 = 6\\); the rule multiplies, so \\(y = 4 × 1 = 4\\) and \\(y = 4 × 2 = 8\\).",
        "misconceptionId": "G6-WRONGOP:d16-C"
      },
      {
        "text": "(\\(1\\), \\(4\\)), (\\(2\\), \\(4\\))",
        "correct": false,
        "feedback": "Chose (\\(1\\), \\(4\\)), (\\(2\\), \\(4\\)). Wrote the \\(4\\) from the rule as the \\(y\\)-value of every pair; \\(y\\) changes with \\(x\\), so \\(y = 4 × 2 = 8\\) for the second pair.",
        "misconceptionId": "G6-RULE:d16-D"
      }
    ],
    "backward": "6Ps4 from earlier years covers listing inputs and outputs in order in a table, extended here beyond that to writing each as a pair.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-SWAP:d16-A",
        "description": "Chose (\\(4\\), \\(1\\)), (\\(8\\), \\(2\\))",
        "rootCause": "Values Swapped (Order Confused) — Swapped each pair, putting \\(y\\) first; \\(x\\) comes first, so the pairs are (\\(1\\), \\(4\\)) and (\\(2\\), \\(8\\)).",
        "remediation": "Label each value before using it, and check it goes in the right place in the formula or answer."
      },
      {
        "misconceptionId": "G6-WRONGOP:d16-C",
        "description": "Chose (\\(1\\), \\(5\\)), (\\(2\\), \\(6\\))",
        "rootCause": "Wrong Operation Substituted — Added \\(4\\) to \\(x\\) for each pair, \\(1 + 4 = 5\\) and \\(2 + 4 = 6\\); the rule multiplies, so \\(y = 4 × 1 = 4\\) and \\(y = 4 × 2 = 8\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G6-RULE:d16-D",
        "description": "Chose (\\(1\\), \\(4\\)), (\\(2\\), \\(4\\))",
        "rootCause": "Sequence Rule Misread — Wrote the \\(4\\) from the rule as the \\(y\\)-value of every pair; \\(y\\) changes with \\(x\\), so \\(y = 4 × 2 = 8\\) for the second pair.",
        "remediation": "Check the gaps between terms: equal gaps mean add or subtract the same number; growing or shrinking gaps may mean multiply or divide."
      }
    ]
  },
  {
    "itemId": "d17",
    "order": 17,
    "cluster": "C3",
    "clusterName": "Functions",
    "question": "input → × \\(3\\) → ☐ maps \\(2\\), \\(3\\), \\(4\\) to \\(7\\), \\(10\\), \\(13\\). What is the missing step?",
    "options": [
      {
        "text": "+ \\(5\\)",
        "correct": false,
        "feedback": "Chose + \\(5\\). Took the first input from the first output, \\(7 − 2 = 5\\), and ignored the × \\(3\\) step; \\(2 × 3 = 6\\) and \\(7 − 6 = 1\\), so the step is + \\(1\\).",
        "misconceptionId": "G6-INCOMPLETE:d17-A"
      },
      {
        "text": "− \\(1\\)",
        "correct": false,
        "feedback": "Chose − \\(1\\). Worked out \\(6 − 7 = −1\\) with the numbers the wrong way round; the output is \\(1\\) more than \\(6\\), so the step is + \\(1\\).",
        "misconceptionId": "G6-SWAP:d17-B"
      },
      {
        "text": "+ \\(3\\)",
        "correct": false,
        "feedback": "Chose + \\(3\\). Used the gap between outputs, \\(10 − 7 = 3\\), as the step; that gap comes from the × \\(3\\), and \\(2 × 3 = 6\\) with \\(7 − 6 = 1\\) shows the step is + \\(1\\).",
        "misconceptionId": "G6-RULE:d17-C"
      },
      {
        "text": "+ \\(1\\)",
        "correct": true,
        "feedback": "Correct. Input \\(2\\) gives \\(2 × 3 = 6\\) and the output is \\(7\\), so the step adds \\(7 − 6 = 1\\); check \\(3 × 3 + 1 = 10\\) and \\(4 × 3 + 1 = 13\\)."
      }
    ],
    "backward": "No Stage 6 source covers a function machine, so this is new in this chapter.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-INCOMPLETE:d17-A",
        "description": "Chose + \\(5\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Took the first input from the first output, \\(7 − 2 = 5\\), and ignored the × \\(3\\) step; \\(2 × 3 = 6\\) and \\(7 − 6 = 1\\), so the step is + \\(1\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G6-SWAP:d17-B",
        "description": "Chose − \\(1\\)",
        "rootCause": "Values Swapped (Order Confused) — Worked out \\(6 − 7 = −1\\) with the numbers the wrong way round; the output is \\(1\\) more than \\(6\\), so the step is + \\(1\\).",
        "remediation": "Label each value before using it, and check it goes in the right place in the formula or answer."
      },
      {
        "misconceptionId": "G6-RULE:d17-C",
        "description": "Chose + \\(3\\)",
        "rootCause": "Sequence Rule Misread — Used the gap between outputs, \\(10 − 7 = 3\\), as the step; that gap comes from the × \\(3\\), and \\(2 × 3 = 6\\) with \\(7 − 6 = 1\\) shows the step is + \\(1\\).",
        "remediation": "Check the gaps between terms: equal gaps mean add or subtract the same number; growing or shrinking gaps may mean multiply or divide."
      }
    ]
  },
  {
    "itemId": "d18",
    "order": 18,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "True or false: the 8th term of \\(5n − 2\\) is \\(40\\)?",
    "options": [
      {
        "text": "False, the 8th term is \\(42\\).",
        "correct": false,
        "feedback": "Chose False, the 8th term is \\(42\\). Added the \\(2\\) to \\(40\\) instead of taking it away, although \\(5n − 2\\) subtracts; \\(5 × 8 = 40\\) and \\(40 − 2 = 38\\).",
        "misconceptionId": "G6-OPSWAP:d18-A"
      },
      {
        "text": "False, the 8th term is \\(38\\).",
        "correct": true,
        "feedback": "Correct. \\(5 × 8 = 40\\) and \\(40 − 2 = 38\\), so the claim of \\(40\\) is false and the 8th term is \\(38\\)."
      },
      {
        "text": "True, because \\(5 × 8 = 40\\).",
        "correct": false,
        "feedback": "Chose True, because \\(5 × 8 = 40\\). Multiplied \\(5\\) by \\(8\\) and stopped, leaving out the − \\(2\\); the 8th term is \\(5 × 8 − 2 = 38\\).",
        "misconceptionId": "G6-SOLVEEND:d18-C"
      },
      {
        "text": "False, the 8th term is \\(30\\).",
        "correct": false,
        "feedback": "Chose False, the 8th term is \\(30\\). Subtracted \\(2\\) from the position first, \\(8 − 2 = 6\\), then multiplied by \\(5\\); the \\(2\\) comes off the product, so \\(5 × 8 − 2 = 38\\).",
        "misconceptionId": "G6-OTHER:d18-D"
      }
    ],
    "backward": "6Ps5 from earlier years covers a letter standing for a number in a rule such as \\(3n − 1\\), extended here beyond 7As.\\(02\\)'s \\(n \\pm a\\) and an to using the rule \\(5n − 2\\) to check a claimed term.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-OPSWAP:d18-A",
        "description": "Chose False, the 8th term is \\(42\\).",
        "rootCause": "Wrong Operation Substituted — Added the \\(2\\) to \\(40\\) instead of taking it away, although \\(5n − 2\\) subtracts; \\(5 × 8 = 40\\) and \\(40 − 2 = 38\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G6-SOLVEEND:d18-C",
        "description": "Chose True, because \\(5 × 8 = 40\\).",
        "rootCause": "Equation Solving Stopped Early (Last Step Skipped) — Multiplied \\(5\\) by \\(8\\) and stopped, leaving out the − \\(2\\); the 8th term is \\(5 × 8 − 2 = 38\\).",
        "remediation": "Keep going until the letter stands alone: 4p = 36 still needs dividing by 4. Then substitute back to check."
      },
      {
        "misconceptionId": "G6-OTHER:d18-D",
        "description": "Chose False, the 8th term is \\(30\\).",
        "rootCause": "Not Yet Grouped (Grade 6) — Subtracted \\(2\\) from the position first, \\(8 − 2 = 6\\), then multiplied by \\(5\\); the \\(2\\) comes off the product, so \\(5 × 8 − 2 = 38\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "d19",
    "order": 19,
    "cluster": "C1",
    "clusterName": "Sequences and term-to-term rules",
    "question": "Patterns use \\(4\\), \\(9\\), \\(14\\) dots. How many dots in Pattern \\(6\\)?",
    "options": [
      {
        "text": "\\(29\\)",
        "correct": true,
        "feedback": "Correct. The counts rise by \\(9 − 4 = 5\\), and Pattern \\(6\\) is \\(5\\) steps after Pattern \\(1\\), so it uses \\(4 + 5 × 5 = 29\\) dots."
      },
      {
        "text": "\\(24\\)",
        "correct": false,
        "feedback": "Chose \\(24\\). Added the step \\(5\\) twice to \\(14\\), \\(14 + 2 × 5 = 24\\), which is one step too few; Pattern \\(6\\) is \\(3\\) steps after Pattern \\(3\\).",
        "misconceptionId": "G6-STEPCOUNT:d19-B"
      },
      {
        "text": "\\(30\\)",
        "correct": false,
        "feedback": "Chose \\(30\\). Multiplied the pattern number by the step, \\(6 × 5 = 30\\), and left out the first count \\(4\\); Pattern \\(6\\) is \\(4 + 5 × 5 = 29\\).",
        "misconceptionId": "G6-INCOMPLETE:d19-C"
      },
      {
        "text": "\\(34\\)",
        "correct": false,
        "feedback": "Chose \\(34\\). Added the step \\(5\\) four times to \\(14\\), \\(14 + 4 × 5 = 34\\), which is one step too many; Pattern \\(6\\) is \\(3\\) steps after Pattern \\(3\\).",
        "misconceptionId": "G6-WRONGOP:d19-D"
      }
    ],
    "backward": "6Nn15 from earlier years covers continuing a number sequence, extended here beyond a list of numbers to counts of dots.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-STEPCOUNT:d19-B",
        "description": "Chose \\(24\\)",
        "rootCause": "Counting Pattern Step Misapplied — Added the step \\(5\\) twice to \\(14\\), \\(14 + 2 × 5 = 24\\), which is one step too few; Pattern \\(6\\) is \\(3\\) steps after Pattern \\(3\\).",
        "remediation": "Find the size of one step, check the direction (up or down), and count the steps one at a time."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:d19-C",
        "description": "Chose \\(30\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Multiplied the pattern number by the step, \\(6 × 5 = 30\\), and left out the first count \\(4\\); Pattern \\(6\\) is \\(4 + 5 × 5 = 29\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G6-WRONGOP:d19-D",
        "description": "Chose \\(34\\)",
        "rootCause": "Wrong Operation Substituted — Added the step \\(5\\) four times to \\(14\\), \\(14 + 4 × 5 = 34\\), which is one step too many; Pattern \\(6\\) is \\(3\\) steps after Pattern \\(3\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "d20",
    "order": 20,
    "cluster": "C4",
    "clusterName": "Words and functions in two variables",
    "question": "Water \\(y\\) litres after \\(x\\) minutes is \\(y = 5x\\). Find \\(x\\) when \\(y = 30\\).",
    "options": [
      {
        "text": "\\(x = 25\\)",
        "correct": false,
        "feedback": "Chose \\(x = 25\\). Took \\(5\\) away from \\(30\\), treating the rule as \\(y = x + 5\\); the rule multiplies, so \\(x\\) is found by dividing, \\(30 ÷ 5 = 6\\).",
        "misconceptionId": "G6-WRONGOP:d20-A"
      },
      {
        "text": "\\(x = 150\\)",
        "correct": false,
        "feedback": "Chose \\(x = 150\\). Put \\(30\\) into the rule as an input and multiplied, \\(5 × 30 = 150\\); the \\(30\\) is the output, so \\(x = 30 ÷ 5 = 6\\).",
        "misconceptionId": "G6-RULE:d20-B"
      },
      {
        "text": "\\(x = 6\\)",
        "correct": true,
        "feedback": "Correct. The rule says \\(5\\) times \\(x\\) is \\(30\\), so \\(x = 30 ÷ 5 = 6\\)."
      },
      {
        "text": "\\(x = 30\\)",
        "correct": false,
        "feedback": "Chose \\(x = 30\\). Gave the output as the answer; \\(30\\) is the litres \\(y\\), and the minutes \\(x\\) are \\(30 ÷ 5 = 6\\).",
        "misconceptionId": "G6-TIME:d20-D"
      }
    ],
    "backward": "Working back from an output of a rule has no Stage 6 source; extended here beyond 6Ps5's stating of a relationship in letters.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-WRONGOP:d20-A",
        "description": "Chose \\(x = 25\\)",
        "rootCause": "Wrong Operation Substituted — Took \\(5\\) away from \\(30\\), treating the rule as \\(y = x + 5\\); the rule multiplies, so \\(x\\) is found by dividing, \\(30 ÷ 5 = 6\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G6-RULE:d20-B",
        "description": "Chose \\(x = 150\\)",
        "rootCause": "Sequence Rule Misread — Put \\(30\\) into the rule as an input and multiplied, \\(5 × 30 = 150\\); the \\(30\\) is the output, so \\(x = 30 ÷ 5 = 6\\).",
        "remediation": "Check the gaps between terms: equal gaps mean add or subtract the same number; growing or shrinking gaps may mean multiply or divide."
      },
      {
        "misconceptionId": "G6-TIME:d20-D",
        "description": "Chose \\(x = 30\\)",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — Gave the output as the answer; \\(30\\) is the litres \\(y\\), and the minutes \\(x\\) are \\(30 ÷ 5 = 6\\).",
        "remediation": "An hour has 60 minutes, not 100; for time zones add or subtract the difference and say which clock the answer uses."
      }
    ]
  },
  {
    "itemId": "d21",
    "order": 21,
    "cluster": "C2",
    "clusterName": "The nth term",
    "question": "What is the nth term of \\(7\\), \\(11\\), \\(15\\), \\(19\\), …?",
    "options": [
      {
        "text": "\\(n + 4\\)",
        "correct": false,
        "feedback": "Chose \\(n + 4\\). Read the step add \\(4\\) as the nth term; \\(n + 4\\) would give \\(5\\), \\(6\\), \\(7\\), not \\(7\\), \\(11\\), \\(15\\), so the rule is \\(4n + 3\\).",
        "misconceptionId": "G6-POSITION:d21-A"
      },
      {
        "text": "\\(4n\\)",
        "correct": false,
        "feedback": "Chose \\(4n\\). Found the step \\(4\\) and stopped, leaving out the offset; \\(4n\\) gives \\(4\\), \\(8\\), \\(12\\), not \\(7\\), \\(11\\), \\(15\\), so \\(3\\) more is needed: \\(4n + 3\\).",
        "misconceptionId": "G6-SOLVEEND:d21-B"
      },
      {
        "text": "\\(4n + 7\\)",
        "correct": false,
        "feedback": "Chose \\(4n + 7\\). Used the first term \\(7\\) as the offset; at \\(n = 1\\) this gives \\(4 × 1 + 7 = 11\\), not \\(7\\), and the offset is \\(7 − 4 = 3\\).",
        "misconceptionId": "G6-NTHRULE:d21-C"
      },
      {
        "text": "\\(4n + 3\\)",
        "correct": true,
        "feedback": "Correct. The step is \\(4\\), so the rule starts \\(4n\\); at \\(n = 1\\), \\(4 × 1 = 4\\) and the first term is \\(7\\), so add \\(7 − 4 = 3\\): \\(4n + 3\\), which gives \\(4 × 2 + 3 = 11\\) and \\(4 × 3 + 3 = 15\\)."
      }
    ],
    "backward": "6Ps5 from earlier years covers a simple rule in letters such as \\(3n − 1\\), extended here beyond that to finding the nth term by method, and the form an ± b is extended here beyond 7As.\\(02\\)'s \\(n \\pm a\\) and an.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-POSITION:d21-A",
        "description": "Chose \\(n + 4\\)",
        "rootCause": "Position and Value Mixed Up (Nth Rule) — Read the step add \\(4\\) as the nth term; \\(n + 4\\) would give \\(5\\), \\(6\\), \\(7\\), not \\(7\\), \\(11\\), \\(15\\), so the rule is \\(4n + 3\\).",
        "remediation": "The position n says where a term is; the term is its value. To find which term has a value, solve the nth-term rule for n, and check by substituting."
      },
      {
        "misconceptionId": "G6-SOLVEEND:d21-B",
        "description": "Chose \\(4n\\)",
        "rootCause": "Equation Solving Stopped Early (Last Step Skipped) — Found the step \\(4\\) and stopped, leaving out the offset; \\(4n\\) gives \\(4\\), \\(8\\), \\(12\\), not \\(7\\), \\(11\\), \\(15\\), so \\(3\\) more is needed: \\(4n + 3\\).",
        "remediation": "Keep going until the letter stands alone: 4p = 36 still needs dividing by 4. Then substitute back to check."
      },
      {
        "misconceptionId": "G6-NTHRULE:d21-C",
        "description": "Chose \\(4n + 7\\)",
        "rootCause": "Nth Rule Built Wrongly (Starting Value Missed) — Used the first term \\(7\\) as the offset; at \\(n = 1\\) this gives \\(4 × 1 + 7 = 11\\), not \\(7\\), and the offset is \\(7 − 4 = 3\\).",
        "remediation": "The nth term of a linear sequence is (difference)n + c: find c from the first term, c = first term − difference. Check the rule on two terms."
      }
    ]
  },
  {
    "itemId": "d22",
    "order": 22,
    "cluster": "C5",
    "clusterName": "Coordinates, straight-line graphs and rates",
    "question": "Which pair lies on \\(y = x − 4\\)?",
    "options": [
      {
        "text": "(\\(−3\\), \\(1\\))",
        "correct": false,
        "feedback": "Chose (\\(−3\\), \\(1\\)). Swapped the numbers so that \\(x\\) is \\(−3\\) and \\(y\\) is \\(1\\); \\(x\\) goes first, and \\(x = 1\\) gives \\(y = 1 − 4 = −3\\), so the pair is (\\(1\\), \\(−3\\)).",
        "misconceptionId": "G6-SWAP:d22-A"
      },
      {
        "text": "(\\(1\\), \\(3\\))",
        "correct": false,
        "feedback": "Chose (\\(1\\), \\(3\\)). Subtracted the other way round, \\(4 − 1 = 3\\), which loses the minus sign; \\(x − 4\\) with \\(x = 1\\) is \\(1 − 4 = −3\\).",
        "misconceptionId": "G6-SIGN:d22-B"
      },
      {
        "text": "(\\(1\\), \\(−3\\))",
        "correct": true,
        "feedback": "Correct. For \\(x = 1\\) the rule gives \\(y = 1 − 4 = −3\\), so (\\(1\\), \\(−3\\)) lies on the line."
      },
      {
        "text": "(\\(1\\), \\(5\\))",
        "correct": false,
        "feedback": "Chose (\\(1\\), \\(5\\)). Added \\(4\\) instead of subtracting it: \\(1 + 4 = 5\\); the rule takes \\(4\\) away, so \\(y = 1 − 4 = −3\\).",
        "misconceptionId": "G6-OPSWAP:d22-D"
      }
    ],
    "backward": "From Chapter 2 negative numbers are used here, and ordered pairs have no Stage 6 source, extended here beyond 6Ps4's ordered lists to a point written as a pair.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-SWAP:d22-A",
        "description": "Chose (\\(−3\\), \\(1\\))",
        "rootCause": "Values Swapped (Order Confused) — Swapped the numbers so that \\(x\\) is \\(−3\\) and \\(y\\) is \\(1\\); \\(x\\) goes first, and \\(x = 1\\) gives \\(y = 1 − 4 = −3\\), so the pair is (\\(1\\), \\(−3\\)).",
        "remediation": "Label each value before using it, and check it goes in the right place in the formula or answer."
      },
      {
        "misconceptionId": "G6-SIGN:d22-B",
        "description": "Chose (\\(1\\), \\(3\\))",
        "rootCause": "Sign Error (Negative Numbers) — Subtracted the other way round, \\(4 − 1 = 3\\), which loses the minus sign; \\(x − 4\\) with \\(x = 1\\) is \\(1 − 4 = −3\\).",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G6-OPSWAP:d22-D",
        "description": "Chose (\\(1\\), \\(5\\))",
        "rootCause": "Wrong Operation Substituted — Added \\(4\\) instead of subtracting it: \\(1 + 4 = 5\\); the rule takes \\(4\\) away, so \\(y = 1 − 4 = −3\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "d23",
    "order": 23,
    "cluster": "C3",
    "clusterName": "Functions",
    "question": "input → × \\(2\\) → + \\(8\\) gives output \\(132\\). Find the input.",
    "options": [
      {
        "text": "\\(62\\)",
        "correct": true,
        "feedback": "Correct. Undo the last step first: \\(132 − 8 = 124\\), then undo × \\(2\\): \\(124 ÷ 2 = 62\\); check \\(62 × 2 + 8 = 132\\)."
      },
      {
        "text": "\\(124\\)",
        "correct": false,
        "feedback": "Chose \\(124\\). Took \\(8\\) off, \\(132 − 8 = 124\\), and stopped without halving; the × \\(2\\) must be undone too, so \\(124 ÷ 2 = 62\\).",
        "misconceptionId": "G6-REARRANGE:d23-B"
      },
      {
        "text": "\\(66\\)",
        "correct": false,
        "feedback": "Chose \\(66\\). Halved the output, \\(132 ÷ 2 = 66\\), and never took the \\(8\\) away; the + \\(8\\) must be undone first, \\(132 − 8 = 124\\).",
        "misconceptionId": "G6-REARRANGE:d23-C"
      },
      {
        "text": "\\(58\\)",
        "correct": false,
        "feedback": "Chose \\(58\\). Halved first and took \\(8\\) off second, \\(132 ÷ 2 = 66\\) and \\(66 − 8 = 58\\), which undoes the steps in the wrong order; the last step + \\(8\\) is undone first.",
        "misconceptionId": "G6-REARRANGE:d23-D"
      }
    ],
    "backward": "No Stage 6 source covers a function machine, so this is new in this chapter.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-REARRANGE:d23-B",
        "description": "Chose \\(124\\)",
        "rootCause": "Inverse Operations Applied in Wrong Order — Took \\(8\\) off, \\(132 − 8 = 124\\), and stopped without halving; the × \\(2\\) must be undone too, so \\(124 ÷ 2 = 62\\).",
        "remediation": "To change the subject, undo the operations in reverse order, doing the same to both sides each time."
      },
      {
        "misconceptionId": "G6-REARRANGE:d23-C",
        "description": "Chose \\(66\\)",
        "rootCause": "Inverse Operations Applied in Wrong Order — Halved the output, \\(132 ÷ 2 = 66\\), and never took the \\(8\\) away; the + \\(8\\) must be undone first, \\(132 − 8 = 124\\).",
        "remediation": "To change the subject, undo the operations in reverse order, doing the same to both sides each time."
      },
      {
        "misconceptionId": "G6-REARRANGE:d23-D",
        "description": "Chose \\(58\\)",
        "rootCause": "Inverse Operations Applied in Wrong Order — Halved first and took \\(8\\) off second, \\(132 ÷ 2 = 66\\) and \\(66 − 8 = 58\\), which undoes the steps in the wrong order; the last step + \\(8\\) is undone first.",
        "remediation": "To change the subject, undo the operations in reverse order, doing the same to both sides each time."
      }
    ]
  },
  {
    "itemId": "d24",
    "order": 24,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "Which position holds \\(42\\) in the sequence \\(4n + 2\\)?",
    "options": [
      {
        "text": "\\(n = 11\\)",
        "correct": false,
        "feedback": "Chose \\(n = 11\\). Added the \\(2\\) to \\(42\\) instead of taking it away, then divided by \\(4\\), so \\(44 ÷ 4 = 11\\); the \\(2\\) comes off first, \\(42 − 2 = 40\\), and \\(40 ÷ 4 = 10\\).",
        "misconceptionId": "G6-OPSWAP:d24-A"
      },
      {
        "text": "\\(n = 10\\)",
        "correct": true,
        "feedback": "Correct. \\(4n + 2 = 42\\) gives \\(4n = 42 − 2 = 40\\), so \\(n = 40 ÷ 4 = 10\\)."
      },
      {
        "text": "\\(n = 38\\)",
        "correct": false,
        "feedback": "Chose \\(n = 38\\). Subtracted the \\(4\\) in front of \\(n\\) from \\(42\\) instead of dividing by it, so \\(42 − 4 = 38\\); \\(4n + 2 = 42\\) gives \\(4n = 40\\) and \\(n = 10\\).",
        "misconceptionId": "G6-OPSWAP:d24-C"
      },
      {
        "text": "\\(n = 40\\)",
        "correct": false,
        "feedback": "Chose \\(n = 40\\). Subtracted \\(2\\) from \\(42\\) and stopped, leaving out the division by \\(4\\); \\(40 ÷ 4 = 10\\).",
        "misconceptionId": "G6-SOLVEEND:d24-D"
      }
    ],
    "backward": "6Ps5 from earlier years covers a letter standing for a number in a rule such as \\(3n − 1\\), extended here beyond 7As.\\(02\\)'s \\(n \\pm a\\) and an to working back from a term to its position in \\(4n + 2\\).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-OPSWAP:d24-A",
        "description": "Chose \\(n = 11\\)",
        "rootCause": "Wrong Operation Substituted — Added the \\(2\\) to \\(42\\) instead of taking it away, then divided by \\(4\\), so \\(44 ÷ 4 = 11\\); the \\(2\\) comes off first, \\(42 − 2 = 40\\), and \\(40 ÷ 4 = 10\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G6-OPSWAP:d24-C",
        "description": "Chose \\(n = 38\\)",
        "rootCause": "Wrong Operation Substituted — Subtracted the \\(4\\) in front of \\(n\\) from \\(42\\) instead of dividing by it, so \\(42 − 4 = 38\\); \\(4n + 2 = 42\\) gives \\(4n = 40\\) and \\(n = 10\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G6-SOLVEEND:d24-D",
        "description": "Chose \\(n = 40\\)",
        "rootCause": "Equation Solving Stopped Early (Last Step Skipped) — Subtracted \\(2\\) from \\(42\\) and stopped, leaving out the division by \\(4\\); \\(40 ÷ 4 = 10\\).",
        "remediation": "Keep going until the letter stands alone: 4p = 36 still needs dividing by 4. Then substitute back to check."
      }
    ]
  }
];

const recheckItems = [
  {
    "itemId": "r1",
    "order": 1,
    "cluster": "C1",
    "clusterName": "Sequences and term-to-term rules",
    "question": "Patterns use \\(7\\), \\(10\\), \\(13\\) sticks. How many in Pattern \\(7\\)?",
    "options": [
      {
        "text": "\\(28\\)",
        "correct": false,
        "feedback": "Chose \\(28\\). Added the step \\(3\\) five times to \\(13\\), \\(13 + 5 × 3 = 28\\), which is one step too many; Pattern \\(7\\) is \\(4\\) steps after Pattern \\(3\\).",
        "misconceptionId": "G6-WRONGOP:r1-A"
      },
      {
        "text": "\\(25\\)",
        "correct": true,
        "feedback": "Correct. The counts rise by \\(10 − 7 = 3\\), and Pattern \\(7\\) is \\(6\\) steps after Pattern \\(1\\), so it uses \\(7 + 6 × 3 = 25\\) sticks."
      },
      {
        "text": "\\(20\\)",
        "correct": false,
        "feedback": "Chose \\(20\\). Added the pattern number \\(7\\) to the last count, \\(13 + 7 = 20\\); the counts rise by the step \\(10 − 7 = 3\\), not by the pattern number.",
        "misconceptionId": "G6-MULTIPLES:r1-C"
      },
      {
        "text": "\\(23\\)",
        "correct": false,
        "feedback": "Chose \\(23\\). Added the last two counts, \\(10 + 13 = 23\\), and gave the total as the count; the count for Pattern \\(7\\) is \\(7 + 6 × 3 = 25\\).",
        "misconceptionId": "G6-OTHER:r1-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding a far count in a pattern.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-WRONGOP:r1-A",
        "description": "Chose \\(28\\)",
        "rootCause": "Wrong Operation Substituted — Added the step \\(3\\) five times to \\(13\\), \\(13 + 5 × 3 = 28\\), which is one step too many; Pattern \\(7\\) is \\(4\\) steps after Pattern \\(3\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G6-MULTIPLES:r1-C",
        "description": "Chose \\(20\\)",
        "rootCause": "Multiple Missed When Counting in a Table — Added the pattern number \\(7\\) to the last count, \\(13 + 7 = 20\\); the counts rise by the step \\(10 − 7 = 3\\), not by the pattern number.",
        "remediation": "Count in the table from the start (8, 16, 24 …) and check the number is actually said."
      },
      {
        "misconceptionId": "G6-OTHER:r1-D",
        "description": "Chose \\(23\\)",
        "rootCause": "Not Yet Grouped (Grade 6) — Added the last two counts, \\(10 + 13 = 23\\), and gave the total as the count; the count for Pattern \\(7\\) is \\(7 + 6 × 3 = 25\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "r2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Words and functions in two variables",
    "question": "Books cost ₹\\(7\\) each, so \\(y = 7x\\) for \\(x\\) books. Find \\(x\\) when \\(y = 56\\).",
    "options": [
      {
        "text": "\\(x = 49\\)",
        "correct": false,
        "feedback": "Chose \\(x = 49\\). Subtracted \\(7\\) from \\(56\\) as if each book added only \\(7\\) rupees to a base; a price per book multiplies, so the books come from \\(56 ÷ 7 = 8\\).",
        "misconceptionId": "G6-INCOMPLETE:r2-A"
      },
      {
        "text": "\\(x = 63\\)",
        "correct": false,
        "feedback": "Chose \\(x = 63\\). Added the \\(7\\) to the \\(56\\) to undo the rule; undoing a multiplication needs a division, so \\(x = 56 ÷ 7 = 8\\).",
        "misconceptionId": "G6-REARRANGE:r2-B"
      },
      {
        "text": "\\(x = 7\\)",
        "correct": false,
        "feedback": "Chose \\(x = 7\\). Gave the price of one book as the number of books; the \\(7\\) is the rate, and \\(56\\) rupees buys \\(56 ÷ 7 = 8\\) books.",
        "misconceptionId": "G6-OTHER:r2-C"
      },
      {
        "text": "\\(x = 8\\)",
        "correct": true,
        "feedback": "Correct. The cost is \\(7\\) times the number of books, so \\(x = 56 ÷ 7 = 8\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding an input from a stated output.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-INCOMPLETE:r2-A",
        "description": "Chose \\(x = 49\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Subtracted \\(7\\) from \\(56\\) as if each book added only \\(7\\) rupees to a base; a price per book multiplies, so the books come from \\(56 ÷ 7 = 8\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G6-REARRANGE:r2-B",
        "description": "Chose \\(x = 63\\)",
        "rootCause": "Inverse Operations Applied in Wrong Order — Added the \\(7\\) to the \\(56\\) to undo the rule; undoing a multiplication needs a division, so \\(x = 56 ÷ 7 = 8\\).",
        "remediation": "To change the subject, undo the operations in reverse order, doing the same to both sides each time."
      },
      {
        "misconceptionId": "G6-OTHER:r2-C",
        "description": "Chose \\(x = 7\\)",
        "rootCause": "Not Yet Grouped (Grade 6) — Gave the price of one book as the number of books; the \\(7\\) is the rate, and \\(56\\) rupees buys \\(56 ÷ 7 = 8\\) books.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "r3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "The nth term",
    "question": "The 1st, 2nd and 3rd terms are \\(2\\), \\(8\\), \\(14\\). Find the nth term.",
    "options": [
      {
        "text": "\\(6n\\)",
        "correct": false,
        "feedback": "Chose \\(6n\\). Found the step \\(6\\) and left out the offset; \\(6n\\) gives \\(6\\), \\(12\\), \\(18\\), not \\(2\\), \\(8\\), \\(14\\), so the rule needs \\(6n − 4\\).",
        "misconceptionId": "G6-INCOMPLETE:r3-A"
      },
      {
        "text": "\\(6n + 4\\)",
        "correct": false,
        "feedback": "Chose \\(6n + 4\\). Added the offset instead of subtracting it; \\(6n + 4\\) gives \\(6 × 1 + 4 = 10\\) at \\(n = 1\\), not \\(2\\), because the offset is \\(2 − 6 = −4\\).",
        "misconceptionId": "G6-OPSWAP:r3-B"
      },
      {
        "text": "\\(6n − 4\\)",
        "correct": true,
        "feedback": "Correct. The step is \\(8 − 2 = 6\\), so the rule starts \\(6n\\); at \\(n = 1\\), \\(6 × 1 = 6\\) and the first term is \\(2\\), so subtract \\(6 − 2 = 4\\): \\(6n − 4\\), which gives \\(6 × 2 − 4 = 8\\) and \\(6 × 3 − 4 = 14\\)."
      },
      {
        "text": "\\(6n − 6\\)",
        "correct": false,
        "feedback": "Chose \\(6n − 6\\). Used \\(n − 1\\) steps of \\(6\\) and left out the first term; at \\(n = 1\\) this gives \\(6 × 1 − 6 = 0\\), not \\(2\\), so the rule is \\(6n − 4\\).",
        "misconceptionId": "G6-INCOMPLETE:r3-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the nth term of a list.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-INCOMPLETE:r3-A",
        "description": "Chose \\(6n\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Found the step \\(6\\) and left out the offset; \\(6n\\) gives \\(6\\), \\(12\\), \\(18\\), not \\(2\\), \\(8\\), \\(14\\), so the rule needs \\(6n − 4\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G6-OPSWAP:r3-B",
        "description": "Chose \\(6n + 4\\)",
        "rootCause": "Wrong Operation Substituted — Added the offset instead of subtracting it; \\(6n + 4\\) gives \\(6 × 1 + 4 = 10\\) at \\(n = 1\\), not \\(2\\), because the offset is \\(2 − 6 = −4\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:r3-D",
        "description": "Chose \\(6n − 6\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Used \\(n − 1\\) steps of \\(6\\) and left out the first term; at \\(n = 1\\) this gives \\(6 × 1 − 6 = 0\\), not \\(2\\), so the rule is \\(6n − 4\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "r4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Coordinates, straight-line graphs and rates",
    "question": "Rule \\(y = x − 5\\). What pair has \\(x = 2\\)?",
    "options": [
      {
        "text": "(\\(2\\), \\(−3\\))",
        "correct": true,
        "feedback": "Correct. For \\(x = 2\\) the rule gives \\(y = 2 − 5 = −3\\), so the pair is (\\(2\\), \\(−3\\))."
      },
      {
        "text": "(\\(−3\\), \\(2\\))",
        "correct": false,
        "feedback": "Chose (\\(−3\\), \\(2\\)). Swapped the numbers, putting \\(y\\) first; \\(x\\) goes first, so with \\(x = 2\\) the pair is (\\(2\\), \\(−3\\)).",
        "misconceptionId": "G6-SWAP:r4-B"
      },
      {
        "text": "(\\(2\\), \\(−7\\))",
        "correct": false,
        "feedback": "Chose (\\(2\\), \\(−7\\)). Added \\(2\\) and \\(5\\) to get \\(7\\) and then put a minus sign in front; \\(2 − 5\\) is only \\(3\\) below zero, so \\(y = −3\\).",
        "misconceptionId": "G6-SIGN:r4-C"
      },
      {
        "text": "(\\(2\\), \\(−5\\))",
        "correct": false,
        "feedback": "Chose (\\(2\\), \\(−5\\)). Wrote the number taken away, with a minus sign, as the \\(y\\)-value; the rule starts from \\(x\\), so \\(y = 2 − 5 = −3\\).",
        "misconceptionId": "G6-SIGN:r4-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the pair a rule with a negative output gives.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-SWAP:r4-B",
        "description": "Chose (\\(−3\\), \\(2\\))",
        "rootCause": "Values Swapped (Order Confused) — Swapped the numbers, putting \\(y\\) first; \\(x\\) goes first, so with \\(x = 2\\) the pair is (\\(2\\), \\(−3\\)).",
        "remediation": "Label each value before using it, and check it goes in the right place in the formula or answer."
      },
      {
        "misconceptionId": "G6-SIGN:r4-C",
        "description": "Chose (\\(2\\), \\(−7\\))",
        "rootCause": "Sign Error (Negative Numbers) — Added \\(2\\) and \\(5\\) to get \\(7\\) and then put a minus sign in front; \\(2 − 5\\) is only \\(3\\) below zero, so \\(y = −3\\).",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G6-SIGN:r4-D",
        "description": "Chose (\\(2\\), \\(−5\\))",
        "rootCause": "Sign Error (Negative Numbers) — Wrote the number taken away, with a minus sign, as the \\(y\\)-value; the rule starts from \\(x\\), so \\(y = 2 − 5 = −3\\).",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      }
    ]
  },
  {
    "itemId": "r5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Functions",
    "question": "input → × \\(2\\) → + \\(4\\) maps ☐ to \\(140\\). Find the missing input.",
    "options": [
      {
        "text": "\\(66\\)",
        "correct": false,
        "feedback": "Chose \\(66\\). Divided by \\(2\\) before taking the \\(4\\) away, \\(140 ÷ 2 = 70\\) and \\(70 − 4 = 66\\); the last step is the first one to undo, so \\(140 − 4 = 136\\) comes first.",
        "misconceptionId": "G6-REARRANGE:r5-A"
      },
      {
        "text": "\\(68\\)",
        "correct": true,
        "feedback": "Correct. Undo the last step first: \\(140 − 4 = 136\\), then undo × \\(2\\): \\(136 ÷ 2 = 68\\); check \\(68 × 2 + 4 = 140\\)."
      },
      {
        "text": "\\(72\\)",
        "correct": false,
        "feedback": "Chose \\(72\\). Added \\(4\\) to the output, \\(140 + 4 = 144\\), and halved it to \\(72\\); the step is + \\(4\\), so undoing it means taking \\(4\\) away: \\(140 − 4 = 136\\).",
        "misconceptionId": "G6-REARRANGE:r5-C"
      },
      {
        "text": "\\(134\\)",
        "correct": false,
        "feedback": "Chose \\(134\\). Took away \\(2\\) and then \\(4\\), \\(140 − 2 = 138\\) and \\(138 − 4 = 134\\), as if undoing × \\(2\\) meant subtracting \\(2\\); undoing × \\(2\\) means halving.",
        "misconceptionId": "G6-REARRANGE:r5-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for undoing × \\(2\\) → + \\(8\\).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-REARRANGE:r5-A",
        "description": "Chose \\(66\\)",
        "rootCause": "Inverse Operations Applied in Wrong Order — Divided by \\(2\\) before taking the \\(4\\) away, \\(140 ÷ 2 = 70\\) and \\(70 − 4 = 66\\); the last step is the first one to undo, so \\(140 − 4 = 136\\) comes first.",
        "remediation": "To change the subject, undo the operations in reverse order, doing the same to both sides each time."
      },
      {
        "misconceptionId": "G6-REARRANGE:r5-C",
        "description": "Chose \\(72\\)",
        "rootCause": "Inverse Operations Applied in Wrong Order — Added \\(4\\) to the output, \\(140 + 4 = 144\\), and halved it to \\(72\\); the step is + \\(4\\), so undoing it means taking \\(4\\) away: \\(140 − 4 = 136\\).",
        "remediation": "To change the subject, undo the operations in reverse order, doing the same to both sides each time."
      },
      {
        "misconceptionId": "G6-REARRANGE:r5-D",
        "description": "Chose \\(134\\)",
        "rootCause": "Inverse Operations Applied in Wrong Order — Took away \\(2\\) and then \\(4\\), \\(140 − 2 = 138\\) and \\(138 − 4 = 134\\), as if undoing × \\(2\\) meant subtracting \\(2\\); undoing × \\(2\\) means halving.",
        "remediation": "To change the subject, undo the operations in reverse order, doing the same to both sides each time."
      }
    ]
  },
  {
    "itemId": "r6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "input → × \\(4\\) → + \\(8\\) gives output \\(56\\). Which input?",
    "options": [
      {
        "text": "\\(x = 12\\)",
        "correct": true,
        "feedback": "Correct. Undo + \\(8\\) first, \\(56 − 8 = 48\\), then undo × \\(4\\), \\(48 ÷ 4 = 12\\); check \\(12 × 4 + 8 = 56\\)."
      },
      {
        "text": "\\(x = 48\\)",
        "correct": false,
        "feedback": "Chose \\(x = 48\\). Took \\(8\\) off the output and stopped, leaving out the division by \\(4\\); \\(56 − 8 = 48\\) and \\(48 ÷ 4 = 12\\).",
        "misconceptionId": "G6-SOLVEEND:r6-B"
      },
      {
        "text": "\\(x = 6\\)",
        "correct": false,
        "feedback": "Chose \\(x = 6\\). Undid the steps in the wrong order, dividing \\(56\\) by \\(4\\) to get \\(14\\) and then subtracting \\(8\\); the + \\(8\\) is undone first, \\(56 − 8 = 48\\), and \\(48 ÷ 4 = 12\\).",
        "misconceptionId": "G6-REARRANGE:r6-C"
      },
      {
        "text": "\\(x = 7\\)",
        "correct": false,
        "feedback": "Chose \\(x = 7\\). Divided \\(56\\) by the \\(8\\) added at the end, so \\(56 ÷ 8 = 7\\), and ignored the × \\(4\\); undoing both steps gives \\((56 − 8) ÷ 4 = 12\\).",
        "misconceptionId": "G6-REARRANGE:r6-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for working back from an output to its input.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-SOLVEEND:r6-B",
        "description": "Chose \\(x = 48\\)",
        "rootCause": "Equation Solving Stopped Early (Last Step Skipped) — Took \\(8\\) off the output and stopped, leaving out the division by \\(4\\); \\(56 − 8 = 48\\) and \\(48 ÷ 4 = 12\\).",
        "remediation": "Keep going until the letter stands alone: 4p = 36 still needs dividing by 4. Then substitute back to check."
      },
      {
        "misconceptionId": "G6-REARRANGE:r6-C",
        "description": "Chose \\(x = 6\\)",
        "rootCause": "Inverse Operations Applied in Wrong Order — Undid the steps in the wrong order, dividing \\(56\\) by \\(4\\) to get \\(14\\) and then subtracting \\(8\\); the + \\(8\\) is undone first, \\(56 − 8 = 48\\), and \\(48 ÷ 4 = 12\\).",
        "remediation": "To change the subject, undo the operations in reverse order, doing the same to both sides each time."
      },
      {
        "misconceptionId": "G6-REARRANGE:r6-D",
        "description": "Chose \\(x = 7\\)",
        "rootCause": "Inverse Operations Applied in Wrong Order — Divided \\(56\\) by the \\(8\\) added at the end, so \\(56 ÷ 8 = 7\\), and ignored the × \\(4\\); undoing both steps gives \\((56 − 8) ÷ 4 = 12\\).",
        "remediation": "To change the subject, undo the operations in reverse order, doing the same to both sides each time."
      }
    ]
  },
  {
    "itemId": "r7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Sequences and term-to-term rules",
    "question": "Rule − \\(4\\) from a first term of \\(30\\). List the first four terms.",
    "options": [
      {
        "text": "\\(30\\), \\(34\\), \\(38\\), \\(42\\)",
        "correct": false,
        "feedback": "Chose \\(30\\), \\(34\\), \\(38\\), \\(42\\). Added \\(4\\) each time, \\(30 + 4 = 34\\), instead of subtracting it; the rule is − \\(4\\), so the second term is \\(30 − 4 = 26\\).",
        "misconceptionId": "G6-OPSWAP:r7-A"
      },
      {
        "text": "\\(26\\), \\(22\\), \\(18\\), \\(14\\)",
        "correct": false,
        "feedback": "Chose \\(26\\), \\(22\\), \\(18\\), \\(14\\). Took \\(4\\) away from \\(30\\) before writing anything and left the first term out; \\(30\\) itself is the first term, so the four terms end at \\(30 − 4 − 4 − 4 = 18\\).",
        "misconceptionId": "G6-OTHER:r7-B"
      },
      {
        "text": "\\(34\\), \\(30\\), \\(26\\), \\(22\\)",
        "correct": false,
        "feedback": "Chose \\(34\\), \\(30\\), \\(26\\), \\(22\\). Added \\(4\\) to \\(30\\) first, \\(30 + 4 = 34\\), and started the list a step early; the list starts at the first term \\(30\\).",
        "misconceptionId": "G6-STEPCOUNT:r7-C"
      },
      {
        "text": "\\(30\\), \\(26\\), \\(22\\), \\(18\\)",
        "correct": true,
        "feedback": "Correct. Start at \\(30\\), then \\(30 − 4 = 26\\), \\(26 − 4 = 22\\) and \\(22 − 4 = 18\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for making terms from a first term and a rule.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-OPSWAP:r7-A",
        "description": "Chose \\(30\\), \\(34\\), \\(38\\), \\(42\\)",
        "rootCause": "Wrong Operation Substituted — Added \\(4\\) each time, \\(30 + 4 = 34\\), instead of subtracting it; the rule is − \\(4\\), so the second term is \\(30 − 4 = 26\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G6-OTHER:r7-B",
        "description": "Chose \\(26\\), \\(22\\), \\(18\\), \\(14\\)",
        "rootCause": "Not Yet Grouped (Grade 6) — Took \\(4\\) away from \\(30\\) before writing anything and left the first term out; \\(30\\) itself is the first term, so the four terms end at \\(30 − 4 − 4 − 4 = 18\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G6-STEPCOUNT:r7-C",
        "description": "Chose \\(34\\), \\(30\\), \\(26\\), \\(22\\)",
        "rootCause": "Counting Pattern Step Misapplied — Added \\(4\\) to \\(30\\) first, \\(30 + 4 = 34\\), and started the list a step early; the list starts at the first term \\(30\\).",
        "remediation": "Find the size of one step, check the direction (up or down), and count the steps one at a time."
      }
    ]
  },
  {
    "itemId": "r8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Words and functions in two variables",
    "question": "A car goes \\(60\\) km each hour. Which rule gives distance \\(y\\) after \\(x\\) hours?",
    "options": [
      {
        "text": "\\(x = 60y\\)",
        "correct": false,
        "feedback": "Chose \\(x = 60y\\). Swapped the letters, making the hours \\(60\\) times the distance; each hour adds \\(60\\) km, so \\(2\\) hours give \\(60 × 2 = 120\\) km.",
        "misconceptionId": "G6-SWAP:r8-A"
      },
      {
        "text": "\\(y = x − 60\\)",
        "correct": false,
        "feedback": "Chose \\(y = x − 60\\). Took \\(60\\) away from the hours as if the car lost \\(60\\) km each hour; the distance is the speed times the hours, so \\(2\\) hours give \\(60 × 2 = 120\\) km, and taking \\(60\\) from \\(2\\) hours makes no sense.",
        "misconceptionId": "G6-WRONGOP:r8-B"
      },
      {
        "text": "\\(y = 60x\\)",
        "correct": true,
        "feedback": "Correct. Each hour adds \\(60\\) km, so the distance \\(y\\) is \\(60\\) times the hours \\(x\\), which is \\(y = 60x\\)."
      },
      {
        "text": "\\(y = x\\)",
        "correct": false,
        "feedback": "Chose \\(y = x\\). Left the \\(60\\) out and handed the hours back as the distance; \\(2\\) hours is \\(60 × 2 = 120\\) km, not \\(2\\) km.",
        "misconceptionId": "G6-TIME:r8-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for writing a rate as a rule.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-SWAP:r8-A",
        "description": "Chose \\(x = 60y\\)",
        "rootCause": "Values Swapped (Order Confused) — Swapped the letters, making the hours \\(60\\) times the distance; each hour adds \\(60\\) km, so \\(2\\) hours give \\(60 × 2 = 120\\) km.",
        "remediation": "Label each value before using it, and check it goes in the right place in the formula or answer."
      },
      {
        "misconceptionId": "G6-WRONGOP:r8-B",
        "description": "Chose \\(y = x − 60\\)",
        "rootCause": "Wrong Operation Substituted — Took \\(60\\) away from the hours as if the car lost \\(60\\) km each hour; the distance is the speed times the hours, so \\(2\\) hours give \\(60 × 2 = 120\\) km, and taking \\(60\\) from \\(2\\) hours makes no sense.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G6-TIME:r8-D",
        "description": "Chose \\(y = x\\)",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — Left the \\(60\\) out and handed the hours back as the distance; \\(2\\) hours is \\(60 × 2 = 120\\) km, not \\(2\\) km.",
        "remediation": "An hour has 60 minutes, not 100; for time zones add or subtract the difference and say which clock the answer uses."
      }
    ]
  },
  {
    "itemId": "r9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "The nth term",
    "question": "A term of \\(3n + 6\\) is \\(45\\). At which position is it?",
    "options": [
      {
        "text": "\\(n = 15\\)",
        "correct": false,
        "feedback": "Chose \\(n = 15\\). Divided \\(45\\) by \\(3\\) and left out the \\(6\\); \\(n = 15\\) would make the term \\(3 × 15 + 6 = 51\\), not \\(45\\), so subtract \\(6\\) first: \\((45 − 6) ÷ 3 = 13\\).",
        "misconceptionId": "G6-INCOMPLETE:r9-A"
      },
      {
        "text": "\\(n = 9\\)",
        "correct": false,
        "feedback": "Chose \\(n = 9\\). Divided \\(45\\) by \\(3\\) first and then subtracted \\(6\\), \\(15 − 6 = 9\\); the inverse steps go in the opposite order, subtract \\(6\\) first and then divide: \\((45 − 6) ÷ 3 = 13\\).",
        "misconceptionId": "G6-WRONGOP:r9-B"
      },
      {
        "text": "\\(n = 12\\)",
        "correct": false,
        "feedback": "Chose \\(n = 12\\). Subtracted the first term \\(9\\) instead of the constant \\(6\\), \\((45 − 9) ÷ 3 = 12\\); the \\(9\\) is the first term, but the constant added is \\(6\\), so \\((45 − 6) ÷ 3 = 13\\).",
        "misconceptionId": "G6-WRONGOP:r9-C"
      },
      {
        "text": "\\(n = 13\\)",
        "correct": true,
        "feedback": "Correct. \\(3n + 6 = 45\\), so \\(3n = 45 − 6 = 39\\) and \\(n = 39 ÷ 3 = 13\\); check \\(3 × 13 + 6 = 45\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the position of a term.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-INCOMPLETE:r9-A",
        "description": "Chose \\(n = 15\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Divided \\(45\\) by \\(3\\) and left out the \\(6\\); \\(n = 15\\) would make the term \\(3 × 15 + 6 = 51\\), not \\(45\\), so subtract \\(6\\) first: \\((45 − 6) ÷ 3 = 13\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G6-WRONGOP:r9-B",
        "description": "Chose \\(n = 9\\)",
        "rootCause": "Wrong Operation Substituted — Divided \\(45\\) by \\(3\\) first and then subtracted \\(6\\), \\(15 − 6 = 9\\); the inverse steps go in the opposite order, subtract \\(6\\) first and then divide: \\((45 − 6) ÷ 3 = 13\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G6-WRONGOP:r9-C",
        "description": "Chose \\(n = 12\\)",
        "rootCause": "Wrong Operation Substituted — Subtracted the first term \\(9\\) instead of the constant \\(6\\), \\((45 − 9) ÷ 3 = 12\\); the \\(9\\) is the first term, but the constant added is \\(6\\), so \\((45 − 6) ÷ 3 = 13\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "r10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Coordinates, straight-line graphs and rates",
    "question": "Which equation names the line through (\\(−4\\), \\(1\\)) and (\\(−4\\), \\(6\\))?",
    "options": [
      {
        "text": "\\(y = 6\\)",
        "correct": false,
        "feedback": "Chose \\(y = 6\\). Read the line as horizontal and used the higher point's \\(y\\)-value; the points share \\(x = −4\\), so the line is vertical and is \\(x = −4\\).",
        "misconceptionId": "G6-OTHER:r10-A"
      },
      {
        "text": "\\(x = 1\\)",
        "correct": false,
        "feedback": "Chose \\(x = 1\\). Took the first \\(y\\)-value as the number to name the line by; the points share \\(x = −4\\), so the line is \\(x = −4\\).",
        "misconceptionId": "G6-OTHER:r10-B"
      },
      {
        "text": "\\(x = −4\\)",
        "correct": true,
        "feedback": "Correct. Both points have \\(x = −4\\), so every point of the line has \\(x = −4\\) and the line is \\(x = −4\\)."
      },
      {
        "text": "\\(x = 7\\)",
        "correct": false,
        "feedback": "Chose \\(x = 7\\). Added the two \\(y\\)-values, \\(1 + 6 = 7\\), and named the line by the total; the points share \\(x = −4\\), so the line is \\(x = −4\\).",
        "misconceptionId": "G6-OTHER:r10-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for naming a line parallel to an axis from two points.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-OTHER:r10-A",
        "description": "Chose \\(y = 6\\)",
        "rootCause": "Not Yet Grouped (Grade 6) — Read the line as horizontal and used the higher point's \\(y\\)-value; the points share \\(x = −4\\), so the line is vertical and is \\(x = −4\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G6-OTHER:r10-B",
        "description": "Chose \\(x = 1\\)",
        "rootCause": "Not Yet Grouped (Grade 6) — Took the first \\(y\\)-value as the number to name the line by; the points share \\(x = −4\\), so the line is \\(x = −4\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G6-OTHER:r10-D",
        "description": "Chose \\(x = 7\\)",
        "rootCause": "Not Yet Grouped (Grade 6) — Added the two \\(y\\)-values, \\(1 + 6 = 7\\), and named the line by the total; the points share \\(x = −4\\), so the line is \\(x = −4\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "r11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Functions",
    "question": "A table has inputs \\(3\\), \\(8\\), \\(15\\) for input → × \\(5\\) → + \\(2\\). Outputs are \\(17\\), \\(42\\), ☐.",
    "options": [
      {
        "text": "\\(85\\)",
        "correct": false,
        "feedback": "Chose \\(85\\). Worked the machine back to front, adding \\(2\\) to \\(15\\) and then multiplying, \\((15 + 2) × 5 = 85\\); the written order is × \\(5\\) first, then + \\(2\\).",
        "misconceptionId": "G6-MACHINE:r11-A"
      },
      {
        "text": "\\(77\\)",
        "correct": true,
        "feedback": "Correct. The steps run in order: \\(15 × 5 = 75\\), then \\(75 + 2 = 77\\); the rows shown agree, \\(3 × 5 + 2 = 17\\) and \\(8 × 5 + 2 = 42\\)."
      },
      {
        "text": "\\(67\\)",
        "correct": false,
        "feedback": "Chose \\(67\\). Added the last gap again, \\(42 − 17 = 25\\) and \\(42 + 25 = 67\\), as if the input rose by \\(5\\) again; the input rose by \\(7\\), so use the machine: \\(15 × 5 = 75\\) and \\(75 + 2 = 77\\).",
        "misconceptionId": "G6-SEQSTEP:r11-C"
      },
      {
        "text": "\\(17\\)",
        "correct": false,
        "feedback": "Chose \\(17\\). Used only the second step, \\(15 + 2 = 17\\), and left out the × \\(5\\); the full machine gives \\(15 × 5 = 75\\) and \\(75 + 2 = 77\\).",
        "misconceptionId": "G6-MACHINE:r11-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for completing a table for × \\(4\\) → − \\(3\\).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-MACHINE:r11-A",
        "description": "Chose \\(85\\)",
        "rootCause": "Function Machine Undone in the Wrong Order (Inverse Operation) — Worked the machine back to front, adding \\(2\\) to \\(15\\) and then multiplying, \\((15 + 2) × 5 = 85\\); the written order is × \\(5\\) first, then + \\(2\\).",
        "remediation": "Undo a machine from its output: reverse the order of the steps and use each inverse (subtract instead of add, divide instead of multiply)."
      },
      {
        "misconceptionId": "G6-SEQSTEP:r11-C",
        "description": "Chose \\(67\\)",
        "rootCause": "Sequence Step Found From the Wrong Gap (Sequence Rule) — Added the last gap again, \\(42 − 17 = 25\\) and \\(42 + 25 = 67\\), as if the input rose by \\(5\\) again; the input rose by \\(7\\), so use the machine: \\(15 × 5 = 75\\) and \\(75 + 2 = 77\\).",
        "remediation": "The step is the gap between neighbouring terms. If the gaps are not equal, test dividing: a multiplying rule has the same ratio each time."
      },
      {
        "misconceptionId": "G6-MACHINE:r11-D",
        "description": "Chose \\(17\\)",
        "rootCause": "Function Machine Undone in the Wrong Order (Inverse Operation) — Used only the second step, \\(15 + 2 = 17\\), and left out the × \\(5\\); the full machine gives \\(15 × 5 = 75\\) and \\(75 + 2 = 77\\).",
        "remediation": "Undo a machine from its output: reverse the order of the steps and use each inverse (subtract instead of add, divide instead of multiply)."
      }
    ]
  },
  {
    "itemId": "r12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "Is every output of \\(y = 6x\\) even, for whole \\(x\\)?",
    "options": [
      {
        "text": "Yes, because \\(6\\) is even, so \\(6x\\) is even for every whole \\(x\\).",
        "correct": true,
        "feedback": "Correct. \\(6\\) is even and an even number times any whole number is even, so every output is even; for example \\(6 × 1 = 6\\) and \\(6 × 3 = 18\\)."
      },
      {
        "text": "No, because \\(x = 3\\) gives \\(18\\), which is not a multiple of \\(4\\).",
        "correct": false,
        "feedback": "Chose No, because \\(x = 3\\) gives \\(18\\), which is not a multiple of \\(4\\). Read even as a multiple of \\(4\\); \\(6 × 3 = 18\\) is a multiple of \\(2\\), so it is even.",
        "misconceptionId": "G6-PARITY:r12-B"
      },
      {
        "text": "No, because \\(6x\\) is a multiple of \\(3\\), and multiples of \\(3\\) can be odd.",
        "correct": false,
        "feedback": "Chose No, because \\(6x\\) is a multiple of \\(3\\), and multiples of \\(3\\) can be odd. Used the factor \\(3\\) and ignored that \\(6\\) is even; every multiple of \\(6\\) is even, for example \\(6 × 1 = 6\\) and \\(6 × 5 = 30\\).",
        "misconceptionId": "G6-INCOMPLETE:r12-C"
      },
      {
        "text": "Yes, because \\(x = 2\\) gives \\(12\\).",
        "correct": false,
        "feedback": "Chose Yes, because \\(x = 2\\) gives \\(12\\). Gave the right verdict but tested only \\(x = 2\\), where \\(6 × 2 = 12\\); one even output does not show that every output is even.",
        "misconceptionId": "G6-ALWAYSTRUE:r12-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for judging a claim about every term.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-PARITY:r12-B",
        "description": "Chose No, because \\(x = 3\\) gives \\(18\\), which is not a multiple of \\(4\\).",
        "rootCause": "Odd or Even Judged by the Wrong Digit — Read even as a multiple of \\(4\\); \\(6 × 3 = 18\\) is a multiple of \\(2\\), so it is even.",
        "remediation": "Only the ones digit decides: 0, 2, 4, 6 or 8 means even. Odd + odd and even + even are even; odd + even is odd."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:r12-C",
        "description": "Chose No, because \\(6x\\) is a multiple of \\(3\\), and multiples of \\(3\\) can be odd.",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Used the factor \\(3\\) and ignored that \\(6\\) is even; every multiple of \\(6\\) is even, for example \\(6 × 1 = 6\\) and \\(6 × 5 = 30\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G6-ALWAYSTRUE:r12-D",
        "description": "Chose Yes, because \\(x = 2\\) gives \\(12\\).",
        "rootCause": "Statement Judged True or False From Too Few Cases (Not Checked) — Gave the right verdict but tested only \\(x = 2\\), where \\(6 × 2 = 12\\); one even output does not show that every output is even.",
        "remediation": "Test several values, including 0, 1 and a negative. One match does not make a statement always true; one failure makes it not always true."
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
  subtitle: "Grade 6 · Level 2 · Advanced Core",
  description: "Sequences and term-to-term rules, the nth term, functions and function machines, words and rules in two variables, coordinates, straight-line graphs and rates, and synthesis — warm-up, diagnostic, and spaced recheck for advanced core.",
  clusterNames: CLUSTER_NAMES,
  gateReviewHTML: "<p><strong>Warm-up done.</strong> This level goes one step further than Level 1: the same six topics, with bigger numbers and more questions that need two steps. It is untimed. Write your working on paper before you choose. You do not need a calculator, and you may not use one.</p><p>You will meet all six topics, mixed together. Take your time.</p>",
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
