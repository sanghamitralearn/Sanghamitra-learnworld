// Sequences, Functions and Graphs — Grade 6, Level 1 (Core Fluency).
// Warm-up, diagnostic and spaced recheck items, converted from
// ch08-sequences-functions-graphs-level-1.json (v4 text bank) by seed/tools/convertG6Json.js.
// Run with: node seed/mathSeedG6Ch8SequencesFunctionsGraphsL1.js
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const MathChapter = require('../model/MathChapter');
const MathQuestion = require('../model/MathQuestion');

const GRADE = "grade-6";
const GRADE_LABEL = "Grade 6";
const CHAPTER_SLUG = "ch-8-sequences-functions-graphs";
const CHAPTER_NAME = "Sequences, Functions and Graphs";
const LEVEL = 1;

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
    "question": "Which two numbers are \\(4\\) apart?",
    "options": [
      {
        "text": "\\(6\\) and \\(9\\)",
        "correct": false,
        "feedback": "Chose \\(6\\) and \\(9\\). Subtracted \\(6\\) from \\(9\\) and got a gap of \\(3\\), which is one short of \\(4\\); \\(10 − 6 = 4\\) is the gap wanted.",
        "misconceptionId": "G6-RULE:w1-A"
      },
      {
        "text": "\\(6\\) and \\(24\\)",
        "correct": false,
        "feedback": "Chose \\(6\\) and \\(24\\). Multiplied \\(6\\) by \\(4\\) to get \\(24\\), \\(6 × 4 = 24\\); apart means a gap between the numbers, and \\(6 + 4 = 10\\).",
        "misconceptionId": "G6-RULE:w1-B"
      },
      {
        "text": "\\(6\\) and \\(10\\)",
        "correct": true,
        "feedback": "Correct. \\(10 − 6 = 4\\), so \\(6\\) and \\(10\\) are \\(4\\) apart."
      },
      {
        "text": "\\(6\\) and \\(11\\)",
        "correct": false,
        "feedback": "Chose \\(6\\) and \\(11\\). Subtracted \\(6\\) from \\(11\\) and got a gap of \\(5\\), which is one more than \\(4\\); \\(10 − 6 = 4\\) is the gap wanted.",
        "misconceptionId": "G6-RULE:w1-D"
      }
    ],
    "retryHint": "Subtract the smaller number from the larger one and check the gap.",
    "backward": "6Nn1 from earlier years covers counting on in steps of whole numbers.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-RULE:w1-A",
        "description": "Chose \\(6\\) and \\(9\\)",
        "rootCause": "Sequence Rule Misread — Subtracted \\(6\\) from \\(9\\) and got a gap of \\(3\\), which is one short of \\(4\\); \\(10 − 6 = 4\\) is the gap wanted.",
        "remediation": "Check the gaps between terms: equal gaps mean add or subtract the same number; growing or shrinking gaps may mean multiply or divide."
      },
      {
        "misconceptionId": "G6-RULE:w1-B",
        "description": "Chose \\(6\\) and \\(24\\)",
        "rootCause": "Sequence Rule Misread — Multiplied \\(6\\) by \\(4\\) to get \\(24\\), \\(6 × 4 = 24\\); apart means a gap between the numbers, and \\(6 + 4 = 10\\).",
        "remediation": "Check the gaps between terms: equal gaps mean add or subtract the same number; growing or shrinking gaps may mean multiply or divide."
      },
      {
        "misconceptionId": "G6-RULE:w1-D",
        "description": "Chose \\(6\\) and \\(11\\)",
        "rootCause": "Sequence Rule Misread — Subtracted \\(6\\) from \\(11\\) and got a gap of \\(5\\), which is one more than \\(4\\); \\(10 − 6 = 4\\) is the gap wanted.",
        "remediation": "Check the gaps between terms: equal gaps mean add or subtract the same number; growing or shrinking gaps may mean multiply or divide."
      }
    ]
  },
  {
    "itemId": "w2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Words and functions in two variables",
    "question": "Ravi is \\(7\\). Mira is \\(4\\) years older. How old is Mira?",
    "options": [
      {
        "text": "\\(3\\) years old",
        "correct": false,
        "feedback": "Chose \\(3\\) years old. Subtracted \\(4\\) from \\(7\\) as if Mira were the younger one; older means more, so the sum is \\(7 + 4 = 11\\).",
        "misconceptionId": "G6-OTHER:w2-A"
      },
      {
        "text": "\\(11\\) years old",
        "correct": true,
        "feedback": "Correct. Mira is \\(4\\) years more than Ravi, so her age is \\(7 + 4 = 11\\) years."
      },
      {
        "text": "\\(28\\) years old",
        "correct": false,
        "feedback": "Chose \\(28\\) years old. Multiplied \\(7\\) by \\(4\\) because both numbers appear in the story; a gap in age is added, so \\(7 + 4 = 11\\).",
        "misconceptionId": "G6-RULE:w2-C"
      },
      {
        "text": "\\(4\\) years old",
        "correct": false,
        "feedback": "Chose \\(4\\) years old. Gave the size of the gap as Mira's age and left Ravi's \\(7\\) out; her age is Ravi's age plus the gap, \\(7 + 4 = 11\\).",
        "misconceptionId": "G6-RULE:w2-D"
      }
    ],
    "retryHint": "Decide whether older means taking years away or putting years on.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-OTHER:w2-A",
        "description": "Chose \\(3\\) years old",
        "rootCause": "Not Yet Grouped (Grade 6) — Subtracted \\(4\\) from \\(7\\) as if Mira were the younger one; older means more, so the sum is \\(7 + 4 = 11\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G6-RULE:w2-C",
        "description": "Chose \\(28\\) years old",
        "rootCause": "Sequence Rule Misread — Multiplied \\(7\\) by \\(4\\) because both numbers appear in the story; a gap in age is added, so \\(7 + 4 = 11\\).",
        "remediation": "Check the gaps between terms: equal gaps mean add or subtract the same number; growing or shrinking gaps may mean multiply or divide."
      },
      {
        "misconceptionId": "G6-RULE:w2-D",
        "description": "Chose \\(4\\) years old",
        "rootCause": "Sequence Rule Misread — Gave the size of the gap as Mira's age and left Ravi's \\(7\\) out; her age is Ravi's age plus the gap, \\(7 + 4 = 11\\).",
        "remediation": "Check the gaps between terms: equal gaps mean add or subtract the same number; growing or shrinking gaps may mean multiply or divide."
      }
    ]
  },
  {
    "itemId": "w3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "The nth term",
    "question": "Work out \\(7n\\) when \\(n = 7\\).",
    "options": [
      {
        "text": "\\(49\\)",
        "correct": true,
        "feedback": "Correct. The letter \\(n\\) is replaced by \\(7\\), so \\(7n = 7 × 7 = 49\\)."
      },
      {
        "text": "\\(14\\)",
        "correct": false,
        "feedback": "Chose \\(14\\). Added \\(7 + 7\\) as though \\(7n\\) meant \\(7\\) plus \\(n\\); \\(7n\\) means \\(7\\) times \\(n\\), so \\(7 × 7 = 49\\).",
        "misconceptionId": "G6-WRONGOP:w3-B"
      },
      {
        "text": "\\(77\\)",
        "correct": false,
        "feedback": "Chose \\(77\\). Wrote the \\(7\\) and the \\(7\\) side by side as one number; \\(7n\\) means \\(7\\) times \\(n\\), so \\(7 × 7 = 49\\).",
        "misconceptionId": "G6-WRONGOP:w3-C"
      },
      {
        "text": "\\(56\\)",
        "correct": false,
        "feedback": "Chose \\(56\\). Counted the gaps instead of the terms: added \\(7\\) steps of \\(7\\) to the first term \\(7\\), so \\(7 + 7 × 7 = 56\\); the term itself is \\(7 × 7 = 49\\).",
        "misconceptionId": "G6-COUNT:w3-D"
      }
    ],
    "retryHint": "Replace the letter by its number, then work out the product.",
    "backward": "From Chapter 7 covers substituting a number into an expression.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-WRONGOP:w3-B",
        "description": "Chose \\(14\\)",
        "rootCause": "Wrong Operation Substituted — Added \\(7 + 7\\) as though \\(7n\\) meant \\(7\\) plus \\(n\\); \\(7n\\) means \\(7\\) times \\(n\\), so \\(7 × 7 = 49\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G6-WRONGOP:w3-C",
        "description": "Chose \\(77\\)",
        "rootCause": "Wrong Operation Substituted — Wrote the \\(7\\) and the \\(7\\) side by side as one number; \\(7n\\) means \\(7\\) times \\(n\\), so \\(7 × 7 = 49\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G6-COUNT:w3-D",
        "description": "Chose \\(56\\)",
        "rootCause": "Counting Off-By-One — Counted the gaps instead of the terms: added \\(7\\) steps of \\(7\\) to the first term \\(7\\), so \\(7 + 7 × 7 = 56\\); the term itself is \\(7 × 7 = 49\\).",
        "remediation": "Count with a small case first and decide whether the end points are included."
      }
    ]
  },
  {
    "itemId": "w4",
    "order": 4,
    "cluster": "C4",
    "clusterName": "Words and functions in two variables",
    "question": "What is \\(x + 2\\) when \\(x = 4\\)?",
    "options": [
      {
        "text": "\\(8\\)",
        "correct": false,
        "feedback": "Chose \\(8\\). Multiplied \\(4\\) by \\(2\\), \\(4 × 2 = 8\\), because the two numbers sit together; the sign is +, so the answer is \\(4 + 2 = 6\\).",
        "misconceptionId": "G6-SIGN:w4-A"
      },
      {
        "text": "\\(42\\)",
        "correct": false,
        "feedback": "Chose \\(42\\). Wrote the \\(4\\) and the \\(2\\) side by side as one numeral instead of adding them; the sign is +, so \\(4 + 2 = 6\\).",
        "misconceptionId": "G6-OPSWAP:w4-B"
      },
      {
        "text": "\\(2\\)",
        "correct": false,
        "feedback": "Chose \\(2\\). Gave back the number that is added and left \\(x\\) out; \\(x\\) is \\(4\\), so the answer is \\(4 + 2 = 6\\).",
        "misconceptionId": "G6-OTHER:w4-C"
      },
      {
        "text": "\\(6\\)",
        "correct": true,
        "feedback": "Correct. The \\(4\\) replaces \\(x\\), and \\(4 + 2 = 6\\)."
      }
    ],
    "retryHint": "Put the number in place of \\(x\\), then follow the + sign.",
    "backward": "6Ps5 from earlier years covers a letter standing for a number, extended here beyond that to putting a value in place of \\(x\\).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-SIGN:w4-A",
        "description": "Chose \\(8\\)",
        "rootCause": "Sign Error (Negative Numbers) — Multiplied \\(4\\) by \\(2\\), \\(4 × 2 = 8\\), because the two numbers sit together; the sign is +, so the answer is \\(4 + 2 = 6\\).",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G6-OPSWAP:w4-B",
        "description": "Chose \\(42\\)",
        "rootCause": "Wrong Operation Substituted — Wrote the \\(4\\) and the \\(2\\) side by side as one numeral instead of adding them; the sign is +, so \\(4 + 2 = 6\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G6-OTHER:w4-C",
        "description": "Chose \\(2\\)",
        "rootCause": "Not Yet Grouped (Grade 6) — Gave back the number that is added and left \\(x\\) out; \\(x\\) is \\(4\\), so the answer is \\(4 + 2 = 6\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "w5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Functions",
    "question": "Work out \\(29 + 12\\).",
    "options": [
      {
        "text": "\\(17\\)",
        "correct": false,
        "feedback": "Chose \\(17\\). Subtracted \\(12\\) from \\(29\\) instead of adding, \\(29 − 12 = 17\\), but the sum needs \\(29 + 12 = 41\\).",
        "misconceptionId": "G6-OPSWAP:w5-A"
      },
      {
        "text": "\\(41\\)",
        "correct": true,
        "feedback": "Correct. The ones make \\(9 + 2 = 11\\), the tens make \\(20 + 10 = 30\\), and \\(30 + 11 = 41\\)."
      },
      {
        "text": "\\(31\\)",
        "correct": false,
        "feedback": "Chose \\(31\\). Added the ones as \\(9 + 2 = 11\\), wrote \\(1\\) and forgot to carry the ten, so the tens made \\(2 + 1 = 3\\); with the carry they make \\(2 + 1 + 1 = 4\\).",
        "misconceptionId": "G6-CARRY:w5-C"
      },
      {
        "text": "\\(11\\)",
        "correct": false,
        "feedback": "Chose \\(11\\). Added only the ones, \\(9 + 2 = 11\\), and left the tens out; the tens count too, \\(20 + 10 = 30\\), and \\(30 + 11 = 41\\).",
        "misconceptionId": "G6-INCOMPLETE:w5-D"
      }
    ],
    "retryHint": "Add the ones first, then the tens, and carry when the ones pass ten.",
    "backward": "No Stage 6 source covers a function machine; this warm-up only prepares the adding that the machine items use.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-OPSWAP:w5-A",
        "description": "Chose \\(17\\)",
        "rootCause": "Wrong Operation Substituted — Subtracted \\(12\\) from \\(29\\) instead of adding, \\(29 − 12 = 17\\), but the sum needs \\(29 + 12 = 41\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G6-CARRY:w5-C",
        "description": "Chose \\(31\\)",
        "rootCause": "Carry Missed or Doubled When Adding — Added the ones as \\(9 + 2 = 11\\), wrote \\(1\\) and forgot to carry the ten, so the tens made \\(2 + 1 = 3\\); with the carry they make \\(2 + 1 + 1 = 4\\).",
        "remediation": "When a column makes 10 or more, write the ones and carry one ten into the next column, exactly once."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:w5-D",
        "description": "Chose \\(11\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Added only the ones, \\(9 + 2 = 11\\), and left the tens out; the tens count too, \\(20 + 10 = 30\\), and \\(30 + 11 = 41\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "w6",
    "order": 6,
    "cluster": "C5",
    "clusterName": "Coordinates, straight-line graphs and rates",
    "question": "What is \\(y\\) in \\(y = 5x\\) when \\(x = 4\\)?",
    "options": [
      {
        "text": "\\(y = 9\\)",
        "correct": false,
        "feedback": "Chose \\(y = 9\\). Added \\(5\\) and \\(4\\) because \\(5x\\) looks like two parts joined by a sum; \\(5x\\) is \\(5\\) times \\(x\\), so \\(y = 5 × 4 = 20\\).",
        "misconceptionId": "G6-WRONGOP:w6-A"
      },
      {
        "text": "\\(y = 54\\)",
        "correct": false,
        "feedback": "Chose \\(y = 54\\). Wrote the \\(5\\) and the \\(4\\) side by side as \\(54\\); the \\(4\\) replaces \\(x\\) and the two are multiplied, so \\(y = 5 × 4 = 20\\).",
        "misconceptionId": "G6-OTHER:w6-B"
      },
      {
        "text": "\\(y = 20\\)",
        "correct": true,
        "feedback": "Correct. \\(5x\\) means \\(5\\) times \\(x\\), so with \\(x = 4\\) the output is \\(y = 5 × 4 = 20\\)."
      },
      {
        "text": "\\(y = 25\\)",
        "correct": false,
        "feedback": "Chose \\(y = 25\\). Multiplied \\(5\\) by \\(5\\), putting the multiplier where the input \\(4\\) belongs; the \\(4\\) replaces \\(x\\), so \\(y = 5 × 4 = 20\\).",
        "misconceptionId": "G6-TABLES:w6-D"
      }
    ],
    "retryHint": "Put the given number in place of \\(x\\), then do the multiplication shown.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-WRONGOP:w6-A",
        "description": "Chose \\(y = 9\\)",
        "rootCause": "Wrong Operation Substituted — Added \\(5\\) and \\(4\\) because \\(5x\\) looks like two parts joined by a sum; \\(5x\\) is \\(5\\) times \\(x\\), so \\(y = 5 × 4 = 20\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G6-OTHER:w6-B",
        "description": "Chose \\(y = 54\\)",
        "rootCause": "Not Yet Grouped (Grade 6) — Wrote the \\(5\\) and the \\(4\\) side by side as \\(54\\); the \\(4\\) replaces \\(x\\) and the two are multiplied, so \\(y = 5 × 4 = 20\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G6-TABLES:w6-D",
        "description": "Chose \\(y = 25\\)",
        "rootCause": "Times-Table Fact Recalled Wrongly (Calculation Slip) — Multiplied \\(5\\) by \\(5\\), putting the multiplier where the input \\(4\\) belongs; the \\(4\\) replaces \\(x\\), so \\(y = 5 × 4 = 20\\).",
        "remediation": "Say the table fact slowly or count up in the table, then check it with the inverse."
      }
    ]
  },
  {
    "itemId": "w7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Sequences and term-to-term rules",
    "question": "How many numbers are in \\(3\\), \\(6\\), \\(9\\), \\(12\\)?",
    "options": [
      {
        "text": "\\(3\\) numbers",
        "correct": false,
        "feedback": "Chose \\(3\\) numbers. Counted the spaces between the numbers and not the numbers; the list has \\(3\\) spaces but \\(4\\) numbers.",
        "misconceptionId": "G6-COUNT:w7-A"
      },
      {
        "text": "\\(2\\) numbers",
        "correct": false,
        "feedback": "Chose \\(2\\) numbers. Counted only the first and last numbers, \\(3\\) and \\(12\\); every number in the list counts, so there are \\(4\\).",
        "misconceptionId": "G6-COUNT:w7-B"
      },
      {
        "text": "\\(30\\) numbers",
        "correct": false,
        "feedback": "Chose \\(30\\) numbers. Added the numbers, \\(3 + 6 + 9 + 12 = 30\\), instead of counting them; counting them gives \\(4\\).",
        "misconceptionId": "G6-COUNT:w7-C"
      },
      {
        "text": "\\(4\\) numbers",
        "correct": true,
        "feedback": "Correct. Counting them one at a time gives \\(3\\), \\(6\\), \\(9\\) and \\(12\\), which is \\(4\\) numbers."
      }
    ],
    "retryHint": "Point to each number once as you count, and count none twice.",
    "backward": "6Ps4 from earlier years covers listing terms in order, extended here beyond listing to counting the terms of a finite list.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-COUNT:w7-A",
        "description": "Chose \\(3\\) numbers",
        "rootCause": "Counting Off-By-One — Counted the spaces between the numbers and not the numbers; the list has \\(3\\) spaces but \\(4\\) numbers.",
        "remediation": "Count with a small case first and decide whether the end points are included."
      },
      {
        "misconceptionId": "G6-COUNT:w7-B",
        "description": "Chose \\(2\\) numbers",
        "rootCause": "Counting Off-By-One — Counted only the first and last numbers, \\(3\\) and \\(12\\); every number in the list counts, so there are \\(4\\).",
        "remediation": "Count with a small case first and decide whether the end points are included."
      },
      {
        "misconceptionId": "G6-COUNT:w7-C",
        "description": "Chose \\(30\\) numbers",
        "rootCause": "Counting Off-By-One — Added the numbers, \\(3 + 6 + 9 + 12 = 30\\), instead of counting them; counting them gives \\(4\\).",
        "remediation": "Count with a small case first and decide whether the end points are included."
      }
    ]
  },
  {
    "itemId": "w8",
    "order": 8,
    "cluster": "C5",
    "clusterName": "Coordinates, straight-line graphs and rates",
    "question": "Pens cost ₹\\(6\\) each. What do \\(5\\) pens cost?",
    "options": [
      {
        "text": "₹\\(30\\)",
        "correct": true,
        "feedback": "Correct. Each of the \\(5\\) pens costs ₹\\(6\\), so the cost is \\(5 × 6 =\\) ₹\\(30\\)."
      },
      {
        "text": "₹\\(11\\)",
        "correct": false,
        "feedback": "Chose ₹\\(11\\). Added \\(6\\) and \\(5\\) instead of finding \\(5\\) lots of \\(6\\); the price is repeated for each pen, so \\(5 × 6 = 30\\).",
        "misconceptionId": "G6-WRONGOP:w8-B"
      },
      {
        "text": "₹\\(65\\)",
        "correct": false,
        "feedback": "Chose ₹\\(65\\). Wrote the \\(5\\) next to the \\(6\\) as if they made one two-digit number; \\(5\\) lots of \\(6\\) is \\(5 × 6 = 30\\).",
        "misconceptionId": "G6-OTHER:w8-C"
      },
      {
        "text": "₹\\(6\\)",
        "correct": false,
        "feedback": "Chose ₹\\(6\\). Gave the price of a single pen as the cost of five pens; five pens cost \\(5 × 6 = 30\\) rupees.",
        "misconceptionId": "G6-OTHER:w8-D"
      }
    ],
    "retryHint": "Think about how the cost changes each time one more pen is bought.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-WRONGOP:w8-B",
        "description": "Chose ₹\\(11\\)",
        "rootCause": "Wrong Operation Substituted — Added \\(6\\) and \\(5\\) instead of finding \\(5\\) lots of \\(6\\); the price is repeated for each pen, so \\(5 × 6 = 30\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G6-OTHER:w8-C",
        "description": "Chose ₹\\(65\\)",
        "rootCause": "Not Yet Grouped (Grade 6) — Wrote the \\(5\\) next to the \\(6\\) as if they made one two-digit number; \\(5\\) lots of \\(6\\) is \\(5 × 6 = 30\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G6-OTHER:w8-D",
        "description": "Chose ₹\\(6\\)",
        "rootCause": "Not Yet Grouped (Grade 6) — Gave the price of a single pen as the cost of five pens; five pens cost \\(5 × 6 = 30\\) rupees.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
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
    "question": "Find the next term of \\(5\\), \\(9\\), \\(13\\), \\(17\\), …",
    "options": [
      {
        "text": "\\(25\\)",
        "correct": false,
        "feedback": "Chose \\(25\\). Added the step twice to \\(17\\), \\(17 + 4 + 4 = 25\\), which is one step too many; the next term is one step on, \\(17 + 4 = 21\\).",
        "misconceptionId": "G6-STEPCOUNT:d1-A"
      },
      {
        "text": "\\(21\\)",
        "correct": true,
        "feedback": "Correct. The step is \\(9 − 5 = 4\\), so the next term is \\(17 + 4 = 21\\)."
      },
      {
        "text": "\\(22\\)",
        "correct": false,
        "feedback": "Chose \\(22\\). Added the first term \\(5\\) to \\(17\\), \\(17 + 5 = 22\\), taking \\(5\\) for the step; the step is \\(9 − 5 = 4\\).",
        "misconceptionId": "G6-STEPCOUNT:d1-C"
      },
      {
        "text": "\\(17\\)",
        "correct": false,
        "feedback": "Chose \\(17\\). Wrote the last term again and took no step; one step on from \\(17\\) is \\(17 + 4 = 21\\).",
        "misconceptionId": "G6-STEPCOUNT:d1-D"
      }
    ],
    "backward": "6Nn15 from earlier years covers continuing a number sequence.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-STEPCOUNT:d1-A",
        "description": "Chose \\(25\\)",
        "rootCause": "Counting Pattern Step Misapplied — Added the step twice to \\(17\\), \\(17 + 4 + 4 = 25\\), which is one step too many; the next term is one step on, \\(17 + 4 = 21\\).",
        "remediation": "Find the size of one step, check the direction (up or down), and count the steps one at a time."
      },
      {
        "misconceptionId": "G6-STEPCOUNT:d1-C",
        "description": "Chose \\(22\\)",
        "rootCause": "Counting Pattern Step Misapplied — Added the first term \\(5\\) to \\(17\\), \\(17 + 5 = 22\\), taking \\(5\\) for the step; the step is \\(9 − 5 = 4\\).",
        "remediation": "Find the size of one step, check the direction (up or down), and count the steps one at a time."
      },
      {
        "misconceptionId": "G6-STEPCOUNT:d1-D",
        "description": "Chose \\(17\\)",
        "rootCause": "Counting Pattern Step Misapplied — Wrote the last term again and took no step; one step on from \\(17\\) is \\(17 + 4 = 21\\).",
        "remediation": "Find the size of one step, check the direction (up or down), and count the steps one at a time."
      }
    ]
  },
  {
    "itemId": "d2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Words and functions in two variables",
    "question": "Dev is \\(x\\). Asha is \\(y\\), \\(6\\) years older. Which rule?",
    "options": [
      {
        "text": "\\(y = 6x\\)",
        "correct": false,
        "feedback": "Chose \\(y = 6x\\). Multiplied \\(x\\) by the \\(6\\) because \\(6\\) is the number in the story; an age gap is added, so Dev at \\(10\\) gives Asha at \\(10 + 6 = 16\\), not \\(60\\).",
        "misconceptionId": "G6-RULE:d2-A"
      },
      {
        "text": "\\(y = 6\\)",
        "correct": false,
        "feedback": "Chose \\(y = 6\\). Wrote only the gap and dropped \\(x\\); Asha's age changes with Dev's, so \\(y = 6\\) cannot hold when Dev is \\(10\\) and she is \\(16\\).",
        "misconceptionId": "G6-INCOMPLETE:d2-B"
      },
      {
        "text": "\\(x = y + 6\\)",
        "correct": false,
        "feedback": "Chose \\(x = y + 6\\). Swapped the letters, so Dev became the one with \\(6\\) added; Asha is the older, so with Dev at \\(10\\) she is \\(y = 10 + 6 = 16\\), and \\(x = y + 6\\) would put Dev at \\(22\\).",
        "misconceptionId": "G6-SWAP:d2-C"
      },
      {
        "text": "\\(y = x + 6\\)",
        "correct": true,
        "feedback": "Correct. Asha is \\(6\\) years more than Dev, so her age \\(y\\) is Dev's age \\(x\\) plus \\(6\\), which is \\(y = x + 6\\)."
      }
    ],
    "backward": "6Ps5 from earlier years covers stating a relationship in letters, extended here beyond one letter to a rule linking two quantities.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-RULE:d2-A",
        "description": "Chose \\(y = 6x\\)",
        "rootCause": "Sequence Rule Misread — Multiplied \\(x\\) by the \\(6\\) because \\(6\\) is the number in the story; an age gap is added, so Dev at \\(10\\) gives Asha at \\(10 + 6 = 16\\), not \\(60\\).",
        "remediation": "Check the gaps between terms: equal gaps mean add or subtract the same number; growing or shrinking gaps may mean multiply or divide."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:d2-B",
        "description": "Chose \\(y = 6\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Wrote only the gap and dropped \\(x\\); Asha's age changes with Dev's, so \\(y = 6\\) cannot hold when Dev is \\(10\\) and she is \\(16\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G6-SWAP:d2-C",
        "description": "Chose \\(x = y + 6\\)",
        "rootCause": "Values Swapped (Order Confused) — Swapped the letters, so Dev became the one with \\(6\\) added; Asha is the older, so with Dev at \\(10\\) she is \\(y = 10 + 6 = 16\\), and \\(x = y + 6\\) would put Dev at \\(22\\).",
        "remediation": "Label each value before using it, and check it goes in the right place in the formula or answer."
      }
    ]
  },
  {
    "itemId": "d3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "The nth term",
    "question": "The nth term is \\(8n\\). What is the 5th term?",
    "options": [
      {
        "text": "\\(48\\)",
        "correct": false,
        "feedback": "Chose \\(48\\). Counted the gaps instead of the terms: added \\(5\\) steps of \\(8\\) to the first term \\(8\\), so \\(8 + 5 × 8 = 48\\); the 5th term is \\(8 × 5 = 40\\).",
        "misconceptionId": "G6-COUNT:d3-A"
      },
      {
        "text": "\\(13\\)",
        "correct": false,
        "feedback": "Chose \\(13\\). Added \\(8 + 5\\) as though \\(8n\\) meant \\(n + 8\\); \\(8n\\) means \\(8\\) times \\(n\\), so the 5th term is \\(8 × 5 = 40\\).",
        "misconceptionId": "G6-WRONGOP:d3-B"
      },
      {
        "text": "\\(40\\)",
        "correct": true,
        "feedback": "Correct. The 5th term has \\(n = 5\\), so \\(8n = 8 × 5 = 40\\)."
      },
      {
        "text": "\\(5\\)",
        "correct": false,
        "feedback": "Chose \\(5\\). Gave the position as the term; the \\(5\\) in 5th is the position, and the term is \\(8 × 5 = 40\\).",
        "misconceptionId": "G6-POSITION:d3-D"
      }
    ],
    "backward": "From Chapter 7 covers substituting a number into a rule; the nth term and the position number have no Stage 6 source, extended here.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-COUNT:d3-A",
        "description": "Chose \\(48\\)",
        "rootCause": "Counting Off-By-One — Counted the gaps instead of the terms: added \\(5\\) steps of \\(8\\) to the first term \\(8\\), so \\(8 + 5 × 8 = 48\\); the 5th term is \\(8 × 5 = 40\\).",
        "remediation": "Count with a small case first and decide whether the end points are included."
      },
      {
        "misconceptionId": "G6-WRONGOP:d3-B",
        "description": "Chose \\(13\\)",
        "rootCause": "Wrong Operation Substituted — Added \\(8 + 5\\) as though \\(8n\\) meant \\(n + 8\\); \\(8n\\) means \\(8\\) times \\(n\\), so the 5th term is \\(8 × 5 = 40\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G6-POSITION:d3-D",
        "description": "Chose \\(5\\)",
        "rootCause": "Position and Value Mixed Up (Nth Rule) — Gave the position as the term; the \\(5\\) in 5th is the position, and the term is \\(8 × 5 = 40\\).",
        "remediation": "The position n says where a term is; the term is its value. To find which term has a value, solve the nth-term rule for n, and check by substituting."
      }
    ]
  },
  {
    "itemId": "d4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Coordinates, straight-line graphs and rates",
    "question": "A pair is (\\(x\\), \\(y\\)). Find \\(x\\) in (\\(3\\), \\(5\\)).",
    "options": [
      {
        "text": "\\(3\\)",
        "correct": true,
        "feedback": "Correct. In a pair the first number is \\(x\\) and the second is \\(y\\), so \\(x\\) is \\(3\\) in (\\(3\\), \\(5\\))."
      },
      {
        "text": "\\(5\\)",
        "correct": false,
        "feedback": "Chose \\(5\\). Read the second number of the pair as \\(x\\); in (\\(x\\), \\(y\\)) the \\(x\\)-value comes first, so \\(x\\) is \\(3\\).",
        "misconceptionId": "G6-PAIRS:d4-B"
      },
      {
        "text": "\\(8\\)",
        "correct": false,
        "feedback": "Chose \\(8\\). Added the two numbers of the pair, \\(3 + 5 = 8\\), as if a total were wanted; the question asks for \\(x\\) alone, which is \\(3\\).",
        "misconceptionId": "G6-WRONGQ:d4-C"
      },
      {
        "text": "\\(15\\)",
        "correct": false,
        "feedback": "Chose \\(15\\). Multiplied the two numbers of the pair, \\(3 × 5 = 15\\), as if they were to be combined; \\(x\\) is only the first number, \\(3\\).",
        "misconceptionId": "G6-INCOMPLETE:d4-D"
      }
    ],
    "backward": "Ordered pairs have no Stage 6 source; extended here beyond 6Ps4's ordered lists to a point written as a pair.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-PAIRS:d4-B",
        "description": "Chose \\(5\\)",
        "rootCause": "Adding in a Good Order Not Used (Method Choice) — Read the second number of the pair as \\(x\\); in (\\(x\\), \\(y\\)) the \\(x\\)-value comes first, so \\(x\\) is \\(3\\).",
        "remediation": "Look for numbers that make 10 or 100 together and add those first; pick the method that suits the numbers."
      },
      {
        "misconceptionId": "G6-WRONGQ:d4-C",
        "description": "Chose \\(8\\)",
        "rootCause": "Wrong Value Reported — Added the two numbers of the pair, \\(3 + 5 = 8\\), as if a total were wanted; the question asks for \\(x\\) alone, which is \\(3\\).",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:d4-D",
        "description": "Chose \\(15\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Multiplied the two numbers of the pair, \\(3 × 5 = 15\\), as if they were to be combined; \\(x\\) is only the first number, \\(3\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "d5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Functions",
    "question": "Find the output of input → × \\(4\\) for input \\(11\\).",
    "options": [
      {
        "text": "\\(15\\)",
        "correct": false,
        "feedback": "Chose \\(15\\). Added \\(4\\) to \\(11\\) instead of multiplying, \\(11 + 4 = 15\\), but the machine multiplies, so \\(11 × 4 = 44\\).",
        "misconceptionId": "G6-OPSWAP:d5-A"
      },
      {
        "text": "\\(11\\)",
        "correct": false,
        "feedback": "Chose \\(11\\). Handed the input back as the output without using the machine; the machine still has to act, so \\(11 × 4 = 44\\).",
        "misconceptionId": "G6-MACHINE:d5-B"
      },
      {
        "text": "\\(40\\)",
        "correct": false,
        "feedback": "Chose \\(40\\). Multiplied only the \\(10\\) of \\(11\\) by \\(4\\), \\(10 × 4 = 40\\), and left out the \\(1 × 4 = 4\\); the whole is \\(40 + 4 = 44\\).",
        "misconceptionId": "G6-INCOMPLETE:d5-C"
      },
      {
        "text": "\\(44\\)",
        "correct": true,
        "feedback": "Correct. The machine multiplies the input by \\(4\\), so \\(11 × 4 = 44\\)."
      }
    ],
    "backward": "New in this chapter; no Stage 6 source covers a function machine.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-OPSWAP:d5-A",
        "description": "Chose \\(15\\)",
        "rootCause": "Wrong Operation Substituted — Added \\(4\\) to \\(11\\) instead of multiplying, \\(11 + 4 = 15\\), but the machine multiplies, so \\(11 × 4 = 44\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G6-MACHINE:d5-B",
        "description": "Chose \\(11\\)",
        "rootCause": "Function Machine Undone in the Wrong Order (Inverse Operation) — Handed the input back as the output without using the machine; the machine still has to act, so \\(11 × 4 = 44\\).",
        "remediation": "Undo a machine from its output: reverse the order of the steps and use each inverse (subtract instead of add, divide instead of multiply)."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:d5-C",
        "description": "Chose \\(40\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Multiplied only the \\(10\\) of \\(11\\) by \\(4\\), \\(10 × 4 = 40\\), and left out the \\(1 × 4 = 4\\); the whole is \\(40 + 4 = 44\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "d6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "In \\(y = 4x\\), which \\(x\\) matches the 5th term of \\(4n\\)?",
    "options": [
      {
        "text": "\\(x = 4\\)",
        "correct": false,
        "feedback": "Chose \\(x = 4\\). Took the \\(4\\) written in front of \\(x\\) as the input; \\(x = 4\\) gives \\(4 × 4 = 16\\), but the 5th term of \\(4n\\) is \\(4 × 5 = 20\\).",
        "misconceptionId": "G6-OTHER:d6-A"
      },
      {
        "text": "\\(x = 5\\)",
        "correct": true,
        "feedback": "Correct. The 5th term of \\(4n\\) is \\(4 × 5 = 20\\), and \\(y = 4x\\) gives \\(20\\) when \\(x = 5\\), so the position is the input."
      },
      {
        "text": "\\(x = 20\\)",
        "correct": false,
        "feedback": "Chose \\(x = 20\\). Gave the term \\(20\\) as the input; \\(x = 20\\) gives \\(y = 4 × 20 = 80\\), while the 5th term is \\(4 × 5 = 20\\).",
        "misconceptionId": "G6-OTHER:d6-C"
      },
      {
        "text": "\\(x = 9\\)",
        "correct": false,
        "feedback": "Chose \\(x = 9\\). Added the \\(4\\) and the \\(5\\) instead of multiplying them; \\(x = 9\\) gives \\(y = 4 × 9 = 36\\), while the 5th term is \\(4 × 5 = 20\\).",
        "misconceptionId": "G6-OPSWAP:d6-D"
      }
    ],
    "backward": "New in this chapter; no Stage 6 source covers reading a position as the input of a rule.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-OTHER:d6-A",
        "description": "Chose \\(x = 4\\)",
        "rootCause": "Not Yet Grouped (Grade 6) — Took the \\(4\\) written in front of \\(x\\) as the input; \\(x = 4\\) gives \\(4 × 4 = 16\\), but the 5th term of \\(4n\\) is \\(4 × 5 = 20\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G6-OTHER:d6-C",
        "description": "Chose \\(x = 20\\)",
        "rootCause": "Not Yet Grouped (Grade 6) — Gave the term \\(20\\) as the input; \\(x = 20\\) gives \\(y = 4 × 20 = 80\\), while the 5th term is \\(4 × 5 = 20\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G6-OPSWAP:d6-D",
        "description": "Chose \\(x = 9\\)",
        "rootCause": "Wrong Operation Substituted — Added the \\(4\\) and the \\(5\\) instead of multiplying them; \\(x = 9\\) gives \\(y = 4 × 9 = 36\\), while the 5th term is \\(4 × 5 = 20\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "d7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Sequences and term-to-term rules",
    "question": "Which rule fits \\(20\\), \\(17\\), \\(14\\), \\(11\\), …?",
    "options": [
      {
        "text": "subtract \\(3\\)",
        "correct": true,
        "feedback": "Correct. Each term is \\(3\\) less than the one before: \\(20 − 17 = 3\\), \\(17 − 14 = 3\\) and \\(14 − 11 = 3\\)."
      },
      {
        "text": "subtract \\(6\\)",
        "correct": false,
        "feedback": "Chose subtract \\(6\\). Subtracted terms two apart, \\(20 − 14 = 6\\), and used that as one step; one step is \\(20 − 17 = 3\\).",
        "misconceptionId": "G6-SEQSTEP:d7-B"
      },
      {
        "text": "subtract \\(20\\)",
        "correct": false,
        "feedback": "Chose subtract \\(20\\). Used the first term \\(20\\) as the step; the step is the gap between neighbours, \\(20 − 17 = 3\\).",
        "misconceptionId": "G6-NTHRULE:d7-C"
      },
      {
        "text": "add \\(3\\)",
        "correct": false,
        "feedback": "Chose add \\(3\\). Took the size of the gap, \\(20 − 17 = 3\\), and read it as an increase; the terms fall, so the rule is subtract \\(3\\).",
        "misconceptionId": "G6-RULE:d7-D"
      }
    ],
    "backward": "6Nn1 from earlier years covers counting back in repeated steps, extended here beyond counting to naming the term-to-term rule.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-SEQSTEP:d7-B",
        "description": "Chose subtract \\(6\\)",
        "rootCause": "Sequence Step Found From the Wrong Gap (Sequence Rule) — Subtracted terms two apart, \\(20 − 14 = 6\\), and used that as one step; one step is \\(20 − 17 = 3\\).",
        "remediation": "The step is the gap between neighbouring terms. If the gaps are not equal, test dividing: a multiplying rule has the same ratio each time."
      },
      {
        "misconceptionId": "G6-NTHRULE:d7-C",
        "description": "Chose subtract \\(20\\)",
        "rootCause": "Nth Rule Built Wrongly (Starting Value Missed) — Used the first term \\(20\\) as the step; the step is the gap between neighbours, \\(20 − 17 = 3\\).",
        "remediation": "The nth term of a linear sequence is (difference)n + c: find c from the first term, c = first term − difference. Check the rule on two terms."
      },
      {
        "misconceptionId": "G6-RULE:d7-D",
        "description": "Chose add \\(3\\)",
        "rootCause": "Sequence Rule Misread — Took the size of the gap, \\(20 − 17 = 3\\), and read it as an increase; the terms fall, so the rule is subtract \\(3\\).",
        "remediation": "Check the gaps between terms: equal gaps mean add or subtract the same number; growing or shrinking gaps may mean multiply or divide."
      }
    ]
  },
  {
    "itemId": "d8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Words and functions in two variables",
    "question": "\\(y\\) rupees for \\(x\\) notebooks: \\(y = 15x\\). What is \\(15\\)?",
    "options": [
      {
        "text": "the total cost in rupees",
        "correct": false,
        "feedback": "Chose the total cost in rupees. Read the \\(15\\) as the output; the total is \\(y\\), which changes with \\(x\\), and \\(15\\) is the same for every \\(x\\).",
        "misconceptionId": "G6-OTHER:d8-A"
      },
      {
        "text": "the number of notebooks",
        "correct": false,
        "feedback": "Chose the number of notebooks. Read the \\(15\\) as the input; the number of notebooks is the letter \\(x\\), which can change, while \\(15\\) stays fixed.",
        "misconceptionId": "G6-OTHER:d8-B"
      },
      {
        "text": "the cost of \\(1\\) notebook",
        "correct": true,
        "feedback": "Correct. In \\(y = 15x\\) the cost \\(y\\) is \\(15\\) times the number \\(x\\), so \\(x = 1\\) gives \\(y = 15\\), the cost of \\(1\\) notebook."
      },
      {
        "text": "the rupees paid before buying",
        "correct": false,
        "feedback": "Chose the rupees paid before buying. Treated \\(15\\) as an amount that is added at the start; here \\(15\\) multiplies \\(x\\), so with \\(x = 0\\) notebooks the cost is \\(15 × 0 = 0\\).",
        "misconceptionId": "G6-WRONGOP:d8-D"
      }
    ],
    "backward": "6Ps5 from earlier years covers a letter standing for a number, extended here beyond one letter to naming the number in a rule of two letters.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-OTHER:d8-A",
        "description": "Chose the total cost in rupees",
        "rootCause": "Not Yet Grouped (Grade 6) — Read the \\(15\\) as the output; the total is \\(y\\), which changes with \\(x\\), and \\(15\\) is the same for every \\(x\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G6-OTHER:d8-B",
        "description": "Chose the number of notebooks",
        "rootCause": "Not Yet Grouped (Grade 6) — Read the \\(15\\) as the input; the number of notebooks is the letter \\(x\\), which can change, while \\(15\\) stays fixed.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G6-WRONGOP:d8-D",
        "description": "Chose the rupees paid before buying",
        "rootCause": "Wrong Operation Substituted — Treated \\(15\\) as an amount that is added at the start; here \\(15\\) multiplies \\(x\\), so with \\(x = 0\\) notebooks the cost is \\(15 × 0 = 0\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "d9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "The nth term",
    "question": "What is the nth term of \\(3\\), \\(6\\), \\(9\\), \\(12\\), …?",
    "options": [
      {
        "text": "\\(n + 3\\)",
        "correct": false,
        "feedback": "Chose \\(n + 3\\). Read the step add \\(3\\) as the nth term; \\(n + 3\\) would give \\(4\\), \\(5\\), \\(6\\), not \\(3\\), \\(6\\), \\(9\\), and the terms are \\(3\\) times the position, so the rule is \\(3n\\).",
        "misconceptionId": "G6-POSITION:d9-A"
      },
      {
        "text": "\\(12n\\)",
        "correct": false,
        "feedback": "Chose \\(12n\\). Took the last term shown as the multiplier; \\(12n\\) would give \\(12\\), \\(24\\), \\(36\\), not \\(3\\), \\(6\\), \\(9\\), and the multiplier is the step \\(3\\), so the rule is \\(3n\\).",
        "misconceptionId": "G6-NTHRULE:d9-B"
      },
      {
        "text": "\\(3n\\)",
        "correct": true,
        "feedback": "Correct. Each term is \\(3\\) more than the one before, so the rule starts \\(3n\\), and \\(3 × 1 = 3\\), \\(3 × 2 = 6\\), \\(3 × 3 = 9\\), \\(3 × 4 = 12\\) match the terms."
      },
      {
        "text": "\\(4n\\)",
        "correct": false,
        "feedback": "Chose \\(4n\\). Counted the four terms shown and used \\(4\\) as the multiplier; \\(4n\\) would give \\(4\\), \\(8\\), \\(12\\), not \\(3\\), \\(6\\), \\(9\\), and the multiplier is the step \\(3\\), so the rule is \\(3n\\).",
        "misconceptionId": "G6-NTHRULE:d9-D"
      }
    ],
    "backward": "6Ps5 from earlier years covers stating a relationship between numbers in letters, extended here beyond that to finding the nth term of a sequence by method.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-POSITION:d9-A",
        "description": "Chose \\(n + 3\\)",
        "rootCause": "Position and Value Mixed Up (Nth Rule) — Read the step add \\(3\\) as the nth term; \\(n + 3\\) would give \\(4\\), \\(5\\), \\(6\\), not \\(3\\), \\(6\\), \\(9\\), and the terms are \\(3\\) times the position, so the rule is \\(3n\\).",
        "remediation": "The position n says where a term is; the term is its value. To find which term has a value, solve the nth-term rule for n, and check by substituting."
      },
      {
        "misconceptionId": "G6-NTHRULE:d9-B",
        "description": "Chose \\(12n\\)",
        "rootCause": "Nth Rule Built Wrongly (Starting Value Missed) — Took the last term shown as the multiplier; \\(12n\\) would give \\(12\\), \\(24\\), \\(36\\), not \\(3\\), \\(6\\), \\(9\\), and the multiplier is the step \\(3\\), so the rule is \\(3n\\).",
        "remediation": "The nth term of a linear sequence is (difference)n + c: find c from the first term, c = first term − difference. Check the rule on two terms."
      },
      {
        "misconceptionId": "G6-NTHRULE:d9-D",
        "description": "Chose \\(4n\\)",
        "rootCause": "Nth Rule Built Wrongly (Starting Value Missed) — Counted the four terms shown and used \\(4\\) as the multiplier; \\(4n\\) would give \\(4\\), \\(8\\), \\(12\\), not \\(3\\), \\(6\\), \\(9\\), and the multiplier is the step \\(3\\), so the rule is \\(3n\\).",
        "remediation": "The nth term of a linear sequence is (difference)n + c: find c from the first term, c = first term − difference. Check the rule on two terms."
      }
    ]
  },
  {
    "itemId": "d10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Coordinates, straight-line graphs and rates",
    "question": "Which pair lies on \\(y = x + 2\\)?",
    "options": [
      {
        "text": "(\\(4\\), \\(2\\))",
        "correct": false,
        "feedback": "Chose (\\(4\\), \\(2\\)). Subtracted \\(2\\) from \\(x\\), \\(4 − 2 = 2\\), although the rule adds \\(2\\); so \\(y = 4 + 2 = 6\\).",
        "misconceptionId": "G6-WRONGOP:d10-A"
      },
      {
        "text": "(\\(6\\), \\(4\\))",
        "correct": false,
        "feedback": "Chose (\\(6\\), \\(4\\)). Swapped the numbers so that \\(x\\) is \\(6\\) and \\(y\\) is \\(4\\); then \\(6 + 2 = 8\\), not \\(4\\), so \\(x\\) must come first, giving (\\(4\\), \\(6\\)).",
        "misconceptionId": "G6-SWAP:d10-B"
      },
      {
        "text": "(\\(4\\), \\(8\\))",
        "correct": false,
        "feedback": "Chose (\\(4\\), \\(8\\)). Doubled \\(x\\) instead of adding \\(2\\): \\(4 × 2 = 8\\), which belongs to \\(y = 2x\\); this rule adds \\(2\\), so \\(y = 4 + 2 = 6\\).",
        "misconceptionId": "G6-OPSWAP:d10-C"
      },
      {
        "text": "(\\(4\\), \\(6\\))",
        "correct": true,
        "feedback": "Correct. For \\(x = 4\\) the rule gives \\(y = 4 + 2 = 6\\), so (\\(4\\), \\(6\\)) lies on the line."
      }
    ],
    "backward": "Ordered pairs and straight-line graphs have no Stage 6 source; extended here beyond 6Ps5's rule in letters to testing a pair against a rule.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-WRONGOP:d10-A",
        "description": "Chose (\\(4\\), \\(2\\))",
        "rootCause": "Wrong Operation Substituted — Subtracted \\(2\\) from \\(x\\), \\(4 − 2 = 2\\), although the rule adds \\(2\\); so \\(y = 4 + 2 = 6\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G6-SWAP:d10-B",
        "description": "Chose (\\(6\\), \\(4\\))",
        "rootCause": "Values Swapped (Order Confused) — Swapped the numbers so that \\(x\\) is \\(6\\) and \\(y\\) is \\(4\\); then \\(6 + 2 = 8\\), not \\(4\\), so \\(x\\) must come first, giving (\\(4\\), \\(6\\)).",
        "remediation": "Label each value before using it, and check it goes in the right place in the formula or answer."
      },
      {
        "misconceptionId": "G6-OPSWAP:d10-C",
        "description": "Chose (\\(4\\), \\(8\\))",
        "rootCause": "Wrong Operation Substituted — Doubled \\(x\\) instead of adding \\(2\\): \\(4 × 2 = 8\\), which belongs to \\(y = 2x\\); this rule adds \\(2\\), so \\(y = 4 + 2 = 6\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "d11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Functions",
    "question": "input → + \\(8\\) gives output \\(55\\). Find the input.",
    "options": [
      {
        "text": "\\(63\\)",
        "correct": false,
        "feedback": "Chose \\(63\\). Added \\(8\\) to the output, \\(55 + 8 = 63\\), which runs the machine again instead of undoing it; undoing + \\(8\\) means \\(55 − 8 = 47\\).",
        "misconceptionId": "G6-REARRANGE:d11-A"
      },
      {
        "text": "\\(47\\)",
        "correct": true,
        "feedback": "Correct. The machine adds \\(8\\), so undo it by taking \\(8\\) away from the output: \\(55 − 8 = 47\\)."
      },
      {
        "text": "\\(55\\)",
        "correct": false,
        "feedback": "Chose \\(55\\). Gave the output back as the input; the input is the number before + \\(8\\), so \\(55 − 8 = 47\\).",
        "misconceptionId": "G6-OTHER:d11-C"
      },
      {
        "text": "\\(53\\)",
        "correct": false,
        "feedback": "Chose \\(53\\). Took \\(8\\) from \\(55\\) in the ones column by subtracting the smaller digit from the larger, \\(8 − 5 = 3\\), which gives \\(53\\); the true result is \\(55 − 8 = 47\\).",
        "misconceptionId": "G6-COMPARE:d11-D"
      }
    ],
    "backward": "New in this chapter; no Stage 6 source covers a function machine.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-REARRANGE:d11-A",
        "description": "Chose \\(63\\)",
        "rootCause": "Inverse Operations Applied in Wrong Order — Added \\(8\\) to the output, \\(55 + 8 = 63\\), which runs the machine again instead of undoing it; undoing + \\(8\\) means \\(55 − 8 = 47\\).",
        "remediation": "To change the subject, undo the operations in reverse order, doing the same to both sides each time."
      },
      {
        "misconceptionId": "G6-OTHER:d11-C",
        "description": "Chose \\(55\\)",
        "rootCause": "Not Yet Grouped (Grade 6) — Gave the output back as the input; the input is the number before + \\(8\\), so \\(55 − 8 = 47\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G6-COMPARE:d11-D",
        "description": "Chose \\(53\\)",
        "rootCause": "Values Not Actually Compared — Took \\(8\\) from \\(55\\) in the ones column by subtracting the smaller digit from the larger, \\(8 − 5 = 3\\), which gives \\(53\\); the true result is \\(55 − 8 = 47\\).",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
      }
    ]
  },
  {
    "itemId": "d12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "Is every term of \\(3n + 1\\) even?",
    "options": [
      {
        "text": "No, because \\(n = 2\\) gives \\(7\\).",
        "correct": true,
        "feedback": "Correct. \\(n = 2\\) gives \\(3 × 2 + 1 = 7\\), an odd term, so one counterexample shows that not every term is even."
      },
      {
        "text": "No, because \\(n = 1\\) gives \\(4\\).",
        "correct": false,
        "feedback": "Chose No, because \\(n = 1\\) gives \\(4\\). Gave the right verdict with a term that is even, which cannot disprove the claim; the term that does is \\(3 × 2 + 1 = 7\\).",
        "misconceptionId": "G6-COUNTEREX:d12-B"
      },
      {
        "text": "Yes, because each term is \\(1\\) more than a multiple of \\(3\\).",
        "correct": false,
        "feedback": "Chose Yes, because each term is \\(1\\) more than a multiple of \\(3\\). Took a true fact about the rule as proof of evenness; \\(3 × 2 + 1 = 7\\) is \\(1\\) more than \\(6\\) and is odd.",
        "misconceptionId": "G6-PARITY:d12-C"
      },
      {
        "text": "Yes, because \\(n = 1\\) gives \\(4\\).",
        "correct": false,
        "feedback": "Chose Yes, because \\(n = 1\\) gives \\(4\\). Tested only \\(n = 1\\), where \\(3 × 1 + 1 = 4\\) is even, and assumed every term is; \\(n = 2\\) gives \\(3 × 2 + 1 = 7\\), which is odd.",
        "misconceptionId": "G6-ALWAYSTRUE:d12-D"
      }
    ],
    "backward": "New in this chapter; no Stage 6 source covers testing a claim about every term with one term.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-COUNTEREX:d12-B",
        "description": "Chose No, because \\(n = 1\\) gives \\(4\\).",
        "rootCause": "Claim Accepted Without Checking It — Gave the right verdict with a term that is even, which cannot disprove the claim; the term that does is \\(3 × 2 + 1 = 7\\).",
        "remediation": "To show a claim is wrong, find one number that fits the start of the claim but breaks the end of it."
      },
      {
        "misconceptionId": "G6-PARITY:d12-C",
        "description": "Chose Yes, because each term is \\(1\\) more than a multiple of \\(3\\).",
        "rootCause": "Odd or Even Judged by the Wrong Digit — Took a true fact about the rule as proof of evenness; \\(3 × 2 + 1 = 7\\) is \\(1\\) more than \\(6\\) and is odd.",
        "remediation": "Only the ones digit decides: 0, 2, 4, 6 or 8 means even. Odd + odd and even + even are even; odd + even is odd."
      },
      {
        "misconceptionId": "G6-ALWAYSTRUE:d12-D",
        "description": "Chose Yes, because \\(n = 1\\) gives \\(4\\).",
        "rootCause": "Statement Judged True or False From Too Few Cases (Not Checked) — Tested only \\(n = 1\\), where \\(3 × 1 + 1 = 4\\) is even, and assumed every term is; \\(n = 2\\) gives \\(3 × 2 + 1 = 7\\), which is odd.",
        "remediation": "Test several values, including 0, 1 and a negative. One match does not make a statement always true; one failure makes it not always true."
      }
    ]
  },
  {
    "itemId": "d13",
    "order": 13,
    "cluster": "C1",
    "clusterName": "Sequences and term-to-term rules",
    "question": "How many terms has \\(3\\), \\(6\\), \\(9\\), \\(12\\), \\(15\\)?",
    "options": [
      {
        "text": "\\(4\\) terms",
        "correct": false,
        "feedback": "Chose \\(4\\) terms. Counted the spaces between the terms and not the terms; the list has \\(4\\) spaces but \\(5\\) terms.",
        "misconceptionId": "G6-COUNT:d13-A"
      },
      {
        "text": "\\(45\\) terms",
        "correct": false,
        "feedback": "Chose \\(45\\) terms. Added the terms, \\(3 + 6 + 9 + 12 + 15 = 45\\), instead of counting them; counting them gives \\(5\\).",
        "misconceptionId": "G6-COUNT:d13-B"
      },
      {
        "text": "\\(3\\) terms",
        "correct": false,
        "feedback": "Chose \\(3\\) terms. Took the step \\(6 − 3 = 3\\) as the number of terms; the step says nothing about how many numbers the list holds.",
        "misconceptionId": "G6-COUNTEREX:d13-C"
      },
      {
        "text": "\\(5\\) terms",
        "correct": true,
        "feedback": "Correct. Counting the numbers one at a time gives \\(3\\), \\(6\\), \\(9\\), \\(12\\) and \\(15\\), which is \\(5\\) terms."
      }
    ],
    "backward": "6Nn15 from earlier years covers recognising a number sequence, extended here beyond continuing it to counting its terms.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-COUNT:d13-A",
        "description": "Chose \\(4\\) terms",
        "rootCause": "Counting Off-By-One — Counted the spaces between the terms and not the terms; the list has \\(4\\) spaces but \\(5\\) terms.",
        "remediation": "Count with a small case first and decide whether the end points are included."
      },
      {
        "misconceptionId": "G6-COUNT:d13-B",
        "description": "Chose \\(45\\) terms",
        "rootCause": "Counting Off-By-One — Added the terms, \\(3 + 6 + 9 + 12 + 15 = 45\\), instead of counting them; counting them gives \\(5\\).",
        "remediation": "Count with a small case first and decide whether the end points are included."
      },
      {
        "misconceptionId": "G6-COUNTEREX:d13-C",
        "description": "Chose \\(3\\) terms",
        "rootCause": "Claim Accepted Without Checking It — Took the step \\(6 − 3 = 3\\) as the number of terms; the step says nothing about how many numbers the list holds.",
        "remediation": "To show a claim is wrong, find one number that fits the start of the claim but breaks the end of it."
      }
    ]
  },
  {
    "itemId": "d14",
    "order": 14,
    "cluster": "C4",
    "clusterName": "Words and functions in two variables",
    "question": "\\(y = x + 7\\). Which \\(y\\) values go with \\(x = 1\\), \\(2\\), \\(3\\)?",
    "options": [
      {
        "text": "\\(7\\), \\(14\\), \\(21\\)",
        "correct": false,
        "feedback": "Chose \\(7\\), \\(14\\), \\(21\\). Multiplied each \\(x\\) by \\(7\\) instead of adding it, giving \\(7 × 1 = 7\\), \\(7 × 2 = 14\\) and \\(7 × 3 = 21\\); the rule adds \\(7\\).",
        "misconceptionId": "G6-OPSWAP:d14-A"
      },
      {
        "text": "\\(8\\), \\(9\\), \\(10\\)",
        "correct": true,
        "feedback": "Correct. Add \\(7\\) to each \\(x\\): \\(1 + 7 = 8\\), \\(2 + 7 = 9\\) and \\(3 + 7 = 10\\)."
      },
      {
        "text": "\\(6\\), \\(5\\), \\(4\\)",
        "correct": false,
        "feedback": "Chose \\(6\\), \\(5\\), \\(4\\). Took each \\(x\\) away from \\(7\\), giving \\(7 − 1 = 6\\), \\(7 − 2 = 5\\) and \\(7 − 3 = 4\\); the rule puts \\(7\\) on to \\(x\\).",
        "misconceptionId": "G6-RULE:d14-C"
      },
      {
        "text": "\\(7\\), \\(8\\), \\(9\\)",
        "correct": false,
        "feedback": "Chose \\(7\\), \\(8\\), \\(9\\). Started the list at the \\(7\\) for \\(x = 1\\), one step too soon, and went up by \\(1\\) each time; \\(x = 1\\) gives \\(1 + 7 = 8\\).",
        "misconceptionId": "G6-STEPCOUNT:d14-D"
      }
    ],
    "backward": "6Ps4 from earlier years covers listing inputs and outputs in order, extended here beyond listing to a table of values for a rule in letters.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-OPSWAP:d14-A",
        "description": "Chose \\(7\\), \\(14\\), \\(21\\)",
        "rootCause": "Wrong Operation Substituted — Multiplied each \\(x\\) by \\(7\\) instead of adding it, giving \\(7 × 1 = 7\\), \\(7 × 2 = 14\\) and \\(7 × 3 = 21\\); the rule adds \\(7\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G6-RULE:d14-C",
        "description": "Chose \\(6\\), \\(5\\), \\(4\\)",
        "rootCause": "Sequence Rule Misread — Took each \\(x\\) away from \\(7\\), giving \\(7 − 1 = 6\\), \\(7 − 2 = 5\\) and \\(7 − 3 = 4\\); the rule puts \\(7\\) on to \\(x\\).",
        "remediation": "Check the gaps between terms: equal gaps mean add or subtract the same number; growing or shrinking gaps may mean multiply or divide."
      },
      {
        "misconceptionId": "G6-STEPCOUNT:d14-D",
        "description": "Chose \\(7\\), \\(8\\), \\(9\\)",
        "rootCause": "Counting Pattern Step Misapplied — Started the list at the \\(7\\) for \\(x = 1\\), one step too soon, and went up by \\(1\\) each time; \\(x = 1\\) gives \\(1 + 7 = 8\\).",
        "remediation": "Find the size of one step, check the direction (up or down), and count the steps one at a time."
      }
    ]
  },
  {
    "itemId": "d15",
    "order": 15,
    "cluster": "C2",
    "clusterName": "The nth term",
    "question": "Which position holds \\(22\\) when the nth term is \\(n + 7\\)?",
    "options": [
      {
        "text": "\\(n = 15\\)",
        "correct": true,
        "feedback": "Correct. \\(n + 7 = 22\\), so \\(n = 22 − 7 = 15\\); check \\(15 + 7 = 22\\)."
      },
      {
        "text": "\\(n = 29\\)",
        "correct": false,
        "feedback": "Chose \\(n = 29\\). Added the \\(7\\) to \\(22\\) instead of taking it away; \\(n = 29\\) would make the term \\(29 + 7 = 36\\), not \\(22\\), so the position is \\(22 − 7 = 15\\).",
        "misconceptionId": "G6-OPSWAP:d15-B"
      },
      {
        "text": "\\(n = 22\\)",
        "correct": false,
        "feedback": "Chose \\(n = 22\\). Gave the term as the position; \\(n = 22\\) would make the term \\(22 + 7 = 29\\), so the position is \\(22 − 7 = 15\\).",
        "misconceptionId": "G6-POSITION:d15-C"
      },
      {
        "text": "\\(n = 14\\)",
        "correct": false,
        "feedback": "Chose \\(n = 14\\). Subtracted the first term \\(8\\) from \\(22\\) to count the steps, \\(22 − 8 = 14\\), and gave the steps as the position; the first term is position \\(1\\), so the position is \\(14 + 1 = 15\\).",
        "misconceptionId": "G6-POSITION:d15-D"
      }
    ],
    "backward": "From Chapter 7 covers substituting a number into a rule; working back from a term to its position has no Stage 6 source, extended here.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-OPSWAP:d15-B",
        "description": "Chose \\(n = 29\\)",
        "rootCause": "Wrong Operation Substituted — Added the \\(7\\) to \\(22\\) instead of taking it away; \\(n = 29\\) would make the term \\(29 + 7 = 36\\), not \\(22\\), so the position is \\(22 − 7 = 15\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G6-POSITION:d15-C",
        "description": "Chose \\(n = 22\\)",
        "rootCause": "Position and Value Mixed Up (Nth Rule) — Gave the term as the position; \\(n = 22\\) would make the term \\(22 + 7 = 29\\), so the position is \\(22 − 7 = 15\\).",
        "remediation": "The position n says where a term is; the term is its value. To find which term has a value, solve the nth-term rule for n, and check by substituting."
      },
      {
        "misconceptionId": "G6-POSITION:d15-D",
        "description": "Chose \\(n = 14\\)",
        "rootCause": "Position and Value Mixed Up (Nth Rule) — Subtracted the first term \\(8\\) from \\(22\\) to count the steps, \\(22 − 8 = 14\\), and gave the steps as the position; the first term is position \\(1\\), so the position is \\(14 + 1 = 15\\).",
        "remediation": "The position n says where a term is; the term is its value. To find which term has a value, solve the nth-term rule for n, and check by substituting."
      }
    ]
  },
  {
    "itemId": "d16",
    "order": 16,
    "cluster": "C5",
    "clusterName": "Coordinates, straight-line graphs and rates",
    "question": "Write the point with \\(x = −3\\) and \\(y = 5\\).",
    "options": [
      {
        "text": "(\\(5\\), \\(−3\\))",
        "correct": false,
        "feedback": "Chose (\\(5\\), \\(−3\\)). Wrote \\(y\\) first and then \\(x\\), so the pair is the wrong way round; \\(x\\) goes first, which gives (\\(−3\\), \\(5\\)).",
        "misconceptionId": "G6-SWAP:d16-A"
      },
      {
        "text": "(\\(3\\), \\(5\\))",
        "correct": false,
        "feedback": "Chose (\\(3\\), \\(5\\)). Dropped the minus sign from \\(x\\), so the first number became \\(3\\); \\(x\\) is \\(−3\\), which gives (\\(−3\\), \\(5\\)).",
        "misconceptionId": "G6-SIGN:d16-B"
      },
      {
        "text": "(\\(−3\\), \\(5\\))",
        "correct": true,
        "feedback": "Correct. A pair is written with \\(x\\) first and \\(y\\) second, so \\(x = −3\\) and \\(y = 5\\) give (\\(−3\\), \\(5\\))."
      },
      {
        "text": "(\\(−3\\), \\(−5\\))",
        "correct": false,
        "feedback": "Chose (\\(−3\\), \\(−5\\)). Put the minus sign on both numbers because it was written once; only \\(x\\) is \\(−3\\) and \\(y\\) is \\(5\\), so the pair is (\\(−3\\), \\(5\\)).",
        "misconceptionId": "G6-SIGN:d16-D"
      }
    ],
    "backward": "From Chapter 2 negative numbers are used here, and ordered pairs have no Stage 6 source, extended here beyond 6Ps4's ordered lists to a point written as a pair.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-SWAP:d16-A",
        "description": "Chose (\\(5\\), \\(−3\\))",
        "rootCause": "Values Swapped (Order Confused) — Wrote \\(y\\) first and then \\(x\\), so the pair is the wrong way round; \\(x\\) goes first, which gives (\\(−3\\), \\(5\\)).",
        "remediation": "Label each value before using it, and check it goes in the right place in the formula or answer."
      },
      {
        "misconceptionId": "G6-SIGN:d16-B",
        "description": "Chose (\\(3\\), \\(5\\))",
        "rootCause": "Sign Error (Negative Numbers) — Dropped the minus sign from \\(x\\), so the first number became \\(3\\); \\(x\\) is \\(−3\\), which gives (\\(−3\\), \\(5\\)).",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G6-SIGN:d16-D",
        "description": "Chose (\\(−3\\), \\(−5\\))",
        "rootCause": "Sign Error (Negative Numbers) — Put the minus sign on both numbers because it was written once; only \\(x\\) is \\(−3\\) and \\(y\\) is \\(5\\), so the pair is (\\(−3\\), \\(5\\)).",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      }
    ]
  },
  {
    "itemId": "d17",
    "order": 17,
    "cluster": "C3",
    "clusterName": "Functions",
    "question": "Find the output of input → − \\(9\\) for input \\(6\\).",
    "options": [
      {
        "text": "\\(3\\)",
        "correct": false,
        "feedback": "Chose \\(3\\). Took \\(6\\) from \\(9\\), \\(9 − 6 = 3\\), and dropped the minus sign; the machine takes \\(9\\) from \\(6\\), which goes below zero: \\(6 − 9 = −3\\).",
        "misconceptionId": "G6-MACHINE:d17-A"
      },
      {
        "text": "\\(15\\)",
        "correct": false,
        "feedback": "Chose \\(15\\). Added \\(9\\) to \\(6\\), \\(6 + 9 = 15\\), instead of taking \\(9\\) away; the machine subtracts, so \\(6 − 9 = −3\\).",
        "misconceptionId": "G6-MACHINE:d17-B"
      },
      {
        "text": "\\(6\\)",
        "correct": false,
        "feedback": "Chose \\(6\\). Handed the input back as the output; the machine still takes away \\(9\\), so \\(6 − 9 = −3\\).",
        "misconceptionId": "G6-MACHINE:d17-C"
      },
      {
        "text": "\\(−3\\)",
        "correct": true,
        "feedback": "Correct. The machine takes \\(9\\) away from \\(6\\), and \\(6 − 9 = −3\\), which is below zero."
      }
    ],
    "backward": "No Stage 6 source covers a function machine, so this is new in this chapter; negative numbers are from Chapter 2 of this grade.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-MACHINE:d17-A",
        "description": "Chose \\(3\\)",
        "rootCause": "Function Machine Undone in the Wrong Order (Inverse Operation) — Took \\(6\\) from \\(9\\), \\(9 − 6 = 3\\), and dropped the minus sign; the machine takes \\(9\\) from \\(6\\), which goes below zero: \\(6 − 9 = −3\\).",
        "remediation": "Undo a machine from its output: reverse the order of the steps and use each inverse (subtract instead of add, divide instead of multiply)."
      },
      {
        "misconceptionId": "G6-MACHINE:d17-B",
        "description": "Chose \\(15\\)",
        "rootCause": "Function Machine Undone in the Wrong Order (Inverse Operation) — Added \\(9\\) to \\(6\\), \\(6 + 9 = 15\\), instead of taking \\(9\\) away; the machine subtracts, so \\(6 − 9 = −3\\).",
        "remediation": "Undo a machine from its output: reverse the order of the steps and use each inverse (subtract instead of add, divide instead of multiply)."
      },
      {
        "misconceptionId": "G6-MACHINE:d17-C",
        "description": "Chose \\(6\\)",
        "rootCause": "Function Machine Undone in the Wrong Order (Inverse Operation) — Handed the input back as the output; the machine still takes away \\(9\\), so \\(6 − 9 = −3\\).",
        "remediation": "Undo a machine from its output: reverse the order of the steps and use each inverse (subtract instead of add, divide instead of multiply)."
      }
    ]
  },
  {
    "itemId": "d18",
    "order": 18,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "Which position holds \\(28\\) in \\(4\\), \\(8\\), \\(12\\), \\(16\\), …?",
    "options": [
      {
        "text": "\\(n = 6\\)",
        "correct": false,
        "feedback": "Chose \\(n = 6\\). Counted the \\(6\\) steps of \\(4\\) from the first term instead of counting the terms; \\(4 + 6 × 4 = 28\\) is the 7th term, not the 6th.",
        "misconceptionId": "G6-COUNT:d18-A"
      },
      {
        "text": "\\(n = 24\\)",
        "correct": false,
        "feedback": "Chose \\(n = 24\\). Subtracted the first term \\(4\\) from \\(28\\) and gave the \\(24\\) as the position; the position is \\(28 ÷ 4 = 7\\).",
        "misconceptionId": "G6-POSITION:d18-B"
      },
      {
        "text": "\\(n = 7\\)",
        "correct": true,
        "feedback": "Correct. Each term is \\(4\\) times its position, so \\(28 = 4 × 7\\) and \\(28\\) is in position \\(n = 7\\)."
      },
      {
        "text": "\\(n = 32\\)",
        "correct": false,
        "feedback": "Chose \\(n = 32\\). Added the \\(4\\) to \\(28\\) and gave the \\(32\\) as the position; the position is \\(28 ÷ 4 = 7\\).",
        "misconceptionId": "G6-POSITION:d18-D"
      }
    ],
    "backward": "New in this chapter; no Stage 6 source covers finding the position of a term.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-COUNT:d18-A",
        "description": "Chose \\(n = 6\\)",
        "rootCause": "Counting Off-By-One — Counted the \\(6\\) steps of \\(4\\) from the first term instead of counting the terms; \\(4 + 6 × 4 = 28\\) is the 7th term, not the 6th.",
        "remediation": "Count with a small case first and decide whether the end points are included."
      },
      {
        "misconceptionId": "G6-POSITION:d18-B",
        "description": "Chose \\(n = 24\\)",
        "rootCause": "Position and Value Mixed Up (Nth Rule) — Subtracted the first term \\(4\\) from \\(28\\) and gave the \\(24\\) as the position; the position is \\(28 ÷ 4 = 7\\).",
        "remediation": "The position n says where a term is; the term is its value. To find which term has a value, solve the nth-term rule for n, and check by substituting."
      },
      {
        "misconceptionId": "G6-POSITION:d18-D",
        "description": "Chose \\(n = 32\\)",
        "rootCause": "Position and Value Mixed Up (Nth Rule) — Added the \\(4\\) to \\(28\\) and gave the \\(32\\) as the position; the position is \\(28 ÷ 4 = 7\\).",
        "remediation": "The position n says where a term is; the term is its value. To find which term has a value, solve the nth-term rule for n, and check by substituting."
      }
    ]
  },
  {
    "itemId": "d19",
    "order": 19,
    "cluster": "C1",
    "clusterName": "Sequences and term-to-term rules",
    "question": "Patterns use \\(2\\), \\(5\\), \\(8\\) sticks. How many in Pattern \\(4\\)?",
    "options": [
      {
        "text": "\\(12\\)",
        "correct": false,
        "feedback": "Chose \\(12\\). Added the pattern number \\(4\\) to the last count, \\(8 + 4 = 12\\); the step is \\(5 − 2 = 3\\), not \\(4\\).",
        "misconceptionId": "G6-MULTIPLES:d19-A"
      },
      {
        "text": "\\(11\\)",
        "correct": true,
        "feedback": "Correct. The counts rise by \\(5 − 2 = 3\\) each time, so Pattern \\(4\\) uses \\(8 + 3 = 11\\) sticks."
      },
      {
        "text": "\\(14\\)",
        "correct": false,
        "feedback": "Chose \\(14\\). Added the step twice to \\(8\\), \\(8 + 3 + 3 = 14\\), which is one step too many; Pattern \\(4\\) is one step on, \\(8 + 3 = 11\\).",
        "misconceptionId": "G6-STEPCOUNT:d19-C"
      },
      {
        "text": "\\(8\\)",
        "correct": false,
        "feedback": "Chose \\(8\\). Wrote the last count again and took no step; Pattern \\(4\\) is one step on from \\(8\\), so \\(8 + 3 = 11\\).",
        "misconceptionId": "G6-MULTIPLES:d19-D"
      }
    ],
    "backward": "6Nn15 from earlier years covers continuing a number sequence, extended here beyond a list of numbers to counts of sticks.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-MULTIPLES:d19-A",
        "description": "Chose \\(12\\)",
        "rootCause": "Multiple Missed When Counting in a Table — Added the pattern number \\(4\\) to the last count, \\(8 + 4 = 12\\); the step is \\(5 − 2 = 3\\), not \\(4\\).",
        "remediation": "Count in the table from the start (8, 16, 24 …) and check the number is actually said."
      },
      {
        "misconceptionId": "G6-STEPCOUNT:d19-C",
        "description": "Chose \\(14\\)",
        "rootCause": "Counting Pattern Step Misapplied — Added the step twice to \\(8\\), \\(8 + 3 + 3 = 14\\), which is one step too many; Pattern \\(4\\) is one step on, \\(8 + 3 = 11\\).",
        "remediation": "Find the size of one step, check the direction (up or down), and count the steps one at a time."
      },
      {
        "misconceptionId": "G6-MULTIPLES:d19-D",
        "description": "Chose \\(8\\)",
        "rootCause": "Multiple Missed When Counting in a Table — Wrote the last count again and took no step; Pattern \\(4\\) is one step on from \\(8\\), so \\(8 + 3 = 11\\).",
        "remediation": "Count in the table from the start (8, 16, 24 …) and check the number is actually said."
      }
    ]
  },
  {
    "itemId": "d20",
    "order": 20,
    "cluster": "C4",
    "clusterName": "Words and functions in two variables",
    "question": "Which situation fits \\(y = 5x\\)?",
    "options": [
      {
        "text": "\\(x\\) pens at ₹\\(5\\) each cost \\(y\\) rupees",
        "correct": true,
        "feedback": "Correct. In \\(y = 5x\\) the cost \\(y\\) is \\(5\\) times the number \\(x\\), which is \\(x\\) pens at ₹\\(5\\) each; \\(x = 2\\) gives \\(y = 10\\)."
      },
      {
        "text": "Dev is \\(x\\); Asha is \\(y\\), \\(5\\) years older",
        "correct": false,
        "feedback": "Chose Dev is \\(x\\); Asha is \\(y\\), \\(5\\) years older. Added the \\(5\\) to \\(x\\) because \\(5\\) is a gap in the story; \\(y = 5x\\) multiplies, so \\(x = 2\\) gives \\(y = 10\\), while this story gives \\(y = 2 + 5 = 7\\).",
        "misconceptionId": "G6-WRONGOP:d20-B"
      },
      {
        "text": "\\(y\\) pens at ₹\\(5\\) each cost \\(x\\) rupees",
        "correct": false,
        "feedback": "Chose \\(y\\) pens at ₹\\(5\\) each cost \\(x\\) rupees. Swapped the letters, so the pens became \\(y\\) and the cost became \\(x\\); in \\(y = 5x\\) it is \\(y\\) that is \\(5\\) times \\(x\\).",
        "misconceptionId": "G6-SWAP:d20-C"
      },
      {
        "text": "\\(y\\) rupees is ₹\\(5\\) less than \\(x\\) rupees",
        "correct": false,
        "feedback": "Chose \\(y\\) rupees is ₹\\(5\\) less than \\(x\\) rupees. Took \\(5\\) away from \\(x\\) to get \\(y\\); \\(y = 5x\\) multiplies, so \\(x = 2\\) gives \\(y = 10\\) and not \\(y = 2 − 5 = −3\\).",
        "misconceptionId": "G6-WRONGOP:d20-D"
      }
    ],
    "backward": "6Ps5 from earlier years covers stating a relationship in letters, extended here beyond writing a rule to reading one as a situation.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-WRONGOP:d20-B",
        "description": "Chose Dev is \\(x\\); Asha is \\(y\\), \\(5\\) years older",
        "rootCause": "Wrong Operation Substituted — Added the \\(5\\) to \\(x\\) because \\(5\\) is a gap in the story; \\(y = 5x\\) multiplies, so \\(x = 2\\) gives \\(y = 10\\), while this story gives \\(y = 2 + 5 = 7\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G6-SWAP:d20-C",
        "description": "Chose \\(y\\) pens at ₹\\(5\\) each cost \\(x\\) rupees",
        "rootCause": "Values Swapped (Order Confused) — Swapped the letters, so the pens became \\(y\\) and the cost became \\(x\\); in \\(y = 5x\\) it is \\(y\\) that is \\(5\\) times \\(x\\).",
        "remediation": "Label each value before using it, and check it goes in the right place in the formula or answer."
      },
      {
        "misconceptionId": "G6-WRONGOP:d20-D",
        "description": "Chose \\(y\\) rupees is ₹\\(5\\) less than \\(x\\) rupees",
        "rootCause": "Wrong Operation Substituted — Took \\(5\\) away from \\(x\\) to get \\(y\\); \\(y = 5x\\) multiplies, so \\(x = 2\\) gives \\(y = 10\\) and not \\(y = 2 − 5 = −3\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "d21",
    "order": 21,
    "cluster": "C2",
    "clusterName": "The nth term",
    "question": "Which sequence has nth term \\(6n\\)?",
    "options": [
      {
        "text": "\\(0\\), \\(6\\), \\(12\\), \\(18\\), …",
        "correct": false,
        "feedback": "Chose \\(0\\), \\(6\\), \\(12\\), \\(18\\), …. Started the positions at \\(0\\), so the first term was \\(6 × 0 = 0\\); positions start at \\(1\\), so the first term is \\(6 × 1 = 6\\).",
        "misconceptionId": "G6-OTHER:d21-A"
      },
      {
        "text": "\\(7\\), \\(8\\), \\(9\\), \\(10\\), …",
        "correct": false,
        "feedback": "Chose \\(7\\), \\(8\\), \\(9\\), \\(10\\), …. Read \\(6n\\) as \\(n + 6\\) and added \\(6\\) to each position, \\(1 + 6 = 7\\); \\(6n\\) means \\(6\\) times \\(n\\), so the terms are \\(6 × 1 = 6\\), \\(6 × 2 = 12\\) and so on.",
        "misconceptionId": "G6-WRONGOP:d21-B"
      },
      {
        "text": "\\(6\\), \\(12\\), \\(18\\), \\(24\\), …",
        "correct": true,
        "feedback": "Correct. Put \\(n = 1\\), \\(2\\), \\(3\\), \\(4\\) into \\(6n\\): \\(6 × 1 = 6\\), \\(6 × 2 = 12\\), \\(6 × 3 = 18\\), \\(6 × 4 = 24\\)."
      },
      {
        "text": "\\(1\\), \\(7\\), \\(13\\), \\(19\\), …",
        "correct": false,
        "feedback": "Chose \\(1\\), \\(7\\), \\(13\\), \\(19\\), …. Started at \\(1\\) and counted on in steps of \\(6\\); the rule \\(6n\\) gives \\(6 × 1 = 6\\) as the first term, not \\(1\\).",
        "misconceptionId": "G6-COUNT:d21-D"
      }
    ],
    "backward": "6Ps4 from earlier years covers listing terms in order, extended here beyond that to matching a rule to its list.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-OTHER:d21-A",
        "description": "Chose \\(0\\), \\(6\\), \\(12\\), \\(18\\), …",
        "rootCause": "Not Yet Grouped (Grade 6) — Started the positions at \\(0\\), so the first term was \\(6 × 0 = 0\\); positions start at \\(1\\), so the first term is \\(6 × 1 = 6\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G6-WRONGOP:d21-B",
        "description": "Chose \\(7\\), \\(8\\), \\(9\\), \\(10\\), …",
        "rootCause": "Wrong Operation Substituted — Read \\(6n\\) as \\(n + 6\\) and added \\(6\\) to each position, \\(1 + 6 = 7\\); \\(6n\\) means \\(6\\) times \\(n\\), so the terms are \\(6 × 1 = 6\\), \\(6 × 2 = 12\\) and so on.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G6-COUNT:d21-D",
        "description": "Chose \\(1\\), \\(7\\), \\(13\\), \\(19\\), …",
        "rootCause": "Counting Off-By-One — Started at \\(1\\) and counted on in steps of \\(6\\); the rule \\(6n\\) gives \\(6 × 1 = 6\\) as the first term, not \\(1\\).",
        "remediation": "Count with a small case first and decide whether the end points are included."
      }
    ]
  },
  {
    "itemId": "d22",
    "order": 22,
    "cluster": "C5",
    "clusterName": "Coordinates, straight-line graphs and rates",
    "question": "Which pair is in the table for \\(y = 3x\\)?",
    "options": [
      {
        "text": "(\\(9\\), \\(3\\))",
        "correct": false,
        "feedback": "Chose (\\(9\\), \\(3\\)). Swapped the numbers so that \\(9\\) is \\(x\\) and \\(3\\) is \\(y\\); a pair lists \\(x\\) first, and \\(3 × 3 = 9\\) gives (\\(3\\), \\(9\\)).",
        "misconceptionId": "G6-SWAP:d22-A"
      },
      {
        "text": "(\\(3\\), \\(6\\))",
        "correct": false,
        "feedback": "Chose (\\(3\\), \\(6\\)). Added \\(3\\) to \\(x\\) instead of multiplying: \\(3 + 3 = 6\\), which is \\(y = x + 3\\); the rule is \\(y = 3x\\), so \\(y = 3 × 3 = 9\\).",
        "misconceptionId": "G6-OPSWAP:d22-B"
      },
      {
        "text": "(\\(3\\), \\(1\\))",
        "correct": false,
        "feedback": "Chose (\\(3\\), \\(1\\)). Divided \\(x\\) by \\(3\\), \\(3 ÷ 3 = 1\\), instead of multiplying by it; \\(y = 3x\\) means \\(y = 3 × 3 = 9\\).",
        "misconceptionId": "G6-OPSWAP:d22-C"
      },
      {
        "text": "(\\(3\\), \\(9\\))",
        "correct": true,
        "feedback": "Correct. For \\(x = 3\\) the rule gives \\(y = 3 × 3 = 9\\), so (\\(3\\), \\(9\\)) is in the table."
      }
    ],
    "backward": "6Ps4 from earlier years covers using ordered lists and tables, extended here beyond that to the pairs a rule gives.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-SWAP:d22-A",
        "description": "Chose (\\(9\\), \\(3\\))",
        "rootCause": "Values Swapped (Order Confused) — Swapped the numbers so that \\(9\\) is \\(x\\) and \\(3\\) is \\(y\\); a pair lists \\(x\\) first, and \\(3 × 3 = 9\\) gives (\\(3\\), \\(9\\)).",
        "remediation": "Label each value before using it, and check it goes in the right place in the formula or answer."
      },
      {
        "misconceptionId": "G6-OPSWAP:d22-B",
        "description": "Chose (\\(3\\), \\(6\\))",
        "rootCause": "Wrong Operation Substituted — Added \\(3\\) to \\(x\\) instead of multiplying: \\(3 + 3 = 6\\), which is \\(y = x + 3\\); the rule is \\(y = 3x\\), so \\(y = 3 × 3 = 9\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G6-OPSWAP:d22-C",
        "description": "Chose (\\(3\\), \\(1\\))",
        "rootCause": "Wrong Operation Substituted — Divided \\(x\\) by \\(3\\), \\(3 ÷ 3 = 1\\), instead of multiplying by it; \\(y = 3x\\) means \\(y = 3 × 3 = 9\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "d23",
    "order": 23,
    "cluster": "C3",
    "clusterName": "Functions",
    "question": "input → + \\(15\\) gives output \\(6\\). Find the input.",
    "options": [
      {
        "text": "\\(−9\\)",
        "correct": true,
        "feedback": "Correct. Undo + \\(15\\) by taking \\(15\\) from the output: \\(6 − 15 = −9\\), and check: \\(−9 + 15 = 6\\)."
      },
      {
        "text": "\\(21\\)",
        "correct": false,
        "feedback": "Chose \\(21\\). Added \\(15\\) to the output, \\(6 + 15 = 21\\), which runs the machine forward instead of undoing it; undoing + \\(15\\) means \\(6 − 15 = −9\\).",
        "misconceptionId": "G6-REARRANGE:d23-B"
      },
      {
        "text": "\\(9\\)",
        "correct": false,
        "feedback": "Chose \\(9\\). Took \\(6\\) from \\(15\\), \\(15 − 6 = 9\\), and lost the minus sign; taking \\(15\\) from \\(6\\) goes below zero: \\(6 − 15 = −9\\).",
        "misconceptionId": "G6-SIGN:d23-C"
      },
      {
        "text": "\\(6\\)",
        "correct": false,
        "feedback": "Chose \\(6\\). Gave the output back as the input; the input is the number before + \\(15\\), so \\(6 − 15 = −9\\).",
        "misconceptionId": "G6-OTHER:d23-D"
      }
    ],
    "backward": "No Stage 6 source covers a function machine, so this is new in this chapter; negative numbers are from Chapter 2 of this grade.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-REARRANGE:d23-B",
        "description": "Chose \\(21\\)",
        "rootCause": "Inverse Operations Applied in Wrong Order — Added \\(15\\) to the output, \\(6 + 15 = 21\\), which runs the machine forward instead of undoing it; undoing + \\(15\\) means \\(6 − 15 = −9\\).",
        "remediation": "To change the subject, undo the operations in reverse order, doing the same to both sides each time."
      },
      {
        "misconceptionId": "G6-SIGN:d23-C",
        "description": "Chose \\(9\\)",
        "rootCause": "Sign Error (Negative Numbers) — Took \\(6\\) from \\(15\\), \\(15 − 6 = 9\\), and lost the minus sign; taking \\(15\\) from \\(6\\) goes below zero: \\(6 − 15 = −9\\).",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G6-OTHER:d23-D",
        "description": "Chose \\(6\\)",
        "rootCause": "Not Yet Grouped (Grade 6) — Gave the output back as the input; the input is the number before + \\(15\\), so \\(6 − 15 = −9\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "d24",
    "order": 24,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "True or false: the 6th term of \\(5n\\) is \\(11\\)?",
    "options": [
      {
        "text": "True, because \\(5 + 6 = 11\\).",
        "correct": false,
        "feedback": "Chose True, because \\(5 + 6 = 11\\). Added the \\(5\\) and the \\(6\\) as if \\(5n\\) meant \\(5\\) plus \\(n\\); \\(5n\\) is \\(5\\) times \\(n\\), so the 6th term is \\(5 × 6 = 30\\).",
        "misconceptionId": "G6-WRONGOP:d24-A"
      },
      {
        "text": "False, the 6th term is \\(30\\).",
        "correct": true,
        "feedback": "Correct. \\(5n\\) is \\(5\\) times \\(n\\), so the 6th term is \\(5 × 6 = 30\\), not \\(11\\), and the claim is false."
      },
      {
        "text": "False, the 6th term is \\(56\\).",
        "correct": false,
        "feedback": "Chose False, the 6th term is \\(56\\). Wrote the \\(5\\) and the \\(6\\) side by side as \\(56\\); \\(5n\\) is a product, so the 6th term is \\(5 × 6 = 30\\).",
        "misconceptionId": "G6-OTHER:d24-C"
      },
      {
        "text": "False, the 6th term is \\(25\\).",
        "correct": false,
        "feedback": "Chose False, the 6th term is \\(25\\). Multiplied \\(5\\) by \\(5\\), using the coefficient where the position \\(6\\) belongs; the 6th term is \\(5 × 6 = 30\\).",
        "misconceptionId": "G6-TABLES:d24-D"
      }
    ],
    "backward": "New in this chapter; no Stage 6 source covers judging a claim about a term of a rule in letters.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-WRONGOP:d24-A",
        "description": "Chose True, because \\(5 + 6 = 11\\).",
        "rootCause": "Wrong Operation Substituted — Added the \\(5\\) and the \\(6\\) as if \\(5n\\) meant \\(5\\) plus \\(n\\); \\(5n\\) is \\(5\\) times \\(n\\), so the 6th term is \\(5 × 6 = 30\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G6-OTHER:d24-C",
        "description": "Chose False, the 6th term is \\(56\\).",
        "rootCause": "Not Yet Grouped (Grade 6) — Wrote the \\(5\\) and the \\(6\\) side by side as \\(56\\); \\(5n\\) is a product, so the 6th term is \\(5 × 6 = 30\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G6-TABLES:d24-D",
        "description": "Chose False, the 6th term is \\(25\\).",
        "rootCause": "Times-Table Fact Recalled Wrongly (Calculation Slip) — Multiplied \\(5\\) by \\(5\\), using the coefficient where the position \\(6\\) belongs; the 6th term is \\(5 × 6 = 30\\).",
        "remediation": "Say the table fact slowly or count up in the table, then check it with the inverse."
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
    "question": "Patterns use \\(3\\), \\(7\\), \\(11\\), \\(15\\) tiles. How many in Pattern \\(5\\)?",
    "options": [
      {
        "text": "\\(23\\)",
        "correct": false,
        "feedback": "Chose \\(23\\). Added the step twice to \\(15\\), \\(15 + 4 + 4 = 23\\), which is one step too many; Pattern \\(5\\) is one step on, \\(15 + 4 = 19\\).",
        "misconceptionId": "G6-STEPCOUNT:r1-A"
      },
      {
        "text": "\\(18\\)",
        "correct": false,
        "feedback": "Chose \\(18\\). Added the first count \\(3\\) to \\(15\\), \\(15 + 3 = 18\\), taking \\(3\\) for the step; the step is \\(7 − 3 = 4\\).",
        "misconceptionId": "G6-MULTIPLES:r1-B"
      },
      {
        "text": "\\(26\\)",
        "correct": false,
        "feedback": "Chose \\(26\\). Added the last two counts, \\(11 + 15 = 26\\), and gave the total as the next count; the next count is one step on, \\(15 + 4 = 19\\).",
        "misconceptionId": "G6-MULTIPLES:r1-C"
      },
      {
        "text": "\\(19\\)",
        "correct": true,
        "feedback": "Correct. The counts rise by \\(7 − 3 = 4\\) each time, so Pattern \\(5\\) uses \\(15 + 4 = 19\\) tiles."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the next count in a pattern.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-STEPCOUNT:r1-A",
        "description": "Chose \\(23\\)",
        "rootCause": "Counting Pattern Step Misapplied — Added the step twice to \\(15\\), \\(15 + 4 + 4 = 23\\), which is one step too many; Pattern \\(5\\) is one step on, \\(15 + 4 = 19\\).",
        "remediation": "Find the size of one step, check the direction (up or down), and count the steps one at a time."
      },
      {
        "misconceptionId": "G6-MULTIPLES:r1-B",
        "description": "Chose \\(18\\)",
        "rootCause": "Multiple Missed When Counting in a Table — Added the first count \\(3\\) to \\(15\\), \\(15 + 3 = 18\\), taking \\(3\\) for the step; the step is \\(7 − 3 = 4\\).",
        "remediation": "Count in the table from the start (8, 16, 24 …) and check the number is actually said."
      },
      {
        "misconceptionId": "G6-MULTIPLES:r1-C",
        "description": "Chose \\(26\\)",
        "rootCause": "Multiple Missed When Counting in a Table — Added the last two counts, \\(11 + 15 = 26\\), and gave the total as the next count; the next count is one step on, \\(15 + 4 = 19\\).",
        "remediation": "Count in the table from the start (8, 16, 24 …) and check the number is actually said."
      }
    ]
  },
  {
    "itemId": "r2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Words and functions in two variables",
    "question": "Which sentence fits \\(y = 9x\\)?",
    "options": [
      {
        "text": "\\(x\\) is \\(9\\) times \\(y\\)",
        "correct": false,
        "feedback": "Chose \\(x\\) is \\(9\\) times \\(y\\). Swapped the two letters, so \\(x\\) became the one multiplied; in \\(y = 9x\\) it is \\(y\\) that is \\(9\\) times \\(x\\), and \\(x = 2\\) gives \\(y = 18\\).",
        "misconceptionId": "G6-SWAP:r2-A"
      },
      {
        "text": "\\(y\\) is \\(9\\) times \\(x\\)",
        "correct": true,
        "feedback": "Correct. \\(y = 9x\\) says \\(y\\) is \\(9\\) times \\(x\\), so \\(x = 2\\) gives \\(y = 18\\)."
      },
      {
        "text": "\\(y\\) is always \\(9\\), whatever \\(x\\) is",
        "correct": false,
        "feedback": "Chose \\(y\\) is always \\(9\\), whatever \\(x\\) is. Took the \\(9\\) as the value of \\(y\\) and left \\(x\\) out; \\(y = 9x\\) changes with \\(x\\), so \\(x = 2\\) gives \\(y = 18\\) and \\(x = 3\\) gives \\(y = 27\\).",
        "misconceptionId": "G6-OTHER:r2-C"
      },
      {
        "text": "\\(y\\) is \\(9\\) with \\(x\\) written beside it, such as \\(95\\)",
        "correct": false,
        "feedback": "Chose \\(y\\) is \\(9\\) with \\(x\\) written beside it, such as \\(95\\). Joined the \\(9\\) and the letter as digits in one numeral; \\(9x\\) means \\(9\\) times \\(x\\), so \\(x = 5\\) gives \\(y = 45\\) and not \\(95\\).",
        "misconceptionId": "G6-WRONGOP:r2-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for reading a rule as a situation.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-SWAP:r2-A",
        "description": "Chose \\(x\\) is \\(9\\) times \\(y\\)",
        "rootCause": "Values Swapped (Order Confused) — Swapped the two letters, so \\(x\\) became the one multiplied; in \\(y = 9x\\) it is \\(y\\) that is \\(9\\) times \\(x\\), and \\(x = 2\\) gives \\(y = 18\\).",
        "remediation": "Label each value before using it, and check it goes in the right place in the formula or answer."
      },
      {
        "misconceptionId": "G6-OTHER:r2-C",
        "description": "Chose \\(y\\) is always \\(9\\), whatever \\(x\\) is",
        "rootCause": "Not Yet Grouped (Grade 6) — Took the \\(9\\) as the value of \\(y\\) and left \\(x\\) out; \\(y = 9x\\) changes with \\(x\\), so \\(x = 2\\) gives \\(y = 18\\) and \\(x = 3\\) gives \\(y = 27\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G6-WRONGOP:r2-D",
        "description": "Chose \\(y\\) is \\(9\\) with \\(x\\) written beside it, such as \\(95\\)",
        "rootCause": "Wrong Operation Substituted — Joined the \\(9\\) and the letter as digits in one numeral; \\(9x\\) means \\(9\\) times \\(x\\), so \\(x = 5\\) gives \\(y = 45\\) and not \\(95\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "r3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "The nth term",
    "question": "Which list shows the first four terms of \\(n + 9\\)?",
    "options": [
      {
        "text": "\\(10\\), \\(11\\), \\(12\\), \\(13\\)",
        "correct": true,
        "feedback": "Correct. \\(n = 1\\), \\(2\\), \\(3\\), \\(4\\) give \\(1 + 9 = 10\\), \\(2 + 9 = 11\\), \\(3 + 9 = 12\\), \\(4 + 9 = 13\\)."
      },
      {
        "text": "\\(9\\), \\(18\\), \\(27\\), \\(36\\)",
        "correct": false,
        "feedback": "Chose \\(9\\), \\(18\\), \\(27\\), \\(36\\). Multiplied each position by \\(9\\) as though \\(n + 9\\) meant \\(9n\\); \\(n + 9\\) adds \\(9\\) to the position, so the terms are \\(10\\), \\(11\\), \\(12\\), \\(13\\).",
        "misconceptionId": "G6-WRONGOP:r3-B"
      },
      {
        "text": "\\(9\\), \\(10\\), \\(11\\), \\(12\\)",
        "correct": false,
        "feedback": "Chose \\(9\\), \\(10\\), \\(11\\), \\(12\\). Started the positions at \\(0\\), so \\(n = 0\\) gave the first term \\(0 + 9 = 9\\); positions start at \\(1\\), and \\(n = 1\\) gives \\(1 + 9 = 10\\).",
        "misconceptionId": "G6-OTHER:r3-C"
      },
      {
        "text": "\\(10\\), \\(20\\), \\(30\\), \\(40\\)",
        "correct": false,
        "feedback": "Chose \\(10\\), \\(20\\), \\(30\\), \\(40\\). Found the first term \\(1 + 9 = 10\\) and then multiplied it by each position; the rule adds \\(9\\) to each position, so the terms are \\(10\\), \\(11\\), \\(12\\), \\(13\\).",
        "misconceptionId": "G6-WRONGOP:r3-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for matching a rule to its list.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-WRONGOP:r3-B",
        "description": "Chose \\(9\\), \\(18\\), \\(27\\), \\(36\\)",
        "rootCause": "Wrong Operation Substituted — Multiplied each position by \\(9\\) as though \\(n + 9\\) meant \\(9n\\); \\(n + 9\\) adds \\(9\\) to the position, so the terms are \\(10\\), \\(11\\), \\(12\\), \\(13\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G6-OTHER:r3-C",
        "description": "Chose \\(9\\), \\(10\\), \\(11\\), \\(12\\)",
        "rootCause": "Not Yet Grouped (Grade 6) — Started the positions at \\(0\\), so \\(n = 0\\) gave the first term \\(0 + 9 = 9\\); positions start at \\(1\\), and \\(n = 1\\) gives \\(1 + 9 = 10\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G6-WRONGOP:r3-D",
        "description": "Chose \\(10\\), \\(20\\), \\(30\\), \\(40\\)",
        "rootCause": "Wrong Operation Substituted — Found the first term \\(1 + 9 = 10\\) and then multiplied it by each position; the rule adds \\(9\\) to each position, so the terms are \\(10\\), \\(11\\), \\(12\\), \\(13\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "r4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Coordinates, straight-line graphs and rates",
    "question": "Rule \\(y = 5x\\). What pair has \\(x = 2\\)?",
    "options": [
      {
        "text": "(\\(10\\), \\(2\\))",
        "correct": false,
        "feedback": "Chose (\\(10\\), \\(2\\)). Swapped the numbers so that \\(y\\) comes first; \\(x\\) goes first, so the pair is (\\(2\\), \\(10\\)).",
        "misconceptionId": "G6-SWAP:r4-A"
      },
      {
        "text": "(\\(2\\), \\(5\\))",
        "correct": false,
        "feedback": "Chose (\\(2\\), \\(5\\)). Wrote the \\(5\\) from the rule as the \\(y\\)-value and left out the multiplying; \\(y = 5 × 2 = 10\\).",
        "misconceptionId": "G6-INCOMPLETE:r4-B"
      },
      {
        "text": "(\\(2\\), \\(10\\))",
        "correct": true,
        "feedback": "Correct. For \\(x = 2\\) the rule gives \\(y = 5 × 2 = 10\\), so the pair is (\\(2\\), \\(10\\))."
      },
      {
        "text": "(\\(2\\), \\(3\\))",
        "correct": false,
        "feedback": "Chose (\\(2\\), \\(3\\)). Subtracted \\(2\\) from \\(5\\), \\(5 − 2 = 3\\), instead of multiplying them; \\(5x\\) means \\(5 × 2 = 10\\).",
        "misconceptionId": "G6-OPSWAP:r4-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the pair a rule \\(y\\) = mx gives.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-SWAP:r4-A",
        "description": "Chose (\\(10\\), \\(2\\))",
        "rootCause": "Values Swapped (Order Confused) — Swapped the numbers so that \\(y\\) comes first; \\(x\\) goes first, so the pair is (\\(2\\), \\(10\\)).",
        "remediation": "Label each value before using it, and check it goes in the right place in the formula or answer."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:r4-B",
        "description": "Chose (\\(2\\), \\(5\\))",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Wrote the \\(5\\) from the rule as the \\(y\\)-value and left out the multiplying; \\(y = 5 × 2 = 10\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G6-OPSWAP:r4-D",
        "description": "Chose (\\(2\\), \\(3\\))",
        "rootCause": "Wrong Operation Substituted — Subtracted \\(2\\) from \\(5\\), \\(5 − 2 = 3\\), instead of multiplying them; \\(5x\\) means \\(5 × 2 = 10\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "r5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Functions",
    "question": "input → + \\(18\\) maps ☐ to \\(3\\). Find the missing input.",
    "options": [
      {
        "text": "\\(21\\)",
        "correct": false,
        "feedback": "Chose \\(21\\). Added \\(18\\) to the \\(3\\), \\(3 + 18 = 21\\), which runs the machine forward; undoing + \\(18\\) means \\(3 − 18 = −15\\).",
        "misconceptionId": "G6-REARRANGE:r5-A"
      },
      {
        "text": "\\(−15\\)",
        "correct": true,
        "feedback": "Correct. Undo + \\(18\\) by taking \\(18\\) from the output: \\(3 − 18 = −15\\), and check: \\(−15 + 18 = 3\\)."
      },
      {
        "text": "\\(−21\\)",
        "correct": false,
        "feedback": "Chose \\(−21\\). Added \\(18\\) and \\(3\\) to get \\(21\\), \\(18 + 3 = 21\\), and put a minus sign in front; the sign belongs on the result of \\(3 − 18 = −15\\).",
        "misconceptionId": "G6-SIGN:r5-C"
      },
      {
        "text": "\\(−18\\)",
        "correct": false,
        "feedback": "Chose \\(−18\\). Wrote the opposite of the step, \\(−18\\), as the answer without using the output \\(3\\); the input is \\(3 − 18 = −15\\).",
        "misconceptionId": "G6-INCOMPLETE:r5-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for undoing + \\(15\\) when the input is below zero.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-REARRANGE:r5-A",
        "description": "Chose \\(21\\)",
        "rootCause": "Inverse Operations Applied in Wrong Order — Added \\(18\\) to the \\(3\\), \\(3 + 18 = 21\\), which runs the machine forward; undoing + \\(18\\) means \\(3 − 18 = −15\\).",
        "remediation": "To change the subject, undo the operations in reverse order, doing the same to both sides each time."
      },
      {
        "misconceptionId": "G6-SIGN:r5-C",
        "description": "Chose \\(−21\\)",
        "rootCause": "Sign Error (Negative Numbers) — Added \\(18\\) and \\(3\\) to get \\(21\\), \\(18 + 3 = 21\\), and put a minus sign in front; the sign belongs on the result of \\(3 − 18 = −15\\).",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:r5-D",
        "description": "Chose \\(−18\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Wrote the opposite of the step, \\(−18\\), as the answer without using the output \\(3\\); the input is \\(3 − 18 = −15\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "r6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "True or false: when \\(x = 5\\) in \\(y = 3x\\), \\(y = 8\\)?",
    "options": [
      {
        "text": "True, because \\(3 + 5 = 8\\).",
        "correct": false,
        "feedback": "Chose True, because \\(3 + 5 = 8\\). Added \\(3\\) and \\(5\\) instead of multiplying them, reading \\(3x\\) as \\(3\\) plus \\(x\\); \\(3x\\) is \\(3\\) times \\(x\\), so \\(y = 3 × 5 = 15\\).",
        "misconceptionId": "G6-OPSWAP:r6-A"
      },
      {
        "text": "False, \\(y = 2\\).",
        "correct": false,
        "feedback": "Chose False, \\(y = 2\\). Subtracted \\(3\\) from \\(5\\) to correct the claim, but \\(3x\\) is a product; \\(y = 3 × 5 = 15\\).",
        "misconceptionId": "G6-COUNTEREX:r6-B"
      },
      {
        "text": "False, \\(y = 18\\).",
        "correct": false,
        "feedback": "Chose False, \\(y = 18\\). Counted on in threes six times instead of five, so \\(6 × 3 = 18\\); five threes make \\(5 × 3 = 15\\).",
        "misconceptionId": "G6-COUNT:r6-C"
      },
      {
        "text": "False, \\(y = 15\\).",
        "correct": true,
        "feedback": "Correct. \\(3x\\) means \\(3\\) times \\(x\\), so \\(y = 3 × 5 = 15\\), not \\(8\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for correcting a false claim about a value.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-OPSWAP:r6-A",
        "description": "Chose True, because \\(3 + 5 = 8\\).",
        "rootCause": "Wrong Operation Substituted — Added \\(3\\) and \\(5\\) instead of multiplying them, reading \\(3x\\) as \\(3\\) plus \\(x\\); \\(3x\\) is \\(3\\) times \\(x\\), so \\(y = 3 × 5 = 15\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G6-COUNTEREX:r6-B",
        "description": "Chose False, \\(y = 2\\).",
        "rootCause": "Claim Accepted Without Checking It — Subtracted \\(3\\) from \\(5\\) to correct the claim, but \\(3x\\) is a product; \\(y = 3 × 5 = 15\\).",
        "remediation": "To show a claim is wrong, find one number that fits the start of the claim but breaks the end of it."
      },
      {
        "misconceptionId": "G6-COUNT:r6-C",
        "description": "Chose False, \\(y = 18\\).",
        "rootCause": "Counting Off-By-One — Counted on in threes six times instead of five, so \\(6 × 3 = 18\\); five threes make \\(5 × 3 = 15\\).",
        "remediation": "Count with a small case first and decide whether the end points are included."
      }
    ]
  },
  {
    "itemId": "r7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Sequences and term-to-term rules",
    "question": "Which rule fits \\(7\\), \\(2\\), \\(−3\\), \\(−8\\), …?",
    "options": [
      {
        "text": "subtract \\(1\\)",
        "correct": false,
        "feedback": "Chose subtract \\(1\\). Dropped the minus sign on \\(−3\\) and took \\(3 − 2 = 1\\) as the gap; the true gap is \\(2 − (−3) = 5\\).",
        "misconceptionId": "G6-SIGN:r7-A"
      },
      {
        "text": "add \\(5\\)",
        "correct": false,
        "feedback": "Chose add \\(5\\). Took the size of the gap, \\(7 − 2 = 5\\), and read it as an increase; the terms fall, so the rule is subtract \\(5\\).",
        "misconceptionId": "G6-RULE:r7-B"
      },
      {
        "text": "subtract \\(5\\)",
        "correct": true,
        "feedback": "Correct. Each term is \\(5\\) less than the one before: \\(7 − 2 = 5\\), \\(2 − (−3) = 5\\) and \\(−3 − (−8) = 5\\)."
      },
      {
        "text": "subtract \\(9\\)",
        "correct": false,
        "feedback": "Chose subtract \\(9\\). Added the first two terms, \\(7 + 2 = 9\\), and used the total as the step; the step is the gap \\(7 − 2 = 5\\).",
        "misconceptionId": "G6-RULE:r7-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for naming the term-to-term rule.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-SIGN:r7-A",
        "description": "Chose subtract \\(1\\)",
        "rootCause": "Sign Error (Negative Numbers) — Dropped the minus sign on \\(−3\\) and took \\(3 − 2 = 1\\) as the gap; the true gap is \\(2 − (−3) = 5\\).",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G6-RULE:r7-B",
        "description": "Chose add \\(5\\)",
        "rootCause": "Sequence Rule Misread — Took the size of the gap, \\(7 − 2 = 5\\), and read it as an increase; the terms fall, so the rule is subtract \\(5\\).",
        "remediation": "Check the gaps between terms: equal gaps mean add or subtract the same number; growing or shrinking gaps may mean multiply or divide."
      },
      {
        "misconceptionId": "G6-RULE:r7-D",
        "description": "Chose subtract \\(9\\)",
        "rootCause": "Sequence Rule Misread — Added the first two terms, \\(7 + 2 = 9\\), and used the total as the step; the step is the gap \\(7 − 2 = 5\\).",
        "remediation": "Check the gaps between terms: equal gaps mean add or subtract the same number; growing or shrinking gaps may mean multiply or divide."
      }
    ]
  },
  {
    "itemId": "r8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Words and functions in two variables",
    "question": "Distance \\(y\\) km, time \\(x\\) hours: \\(y = 45x\\). What is \\(x\\)?",
    "options": [
      {
        "text": "the hours travelled",
        "correct": true,
        "feedback": "Correct. In \\(y = 45x\\) the distance \\(y\\) is \\(45\\) times \\(x\\), so \\(x\\) is the number of hours travelled."
      },
      {
        "text": "the km covered",
        "correct": false,
        "feedback": "Chose the km covered. Read \\(x\\) as the output; the km covered is \\(y\\), and \\(x\\) is the hours that go into the rule.",
        "misconceptionId": "G6-RULE:r8-B"
      },
      {
        "text": "the km covered in \\(1\\) hour",
        "correct": false,
        "feedback": "Chose the km covered in \\(1\\) hour. Took \\(x\\) for the speed; the \\(45\\) is the km in \\(1\\) hour, since \\(x = 1\\) gives \\(y = 45\\), while \\(x\\) counts the hours.",
        "misconceptionId": "G6-COUNT:r8-C"
      },
      {
        "text": "the number \\(45\\)",
        "correct": false,
        "feedback": "Chose the number \\(45\\). Read \\(x\\) as the numeral written beside it; \\(x\\) is a letter that can hold any number of hours, and \\(45\\) never changes.",
        "misconceptionId": "G6-TIME:r8-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for saying what the letter and the number mean.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-RULE:r8-B",
        "description": "Chose the km covered",
        "rootCause": "Sequence Rule Misread — Read \\(x\\) as the output; the km covered is \\(y\\), and \\(x\\) is the hours that go into the rule.",
        "remediation": "Check the gaps between terms: equal gaps mean add or subtract the same number; growing or shrinking gaps may mean multiply or divide."
      },
      {
        "misconceptionId": "G6-COUNT:r8-C",
        "description": "Chose the km covered in \\(1\\) hour",
        "rootCause": "Counting Off-By-One — Took \\(x\\) for the speed; the \\(45\\) is the km in \\(1\\) hour, since \\(x = 1\\) gives \\(y = 45\\), while \\(x\\) counts the hours.",
        "remediation": "Count with a small case first and decide whether the end points are included."
      },
      {
        "misconceptionId": "G6-TIME:r8-D",
        "description": "Chose the number \\(45\\)",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — Read \\(x\\) as the numeral written beside it; \\(x\\) is a letter that can hold any number of hours, and \\(45\\) never changes.",
        "remediation": "An hour has 60 minutes, not 100; for time zones add or subtract the difference and say which clock the answer uses."
      }
    ]
  },
  {
    "itemId": "r9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "The nth term",
    "question": "A sequence begins \\(5\\), \\(10\\), \\(15\\), \\(20\\), …. Which nth term fits?",
    "options": [
      {
        "text": "\\(5n + 5\\)",
        "correct": false,
        "feedback": "Chose \\(5n + 5\\). Added the first term to the first \\(n\\) steps of \\(5\\), as \\(5 + 5n\\); at \\(n = 1\\) this gives \\(5 × 1 + 5 = 10\\), not \\(5\\), so the rule is \\(5n\\).",
        "misconceptionId": "G6-RULE:r9-A"
      },
      {
        "text": "\\(n + 5\\)",
        "correct": false,
        "feedback": "Chose \\(n + 5\\). Read the step add \\(5\\) as the nth term; \\(n + 5\\) would give \\(6\\), \\(7\\), \\(8\\), not \\(5\\), \\(10\\), \\(15\\), so the rule is \\(5n\\).",
        "misconceptionId": "G6-POSITION:r9-B"
      },
      {
        "text": "\\(5n\\)",
        "correct": true,
        "feedback": "Correct. Each term is \\(5\\) more than the one before, and \\(5 × 1 = 5\\), \\(5 × 2 = 10\\), \\(5 × 3 = 15\\), \\(5 × 4 = 20\\) fit the terms."
      },
      {
        "text": "\\(5n − 5\\)",
        "correct": false,
        "feedback": "Chose \\(5n − 5\\). Used \\(n − 1\\) steps of \\(5\\) and left out the first term; at \\(n = 1\\) this gives \\(5 × 1 − 5 = 0\\), not \\(5\\), so the rule is \\(5n\\).",
        "misconceptionId": "G6-INCOMPLETE:r9-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the nth term of a list of multiples.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-RULE:r9-A",
        "description": "Chose \\(5n + 5\\)",
        "rootCause": "Sequence Rule Misread — Added the first term to the first \\(n\\) steps of \\(5\\), as \\(5 + 5n\\); at \\(n = 1\\) this gives \\(5 × 1 + 5 = 10\\), not \\(5\\), so the rule is \\(5n\\).",
        "remediation": "Check the gaps between terms: equal gaps mean add or subtract the same number; growing or shrinking gaps may mean multiply or divide."
      },
      {
        "misconceptionId": "G6-POSITION:r9-B",
        "description": "Chose \\(n + 5\\)",
        "rootCause": "Position and Value Mixed Up (Nth Rule) — Read the step add \\(5\\) as the nth term; \\(n + 5\\) would give \\(6\\), \\(7\\), \\(8\\), not \\(5\\), \\(10\\), \\(15\\), so the rule is \\(5n\\).",
        "remediation": "The position n says where a term is; the term is its value. To find which term has a value, solve the nth-term rule for n, and check by substituting."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:r9-D",
        "description": "Chose \\(5n − 5\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Used \\(n − 1\\) steps of \\(5\\) and left out the first term; at \\(n = 1\\) this gives \\(5 × 1 − 5 = 0\\), not \\(5\\), so the rule is \\(5n\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "r10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Coordinates, straight-line graphs and rates",
    "question": "The rule is \\(y = x + 5\\). Which pair has \\(x = 3\\)?",
    "options": [
      {
        "text": "(\\(8\\), \\(3\\))",
        "correct": false,
        "feedback": "Chose (\\(8\\), \\(3\\)). Swapped the numbers, putting \\(y\\) first; \\(x\\) comes first, so with \\(x = 3\\) the pair is (\\(3\\), \\(8\\)).",
        "misconceptionId": "G6-SWAP:r10-A"
      },
      {
        "text": "(\\(3\\), \\(8\\))",
        "correct": true,
        "feedback": "Correct. For \\(x = 3\\) the rule gives \\(y = 3 + 5 = 8\\), so the pair is (\\(3\\), \\(8\\))."
      },
      {
        "text": "(\\(8\\), \\(8\\))",
        "correct": false,
        "feedback": "Chose (\\(8\\), \\(8\\)). Added \\(3\\) and \\(5\\) to get \\(8\\) and used it for both numbers; \\(x\\) stays \\(3\\), so the pair is (\\(3\\), \\(8\\)).",
        "misconceptionId": "G6-PAIRS:r10-C"
      },
      {
        "text": "(\\(3\\), \\(5\\))",
        "correct": false,
        "feedback": "Chose (\\(3\\), \\(5\\)). Wrote the \\(5\\) from the rule as \\(y\\) without adding it to \\(x\\); \\(y = 3 + 5 = 8\\).",
        "misconceptionId": "G6-INCOMPLETE:r10-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the pair a rule \\(y = x + c\\) gives.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-SWAP:r10-A",
        "description": "Chose (\\(8\\), \\(3\\))",
        "rootCause": "Values Swapped (Order Confused) — Swapped the numbers, putting \\(y\\) first; \\(x\\) comes first, so with \\(x = 3\\) the pair is (\\(3\\), \\(8\\)).",
        "remediation": "Label each value before using it, and check it goes in the right place in the formula or answer."
      },
      {
        "misconceptionId": "G6-PAIRS:r10-C",
        "description": "Chose (\\(8\\), \\(8\\))",
        "rootCause": "Adding in a Good Order Not Used (Method Choice) — Added \\(3\\) and \\(5\\) to get \\(8\\) and used it for both numbers; \\(x\\) stays \\(3\\), so the pair is (\\(3\\), \\(8\\)).",
        "remediation": "Look for numbers that make 10 or 100 together and add those first; pick the method that suits the numbers."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:r10-D",
        "description": "Chose (\\(3\\), \\(5\\))",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Wrote the \\(5\\) from the rule as \\(y\\) without adding it to \\(x\\); \\(y = 3 + 5 = 8\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "r11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Functions",
    "question": "input → + \\(15\\) maps ☐ to \\(74\\). Find the missing input.",
    "options": [
      {
        "text": "\\(64\\)",
        "correct": false,
        "feedback": "Chose \\(64\\). Subtracted just the tens part, \\(74 − 10 = 64\\), and ignored what was left over; the whole step takes \\(15\\), so \\(74 − 15 = 59\\).",
        "misconceptionId": "G6-INCOMPLETE:r11-A"
      },
      {
        "text": "\\(89\\)",
        "correct": false,
        "feedback": "Chose \\(89\\). Added \\(15\\) to the output, \\(74 + 15 = 89\\), which runs the machine forward; undoing + \\(15\\) means \\(74 − 15 = 59\\).",
        "misconceptionId": "G6-REARRANGE:r11-B"
      },
      {
        "text": "\\(69\\)",
        "correct": false,
        "feedback": "Chose \\(69\\). Subtracted only the ones part of the step, \\(74 − 5 = 69\\); the tens part is needed too, so \\(74 − 15 = 59\\).",
        "misconceptionId": "G6-INCOMPLETE:r11-C"
      },
      {
        "text": "\\(59\\)",
        "correct": true,
        "feedback": "Correct. Undo + \\(15\\) by taking \\(15\\) from the output: \\(74 − 15 = 59\\), and check: \\(59 + 15 = 74\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for undoing + \\(8\\).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-INCOMPLETE:r11-A",
        "description": "Chose \\(64\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Subtracted just the tens part, \\(74 − 10 = 64\\), and ignored what was left over; the whole step takes \\(15\\), so \\(74 − 15 = 59\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G6-REARRANGE:r11-B",
        "description": "Chose \\(89\\)",
        "rootCause": "Inverse Operations Applied in Wrong Order — Added \\(15\\) to the output, \\(74 + 15 = 89\\), which runs the machine forward; undoing + \\(15\\) means \\(74 − 15 = 59\\).",
        "remediation": "To change the subject, undo the operations in reverse order, doing the same to both sides each time."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:r11-C",
        "description": "Chose \\(69\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Subtracted only the ones part of the step, \\(74 − 5 = 69\\); the tens part is needed too, so \\(74 − 15 = 59\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "r12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "Is every output of \\(y = 5x\\) odd?",
    "options": [
      {
        "text": "No, because \\(x = 2\\) gives \\(10\\).",
        "correct": true,
        "feedback": "Correct. \\(x = 2\\) gives \\(5 × 2 = 10\\), an even output, so one counterexample shows that not every output is odd."
      },
      {
        "text": "Yes, because \\(x = 1\\) gives \\(5\\) and \\(x = 3\\) gives \\(15\\).",
        "correct": false,
        "feedback": "Chose Yes, because \\(x = 1\\) gives \\(5\\) and \\(x = 3\\) gives \\(15\\). Tried only odd inputs, where \\(5 × 1 = 5\\) and \\(5 × 3 = 15\\) are odd, and then generalised; \\(x = 2\\) gives \\(5 × 2 = 10\\), which is even.",
        "misconceptionId": "G6-ALWAYSTRUE:r12-B"
      },
      {
        "text": "No, because \\(x = 5\\) gives \\(25\\).",
        "correct": false,
        "feedback": "Chose No, because \\(x = 5\\) gives \\(25\\). Gave the right verdict with an output that is odd, which cannot disprove the claim; the output that does is \\(5 × 2 = 10\\).",
        "misconceptionId": "G6-COUNTEREX:r12-C"
      },
      {
        "text": "Yes, because \\(5\\) times any whole number is odd.",
        "correct": false,
        "feedback": "Chose Yes, because \\(5\\) times any whole number is odd. Took an odd multiplier to make every product odd; \\(5 × 2 = 10\\) is even, so the claim fails at \\(x = 2\\).",
        "misconceptionId": "G6-COUNTEREX:r12-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for judging a claim by finding a counterexample.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-ALWAYSTRUE:r12-B",
        "description": "Chose Yes, because \\(x = 1\\) gives \\(5\\) and \\(x = 3\\) gives \\(15\\).",
        "rootCause": "Statement Judged True or False From Too Few Cases (Not Checked) — Tried only odd inputs, where \\(5 × 1 = 5\\) and \\(5 × 3 = 15\\) are odd, and then generalised; \\(x = 2\\) gives \\(5 × 2 = 10\\), which is even.",
        "remediation": "Test several values, including 0, 1 and a negative. One match does not make a statement always true; one failure makes it not always true."
      },
      {
        "misconceptionId": "G6-COUNTEREX:r12-C",
        "description": "Chose No, because \\(x = 5\\) gives \\(25\\).",
        "rootCause": "Claim Accepted Without Checking It — Gave the right verdict with an output that is odd, which cannot disprove the claim; the output that does is \\(5 × 2 = 10\\).",
        "remediation": "To show a claim is wrong, find one number that fits the start of the claim but breaks the end of it."
      },
      {
        "misconceptionId": "G6-COUNTEREX:r12-D",
        "description": "Chose Yes, because \\(5\\) times any whole number is odd.",
        "rootCause": "Claim Accepted Without Checking It — Took an odd multiplier to make every product odd; \\(5 × 2 = 10\\) is even, so the claim fails at \\(x = 2\\).",
        "remediation": "To show a claim is wrong, find one number that fits the start of the claim but breaks the end of it."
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
  title: "Sequences, Functions and Graphs — Core Fluency",
  subtitle: "Grade 6 · Level 1 · Core Fluency",
  description: "Sequences and term-to-term rules, the nth term, functions and function machines, words and rules in two variables, coordinates, straight-line graphs and rates, and synthesis — warm-up, diagnostic, and spaced recheck for core fluency.",
  clusterNames: CLUSTER_NAMES,
  gateReviewHTML: "<p><strong>Warm-up done.</strong> Next comes the diagnostic. It is not a test and it is not timed, so there is no prize for speed. It checks how secure you already are with: number sequences and their rules, the nth term, functions and function machines, words and rules in two variables, ordered pairs and straight-line graphs, and problems that need several of these at once. Write your working on paper before you choose. You do not need a calculator, and you may not use one.</p><p>You will meet all six topics, mixed together. Take your time.</p>",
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
