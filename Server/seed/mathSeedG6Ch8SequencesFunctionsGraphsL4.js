// Sequences, Functions and Graphs — Grade 6, Level 4 (Speed & Strategy).
// Warm-up, diagnostic and spaced recheck items, converted from
// ch08-sequences-functions-graphs-level-4.json (v4 text bank) by seed/tools/convertG6Json.js.
// Run with: node seed/mathSeedG6Ch8SequencesFunctionsGraphsL4.js
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const MathChapter = require('../model/MathChapter');
const MathQuestion = require('../model/MathQuestion');

const GRADE = "grade-6";
const GRADE_LABEL = "Grade 6";
const CHAPTER_SLUG = "ch-8-sequences-functions-graphs";
const CHAPTER_NAME = "Sequences, Functions and Graphs";
const LEVEL = 4;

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
    "tier": "C",
    "question": "Both + \\(3\\) and × \\(2 + 1\\) turn \\(2\\) into \\(5\\). Which fits \\(2\\), \\(5\\), \\(8\\)?",
    "options": [
      {
        "text": "Only + \\(3\\), because \\(5 + 3 = 8\\).",
        "correct": true,
        "feedback": "Correct. \\(2 + 3 = 5\\) and \\(5 + 3 = 8\\) fit, while \\(5 × 2 + 1 = 11\\) does not give \\(8\\)."
      },
      {
        "text": "Only × \\(2 + 1\\), because \\(2 × 2 + 1 = 5\\).",
        "correct": false,
        "feedback": "Chose Only × \\(2 + 1\\), because \\(2 × 2 + 1 = 5\\). Checked the rule on the first step only; \\(5 × 2 + 1 = 11\\), not \\(8\\), so it fails on the third term.",
        "misconceptionId": "G6-INCOMPLETE:w1-B"
      },
      {
        "text": "Both, because both turn \\(2\\) into \\(5\\).",
        "correct": false,
        "feedback": "Chose Both, because both turn \\(2\\) into \\(5\\). Accepted two terms as fixing the rule; the third term separates them, since \\(5 + 3 = 8\\) but \\(5 × 2 + 1 = 11\\).",
        "misconceptionId": "G6-ALWAYSTRUE:w1-C"
      },
      {
        "text": "Neither, because the rule is + \\(7\\).",
        "correct": false,
        "feedback": "Chose Neither, because the rule is + \\(7\\). Added the two terms, \\(2 + 5 = 7\\), and called the total the rule; but \\(2 + 7 = 9\\), not \\(5\\), so + \\(7\\) is not the rule.",
        "misconceptionId": "G6-RULE:w1-D"
      }
    ],
    "retryHint": "Apply each rule to the second term and compare with the third.",
    "backward": "The words term-to-term rule have no Stage 6 source; extended here beyond 6Nn15's continuing a sequence to judging which rule fits.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-INCOMPLETE:w1-B",
        "description": "Chose Only × \\(2 + 1\\), because \\(2 × 2 + 1 = 5\\).",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Checked the rule on the first step only; \\(5 × 2 + 1 = 11\\), not \\(8\\), so it fails on the third term.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G6-ALWAYSTRUE:w1-C",
        "description": "Chose Both, because both turn \\(2\\) into \\(5\\).",
        "rootCause": "Statement Judged True or False From Too Few Cases (Not Checked) — Accepted two terms as fixing the rule; the third term separates them, since \\(5 + 3 = 8\\) but \\(5 × 2 + 1 = 11\\).",
        "remediation": "Test several values, including 0, 1 and a negative. One match does not make a statement always true; one failure makes it not always true."
      },
      {
        "misconceptionId": "G6-RULE:w1-D",
        "description": "Chose Neither, because the rule is + \\(7\\).",
        "rootCause": "Sequence Rule Misread — Added the two terms, \\(2 + 5 = 7\\), and called the total the rule; but \\(2 + 7 = 9\\), not \\(5\\), so + \\(7\\) is not the rule.",
        "remediation": "Check the gaps between terms: equal gaps mean add or subtract the same number; growing or shrinking gaps may mean multiply or divide."
      }
    ]
  },
  {
    "itemId": "w2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Words and functions in two variables",
    "tier": "H",
    "question": "Boxes: \\(x = 1\\), \\(2\\), \\(3\\) gives \\(y = 9\\), \\(18\\), \\(27\\). Find \\(y\\) when \\(x = 7\\).",
    "options": [
      {
        "text": "\\(y = 16\\)",
        "correct": false,
        "feedback": "Chose \\(y = 16\\). Found that \\(y\\) is \\(9\\) times \\(x\\) but then added \\(9\\) to \\(7\\) instead of multiplying; \\(9 × 7 = 63\\).",
        "misconceptionId": "G6-OPSWAP:w2-A"
      },
      {
        "text": "\\(y = 63\\)",
        "correct": true,
        "feedback": "Correct. In every row \\(y ÷ x = 9\\) (\\(9 ÷ 1\\), \\(18 ÷ 2\\), \\(27 ÷ 3\\)), so \\(y = 9x\\) and \\(x = 7\\) gives \\(y = 9 × 7 = 63\\)."
      },
      {
        "text": "\\(y = 54\\)",
        "correct": false,
        "feedback": "Chose \\(y = 54\\). Counted the gaps between \\(x = 1\\) and \\(x = 7\\) as \\(6\\) and multiplied \\(9 × 6 = 54\\); the multiplier applies to \\(x\\) itself, so \\(y = 9 × 7 = 63\\).",
        "misconceptionId": "G6-COUNT:w2-C"
      },
      {
        "text": "\\(y = 15\\)",
        "correct": false,
        "feedback": "Chose \\(y = 15\\). Fitted \\(y = x + 8\\) to the first row, since \\(9 − 1 = 8\\), and added \\(8\\) to \\(7\\); that rule fails the second row, where \\(2 + 8 = 10\\) and not \\(18\\).",
        "misconceptionId": "G6-OTHER:w2-D"
      }
    ],
    "retryHint": "Work out what \\(y\\) is for one \\(x\\), then see what happens to \\(y\\) as \\(x\\) goes up by \\(1\\).",
    "backward": "6Ps4 from earlier years covers reading a table in order, extended here beyond listing to finding the rule behind it.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-OPSWAP:w2-A",
        "description": "Chose \\(y = 16\\)",
        "rootCause": "Wrong Operation Substituted — Found that \\(y\\) is \\(9\\) times \\(x\\) but then added \\(9\\) to \\(7\\) instead of multiplying; \\(9 × 7 = 63\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G6-COUNT:w2-C",
        "description": "Chose \\(y = 54\\)",
        "rootCause": "Counting Off-By-One — Counted the gaps between \\(x = 1\\) and \\(x = 7\\) as \\(6\\) and multiplied \\(9 × 6 = 54\\); the multiplier applies to \\(x\\) itself, so \\(y = 9 × 7 = 63\\).",
        "remediation": "Count with a small case first and decide whether the end points are included."
      },
      {
        "misconceptionId": "G6-OTHER:w2-D",
        "description": "Chose \\(y = 15\\)",
        "rootCause": "Not Yet Grouped (Grade 6) — Fitted \\(y = x + 8\\) to the first row, since \\(9 − 1 = 8\\), and added \\(8\\) to \\(7\\); that rule fails the second row, where \\(2 + 8 = 10\\) and not \\(18\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "w3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "The nth term",
    "tier": "C",
    "question": "Is \\(46\\) a term of \\(3n + 1\\), and why?",
    "options": [
      {
        "text": "No, because \\(46\\) is not in the \\(3\\) times table",
        "correct": false,
        "feedback": "Chose No, because \\(46\\) is not in the \\(3\\) times table. Tested the \\(3\\) times table; the terms are \\(1\\) more than that table, \\(3 × 1 + 1 = 4\\), so the test is \\(46 − 1 = 45\\), which is \\(3 × 15\\).",
        "misconceptionId": "G6-WRONGOP:w3-A"
      },
      {
        "text": "No, because the 46th term is not \\(46\\)",
        "correct": false,
        "feedback": "Chose No, because the 46th term is not \\(46\\). Read \\(46\\) as a position and looked for the 46th term; the question asks whether \\(46\\) is a term, and \\(3 × 15 + 1 = 46\\) shows it is the 15th term.",
        "misconceptionId": "G6-WRONGQ:w3-B"
      },
      {
        "text": "Yes, because \\(46 − 1 = 45\\) and \\(45 ÷ 3 = 15\\)",
        "correct": true,
        "feedback": "Correct. \\(3n + 1 = 46\\) gives \\(3n = 45\\), and \\(45 ÷ 3 = 15\\), a whole number, so \\(46\\) is the 15th term."
      },
      {
        "text": "No, because \\(3n = 46\\) has no whole number answer",
        "correct": false,
        "feedback": "Chose No, because \\(3n = 46\\) has no whole number answer. Ignored the + \\(1\\) and solved \\(3n = 46\\); \\(46 ÷ 3\\) is not a whole number, but the rule is \\(3n + 1\\), so \\(3n = 45\\) and \\(n = 15\\).",
        "misconceptionId": "G6-INCOMPLETE:w3-D"
      }
    ],
    "retryHint": "Ask what you must do to \\(46\\) to undo the rule, and whether a whole position results.",
    "backward": "6Nn15 from earlier years covers recognising and continuing a sequence, extended here beyond that to testing whether a number belongs to an nth term.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-WRONGOP:w3-A",
        "description": "Chose No, because \\(46\\) is not in the \\(3\\) times table",
        "rootCause": "Wrong Operation Substituted — Tested the \\(3\\) times table; the terms are \\(1\\) more than that table, \\(3 × 1 + 1 = 4\\), so the test is \\(46 − 1 = 45\\), which is \\(3 × 15\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G6-WRONGQ:w3-B",
        "description": "Chose No, because the 46th term is not \\(46\\)",
        "rootCause": "Wrong Value Reported — Read \\(46\\) as a position and looked for the 46th term; the question asks whether \\(46\\) is a term, and \\(3 × 15 + 1 = 46\\) shows it is the 15th term.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:w3-D",
        "description": "Chose No, because \\(3n = 46\\) has no whole number answer",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Ignored the + \\(1\\) and solved \\(3n = 46\\); \\(46 ÷ 3\\) is not a whole number, but the rule is \\(3n + 1\\), so \\(3n = 45\\) and \\(n = 15\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "w4",
    "order": 4,
    "cluster": "C4",
    "clusterName": "Words and functions in two variables",
    "tier": "C",
    "question": "Table: \\(x = 3\\) gives \\(y = 10\\) on \\(y = x\\) + ☐. Which number is missing?",
    "options": [
      {
        "text": "\\(13\\)",
        "correct": false,
        "feedback": "Chose \\(13\\). Added the two numbers, \\(10 + 3 = 13\\), instead of finding the gap; \\(3 + 13 = 16\\), not \\(10\\), but \\(3 + 7 = 10\\).",
        "misconceptionId": "G6-WRONGOP:w4-A"
      },
      {
        "text": "\\(30\\)",
        "correct": false,
        "feedback": "Chose \\(30\\). Multiplied the two numbers, \\(10 × 3 = 30\\), although the rule adds; the gap is \\(10 − 3 = 7\\).",
        "misconceptionId": "G6-WRONGOP:w4-B"
      },
      {
        "text": "\\(10\\)",
        "correct": false,
        "feedback": "Chose \\(10\\). Took the \\(y\\)-value as the number to add; \\(3 + 10 = 13\\), not \\(10\\), so the added number is \\(10 − 3 = 7\\).",
        "misconceptionId": "G6-OTHER:w4-C"
      },
      {
        "text": "\\(7\\)",
        "correct": true,
        "feedback": "Correct. The added number is the gap between \\(x\\) and \\(y\\), \\(10 − 3 = 7\\), and \\(3 + 7 = 10\\) checks it."
      }
    ],
    "retryHint": "Ask what must be added to the \\(x\\)-value to reach the \\(y\\)-value.",
    "backward": "6Ps5 from earlier years covers a letter standing for a number, extended here beyond that to finding the missing number in \\(y = x\\) + ☐.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-WRONGOP:w4-A",
        "description": "Chose \\(13\\)",
        "rootCause": "Wrong Operation Substituted — Added the two numbers, \\(10 + 3 = 13\\), instead of finding the gap; \\(3 + 13 = 16\\), not \\(10\\), but \\(3 + 7 = 10\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G6-WRONGOP:w4-B",
        "description": "Chose \\(30\\)",
        "rootCause": "Wrong Operation Substituted — Multiplied the two numbers, \\(10 × 3 = 30\\), although the rule adds; the gap is \\(10 − 3 = 7\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G6-OTHER:w4-C",
        "description": "Chose \\(10\\)",
        "rootCause": "Not Yet Grouped (Grade 6) — Took the \\(y\\)-value as the number to add; \\(3 + 10 = 13\\), not \\(10\\), so the added number is \\(10 − 3 = 7\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "w5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Functions",
    "tier": "C",
    "question": "Pairs (\\(2\\), \\(6\\)), (\\(4\\), \\(6\\)), (\\(2\\), \\(9\\)). Which input breaks the function rule?",
    "options": [
      {
        "text": "None of them",
        "correct": false,
        "feedback": "Chose None of them. Saw the outputs \\(6\\), \\(6\\) and \\(9\\) and found no problem; input \\(2\\) is listed twice with outputs \\(6\\) and \\(9\\), which breaks the rule.",
        "misconceptionId": "G6-RULE:w5-A"
      },
      {
        "text": "Input \\(4\\)",
        "correct": false,
        "feedback": "Chose Input \\(4\\). Pointed at the pair whose output \\(6\\) is shared with another pair; two inputs may share an output, while the break is one input giving two outputs.",
        "misconceptionId": "G6-PAIRS:w5-B"
      },
      {
        "text": "Input \\(6\\)",
        "correct": false,
        "feedback": "Chose Input \\(6\\). Took the output \\(6\\), which appears twice, for an input; \\(6\\) is an output here, and the input that appears twice is \\(2\\).",
        "misconceptionId": "G6-DOUBLE:w5-C"
      },
      {
        "text": "Input \\(2\\)",
        "correct": true,
        "feedback": "Correct. Input \\(2\\) gives both \\(6\\) and \\(9\\), and a function gives each input one output."
      }
    ],
    "retryHint": "Find an input that appears more than once and compare its outputs.",
    "backward": "No Stage 6 source covers a function; this warm-up rehearses the same skill as an earlier diagnostic.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-RULE:w5-A",
        "description": "Chose None of them",
        "rootCause": "Sequence Rule Misread — Saw the outputs \\(6\\), \\(6\\) and \\(9\\) and found no problem; input \\(2\\) is listed twice with outputs \\(6\\) and \\(9\\), which breaks the rule.",
        "remediation": "Check the gaps between terms: equal gaps mean add or subtract the same number; growing or shrinking gaps may mean multiply or divide."
      },
      {
        "misconceptionId": "G6-PAIRS:w5-B",
        "description": "Chose Input \\(4\\)",
        "rootCause": "Adding in a Good Order Not Used (Method Choice) — Pointed at the pair whose output \\(6\\) is shared with another pair; two inputs may share an output, while the break is one input giving two outputs.",
        "remediation": "Look for numbers that make 10 or 100 together and add those first; pick the method that suits the numbers."
      },
      {
        "misconceptionId": "G6-DOUBLE:w5-C",
        "description": "Chose Input \\(6\\)",
        "rootCause": "Number Counted Twice or Left Out — Took the output \\(6\\), which appears twice, for an input; \\(6\\) is an output here, and the input that appears twice is \\(2\\).",
        "remediation": "Tick each number as you use it, so every number is used exactly once."
      }
    ]
  },
  {
    "itemId": "w6",
    "order": 6,
    "cluster": "C5",
    "clusterName": "Coordinates, straight-line graphs and rates",
    "tier": "C",
    "question": "True or false: (\\(3\\), \\(11\\)) lies on \\(y = 8x\\).",
    "options": [
      {
        "text": "True, because \\(8 + 3 = 11\\).",
        "correct": false,
        "feedback": "Chose True, because \\(8 + 3 = 11\\). Added \\(8\\) and \\(3\\) instead of multiplying, reading \\(y = 8x\\) as \\(y = x + 8\\); \\(y = 8 × 3 = 24\\).",
        "misconceptionId": "G6-OPSWAP:w6-A"
      },
      {
        "text": "False, the point with \\(x = 3\\) is (\\(3\\), \\(24\\)).",
        "correct": true,
        "feedback": "Correct. \\(y = 8 × 3 = 24\\) when \\(x = 3\\), so the point on the line is (\\(3\\), \\(24\\)), not (\\(3\\), \\(11\\))."
      },
      {
        "text": "False, the point with \\(x = 3\\) is (\\(24\\), \\(3\\)).",
        "correct": false,
        "feedback": "Chose False, the point with \\(x = 3\\) is (\\(24\\), \\(3\\)). Worked out the output \\(24\\) but wrote it first in the pair; \\(x\\) comes first, so the point is (\\(3\\), \\(24\\)).",
        "misconceptionId": "G6-PAIRS:w6-C"
      },
      {
        "text": "False, the point with \\(x = 3\\) is (\\(3\\), \\(9\\)).",
        "correct": false,
        "feedback": "Chose False, the point with \\(x = 3\\) is (\\(3\\), \\(9\\)). Multiplied \\(3\\) by \\(3\\), using the input where the multiplier \\(8\\) belongs; \\(y = 8 × 3 = 24\\).",
        "misconceptionId": "G6-TABLES:w6-D"
      }
    ],
    "retryHint": "Work out \\(y\\) at \\(x = 3\\) first, then compare it with the second number of the pair.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-OPSWAP:w6-A",
        "description": "Chose True, because \\(8 + 3 = 11\\).",
        "rootCause": "Wrong Operation Substituted — Added \\(8\\) and \\(3\\) instead of multiplying, reading \\(y = 8x\\) as \\(y = x + 8\\); \\(y = 8 × 3 = 24\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G6-PAIRS:w6-C",
        "description": "Chose False, the point with \\(x = 3\\) is (\\(24\\), \\(3\\)).",
        "rootCause": "Adding in a Good Order Not Used (Method Choice) — Worked out the output \\(24\\) but wrote it first in the pair; \\(x\\) comes first, so the point is (\\(3\\), \\(24\\)).",
        "remediation": "Look for numbers that make 10 or 100 together and add those first; pick the method that suits the numbers."
      },
      {
        "misconceptionId": "G6-TABLES:w6-D",
        "description": "Chose False, the point with \\(x = 3\\) is (\\(3\\), \\(9\\)).",
        "rootCause": "Times-Table Fact Recalled Wrongly (Calculation Slip) — Multiplied \\(3\\) by \\(3\\), using the input where the multiplier \\(8\\) belongs; \\(y = 8 × 3 = 24\\).",
        "remediation": "Say the table fact slowly or count up in the table, then check it with the inverse."
      }
    ]
  },
  {
    "itemId": "w7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Sequences and term-to-term rules",
    "tier": "H",
    "question": "Which line contains the first mistake? Line \\(1\\): In \\(6\\), \\(15\\), ☐, \\(33\\) the gap from \\(15\\) to \\(33\\) is \\(33 − 15 = 18\\). Line \\(2\\): So each step is \\(18\\). Line \\(3\\): The missing term is \\(15 + 18 = 33\\). Line \\(4\\): So the answer is \\(33\\).",
    "options": [
      {
        "text": "Line \\(2\\): each step is \\(18\\)",
        "correct": true,
        "feedback": "Correct. The gap from \\(15\\) to \\(33\\) covers two steps, so one step is \\(18 ÷ 2 = 9\\) and the missing term is \\(15 + 9 = 24\\)."
      },
      {
        "text": "Line \\(1\\): \\(33 − 15 = 18\\)",
        "correct": false,
        "feedback": "Chose Line \\(1\\): \\(33 − 15 = 18\\). Doubted a subtraction that is right, since \\(33 − 15 = 18\\); the gap from \\(15\\) to \\(33\\) is \\(18\\), and the slip comes next.",
        "misconceptionId": "G6-ARITH:w7-B"
      },
      {
        "text": "Line \\(3\\): the missing term is \\(15 + 18 = 33\\)",
        "correct": false,
        "feedback": "Chose Line \\(3\\): the missing term is \\(15 + 18 = 33\\). Doubted a sum that is right, since \\(15 + 18 = 33\\); the fault is earlier, where \\(18\\) was used as one step.",
        "misconceptionId": "G6-SEQSTEP:w7-C"
      },
      {
        "text": "Line \\(4\\): the answer is \\(33\\)",
        "correct": false,
        "feedback": "Chose Line \\(4\\): the answer is \\(33\\). Blamed the last line, which only copies Line \\(3\\); the fault starts in Line \\(2\\).",
        "misconceptionId": "G6-INCOMPLETE:w7-D"
      }
    ],
    "retryHint": "Read each line in turn and stop at the first one that is not true.",
    "backward": "6Nn15 from earlier years covers continuing a number sequence, extended here beyond continuing to checking a worked line.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-ARITH:w7-B",
        "description": "Chose Line \\(1\\): \\(33 − 15 = 18\\)",
        "rootCause": "Computation Error — Doubted a subtraction that is right, since \\(33 − 15 = 18\\); the gap from \\(15\\) to \\(33\\) is \\(18\\), and the slip comes next.",
        "remediation": "Check the arithmetic with the inverse operation or a quick estimate."
      },
      {
        "misconceptionId": "G6-SEQSTEP:w7-C",
        "description": "Chose Line \\(3\\): the missing term is \\(15 + 18 = 33\\)",
        "rootCause": "Sequence Step Found From the Wrong Gap (Sequence Rule) — Doubted a sum that is right, since \\(15 + 18 = 33\\); the fault is earlier, where \\(18\\) was used as one step.",
        "remediation": "The step is the gap between neighbouring terms. If the gaps are not equal, test dividing: a multiplying rule has the same ratio each time."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:w7-D",
        "description": "Chose Line \\(4\\): the answer is \\(33\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Blamed the last line, which only copies Line \\(3\\); the fault starts in Line \\(2\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "w8",
    "order": 8,
    "cluster": "C3",
    "clusterName": "Functions",
    "tier": "C",
    "question": "input → × \\(3\\) → − \\(6\\) gives output \\(54\\). Which input?",
    "options": [
      {
        "text": "\\(x = 16\\)",
        "correct": false,
        "feedback": "Chose \\(x = 16\\). Took \\(6\\) off \\(54\\) instead of adding it back, so \\(48 ÷ 3 = 16\\); the − \\(6\\) is undone by + \\(6\\), \\(54 + 6 = 60\\), and \\(60 ÷ 3 = 20\\).",
        "misconceptionId": "G6-OPSWAP:w8-A"
      },
      {
        "text": "\\(x = 24\\)",
        "correct": false,
        "feedback": "Chose \\(x = 24\\). Undid the steps in the wrong order, dividing \\(54\\) by \\(3\\) to get \\(18\\) and then adding \\(6\\); the − \\(6\\) is undone first, \\(54 + 6 = 60\\), and \\(60 ÷ 3 = 20\\).",
        "misconceptionId": "G6-REARRANGE:w8-B"
      },
      {
        "text": "\\(x = 20\\)",
        "correct": true,
        "feedback": "Correct. Undo − \\(6\\) first, \\(54 + 6 = 60\\), then undo × \\(3\\), \\(60 ÷ 3 = 20\\); check \\(20 × 3 − 6 = 54\\)."
      },
      {
        "text": "\\(x = 60\\)",
        "correct": false,
        "feedback": "Chose \\(x = 60\\). Added \\(6\\) to \\(54\\) and stopped, leaving out the division by \\(3\\); \\(60 ÷ 3 = 20\\).",
        "misconceptionId": "G6-SOLVEEND:w8-D"
      }
    ],
    "retryHint": "Undo the last step of the machine first, then the step before it.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-OPSWAP:w8-A",
        "description": "Chose \\(x = 16\\)",
        "rootCause": "Wrong Operation Substituted — Took \\(6\\) off \\(54\\) instead of adding it back, so \\(48 ÷ 3 = 16\\); the − \\(6\\) is undone by + \\(6\\), \\(54 + 6 = 60\\), and \\(60 ÷ 3 = 20\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G6-REARRANGE:w8-B",
        "description": "Chose \\(x = 24\\)",
        "rootCause": "Inverse Operations Applied in Wrong Order — Undid the steps in the wrong order, dividing \\(54\\) by \\(3\\) to get \\(18\\) and then adding \\(6\\); the − \\(6\\) is undone first, \\(54 + 6 = 60\\), and \\(60 ÷ 3 = 20\\).",
        "remediation": "To change the subject, undo the operations in reverse order, doing the same to both sides each time."
      },
      {
        "misconceptionId": "G6-SOLVEEND:w8-D",
        "description": "Chose \\(x = 60\\)",
        "rootCause": "Equation Solving Stopped Early (Last Step Skipped) — Added \\(6\\) to \\(54\\) and stopped, leaving out the division by \\(3\\); \\(60 ÷ 3 = 20\\).",
        "remediation": "Keep going until the letter stands alone: 4p = 36 still needs dividing by 4. Then substitute back to check."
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
    "tier": "S",
    "question": "Find the next term of \\(−24\\), \\(−13\\), \\(−2\\), …",
    "options": [
      {
        "text": "\\(13\\)",
        "correct": false,
        "feedback": "Chose \\(13\\). Dropped the minus sign on \\(−2\\) and added \\(2 + 11 = 13\\); the term is negative, so \\(−2 + 11 = 9\\).",
        "misconceptionId": "G6-SIGN:d1-A"
      },
      {
        "text": "\\(−13\\)",
        "correct": false,
        "feedback": "Chose \\(−13\\). Subtracted the step \\(11\\) from \\(−2\\) and got \\(−2 − 11 = −13\\), treating the sequence as falling; the terms rise, so \\(−2 + 11 = 9\\).",
        "misconceptionId": "G6-STEPCOUNT:d1-B"
      },
      {
        "text": "\\(11\\)",
        "correct": false,
        "feedback": "Chose \\(11\\). Gave the step as the next term; the step is \\(−13 − (−24) = 11\\), and the next term is \\(−2 + 11 = 9\\).",
        "misconceptionId": "G6-STEPCOUNT:d1-C"
      },
      {
        "text": "\\(9\\)",
        "correct": true,
        "feedback": "Correct. The step is \\(−13 − (−24) = 11\\), so the next term is \\(−2 + 11 = 9\\)."
      }
    ],
    "backward": "6Nn1 from earlier years covers counting on in steps through zero.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-SIGN:d1-A",
        "description": "Chose \\(13\\)",
        "rootCause": "Sign Error (Negative Numbers) — Dropped the minus sign on \\(−2\\) and added \\(2 + 11 = 13\\); the term is negative, so \\(−2 + 11 = 9\\).",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G6-STEPCOUNT:d1-B",
        "description": "Chose \\(−13\\)",
        "rootCause": "Counting Pattern Step Misapplied — Subtracted the step \\(11\\) from \\(−2\\) and got \\(−2 − 11 = −13\\), treating the sequence as falling; the terms rise, so \\(−2 + 11 = 9\\).",
        "remediation": "Find the size of one step, check the direction (up or down), and count the steps one at a time."
      },
      {
        "misconceptionId": "G6-STEPCOUNT:d1-C",
        "description": "Chose \\(11\\)",
        "rootCause": "Counting Pattern Step Misapplied — Gave the step as the next term; the step is \\(−13 − (−24) = 11\\), and the next term is \\(−2 + 11 = 9\\).",
        "remediation": "Find the size of one step, check the direction (up or down), and count the steps one at a time."
      }
    ]
  },
  {
    "itemId": "d2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Words and functions in two variables",
    "tier": "S",
    "question": "Claim: \\(y = 2x\\) means \\(y\\) is \\(2\\) more than \\(x\\). Is it right, and why?",
    "options": [
      {
        "text": "No, because \\(2x\\) means \\(2\\) times \\(x\\)",
        "correct": true,
        "feedback": "Correct. \\(y = 2x\\) means \\(y\\) is \\(2\\) times \\(x\\), so \\(x = 3\\) gives \\(y = 6\\), but \\(2\\) more than \\(3\\) is \\(3 + 2 = 5\\)."
      },
      {
        "text": "Yes, because \\(2\\) is added to \\(x\\) to make \\(y\\)",
        "correct": false,
        "feedback": "Chose Yes, because \\(2\\) is added to \\(x\\) to make \\(y\\). Read \\(2x\\) as an addition; \\(2x\\) means \\(2\\) times \\(x\\), so \\(x = 3\\) gives \\(y = 6\\), while \\(3 + 2 = 5\\).",
        "misconceptionId": "G6-WRONGOP:d2-B"
      },
      {
        "text": "Yes, because \\(x = 2\\) gives \\(y = 4\\) both ways",
        "correct": false,
        "feedback": "Chose Yes, because \\(x = 2\\) gives \\(y = 4\\) both ways. Tested one row only, where \\(2 × 2 = 4\\) and \\(2 + 2 = 4\\) happen to agree; at \\(x = 3\\) the rule gives \\(6\\) and the claim gives \\(5\\).",
        "misconceptionId": "G6-INCOMPLETE:d2-C"
      },
      {
        "text": "No, because \\(y\\) is \\(2\\) less than \\(x\\)",
        "correct": false,
        "feedback": "Chose No, because \\(y\\) is \\(2\\) less than \\(x\\). Subtracted the \\(2\\) from \\(x\\); the verdict is right but the reason is false, since \\(2x\\) means \\(2\\) times \\(x\\) and \\(x = 3\\) gives \\(y = 6\\), not \\(3 − 2 = 1\\).",
        "misconceptionId": "G6-WRONGOP:d2-D"
      }
    ],
    "backward": "6Ps5 from earlier years covers a letter standing for a number, extended here beyond one letter to telling a product from a sum in a rule of two letters.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-WRONGOP:d2-B",
        "description": "Chose Yes, because \\(2\\) is added to \\(x\\) to make \\(y\\)",
        "rootCause": "Wrong Operation Substituted — Read \\(2x\\) as an addition; \\(2x\\) means \\(2\\) times \\(x\\), so \\(x = 3\\) gives \\(y = 6\\), while \\(3 + 2 = 5\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:d2-C",
        "description": "Chose Yes, because \\(x = 2\\) gives \\(y = 4\\) both ways",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Tested one row only, where \\(2 × 2 = 4\\) and \\(2 + 2 = 4\\) happen to agree; at \\(x = 3\\) the rule gives \\(6\\) and the claim gives \\(5\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G6-WRONGOP:d2-D",
        "description": "Chose No, because \\(y\\) is \\(2\\) less than \\(x\\)",
        "rootCause": "Wrong Operation Substituted — Subtracted the \\(2\\) from \\(x\\); the verdict is right but the reason is false, since \\(2x\\) means \\(2\\) times \\(x\\) and \\(x = 3\\) gives \\(y = 6\\), not \\(3 − 2 = 1\\).",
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
    "question": "For \\(3n + 1\\), which statement is true?",
    "options": [
      {
        "text": "The 61st term is \\(20\\).",
        "correct": false,
        "feedback": "Chose The 61st term is \\(20\\). Swapped the position and the term, reading \\(61\\) as the position; the number \\(61\\) is the term at position \\(20\\), because \\(3 × 20 + 1 = 61\\).",
        "misconceptionId": "G6-POSITION:d3-A"
      },
      {
        "text": "The 20th term is \\(61\\).",
        "correct": true,
        "feedback": "Correct. The 20th term has \\(n = 20\\), so \\(3n + 1 = 3 × 20 + 1 = 61\\), with \\(20\\) the position and \\(61\\) the term."
      },
      {
        "text": "The 20th term is \\(60\\).",
        "correct": false,
        "feedback": "Chose The 20th term is \\(60\\). Multiplied \\(3 × 20 = 60\\) and stopped there, never adding the + \\(1\\); the rule ends with + \\(1\\), so the term is \\(60 + 1 = 61\\).",
        "misconceptionId": "G6-SOLVEEND:d3-C"
      },
      {
        "text": "The 20th term is \\(23\\).",
        "correct": false,
        "feedback": "Chose The 20th term is \\(23\\). Added \\(3\\) to the position as though \\(3n\\) meant \\(n + 3\\), \\(20 + 3 = 23\\); \\(3n\\) means \\(3\\) times \\(n\\), so \\(3 × 20 + 1 = 61\\).",
        "misconceptionId": "G6-WRONGOP:d3-D"
      }
    ],
    "backward": "The words position and term have no Stage 6 source; extended here beyond 6Ps5's stating of a rule in letters, and the form an ± b is extended here beyond 7As.\\(02\\)'s \\(n \\pm a\\) and an.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-POSITION:d3-A",
        "description": "Chose The 61st term is \\(20\\).",
        "rootCause": "Position and Value Mixed Up (Nth Rule) — Swapped the position and the term, reading \\(61\\) as the position; the number \\(61\\) is the term at position \\(20\\), because \\(3 × 20 + 1 = 61\\).",
        "remediation": "The position n says where a term is; the term is its value. To find which term has a value, solve the nth-term rule for n, and check by substituting."
      },
      {
        "misconceptionId": "G6-SOLVEEND:d3-C",
        "description": "Chose The 20th term is \\(60\\).",
        "rootCause": "Equation Solving Stopped Early (Last Step Skipped) — Multiplied \\(3 × 20 = 60\\) and stopped there, never adding the + \\(1\\); the rule ends with + \\(1\\), so the term is \\(60 + 1 = 61\\).",
        "remediation": "Keep going until the letter stands alone: 4p = 36 still needs dividing by 4. Then substitute back to check."
      },
      {
        "misconceptionId": "G6-WRONGOP:d3-D",
        "description": "Chose The 20th term is \\(23\\).",
        "rootCause": "Wrong Operation Substituted — Added \\(3\\) to the position as though \\(3n\\) meant \\(n + 3\\), \\(20 + 3 = 23\\); \\(3n\\) means \\(3\\) times \\(n\\), so \\(3 × 20 + 1 = 61\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "d4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Coordinates, straight-line graphs and rates",
    "tier": "H",
    "question": "Point: \\(x = 4\\) and \\(y\\) is \\(9\\) less than \\(x\\). Which quadrant?",
    "options": [
      {
        "text": "Quadrant \\(1\\), where \\(x &gt; 0\\) and \\(y &gt; 0\\)",
        "correct": false,
        "feedback": "Chose Quadrant \\(1\\), where \\(x &gt; 0\\) and \\(y &gt; 0\\). Subtracted the other way round, \\(9 − 4 = 5\\), so \\(y\\) came out positive; \\(9\\) less than \\(x\\) is \\(4 − 9 = −5\\), giving (\\(4\\), \\(−5\\)).",
        "misconceptionId": "G6-SWAP:d4-A"
      },
      {
        "text": "Quadrant \\(2\\), where \\(x &lt; 0\\) and \\(y &gt; 0\\)",
        "correct": false,
        "feedback": "Chose Quadrant \\(2\\), where \\(x &lt; 0\\) and \\(y &gt; 0\\). Swapped the two numbers to make the point (\\(−5\\), \\(4\\)); \\(x\\) is \\(4\\) and \\(y\\) is \\(4 − 9 = −5\\), so the point is (\\(4\\), \\(−5\\)).",
        "misconceptionId": "G6-SWAP:d4-B"
      },
      {
        "text": "Quadrant \\(4\\), where \\(x &gt; 0\\) and \\(y &lt; 0\\)",
        "correct": true,
        "feedback": "Correct. Here \\(y = 4 − 9 = −5\\), so the point is (\\(4\\), \\(−5\\)); \\(x\\) is positive and \\(y\\) is negative, which is quadrant \\(4\\)."
      },
      {
        "text": "Quadrant \\(3\\), where \\(x &lt; 0\\) and \\(y &lt; 0\\)",
        "correct": false,
        "feedback": "Chose Quadrant \\(3\\), where \\(x &lt; 0\\) and \\(y &lt; 0\\). Read less than as a minus sign on both numbers, making \\(x = −4\\) as well; \\(x\\) stays \\(4\\), and \\(y = 4 − 9 = −5\\).",
        "misconceptionId": "G6-SIGN:d4-D"
      }
    ],
    "backward": "Quadrants have no Stage 6 source; extended here beyond 6Ps4's ordered lists to the signs of a pair, and from Chapter 2 negative numbers are used here.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-SWAP:d4-A",
        "description": "Chose Quadrant \\(1\\), where \\(x &gt; 0\\) and \\(y &gt; 0\\)",
        "rootCause": "Values Swapped (Order Confused) — Subtracted the other way round, \\(9 − 4 = 5\\), so \\(y\\) came out positive; \\(9\\) less than \\(x\\) is \\(4 − 9 = −5\\), giving (\\(4\\), \\(−5\\)).",
        "remediation": "Label each value before using it, and check it goes in the right place in the formula or answer."
      },
      {
        "misconceptionId": "G6-SWAP:d4-B",
        "description": "Chose Quadrant \\(2\\), where \\(x &lt; 0\\) and \\(y &gt; 0\\)",
        "rootCause": "Values Swapped (Order Confused) — Swapped the two numbers to make the point (\\(−5\\), \\(4\\)); \\(x\\) is \\(4\\) and \\(y\\) is \\(4 − 9 = −5\\), so the point is (\\(4\\), \\(−5\\)).",
        "remediation": "Label each value before using it, and check it goes in the right place in the formula or answer."
      },
      {
        "misconceptionId": "G6-SIGN:d4-D",
        "description": "Chose Quadrant \\(3\\), where \\(x &lt; 0\\) and \\(y &lt; 0\\)",
        "rootCause": "Sign Error (Negative Numbers) — Read less than as a minus sign on both numbers, making \\(x = −4\\) as well; \\(x\\) stays \\(4\\), and \\(y = 4 − 9 = −5\\).",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      }
    ]
  },
  {
    "itemId": "d5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Functions",
    "tier": "C",
    "question": "Which input does input → − \\(9\\) turn into \\(−15\\)?",
    "options": [
      {
        "text": "\\(−24\\)",
        "correct": false,
        "feedback": "Chose \\(−24\\). Took \\(9\\) from the output, \\(−15 − 9 = −24\\), which runs the machine again; undoing − \\(9\\) means adding \\(9\\): \\(−15 + 9 = −6\\).",
        "misconceptionId": "G6-REARRANGE:d5-A"
      },
      {
        "text": "\\(−6\\)",
        "correct": true,
        "feedback": "Correct. The machine takes \\(9\\) away, so undo it by adding \\(9\\) to the output: \\(−15 + 9 = −6\\), and check \\(−6 − 9 = −15\\)."
      },
      {
        "text": "\\(6\\)",
        "correct": false,
        "feedback": "Chose \\(6\\). Ignored the signs and took \\(9\\) from \\(15\\), \\(15 − 9 = 6\\); the output is \\(−15\\), and adding \\(9\\) to it gives \\(−15 + 9 = −6\\).",
        "misconceptionId": "G6-SIGN:d5-C"
      },
      {
        "text": "\\(−15\\)",
        "correct": false,
        "feedback": "Chose \\(−15\\). Gave the output back as the input; the input is the number before − \\(9\\), so \\(−15 + 9 = −6\\).",
        "misconceptionId": "G6-OTHER:d5-D"
      }
    ],
    "backward": "No Stage 6 source covers a function machine, so this is new in this chapter; negative numbers are from Chapter 2 of this grade.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-REARRANGE:d5-A",
        "description": "Chose \\(−24\\)",
        "rootCause": "Inverse Operations Applied in Wrong Order — Took \\(9\\) from the output, \\(−15 − 9 = −24\\), which runs the machine again; undoing − \\(9\\) means adding \\(9\\): \\(−15 + 9 = −6\\).",
        "remediation": "To change the subject, undo the operations in reverse order, doing the same to both sides each time."
      },
      {
        "misconceptionId": "G6-SIGN:d5-C",
        "description": "Chose \\(6\\)",
        "rootCause": "Sign Error (Negative Numbers) — Ignored the signs and took \\(9\\) from \\(15\\), \\(15 − 9 = 6\\); the output is \\(−15\\), and adding \\(9\\) to it gives \\(−15 + 9 = −6\\).",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G6-OTHER:d5-D",
        "description": "Chose \\(−15\\)",
        "rootCause": "Not Yet Grouped (Grade 6) — Gave the output back as the input; the input is the number before − \\(9\\), so \\(−15 + 9 = −6\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "d6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "tier": "T",
    "question": "\\(x = 1\\), \\(2\\), \\(3\\) gives \\(y = 7\\), \\(14\\), \\(21\\). Which point is on this line?",
    "options": [
      {
        "text": "(\\(5\\), \\(12\\))",
        "correct": false,
        "feedback": "Chose (\\(5\\), \\(12\\)). Added the first output \\(7\\) to the input \\(5\\) without checking the table, so \\(5 + 7 = 12\\); the table shows \\(7 × 1\\), \\(7 × 2\\) and \\(7 × 3\\), so \\(y = 7x\\) and \\(x = 5\\) gives \\(35\\).",
        "misconceptionId": "G6-INCOMPLETE:d6-A"
      },
      {
        "text": "(\\(35\\), \\(5\\))",
        "correct": false,
        "feedback": "Chose (\\(35\\), \\(5\\)). Worked out the output \\(7 × 5 = 35\\) but wrote it first; a point is (\\(x\\), \\(y\\)), so it is (\\(5\\), \\(35\\)).",
        "misconceptionId": "G6-OTHER:d6-B"
      },
      {
        "text": "(\\(5\\), \\(25\\))",
        "correct": false,
        "feedback": "Chose (\\(5\\), \\(25\\)). Multiplied \\(5\\) by \\(5\\), using the input where the multiplier \\(7\\) belongs; \\(y = 7 × 5 = 35\\).",
        "misconceptionId": "G6-TABLES:d6-C"
      },
      {
        "text": "(\\(5\\), \\(35\\))",
        "correct": true,
        "feedback": "Correct. The outputs are \\(7\\) times the inputs, so the line is \\(y = 7x\\), and \\(x = 5\\) gives \\(y = 7 × 5 = 35\\), the point (\\(5\\), \\(35\\))."
      }
    ],
    "backward": "New in this chapter; no Stage 6 source covers a point on the line of a table.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-INCOMPLETE:d6-A",
        "description": "Chose (\\(5\\), \\(12\\))",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Added the first output \\(7\\) to the input \\(5\\) without checking the table, so \\(5 + 7 = 12\\); the table shows \\(7 × 1\\), \\(7 × 2\\) and \\(7 × 3\\), so \\(y = 7x\\) and \\(x = 5\\) gives \\(35\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G6-OTHER:d6-B",
        "description": "Chose (\\(35\\), \\(5\\))",
        "rootCause": "Not Yet Grouped (Grade 6) — Worked out the output \\(7 × 5 = 35\\) but wrote it first; a point is (\\(x\\), \\(y\\)), so it is (\\(5\\), \\(35\\)).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G6-TABLES:d6-C",
        "description": "Chose (\\(5\\), \\(25\\))",
        "rootCause": "Times-Table Fact Recalled Wrongly (Calculation Slip) — Multiplied \\(5\\) by \\(5\\), using the input where the multiplier \\(7\\) belongs; \\(y = 7 × 5 = 35\\).",
        "remediation": "Say the table fact slowly or count up in the table, then check it with the inverse."
      }
    ]
  },
  {
    "itemId": "d7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Sequences and term-to-term rules",
    "tier": "S",
    "question": "Which statement about \\(4\\), \\(8\\), \\(12\\), … and \\(4\\), \\(8\\), \\(12\\) is right?",
    "options": [
      {
        "text": "The first goes on forever; the second stops at \\(12\\).",
        "correct": true,
        "feedback": "Correct. The dots after \\(12\\) show that the first sequence goes on without end, while the second has no dots and stops at \\(12\\), so it has \\(3\\) terms."
      },
      {
        "text": "Both go on forever.",
        "correct": false,
        "feedback": "Chose Both go on forever. Read \\(4\\), \\(8\\), \\(12\\) as continuing because its pattern looks as if it goes on; only the dots after \\(12\\) say a list continues.",
        "misconceptionId": "G6-INCOMPLETE:d7-B"
      },
      {
        "text": "The second goes on forever; the first stops at \\(12\\).",
        "correct": false,
        "feedback": "Chose The second goes on forever; the first stops at \\(12\\). Swapped what the dots mean, reading the list with dots as ending; the dots after \\(12\\) mean the list does not end.",
        "misconceptionId": "G6-SWAP:d7-C"
      },
      {
        "text": "Both stop at \\(12\\).",
        "correct": false,
        "feedback": "Chose Both stop at \\(12\\). Took \\(12\\) as the last term of each list and ignored the dots after it in the first; the dots show that the first list goes on.",
        "misconceptionId": "G6-INCOMPLETE:d7-D"
      }
    ],
    "backward": "6Nn15 from earlier years covers recognising a number sequence, extended here beyond continuing it to telling an endless list from a finite one.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-INCOMPLETE:d7-B",
        "description": "Chose Both go on forever.",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Read \\(4\\), \\(8\\), \\(12\\) as continuing because its pattern looks as if it goes on; only the dots after \\(12\\) say a list continues.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G6-SWAP:d7-C",
        "description": "Chose The second goes on forever; the first stops at \\(12\\).",
        "rootCause": "Values Swapped (Order Confused) — Swapped what the dots mean, reading the list with dots as ending; the dots after \\(12\\) mean the list does not end.",
        "remediation": "Label each value before using it, and check it goes in the right place in the formula or answer."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:d7-D",
        "description": "Chose Both stop at \\(12\\).",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Took \\(12\\) as the last term of each list and ignored the dots after it in the first; the dots show that the first list goes on.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "d8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Words and functions in two variables",
    "tier": "C",
    "question": "\\(y = 6x\\). By how much does \\(y\\) rise from \\(x = 5\\) to \\(x = 9\\)?",
    "options": [
      {
        "text": "\\(30\\)",
        "correct": false,
        "feedback": "Chose \\(30\\). Counted the inputs \\(5\\), \\(6\\), \\(7\\), \\(8\\), \\(9\\) as \\(5\\) steps instead of the \\(4\\) gaps between them, giving \\(6 × 5 = 30\\).",
        "misconceptionId": "G6-COUNT:d8-A"
      },
      {
        "text": "\\(4\\)",
        "correct": false,
        "feedback": "Chose \\(4\\). Subtracted the inputs, \\(9 − 5 = 4\\), and stopped there; \\(y\\) rises by \\(6\\) for each \\(1\\) that \\(x\\) rises, so the rise is \\(6 × 4 = 24\\).",
        "misconceptionId": "G6-SOLVEEND:d8-B"
      },
      {
        "text": "\\(24\\)",
        "correct": true,
        "feedback": "Correct. At \\(x = 9\\), \\(y = 6 × 9 = 54\\) and at \\(x = 5\\), \\(y = 6 × 5 = 30\\), so \\(y\\) rises by \\(54 − 30 = 24\\)."
      },
      {
        "text": "\\(54\\)",
        "correct": false,
        "feedback": "Chose \\(54\\). Worked out \\(y\\) at \\(x = 9\\) only, \\(6 × 9 = 54\\), and did not take away \\(y\\) at \\(x = 5\\); the rise is \\(54 − 30 = 24\\).",
        "misconceptionId": "G6-INCOMPLETE:d8-D"
      }
    ],
    "backward": "6Ps4 from earlier years covers listing inputs and outputs in order, extended here beyond listing to comparing two outputs of a rule.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-COUNT:d8-A",
        "description": "Chose \\(30\\)",
        "rootCause": "Counting Off-By-One — Counted the inputs \\(5\\), \\(6\\), \\(7\\), \\(8\\), \\(9\\) as \\(5\\) steps instead of the \\(4\\) gaps between them, giving \\(6 × 5 = 30\\).",
        "remediation": "Count with a small case first and decide whether the end points are included."
      },
      {
        "misconceptionId": "G6-SOLVEEND:d8-B",
        "description": "Chose \\(4\\)",
        "rootCause": "Equation Solving Stopped Early (Last Step Skipped) — Subtracted the inputs, \\(9 − 5 = 4\\), and stopped there; \\(y\\) rises by \\(6\\) for each \\(1\\) that \\(x\\) rises, so the rise is \\(6 × 4 = 24\\).",
        "remediation": "Keep going until the letter stands alone: 4p = 36 still needs dividing by 4. Then substitute back to check."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:d8-D",
        "description": "Chose \\(54\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Worked out \\(y\\) at \\(x = 9\\) only, \\(6 × 9 = 54\\), and did not take away \\(y\\) at \\(x = 5\\); the rise is \\(54 − 30 = 24\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "d9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "The nth term",
    "tier": "H",
    "question": "Which line contains the first mistake? Line \\(1\\): \\(11 − 6 = 5\\), so the rule starts with \\(5n\\). Line \\(2\\): \\(6 − 5 = 1\\), so the nth term is \\(5n + 1\\). Line \\(3\\): The 20th term is \\(20\\) steps from the start, so \\(6 + 20 × 5\\). Line \\(4\\): \\(6 + 100 = 106\\).",
    "options": [
      {
        "text": "Line \\(1\\): \\(11 − 6 = 5\\), so \\(5n\\)",
        "correct": false,
        "feedback": "Chose Line \\(1\\): \\(11 − 6 = 5\\), so \\(5n\\). Doubted that a step of \\(5\\) gives \\(5n\\); \\(5n\\) gives \\(5\\), \\(10\\), \\(15\\), which has the step \\(5\\), so Line \\(1\\) is correct.",
        "misconceptionId": "G6-STEPCOUNT:d9-A"
      },
      {
        "text": "Line \\(3\\): \\(20\\) steps from the start, so \\(6 + 20 × 5\\)",
        "correct": true,
        "feedback": "Correct. The 20th term is only \\(19\\) steps after the first term, not \\(20\\), so Line \\(3\\) counted the gaps wrongly; the rule in Line \\(2\\) gives \\(5 × 20 + 1 = 101\\)."
      },
      {
        "text": "Line \\(2\\): \\(6 − 5 = 1\\), so \\(5n + 1\\)",
        "correct": false,
        "feedback": "Chose Line \\(2\\): \\(6 − 5 = 1\\), so \\(5n + 1\\). Doubted that the offset is the first term minus the step; at \\(n = 1\\), \\(5 × 1 + 1 = 6\\), which is the first term, so Line \\(2\\) is correct.",
        "misconceptionId": "G6-SIGN:d9-C"
      },
      {
        "text": "Line \\(4\\): \\(6 + 100 = 106\\)",
        "correct": false,
        "feedback": "Chose Line \\(4\\): \\(6 + 100 = 106\\). Checked only the final sum; \\(6 + 100 = 106\\) is true, and the mistake is earlier, because \\(20\\) steps from the first term reach the 21st term, not the 20th.",
        "misconceptionId": "G6-INCOMPLETE:d9-D"
      }
    ],
    "backward": "6Ps5 from earlier years covers stating a rule in letters, extended here beyond that to spotting the first wrong step in a far term, and the form an ± b is extended here beyond 7As.\\(02\\)'s \\(n \\pm a\\) and an.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-STEPCOUNT:d9-A",
        "description": "Chose Line \\(1\\): \\(11 − 6 = 5\\), so \\(5n\\)",
        "rootCause": "Counting Pattern Step Misapplied — Doubted that a step of \\(5\\) gives \\(5n\\); \\(5n\\) gives \\(5\\), \\(10\\), \\(15\\), which has the step \\(5\\), so Line \\(1\\) is correct.",
        "remediation": "Find the size of one step, check the direction (up or down), and count the steps one at a time."
      },
      {
        "misconceptionId": "G6-SIGN:d9-C",
        "description": "Chose Line \\(2\\): \\(6 − 5 = 1\\), so \\(5n + 1\\)",
        "rootCause": "Sign Error (Negative Numbers) — Doubted that the offset is the first term minus the step; at \\(n = 1\\), \\(5 × 1 + 1 = 6\\), which is the first term, so Line \\(2\\) is correct.",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:d9-D",
        "description": "Chose Line \\(4\\): \\(6 + 100 = 106\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Checked only the final sum; \\(6 + 100 = 106\\) is true, and the mistake is earlier, because \\(20\\) steps from the first term reach the 21st term, not the 20th.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "d10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Coordinates, straight-line graphs and rates",
    "tier": "T",
    "question": "Which pair is on \\(x = 3\\), and is the line horizontal or vertical?",
    "options": [
      {
        "text": "(\\(3\\), \\(8\\)) and vertical",
        "correct": true,
        "feedback": "Correct. On \\(x = 3\\) every point has first number \\(3\\), so (\\(3\\), \\(8\\)) is on it, and points with the same \\(x\\) stack one above another, a vertical line."
      },
      {
        "text": "(\\(8\\), \\(3\\)) and horizontal",
        "correct": false,
        "feedback": "Chose (\\(8\\), \\(3\\)) and horizontal. Read \\(x = 3\\) as a flat line at height \\(3\\), so picked (\\(8\\), \\(3\\)) and called it horizontal; \\(x = 3\\) fixes the first number, giving (\\(3\\), \\(8\\)) on a vertical line.",
        "misconceptionId": "G6-AXISLINE:d10-B"
      },
      {
        "text": "(\\(3\\), \\(8\\)) and horizontal",
        "correct": false,
        "feedback": "Chose (\\(3\\), \\(8\\)) and horizontal. Found a point with first number \\(3\\) but called the line flat; points with the same first number stack one above another, which is vertical.",
        "misconceptionId": "G6-OTHER:d10-C"
      },
      {
        "text": "(\\(8\\), \\(3\\)) and vertical",
        "correct": false,
        "feedback": "Chose (\\(8\\), \\(3\\)) and vertical. Called the line vertical but wrote the point with the \\(3\\) second; the first number is the one that equals \\(3\\), so (\\(3\\), \\(8\\)) is on it.",
        "misconceptionId": "G6-OTHER:d10-D"
      }
    ],
    "backward": "Lines parallel to an axis have no Stage 6 source; extended here beyond 6Ps5's rule in letters to naming a line by its fixed coordinate.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-AXISLINE:d10-B",
        "description": "Chose (\\(8\\), \\(3\\)) and horizontal",
        "rootCause": "Vertical and Horizontal Lines Confused (Axis Lines) — Read \\(x = 3\\) as a flat line at height \\(3\\), so picked (\\(8\\), \\(3\\)) and called it horizontal; \\(x = 3\\) fixes the first number, giving (\\(3\\), \\(8\\)) on a vertical line.",
        "remediation": "x = a is a vertical line (parallel to the y axis) through (a, 0); y = b is a horizontal line (parallel to the x axis) through (0, b)."
      },
      {
        "misconceptionId": "G6-OTHER:d10-C",
        "description": "Chose (\\(3\\), \\(8\\)) and horizontal",
        "rootCause": "Not Yet Grouped (Grade 6) — Found a point with first number \\(3\\) but called the line flat; points with the same first number stack one above another, which is vertical.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G6-OTHER:d10-D",
        "description": "Chose (\\(8\\), \\(3\\)) and vertical",
        "rootCause": "Not Yet Grouped (Grade 6) — Called the line vertical but wrote the point with the \\(3\\) second; the first number is the one that equals \\(3\\), so (\\(3\\), \\(8\\)) is on it.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "d11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Functions",
    "tier": "C",
    "question": "Pairs (\\(1\\), \\(5\\)), (\\(2\\), \\(7\\)), (\\(3\\), \\(7\\)), (\\(4\\), \\(9\\)). A function, and why?",
    "options": [
      {
        "text": "Yes, all the outputs are different",
        "correct": false,
        "feedback": "Chose Yes, all the outputs are different. Read the outputs \\(5\\), \\(7\\), \\(7\\), \\(9\\) as all different, but \\(7\\) appears twice; the verdict is right for another reason, since each input has exactly one output.",
        "misconceptionId": "G6-DOUBLE:d11-A"
      },
      {
        "text": "No, the output \\(7\\) appears twice",
        "correct": false,
        "feedback": "Chose No, the output \\(7\\) appears twice. Treated a repeated output as the break; two inputs may share an output, and only one input with two outputs breaks a function.",
        "misconceptionId": "G6-INCOMPLETE:d11-B"
      },
      {
        "text": "No, the outputs do not rise by the same amount",
        "correct": false,
        "feedback": "Chose No, the outputs do not rise by the same amount. Looked at the gaps \\(7 − 5 = 2\\), \\(7 − 7 = 0\\) and \\(9 − 7 = 2\\) and asked for a regular pattern; a function needs only one output for each input.",
        "misconceptionId": "G6-INCOMPLETE:d11-C"
      },
      {
        "text": "Yes, each input has one output",
        "correct": true,
        "feedback": "Correct. Inputs \\(1\\), \\(2\\), \\(3\\), \\(4\\) each appear once, so each has one output; the repeated output \\(7\\) is allowed."
      }
    ],
    "backward": "No Stage 6 source covers a function, so this is new in this chapter.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-DOUBLE:d11-A",
        "description": "Chose Yes, all the outputs are different",
        "rootCause": "Number Counted Twice or Left Out — Read the outputs \\(5\\), \\(7\\), \\(7\\), \\(9\\) as all different, but \\(7\\) appears twice; the verdict is right for another reason, since each input has exactly one output.",
        "remediation": "Tick each number as you use it, so every number is used exactly once."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:d11-B",
        "description": "Chose No, the output \\(7\\) appears twice",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Treated a repeated output as the break; two inputs may share an output, and only one input with two outputs breaks a function.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:d11-C",
        "description": "Chose No, the outputs do not rise by the same amount",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Looked at the gaps \\(7 − 5 = 2\\), \\(7 − 7 = 0\\) and \\(9 − 7 = 2\\) and asked for a regular pattern; a function needs only one output for each input.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "d12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "tier": "S",
    "question": "Which output of \\(y = 6x\\) is also a term of \\(7\\), \\(14\\), \\(21\\), \\(28\\), …?",
    "options": [
      {
        "text": "\\(13\\)",
        "correct": false,
        "feedback": "Chose \\(13\\). Added the \\(6\\) and the \\(7\\) instead of finding a number in both lists, so \\(6 + 7 = 13\\); \\(13\\) is not a multiple of \\(6\\) or of \\(7\\).",
        "misconceptionId": "G6-WRONGOP:d12-A"
      },
      {
        "text": "\\(36\\)",
        "correct": false,
        "feedback": "Chose \\(36\\). Used the output \\(6 × 6 = 36\\) of \\(y = 6x\\) without checking the terms; \\(36\\) is not a multiple of \\(7\\).",
        "misconceptionId": "G6-INCOMPLETE:d12-B"
      },
      {
        "text": "\\(42\\)",
        "correct": true,
        "feedback": "Correct. Outputs of \\(y = 6x\\) are multiples of \\(6\\) and the terms are multiples of \\(7\\), so the number in both is \\(42 = 6 × 7 = 7 × 6\\)."
      },
      {
        "text": "\\(49\\)",
        "correct": false,
        "feedback": "Chose \\(49\\). Used the term \\(7 × 7 = 49\\) without checking the outputs of \\(y = 6x\\); \\(49\\) is not a multiple of \\(6\\).",
        "misconceptionId": "G6-INCOMPLETE:d12-D"
      }
    ],
    "backward": "New in this chapter; no Stage 6 source covers a number that is both an output and a term.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-WRONGOP:d12-A",
        "description": "Chose \\(13\\)",
        "rootCause": "Wrong Operation Substituted — Added the \\(6\\) and the \\(7\\) instead of finding a number in both lists, so \\(6 + 7 = 13\\); \\(13\\) is not a multiple of \\(6\\) or of \\(7\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:d12-B",
        "description": "Chose \\(36\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Used the output \\(6 × 6 = 36\\) of \\(y = 6x\\) without checking the terms; \\(36\\) is not a multiple of \\(7\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:d12-D",
        "description": "Chose \\(49\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Used the term \\(7 × 7 = 49\\) without checking the outputs of \\(y = 6x\\); \\(49\\) is not a multiple of \\(6\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "d13",
    "order": 13,
    "cluster": "C1",
    "clusterName": "Sequences and term-to-term rules",
    "tier": "H",
    "question": "Which line contains the first mistake? Line \\(1\\): In \\(14\\), \\(9\\), \\(4\\), …, the step is \\(9 − 14 = −5\\). Line \\(2\\): The 7th term is \\(14 + 6 × (−5)\\). Line \\(3\\): This is \\(14 − 30 = 16\\). Line \\(4\\): So the 7th term is \\(16\\).",
    "options": [
      {
        "text": "Line \\(1\\): the step \\(9 − 14 = −5\\)",
        "correct": false,
        "feedback": "Chose Line \\(1\\): the step \\(9 − 14 = −5\\). Doubted a negative step, but \\(9 − 14 = −5\\) is true, because the terms fall by \\(5\\) each time.",
        "misconceptionId": "G6-SIGN:d13-A"
      },
      {
        "text": "Line \\(2\\): \\(14 + 6 × (−5)\\)",
        "correct": false,
        "feedback": "Chose Line \\(2\\): \\(14 + 6 × (−5)\\). Counted seven steps to reach the 7th term; it is six steps after the first, so \\(6 × (−5)\\) is right.",
        "misconceptionId": "G6-COUNT:d13-B"
      },
      {
        "text": "Line \\(3\\): \\(14 − 30 = 16\\)",
        "correct": true,
        "feedback": "Correct. \\(14 + 6 × (−5) = 14 − 30 = −16\\), so the sign was lost in Line \\(3\\)."
      },
      {
        "text": "Line \\(4\\): the 7th term is \\(16\\)",
        "correct": false,
        "feedback": "Chose Line \\(4\\): the 7th term is \\(16\\). Blamed the last line, which only copies Line \\(3\\); the sign was lost earlier, in Line \\(3\\).",
        "misconceptionId": "G6-SIGN:d13-D"
      }
    ],
    "backward": "6Nn1 from earlier years covers counting back in steps through zero, extended here beyond counting to checking a worked line.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-SIGN:d13-A",
        "description": "Chose Line \\(1\\): the step \\(9 − 14 = −5\\)",
        "rootCause": "Sign Error (Negative Numbers) — Doubted a negative step, but \\(9 − 14 = −5\\) is true, because the terms fall by \\(5\\) each time.",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G6-COUNT:d13-B",
        "description": "Chose Line \\(2\\): \\(14 + 6 × (−5)\\)",
        "rootCause": "Counting Off-By-One — Counted seven steps to reach the 7th term; it is six steps after the first, so \\(6 × (−5)\\) is right.",
        "remediation": "Count with a small case first and decide whether the end points are included."
      },
      {
        "misconceptionId": "G6-SIGN:d13-D",
        "description": "Chose Line \\(4\\): the 7th term is \\(16\\)",
        "rootCause": "Sign Error (Negative Numbers) — Blamed the last line, which only copies Line \\(3\\); the sign was lost earlier, in Line \\(3\\).",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      }
    ]
  },
  {
    "itemId": "d14",
    "order": 14,
    "cluster": "C4",
    "clusterName": "Words and functions in two variables",
    "tier": "T",
    "question": "\\(x = 2\\), \\(3\\), \\(4\\) gives \\(y = 4\\), \\(5\\), \\(6\\). Find \\(y\\) when \\(x = 10\\).",
    "options": [
      {
        "text": "\\(y = 12\\)",
        "correct": true,
        "feedback": "Correct. In every row \\(y − x = 2\\) (\\(4 − 2\\), \\(5 − 3\\), \\(6 − 4\\)), so \\(y = x + 2\\) and \\(x = 10\\) gives \\(y = 10 + 2 = 12\\)."
      },
      {
        "text": "\\(y = 20\\)",
        "correct": false,
        "feedback": "Chose \\(y = 20\\). Fitted \\(y = 2x\\) to the first row, where \\(2 × 2 = 4\\), and doubled \\(10\\); that rule fails the second row, where \\(2 × 3 = 6\\) and not \\(5\\).",
        "misconceptionId": "G6-OTHER:d14-B"
      },
      {
        "text": "\\(y = 11\\)",
        "correct": false,
        "feedback": "Chose \\(y = 11\\). Took the rise of \\(1\\) in \\(y\\) between rows as the constant, so \\(y = x + 1\\) and \\(10 + 1 = 11\\); that rule fails the first row, where \\(2 + 1 = 3\\) and not \\(4\\).",
        "misconceptionId": "G6-NTHRULE:d14-C"
      },
      {
        "text": "\\(y = 10\\)",
        "correct": false,
        "feedback": "Chose \\(y = 10\\). Handed the input back as the output; \\(y\\) is not equal to \\(x\\), because \\(y − x = 2\\) in every row, so \\(y = 10 + 2 = 12\\).",
        "misconceptionId": "G6-OTHER:d14-D"
      }
    ],
    "backward": "6Ps4 from earlier years covers reading a table in order, extended here beyond listing to finding the rule behind it.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-OTHER:d14-B",
        "description": "Chose \\(y = 20\\)",
        "rootCause": "Not Yet Grouped (Grade 6) — Fitted \\(y = 2x\\) to the first row, where \\(2 × 2 = 4\\), and doubled \\(10\\); that rule fails the second row, where \\(2 × 3 = 6\\) and not \\(5\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G6-NTHRULE:d14-C",
        "description": "Chose \\(y = 11\\)",
        "rootCause": "Nth Rule Built Wrongly (Starting Value Missed) — Took the rise of \\(1\\) in \\(y\\) between rows as the constant, so \\(y = x + 1\\) and \\(10 + 1 = 11\\); that rule fails the first row, where \\(2 + 1 = 3\\) and not \\(4\\).",
        "remediation": "The nth term of a linear sequence is (difference)n + c: find c from the first term, c = first term − difference. Check the rule on two terms."
      },
      {
        "misconceptionId": "G6-OTHER:d14-D",
        "description": "Chose \\(y = 10\\)",
        "rootCause": "Not Yet Grouped (Grade 6) — Handed the input back as the output; \\(y\\) is not equal to \\(x\\), because \\(y − x = 2\\) in every row, so \\(y = 10 + 2 = 12\\).",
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
    "question": "What is the 20th term when the nth term is \\(5n − 3\\)?",
    "options": [
      {
        "text": "\\(102\\)",
        "correct": false,
        "feedback": "Chose \\(102\\). Multiplied the \\(20\\) gaps by the step, \\(5 × 20 = 100\\), and added the first term \\(2\\) to get \\(2 + 100 = 102\\); that counts gaps, not terms, and the 20th term is \\(5 × 20 − 3 = 97\\).",
        "misconceptionId": "G6-RULE:d15-A"
      },
      {
        "text": "\\(100\\)",
        "correct": false,
        "feedback": "Chose \\(100\\). Multiplied \\(5 × 20 = 100\\) and never took the \\(3\\) away; the rule has − \\(3\\) as well, so the term is \\(100 − 3 = 97\\).",
        "misconceptionId": "G6-RULE:d15-B"
      },
      {
        "text": "\\(85\\)",
        "correct": false,
        "feedback": "Chose \\(85\\). Subtracted \\(3\\) from the position first, \\(20 − 3 = 17\\), and then multiplied, \\(5 × 17 = 85\\); the \\(3\\) is taken away after the multiplying, so \\(5 × 20 − 3 = 97\\).",
        "misconceptionId": "G6-OTHER:d15-C"
      },
      {
        "text": "\\(97\\)",
        "correct": true,
        "feedback": "Correct. \\(n = 20\\) gives \\(5 × 20 − 3 = 100 − 3 = 97\\)."
      }
    ],
    "backward": "From Chapter 7 covers substituting a number into a rule; the far term has no Stage 6 source, extended here, and the form an ± b is extended here beyond 7As.\\(02\\)'s \\(n \\pm a\\) and an.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-RULE:d15-A",
        "description": "Chose \\(102\\)",
        "rootCause": "Sequence Rule Misread — Multiplied the \\(20\\) gaps by the step, \\(5 × 20 = 100\\), and added the first term \\(2\\) to get \\(2 + 100 = 102\\); that counts gaps, not terms, and the 20th term is \\(5 × 20 − 3 = 97\\).",
        "remediation": "Check the gaps between terms: equal gaps mean add or subtract the same number; growing or shrinking gaps may mean multiply or divide."
      },
      {
        "misconceptionId": "G6-RULE:d15-B",
        "description": "Chose \\(100\\)",
        "rootCause": "Sequence Rule Misread — Multiplied \\(5 × 20 = 100\\) and never took the \\(3\\) away; the rule has − \\(3\\) as well, so the term is \\(100 − 3 = 97\\).",
        "remediation": "Check the gaps between terms: equal gaps mean add or subtract the same number; growing or shrinking gaps may mean multiply or divide."
      },
      {
        "misconceptionId": "G6-OTHER:d15-C",
        "description": "Chose \\(85\\)",
        "rootCause": "Not Yet Grouped (Grade 6) — Subtracted \\(3\\) from the position first, \\(20 − 3 = 17\\), and then multiplied, \\(5 × 17 = 85\\); the \\(3\\) is taken away after the multiplying, so \\(5 × 20 − 3 = 97\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "d16",
    "order": 16,
    "cluster": "C5",
    "clusterName": "Coordinates, straight-line graphs and rates",
    "tier": "S",
    "question": "Distance \\(60\\), \\(120\\), \\(180\\) km after \\(1\\), \\(2\\), \\(3\\) hours. What is the speed?",
    "options": [
      {
        "text": "\\(180\\) km each hour",
        "correct": false,
        "feedback": "Chose \\(180\\) km each hour. Took the last distance as the speed, but \\(180\\) km took \\(3\\) hours, so each hour covers \\(180 ÷ 3 = 60\\) km.",
        "misconceptionId": "G6-TIME:d16-A"
      },
      {
        "text": "\\(60\\) km each hour",
        "correct": true,
        "feedback": "Correct. The last pair gives \\(180 ÷ 3 = 60\\) km in each hour, and the other pairs agree."
      },
      {
        "text": "\\(3\\) km each hour",
        "correct": false,
        "feedback": "Chose \\(3\\) km each hour. Read the rate from the time numbers, taking the last time of \\(3\\) as the speed; speed is distance per hour, \\(180 ÷ 3 = 60\\).",
        "misconceptionId": "G6-TIME:d16-C"
      },
      {
        "text": "\\(120\\) km each hour",
        "correct": false,
        "feedback": "Chose \\(120\\) km each hour. Averaged the three distances, \\((60 + 120 + 180) ÷ 3 = 120\\), but that is a middle distance and not a rate; each hour adds \\(60\\) km.",
        "misconceptionId": "G6-WRONGOP:d16-D"
      }
    ],
    "backward": "6Dh1 from earlier years covers reading a table or line graph for information, extended here beyond that to saying how fast a quantity changes.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-TIME:d16-A",
        "description": "Chose \\(180\\) km each hour",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — Took the last distance as the speed, but \\(180\\) km took \\(3\\) hours, so each hour covers \\(180 ÷ 3 = 60\\) km.",
        "remediation": "An hour has 60 minutes, not 100; for time zones add or subtract the difference and say which clock the answer uses."
      },
      {
        "misconceptionId": "G6-TIME:d16-C",
        "description": "Chose \\(3\\) km each hour",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — Read the rate from the time numbers, taking the last time of \\(3\\) as the speed; speed is distance per hour, \\(180 ÷ 3 = 60\\).",
        "remediation": "An hour has 60 minutes, not 100; for time zones add or subtract the difference and say which clock the answer uses."
      },
      {
        "misconceptionId": "G6-WRONGOP:d16-D",
        "description": "Chose \\(120\\) km each hour",
        "rootCause": "Wrong Operation Substituted — Averaged the three distances, \\((60 + 120 + 180) ÷ 3 = 120\\), but that is a middle distance and not a rate; each hour adds \\(60\\) km.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "d17",
    "order": 17,
    "cluster": "C3",
    "clusterName": "Functions",
    "tier": "H",
    "question": "Do input → × \\(3\\) → + \\(2\\) and input → + \\(2\\) → × \\(2\\) always agree, and why?",
    "options": [
      {
        "text": "No, input \\(3\\) gives \\(11\\) and \\(10\\)",
        "correct": true,
        "feedback": "Correct. Input \\(2\\) gives \\(8\\) from both, but input \\(3\\) gives \\(3 × 3 + 2 = 11\\) from the first and \\((3 + 2) × 2 = 10\\) from the second, so they do not always agree."
      },
      {
        "text": "Yes, both give \\(8\\) for input \\(2\\)",
        "correct": false,
        "feedback": "Chose Yes, both give \\(8\\) for input \\(2\\). Checked one input, \\(2 × 3 + 2 = 8\\) and \\((2 + 2) × 2 = 8\\), and called it always; another input decides, and \\(3 × 3 + 2 = 11\\) while \\((3 + 2) × 2 = 10\\).",
        "misconceptionId": "G6-OTHER:d17-B"
      },
      {
        "text": "Yes, both use the same numbers \\(3\\) and \\(2\\)",
        "correct": false,
        "feedback": "Chose Yes, both use the same numbers \\(3\\) and \\(2\\). Counted the same numerals as the same outputs, but they act in a different order and on different steps; input \\(3\\) gives \\(11\\) and \\(10\\).",
        "misconceptionId": "G6-COUNT:d17-C"
      },
      {
        "text": "No, input \\(2\\) gives \\(8\\) and \\(10\\)",
        "correct": false,
        "feedback": "Chose No, input \\(2\\) gives \\(8\\) and \\(10\\). Added a second \\(2\\) to the second machine, \\(8 + 2 = 10\\), which it does not have; \\((2 + 2) × 2 = 8\\), so input \\(2\\) agrees and input \\(3\\) is the one that breaks it.",
        "misconceptionId": "G6-MACHINE:d17-D"
      }
    ],
    "backward": "No Stage 6 source covers a function machine, so this is new in this chapter.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-OTHER:d17-B",
        "description": "Chose Yes, both give \\(8\\) for input \\(2\\)",
        "rootCause": "Not Yet Grouped (Grade 6) — Checked one input, \\(2 × 3 + 2 = 8\\) and \\((2 + 2) × 2 = 8\\), and called it always; another input decides, and \\(3 × 3 + 2 = 11\\) while \\((3 + 2) × 2 = 10\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G6-COUNT:d17-C",
        "description": "Chose Yes, both use the same numbers \\(3\\) and \\(2\\)",
        "rootCause": "Counting Off-By-One — Counted the same numerals as the same outputs, but they act in a different order and on different steps; input \\(3\\) gives \\(11\\) and \\(10\\).",
        "remediation": "Count with a small case first and decide whether the end points are included."
      },
      {
        "misconceptionId": "G6-MACHINE:d17-D",
        "description": "Chose No, input \\(2\\) gives \\(8\\) and \\(10\\)",
        "rootCause": "Function Machine Undone in the Wrong Order (Inverse Operation) — Added a second \\(2\\) to the second machine, \\(8 + 2 = 10\\), which it does not have; \\((2 + 2) × 2 = 8\\), so input \\(2\\) agrees and input \\(3\\) is the one that breaks it.",
        "remediation": "Undo a machine from its output: reverse the order of the steps and use each inverse (subtract instead of add, divide instead of multiply)."
      }
    ]
  },
  {
    "itemId": "d18",
    "order": 18,
    "cluster": "C2",
    "clusterName": "The nth term",
    "tier": "H",
    "question": "Finding where \\(129\\) sits in \\(9\\), \\(15\\), \\(21\\), \\(27\\), … Which line contains the first mistake? Line \\(1\\): The terms go up by \\(6\\), so the nth term starts \\(6n\\). Line \\(2\\): At \\(n = 1\\), \\(6n = 6\\) and the first term is \\(9\\), so the nth term is \\(6n + 3\\). Line \\(3\\): Setting \\(6n + 3 = 129\\) gives \\(6n = 129 + 3 = 132\\). Line \\(4\\): So \\(n = 132 ÷ 6 = 22\\).",
    "options": [
      {
        "text": "Line \\(1\\), the step of \\(6\\)",
        "correct": false,
        "feedback": "Chose Line \\(1\\), the step of \\(6\\). Doubted the step, but \\(15 − 9 = 6\\) and \\(21 − 15 = 6\\), so Line \\(1\\) is right; the first mistake comes in Line \\(3\\).",
        "misconceptionId": "G6-STEP:d18-A"
      },
      {
        "text": "Line \\(2\\), the nth term \\(6n + 3\\)",
        "correct": false,
        "feedback": "Chose Line \\(2\\), the nth term \\(6n + 3\\). Doubted the offset, but \\(6 × 1 + 3 = 9\\) gives the first term, so \\(6n + 3\\) is right; the first mistake comes in Line \\(3\\).",
        "misconceptionId": "G6-STEP:d18-B"
      },
      {
        "text": "Line \\(3\\), the step \\(6n = 132\\)",
        "correct": true,
        "feedback": "Correct. Line \\(3\\) added \\(3\\) when the \\(3\\) must be taken away, so \\(6n = 129 − 3 = 126\\) and \\(n = 126 ÷ 6 = 21\\)."
      },
      {
        "text": "Line \\(4\\), the position \\(22\\)",
        "correct": false,
        "feedback": "Chose Line \\(4\\), the position \\(22\\). Doubted the division, but \\(132 ÷ 6 = 22\\) follows from Line \\(3\\); the first mistake is the sign in Line \\(3\\).",
        "misconceptionId": "G6-STEP:d18-D"
      }
    ],
    "backward": "6Ps5 from earlier years covers a letter standing for a number in a rule such as \\(3n − 1\\), extended here beyond 7As.\\(02\\)'s \\(n \\pm a\\) and an to checking a worked rule \\(6n + 3\\) and the position it gives.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-STEP:d18-A",
        "description": "Chose Line \\(1\\), the step of \\(6\\)",
        "rootCause": "Error Location Misidentified — Doubted the step, but \\(15 − 9 = 6\\) and \\(21 − 15 = 6\\), so Line \\(1\\) is right; the first mistake comes in Line \\(3\\).",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G6-STEP:d18-B",
        "description": "Chose Line \\(2\\), the nth term \\(6n + 3\\)",
        "rootCause": "Error Location Misidentified — Doubted the offset, but \\(6 × 1 + 3 = 9\\) gives the first term, so \\(6n + 3\\) is right; the first mistake comes in Line \\(3\\).",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G6-STEP:d18-D",
        "description": "Chose Line \\(4\\), the position \\(22\\)",
        "rootCause": "Error Location Misidentified — Doubted the division, but \\(132 ÷ 6 = 22\\) follows from Line \\(3\\); the first mistake is the sign in Line \\(3\\).",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      }
    ]
  },
  {
    "itemId": "d19",
    "order": 19,
    "cluster": "C2",
    "clusterName": "The nth term",
    "tier": "H",
    "question": "Is \\(145\\) a term of \\(8\\), \\(13\\), \\(18\\), \\(23\\), … and why?",
    "options": [
      {
        "text": "Yes, because \\(145\\) is in the \\(5\\) times table",
        "correct": false,
        "feedback": "Chose Yes, because \\(145\\) is in the \\(5\\) times table. Treated the sequence as the \\(5\\) times table because the step is \\(5\\); the terms \\(8\\), \\(13\\), \\(18\\) are not multiples of \\(5\\), the sequence sits \\(3\\) above that table, and \\(145 − 3 = 142\\) is not a multiple of \\(5\\).",
        "misconceptionId": "G6-WRONGOP:d19-A"
      },
      {
        "text": "No, because \\(145\\) is not in the \\(8\\) times table",
        "correct": false,
        "feedback": "Chose No, because \\(145\\) is not in the \\(8\\) times table. Used the first term \\(8\\) as though it were the step and tested the \\(8\\) times table; \\(13\\) and \\(18\\) are not multiples of \\(8\\), so that table is not the test, and the right test is \\(145 − 3 = 142\\), which is not a multiple of \\(5\\).",
        "misconceptionId": "G6-NTHRULE:d19-B"
      },
      {
        "text": "Yes, because \\(145 + 3 = 148\\) and \\(148\\) is a term",
        "correct": false,
        "feedback": "Chose Yes, because \\(145 + 3 = 148\\) and \\(148\\) is a term. Added the offset \\(3\\) instead of taking it away; \\(148\\) is the 29th term, \\(5 × 29 + 3 = 148\\), but that does not make \\(145\\) a term, because \\(145 − 3 = 142\\) is not a multiple of \\(5\\).",
        "misconceptionId": "G6-OPSWAP:d19-C"
      },
      {
        "text": "No, because the nth term is \\(5n + 3\\) and \\(145 − 3 = 142\\) is not a multiple of \\(5\\)",
        "correct": true,
        "feedback": "Correct. The step is \\(5\\) and \\(5 × 1 = 5\\), so \\(8\\) needs \\(3\\) more: the nth term is \\(5n + 3\\). Then \\(5n + 3 = 145\\) gives \\(5n = 142\\), and \\(142 ÷ 5\\) is not a whole number, so \\(145\\) is not a term."
      }
    ],
    "backward": "6Ps5 from earlier years covers a simple rule in letters such as \\(2n + 5\\), extended here beyond that to finding the rule and testing whether a number belongs, and the form an ± b is extended here beyond 7As.\\(02\\)'s \\(n \\pm a\\) and an.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-WRONGOP:d19-A",
        "description": "Chose Yes, because \\(145\\) is in the \\(5\\) times table",
        "rootCause": "Wrong Operation Substituted — Treated the sequence as the \\(5\\) times table because the step is \\(5\\); the terms \\(8\\), \\(13\\), \\(18\\) are not multiples of \\(5\\), the sequence sits \\(3\\) above that table, and \\(145 − 3 = 142\\) is not a multiple of \\(5\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G6-NTHRULE:d19-B",
        "description": "Chose No, because \\(145\\) is not in the \\(8\\) times table",
        "rootCause": "Nth Rule Built Wrongly (Starting Value Missed) — Used the first term \\(8\\) as though it were the step and tested the \\(8\\) times table; \\(13\\) and \\(18\\) are not multiples of \\(8\\), so that table is not the test, and the right test is \\(145 − 3 = 142\\), which is not a multiple of \\(5\\).",
        "remediation": "The nth term of a linear sequence is (difference)n + c: find c from the first term, c = first term − difference. Check the rule on two terms."
      },
      {
        "misconceptionId": "G6-OPSWAP:d19-C",
        "description": "Chose Yes, because \\(145 + 3 = 148\\) and \\(148\\) is a term",
        "rootCause": "Wrong Operation Substituted — Added the offset \\(3\\) instead of taking it away; \\(148\\) is the 29th term, \\(5 × 29 + 3 = 148\\), but that does not make \\(145\\) a term, because \\(145 − 3 = 142\\) is not a multiple of \\(5\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "d20",
    "order": 20,
    "cluster": "C5",
    "clusterName": "Coordinates, straight-line graphs and rates",
    "tier": "H",
    "question": "Lines \\(x = 2\\) and \\(y = −5\\) meet on \\(y = x\\) + ☐. Which equation is that?",
    "options": [
      {
        "text": "\\(y = x + 7\\)",
        "correct": false,
        "feedback": "Chose \\(y = x + 7\\). Subtracted the other way round, \\(2 − (−5) = 7\\), so the number came out positive; \\(−5 − 2 = −7\\), and \\(2 − 7 = −5\\) fits.",
        "misconceptionId": "G6-SWAP:d20-A"
      },
      {
        "text": "\\(y = x − 7\\)",
        "correct": true,
        "feedback": "Correct. The lines meet at (\\(2\\), \\(−5\\)), and the added number is \\(−5 − 2 = −7\\), so the line is \\(y = x − 7\\)."
      },
      {
        "text": "\\(y = x − 5\\)",
        "correct": false,
        "feedback": "Chose \\(y = x − 5\\). Used the \\(y\\)-value \\(−5\\) as the number to add; \\(2 − 5 = −3\\), not \\(−5\\), so the number is \\(−5 − 2 = −7\\).",
        "misconceptionId": "G6-OTHER:d20-C"
      },
      {
        "text": "\\(y = x − 3\\)",
        "correct": false,
        "feedback": "Chose \\(y = x − 3\\). Added the two coordinates, \\(2 + (−5) = −3\\), instead of finding the gap; \\(−5 − 2 = −7\\), and \\(2 − 3 = −1\\) does not give \\(−5\\).",
        "misconceptionId": "G6-WRONGOP:d20-D"
      }
    ],
    "backward": "Lines parallel to an axis have no Stage 6 source; extended here beyond 6Ps5's rule in letters to the point where two such lines meet.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-SWAP:d20-A",
        "description": "Chose \\(y = x + 7\\)",
        "rootCause": "Values Swapped (Order Confused) — Subtracted the other way round, \\(2 − (−5) = 7\\), so the number came out positive; \\(−5 − 2 = −7\\), and \\(2 − 7 = −5\\) fits.",
        "remediation": "Label each value before using it, and check it goes in the right place in the formula or answer."
      },
      {
        "misconceptionId": "G6-OTHER:d20-C",
        "description": "Chose \\(y = x − 5\\)",
        "rootCause": "Not Yet Grouped (Grade 6) — Used the \\(y\\)-value \\(−5\\) as the number to add; \\(2 − 5 = −3\\), not \\(−5\\), so the number is \\(−5 − 2 = −7\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G6-WRONGOP:d20-D",
        "description": "Chose \\(y = x − 3\\)",
        "rootCause": "Wrong Operation Substituted — Added the two coordinates, \\(2 + (−5) = −3\\), instead of finding the gap; \\(−5 − 2 = −7\\), and \\(2 − 3 = −1\\) does not give \\(−5\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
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
    "question": "True or false, and why: input → × \\(4\\) → + \\(1\\) and input → + \\(1\\) → × \\(3\\) always match.",
    "options": [
      {
        "text": "True, both give \\(9\\) for input \\(2\\)",
        "correct": false,
        "feedback": "Chose True, both give \\(9\\) for input \\(2\\). Checked one input, \\(2 × 4 + 1 = 9\\) and \\((2 + 1) × 3 = 9\\), and called it always; input \\(3\\) gives \\(3 × 4 + 1 = 13\\) but \\((3 + 1) × 3 = 12\\).",
        "misconceptionId": "G6-OTHER:r1-A"
      },
      {
        "text": "True, both outputs grow as the input grows",
        "correct": false,
        "feedback": "Chose True, both outputs grow as the input grows. Compared the direction of change instead of the outputs; both grow, but the first rises by \\(4\\) each time and the second by \\(3\\), so \\(13\\) and \\(12\\) differ.",
        "misconceptionId": "G6-COMPARE:r1-B"
      },
      {
        "text": "False, input \\(3\\) gives \\(13\\) and \\(12\\)",
        "correct": true,
        "feedback": "Correct. Input \\(2\\) gives \\(9\\) from both, but input \\(3\\) gives \\(3 × 4 + 1 = 13\\) from the first and \\((3 + 1) × 3 = 12\\) from the second, so they do not always match."
      },
      {
        "text": "False, input \\(2\\) gives \\(9\\) and \\(3\\)",
        "correct": false,
        "feedback": "Chose False, input \\(2\\) gives \\(9\\) and \\(3\\). Stopped the second machine after its first step, \\(2 + 1 = 3\\), and compared that with \\(9\\); the full machine gives \\((2 + 1) × 3 = 9\\), so input \\(2\\) matches.",
        "misconceptionId": "G6-MACHINE:r1-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for testing whether two machines always agree.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-OTHER:r1-A",
        "description": "Chose True, both give \\(9\\) for input \\(2\\)",
        "rootCause": "Not Yet Grouped (Grade 6) — Checked one input, \\(2 × 4 + 1 = 9\\) and \\((2 + 1) × 3 = 9\\), and called it always; input \\(3\\) gives \\(3 × 4 + 1 = 13\\) but \\((3 + 1) × 3 = 12\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G6-COMPARE:r1-B",
        "description": "Chose True, both outputs grow as the input grows",
        "rootCause": "Values Not Actually Compared — Compared the direction of change instead of the outputs; both grow, but the first rises by \\(4\\) each time and the second by \\(3\\), so \\(13\\) and \\(12\\) differ.",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
      },
      {
        "misconceptionId": "G6-MACHINE:r1-D",
        "description": "Chose False, input \\(2\\) gives \\(9\\) and \\(3\\)",
        "rootCause": "Function Machine Undone in the Wrong Order (Inverse Operation) — Stopped the second machine after its first step, \\(2 + 1 = 3\\), and compared that with \\(9\\); the full machine gives \\((2 + 1) × 3 = 9\\), so input \\(2\\) matches.",
        "remediation": "Undo a machine from its output: reverse the order of the steps and use each inverse (subtract instead of add, divide instead of multiply)."
      }
    ]
  },
  {
    "itemId": "r2",
    "order": 2,
    "cluster": "C2",
    "clusterName": "The nth term",
    "question": "A learner finds which term of \\(10\\), \\(15\\), \\(20\\), \\(25\\), … is \\(105\\). Which line contains the first mistake? Line \\(1\\): The terms go up by \\(5\\), so the nth term starts \\(5n\\). Line \\(2\\): The nth term is \\(5n\\), because the terms are multiples of \\(5\\). Line \\(3\\): Setting \\(5n = 105\\) gives \\(n = 105 ÷ 5\\). Line \\(4\\): So \\(105\\) is the 21st term.",
    "options": [
      {
        "text": "Line \\(1\\), the step of \\(5\\)",
        "correct": false,
        "feedback": "Chose Line \\(1\\), the step of \\(5\\). Doubted the step, but \\(15 − 10 = 5\\) and \\(20 − 15 = 5\\), so Line \\(1\\) is right; the first mistake comes in Line \\(2\\).",
        "misconceptionId": "G6-STEP:r2-A"
      },
      {
        "text": "Line \\(4\\), the 21st term",
        "correct": false,
        "feedback": "Chose Line \\(4\\), the 21st term. Questioned the answer, but \\(21\\) comes from \\(105 ÷ 5\\) in Line \\(3\\) and fits the rule in Line \\(2\\); the first mistake is that rule.",
        "misconceptionId": "G6-STEP:r2-B"
      },
      {
        "text": "Line \\(3\\), the division \\(105 ÷ 5\\)",
        "correct": false,
        "feedback": "Chose Line \\(3\\), the division \\(105 ÷ 5\\). Questioned the division, but \\(105 ÷ 5 = 21\\) follows from the rule in Line \\(2\\); the rule itself is where the working goes wrong.",
        "misconceptionId": "G6-RULE:r2-C"
      },
      {
        "text": "Line \\(2\\), the nth term \\(5n\\)",
        "correct": true,
        "feedback": "Correct. \\(5n\\) gives \\(5\\) at \\(n = 1\\) but the first term is \\(10\\), so the offset \\(5\\) was dropped and the nth term is \\(5n + 5\\); then \\(5n + 5 = 105\\) gives \\(5n = 100\\) and \\(n = 20\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the first wrong line in a worked rule and its position.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-STEP:r2-A",
        "description": "Chose Line \\(1\\), the step of \\(5\\)",
        "rootCause": "Error Location Misidentified — Doubted the step, but \\(15 − 10 = 5\\) and \\(20 − 15 = 5\\), so Line \\(1\\) is right; the first mistake comes in Line \\(2\\).",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G6-STEP:r2-B",
        "description": "Chose Line \\(4\\), the 21st term",
        "rootCause": "Error Location Misidentified — Questioned the answer, but \\(21\\) comes from \\(105 ÷ 5\\) in Line \\(3\\) and fits the rule in Line \\(2\\); the first mistake is that rule.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G6-RULE:r2-C",
        "description": "Chose Line \\(3\\), the division \\(105 ÷ 5\\)",
        "rootCause": "Sequence Rule Misread — Questioned the division, but \\(105 ÷ 5 = 21\\) follows from the rule in Line \\(2\\); the rule itself is where the working goes wrong.",
        "remediation": "Check the gaps between terms: equal gaps mean add or subtract the same number; growing or shrinking gaps may mean multiply or divide."
      }
    ]
  },
  {
    "itemId": "r3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "The nth term",
    "question": "Does \\(2\\), \\(8\\), \\(14\\), \\(20\\), … contain \\(110\\), and why?",
    "options": [
      {
        "text": "Yes, because the nth term is \\(6n − 4\\) and \\(110 + 4 = 114\\), which is \\(6 × 19\\)",
        "correct": true,
        "feedback": "Correct. The step is \\(6\\) and \\(6 × 1 = 6\\), so \\(2\\) needs \\(4\\) less: the nth term is \\(6n − 4\\). Then \\(6n − 4 = 110\\) gives \\(6n = 114\\), and \\(114 ÷ 6 = 19\\), so \\(110\\) is the 19th term."
      },
      {
        "text": "No, because \\(110\\) is further on than the terms listed",
        "correct": false,
        "feedback": "Chose No, because \\(110\\) is further on than the terms listed. Took the four terms shown as the whole sequence; the dots mean it goes on, and \\(6 × 19 − 4 = 110\\) shows \\(110\\) is the 19th term.",
        "misconceptionId": "G6-OTHER:r3-B"
      },
      {
        "text": "Yes, because every term is even and \\(110\\) is even",
        "correct": false,
        "feedback": "Chose Yes, because every term is even and \\(110\\) is even. Matched a feature of the terms instead of testing the number; \\(112\\) is even too, but \\(6n − 4 = 112\\) gives \\(6n = 116\\), which is not a multiple of \\(6\\), so being even is not enough.",
        "misconceptionId": "G6-WRONGOP:r3-C"
      },
      {
        "text": "No, because \\(110\\) is not in the \\(6\\) times table",
        "correct": false,
        "feedback": "Chose No, because \\(110\\) is not in the \\(6\\) times table. Matched the step \\(6\\) to a times table; the terms \\(2\\), \\(8\\), \\(14\\) are not multiples of \\(6\\), so the sequence is \\(4\\) less than the \\(6\\) times table, and \\(110 + 4 = 114\\) is \\(6 × 19\\).",
        "misconceptionId": "G6-WRONGOP:r3-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for testing whether a number is a term.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-OTHER:r3-B",
        "description": "Chose No, because \\(110\\) is further on than the terms listed",
        "rootCause": "Not Yet Grouped (Grade 6) — Took the four terms shown as the whole sequence; the dots mean it goes on, and \\(6 × 19 − 4 = 110\\) shows \\(110\\) is the 19th term.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G6-WRONGOP:r3-C",
        "description": "Chose Yes, because every term is even and \\(110\\) is even",
        "rootCause": "Wrong Operation Substituted — Matched a feature of the terms instead of testing the number; \\(112\\) is even too, but \\(6n − 4 = 112\\) gives \\(6n = 116\\), which is not a multiple of \\(6\\), so being even is not enough.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G6-WRONGOP:r3-D",
        "description": "Chose No, because \\(110\\) is not in the \\(6\\) times table",
        "rootCause": "Wrong Operation Substituted — Matched the step \\(6\\) to a times table; the terms \\(2\\), \\(8\\), \\(14\\) are not multiples of \\(6\\), so the sequence is \\(4\\) less than the \\(6\\) times table, and \\(110 + 4 = 114\\) is \\(6 × 19\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "r4",
    "order": 4,
    "cluster": "C2",
    "clusterName": "The nth term",
    "question": "The nth term is \\(5n − 2\\). Which statement is true?",
    "options": [
      {
        "text": "Position \\(58\\) holds the term \\(12\\).",
        "correct": false,
        "feedback": "Chose Position \\(58\\) holds the term \\(12\\). Swapped the position and the term; \\(58\\) is the term at position \\(12\\), because \\(5 × 12 − 2 = 58\\), so the \\(12\\) is the position.",
        "misconceptionId": "G6-SWAP:r4-A"
      },
      {
        "text": "Position \\(12\\) holds the term \\(58\\).",
        "correct": true,
        "feedback": "Correct. Position \\(12\\) means \\(n = 12\\), so \\(5n − 2 = 5 × 12 − 2 = 60 − 2 = 58\\), with \\(12\\) the position and \\(58\\) the term."
      },
      {
        "text": "Position \\(12\\) holds the term \\(70\\).",
        "correct": false,
        "feedback": "Chose Position \\(12\\) holds the term \\(70\\). Combined \\(12 + 2 = 14\\) before multiplying, \\(5 × 14 = 70\\); the \\(2\\) is taken away after the multiplying, so \\(5 × 12 − 2 = 58\\).",
        "misconceptionId": "G6-REARRANGE:r4-C"
      },
      {
        "text": "Position \\(12\\) holds the term \\(62\\).",
        "correct": false,
        "feedback": "Chose Position \\(12\\) holds the term \\(62\\). Added the \\(2\\) instead of subtracting it, \\(5 × 12 + 2 = 62\\); the rule subtracts, so \\(5 × 12 − 2 = 58\\).",
        "misconceptionId": "G6-OPSWAP:r4-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for keeping the position and the term apart.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-SWAP:r4-A",
        "description": "Chose Position \\(58\\) holds the term \\(12\\).",
        "rootCause": "Values Swapped (Order Confused) — Swapped the position and the term; \\(58\\) is the term at position \\(12\\), because \\(5 × 12 − 2 = 58\\), so the \\(12\\) is the position.",
        "remediation": "Label each value before using it, and check it goes in the right place in the formula or answer."
      },
      {
        "misconceptionId": "G6-REARRANGE:r4-C",
        "description": "Chose Position \\(12\\) holds the term \\(70\\).",
        "rootCause": "Inverse Operations Applied in Wrong Order — Combined \\(12 + 2 = 14\\) before multiplying, \\(5 × 14 = 70\\); the \\(2\\) is taken away after the multiplying, so \\(5 × 12 − 2 = 58\\).",
        "remediation": "To change the subject, undo the operations in reverse order, doing the same to both sides each time."
      },
      {
        "misconceptionId": "G6-OPSWAP:r4-D",
        "description": "Chose Position \\(12\\) holds the term \\(62\\).",
        "rootCause": "Wrong Operation Substituted — Added the \\(2\\) instead of subtracting it, \\(5 × 12 + 2 = 62\\); the rule subtracts, so \\(5 × 12 − 2 = 58\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "r5",
    "order": 5,
    "cluster": "C5",
    "clusterName": "Coordinates, straight-line graphs and rates",
    "question": "Which quadrant holds the point (\\(−8\\), \\(y\\)) when \\(y = x + 5\\)?",
    "options": [
      {
        "text": "Quadrant \\(1\\), where \\(x &gt; 0\\) and \\(y &gt; 0\\)",
        "correct": false,
        "feedback": "Chose Quadrant \\(1\\), where \\(x &gt; 0\\) and \\(y &gt; 0\\). Dropped the minus sign on \\(x\\) and worked \\(8 + 5 = 13\\), giving (\\(8\\), \\(13\\)); \\(x\\) is \\(−8\\) and \\(y\\) is \\(−8 + 5 = −3\\).",
        "misconceptionId": "G6-SIGN:r5-A"
      },
      {
        "text": "Quadrant \\(2\\), where \\(x &lt; 0\\) and \\(y &gt; 0\\)",
        "correct": false,
        "feedback": "Chose Quadrant \\(2\\), where \\(x &lt; 0\\) and \\(y &gt; 0\\). Found \\(8 − 5 = 3\\) and kept it positive, giving (\\(−8\\), \\(3\\)); the sum \\(−8 + 5\\) is \\(−3\\), which is negative.",
        "misconceptionId": "G6-SIGN:r5-B"
      },
      {
        "text": "Quadrant \\(4\\), where \\(x &gt; 0\\) and \\(y &lt; 0\\)",
        "correct": false,
        "feedback": "Chose Quadrant \\(4\\), where \\(x &gt; 0\\) and \\(y &lt; 0\\). Took \\(x\\) as \\(8\\) and kept \\(y = −3\\), giving (\\(8\\), \\(−3\\)); \\(x\\) is given as \\(−8\\), so it stays negative.",
        "misconceptionId": "G6-SIGN:r5-C"
      },
      {
        "text": "Quadrant \\(3\\), where \\(x &lt; 0\\) and \\(y &lt; 0\\)",
        "correct": true,
        "feedback": "Correct. Here \\(y = −8 + 5 = −3\\), so the point is (\\(−8\\), \\(−3\\)); \\(x\\) and \\(y\\) are both negative, which is quadrant \\(3\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for placing a point whose coordinate is given by comparison.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-SIGN:r5-A",
        "description": "Chose Quadrant \\(1\\), where \\(x &gt; 0\\) and \\(y &gt; 0\\)",
        "rootCause": "Sign Error (Negative Numbers) — Dropped the minus sign on \\(x\\) and worked \\(8 + 5 = 13\\), giving (\\(8\\), \\(13\\)); \\(x\\) is \\(−8\\) and \\(y\\) is \\(−8 + 5 = −3\\).",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G6-SIGN:r5-B",
        "description": "Chose Quadrant \\(2\\), where \\(x &lt; 0\\) and \\(y &gt; 0\\)",
        "rootCause": "Sign Error (Negative Numbers) — Found \\(8 − 5 = 3\\) and kept it positive, giving (\\(−8\\), \\(3\\)); the sum \\(−8 + 5\\) is \\(−3\\), which is negative.",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G6-SIGN:r5-C",
        "description": "Chose Quadrant \\(4\\), where \\(x &gt; 0\\) and \\(y &lt; 0\\)",
        "rootCause": "Sign Error (Negative Numbers) — Took \\(x\\) as \\(8\\) and kept \\(y = −3\\), giving (\\(8\\), \\(−3\\)); \\(x\\) is given as \\(−8\\), so it stays negative.",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      }
    ]
  },
  {
    "itemId": "r6",
    "order": 6,
    "cluster": "C5",
    "clusterName": "Coordinates, straight-line graphs and rates",
    "question": "\\(x\\) pens cost \\(y\\) rupees at ₹\\(9\\) each. Which point lies on the line?",
    "options": [
      {
        "text": "(\\(4\\), \\(9\\))",
        "correct": false,
        "feedback": "Chose (\\(4\\), \\(9\\)). Gave the price of one pen as the cost of \\(4\\) pens; \\(4\\) pens cost \\(9 × 4 = 36\\) rupees, so the point is (\\(4\\), \\(36\\)).",
        "misconceptionId": "G6-OTHER:r6-A"
      },
      {
        "text": "(\\(4\\), \\(36\\))",
        "correct": true,
        "feedback": "Correct. Each pen costs ₹\\(9\\), so \\(y = 9x\\), and \\(4\\) pens cost \\(9 × 4 = 36\\) rupees, the point (\\(4\\), \\(36\\))."
      },
      {
        "text": "(\\(36\\), \\(4\\))",
        "correct": false,
        "feedback": "Chose (\\(36\\), \\(4\\)). Worked out the cost \\(9 × 4 = 36\\) but wrote it first; the pair is (pens, rupees), so the point is (\\(4\\), \\(36\\)).",
        "misconceptionId": "G6-PAIRS:r6-C"
      },
      {
        "text": "(\\(4\\), \\(94\\))",
        "correct": false,
        "feedback": "Chose (\\(4\\), \\(94\\)). Wrote the \\(9\\) and the \\(4\\) side by side as \\(94\\); the cost is \\(9 × 4 = 36\\), so the point is (\\(4\\), \\(36\\)).",
        "misconceptionId": "G6-OTHER:r6-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding a point on the line of a rule.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-OTHER:r6-A",
        "description": "Chose (\\(4\\), \\(9\\))",
        "rootCause": "Not Yet Grouped (Grade 6) — Gave the price of one pen as the cost of \\(4\\) pens; \\(4\\) pens cost \\(9 × 4 = 36\\) rupees, so the point is (\\(4\\), \\(36\\)).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G6-PAIRS:r6-C",
        "description": "Chose (\\(36\\), \\(4\\))",
        "rootCause": "Adding in a Good Order Not Used (Method Choice) — Worked out the cost \\(9 × 4 = 36\\) but wrote it first; the pair is (pens, rupees), so the point is (\\(4\\), \\(36\\)).",
        "remediation": "Look for numbers that make 10 or 100 together and add those first; pick the method that suits the numbers."
      },
      {
        "misconceptionId": "G6-OTHER:r6-D",
        "description": "Chose (\\(4\\), \\(94\\))",
        "rootCause": "Not Yet Grouped (Grade 6) — Wrote the \\(9\\) and the \\(4\\) side by side as \\(94\\); the cost is \\(9 × 4 = 36\\), so the point is (\\(4\\), \\(36\\)).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "r7",
    "order": 7,
    "cluster": "C2",
    "clusterName": "The nth term",
    "question": "Which line contains the first mistake? Line \\(1\\): \\(13 − 9 = 4\\), so the rule starts with \\(4n\\). Line \\(2\\): \\(9 − 4 = 5\\), so the nth term is \\(4n − 5\\). Line \\(3\\): The 15th term is \\(4 × 15 − 5\\). Line \\(4\\): \\(60 − 5 = 55\\).",
    "options": [
      {
        "text": "Line \\(2\\): \\(9 − 4 = 5\\), so \\(4n − 5\\)",
        "correct": true,
        "feedback": "Correct. The offset \\(9 − 4 = 5\\) is added, not subtracted, so the rule is \\(4n + 5\\); Line \\(2\\) wrote \\(4n − 5\\), which gives \\(4 × 1 − 5 = −1\\) at \\(n = 1\\), not \\(9\\)."
      },
      {
        "text": "Line \\(1\\): \\(13 − 9 = 4\\), so \\(4n\\)",
        "correct": false,
        "feedback": "Chose Line \\(1\\): \\(13 − 9 = 4\\), so \\(4n\\). Thought the step should be the first term \\(9\\) and doubted the \\(4\\); the step is \\(13 − 9 = 4\\), and \\(4n\\) gives \\(4\\), \\(8\\), \\(12\\), so Line \\(1\\) is correct.",
        "misconceptionId": "G6-STEPCOUNT:r7-B"
      },
      {
        "text": "Line \\(3\\): the 15th term is \\(4 × 15 − 5\\)",
        "correct": false,
        "feedback": "Chose Line \\(3\\): the 15th term is \\(4 × 15 − 5\\). Thought the 15th term needed \\(14\\) steps and doubted the \\(15\\); the 15th term has \\(n = 15\\), so putting \\(15\\) in place of \\(n\\) is right, and Line \\(3\\) is correct.",
        "misconceptionId": "G6-STEPCOUNT:r7-C"
      },
      {
        "text": "Line \\(4\\): \\(60 − 5 = 55\\)",
        "correct": false,
        "feedback": "Chose Line \\(4\\): \\(60 − 5 = 55\\). Checked only the final sum; \\(60 − 5 = 55\\) is true, and the mistake is earlier, because the rule \\(4n − 5\\) gives \\(−1\\) at \\(n = 1\\), not the first term \\(9\\).",
        "misconceptionId": "G6-INCOMPLETE:r7-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for spotting the first wrong step in a far term.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-STEPCOUNT:r7-B",
        "description": "Chose Line \\(1\\): \\(13 − 9 = 4\\), so \\(4n\\)",
        "rootCause": "Counting Pattern Step Misapplied — Thought the step should be the first term \\(9\\) and doubted the \\(4\\); the step is \\(13 − 9 = 4\\), and \\(4n\\) gives \\(4\\), \\(8\\), \\(12\\), so Line \\(1\\) is correct.",
        "remediation": "Find the size of one step, check the direction (up or down), and count the steps one at a time."
      },
      {
        "misconceptionId": "G6-STEPCOUNT:r7-C",
        "description": "Chose Line \\(3\\): the 15th term is \\(4 × 15 − 5\\)",
        "rootCause": "Counting Pattern Step Misapplied — Thought the 15th term needed \\(14\\) steps and doubted the \\(15\\); the 15th term has \\(n = 15\\), so putting \\(15\\) in place of \\(n\\) is right, and Line \\(3\\) is correct.",
        "remediation": "Find the size of one step, check the direction (up or down), and count the steps one at a time."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:r7-D",
        "description": "Chose Line \\(4\\): \\(60 − 5 = 55\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Checked only the final sum; \\(60 − 5 = 55\\) is true, and the mistake is earlier, because the rule \\(4n − 5\\) gives \\(−1\\) at \\(n = 1\\), not the first term \\(9\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "r8",
    "order": 8,
    "cluster": "C1",
    "clusterName": "Sequences and term-to-term rules",
    "question": "Which description fits the line \\(y = −2\\)?",
    "options": [
      {
        "text": "Vertical, through (\\(−2\\), \\(5\\))",
        "correct": false,
        "feedback": "Chose Vertical, through (\\(−2\\), \\(5\\)). Read \\(y = −2\\) as a line standing at \\(−2\\) and took (\\(−2\\), \\(5\\)) on it; \\(y = −2\\) fixes the second number, giving (\\(5\\), \\(−2\\)) on a horizontal line.",
        "misconceptionId": "G6-AXISLINE:r8-A"
      },
      {
        "text": "Horizontal, through (\\(5\\), \\(2\\))",
        "correct": false,
        "feedback": "Chose Horizontal, through (\\(5\\), \\(2\\)). Dropped the minus sign from \\(−2\\) when choosing the point; \\(y\\) is \\(−2\\), so (\\(5\\), \\(−2\\)) is on the line, and (\\(5\\), \\(2\\)) is not.",
        "misconceptionId": "G6-SIGN:r8-B"
      },
      {
        "text": "Horizontal, through (\\(5\\), \\(−2\\))",
        "correct": true,
        "feedback": "Correct. On \\(y = −2\\) every point has second number \\(−2\\), so (\\(5\\), \\(−2\\)) is on it, and points at the same height make a horizontal line."
      },
      {
        "text": "Horizontal, through (\\(−5\\), \\(2\\))",
        "correct": false,
        "feedback": "Chose Horizontal, through (\\(−5\\), \\(2\\)). Moved the minus sign from the second number onto the first, making (\\(−5\\), \\(2\\)); the second number must be \\(−2\\), as in (\\(5\\), \\(−2\\)).",
        "misconceptionId": "G6-SIGN:r8-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for naming and describing a line parallel to an axis.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-AXISLINE:r8-A",
        "description": "Chose Vertical, through (\\(−2\\), \\(5\\))",
        "rootCause": "Vertical and Horizontal Lines Confused (Axis Lines) — Read \\(y = −2\\) as a line standing at \\(−2\\) and took (\\(−2\\), \\(5\\)) on it; \\(y = −2\\) fixes the second number, giving (\\(5\\), \\(−2\\)) on a horizontal line.",
        "remediation": "x = a is a vertical line (parallel to the y axis) through (a, 0); y = b is a horizontal line (parallel to the x axis) through (0, b)."
      },
      {
        "misconceptionId": "G6-SIGN:r8-B",
        "description": "Chose Horizontal, through (\\(5\\), \\(2\\))",
        "rootCause": "Sign Error (Negative Numbers) — Dropped the minus sign from \\(−2\\) when choosing the point; \\(y\\) is \\(−2\\), so (\\(5\\), \\(−2\\)) is on the line, and (\\(5\\), \\(2\\)) is not.",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G6-SIGN:r8-D",
        "description": "Chose Horizontal, through (\\(−5\\), \\(2\\))",
        "rootCause": "Sign Error (Negative Numbers) — Moved the minus sign from the second number onto the first, making (\\(−5\\), \\(2\\)); the second number must be \\(−2\\), as in (\\(5\\), \\(−2\\)).",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      }
    ]
  },
  {
    "itemId": "r9",
    "order": 9,
    "cluster": "C5",
    "clusterName": "Coordinates, straight-line graphs and rates",
    "question": "Which line contains the first mistake? Line \\(1\\): In \\(3\\), \\(−2\\), \\(−7\\), …, the step is \\(−2 − 3 = −5\\). Line \\(2\\): The 6th term is \\(3 + 6 × (−5)\\). Line \\(3\\): This is \\(3 − 30 = −27\\). Line \\(4\\): So the 6th term is \\(−27\\).",
    "options": [
      {
        "text": "Line \\(1\\): the step \\(−2 − 3 = −5\\)",
        "correct": false,
        "feedback": "Chose Line \\(1\\): the step \\(−2 − 3 = −5\\). Subtracted the other way round, \\(3 − (−2) = 5\\), and decided the step should be +\\(5\\); the terms fall, so \\(−2 − 3 = −5\\) is right.",
        "misconceptionId": "G6-SWAP:r9-A"
      },
      {
        "text": "Line \\(2\\): \\(3 + 6 × (−5)\\)",
        "correct": true,
        "feedback": "Correct. The 6th term is five steps after the first, so Line \\(2\\) should read \\(3 + 5 × (−5) = 3 − 25 = −22\\)."
      },
      {
        "text": "Line \\(3\\): \\(3 − 30 = −27\\)",
        "correct": false,
        "feedback": "Chose Line \\(3\\): \\(3 − 30 = −27\\). Doubted a negative answer, but \\(3 − 30 = −27\\) is true, because \\(30\\) is more than \\(3\\).",
        "misconceptionId": "G6-SIGN:r9-C"
      },
      {
        "text": "Line \\(4\\): the 6th term is \\(−27\\)",
        "correct": false,
        "feedback": "Chose Line \\(4\\): the 6th term is \\(−27\\). Picked the line holding the final answer; that line only repeats Line \\(3\\), and the first slip was in Line \\(2\\).",
        "misconceptionId": "G6-INCOMPLETE:r9-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the first wrong line in a worked sequence.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-SWAP:r9-A",
        "description": "Chose Line \\(1\\): the step \\(−2 − 3 = −5\\)",
        "rootCause": "Values Swapped (Order Confused) — Subtracted the other way round, \\(3 − (−2) = 5\\), and decided the step should be +\\(5\\); the terms fall, so \\(−2 − 3 = −5\\) is right.",
        "remediation": "Label each value before using it, and check it goes in the right place in the formula or answer."
      },
      {
        "misconceptionId": "G6-SIGN:r9-C",
        "description": "Chose Line \\(3\\): \\(3 − 30 = −27\\)",
        "rootCause": "Sign Error (Negative Numbers) — Doubted a negative answer, but \\(3 − 30 = −27\\) is true, because \\(30\\) is more than \\(3\\).",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:r9-D",
        "description": "Chose Line \\(4\\): the 6th term is \\(−27\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Picked the line holding the final answer; that line only repeats Line \\(3\\), and the first slip was in Line \\(2\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "r10",
    "order": 10,
    "cluster": "C4",
    "clusterName": "Words and functions in two variables",
    "question": "Ages: \\(x = 3\\), \\(4\\), \\(5\\) and \\(y = 6\\), \\(7\\), \\(8\\). Find \\(y\\) when \\(x = 12\\).",
    "options": [
      {
        "text": "\\(y = 24\\)",
        "correct": false,
        "feedback": "Chose \\(y = 24\\). Doubled the input \\(12\\) because the first pair, \\(3\\) and \\(6\\), looks like \\(y = 2x\\); the next pair breaks that rule, since \\(2 × 4 = 8\\) and not \\(7\\).",
        "misconceptionId": "G6-PAIRS:r10-A"
      },
      {
        "text": "\\(y = 18\\)",
        "correct": false,
        "feedback": "Chose \\(y = 18\\). Took the first \\(y\\) value, \\(6\\), as the constant and added it to \\(12\\); the constant is \\(y − x = 3\\) in every row, so \\(y = 12 + 3 = 15\\).",
        "misconceptionId": "G6-NTHRULE:r10-B"
      },
      {
        "text": "\\(y = 15\\)",
        "correct": true,
        "feedback": "Correct. In every row \\(y − x = 3\\) (\\(6 − 3\\), \\(7 − 4\\), \\(8 − 5\\)), so \\(y = x + 3\\) and \\(x = 12\\) gives \\(y = 12 + 3 = 15\\)."
      },
      {
        "text": "\\(y = 36\\)",
        "correct": false,
        "feedback": "Chose \\(y = 36\\). Took the constant \\(3\\) as a multiplier and worked out \\(3 × 12 = 36\\); the \\(3\\) is added to \\(x\\), so \\(y = 12 + 3 = 15\\).",
        "misconceptionId": "G6-OTHER:r10-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding a rule from a table and using it for a new input.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-PAIRS:r10-A",
        "description": "Chose \\(y = 24\\)",
        "rootCause": "Adding in a Good Order Not Used (Method Choice) — Doubled the input \\(12\\) because the first pair, \\(3\\) and \\(6\\), looks like \\(y = 2x\\); the next pair breaks that rule, since \\(2 × 4 = 8\\) and not \\(7\\).",
        "remediation": "Look for numbers that make 10 or 100 together and add those first; pick the method that suits the numbers."
      },
      {
        "misconceptionId": "G6-NTHRULE:r10-B",
        "description": "Chose \\(y = 18\\)",
        "rootCause": "Nth Rule Built Wrongly (Starting Value Missed) — Took the first \\(y\\) value, \\(6\\), as the constant and added it to \\(12\\); the constant is \\(y − x = 3\\) in every row, so \\(y = 12 + 3 = 15\\).",
        "remediation": "The nth term of a linear sequence is (difference)n + c: find c from the first term, c = first term − difference. Check the rule on two terms."
      },
      {
        "misconceptionId": "G6-OTHER:r10-D",
        "description": "Chose \\(y = 36\\)",
        "rootCause": "Not Yet Grouped (Grade 6) — Took the constant \\(3\\) as a multiplier and worked out \\(3 × 12 = 36\\); the \\(3\\) is added to \\(x\\), so \\(y = 12 + 3 = 15\\).",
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
  subtitle: "Grade 6 · Level 4 · Speed & Strategy · Olympiad Simulation",
  description: "A 28-minute timed diagnostic mixing Speed, Core, Hard and Trap items across every sequences, functions and graphs cluster.",
  clusterNames: CLUSTER_NAMES,
  gateReviewHTML: "<p><strong>Warm-up done.</strong> The first 16 diagnostic questions are timed: you have 28 minutes for them. Some are quick; others take two or three steps, so plan your time. Some look routine but hide a common pitfall: read each question carefully before you answer. The last 4 diagnostic questions are challenge questions and are not timed. The re-check questions after the diagnostic are not timed either. If a question is eating your time, make your best choice and move on.</p><p>Each question carries a tier letter, which records how we built the question rather than telling you anything you need in order to answer it.</p><p>You will meet all six topics, mixed together. The clock starts when you continue, and it stops after question 16.</p>",
  timedSeconds: 1680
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
