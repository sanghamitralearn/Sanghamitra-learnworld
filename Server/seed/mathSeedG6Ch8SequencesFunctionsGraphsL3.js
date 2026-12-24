// Sequences, Functions and Graphs — Grade 6, Level 3 (Synthesis).
// Warm-up, diagnostic and spaced recheck items, converted from
// ch08-sequences-functions-graphs-level-3.json (v4 text bank) by seed/tools/convertG6Json.js.
// Run with: node seed/mathSeedG6Ch8SequencesFunctionsGraphsL3.js
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const MathChapter = require('../model/MathChapter');
const MathQuestion = require('../model/MathQuestion');

const GRADE = "grade-6";
const GRADE_LABEL = "Grade 6";
const CHAPTER_SLUG = "ch-8-sequences-functions-graphs";
const CHAPTER_NAME = "Sequences, Functions and Graphs";
const LEVEL = 3;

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
    "question": "Which list fills the gap in \\(8\\), ☐, \\(20\\), \\(26\\)?",
    "options": [
      {
        "text": "\\(8\\), \\(16\\), \\(20\\), \\(26\\)",
        "correct": false,
        "feedback": "Chose \\(8\\), \\(16\\), \\(20\\), \\(26\\). Added the first term \\(8\\) to itself, \\(8 + 8 = 16\\), taking \\(8\\) for the step; the step is \\(26 − 20 = 6\\), so the missing term is \\(8 + 6 = 14\\).",
        "misconceptionId": "G6-STEPCOUNT:w1-A"
      },
      {
        "text": "\\(8\\), \\(28\\), \\(20\\), \\(26\\)",
        "correct": false,
        "feedback": "Chose \\(8\\), \\(28\\), \\(20\\), \\(26\\). Added the terms either side, \\(8 + 20 = 28\\), and gave the total as the missing term; the missing term is one step after \\(8\\), \\(8 + 6 = 14\\).",
        "misconceptionId": "G6-STEPCOUNT:w1-B"
      },
      {
        "text": "\\(8\\), \\(14\\), \\(20\\), \\(26\\)",
        "correct": true,
        "feedback": "Correct. The step is \\(26 − 20 = 6\\), so the missing term is \\(8 + 6 = 14\\), and \\(14 + 6 = 20\\) checks it."
      },
      {
        "text": "\\(8\\), \\(12\\), \\(20\\), \\(26\\)",
        "correct": false,
        "feedback": "Chose \\(8\\), \\(12\\), \\(20\\), \\(26\\). Subtracted the terms either side, \\(20 − 8 = 12\\), and gave the gap across two steps as the term; one step is \\(26 − 20 = 6\\), so the term is \\(8 + 6 = 14\\).",
        "misconceptionId": "G6-POSITION:w1-D"
      }
    ],
    "retryHint": "Use the two terms that sit side by side to find the step first.",
    "backward": "6Nn15 from earlier years covers recognising a number sequence and continuing it, extended here beyond continuing to a missing term.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-STEPCOUNT:w1-A",
        "description": "Chose \\(8\\), \\(16\\), \\(20\\), \\(26\\)",
        "rootCause": "Counting Pattern Step Misapplied — Added the first term \\(8\\) to itself, \\(8 + 8 = 16\\), taking \\(8\\) for the step; the step is \\(26 − 20 = 6\\), so the missing term is \\(8 + 6 = 14\\).",
        "remediation": "Find the size of one step, check the direction (up or down), and count the steps one at a time."
      },
      {
        "misconceptionId": "G6-STEPCOUNT:w1-B",
        "description": "Chose \\(8\\), \\(28\\), \\(20\\), \\(26\\)",
        "rootCause": "Counting Pattern Step Misapplied — Added the terms either side, \\(8 + 20 = 28\\), and gave the total as the missing term; the missing term is one step after \\(8\\), \\(8 + 6 = 14\\).",
        "remediation": "Find the size of one step, check the direction (up or down), and count the steps one at a time."
      },
      {
        "misconceptionId": "G6-POSITION:w1-D",
        "description": "Chose \\(8\\), \\(12\\), \\(20\\), \\(26\\)",
        "rootCause": "Position and Value Mixed Up (Nth Rule) — Subtracted the terms either side, \\(20 − 8 = 12\\), and gave the gap across two steps as the term; one step is \\(26 − 20 = 6\\), so the term is \\(8 + 6 = 14\\).",
        "remediation": "The position n says where a term is; the term is its value. To find which term has a value, solve the nth-term rule for n, and check by substituting."
      }
    ]
  },
  {
    "itemId": "w2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Words and functions in two variables",
    "question": "\\(y = 12x\\) is a fare. Which \\(y\\) values go with \\(x = 2\\), \\(5\\), \\(9\\)?",
    "options": [
      {
        "text": "\\(12\\), \\(12\\), \\(12\\)",
        "correct": false,
        "feedback": "Chose \\(12\\), \\(12\\), \\(12\\). Wrote the \\(12\\) for every row and ignored \\(x\\); the fare grows with \\(x\\), so \\(x = 2\\) gives \\(12 × 2 = 24\\).",
        "misconceptionId": "G6-INCOMPLETE:w2-A"
      },
      {
        "text": "\\(14\\), \\(17\\), \\(21\\)",
        "correct": false,
        "feedback": "Chose \\(14\\), \\(17\\), \\(21\\). Added \\(12\\) to each \\(x\\) instead of multiplying, giving \\(2 + 12 = 14\\), \\(5 + 12 = 17\\) and \\(9 + 12 = 21\\); the rule multiplies.",
        "misconceptionId": "G6-OPSWAP:w2-B"
      },
      {
        "text": "\\(24\\), \\(27\\), \\(31\\)",
        "correct": false,
        "feedback": "Chose \\(24\\), \\(27\\), \\(31\\). Worked out \\(y = 24\\) for \\(x = 2\\) and then added \\(22\\) for every row, so \\(5 + 22 = 27\\) and \\(9 + 22 = 31\\); the rule must fit every row, and \\(12 × 5 = 60\\).",
        "misconceptionId": "G6-RULE:w2-C"
      },
      {
        "text": "\\(24\\), \\(60\\), \\(108\\)",
        "correct": true,
        "feedback": "Correct. Multiply each \\(x\\) by \\(12\\): \\(12 × 2 = 24\\), \\(12 × 5 = 60\\) and \\(12 × 9 = 108\\)."
      }
    ],
    "retryHint": "Put each \\(x\\) into the rule in turn and work out one \\(y\\) at a time.",
    "backward": "6Ps4 from earlier years covers listing inputs and outputs in order, extended here beyond listing to a table of values for a rule in letters.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-INCOMPLETE:w2-A",
        "description": "Chose \\(12\\), \\(12\\), \\(12\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Wrote the \\(12\\) for every row and ignored \\(x\\); the fare grows with \\(x\\), so \\(x = 2\\) gives \\(12 × 2 = 24\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G6-OPSWAP:w2-B",
        "description": "Chose \\(14\\), \\(17\\), \\(21\\)",
        "rootCause": "Wrong Operation Substituted — Added \\(12\\) to each \\(x\\) instead of multiplying, giving \\(2 + 12 = 14\\), \\(5 + 12 = 17\\) and \\(9 + 12 = 21\\); the rule multiplies.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G6-RULE:w2-C",
        "description": "Chose \\(24\\), \\(27\\), \\(31\\)",
        "rootCause": "Sequence Rule Misread — Worked out \\(y = 24\\) for \\(x = 2\\) and then added \\(22\\) for every row, so \\(5 + 22 = 27\\) and \\(9 + 22 = 31\\); the rule must fit every row, and \\(12 × 5 = 60\\).",
        "remediation": "Check the gaps between terms: equal gaps mean add or subtract the same number; growing or shrinking gaps may mean multiply or divide."
      }
    ]
  },
  {
    "itemId": "w3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "The nth term",
    "question": "Using \\(4n + 1\\), complete: position \\(15\\) has term ☐.",
    "options": [
      {
        "text": "\\(61\\)",
        "correct": true,
        "feedback": "Correct. Position \\(15\\) means \\(n = 15\\), so \\(4n + 1 = 4 × 15 + 1 = 60 + 1 = 61\\)."
      },
      {
        "text": "\\(20\\)",
        "correct": false,
        "feedback": "Chose \\(20\\). Treated \\(4n\\) as the sum \\(4 + n\\) and added \\(4 + 15 + 1 = 20\\); the \\(4\\) multiplies the position, so \\(4 × 15 + 1 = 61\\).",
        "misconceptionId": "G6-WRONGOP:w3-B"
      },
      {
        "text": "\\(65\\)",
        "correct": false,
        "feedback": "Chose \\(65\\). Added \\(15\\) steps of \\(4\\) to the first term \\(5\\), \\(5 + 15 × 4 = 65\\), which counts the gaps in place of the terms; the 15th term is \\(4 × 15 + 1 = 61\\).",
        "misconceptionId": "G6-COUNT:w3-C"
      },
      {
        "text": "\\(60\\)",
        "correct": false,
        "feedback": "Chose \\(60\\). Dropped the + \\(1\\) and worked out only \\(4 × 15 = 60\\); the rule has + \\(1\\) as well, so the term is \\(60 + 1 = 61\\).",
        "misconceptionId": "G6-INCOMPLETE:w3-D"
      }
    ],
    "retryHint": "Put \\(15\\) in place of \\(n\\), multiply first, then add.",
    "backward": "From Chapter 7 covers substituting a number into a rule.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-WRONGOP:w3-B",
        "description": "Chose \\(20\\)",
        "rootCause": "Wrong Operation Substituted — Treated \\(4n\\) as the sum \\(4 + n\\) and added \\(4 + 15 + 1 = 20\\); the \\(4\\) multiplies the position, so \\(4 × 15 + 1 = 61\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G6-COUNT:w3-C",
        "description": "Chose \\(65\\)",
        "rootCause": "Counting Off-By-One — Added \\(15\\) steps of \\(4\\) to the first term \\(5\\), \\(5 + 15 × 4 = 65\\), which counts the gaps in place of the terms; the 15th term is \\(4 × 15 + 1 = 61\\).",
        "remediation": "Count with a small case first and decide whether the end points are included."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:w3-D",
        "description": "Chose \\(60\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Dropped the + \\(1\\) and worked out only \\(4 × 15 = 60\\); the rule has + \\(1\\) as well, so the term is \\(60 + 1 = 61\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "w4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Coordinates, straight-line graphs and rates",
    "question": "Quadrants go anticlockwise from \\(x &gt; 0\\), \\(y &gt; 0\\). Which holds (\\(−5\\), \\(−2\\))?",
    "options": [
      {
        "text": "Quadrant \\(1\\)",
        "correct": false,
        "feedback": "Chose Quadrant \\(1\\). Ignored the minus signs and read both numbers as positive; \\(x &lt; 0\\) and \\(y &lt; 0\\) here, so the point is in quadrant \\(3\\).",
        "misconceptionId": "G6-SIGN:w4-A"
      },
      {
        "text": "Quadrant \\(3\\)",
        "correct": true,
        "feedback": "Correct. Both numbers are negative, \\(x &lt; 0\\) and \\(y &lt; 0\\), which is two quarter turns on from quadrant \\(1\\), so (\\(−5\\), \\(−2\\)) is in quadrant \\(3\\)."
      },
      {
        "text": "Quadrant \\(2\\)",
        "correct": false,
        "feedback": "Chose Quadrant \\(2\\). Noticed the minus on \\(x\\) and stopped there; \\(y\\) is \\(−2\\) as well, so \\(x &lt; 0\\) and \\(y &lt; 0\\), which is quadrant \\(3\\).",
        "misconceptionId": "G6-SOLVEEND:w4-C"
      },
      {
        "text": "Quadrant \\(4\\)",
        "correct": false,
        "feedback": "Chose Quadrant \\(4\\). Noticed the minus on \\(y\\) and stopped there; \\(x\\) is \\(−5\\) as well, so \\(x &lt; 0\\) and \\(y &lt; 0\\), which is quadrant \\(3\\).",
        "misconceptionId": "G6-SOLVEEND:w4-D"
      }
    ],
    "retryHint": "Check the sign of \\(x\\), then the sign of \\(y\\), then turn anticlockwise from \\(x &gt; 0\\), \\(y &gt; 0\\) to find the match.",
    "backward": "Quadrants have no Stage 6 source; extended here beyond 6Ps4's ordered lists to the signs of a pair.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-SIGN:w4-A",
        "description": "Chose Quadrant \\(1\\)",
        "rootCause": "Sign Error (Negative Numbers) — Ignored the minus signs and read both numbers as positive; \\(x &lt; 0\\) and \\(y &lt; 0\\) here, so the point is in quadrant \\(3\\).",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G6-SOLVEEND:w4-C",
        "description": "Chose Quadrant \\(2\\)",
        "rootCause": "Equation Solving Stopped Early (Last Step Skipped) — Noticed the minus on \\(x\\) and stopped there; \\(y\\) is \\(−2\\) as well, so \\(x &lt; 0\\) and \\(y &lt; 0\\), which is quadrant \\(3\\).",
        "remediation": "Keep going until the letter stands alone: 4p = 36 still needs dividing by 4. Then substitute back to check."
      },
      {
        "misconceptionId": "G6-SOLVEEND:w4-D",
        "description": "Chose Quadrant \\(4\\)",
        "rootCause": "Equation Solving Stopped Early (Last Step Skipped) — Noticed the minus on \\(y\\) and stopped there; \\(x\\) is \\(−5\\) as well, so \\(x &lt; 0\\) and \\(y &lt; 0\\), which is quadrant \\(3\\).",
        "remediation": "Keep going until the letter stands alone: 4p = 36 still needs dividing by 4. Then substitute back to check."
      }
    ]
  },
  {
    "itemId": "w5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Functions",
    "question": "Find the output of input → + \\(3\\) → × \\(5\\) for input \\(7\\).",
    "options": [
      {
        "text": "\\(38\\)",
        "correct": false,
        "feedback": "Chose \\(38\\). Multiplied first and added second, \\(7 × 5 = 35\\) and \\(35 + 3 = 38\\), which swaps the order of the steps; the machine adds first.",
        "misconceptionId": "G6-MACHINE:w5-A"
      },
      {
        "text": "\\(10\\)",
        "correct": false,
        "feedback": "Chose \\(10\\). Stopped after the first step, \\(7 + 3 = 10\\), and never multiplied by \\(5\\); the second step gives \\(10 × 5 = 50\\).",
        "misconceptionId": "G6-STEPCOUNT:w5-B"
      },
      {
        "text": "\\(50\\)",
        "correct": true,
        "feedback": "Correct. The steps run in order: \\(7 + 3 = 10\\), then \\(10 × 5 = 50\\)."
      },
      {
        "text": "\\(15\\)",
        "correct": false,
        "feedback": "Chose \\(15\\). Added the input and both numbers of the machine, \\(7 + 3 + 5 = 15\\), which never multiplies; \\(7 + 3 = 10\\) and \\(10 × 5 = 50\\).",
        "misconceptionId": "G6-MACHINE:w5-D"
      }
    ],
    "retryHint": "Do the steps in the order they are written, one at a time.",
    "backward": "No Stage 6 source covers a function machine; this warm-up rehearses the same skill as an earlier diagnostic.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-MACHINE:w5-A",
        "description": "Chose \\(38\\)",
        "rootCause": "Function Machine Undone in the Wrong Order (Inverse Operation) — Multiplied first and added second, \\(7 × 5 = 35\\) and \\(35 + 3 = 38\\), which swaps the order of the steps; the machine adds first.",
        "remediation": "Undo a machine from its output: reverse the order of the steps and use each inverse (subtract instead of add, divide instead of multiply)."
      },
      {
        "misconceptionId": "G6-STEPCOUNT:w5-B",
        "description": "Chose \\(10\\)",
        "rootCause": "Counting Pattern Step Misapplied — Stopped after the first step, \\(7 + 3 = 10\\), and never multiplied by \\(5\\); the second step gives \\(10 × 5 = 50\\).",
        "remediation": "Find the size of one step, check the direction (up or down), and count the steps one at a time."
      },
      {
        "misconceptionId": "G6-MACHINE:w5-D",
        "description": "Chose \\(15\\)",
        "rootCause": "Function Machine Undone in the Wrong Order (Inverse Operation) — Added the input and both numbers of the machine, \\(7 + 3 + 5 = 15\\), which never multiplies; \\(7 + 3 = 10\\) and \\(10 × 5 = 50\\).",
        "remediation": "Undo a machine from its output: reverse the order of the steps and use each inverse (subtract instead of add, divide instead of multiply)."
      }
    ]
  },
  {
    "itemId": "w6",
    "order": 6,
    "cluster": "C2",
    "clusterName": "The nth term",
    "question": "Positions \\(1\\), \\(2\\), \\(3\\), \\(4\\) hold \\(8\\), \\(13\\), \\(18\\), \\(23\\). Find the 9th term.",
    "options": [
      {
        "text": "\\(53\\)",
        "correct": false,
        "feedback": "Chose \\(53\\). Added \\(9\\) steps of \\(5\\) to the first term, one step too many; the 9th term is \\(8\\) steps from the first, so \\(8 + 5 × 8 = 48\\).",
        "misconceptionId": "G6-STEPCOUNT:w6-A"
      },
      {
        "text": "\\(72\\)",
        "correct": false,
        "feedback": "Chose \\(72\\). Multiplied the first term \\(8\\) by the position \\(9\\); the terms go up by \\(5\\) each time, so the 9th term is \\(5 × 9 + 3 = 48\\).",
        "misconceptionId": "G6-OTHER:w6-B"
      },
      {
        "text": "\\(45\\)",
        "correct": false,
        "feedback": "Chose \\(45\\). Multiplied the difference \\(5\\) by the position \\(9\\) and left out the + \\(3\\); the rule is \\(5n + 3\\), so the 9th term is \\(5 × 9 + 3 = 48\\).",
        "misconceptionId": "G6-INCOMPLETE:w6-C"
      },
      {
        "text": "\\(48\\)",
        "correct": true,
        "feedback": "Correct. The terms go up by \\(5\\) and \\(8\\) is \\(3\\) more than \\(5\\), so the nth term is \\(5n + 3\\) and the 9th term is \\(5 × 9 + 3 = 48\\)."
      }
    ],
    "retryHint": "Find how much each term goes up by, then compare the first term with that.",
    "backward": "6Ps5 from earlier years covers a letter standing for a number in a rule such as \\(3n − 1\\), extended here beyond 7As.\\(02\\)'s \\(n \\pm a\\) and an to finding the rule \\(5n + 3\\) from a table and using it for a far term.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-STEPCOUNT:w6-A",
        "description": "Chose \\(53\\)",
        "rootCause": "Counting Pattern Step Misapplied — Added \\(9\\) steps of \\(5\\) to the first term, one step too many; the 9th term is \\(8\\) steps from the first, so \\(8 + 5 × 8 = 48\\).",
        "remediation": "Find the size of one step, check the direction (up or down), and count the steps one at a time."
      },
      {
        "misconceptionId": "G6-OTHER:w6-B",
        "description": "Chose \\(72\\)",
        "rootCause": "Not Yet Grouped (Grade 6) — Multiplied the first term \\(8\\) by the position \\(9\\); the terms go up by \\(5\\) each time, so the 9th term is \\(5 × 9 + 3 = 48\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:w6-C",
        "description": "Chose \\(45\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Multiplied the difference \\(5\\) by the position \\(9\\) and left out the + \\(3\\); the rule is \\(5n + 3\\), so the 9th term is \\(5 × 9 + 3 = 48\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "w7",
    "order": 7,
    "cluster": "C3",
    "clusterName": "Functions",
    "question": "input → ☐ → × \\(2\\) maps \\(1\\), \\(2\\), \\(3\\) to \\(8\\), \\(10\\), \\(12\\). What is the missing step?",
    "options": [
      {
        "text": "+ \\(3\\)",
        "correct": true,
        "feedback": "Correct. The last step is × \\(2\\), so before it the value was \\(8 ÷ 2 = 4\\) for input \\(1\\); \\(4 − 1 = 3\\), and check \\((2 + 3) × 2 = 10\\)."
      },
      {
        "text": "+ \\(8\\)",
        "correct": false,
        "feedback": "Chose + \\(8\\). Read the first output as the step, \\(8\\), and ignored the × \\(2\\) that follows; undoing × \\(2\\) gives \\(8 ÷ 2 = 4\\) and \\(4 − 1 = 3\\).",
        "misconceptionId": "G6-REARRANGE:w7-B"
      },
      {
        "text": "+ \\(2\\)",
        "correct": false,
        "feedback": "Chose + \\(2\\). Used the gap between outputs, \\(10 − 8 = 2\\), as the step; that gap comes from the × \\(2\\), and the step is \\(4 − 1 = 3\\) after halving \\(8\\).",
        "misconceptionId": "G6-RULE:w7-C"
      },
      {
        "text": "+ \\(4\\)",
        "correct": false,
        "feedback": "Chose + \\(4\\). Halved the first output, \\(8 ÷ 2 = 4\\), and wrote that value as the step; \\(4\\) is the value after the step, so the step is \\(4 − 1 = 3\\).",
        "misconceptionId": "G6-STEPCOUNT:w7-D"
      }
    ],
    "retryHint": "Undo the last step on the first output, then compare with the first input.",
    "backward": "No Stage 6 source covers a function machine; this warm-up rehearses the same skill as an earlier diagnostic.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-REARRANGE:w7-B",
        "description": "Chose + \\(8\\)",
        "rootCause": "Inverse Operations Applied in Wrong Order — Read the first output as the step, \\(8\\), and ignored the × \\(2\\) that follows; undoing × \\(2\\) gives \\(8 ÷ 2 = 4\\) and \\(4 − 1 = 3\\).",
        "remediation": "To change the subject, undo the operations in reverse order, doing the same to both sides each time."
      },
      {
        "misconceptionId": "G6-RULE:w7-C",
        "description": "Chose + \\(2\\)",
        "rootCause": "Sequence Rule Misread — Used the gap between outputs, \\(10 − 8 = 2\\), as the step; that gap comes from the × \\(2\\), and the step is \\(4 − 1 = 3\\) after halving \\(8\\).",
        "remediation": "Check the gaps between terms: equal gaps mean add or subtract the same number; growing or shrinking gaps may mean multiply or divide."
      },
      {
        "misconceptionId": "G6-STEPCOUNT:w7-D",
        "description": "Chose + \\(4\\)",
        "rootCause": "Counting Pattern Step Misapplied — Halved the first output, \\(8 ÷ 2 = 4\\), and wrote that value as the step; \\(4\\) is the value after the step, so the step is \\(4 − 1 = 3\\).",
        "remediation": "Find the size of one step, check the direction (up or down), and count the steps one at a time."
      }
    ]
  },
  {
    "itemId": "w8",
    "order": 8,
    "cluster": "C5",
    "clusterName": "Coordinates, straight-line graphs and rates",
    "question": "True or false: (\\(8\\), \\(17\\)) lies on \\(y = 9x\\).",
    "options": [
      {
        "text": "True, because \\(9 + 8 = 17\\).",
        "correct": false,
        "feedback": "Chose True, because \\(9 + 8 = 17\\). Added \\(9\\) and \\(8\\) instead of multiplying, reading \\(y = 9x\\) as \\(y = x + 9\\); \\(y = 9 × 8 = 72\\).",
        "misconceptionId": "G6-OPSWAP:w8-A"
      },
      {
        "text": "False, the point with \\(x = 8\\) is (\\(8\\), \\(72\\)).",
        "correct": true,
        "feedback": "Correct. \\(y = 9 × 8 = 72\\) when \\(x = 8\\), so the point on the line is (\\(8\\), \\(72\\)), not (\\(8\\), \\(17\\))."
      },
      {
        "text": "False, the point with \\(x = 8\\) is (\\(72\\), \\(8\\)).",
        "correct": false,
        "feedback": "Chose False, the point with \\(x = 8\\) is (\\(72\\), \\(8\\)). Found the output \\(72\\) but put it first in the pair; the \\(x\\)-coordinate comes first, so the point is (\\(8\\), \\(72\\)).",
        "misconceptionId": "G6-PAIRS:w8-C"
      },
      {
        "text": "False, the point with \\(x = 8\\) is (\\(8\\), \\(64\\)).",
        "correct": false,
        "feedback": "Chose False, the point with \\(x = 8\\) is (\\(8\\), \\(64\\)). Multiplied \\(8\\) by \\(8\\), putting the input where the multiplier \\(9\\) belongs; \\(y = 9 × 8 = 72\\).",
        "misconceptionId": "G6-TABLES:w8-D"
      }
    ],
    "retryHint": "Work out \\(y\\) at \\(x = 8\\) first, then compare it with the second number of the pair.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-OPSWAP:w8-A",
        "description": "Chose True, because \\(9 + 8 = 17\\).",
        "rootCause": "Wrong Operation Substituted — Added \\(9\\) and \\(8\\) instead of multiplying, reading \\(y = 9x\\) as \\(y = x + 9\\); \\(y = 9 × 8 = 72\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G6-PAIRS:w8-C",
        "description": "Chose False, the point with \\(x = 8\\) is (\\(72\\), \\(8\\)).",
        "rootCause": "Adding in a Good Order Not Used (Method Choice) — Found the output \\(72\\) but put it first in the pair; the \\(x\\)-coordinate comes first, so the point is (\\(8\\), \\(72\\)).",
        "remediation": "Look for numbers that make 10 or 100 together and add those first; pick the method that suits the numbers."
      },
      {
        "misconceptionId": "G6-TABLES:w8-D",
        "description": "Chose False, the point with \\(x = 8\\) is (\\(8\\), \\(64\\)).",
        "rootCause": "Times-Table Fact Recalled Wrongly (Calculation Slip) — Multiplied \\(8\\) by \\(8\\), putting the input where the multiplier \\(9\\) belongs; \\(y = 9 × 8 = 72\\).",
        "remediation": "Say the table fact slowly or count up in the table, then check it with the inverse."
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
    "question": "Is + \\(4\\) the only rule that fits \\(3\\), \\(7\\), …, and why?",
    "options": [
      {
        "text": "Yes, because \\(7 − 3 = 4\\).",
        "correct": false,
        "feedback": "Chose Yes, because \\(7 − 3 = 4\\). Subtracted \\(3\\) from \\(7\\) to get one gap and assumed it gave the only rule; \\(7 − 3 = 4\\) is true, but \\(3 × 2 + 1 = 7\\) fits as well.",
        "misconceptionId": "G6-INCOMPLETE:d1-A"
      },
      {
        "text": "No, because × \\(2 + 1\\) also turns \\(3\\) into \\(7\\).",
        "correct": true,
        "feedback": "Correct. \\(3 + 4 = 7\\) and \\(3 × 2 + 1 = 7\\), so two rules fit \\(3\\), \\(7\\), …; a third term would separate them, since \\(7 + 4 = 11\\) but \\(7 × 2 + 1 = 15\\)."
      },
      {
        "text": "No, because the rule must be + \\(10\\).",
        "correct": false,
        "feedback": "Chose No, because the rule must be + \\(10\\). Added the two terms, \\(3 + 7 = 10\\), and called the total the rule; but \\(3 + 10 = 13\\), not \\(7\\), so + \\(10\\) does not fit.",
        "misconceptionId": "G6-RULE:d1-C"
      },
      {
        "text": "Yes, because two terms are enough to fix a rule.",
        "correct": false,
        "feedback": "Chose Yes, because two terms are enough to fix a rule. Accepted two terms as fixing the rule, but \\(3 + 4 = 7\\) and \\(3 × 2 + 1 = 7\\) both fit them; a third term is needed to decide.",
        "misconceptionId": "G6-ALWAYSTRUE:d1-D"
      }
    ],
    "backward": "The words term-to-term rule have no Stage 6 source; extended here beyond 6Nn15's continuing a sequence to judging how many terms fix a rule.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-INCOMPLETE:d1-A",
        "description": "Chose Yes, because \\(7 − 3 = 4\\).",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Subtracted \\(3\\) from \\(7\\) to get one gap and assumed it gave the only rule; \\(7 − 3 = 4\\) is true, but \\(3 × 2 + 1 = 7\\) fits as well.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G6-RULE:d1-C",
        "description": "Chose No, because the rule must be + \\(10\\).",
        "rootCause": "Sequence Rule Misread — Added the two terms, \\(3 + 7 = 10\\), and called the total the rule; but \\(3 + 10 = 13\\), not \\(7\\), so + \\(10\\) does not fit.",
        "remediation": "Check the gaps between terms: equal gaps mean add or subtract the same number; growing or shrinking gaps may mean multiply or divide."
      },
      {
        "misconceptionId": "G6-ALWAYSTRUE:d1-D",
        "description": "Chose Yes, because two terms are enough to fix a rule.",
        "rootCause": "Statement Judged True or False From Too Few Cases (Not Checked) — Accepted two terms as fixing the rule, but \\(3 + 4 = 7\\) and \\(3 × 2 + 1 = 7\\) both fit them; a third term is needed to decide.",
        "remediation": "Test several values, including 0, 1 and a negative. One match does not make a statement always true; one failure makes it not always true."
      }
    ]
  },
  {
    "itemId": "d2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Words and functions in two variables",
    "question": "\\(y = 12\\), \\(20\\), \\(32\\) for \\(x = 3\\), \\(5\\), \\(8\\). Find \\(y\\) for \\(x = 11\\).",
    "options": [
      {
        "text": "\\(y = 44\\)",
        "correct": true,
        "feedback": "Correct. In every row \\(y ÷ x = 4\\) (\\(12 ÷ 3\\), \\(20 ÷ 5\\), \\(32 ÷ 8\\)), so \\(y = 4x\\) and \\(x = 11\\) gives \\(y = 4 × 11 = 44\\). (bw: 6Ps4 from earlier years covers reading a table in order, extended here beyond listing to finding the rule behind it)"
      },
      {
        "text": "\\(y = 88\\)",
        "correct": false,
        "feedback": "Chose \\(y = 88\\). Used the rise in \\(y\\) between rows, \\(20 − 12 = 8\\), as the multiplier; the multiplier is \\(y ÷ x = 4\\), so \\(y = 4 × 11 = 44\\), not \\(8 × 11 = 88\\).",
        "misconceptionId": "G6-NTHRULE:d2-B"
      },
      {
        "text": "\\(y = 35\\)",
        "correct": false,
        "feedback": "Chose \\(y = 35\\). Fitted \\(y = x + 24\\) to the last row, since \\(32 − 8 = 24\\), and added \\(24\\) to \\(11\\); that rule fails the first row, where \\(3 + 24 = 27\\) and not \\(12\\).",
        "misconceptionId": "G6-GRAPHSTORY:d2-C"
      },
      {
        "text": "\\(y = 15\\)",
        "correct": false,
        "feedback": "Chose \\(y = 15\\). Found that \\(y\\) is \\(4\\) times \\(x\\) but then added \\(4\\) to \\(11\\) instead of multiplying; the rule is \\(y = 4x\\), so \\(4 × 11 = 44\\).",
        "misconceptionId": "G6-OPSWAP:d2-D"
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-NTHRULE:d2-B",
        "description": "Chose \\(y = 88\\)",
        "rootCause": "Nth Rule Built Wrongly (Starting Value Missed) — Used the rise in \\(y\\) between rows, \\(20 − 12 = 8\\), as the multiplier; the multiplier is \\(y ÷ x = 4\\), so \\(y = 4 × 11 = 44\\), not \\(8 × 11 = 88\\).",
        "remediation": "The nth term of a linear sequence is (difference)n + c: find c from the first term, c = first term − difference. Check the rule on two terms."
      },
      {
        "misconceptionId": "G6-GRAPHSTORY:d2-C",
        "description": "Chose \\(y = 35\\)",
        "rootCause": "Graph Story Misread (Flat, Rising and Falling Sections) — Fitted \\(y = x + 24\\) to the last row, since \\(32 − 8 = 24\\), and added \\(24\\) to \\(11\\); that rule fails the first row, where \\(3 + 24 = 27\\) and not \\(12\\).",
        "remediation": "Read the graph section by section: rising means increasing, flat means no change, falling means decreasing. Find the rate of the section you need, not the first one."
      },
      {
        "misconceptionId": "G6-OPSWAP:d2-D",
        "description": "Chose \\(y = 15\\)",
        "rootCause": "Wrong Operation Substituted — Found that \\(y\\) is \\(4\\) times \\(x\\) but then added \\(4\\) to \\(11\\) instead of multiplying; the rule is \\(y = 4x\\), so \\(4 × 11 = 44\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "d3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "The nth term",
    "question": "Is \\(99\\) a term of \\(5\\), \\(8\\), \\(11\\), \\(14\\), … and why?",
    "options": [
      {
        "text": "Yes, because \\(3n = 99\\) gives \\(n = 33\\)",
        "correct": false,
        "feedback": "Chose Yes, because \\(3n = 99\\) gives \\(n = 33\\). Ignored the offset and used \\(3n\\) as the rule; \\(3 × 33 = 99\\), but the first term is \\(5\\), so the rule is \\(3n + 2\\) and \\(3 × 33 + 2 = 101\\), not \\(99\\).",
        "misconceptionId": "G6-SEQSTEP:d3-A"
      },
      {
        "text": "Yes, because \\(99\\) is in the \\(3\\) times table",
        "correct": false,
        "feedback": "Chose Yes, because \\(99\\) is in the \\(3\\) times table. Matched the step \\(3\\) to a times table; the terms \\(5\\), \\(8\\), \\(11\\) are not multiples of \\(3\\), so the sequence is \\(2\\) more than the \\(3\\) times table, and \\(99 − 2 = 97\\) is not a multiple of \\(3\\).",
        "misconceptionId": "G6-WRONGOP:d3-B"
      },
      {
        "text": "No, because \\(99\\) is not in the \\(5\\) times table",
        "correct": false,
        "feedback": "Chose No, because \\(99\\) is not in the \\(5\\) times table. Took the first term \\(5\\) as the step and tested the \\(5\\) times table; \\(8\\) and \\(11\\) are not multiples of \\(5\\), so that is not the test, and the right test is \\(99 − 2 = 97\\), which is not a multiple of \\(3\\).",
        "misconceptionId": "G6-NTHRULE:d3-C"
      },
      {
        "text": "No, because the nth term is \\(3n + 2\\) and \\(99 − 2 = 97\\) is not a multiple of \\(3\\)",
        "correct": true,
        "feedback": "Correct. The step is \\(3\\) and \\(3 × 1 = 3\\), so the first term \\(5\\) needs \\(2\\) more: the nth term is \\(3n + 2\\). For \\(99\\), \\(99 − 2 = 97\\), and \\(97 ÷ 3\\) is not a whole number, so there is no position \\(n\\)."
      }
    ],
    "backward": "6Nn15 from earlier years covers recognising and continuing a sequence, extended here beyond that to finding the nth term and testing whether a number belongs.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-SEQSTEP:d3-A",
        "description": "Chose Yes, because \\(3n = 99\\) gives \\(n = 33\\)",
        "rootCause": "Sequence Step Found From the Wrong Gap (Sequence Rule) — Ignored the offset and used \\(3n\\) as the rule; \\(3 × 33 = 99\\), but the first term is \\(5\\), so the rule is \\(3n + 2\\) and \\(3 × 33 + 2 = 101\\), not \\(99\\).",
        "remediation": "The step is the gap between neighbouring terms. If the gaps are not equal, test dividing: a multiplying rule has the same ratio each time."
      },
      {
        "misconceptionId": "G6-WRONGOP:d3-B",
        "description": "Chose Yes, because \\(99\\) is in the \\(3\\) times table",
        "rootCause": "Wrong Operation Substituted — Matched the step \\(3\\) to a times table; the terms \\(5\\), \\(8\\), \\(11\\) are not multiples of \\(3\\), so the sequence is \\(2\\) more than the \\(3\\) times table, and \\(99 − 2 = 97\\) is not a multiple of \\(3\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G6-NTHRULE:d3-C",
        "description": "Chose No, because \\(99\\) is not in the \\(5\\) times table",
        "rootCause": "Nth Rule Built Wrongly (Starting Value Missed) — Took the first term \\(5\\) as the step and tested the \\(5\\) times table; \\(8\\) and \\(11\\) are not multiples of \\(5\\), so that is not the test, and the right test is \\(99 − 2 = 97\\), which is not a multiple of \\(3\\).",
        "remediation": "The nth term of a linear sequence is (difference)n + c: find c from the first term, c = first term − difference. Check the rule on two terms."
      }
    ]
  },
  {
    "itemId": "d4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Coordinates, straight-line graphs and rates",
    "question": "(\\(2\\), \\(7\\)) is on \\(y = x\\) + ☐. Is (\\(5\\), \\(9\\)) on it, and why?",
    "options": [
      {
        "text": "No, the line adds \\(9\\) and \\(5 + 9 = 14\\)",
        "correct": false,
        "feedback": "Chose No, the line adds \\(9\\) and \\(5 + 9 = 14\\). Added the two numbers of (\\(2\\), \\(7\\)), \\(2 + 7 = 9\\), instead of subtracting; the added number is \\(7 − 2 = 5\\), and \\(5 + 5 = 10\\), not \\(9\\).",
        "misconceptionId": "G6-OPSWAP:d4-A"
      },
      {
        "text": "Yes, the line adds \\(4\\) and \\(5 + 4 = 9\\)",
        "correct": false,
        "feedback": "Chose Yes, the line adds \\(4\\) and \\(5 + 4 = 9\\). Found the added number from (\\(5\\), \\(9\\)) itself, \\(9 − 5 = 4\\), so the test could not fail; (\\(2\\), \\(7\\)) gives \\(7 − 2 = 5\\), and \\(5 + 5 = 10\\), not \\(9\\).",
        "misconceptionId": "G6-WRONGOP:d4-B"
      },
      {
        "text": "No, the line adds \\(5\\) and \\(5 + 5 = 10\\)",
        "correct": true,
        "feedback": "Correct. From (\\(2\\), \\(7\\)) the added number is \\(7 − 2 = 5\\), and \\(5 + 5 = 10\\), not \\(9\\), so (\\(5\\), \\(9\\)) is not on the line."
      },
      {
        "text": "Yes, the line adds \\(5\\) and \\(2 + 5 = 7\\)",
        "correct": false,
        "feedback": "Chose Yes, the line adds \\(5\\) and \\(2 + 5 = 7\\). Tested (\\(2\\), \\(7\\)) again, which only repeats how the \\(5\\) was found, and never tested (\\(5\\), \\(9\\)); \\(5 + 5 = 10\\), not \\(9\\).",
        "misconceptionId": "G6-INCOMPLETE:d4-D"
      }
    ],
    "backward": "Ordered pairs and straight-line graphs have no Stage 6 source; extended here beyond 6Ps5's rule in letters to testing a pair against a rule.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-OPSWAP:d4-A",
        "description": "Chose No, the line adds \\(9\\) and \\(5 + 9 = 14\\)",
        "rootCause": "Wrong Operation Substituted — Added the two numbers of (\\(2\\), \\(7\\)), \\(2 + 7 = 9\\), instead of subtracting; the added number is \\(7 − 2 = 5\\), and \\(5 + 5 = 10\\), not \\(9\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G6-WRONGOP:d4-B",
        "description": "Chose Yes, the line adds \\(4\\) and \\(5 + 4 = 9\\)",
        "rootCause": "Wrong Operation Substituted — Found the added number from (\\(5\\), \\(9\\)) itself, \\(9 − 5 = 4\\), so the test could not fail; (\\(2\\), \\(7\\)) gives \\(7 − 2 = 5\\), and \\(5 + 5 = 10\\), not \\(9\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:d4-D",
        "description": "Chose Yes, the line adds \\(5\\) and \\(2 + 5 = 7\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Tested (\\(2\\), \\(7\\)) again, which only repeats how the \\(5\\) was found, and never tested (\\(5\\), \\(9\\)); \\(5 + 5 = 10\\), not \\(9\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "d5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Functions",
    "question": "Which removal makes (\\(4\\), \\(10\\)), (\\(6\\), \\(16\\)), (\\(4\\), \\(14\\)) fit input → × \\(3\\) → − \\(2\\)?",
    "options": [
      {
        "text": "Remove (\\(4\\), \\(10\\))",
        "correct": false,
        "feedback": "Chose Remove (\\(4\\), \\(10\\)). Read the − \\(2\\) as + \\(2\\), so \\(4 × 3 + 2 = 14\\) matched (\\(4\\), \\(14\\)) and made (\\(4\\), \\(10\\)) look wrong; the machine subtracts, \\(4 × 3 = 12\\) and \\(12 − 2 = 10\\).",
        "misconceptionId": "G6-MACHINE:d5-A"
      },
      {
        "text": "Remove (\\(6\\), \\(16\\))",
        "correct": false,
        "feedback": "Chose Remove (\\(6\\), \\(16\\)). Took \\(2\\) off first and multiplied second, \\((6 − 2) × 3 = 12\\), which is not \\(16\\); in order, \\(6 × 3 = 18\\) and \\(18 − 2 = 16\\), so (\\(6\\), \\(16\\)) fits.",
        "misconceptionId": "G6-OTHER:d5-B"
      },
      {
        "text": "Remove (\\(4\\), \\(14\\))",
        "correct": true,
        "feedback": "Correct. Input \\(4\\) has two outputs, \\(10\\) and \\(14\\), and the machine gives \\(4 × 3 = 12\\) and \\(12 − 2 = 10\\), so (\\(4\\), \\(14\\)) must go; (\\(6\\), \\(16\\)) fits as \\(6 × 3 − 2 = 16\\). (bw: no Stage 6 source covers a function machine, so this is new in this chapter)"
      },
      {
        "text": "Remove none",
        "correct": false,
        "feedback": "Chose Remove none. Saw the outputs \\(10\\), \\(16\\) and \\(14\\) as all different and called every pair fine; input \\(4\\) appears twice with two outputs, and a function gives each input one output.",
        "misconceptionId": "G6-PAIRS:d5-D"
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-MACHINE:d5-A",
        "description": "Chose Remove (\\(4\\), \\(10\\))",
        "rootCause": "Function Machine Undone in the Wrong Order (Inverse Operation) — Read the − \\(2\\) as + \\(2\\), so \\(4 × 3 + 2 = 14\\) matched (\\(4\\), \\(14\\)) and made (\\(4\\), \\(10\\)) look wrong; the machine subtracts, \\(4 × 3 = 12\\) and \\(12 − 2 = 10\\).",
        "remediation": "Undo a machine from its output: reverse the order of the steps and use each inverse (subtract instead of add, divide instead of multiply)."
      },
      {
        "misconceptionId": "G6-OTHER:d5-B",
        "description": "Chose Remove (\\(6\\), \\(16\\))",
        "rootCause": "Not Yet Grouped (Grade 6) — Took \\(2\\) off first and multiplied second, \\((6 − 2) × 3 = 12\\), which is not \\(16\\); in order, \\(6 × 3 = 18\\) and \\(18 − 2 = 16\\), so (\\(6\\), \\(16\\)) fits.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G6-PAIRS:d5-D",
        "description": "Chose Remove none",
        "rootCause": "Adding in a Good Order Not Used (Method Choice) — Saw the outputs \\(10\\), \\(16\\) and \\(14\\) as all different and called every pair fine; input \\(4\\) appears twice with two outputs, and a function gives each input one output.",
        "remediation": "Look for numbers that make 10 or 100 together and add those first; pick the method that suits the numbers."
      }
    ]
  },
  {
    "itemId": "d6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "True or false: the 3rd term of \\(5n\\) gives (\\(15\\), \\(3\\)) on \\(y = 5x\\).",
    "options": [
      {
        "text": "False, the point is (\\(3\\), \\(15\\)).",
        "correct": true,
        "feedback": "Correct. The 3rd term of \\(5n\\) is \\(5 × 3 = 15\\), so the pair is (\\(3\\), \\(15\\)) with the position first; \\(5 × 3 = 15\\) puts it on \\(y = 5x\\), but \\(5 × 15 = 75\\), not \\(3\\)."
      },
      {
        "text": "False, the point is (\\(5\\), \\(15\\)).",
        "correct": false,
        "feedback": "Chose False, the point is (\\(5\\), \\(15\\)). Used the \\(5\\) in front of \\(n\\) as the \\(x\\)-coordinate; the position \\(3\\) is the \\(x\\)-coordinate, so the point is (\\(3\\), \\(15\\)).",
        "misconceptionId": "G6-OTHER:d6-B"
      },
      {
        "text": "False, the point is (\\(3\\), \\(8\\)).",
        "correct": false,
        "feedback": "Chose False, the point is (\\(3\\), \\(8\\)). Added \\(5\\) and \\(3\\) for the term instead of multiplying; the 3rd term is \\(5 × 3 = 15\\), so the point is (\\(3\\), \\(15\\)).",
        "misconceptionId": "G6-OPSWAP:d6-C"
      },
      {
        "text": "True, because \\(5 × 3 = 15\\).",
        "correct": false,
        "feedback": "Chose True, because \\(5 × 3 = 15\\). Found the term \\(15\\) but accepted the pair as printed; a pair is (position, term), so the point is (\\(3\\), \\(15\\)), not (\\(15\\), \\(3\\)).",
        "misconceptionId": "G6-ALWAYSTRUE:d6-D"
      }
    ],
    "backward": "New in this chapter; no Stage 6 source covers ordered pairs or a point on a line.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-OTHER:d6-B",
        "description": "Chose False, the point is (\\(5\\), \\(15\\)).",
        "rootCause": "Not Yet Grouped (Grade 6) — Used the \\(5\\) in front of \\(n\\) as the \\(x\\)-coordinate; the position \\(3\\) is the \\(x\\)-coordinate, so the point is (\\(3\\), \\(15\\)).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G6-OPSWAP:d6-C",
        "description": "Chose False, the point is (\\(3\\), \\(8\\)).",
        "rootCause": "Wrong Operation Substituted — Added \\(5\\) and \\(3\\) for the term instead of multiplying; the 3rd term is \\(5 × 3 = 15\\), so the point is (\\(3\\), \\(15\\)).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G6-ALWAYSTRUE:d6-D",
        "description": "Chose True, because \\(5 × 3 = 15\\).",
        "rootCause": "Statement Judged True or False From Too Few Cases (Not Checked) — Found the term \\(15\\) but accepted the pair as printed; a pair is (position, term), so the point is (\\(3\\), \\(15\\)), not (\\(15\\), \\(3\\)).",
        "remediation": "Test several values, including 0, 1 and a negative. One match does not make a statement always true; one failure makes it not always true."
      }
    ]
  },
  {
    "itemId": "d7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Sequences and term-to-term rules",
    "question": "Rule + \\(6\\). The 5th term is \\(39\\). What is the first term?",
    "options": [
      {
        "text": "\\(9\\)",
        "correct": false,
        "feedback": "Chose \\(9\\). Went back five steps instead of four, \\(39 − 5 × 6 = 9\\); the 5th term is four steps after the first, so \\(39 − 4 × 6 = 15\\).",
        "misconceptionId": "G6-WRONGOP:d7-A"
      },
      {
        "text": "\\(15\\)",
        "correct": true,
        "feedback": "Correct. The 5th term is four steps after the first, and \\(4 × 6 = 24\\), so the first term is \\(39 − 24 = 15\\)."
      },
      {
        "text": "\\(33\\)",
        "correct": false,
        "feedback": "Chose \\(33\\). Went back one step only, \\(39 − 6 = 33\\); the first term is four steps back, \\(39 − 4 × 6 = 15\\).",
        "misconceptionId": "G6-INCOMPLETE:d7-C"
      },
      {
        "text": "\\(63\\)",
        "correct": false,
        "feedback": "Chose \\(63\\). Added the steps instead of taking them away, \\(39 + 4 × 6 = 63\\); the first term comes earlier, so \\(39 − 4 × 6 = 15\\).",
        "misconceptionId": "G6-WRONGOP:d7-D"
      }
    ],
    "backward": "6Nn1 from earlier years covers counting back in repeated steps, extended here beyond counting to working back from a later term.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-WRONGOP:d7-A",
        "description": "Chose \\(9\\)",
        "rootCause": "Wrong Operation Substituted — Went back five steps instead of four, \\(39 − 5 × 6 = 9\\); the 5th term is four steps after the first, so \\(39 − 4 × 6 = 15\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:d7-C",
        "description": "Chose \\(33\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Went back one step only, \\(39 − 6 = 33\\); the first term is four steps back, \\(39 − 4 × 6 = 15\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G6-WRONGOP:d7-D",
        "description": "Chose \\(63\\)",
        "rootCause": "Wrong Operation Substituted — Added the steps instead of taking them away, \\(39 + 4 × 6 = 63\\); the first term comes earlier, so \\(39 − 4 × 6 = 15\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "d8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Words and functions in two variables",
    "question": "Which line contains the first mistake? Line \\(1\\): \\(x = 2\\), \\(3\\), \\(4\\) gives \\(y = 8\\), \\(12\\), \\(16\\), so \\(y\\) rises \\(4\\) each time. Line \\(2\\): So the rule is \\(y = x + 4\\). Line \\(3\\): For \\(x = 10\\), \\(y = 10 + 4 = 14\\). Line \\(4\\): So \\(y = 14\\) when \\(x = 10\\).",
    "options": [
      {
        "text": "Line \\(1\\)",
        "correct": false,
        "feedback": "Chose Line \\(1\\). Doubted the rise of \\(4\\) that Line \\(1\\) reads off the table; \\(12 − 8 = 4\\) and \\(16 − 12 = 4\\), so Line \\(1\\) is true and the first mistake comes later.",
        "misconceptionId": "G6-STEP:d8-A"
      },
      {
        "text": "Line \\(4\\)",
        "correct": false,
        "feedback": "Chose Line \\(4\\). Blamed the final answer of \\(14\\), which only repeats Line \\(3\\); the answer is wrong because of the rule in Line \\(2\\), which fails at \\(x = 2\\).",
        "misconceptionId": "G6-INCOMPLETE:d8-B"
      },
      {
        "text": "Line \\(3\\)",
        "correct": false,
        "feedback": "Chose Line \\(3\\). Checked the sum in Line \\(3\\) and blamed it, but \\(10 + 4 = 14\\) is correct for the rule written in Line \\(2\\), so the first mistake is the rule itself.",
        "misconceptionId": "G6-STEP:d8-C"
      },
      {
        "text": "Line \\(2\\)",
        "correct": true,
        "feedback": "Correct. Line \\(2\\) is the first mistake: \\(y = x + 4\\) would give \\(2 + 4 = 6\\) at \\(x = 2\\), not \\(8\\), because \\(y\\) is \\(4\\) times \\(x\\), and \\(x = 10\\) gives \\(y = 40\\)."
      }
    ],
    "backward": "Spotting the first wrong line in a table rule has no Stage 6 source; extended here beyond 6Ps5's stating of a relationship in letters.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-STEP:d8-A",
        "description": "Chose Line \\(1\\)",
        "rootCause": "Error Location Misidentified — Doubted the rise of \\(4\\) that Line \\(1\\) reads off the table; \\(12 − 8 = 4\\) and \\(16 − 12 = 4\\), so Line \\(1\\) is true and the first mistake comes later.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:d8-B",
        "description": "Chose Line \\(4\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Blamed the final answer of \\(14\\), which only repeats Line \\(3\\); the answer is wrong because of the rule in Line \\(2\\), which fails at \\(x = 2\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G6-STEP:d8-C",
        "description": "Chose Line \\(3\\)",
        "rootCause": "Error Location Misidentified — Checked the sum in Line \\(3\\) and blamed it, but \\(10 + 4 = 14\\) is correct for the rule written in Line \\(2\\), so the first mistake is the rule itself.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      }
    ]
  },
  {
    "itemId": "d9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "The nth term",
    "question": "Inputs \\(1\\), \\(2\\), \\(3\\), … enter input → × \\(4\\) → + \\(1\\). Which nth term gives the outputs?",
    "options": [
      {
        "text": "\\(4n + 4\\)",
        "correct": false,
        "feedback": "Chose \\(4n + 4\\). Added \\(1\\) first and then multiplied by \\(4\\), \\(4 × (n + 1) = 4n + 4\\); the machine multiplies first, so input \\(1\\) gives \\(4 × 1 + 1 = 5\\), not \\(4 × 1 + 4 = 8\\).",
        "misconceptionId": "G6-MACHINE:d9-A"
      },
      {
        "text": "\\(4n\\)",
        "correct": false,
        "feedback": "Chose \\(4n\\). Applied only the × \\(4\\) step; the machine also adds \\(1\\), so input \\(1\\) gives \\(4 × 1 + 1 = 5\\), not \\(4\\).",
        "misconceptionId": "G6-MACHINE:d9-B"
      },
      {
        "text": "\\(n + 5\\)",
        "correct": false,
        "feedback": "Chose \\(n + 5\\). Read × \\(4\\) as + \\(4\\) and added \\(4\\) and \\(1\\) to get \\(n + 5\\); input \\(1\\) would give \\(1 + 5 = 6\\), but the machine gives \\(4 × 1 + 1 = 5\\).",
        "misconceptionId": "G6-MACHINE:d9-C"
      },
      {
        "text": "\\(4n + 1\\)",
        "correct": true,
        "feedback": "Correct. Inputs \\(1\\), \\(2\\), \\(3\\) give \\(4 × 1 + 1 = 5\\), \\(4 × 2 + 1 = 9\\), \\(4 × 3 + 1 = 13\\), so the outputs are the terms of \\(4n + 1\\), and the input is the position \\(n\\). (bw: a function machine has no Stage 6 source, extended here beyond 6Ps5's stating of a rule in letters, and the form an ± b is extended here beyond 7As.\\(02\\)'s \\(n \\pm a\\) and an)"
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-MACHINE:d9-A",
        "description": "Chose \\(4n + 4\\)",
        "rootCause": "Function Machine Undone in the Wrong Order (Inverse Operation) — Added \\(1\\) first and then multiplied by \\(4\\), \\(4 × (n + 1) = 4n + 4\\); the machine multiplies first, so input \\(1\\) gives \\(4 × 1 + 1 = 5\\), not \\(4 × 1 + 4 = 8\\).",
        "remediation": "Undo a machine from its output: reverse the order of the steps and use each inverse (subtract instead of add, divide instead of multiply)."
      },
      {
        "misconceptionId": "G6-MACHINE:d9-B",
        "description": "Chose \\(4n\\)",
        "rootCause": "Function Machine Undone in the Wrong Order (Inverse Operation) — Applied only the × \\(4\\) step; the machine also adds \\(1\\), so input \\(1\\) gives \\(4 × 1 + 1 = 5\\), not \\(4\\).",
        "remediation": "Undo a machine from its output: reverse the order of the steps and use each inverse (subtract instead of add, divide instead of multiply)."
      },
      {
        "misconceptionId": "G6-MACHINE:d9-C",
        "description": "Chose \\(n + 5\\)",
        "rootCause": "Function Machine Undone in the Wrong Order (Inverse Operation) — Read × \\(4\\) as + \\(4\\) and added \\(4\\) and \\(1\\) to get \\(n + 5\\); input \\(1\\) would give \\(1 + 5 = 6\\), but the machine gives \\(4 × 1 + 1 = 5\\).",
        "remediation": "Undo a machine from its output: reverse the order of the steps and use each inverse (subtract instead of add, divide instead of multiply)."
      }
    ]
  },
  {
    "itemId": "d10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Coordinates, straight-line graphs and rates",
    "question": "Where do \\(x = 3\\) and \\(y = −2\\) meet? Name another point on \\(x = 3\\).",
    "options": [
      {
        "text": "(\\(−2\\), \\(3\\)) and (\\(3\\), \\(4\\))",
        "correct": false,
        "feedback": "Chose (\\(−2\\), \\(3\\)) and (\\(3\\), \\(4\\)). Swapped the meeting pair, putting \\(y\\) first; \\(x = 3\\) goes first, so the lines meet at (\\(3\\), \\(−2\\)).",
        "misconceptionId": "G6-SWAP:d10-A"
      },
      {
        "text": "(\\(3\\), \\(−2\\)) and (\\(4\\), \\(3\\))",
        "correct": false,
        "feedback": "Chose (\\(3\\), \\(−2\\)) and (\\(4\\), \\(3\\)). Read \\(x = 3\\) as a flat line at height \\(3\\) and took (\\(4\\), \\(3\\)) on it; every point of \\(x = 3\\) has first number \\(3\\), as in (\\(3\\), \\(4\\)).",
        "misconceptionId": "G6-AXISLINE:d10-B"
      },
      {
        "text": "(\\(3\\), \\(−2\\)) and (\\(3\\), \\(4\\))",
        "correct": true,
        "feedback": "Correct. The lines meet where \\(x = 3\\) and \\(y = −2\\), which is (\\(3\\), \\(−2\\)); any pair with \\(x = 3\\), such as (\\(3\\), \\(4\\)), is also on \\(x = 3\\)."
      },
      {
        "text": "(\\(3\\), \\(2\\)) and (\\(3\\), \\(4\\))",
        "correct": false,
        "feedback": "Chose (\\(3\\), \\(2\\)) and (\\(3\\), \\(4\\)). Dropped the minus sign from \\(−2\\) when writing the meeting pair; \\(y = −2\\), so the lines meet at (\\(3\\), \\(−2\\)).",
        "misconceptionId": "G6-SIGN:d10-D"
      }
    ],
    "backward": "Lines parallel to an axis have no Stage 6 source; extended here beyond 6Ps5's rule in letters to the point where two such lines meet.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-SWAP:d10-A",
        "description": "Chose (\\(−2\\), \\(3\\)) and (\\(3\\), \\(4\\))",
        "rootCause": "Values Swapped (Order Confused) — Swapped the meeting pair, putting \\(y\\) first; \\(x = 3\\) goes first, so the lines meet at (\\(3\\), \\(−2\\)).",
        "remediation": "Label each value before using it, and check it goes in the right place in the formula or answer."
      },
      {
        "misconceptionId": "G6-AXISLINE:d10-B",
        "description": "Chose (\\(3\\), \\(−2\\)) and (\\(4\\), \\(3\\))",
        "rootCause": "Vertical and Horizontal Lines Confused (Axis Lines) — Read \\(x = 3\\) as a flat line at height \\(3\\) and took (\\(4\\), \\(3\\)) on it; every point of \\(x = 3\\) has first number \\(3\\), as in (\\(3\\), \\(4\\)).",
        "remediation": "x = a is a vertical line (parallel to the y axis) through (a, 0); y = b is a horizontal line (parallel to the x axis) through (0, b)."
      },
      {
        "misconceptionId": "G6-SIGN:d10-D",
        "description": "Chose (\\(3\\), \\(2\\)) and (\\(3\\), \\(4\\))",
        "rootCause": "Sign Error (Negative Numbers) — Dropped the minus sign from \\(−2\\) when writing the meeting pair; \\(y = −2\\), so the lines meet at (\\(3\\), \\(−2\\)).",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      }
    ]
  },
  {
    "itemId": "d11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Functions",
    "question": "input → ☐ → + \\(5\\) maps \\(2\\), \\(3\\), \\(5\\) to \\(11\\), \\(14\\), \\(20\\). What does \\(22\\) give?",
    "options": [
      {
        "text": "\\(71\\)",
        "correct": true,
        "feedback": "Correct. Undo + \\(5\\) on the outputs to get \\(6\\), \\(9\\), \\(15\\), which are × \\(3\\) of \\(2\\), \\(3\\), \\(5\\); then \\(22 × 3 = 66\\) and \\(66 + 5 = 71\\)."
      },
      {
        "text": "\\(81\\)",
        "correct": false,
        "feedback": "Chose \\(81\\). Added \\(5\\) first and multiplied second, \\((22 + 5) × 3 = 81\\), which swaps the order of the steps; the missing step comes first, \\(22 × 3 = 66\\), then + \\(5\\).",
        "misconceptionId": "G6-SWAP:d11-B"
      },
      {
        "text": "\\(66\\)",
        "correct": false,
        "feedback": "Chose \\(66\\). Stopped after the missing step, \\(22 × 3 = 66\\), and never added the \\(5\\); the machine ends with + \\(5\\), so \\(66 + 5 = 71\\).",
        "misconceptionId": "G6-MACHINE:d11-C"
      },
      {
        "text": "\\(31\\)",
        "correct": false,
        "feedback": "Chose \\(31\\). Found the missing step from the first row only, \\(11 − 5 = 6\\) and \\(6 − 2 = 4\\), so + \\(4\\), and worked out \\(22 + 4 + 5 = 31\\); the second row disproves it, \\(3 + 4 + 5 = 12\\) and not \\(14\\), so the step is × \\(3\\).",
        "misconceptionId": "G6-INCOMPLETE:d11-D"
      }
    ],
    "backward": "No Stage 6 source covers a function machine, so this is new in this chapter.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-SWAP:d11-B",
        "description": "Chose \\(81\\)",
        "rootCause": "Values Swapped (Order Confused) — Added \\(5\\) first and multiplied second, \\((22 + 5) × 3 = 81\\), which swaps the order of the steps; the missing step comes first, \\(22 × 3 = 66\\), then + \\(5\\).",
        "remediation": "Label each value before using it, and check it goes in the right place in the formula or answer."
      },
      {
        "misconceptionId": "G6-MACHINE:d11-C",
        "description": "Chose \\(66\\)",
        "rootCause": "Function Machine Undone in the Wrong Order (Inverse Operation) — Stopped after the missing step, \\(22 × 3 = 66\\), and never added the \\(5\\); the machine ends with + \\(5\\), so \\(66 + 5 = 71\\).",
        "remediation": "Undo a machine from its output: reverse the order of the steps and use each inverse (subtract instead of add, divide instead of multiply)."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:d11-D",
        "description": "Chose \\(31\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Found the missing step from the first row only, \\(11 − 5 = 6\\) and \\(6 − 2 = 4\\), so + \\(4\\), and worked out \\(22 + 4 + 5 = 31\\); the second row disproves it, \\(3 + 4 + 5 = 12\\) and not \\(14\\), so the step is × \\(3\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "d12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "Is every output of \\(y = 4x\\) also a term of \\(6n\\)?",
    "options": [
      {
        "text": "Yes, because \\(x = 3\\) gives \\(12\\), a term of \\(6n\\).",
        "correct": false,
        "feedback": "Chose Yes, because \\(x = 3\\) gives \\(12\\), a term of \\(6n\\). Tested only \\(x = 3\\), where \\(4 × 3 = 12\\) and \\(6 × 2 = 12\\); \\(x = 4\\) gives \\(4 × 4 = 16\\), and \\(16\\) is not a multiple of \\(6\\).",
        "misconceptionId": "G6-ALWAYSTRUE:d12-A"
      },
      {
        "text": "No, because \\(x = 4\\) gives \\(16\\), which is not a term of \\(6n\\).",
        "correct": true,
        "feedback": "Correct. \\(x = 4\\) gives \\(4 × 4 = 16\\), and \\(16\\) is not a multiple of \\(6\\), so \\(16\\) is not a term of \\(6n\\); one counterexample answers No."
      },
      {
        "text": "No, because \\(6\\) is not a multiple of \\(4\\).",
        "correct": false,
        "feedback": "Chose No, because \\(6\\) is not a multiple of \\(4\\). Compared the two coefficients instead of testing an output; the verdict is right, but the test is an output such as \\(4 × 4 = 16\\), which is not a multiple of \\(6\\).",
        "misconceptionId": "G6-COMPARE:d12-C"
      },
      {
        "text": "Yes, because \\(4\\) and \\(6\\) are both even.",
        "correct": false,
        "feedback": "Chose Yes, because \\(4\\) and \\(6\\) are both even. Took two even coefficients as proof that every output is a term; \\(16\\) is even, yet \\(16\\) is not a multiple of \\(6\\).",
        "misconceptionId": "G6-PARITY:d12-D"
      }
    ],
    "backward": "New in this chapter; no Stage 6 source covers a counterexample between a function and a sequence.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-ALWAYSTRUE:d12-A",
        "description": "Chose Yes, because \\(x = 3\\) gives \\(12\\), a term of \\(6n\\).",
        "rootCause": "Statement Judged True or False From Too Few Cases (Not Checked) — Tested only \\(x = 3\\), where \\(4 × 3 = 12\\) and \\(6 × 2 = 12\\); \\(x = 4\\) gives \\(4 × 4 = 16\\), and \\(16\\) is not a multiple of \\(6\\).",
        "remediation": "Test several values, including 0, 1 and a negative. One match does not make a statement always true; one failure makes it not always true."
      },
      {
        "misconceptionId": "G6-COMPARE:d12-C",
        "description": "Chose No, because \\(6\\) is not a multiple of \\(4\\).",
        "rootCause": "Values Not Actually Compared — Compared the two coefficients instead of testing an output; the verdict is right, but the test is an output such as \\(4 × 4 = 16\\), which is not a multiple of \\(6\\).",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
      },
      {
        "misconceptionId": "G6-PARITY:d12-D",
        "description": "Chose Yes, because \\(4\\) and \\(6\\) are both even.",
        "rootCause": "Odd or Even Judged by the Wrong Digit — Took two even coefficients as proof that every output is a term; \\(16\\) is even, yet \\(16\\) is not a multiple of \\(6\\).",
        "remediation": "Only the ones digit decides: 0, 2, 4, 6 or 8 means even. Odd + odd and even + even are even; odd + even is odd."
      }
    ]
  },
  {
    "itemId": "d13",
    "order": 13,
    "cluster": "C1",
    "clusterName": "Sequences and term-to-term rules",
    "question": "Which line contains the first mistake? Line \\(1\\): For the 10th term of \\(4\\), \\(11\\), \\(18\\), …, the gap is \\(11 − 4 = 7\\). Line \\(2\\): The 10th term is \\(4 + 10 × 7\\). Line \\(3\\): This is \\(4 + 70 = 74\\). Line \\(4\\): So the 10th term is \\(74\\).",
    "options": [
      {
        "text": "Line \\(1\\): the gap \\(11 − 4 = 7\\)",
        "correct": false,
        "feedback": "Chose Line \\(1\\): the gap \\(11 − 4 = 7\\). Doubted a gap that is right; \\(11 − 4 = 7\\) and \\(18 − 11 = 7\\), so the step is \\(7\\).",
        "misconceptionId": "G6-RULE:d13-A"
      },
      {
        "text": "Line \\(3\\): \\(4 + 70 = 74\\)",
        "correct": false,
        "feedback": "Chose Line \\(3\\): \\(4 + 70 = 74\\). Doubted a sum that is right, since \\(4 + 70 = 74\\); the fault is the \\(70\\) above it, which used \\(10\\) steps.",
        "misconceptionId": "G6-STEPCOUNT:d13-B"
      },
      {
        "text": "Line \\(2\\): \\(4 + 10 × 7\\)",
        "correct": true,
        "feedback": "Correct. The 10th term is \\(9\\) steps after the first, so Line \\(2\\) should read \\(4 + 9 × 7 = 67\\), not \\(4 + 10 × 7\\). (bw: 6Nn15 from earlier years covers continuing a number sequence, extended here beyond continuing to checking a worked line)"
      },
      {
        "text": "Line \\(4\\): the 10th term is \\(74\\)",
        "correct": false,
        "feedback": "Chose Line \\(4\\): the 10th term is \\(74\\). Blamed the last line, which only copies Line \\(3\\); the fault started in Line \\(2\\).",
        "misconceptionId": "G6-INCOMPLETE:d13-D"
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-RULE:d13-A",
        "description": "Chose Line \\(1\\): the gap \\(11 − 4 = 7\\)",
        "rootCause": "Sequence Rule Misread — Doubted a gap that is right; \\(11 − 4 = 7\\) and \\(18 − 11 = 7\\), so the step is \\(7\\).",
        "remediation": "Check the gaps between terms: equal gaps mean add or subtract the same number; growing or shrinking gaps may mean multiply or divide."
      },
      {
        "misconceptionId": "G6-STEPCOUNT:d13-B",
        "description": "Chose Line \\(3\\): \\(4 + 70 = 74\\)",
        "rootCause": "Counting Pattern Step Misapplied — Doubted a sum that is right, since \\(4 + 70 = 74\\); the fault is the \\(70\\) above it, which used \\(10\\) steps.",
        "remediation": "Find the size of one step, check the direction (up or down), and count the steps one at a time."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:d13-D",
        "description": "Chose Line \\(4\\): the 10th term is \\(74\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Blamed the last line, which only copies Line \\(3\\); the fault started in Line \\(2\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "d14",
    "order": 14,
    "cluster": "C4",
    "clusterName": "Words and functions in two variables",
    "question": "A tank fills at \\(15\\) litres a minute. When does it hold \\(105\\) litres?",
    "options": [
      {
        "text": "\\(90\\) minutes",
        "correct": false,
        "feedback": "Chose \\(90\\) minutes. Took \\(15\\) away from \\(105\\), treating the tank as \\(y = x + 15\\); the tank gains \\(15\\) litres every minute, so the rule is \\(y = 15x\\) and \\(x = 105 ÷ 15 = 7\\).",
        "misconceptionId": "G6-RULE:d14-A"
      },
      {
        "text": "\\(7\\) minutes",
        "correct": true,
        "feedback": "Correct. The litres are \\(15\\) times the minutes, \\(y = 15x\\), so \\(y = 105\\) gives \\(x = 105 ÷ 15 = 7\\) minutes."
      },
      {
        "text": "\\(120\\) minutes",
        "correct": false,
        "feedback": "Chose \\(120\\) minutes. Added the \\(15\\) litres to \\(105\\) to undo the rule; undoing \\(y = 15x\\) needs a division, \\(105 ÷ 15 = 7\\).",
        "misconceptionId": "G6-REARRANGE:d14-C"
      },
      {
        "text": "\\(15\\) minutes",
        "correct": false,
        "feedback": "Chose \\(15\\) minutes. Gave the rate of \\(15\\) litres a minute as the number of minutes; at \\(15\\) litres a minute, \\(105\\) litres takes \\(105 ÷ 15 = 7\\) minutes.",
        "misconceptionId": "G6-TIME:d14-D"
      }
    ],
    "backward": "Working back from an output of a rate rule has no Stage 6 source; extended here beyond 6Ps5's stating of a relationship in letters.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-RULE:d14-A",
        "description": "Chose \\(90\\) minutes",
        "rootCause": "Sequence Rule Misread — Took \\(15\\) away from \\(105\\), treating the tank as \\(y = x + 15\\); the tank gains \\(15\\) litres every minute, so the rule is \\(y = 15x\\) and \\(x = 105 ÷ 15 = 7\\).",
        "remediation": "Check the gaps between terms: equal gaps mean add or subtract the same number; growing or shrinking gaps may mean multiply or divide."
      },
      {
        "misconceptionId": "G6-REARRANGE:d14-C",
        "description": "Chose \\(120\\) minutes",
        "rootCause": "Inverse Operations Applied in Wrong Order — Added the \\(15\\) litres to \\(105\\) to undo the rule; undoing \\(y = 15x\\) needs a division, \\(105 ÷ 15 = 7\\).",
        "remediation": "To change the subject, undo the operations in reverse order, doing the same to both sides each time."
      },
      {
        "misconceptionId": "G6-TIME:d14-D",
        "description": "Chose \\(15\\) minutes",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — Gave the rate of \\(15\\) litres a minute as the number of minutes; at \\(15\\) litres a minute, \\(105\\) litres takes \\(105 ÷ 15 = 7\\) minutes.",
        "remediation": "An hour has 60 minutes, not 100; for time zones add or subtract the difference and say which clock the answer uses."
      }
    ]
  },
  {
    "itemId": "d15",
    "order": 15,
    "cluster": "C2",
    "clusterName": "The nth term",
    "question": "Which line contains the first mistake? Line \\(1\\): The terms \\(7\\), \\(10\\), \\(13\\), \\(16\\) go up by \\(3\\), so the rule starts with \\(3n\\). Line \\(2\\): At \\(n = 1\\), \\(3n = 3\\), and the first term is \\(7\\). Line \\(3\\): \\(7 + 3 = 10\\), so the rule is \\(3n + 10\\). Line \\(4\\): The 5th term is \\(3 × 5 + 10 = 25\\).",
    "options": [
      {
        "text": "Line \\(3\\): \\(7 + 3 = 10\\), so \\(3n + 10\\)",
        "correct": true,
        "feedback": "Correct. The offset is the first term minus the step, \\(7 − 3 = 4\\), so the rule is \\(3n + 4\\); Line \\(3\\) added \\(3\\) to get \\(10\\), so it is the first wrong line."
      },
      {
        "text": "Line \\(2\\): \\(3n = 3\\) at \\(n = 1\\), and the first term is \\(7\\)",
        "correct": false,
        "feedback": "Chose Line \\(2\\): \\(3n = 3\\) at \\(n = 1\\), and the first term is \\(7\\). Doubted comparing the \\(3\\) with the \\(7\\); the gap \\(7 − 3 = 4\\) between them is the offset, so Line \\(2\\) is correct.",
        "misconceptionId": "G6-RULE:d15-B"
      },
      {
        "text": "Line \\(1\\): the terms go up by \\(3\\), so \\(3n\\)",
        "correct": false,
        "feedback": "Chose Line \\(1\\): the terms go up by \\(3\\), so \\(3n\\). Doubted that a step of \\(3\\) gives \\(3n\\) and thought the rule should be \\(n + 3\\); but \\(3n\\) gives \\(3\\), \\(6\\), \\(9\\), which has the step \\(3\\), so Line \\(1\\) is correct.",
        "misconceptionId": "G6-RULE:d15-C"
      },
      {
        "text": "Line \\(4\\): \\(3 × 5 + 10 = 25\\)",
        "correct": false,
        "feedback": "Chose Line \\(4\\): \\(3 × 5 + 10 = 25\\). Checked only the last sum, and \\(3 × 5 + 10 = 25\\) is true; the error is earlier, because the rule \\(3n + 10\\) gives \\(3 × 1 + 10 = 13\\) at \\(n = 1\\), not \\(7\\).",
        "misconceptionId": "G6-INCOMPLETE:d15-D"
      }
    ],
    "backward": "6Ps5 from earlier years covers stating a rule in letters, extended here beyond that to spotting the first wrong step in a worked nth term, and the form an ± b is extended here beyond 7As.\\(02\\)'s \\(n \\pm a\\) and an.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-RULE:d15-B",
        "description": "Chose Line \\(2\\): \\(3n = 3\\) at \\(n = 1\\), and the first term is \\(7\\)",
        "rootCause": "Sequence Rule Misread — Doubted comparing the \\(3\\) with the \\(7\\); the gap \\(7 − 3 = 4\\) between them is the offset, so Line \\(2\\) is correct.",
        "remediation": "Check the gaps between terms: equal gaps mean add or subtract the same number; growing or shrinking gaps may mean multiply or divide."
      },
      {
        "misconceptionId": "G6-RULE:d15-C",
        "description": "Chose Line \\(1\\): the terms go up by \\(3\\), so \\(3n\\)",
        "rootCause": "Sequence Rule Misread — Doubted that a step of \\(3\\) gives \\(3n\\) and thought the rule should be \\(n + 3\\); but \\(3n\\) gives \\(3\\), \\(6\\), \\(9\\), which has the step \\(3\\), so Line \\(1\\) is correct.",
        "remediation": "Check the gaps between terms: equal gaps mean add or subtract the same number; growing or shrinking gaps may mean multiply or divide."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:d15-D",
        "description": "Chose Line \\(4\\): \\(3 × 5 + 10 = 25\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Checked only the last sum, and \\(3 × 5 + 10 = 25\\) is true; the error is earlier, because the rule \\(3n + 10\\) gives \\(3 × 1 + 10 = 13\\) at \\(n = 1\\), not \\(7\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "d16",
    "order": 16,
    "cluster": "C5",
    "clusterName": "Coordinates, straight-line graphs and rates",
    "question": "A tank has \\(0\\), \\(12\\), \\(24\\), \\(30\\) litres after \\(0\\), \\(1\\), \\(2\\), \\(3\\) minutes. How does its graph go?",
    "options": [
      {
        "text": "Rising, then falling",
        "correct": false,
        "feedback": "Chose Rising, then falling. Read the smaller gap of \\(6\\) as a drop in the water; \\(30\\) is more than \\(24\\), so the tank is still rising, only more slowly.",
        "misconceptionId": "G6-COMPARE:d16-A"
      },
      {
        "text": "Rising, then flat",
        "correct": false,
        "feedback": "Chose Rising, then flat. Read the smaller gap of \\(6\\) as no change; \\(30 − 24 = 6\\) litres are still added, so the graph is still rising, only less steeply.",
        "misconceptionId": "G6-COMPARE:d16-B"
      },
      {
        "text": "Rising slowly, then faster",
        "correct": false,
        "feedback": "Chose Rising slowly, then faster. Reversed the order of the gaps, taking \\(6\\) as the first gap and \\(12\\) as the last; the first gaps are \\(12\\) and \\(12\\), and the last is \\(6\\).",
        "misconceptionId": "G6-SEQSTEP:d16-C"
      },
      {
        "text": "Rising steadily, then rising more slowly",
        "correct": true,
        "feedback": "Correct. The gaps are \\(12 − 0 = 12\\), \\(24 − 12 = 12\\) and \\(30 − 24 = 6\\), so it rises at the same rate and then more slowly."
      }
    ],
    "backward": "6Dh1 from earlier years covers reading a table or line graph for information, extended here beyond that to saying how fast a quantity changes.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-COMPARE:d16-A",
        "description": "Chose Rising, then falling",
        "rootCause": "Values Not Actually Compared — Read the smaller gap of \\(6\\) as a drop in the water; \\(30\\) is more than \\(24\\), so the tank is still rising, only more slowly.",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
      },
      {
        "misconceptionId": "G6-COMPARE:d16-B",
        "description": "Chose Rising, then flat",
        "rootCause": "Values Not Actually Compared — Read the smaller gap of \\(6\\) as no change; \\(30 − 24 = 6\\) litres are still added, so the graph is still rising, only less steeply.",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
      },
      {
        "misconceptionId": "G6-SEQSTEP:d16-C",
        "description": "Chose Rising slowly, then faster",
        "rootCause": "Sequence Step Found From the Wrong Gap (Sequence Rule) — Reversed the order of the gaps, taking \\(6\\) as the first gap and \\(12\\) as the last; the first gaps are \\(12\\) and \\(12\\), and the last is \\(6\\).",
        "remediation": "The step is the gap between neighbouring terms. If the gaps are not equal, test dividing: a multiplying rule has the same ratio each time."
      }
    ]
  },
  {
    "itemId": "d17",
    "order": 17,
    "cluster": "C3",
    "clusterName": "Functions",
    "question": "input → + \\(4\\) → × \\(3\\) and input → × \\(3\\) → + ☐ always agree. Find the missing number.",
    "options": [
      {
        "text": "+ \\(12\\)",
        "correct": true,
        "feedback": "Correct. In the first machine the \\(4\\) is multiplied by \\(3\\) as well, so it adds \\(4 × 3 = 12\\); check input \\(1\\): \\((1 + 4) × 3 = 15\\) and \\(1 × 3 + 12 = 15\\)."
      },
      {
        "text": "+ \\(7\\)",
        "correct": false,
        "feedback": "Chose + \\(7\\). Added the two numbers of the first machine, \\(4 + 3 = 7\\), but the \\(4\\) is multiplied by \\(3\\), not added to it; for input \\(1\\), \\(1 × 3 + 7 = 10\\) while \\((1 + 4) × 3 = 15\\).",
        "misconceptionId": "G6-MACHINE:d17-B"
      },
      {
        "text": "+ \\(4\\)",
        "correct": false,
        "feedback": "Chose + \\(4\\). Copied the number added in the first machine, but that \\(4\\) is multiplied by \\(3\\) there; for input \\(1\\) it gives \\((1 + 4) × 3 = 15\\) while \\(1 × 3 + 4 = 7\\).",
        "misconceptionId": "G6-MACHINE:d17-C"
      },
      {
        "text": "+ \\(15\\)",
        "correct": false,
        "feedback": "Chose + \\(15\\). Used the output of the first machine for input \\(1\\), \\((1 + 4) × 3 = 15\\), as the step; \\(15\\) is a whole output, while the step is \\(4 × 3 = 12\\).",
        "misconceptionId": "G6-MACHINE:d17-D"
      }
    ],
    "backward": "No Stage 6 source covers a function machine, so this is new in this chapter.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-MACHINE:d17-B",
        "description": "Chose + \\(7\\)",
        "rootCause": "Function Machine Undone in the Wrong Order (Inverse Operation) — Added the two numbers of the first machine, \\(4 + 3 = 7\\), but the \\(4\\) is multiplied by \\(3\\), not added to it; for input \\(1\\), \\(1 × 3 + 7 = 10\\) while \\((1 + 4) × 3 = 15\\).",
        "remediation": "Undo a machine from its output: reverse the order of the steps and use each inverse (subtract instead of add, divide instead of multiply)."
      },
      {
        "misconceptionId": "G6-MACHINE:d17-C",
        "description": "Chose + \\(4\\)",
        "rootCause": "Function Machine Undone in the Wrong Order (Inverse Operation) — Copied the number added in the first machine, but that \\(4\\) is multiplied by \\(3\\) there; for input \\(1\\) it gives \\((1 + 4) × 3 = 15\\) while \\(1 × 3 + 4 = 7\\).",
        "remediation": "Undo a machine from its output: reverse the order of the steps and use each inverse (subtract instead of add, divide instead of multiply)."
      },
      {
        "misconceptionId": "G6-MACHINE:d17-D",
        "description": "Chose + \\(15\\)",
        "rootCause": "Function Machine Undone in the Wrong Order (Inverse Operation) — Used the output of the first machine for input \\(1\\), \\((1 + 4) × 3 = 15\\), as the step; \\(15\\) is a whole output, while the step is \\(4 × 3 = 12\\).",
        "remediation": "Undo a machine from its output: reverse the order of the steps and use each inverse (subtract instead of add, divide instead of multiply)."
      }
    ]
  },
  {
    "itemId": "d18",
    "order": 18,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "Which position holds \\(120\\) in \\(12\\), \\(18\\), \\(24\\), \\(30\\), …?",
    "options": [
      {
        "text": "\\(n = 20\\)",
        "correct": false,
        "feedback": "Chose \\(n = 20\\). Divided \\(120\\) by the difference \\(6\\) and left out the offset; the terms are \\(6n + 6\\), so \\(6n + 6 = 120\\) gives \\(n = 19\\).",
        "misconceptionId": "G6-INCOMPLETE:d18-A"
      },
      {
        "text": "\\(n = 18\\)",
        "correct": false,
        "feedback": "Chose \\(n = 18\\). Counted the \\(18\\) steps of \\(6\\) from the first term instead of the terms; \\(12 + 6 × 18 = 120\\) is the 19th term, not the 18th.",
        "misconceptionId": "G6-COUNT:d18-B"
      },
      {
        "text": "\\(n = 21\\)",
        "correct": false,
        "feedback": "Chose \\(n = 21\\). Added the \\(6\\) to \\(120\\) instead of taking it away, so \\(126 ÷ 6 = 21\\); the rule \\(6n + 6 = 120\\) gives \\(6n = 114\\).",
        "misconceptionId": "G6-OPSWAP:d18-C"
      },
      {
        "text": "\\(n = 19\\)",
        "correct": true,
        "feedback": "Correct. The terms go up by \\(6\\) and \\(12\\) is \\(6\\) more than \\(6\\), so the nth term is \\(6n + 6\\); then \\(6n + 6 = 120\\) gives \\(6n = 114\\) and \\(n = 114 ÷ 6 = 19\\)."
      }
    ],
    "backward": "6Ps5 from earlier years covers a letter standing for a number in a rule such as \\(3n − 1\\), extended here beyond 7As.\\(02\\)'s \\(n \\pm a\\) and an to finding the rule \\(6n + 6\\) and working back from a term to its position.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-INCOMPLETE:d18-A",
        "description": "Chose \\(n = 20\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Divided \\(120\\) by the difference \\(6\\) and left out the offset; the terms are \\(6n + 6\\), so \\(6n + 6 = 120\\) gives \\(n = 19\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G6-COUNT:d18-B",
        "description": "Chose \\(n = 18\\)",
        "rootCause": "Counting Off-By-One — Counted the \\(18\\) steps of \\(6\\) from the first term instead of the terms; \\(12 + 6 × 18 = 120\\) is the 19th term, not the 18th.",
        "remediation": "Count with a small case first and decide whether the end points are included."
      },
      {
        "misconceptionId": "G6-OPSWAP:d18-C",
        "description": "Chose \\(n = 21\\)",
        "rootCause": "Wrong Operation Substituted — Added the \\(6\\) to \\(120\\) instead of taking it away, so \\(126 ÷ 6 = 21\\); the rule \\(6n + 6 = 120\\) gives \\(6n = 114\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "d19",
    "order": 19,
    "cluster": "C1",
    "clusterName": "Sequences and term-to-term rules",
    "question": "Patterns use \\(4\\), \\(7\\), \\(10\\) dots. How many dots in Pattern \\(10\\)?",
    "options": [
      {
        "text": "\\(34\\)",
        "correct": false,
        "feedback": "Chose \\(34\\). Added the step \\(3\\) ten times to \\(4\\), \\(4 + 10 × 3 = 34\\), which is one step too many; Pattern \\(10\\) is \\(9\\) steps after Pattern \\(1\\).",
        "misconceptionId": "G6-WRONGOP:d19-A"
      },
      {
        "text": "\\(31\\)",
        "correct": true,
        "feedback": "Correct. The counts rise by \\(7 − 4 = 3\\), and Pattern \\(10\\) is \\(9\\) steps after Pattern \\(1\\), so it uses \\(4 + 9 × 3 = 31\\) dots."
      },
      {
        "text": "\\(30\\)",
        "correct": false,
        "feedback": "Chose \\(30\\). Multiplied the pattern number by the step, \\(10 × 3 = 30\\), and left out the first count \\(4\\); the count is \\(4 + 9 × 3 = 31\\).",
        "misconceptionId": "G6-INCOMPLETE:d19-C"
      },
      {
        "text": "\\(40\\)",
        "correct": false,
        "feedback": "Chose \\(40\\). Added \\(10\\) steps of \\(3\\) to the third count, \\(10 + 10 × 3 = 40\\), which counts from the wrong pattern; Pattern \\(10\\) is \\(4 + 9 × 3 = 31\\).",
        "misconceptionId": "G6-MULTIPLES:d19-D"
      }
    ],
    "backward": "6Ps4 from earlier years covers listing terms in order, extended here beyond listing to a far position.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-WRONGOP:d19-A",
        "description": "Chose \\(34\\)",
        "rootCause": "Wrong Operation Substituted — Added the step \\(3\\) ten times to \\(4\\), \\(4 + 10 × 3 = 34\\), which is one step too many; Pattern \\(10\\) is \\(9\\) steps after Pattern \\(1\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:d19-C",
        "description": "Chose \\(30\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Multiplied the pattern number by the step, \\(10 × 3 = 30\\), and left out the first count \\(4\\); the count is \\(4 + 9 × 3 = 31\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G6-MULTIPLES:d19-D",
        "description": "Chose \\(40\\)",
        "rootCause": "Multiple Missed When Counting in a Table — Added \\(10\\) steps of \\(3\\) to the third count, \\(10 + 10 × 3 = 40\\), which counts from the wrong pattern; Pattern \\(10\\) is \\(4 + 9 × 3 = 31\\).",
        "remediation": "Count in the table from the start (8, 16, 24 …) and check the number is actually said."
      }
    ]
  },
  {
    "itemId": "d20",
    "order": 20,
    "cluster": "C4",
    "clusterName": "Words and functions in two variables",
    "question": "\\(x = 2\\), \\(5\\), \\(9\\) gives \\(y = 11\\), \\(14\\), \\(18\\). For which \\(x\\) is \\(y = 30\\)?",
    "options": [
      {
        "text": "\\(x = 39\\)",
        "correct": false,
        "feedback": "Chose \\(x = 39\\). Found \\(y = x + 9\\) but then added \\(9\\) to \\(30\\) to undo it; the inverse of adding \\(9\\) is taking \\(9\\) away, so \\(x = 30 − 9 = 21\\).",
        "misconceptionId": "G6-REARRANGE:d20-A"
      },
      {
        "text": "\\(x = 27\\)",
        "correct": false,
        "feedback": "Chose \\(x = 27\\). Used the step of \\(3\\) between the \\(x\\) values, \\(5 − 2 = 3\\), as the constant; \\(y − x\\) is \\(9\\) in every row, so \\(x = 30 − 9 = 21\\).",
        "misconceptionId": "G6-NTHRULE:d20-B"
      },
      {
        "text": "\\(x = 21\\)",
        "correct": true,
        "feedback": "Correct. In every row \\(y − x = 9\\) (\\(11 − 2\\), \\(14 − 5\\), \\(18 − 9\\)), so \\(y = x + 9\\) and \\(y = 30\\) gives \\(x = 30 − 9 = 21\\)."
      },
      {
        "text": "\\(x = 30\\)",
        "correct": false,
        "feedback": "Chose \\(x = 30\\). Gave the output as the input; \\(30\\) is the value of \\(y\\), and \\(x\\) is \\(30 − 9 = 21\\).",
        "misconceptionId": "G6-OTHER:d20-D"
      }
    ],
    "backward": "6Dh1 from earlier years covers reading a table, extended here beyond reading values to finding a rule and working back with it.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-REARRANGE:d20-A",
        "description": "Chose \\(x = 39\\)",
        "rootCause": "Inverse Operations Applied in Wrong Order — Found \\(y = x + 9\\) but then added \\(9\\) to \\(30\\) to undo it; the inverse of adding \\(9\\) is taking \\(9\\) away, so \\(x = 30 − 9 = 21\\).",
        "remediation": "To change the subject, undo the operations in reverse order, doing the same to both sides each time."
      },
      {
        "misconceptionId": "G6-NTHRULE:d20-B",
        "description": "Chose \\(x = 27\\)",
        "rootCause": "Nth Rule Built Wrongly (Starting Value Missed) — Used the step of \\(3\\) between the \\(x\\) values, \\(5 − 2 = 3\\), as the constant; \\(y − x\\) is \\(9\\) in every row, so \\(x = 30 − 9 = 21\\).",
        "remediation": "The nth term of a linear sequence is (difference)n + c: find c from the first term, c = first term − difference. Check the rule on two terms."
      },
      {
        "misconceptionId": "G6-OTHER:d20-D",
        "description": "Chose \\(x = 30\\)",
        "rootCause": "Not Yet Grouped (Grade 6) — Gave the output as the input; \\(30\\) is the value of \\(y\\), and \\(x\\) is \\(30 − 9 = 21\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "d21",
    "order": 21,
    "cluster": "C2",
    "clusterName": "The nth term",
    "question": "Which position holds \\(50\\) in \\(6\\), \\(10\\), \\(14\\), \\(18\\), …?",
    "options": [
      {
        "text": "\\(n = 13\\)",
        "correct": false,
        "feedback": "Chose \\(n = 13\\). Found the rule \\(4n + 2\\) and then added the \\(2\\) to \\(50\\) instead of subtracting it, \\((50 + 2) ÷ 4 = 13\\); the \\(2\\) is taken away, so \\((50 − 2) ÷ 4 = 12\\).",
        "misconceptionId": "G6-OPSWAP:d21-A"
      },
      {
        "text": "\\(n = 12\\)",
        "correct": true,
        "feedback": "Correct. The step is \\(4\\) and \\(4 × 1 = 4\\), so \\(6\\) needs \\(2\\) more: the nth term is \\(4n + 2\\). Then \\(4n + 2 = 50\\), so \\(4n = 48\\) and \\(n = 12\\); check \\(4 × 12 + 2 = 50\\)."
      },
      {
        "text": "\\(n = 48\\)",
        "correct": false,
        "feedback": "Chose \\(n = 48\\). Found the rule \\(4n + 2\\) and took the \\(2\\) away from \\(50\\) but did not divide by \\(4\\), \\(50 − 2 = 48\\); \\(4n = 48\\) means \\(n = 48 ÷ 4 = 12\\).",
        "misconceptionId": "G6-RULE:d21-C"
      },
      {
        "text": "\\(n = 11\\)",
        "correct": false,
        "feedback": "Chose \\(n = 11\\). Counted the steps from the first term \\(6\\), as \\((50 − 6) ÷ 4 = 11\\), and gave the steps as the position; the first term is position \\(1\\), so \\(11\\) steps on is position \\(12\\).",
        "misconceptionId": "G6-POSITION:d21-D"
      }
    ],
    "backward": "6Ps5 from earlier years covers a simple rule in letters such as \\(2n + 5\\), extended here beyond that to finding the nth term and working back to a position, and the form an ± b is extended here beyond 7As.\\(02\\)'s \\(n \\pm a\\) and an.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-OPSWAP:d21-A",
        "description": "Chose \\(n = 13\\)",
        "rootCause": "Wrong Operation Substituted — Found the rule \\(4n + 2\\) and then added the \\(2\\) to \\(50\\) instead of subtracting it, \\((50 + 2) ÷ 4 = 13\\); the \\(2\\) is taken away, so \\((50 − 2) ÷ 4 = 12\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G6-RULE:d21-C",
        "description": "Chose \\(n = 48\\)",
        "rootCause": "Sequence Rule Misread — Found the rule \\(4n + 2\\) and took the \\(2\\) away from \\(50\\) but did not divide by \\(4\\), \\(50 − 2 = 48\\); \\(4n = 48\\) means \\(n = 48 ÷ 4 = 12\\).",
        "remediation": "Check the gaps between terms: equal gaps mean add or subtract the same number; growing or shrinking gaps may mean multiply or divide."
      },
      {
        "misconceptionId": "G6-POSITION:d21-D",
        "description": "Chose \\(n = 11\\)",
        "rootCause": "Position and Value Mixed Up (Nth Rule) — Counted the steps from the first term \\(6\\), as \\((50 − 6) ÷ 4 = 11\\), and gave the steps as the position; the first term is position \\(1\\), so \\(11\\) steps on is position \\(12\\).",
        "remediation": "The position n says where a term is; the term is its value. To find which term has a value, solve the nth-term rule for n, and check by substituting."
      }
    ]
  },
  {
    "itemId": "d22",
    "order": 22,
    "cluster": "C5",
    "clusterName": "Coordinates, straight-line graphs and rates",
    "question": "(\\(3\\), \\(6\\)) lies on \\(y\\) = ☐\\(x\\). Which other pair lies on it?",
    "options": [
      {
        "text": "(\\(2\\), \\(4\\))",
        "correct": true,
        "feedback": "Correct. From (\\(3\\), \\(6\\)) the number is \\(6 ÷ 3 = 2\\), so the line is \\(y = 2x\\), and \\(x = 2\\) gives \\(y = 2 × 2 = 4\\). (bw: ordered pairs and straight-line graphs have no Stage 6 source; extended here beyond 6Ps5's rule in letters to testing a pair against a rule)"
      },
      {
        "text": "(\\(2\\), \\(6\\))",
        "correct": false,
        "feedback": "Chose (\\(2\\), \\(6\\)). Multiplied the new \\(x\\) by \\(3\\), the \\(x\\)-value of the given pair, instead of by the number in the rule; \\(6 ÷ 3 = 2\\), so \\(y = 2 × 2 = 4\\).",
        "misconceptionId": "G6-WRONGOP:d22-B"
      },
      {
        "text": "(\\(4\\), \\(2\\))",
        "correct": false,
        "feedback": "Chose (\\(4\\), \\(2\\)). Swapped the final pair, putting \\(y\\) first; the line is \\(y = 2x\\), so \\(x = 2\\) comes first and gives (\\(2\\), \\(4\\)).",
        "misconceptionId": "G6-SWAP:d22-C"
      },
      {
        "text": "(\\(2\\), \\(5\\))",
        "correct": false,
        "feedback": "Chose (\\(2\\), \\(5\\)). Subtracted to find the gap, \\(6 − 3 = 3\\), and added it to \\(x = 2\\); the rule multiplies, since \\(6 ÷ 3 = 2\\), so \\(y = 2 × 2 = 4\\).",
        "misconceptionId": "G6-WRONGOP:d22-D"
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-WRONGOP:d22-B",
        "description": "Chose (\\(2\\), \\(6\\))",
        "rootCause": "Wrong Operation Substituted — Multiplied the new \\(x\\) by \\(3\\), the \\(x\\)-value of the given pair, instead of by the number in the rule; \\(6 ÷ 3 = 2\\), so \\(y = 2 × 2 = 4\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G6-SWAP:d22-C",
        "description": "Chose (\\(4\\), \\(2\\))",
        "rootCause": "Values Swapped (Order Confused) — Swapped the final pair, putting \\(y\\) first; the line is \\(y = 2x\\), so \\(x = 2\\) comes first and gives (\\(2\\), \\(4\\)).",
        "remediation": "Label each value before using it, and check it goes in the right place in the formula or answer."
      },
      {
        "misconceptionId": "G6-WRONGOP:d22-D",
        "description": "Chose (\\(2\\), \\(5\\))",
        "rootCause": "Wrong Operation Substituted — Subtracted to find the gap, \\(6 − 3 = 3\\), and added it to \\(x = 2\\); the rule multiplies, since \\(6 ÷ 3 = 2\\), so \\(y = 2 × 2 = 4\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "d23",
    "order": 23,
    "cluster": "C3",
    "clusterName": "Functions",
    "question": "Which line contains the first mistake? Line \\(1\\): input → × \\(3\\) → − \\(6\\) gives \\(42\\). Line \\(2\\): \\(42 ÷ 3 = 14\\). Line \\(3\\): \\(14 + 6 = 20\\). Line \\(4\\): input = \\(20\\).",
    "options": [
      {
        "text": "Line \\(1\\): input → × \\(3\\) → − \\(6\\) gives \\(42\\)",
        "correct": false,
        "feedback": "Chose Line \\(1\\): input → × \\(3\\) → − \\(6\\) gives \\(42\\). Doubted the setup because − \\(6\\) looked odd after × \\(3\\), but Line \\(1\\) only states the machine and the output given.",
        "misconceptionId": "G6-MACHINE:d23-A"
      },
      {
        "text": "Line \\(3\\): \\(14 + 6 = 20\\)",
        "correct": false,
        "feedback": "Chose Line \\(3\\): \\(14 + 6 = 20\\). Re-checked the sum and blamed it, but \\(14 + 6\\) does equal \\(20\\); the slip is earlier, in Line \\(2\\), where the steps were undone in the wrong order.",
        "misconceptionId": "G6-REARRANGE:d23-B"
      },
      {
        "text": "Line \\(2\\): \\(42 ÷ 3 = 14\\)",
        "correct": true,
        "feedback": "Correct. The last step − \\(6\\) must be undone first, \\(42 + 6 = 48\\), and then × \\(3\\) undone, \\(48 ÷ 3 = 16\\); Line \\(2\\) divides first, so it is the first mistake."
      },
      {
        "text": "Line \\(4\\): input = \\(20\\)",
        "correct": false,
        "feedback": "Chose Line \\(4\\): input = \\(20\\). Ran \\(20\\) through the machine, \\(20 × 3 = 60\\) and \\(60 − 6 = 54\\), saw it was not \\(42\\) and blamed the last line; that wrong input came from the order in Line \\(2\\).",
        "misconceptionId": "G6-MACHINE:d23-D"
      }
    ],
    "backward": "No Stage 6 source covers a function machine, so this is new in this chapter.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-MACHINE:d23-A",
        "description": "Chose Line \\(1\\): input → × \\(3\\) → − \\(6\\) gives \\(42\\)",
        "rootCause": "Function Machine Undone in the Wrong Order (Inverse Operation) — Doubted the setup because − \\(6\\) looked odd after × \\(3\\), but Line \\(1\\) only states the machine and the output given.",
        "remediation": "Undo a machine from its output: reverse the order of the steps and use each inverse (subtract instead of add, divide instead of multiply)."
      },
      {
        "misconceptionId": "G6-REARRANGE:d23-B",
        "description": "Chose Line \\(3\\): \\(14 + 6 = 20\\)",
        "rootCause": "Inverse Operations Applied in Wrong Order — Re-checked the sum and blamed it, but \\(14 + 6\\) does equal \\(20\\); the slip is earlier, in Line \\(2\\), where the steps were undone in the wrong order.",
        "remediation": "To change the subject, undo the operations in reverse order, doing the same to both sides each time."
      },
      {
        "misconceptionId": "G6-MACHINE:d23-D",
        "description": "Chose Line \\(4\\): input = \\(20\\)",
        "rootCause": "Function Machine Undone in the Wrong Order (Inverse Operation) — Ran \\(20\\) through the machine, \\(20 × 3 = 60\\) and \\(60 − 6 = 54\\), saw it was not \\(42\\) and blamed the last line; that wrong input came from the order in Line \\(2\\).",
        "remediation": "Undo a machine from its output: reverse the order of the steps and use each inverse (subtract instead of add, divide instead of multiply)."
      }
    ]
  },
  {
    "itemId": "d24",
    "order": 24,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "A learner works out the 20th term of \\(5\\), \\(9\\), \\(13\\), \\(17\\), … Which line contains the first mistake? Line \\(1\\): The terms go up by \\(4\\), so the rule starts \\(4n\\). Line \\(2\\): The first term is \\(5\\), so the nth term is \\(4n + 5\\). Line \\(3\\): The 20th term is \\(4 × 20 + 5\\). Line \\(4\\): So the 20th term is \\(85\\).",
    "options": [
      {
        "text": "Line \\(1\\), the step of \\(4\\)",
        "correct": false,
        "feedback": "Chose Line \\(1\\), the step of \\(4\\). Doubted the step, but \\(9 − 5 = 4\\) and \\(13 − 9 = 4\\), so Line \\(1\\) is right; the first mistake comes in Line \\(2\\).",
        "misconceptionId": "G6-STEP:d24-A"
      },
      {
        "text": "Line \\(4\\), the answer \\(85\\)",
        "correct": false,
        "feedback": "Chose Line \\(4\\), the answer \\(85\\). Doubted the final value, but \\(4 × 20 + 5 = 80 + 5 = 85\\) matches Line \\(3\\); the first mistake is the rule in Line \\(2\\).",
        "misconceptionId": "G6-STEP:d24-B"
      },
      {
        "text": "Line \\(3\\), the 20th term",
        "correct": false,
        "feedback": "Chose Line \\(3\\), the 20th term. Doubted the substitution, but \\(4 × 20 + 5\\) follows from the rule written in Line \\(2\\); the + \\(5\\) written there is the first mistake.",
        "misconceptionId": "G6-STEP:d24-C"
      },
      {
        "text": "Line \\(2\\), the nth term \\(4n + 5\\)",
        "correct": true,
        "feedback": "Correct. \\(4n\\) gives \\(4\\) at \\(n = 1\\) and the first term \\(5\\) is \\(1\\) more, so the offset is \\(1\\) and the nth term is \\(4n + 1\\); Line \\(2\\) used the first term as the offset, and the 20th term is \\(4 × 20 + 1 = 81\\)."
      }
    ],
    "backward": "6Ps5 from earlier years covers a letter standing for a number in a rule such as \\(3n − 1\\), extended here beyond 7As.\\(02\\)'s \\(n \\pm a\\) and an to checking a worked rule \\(4n + 1\\) and its far term.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-STEP:d24-A",
        "description": "Chose Line \\(1\\), the step of \\(4\\)",
        "rootCause": "Error Location Misidentified — Doubted the step, but \\(9 − 5 = 4\\) and \\(13 − 9 = 4\\), so Line \\(1\\) is right; the first mistake comes in Line \\(2\\).",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G6-STEP:d24-B",
        "description": "Chose Line \\(4\\), the answer \\(85\\)",
        "rootCause": "Error Location Misidentified — Doubted the final value, but \\(4 × 20 + 5 = 80 + 5 = 85\\) matches Line \\(3\\); the first mistake is the rule in Line \\(2\\).",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G6-STEP:d24-C",
        "description": "Chose Line \\(3\\), the 20th term",
        "rootCause": "Error Location Misidentified — Doubted the substitution, but \\(4 × 20 + 5\\) follows from the rule written in Line \\(2\\); the + \\(5\\) written there is the first mistake.",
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
    "clusterName": "Sequences and term-to-term rules",
    "question": "Patterns use \\(3\\), \\(7\\), \\(11\\) tiles. How many in Pattern \\(9\\)?",
    "options": [
      {
        "text": "\\(28\\)",
        "correct": false,
        "feedback": "Chose \\(28\\). Swapped the first count and the step, starting at \\(4\\) and adding \\(3\\) eight times, \\(4 + 8 × 3 = 28\\); the first count is \\(3\\) and the step is \\(4\\).",
        "misconceptionId": "G6-SWAP:r1-A"
      },
      {
        "text": "\\(39\\)",
        "correct": false,
        "feedback": "Chose \\(39\\). Added the step \\(4\\) nine times to \\(3\\), \\(3 + 9 × 4 = 39\\), which is one step too many; Pattern \\(9\\) is \\(8\\) steps after Pattern \\(1\\).",
        "misconceptionId": "G6-WRONGOP:r1-B"
      },
      {
        "text": "\\(20\\)",
        "correct": false,
        "feedback": "Chose \\(20\\). Added the pattern number \\(9\\) to the third count, \\(11 + 9 = 20\\); the counts rise by the step \\(4\\), not by the pattern number.",
        "misconceptionId": "G6-MULTIPLES:r1-C"
      },
      {
        "text": "\\(35\\)",
        "correct": true,
        "feedback": "Correct. The counts rise by \\(7 − 3 = 4\\), and Pattern \\(9\\) is \\(8\\) steps after Pattern \\(1\\), so it uses \\(3 + 8 × 4 = 35\\) tiles."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding a far count in a pattern.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-SWAP:r1-A",
        "description": "Chose \\(28\\)",
        "rootCause": "Values Swapped (Order Confused) — Swapped the first count and the step, starting at \\(4\\) and adding \\(3\\) eight times, \\(4 + 8 × 3 = 28\\); the first count is \\(3\\) and the step is \\(4\\).",
        "remediation": "Label each value before using it, and check it goes in the right place in the formula or answer."
      },
      {
        "misconceptionId": "G6-WRONGOP:r1-B",
        "description": "Chose \\(39\\)",
        "rootCause": "Wrong Operation Substituted — Added the step \\(4\\) nine times to \\(3\\), \\(3 + 9 × 4 = 39\\), which is one step too many; Pattern \\(9\\) is \\(8\\) steps after Pattern \\(1\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G6-MULTIPLES:r1-C",
        "description": "Chose \\(20\\)",
        "rootCause": "Multiple Missed When Counting in a Table — Added the pattern number \\(9\\) to the third count, \\(11 + 9 = 20\\); the counts rise by the step \\(4\\), not by the pattern number.",
        "remediation": "Count in the table from the start (8, 16, 24 …) and check the number is actually said."
      }
    ]
  },
  {
    "itemId": "r2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Words and functions in two variables",
    "question": "Minutes \\(x = 4\\), \\(7\\), \\(10\\); degrees \\(y = 22\\), \\(25\\), \\(28\\). Find \\(x\\) when \\(y = 41\\).",
    "options": [
      {
        "text": "\\(x = 59\\)",
        "correct": false,
        "feedback": "Chose \\(x = 59\\). Found \\(y = x + 18\\) but then added \\(18\\) to \\(41\\) to undo it; the inverse of adding is taking away, so \\(x = 41 − 18 = 23\\).",
        "misconceptionId": "G6-REARRANGE:r2-A"
      },
      {
        "text": "\\(x = 23\\)",
        "correct": true,
        "feedback": "Correct. In every row \\(y − x = 18\\) (\\(22 − 4\\), \\(25 − 7\\), \\(28 − 10\\)), so \\(y = x + 18\\) and \\(y = 41\\) gives \\(x = 41 − 18 = 23\\)."
      },
      {
        "text": "\\(x = 19\\)",
        "correct": false,
        "feedback": "Chose \\(x = 19\\). Took the first temperature, \\(22\\), as the constant and worked out \\(41 − 22 = 19\\); the constant is \\(y − x = 18\\), so \\(x = 41 − 18 = 23\\).",
        "misconceptionId": "G6-NTHRULE:r2-C"
      },
      {
        "text": "\\(x = 37\\)",
        "correct": false,
        "feedback": "Chose \\(x = 37\\). Took the first \\(x\\) value, \\(4\\), as the constant and worked out \\(41 − 4 = 37\\); the constant is \\(y − x = 18\\), so \\(x = 41 − 18 = 23\\).",
        "misconceptionId": "G6-NTHRULE:r2-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding a rule from a table and working back with it.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-REARRANGE:r2-A",
        "description": "Chose \\(x = 59\\)",
        "rootCause": "Inverse Operations Applied in Wrong Order — Found \\(y = x + 18\\) but then added \\(18\\) to \\(41\\) to undo it; the inverse of adding is taking away, so \\(x = 41 − 18 = 23\\).",
        "remediation": "To change the subject, undo the operations in reverse order, doing the same to both sides each time."
      },
      {
        "misconceptionId": "G6-NTHRULE:r2-C",
        "description": "Chose \\(x = 19\\)",
        "rootCause": "Nth Rule Built Wrongly (Starting Value Missed) — Took the first temperature, \\(22\\), as the constant and worked out \\(41 − 22 = 19\\); the constant is \\(y − x = 18\\), so \\(x = 41 − 18 = 23\\).",
        "remediation": "The nth term of a linear sequence is (difference)n + c: find c from the first term, c = first term − difference. Check the rule on two terms."
      },
      {
        "misconceptionId": "G6-NTHRULE:r2-D",
        "description": "Chose \\(x = 37\\)",
        "rootCause": "Nth Rule Built Wrongly (Starting Value Missed) — Took the first \\(x\\) value, \\(4\\), as the constant and worked out \\(41 − 4 = 37\\); the constant is \\(y − x = 18\\), so \\(x = 41 − 18 = 23\\).",
        "remediation": "The nth term of a linear sequence is (difference)n + c: find c from the first term, c = first term − difference. Check the rule on two terms."
      }
    ]
  },
  {
    "itemId": "r3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "The nth term",
    "question": "In \\(8\\), \\(12\\), \\(16\\), \\(20\\), … the term \\(40\\) is at which position?",
    "options": [
      {
        "text": "\\(n = 10\\)",
        "correct": false,
        "feedback": "Chose \\(n = 10\\). Found the step \\(4\\) and divided \\(40\\) by \\(4\\) to get \\(10\\), leaving out the + \\(4\\); \\(n = 10\\) would make the term \\(4 × 10 + 4 = 44\\), not \\(40\\), so subtract \\(4\\) first: \\((40 − 4) ÷ 4 = 9\\).",
        "misconceptionId": "G6-INCOMPLETE:r3-A"
      },
      {
        "text": "\\(n = 6\\)",
        "correct": false,
        "feedback": "Chose \\(n = 6\\). Undid the × \\(4\\) first, \\(40 ÷ 4 = 10\\), and then took away \\(4\\), \\(10 − 4 = 6\\); the + \\(4\\) is the last step done, so it is undone first: \\((40 − 4) ÷ 4 = 9\\).",
        "misconceptionId": "G6-REARRANGE:r3-B"
      },
      {
        "text": "\\(n = 9\\)",
        "correct": true,
        "feedback": "Correct. The step is \\(4\\) and \\(4 × 1 = 4\\), so \\(8\\) needs \\(4\\) more: the nth term is \\(4n + 4\\). Then \\(4n + 4 = 40\\), so \\(4n = 36\\) and \\(n = 9\\); check \\(4 × 9 + 4 = 40\\)."
      },
      {
        "text": "\\(n = 8\\)",
        "correct": false,
        "feedback": "Chose \\(n = 8\\). Counted the steps from the first term \\(8\\), as \\((40 − 8) ÷ 4 = 8\\), and gave the steps as the position; the first term is position \\(1\\), so \\(8\\) steps on is position \\(9\\).",
        "misconceptionId": "G6-POSITION:r3-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for working back from a term to its position.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-INCOMPLETE:r3-A",
        "description": "Chose \\(n = 10\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Found the step \\(4\\) and divided \\(40\\) by \\(4\\) to get \\(10\\), leaving out the + \\(4\\); \\(n = 10\\) would make the term \\(4 × 10 + 4 = 44\\), not \\(40\\), so subtract \\(4\\) first: \\((40 − 4) ÷ 4 = 9\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G6-REARRANGE:r3-B",
        "description": "Chose \\(n = 6\\)",
        "rootCause": "Inverse Operations Applied in Wrong Order — Undid the × \\(4\\) first, \\(40 ÷ 4 = 10\\), and then took away \\(4\\), \\(10 − 4 = 6\\); the + \\(4\\) is the last step done, so it is undone first: \\((40 − 4) ÷ 4 = 9\\).",
        "remediation": "To change the subject, undo the operations in reverse order, doing the same to both sides each time."
      },
      {
        "misconceptionId": "G6-POSITION:r3-D",
        "description": "Chose \\(n = 8\\)",
        "rootCause": "Position and Value Mixed Up (Nth Rule) — Counted the steps from the first term \\(8\\), as \\((40 − 8) ÷ 4 = 8\\), and gave the steps as the position; the first term is position \\(1\\), so \\(8\\) steps on is position \\(9\\).",
        "remediation": "The position n says where a term is; the term is its value. To find which term has a value, solve the nth-term rule for n, and check by substituting."
      }
    ]
  },
  {
    "itemId": "r4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Coordinates, straight-line graphs and rates",
    "question": "\\(y\\) = ☐\\(x\\) has the pair (\\(2\\), \\(4\\)). What pair has \\(x = 3\\)?",
    "options": [
      {
        "text": "(\\(3\\), \\(6\\))",
        "correct": true,
        "feedback": "Correct. From (\\(2\\), \\(4\\)) the number is \\(4 ÷ 2 = 2\\), so the line is \\(y = 2x\\), and \\(x = 3\\) gives \\(y = 2 × 3 = 6\\)."
      },
      {
        "text": "(\\(6\\), \\(3\\))",
        "correct": false,
        "feedback": "Chose (\\(6\\), \\(3\\)). Swapped the final pair, putting \\(y\\) first; \\(x = 3\\) comes first and gives \\(y = 2 × 3 = 6\\), so the pair is (\\(3\\), \\(6\\)).",
        "misconceptionId": "G6-SWAP:r4-B"
      },
      {
        "text": "(\\(3\\), \\(7\\))",
        "correct": false,
        "feedback": "Chose (\\(3\\), \\(7\\)). Added the new \\(x\\) to the old \\(y\\), \\(4 + 3 = 7\\), instead of using the rule; the number in the rule is \\(4 ÷ 2 = 2\\), so \\(y = 2 × 3 = 6\\).",
        "misconceptionId": "G6-WRONGOP:r4-C"
      },
      {
        "text": "(\\(3\\), \\(4\\))",
        "correct": false,
        "feedback": "Chose (\\(3\\), \\(4\\)). Kept the old \\(y\\)-value of \\(4\\) for the new pair; \\(y\\) changes with \\(x\\), and the rule \\(y = 2x\\) gives \\(y = 2 × 3 = 6\\).",
        "misconceptionId": "G6-RULE:r4-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for working back to a rule \\(y\\) = mx and using it.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-SWAP:r4-B",
        "description": "Chose (\\(6\\), \\(3\\))",
        "rootCause": "Values Swapped (Order Confused) — Swapped the final pair, putting \\(y\\) first; \\(x = 3\\) comes first and gives \\(y = 2 × 3 = 6\\), so the pair is (\\(3\\), \\(6\\)).",
        "remediation": "Label each value before using it, and check it goes in the right place in the formula or answer."
      },
      {
        "misconceptionId": "G6-WRONGOP:r4-C",
        "description": "Chose (\\(3\\), \\(7\\))",
        "rootCause": "Wrong Operation Substituted — Added the new \\(x\\) to the old \\(y\\), \\(4 + 3 = 7\\), instead of using the rule; the number in the rule is \\(4 ÷ 2 = 2\\), so \\(y = 2 × 3 = 6\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G6-RULE:r4-D",
        "description": "Chose (\\(3\\), \\(4\\))",
        "rootCause": "Sequence Rule Misread — Kept the old \\(y\\)-value of \\(4\\) for the new pair; \\(y\\) changes with \\(x\\), and the rule \\(y = 2x\\) gives \\(y = 2 × 3 = 6\\).",
        "remediation": "Check the gaps between terms: equal gaps mean add or subtract the same number; growing or shrinking gaps may mean multiply or divide."
      }
    ]
  },
  {
    "itemId": "r5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Functions",
    "question": "Which line contains the first mistake? Line \\(1\\): input → + \\(5\\) → × \\(2\\) gives \\(36\\). Line \\(2\\): \\(36 ÷ 2 = 18\\). Line \\(3\\): \\(18 + 5 = 23\\). Line \\(4\\): input = \\(23\\).",
    "options": [
      {
        "text": "Line \\(3\\): \\(18 + 5 = 23\\)",
        "correct": true,
        "feedback": "Correct. The last step × \\(2\\) is undone first, \\(36 ÷ 2 = 18\\), and then + \\(5\\) is undone by taking \\(5\\) away: \\(18 − 5 = 13\\), not \\(18 + 5 = 23\\); Line \\(3\\) is the first mistake."
      },
      {
        "text": "Line \\(2\\): \\(36 ÷ 2 = 18\\)",
        "correct": false,
        "feedback": "Chose Line \\(2\\): \\(36 ÷ 2 = 18\\). Doubted the division because the machine multiplies by \\(2\\); dividing by \\(2\\) is exactly how × \\(2\\) is undone, and \\(18 × 2 = 36\\).",
        "misconceptionId": "G6-REARRANGE:r5-B"
      },
      {
        "text": "Line \\(1\\): input → + \\(5\\) → × \\(2\\) gives \\(36\\)",
        "correct": false,
        "feedback": "Chose Line \\(1\\): input → + \\(5\\) → × \\(2\\) gives \\(36\\). Read \\(36\\) as the input and the statement as wrong, but Line \\(1\\) says \\(36\\) is the output, which is what we start from.",
        "misconceptionId": "G6-POSITION:r5-C"
      },
      {
        "text": "Line \\(4\\): input = \\(23\\)",
        "correct": false,
        "feedback": "Chose Line \\(4\\): input = \\(23\\). Blamed the conclusion because it only copies the result of Line \\(3\\); the wrong number \\(23\\) was made in Line \\(3\\), where \\(5\\) was added instead of taken away.",
        "misconceptionId": "G6-INCOMPLETE:r5-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the first wrong line in an undoing of × \\(3\\) → − \\(6\\).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-REARRANGE:r5-B",
        "description": "Chose Line \\(2\\): \\(36 ÷ 2 = 18\\)",
        "rootCause": "Inverse Operations Applied in Wrong Order — Doubted the division because the machine multiplies by \\(2\\); dividing by \\(2\\) is exactly how × \\(2\\) is undone, and \\(18 × 2 = 36\\).",
        "remediation": "To change the subject, undo the operations in reverse order, doing the same to both sides each time."
      },
      {
        "misconceptionId": "G6-POSITION:r5-C",
        "description": "Chose Line \\(1\\): input → + \\(5\\) → × \\(2\\) gives \\(36\\)",
        "rootCause": "Position and Value Mixed Up (Nth Rule) — Read \\(36\\) as the input and the statement as wrong, but Line \\(1\\) says \\(36\\) is the output, which is what we start from.",
        "remediation": "The position n says where a term is; the term is its value. To find which term has a value, solve the nth-term rule for n, and check by substituting."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:r5-D",
        "description": "Chose Line \\(4\\): input = \\(23\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Blamed the conclusion because it only copies the result of Line \\(3\\); the wrong number \\(23\\) was made in Line \\(3\\), where \\(5\\) was added instead of taken away.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "r6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "A learner gives the 12th term of \\(9\\), \\(14\\), \\(19\\), \\(24\\), … Which line contains the first mistake? Line \\(1\\): The terms go up by \\(9\\) each time. Line \\(2\\): So the nth term is \\(9n\\), which gives \\(9\\) at \\(n = 1\\). Line \\(3\\): The 12th term is \\(9 × 12 = 108\\). Line \\(4\\): So the 12th term is \\(108\\).",
    "options": [
      {
        "text": "Line \\(2\\), the nth term \\(9n\\)",
        "correct": false,
        "feedback": "Chose Line \\(2\\), the nth term \\(9n\\). Rejected the rule, but \\(9n\\) is what a step of \\(9\\) and a first term of \\(9\\) give; the slip is the step claimed in Line \\(1\\).",
        "misconceptionId": "G6-ARITH:r6-A"
      },
      {
        "text": "Line \\(1\\), the step of \\(9\\)",
        "correct": true,
        "feedback": "Correct. \\(14 − 9 = 5\\) and \\(19 − 14 = 5\\), so the terms go up by \\(5\\), not \\(9\\); Line \\(1\\) gave the first term as the step, and the right rule is \\(5n + 4\\) with 12th term \\(5 × 12 + 4 = 64\\)."
      },
      {
        "text": "Line \\(3\\), the 12th term",
        "correct": false,
        "feedback": "Chose Line \\(3\\), the 12th term. Rejected the substitution, but \\(9 × 12 = 108\\) is right for the rule in Line \\(2\\); the slip lies earlier, in the step of Line \\(1\\).",
        "misconceptionId": "G6-ARITH:r6-C"
      },
      {
        "text": "Line \\(4\\), the answer \\(108\\)",
        "correct": false,
        "feedback": "Chose Line \\(4\\), the answer \\(108\\). Rejected the closing line, but \\(108\\) agrees with Line \\(3\\); the first mistake is the step in Line \\(1\\), where the gap \\(14 − 9\\) is \\(5\\).",
        "misconceptionId": "G6-STEP:r6-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the first wrong line in a worked nth term.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-ARITH:r6-A",
        "description": "Chose Line \\(2\\), the nth term \\(9n\\)",
        "rootCause": "Computation Error — Rejected the rule, but \\(9n\\) is what a step of \\(9\\) and a first term of \\(9\\) give; the slip is the step claimed in Line \\(1\\).",
        "remediation": "Check the arithmetic with the inverse operation or a quick estimate."
      },
      {
        "misconceptionId": "G6-ARITH:r6-C",
        "description": "Chose Line \\(3\\), the 12th term",
        "rootCause": "Computation Error — Rejected the substitution, but \\(9 × 12 = 108\\) is right for the rule in Line \\(2\\); the slip lies earlier, in the step of Line \\(1\\).",
        "remediation": "Check the arithmetic with the inverse operation or a quick estimate."
      },
      {
        "misconceptionId": "G6-STEP:r6-D",
        "description": "Chose Line \\(4\\), the answer \\(108\\)",
        "rootCause": "Error Location Misidentified — Rejected the closing line, but \\(108\\) agrees with Line \\(3\\); the first mistake is the step in Line \\(1\\), where the gap \\(14 − 9\\) is \\(5\\).",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      }
    ]
  },
  {
    "itemId": "r7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Sequences and term-to-term rules",
    "question": "Rule − \\(4\\). The 6th term is \\(3\\). What is the first term?",
    "options": [
      {
        "text": "\\(27\\)",
        "correct": false,
        "feedback": "Chose \\(27\\). Went back six steps instead of five, \\(3 + 6 × 4 = 27\\); the 6th term is five steps after the first, so \\(3 + 5 × 4 = 23\\).",
        "misconceptionId": "G6-WRONGOP:r7-A"
      },
      {
        "text": "\\(18\\)",
        "correct": false,
        "feedback": "Chose \\(18\\). Multiplied the position by the term, \\(6 × 3 = 18\\), and gave the product as the first term; the first term is found by going back, \\(3 + 5 × 4 = 23\\).",
        "misconceptionId": "G6-OTHER:r7-B"
      },
      {
        "text": "\\(23\\)",
        "correct": true,
        "feedback": "Correct. The rule is − \\(4\\) and the 6th term is five steps after the first, so going back adds \\(5 × 4 = 20\\) and the first term is \\(3 + 20 = 23\\)."
      },
      {
        "text": "\\(9\\)",
        "correct": false,
        "feedback": "Chose \\(9\\). Added the position to the term, \\(3 + 6 = 9\\), and gave the total as the first term; the first term needs the steps, \\(3 + 5 × 4 = 23\\).",
        "misconceptionId": "G6-STEPCOUNT:r7-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for working back from a later term.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-WRONGOP:r7-A",
        "description": "Chose \\(27\\)",
        "rootCause": "Wrong Operation Substituted — Went back six steps instead of five, \\(3 + 6 × 4 = 27\\); the 6th term is five steps after the first, so \\(3 + 5 × 4 = 23\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G6-OTHER:r7-B",
        "description": "Chose \\(18\\)",
        "rootCause": "Not Yet Grouped (Grade 6) — Multiplied the position by the term, \\(6 × 3 = 18\\), and gave the product as the first term; the first term is found by going back, \\(3 + 5 × 4 = 23\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G6-STEPCOUNT:r7-D",
        "description": "Chose \\(9\\)",
        "rootCause": "Counting Pattern Step Misapplied — Added the position to the term, \\(3 + 6 = 9\\), and gave the total as the first term; the first term needs the steps, \\(3 + 5 × 4 = 23\\).",
        "remediation": "Find the size of one step, check the direction (up or down), and count the steps one at a time."
      }
    ]
  },
  {
    "itemId": "r8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Words and functions in two variables",
    "question": "Which line contains the first mistake? Line \\(1\\): Ages \\(x = 2\\), \\(5\\), \\(9\\) and \\(y = 8\\), \\(11\\), \\(15\\), so \\(y − x\\) is \\(6\\) each time. Line \\(2\\): So the rule is \\(y = x + 6\\). Line \\(3\\): For \\(x = 20\\), \\(y = 20 × 6 = 120\\). Line \\(4\\): So \\(y = 120\\) when \\(x = 20\\).",
    "options": [
      {
        "text": "Line \\(1\\)",
        "correct": false,
        "feedback": "Chose Line \\(1\\). Questioned the gap of \\(6\\) between the two lists; \\(8 − 2 = 6\\), \\(11 − 5 = 6\\) and \\(15 − 9 = 6\\), so Line \\(1\\) is true.",
        "misconceptionId": "G6-RULE:r8-A"
      },
      {
        "text": "Line \\(2\\)",
        "correct": false,
        "feedback": "Chose Line \\(2\\). Rejected the rule \\(y = x + 6\\) as the pattern; it fits every row, since \\(2 + 6 = 8\\), \\(5 + 6 = 11\\) and \\(9 + 6 = 15\\), so Line \\(2\\) is true.",
        "misconceptionId": "G6-RULE:r8-B"
      },
      {
        "text": "Line \\(4\\)",
        "correct": false,
        "feedback": "Chose Line \\(4\\). Blamed the closing line for the answer \\(120\\), which only repeats Line \\(3\\); the fault is in the sum one line earlier.",
        "misconceptionId": "G6-INCOMPLETE:r8-C"
      },
      {
        "text": "Line \\(3\\)",
        "correct": true,
        "feedback": "Correct. Line \\(3\\) multiplies by \\(6\\) although the rule in Line \\(2\\) adds \\(6\\), so \\(y = 20 + 6 = 26\\) when \\(x = 20\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for spotting the first wrong line in a table rule.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-RULE:r8-A",
        "description": "Chose Line \\(1\\)",
        "rootCause": "Sequence Rule Misread — Questioned the gap of \\(6\\) between the two lists; \\(8 − 2 = 6\\), \\(11 − 5 = 6\\) and \\(15 − 9 = 6\\), so Line \\(1\\) is true.",
        "remediation": "Check the gaps between terms: equal gaps mean add or subtract the same number; growing or shrinking gaps may mean multiply or divide."
      },
      {
        "misconceptionId": "G6-RULE:r8-B",
        "description": "Chose Line \\(2\\)",
        "rootCause": "Sequence Rule Misread — Rejected the rule \\(y = x + 6\\) as the pattern; it fits every row, since \\(2 + 6 = 8\\), \\(5 + 6 = 11\\) and \\(9 + 6 = 15\\), so Line \\(2\\) is true.",
        "remediation": "Check the gaps between terms: equal gaps mean add or subtract the same number; growing or shrinking gaps may mean multiply or divide."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:r8-C",
        "description": "Chose Line \\(4\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Blamed the closing line for the answer \\(120\\), which only repeats Line \\(3\\); the fault is in the sum one line earlier.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "r9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "The nth term",
    "question": "Which nth term matches input → × \\(5\\) → − \\(2\\) with inputs \\(1\\), \\(2\\), \\(3\\), …?",
    "options": [
      {
        "text": "\\(5n − 2\\)",
        "correct": true,
        "feedback": "Correct. Inputs \\(1\\), \\(2\\), \\(3\\) give \\(5 × 1 − 2 = 3\\), \\(5 × 2 − 2 = 8\\), \\(5 × 3 − 2 = 13\\), which are the terms of \\(5n − 2\\)."
      },
      {
        "text": "\\(5n − 10\\)",
        "correct": false,
        "feedback": "Chose \\(5n − 10\\). Subtracted \\(2\\) first and then multiplied by \\(5\\), \\(5 × (n − 2) = 5n − 10\\); the machine multiplies first, so input \\(1\\) gives \\(5 × 1 − 2 = 3\\), not \\(5 × 1 − 10 = −5\\).",
        "misconceptionId": "G6-MACHINE:r9-B"
      },
      {
        "text": "\\(7n\\)",
        "correct": false,
        "feedback": "Chose \\(7n\\). Joined the two numbers into one multiplier, \\(5 + 2 = 7\\); input \\(1\\) would give \\(7 × 1 = 7\\), but the machine gives \\(5 × 1 − 2 = 3\\).",
        "misconceptionId": "G6-MACHINE:r9-C"
      },
      {
        "text": "\\(5n + 2\\)",
        "correct": false,
        "feedback": "Chose \\(5n + 2\\). Added the \\(2\\) instead of subtracting it; input \\(1\\) would give \\(5 × 1 + 2 = 7\\), but the machine gives \\(5 × 1 − 2 = 3\\).",
        "misconceptionId": "G6-OPSWAP:r9-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for matching a machine to its nth term.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-MACHINE:r9-B",
        "description": "Chose \\(5n − 10\\)",
        "rootCause": "Function Machine Undone in the Wrong Order (Inverse Operation) — Subtracted \\(2\\) first and then multiplied by \\(5\\), \\(5 × (n − 2) = 5n − 10\\); the machine multiplies first, so input \\(1\\) gives \\(5 × 1 − 2 = 3\\), not \\(5 × 1 − 10 = −5\\).",
        "remediation": "Undo a machine from its output: reverse the order of the steps and use each inverse (subtract instead of add, divide instead of multiply)."
      },
      {
        "misconceptionId": "G6-MACHINE:r9-C",
        "description": "Chose \\(7n\\)",
        "rootCause": "Function Machine Undone in the Wrong Order (Inverse Operation) — Joined the two numbers into one multiplier, \\(5 + 2 = 7\\); input \\(1\\) would give \\(7 × 1 = 7\\), but the machine gives \\(5 × 1 − 2 = 3\\).",
        "remediation": "Undo a machine from its output: reverse the order of the steps and use each inverse (subtract instead of add, divide instead of multiply)."
      },
      {
        "misconceptionId": "G6-OPSWAP:r9-D",
        "description": "Chose \\(5n + 2\\)",
        "rootCause": "Wrong Operation Substituted — Added the \\(2\\) instead of subtracting it; input \\(1\\) would give \\(5 × 1 + 2 = 7\\), but the machine gives \\(5 × 1 − 2 = 3\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "r10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Coordinates, straight-line graphs and rates",
    "question": "Where do \\(y = 4\\) and \\(x = −5\\) meet? Name another point on \\(y = 4\\).",
    "options": [
      {
        "text": "(\\(4\\), \\(−5\\)) and (\\(2\\), \\(4\\))",
        "correct": false,
        "feedback": "Chose (\\(4\\), \\(−5\\)) and (\\(2\\), \\(4\\)). Swapped the meeting pair, putting \\(y\\) first; \\(x = −5\\) goes first, so the lines meet at (\\(−5\\), \\(4\\)).",
        "misconceptionId": "G6-SWAP:r10-A"
      },
      {
        "text": "(\\(−5\\), \\(−4\\)) and (\\(2\\), \\(4\\))",
        "correct": false,
        "feedback": "Chose (\\(−5\\), \\(−4\\)) and (\\(2\\), \\(4\\)). Gave the \\(4\\) a minus sign as well because the other number has one; \\(y = 4\\), so the lines meet at (\\(−5\\), \\(4\\)).",
        "misconceptionId": "G6-SIGN:r10-B"
      },
      {
        "text": "(\\(−5\\), \\(4\\)) and (\\(2\\), \\(4\\))",
        "correct": true,
        "feedback": "Correct. The lines meet where \\(x = −5\\) and \\(y = 4\\), which is (\\(−5\\), \\(4\\)); any pair with \\(y = 4\\), such as (\\(2\\), \\(4\\)), is also on \\(y = 4\\)."
      },
      {
        "text": "(\\(0\\), \\(4\\)) and (\\(2\\), \\(4\\))",
        "correct": false,
        "feedback": "Chose (\\(0\\), \\(4\\)) and (\\(2\\), \\(4\\)). Gave the point where \\(y = 4\\) crosses the \\(y\\)-axis, (\\(0\\), \\(4\\)), and ignored \\(x = −5\\); the lines meet where \\(x\\) is \\(−5\\), at (\\(−5\\), \\(4\\)).",
        "misconceptionId": "G6-INCOMPLETE:r10-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for where two lines parallel to the axes meet, with a point on one.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-SWAP:r10-A",
        "description": "Chose (\\(4\\), \\(−5\\)) and (\\(2\\), \\(4\\))",
        "rootCause": "Values Swapped (Order Confused) — Swapped the meeting pair, putting \\(y\\) first; \\(x = −5\\) goes first, so the lines meet at (\\(−5\\), \\(4\\)).",
        "remediation": "Label each value before using it, and check it goes in the right place in the formula or answer."
      },
      {
        "misconceptionId": "G6-SIGN:r10-B",
        "description": "Chose (\\(−5\\), \\(−4\\)) and (\\(2\\), \\(4\\))",
        "rootCause": "Sign Error (Negative Numbers) — Gave the \\(4\\) a minus sign as well because the other number has one; \\(y = 4\\), so the lines meet at (\\(−5\\), \\(4\\)).",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:r10-D",
        "description": "Chose (\\(0\\), \\(4\\)) and (\\(2\\), \\(4\\))",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Gave the point where \\(y = 4\\) crosses the \\(y\\)-axis, (\\(0\\), \\(4\\)), and ignored \\(x = −5\\); the lines meet where \\(x\\) is \\(−5\\), at (\\(−5\\), \\(4\\)).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "r11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Functions",
    "question": "input → + ☐ → × \\(4\\) maps \\(2\\), \\(3\\), \\(5\\) to \\(28\\), \\(32\\), \\(40\\). What does \\(15\\) give?",
    "options": [
      {
        "text": "\\(88\\)",
        "correct": false,
        "feedback": "Chose \\(88\\). Used \\(7\\) as the missing step, because \\(28 ÷ 4 = 7\\) is the value after the step, and so worked out \\((15 + 7) × 4 = 88\\); the step is \\(7 − 2 = 5\\).",
        "misconceptionId": "G6-STEPCOUNT:r11-A"
      },
      {
        "text": "\\(80\\)",
        "correct": true,
        "feedback": "Correct. Undo × \\(4\\) on the outputs to get \\(7\\), \\(8\\), \\(10\\), so the step is + \\(5\\); then \\(15 + 5 = 20\\) and \\(20 × 4 = 80\\)."
      },
      {
        "text": "\\(65\\)",
        "correct": false,
        "feedback": "Chose \\(65\\). Multiplied first and added second, \\(15 × 4 = 60\\) and \\(60 + 5 = 65\\), which swaps the order of the steps; the missing step comes first, \\(15 + 5 = 20\\).",
        "misconceptionId": "G6-SWAP:r11-C"
      },
      {
        "text": "\\(60\\)",
        "correct": false,
        "feedback": "Chose \\(60\\). Took the gap between outputs, \\(32 − 28 = 4\\), as the whole rule and multiplied, \\(15 × 4 = 60\\); the gap comes from the × \\(4\\) only, and the missing + \\(5\\) still comes first.",
        "misconceptionId": "G6-NTHRULE:r11-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding a missing step and using it on a new input.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-STEPCOUNT:r11-A",
        "description": "Chose \\(88\\)",
        "rootCause": "Counting Pattern Step Misapplied — Used \\(7\\) as the missing step, because \\(28 ÷ 4 = 7\\) is the value after the step, and so worked out \\((15 + 7) × 4 = 88\\); the step is \\(7 − 2 = 5\\).",
        "remediation": "Find the size of one step, check the direction (up or down), and count the steps one at a time."
      },
      {
        "misconceptionId": "G6-SWAP:r11-C",
        "description": "Chose \\(65\\)",
        "rootCause": "Values Swapped (Order Confused) — Multiplied first and added second, \\(15 × 4 = 60\\) and \\(60 + 5 = 65\\), which swaps the order of the steps; the missing step comes first, \\(15 + 5 = 20\\).",
        "remediation": "Label each value before using it, and check it goes in the right place in the formula or answer."
      },
      {
        "misconceptionId": "G6-NTHRULE:r11-D",
        "description": "Chose \\(60\\)",
        "rootCause": "Nth Rule Built Wrongly (Starting Value Missed) — Took the gap between outputs, \\(32 − 28 = 4\\), as the whole rule and multiplied, \\(15 × 4 = 60\\); the gap comes from the × \\(4\\) only, and the missing + \\(5\\) still comes first.",
        "remediation": "The nth term of a linear sequence is (difference)n + c: find c from the first term, c = first term − difference. Check the rule on two terms."
      }
    ]
  },
  {
    "itemId": "r12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "Is every term of \\(3n\\) an output of \\(y = 6x\\) for whole \\(x\\)?",
    "options": [
      {
        "text": "Yes, because \\(n = 2\\) gives \\(6\\), the output at \\(x = 1\\).",
        "correct": false,
        "feedback": "Chose Yes, because \\(n = 2\\) gives \\(6\\), the output at \\(x = 1\\). Tested only \\(n = 2\\), where \\(3 × 2 = 6\\) and \\(6 × 1 = 6\\); \\(n = 3\\) gives \\(3 × 3 = 9\\), and \\(9\\) is not a multiple of \\(6\\).",
        "misconceptionId": "G6-ALWAYSTRUE:r12-A"
      },
      {
        "text": "Yes, because \\(6\\) is a multiple of \\(3\\).",
        "correct": false,
        "feedback": "Chose Yes, because \\(6\\) is a multiple of \\(3\\). Read the divisibility the wrong way round, so outputs of \\(6x\\) are all terms of \\(3n\\) but not the reverse; \\(9\\) is a term of \\(3n\\) and is not a multiple of \\(6\\).",
        "misconceptionId": "G6-SWAP:r12-B"
      },
      {
        "text": "No, because \\(3n\\) is less than \\(6n\\) for every \\(n\\).",
        "correct": false,
        "feedback": "Chose No, because \\(3n\\) is less than \\(6n\\) for every \\(n\\). Compared \\(3n\\) with \\(6n\\) at the same position instead of looking for a match; the verdict is right, but the reason is irrelevant, since \\(9\\) is a term that no whole \\(x\\) gives.",
        "misconceptionId": "G6-COMPARE:r12-C"
      },
      {
        "text": "No, because \\(n = 3\\) gives \\(9\\), which is not an output of \\(y = 6x\\).",
        "correct": true,
        "feedback": "Correct. \\(n = 3\\) gives \\(3 × 3 = 9\\), and \\(6x = 9\\) needs \\(x = 9 ÷ 6\\), which is not whole, so \\(9\\) is a term of \\(3n\\) that \\(y = 6x\\) never gives."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for judging a claim about every term.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-ALWAYSTRUE:r12-A",
        "description": "Chose Yes, because \\(n = 2\\) gives \\(6\\), the output at \\(x = 1\\).",
        "rootCause": "Statement Judged True or False From Too Few Cases (Not Checked) — Tested only \\(n = 2\\), where \\(3 × 2 = 6\\) and \\(6 × 1 = 6\\); \\(n = 3\\) gives \\(3 × 3 = 9\\), and \\(9\\) is not a multiple of \\(6\\).",
        "remediation": "Test several values, including 0, 1 and a negative. One match does not make a statement always true; one failure makes it not always true."
      },
      {
        "misconceptionId": "G6-SWAP:r12-B",
        "description": "Chose Yes, because \\(6\\) is a multiple of \\(3\\).",
        "rootCause": "Values Swapped (Order Confused) — Read the divisibility the wrong way round, so outputs of \\(6x\\) are all terms of \\(3n\\) but not the reverse; \\(9\\) is a term of \\(3n\\) and is not a multiple of \\(6\\).",
        "remediation": "Label each value before using it, and check it goes in the right place in the formula or answer."
      },
      {
        "misconceptionId": "G6-COMPARE:r12-C",
        "description": "Chose No, because \\(3n\\) is less than \\(6n\\) for every \\(n\\).",
        "rootCause": "Values Not Actually Compared — Compared \\(3n\\) with \\(6n\\) at the same position instead of looking for a match; the verdict is right, but the reason is irrelevant, since \\(9\\) is a term that no whole \\(x\\) gives.",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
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
  subtitle: "Grade 6 · Level 3 · Synthesis",
  description: "Sequences and term-to-term rules, the nth term, functions and function machines, words and rules in two variables, coordinates, straight-line graphs and rates, and synthesis — warm-up, diagnostic, and spaced recheck for synthesis.",
  clusterNames: CLUSTER_NAMES,
  gateReviewHTML: "<p><strong>Warm-up done.</strong> This level joins ideas together: working back to a missing number, deciding which method is better, finding the first wrong step in a worked solution, and checking an answer another way. Many questions join two ideas, so write your working before you choose. It is untimed. You do not need a calculator, and you may not use one.</p><p>You will meet all six topics, mixed together. Take your time.</p>",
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
