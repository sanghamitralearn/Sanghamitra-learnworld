// Logic, Deduction and Patterns — Grade 8, Level 1 (Core Fluency).
// Warm-up, diagnostic and spaced recheck items, converted from
// ch22-logic-deduction-patterns-level-1.json (v4 text bank) by seed/tools/convertG8Json.js.
// Run with: node seed/mathSeedG8Ch22LogicDeductionPatternsL1.js
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const MathChapter = require('../model/MathChapter');
const MathQuestion = require('../model/MathQuestion');

const GRADE = "grade-8";
const GRADE_LABEL = "Grade 8";
const CHAPTER_SLUG = "ch-22-logic-deduction-patterns";
const CHAPTER_NAME = "Logic, Deduction and Patterns";
const LEVEL = 1;

const CLUSTER_NAMES = {
  "C1": "Statement puzzles",
  "C2": "Conditionals and counterexamples",
  "C3": "Ordering, grids and tables",
  "C4": "Patterns and sequences",
  "C5": "Extremal and invariant reasoning",
  "C6": "Synthesis of deduction and patterns"
};

const warmupItems = [
  {
    "itemId": "w1",
    "order": 1,
    "cluster": "C1",
    "clusterName": "Statement puzzles",
    "question": "Ana is a truth-teller. Ana says: Ben is a liar. Which of these is true?",
    "options": [
      {
        "text": "Ben is a truth-teller",
        "correct": false,
        "feedback": "Chose Ben is a truth-teller. Read \"Ben is a liar\" as if it said Ben is a truth-teller. Ana tells the truth, so what she says about Ben is true, and Ben is a liar.",
        "misconceptionId": "G8-CLUEREV:w1-A"
      },
      {
        "text": "We cannot tell whether Ben is a liar",
        "correct": false,
        "feedback": "Chose We cannot tell whether Ben is a liar. Thought one sentence is not enough. But Ana is known to be a truth-teller, so her sentence is true, and it says Ben is a liar.",
        "misconceptionId": "G8-OTHER:w1-B"
      },
      {
        "text": "Ben is a liar",
        "correct": true,
        "feedback": "Correct. Ana tells the truth, so what she says about Ben is true. She says Ben is a liar, so Ben is a liar."
      },
      {
        "text": "Ana is a liar",
        "correct": false,
        "feedback": "Chose Ana is a liar. Mixed up the speaker with the person named. The stem says Ana is a truth-teller, and Ben is the one called a liar.",
        "misconceptionId": "G8-OTHER:w1-D"
      }
    ],
    "retryHint": "Say in your own words what a truth-teller does with every sentence, then read what Ana says about Ben.",
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers knights and knaves.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-CLUEREV:w1-A",
        "description": "Chose Ben is a truth-teller",
        "rootCause": "Clue Reversed or Left Out (Deduction) — Read \"Ben is a liar\" as if it said Ben is a truth-teller.",
        "remediation": "Ana tells the truth, so what she says about Ben is true, and Ben is a liar."
      },
      {
        "misconceptionId": "G8-OTHER:w1-B",
        "description": "Chose We cannot tell whether Ben is a liar",
        "rootCause": "Not Yet Grouped (Grade 8) — Thought one sentence is not enough.",
        "remediation": "But Ana is known to be a truth-teller, so her sentence is true, and it says Ben is a liar."
      },
      {
        "misconceptionId": "G8-OTHER:w1-D",
        "description": "Chose Ana is a liar",
        "rootCause": "Not Yet Grouped (Grade 8) — Mixed up the speaker with the person named.",
        "remediation": "The stem says Ana is a truth-teller, and Ben is the one called a liar."
      }
    ]
  },
  {
    "itemId": "w2",
    "order": 2,
    "cluster": "C2",
    "clusterName": "Conditionals and counterexamples",
    "question": "In the statement given, which words are the if part? Given: If it rains, then the match is stopped.",
    "options": [
      {
        "text": "the match is stopped",
        "correct": false,
        "feedback": "Chose the match is stopped. Took the words after the word then, which are the then part; the if part is the words that follow the word if.",
        "misconceptionId": "G8-OTHER:w2-A"
      },
      {
        "text": "it rains",
        "correct": true,
        "feedback": "Correct. The if part is the group of words that follow the word if and come before then, which here is \"it rains\"."
      },
      {
        "text": "if it rains, then",
        "correct": false,
        "feedback": "Chose if it rains, then. Included the words if and then themselves; the if part is only the statement that follows the word if, \"it rains\".",
        "misconceptionId": "G8-INCOMPLETE:w2-C"
      },
      {
        "text": "the match",
        "correct": false,
        "feedback": "Chose the match. Took the first two words after then; the words after then are the then part, and the if part is \"it rains\".",
        "misconceptionId": "G8-OTHER:w2-D"
      }
    ],
    "retryHint": "Find the word if in the sentence and read the words that follow it, up to the word then.",
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers reading the parts of an if-then statement.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-OTHER:w2-A",
        "description": "Chose the match is stopped",
        "rootCause": "Not Yet Grouped (Grade 8) — Took the words after the word then, which are the then part; the if part is the words that follow the word if.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G8-INCOMPLETE:w2-C",
        "description": "Chose if it rains, then",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Included the words if and then themselves; the if part is only the statement that follows the word if, \"it rains\".",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G8-OTHER:w2-D",
        "description": "Chose the match",
        "rootCause": "Not Yet Grouped (Grade 8) — Took the first two words after then; the words after then are the then part, and the if part is \"it rains\".",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "w3",
    "order": 3,
    "cluster": "C3",
    "clusterName": "Ordering, grids and tables",
    "question": "Four runners finish a race with no ties. Who finished second? Given: D finished before A. Given: A finished before C. Given: C finished before B.",
    "options": [
      {
        "text": "A",
        "correct": true,
        "feedback": "Correct. D finished first, then A, then C, then B, so A finished second."
      },
      {
        "text": "B",
        "correct": false,
        "feedback": "Chose B. Took B as second because B is named last in the facts. C finished before B, so B finished fourth, and A finished second.",
        "misconceptionId": "G8-OTHER:w3-B"
      },
      {
        "text": "C",
        "correct": false,
        "feedback": "Chose C. Skipped over A while counting down from D, so C was taken as second. A finished between D and C, so A finished second.",
        "misconceptionId": "G8-COUNT:w3-C"
      },
      {
        "text": "D",
        "correct": false,
        "feedback": "Chose D. Took D, the runner named first, as second place. D finished before A, so D finished first, and A finished second.",
        "misconceptionId": "G8-OTHER:w3-D"
      }
    ],
    "retryHint": "Write the four runners in a row from first place, adding one runner at a time using one fact each.",
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers putting people in order.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-OTHER:w3-B",
        "description": "Chose B",
        "rootCause": "Not Yet Grouped (Grade 8) — Took B as second because B is named last in the facts.",
        "remediation": "C finished before B, so B finished fourth, and A finished second."
      },
      {
        "misconceptionId": "G8-COUNT:w3-C",
        "description": "Chose C",
        "rootCause": "Counting Off-By-One — Skipped over A while counting down from D, so C was taken as second.",
        "remediation": "A finished between D and C, so A finished second."
      },
      {
        "misconceptionId": "G8-OTHER:w3-D",
        "description": "Chose D",
        "rootCause": "Not Yet Grouped (Grade 8) — Took D, the runner named first, as second place.",
        "remediation": "D finished before A, so D finished first, and A finished second."
      }
    ]
  },
  {
    "itemId": "w4",
    "order": 4,
    "cluster": "C4",
    "clusterName": "Patterns and sequences",
    "question": "The terms of a pattern go up by the same step each time. What is the next term? Terms: \\(11\\), \\(15\\), \\(19\\), \\(23\\)",
    "options": [
      {
        "text": "\\(4\\)",
        "correct": false,
        "feedback": "Chose \\(4\\). Found the step, \\(15 − 11\\), which is \\(4\\), and gave the step as the answer. The next term is the last term plus the step, \\(23 + 4\\), which is \\(27\\).",
        "misconceptionId": "G8-STEPCOUNT:w4-A"
      },
      {
        "text": "\\(31\\)",
        "correct": false,
        "feedback": "Chose \\(31\\). Added the step twice to the last term, \\(23 + 4 + 4\\), which is \\(31\\), which skips a term. The next term is one step on from \\(23\\), so \\(23 + 4\\), which is \\(27\\).",
        "misconceptionId": "G8-STEPCOUNT:w4-B"
      },
      {
        "text": "\\(23\\)",
        "correct": false,
        "feedback": "Chose \\(23\\). Gave the last term listed, \\(23\\), as the next term. The next term is one step on from \\(23\\), so \\(23 + 4\\), which is \\(27\\).",
        "misconceptionId": "G8-STEPCOUNT:w4-C"
      },
      {
        "text": "\\(27\\)",
        "correct": true,
        "feedback": "Correct. Each term is \\(4\\) more than the one before: \\(15 − 11\\), which is \\(4\\), so the next term is \\(23 + 4\\), which is \\(27\\)."
      }
    ],
    "retryHint": "Find the step between neighbouring terms, then add that step to the last term in the list.",
    "backward": "Stage 9 Chapter 9 covers the nth term of a linear sequence and using it to find a term.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-STEPCOUNT:w4-A",
        "description": "Chose \\(4\\)",
        "rootCause": "Counting Pattern Step Misapplied — Found the step, \\(15 − 11\\), which is \\(4\\), and gave the step as the answer.",
        "remediation": "The next term is the last term plus the step, \\(23 + 4\\), which is \\(27\\)."
      },
      {
        "misconceptionId": "G8-STEPCOUNT:w4-B",
        "description": "Chose \\(31\\)",
        "rootCause": "Counting Pattern Step Misapplied — Added the step twice to the last term, \\(23 + 4 + 4\\), which is \\(31\\), which skips a term.",
        "remediation": "The next term is one step on from \\(23\\), so \\(23 + 4\\), which is \\(27\\)."
      },
      {
        "misconceptionId": "G8-STEPCOUNT:w4-C",
        "description": "Chose \\(23\\)",
        "rootCause": "Counting Pattern Step Misapplied — Gave the last term listed, \\(23\\), as the next term.",
        "remediation": "The next term is one step on from \\(23\\), so \\(23 + 4\\), which is \\(27\\)."
      }
    ]
  },
  {
    "itemId": "w5",
    "order": 5,
    "cluster": "C5",
    "clusterName": "Extremal and invariant reasoning",
    "question": "What is the value of \\(2 × 17\\)?",
    "options": [
      {
        "text": "\\(19\\)",
        "correct": false,
        "feedback": "Chose \\(19\\). Added \\(2\\) and \\(17\\) to get \\(19\\) instead of multiplying them. Multiplying means \\(17\\) taken twice, so \\(2 × 17 = 34\\).",
        "misconceptionId": "G8-OPSWAP:w5-A"
      },
      {
        "text": "\\(34\\)",
        "correct": true,
        "feedback": "Correct. \\(2 × 10 = 20\\) and \\(2 × 7 = 14\\), and \\(20 + 14\\) is \\(34\\), so \\(2 × 17 = 34\\)."
      },
      {
        "text": "\\(68\\)",
        "correct": false,
        "feedback": "Chose \\(68\\). Multiplied \\(17\\) by \\(4\\) to get \\(68\\), which doubles the number twice. Doubling once gives \\(2 × 17 = 34\\).",
        "misconceptionId": "G8-DOUBLE:w5-C"
      },
      {
        "text": "\\(27\\)",
        "correct": false,
        "feedback": "Chose \\(27\\). Doubled only the \\(10\\) in \\(17\\) to get \\(20\\) and then added the \\(7\\) to get \\(27\\), which leaves the \\(7\\) undoubled. Both parts are doubled, so \\(2 × 17 = 34\\).",
        "misconceptionId": "G8-PRODRULE:w5-D"
      }
    ],
    "retryHint": "Split \\(17\\) into \\(10\\) and \\(7\\), find \\(2\\) times each part, and put the two answers together.",
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers working backwards.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-OPSWAP:w5-A",
        "description": "Chose \\(19\\)",
        "rootCause": "Wrong Operation Substituted — Added \\(2\\) and \\(17\\) to get \\(19\\) instead of multiplying them.",
        "remediation": "Multiplying means \\(17\\) taken twice, so \\(2 × 17 = 34\\)."
      },
      {
        "misconceptionId": "G8-DOUBLE:w5-C",
        "description": "Chose \\(68\\)",
        "rootCause": "Number Counted Twice or Left Out — Multiplied \\(17\\) by \\(4\\) to get \\(68\\), which doubles the number twice.",
        "remediation": "Doubling once gives \\(2 × 17 = 34\\)."
      },
      {
        "misconceptionId": "G8-PRODRULE:w5-D",
        "description": "Chose \\(27\\)",
        "rootCause": "Choices Added Instead of Multiplied (Rule of Product) — Doubled only the \\(10\\) in \\(17\\) to get \\(20\\) and then added the \\(7\\) to get \\(27\\), which leaves the \\(7\\) undoubled.",
        "remediation": "Both parts are doubled, so \\(2 × 17 = 34\\)."
      }
    ]
  },
  {
    "itemId": "w6",
    "order": 6,
    "cluster": "C4",
    "clusterName": "Patterns and sequences",
    "question": "What is the 3rd term of a pattern that starts at \\(35\\) and adds \\(36\\) each time?",
    "options": [
      {
        "text": "\\(71\\)",
        "correct": false,
        "feedback": "Chose \\(71\\). Added \\(36\\) only once, \\(35 + 36 = 71\\), which is the 2nd term. The 3rd term has two additions: \\(35 + 72 = 107\\).",
        "misconceptionId": "G8-INCOMPLETE:w6-A"
      },
      {
        "text": "\\(143\\)",
        "correct": false,
        "feedback": "Chose \\(143\\). Added \\(36\\) three times, \\(35 + 3 × 36 = 143\\), which is the 4th term. The 3rd term has only two additions: \\(35 + 72 = 107\\).",
        "misconceptionId": "G8-WRONGOP:w6-B"
      },
      {
        "text": "\\(107\\)",
        "correct": true,
        "feedback": "Correct. The 3rd term has \\(2\\) additions of \\(36\\) after the first term: \\(35 + 2 × 36 = 107\\)."
      },
      {
        "text": "\\(108\\)",
        "correct": false,
        "feedback": "Chose \\(108\\). Multiplied the term number by the amount added, \\(3 × 36 = 108\\), and ignored the first term. The 3rd term is \\(35 + 2 × 36 = 107\\).",
        "misconceptionId": "G8-CONDITION:w6-D"
      }
    ],
    "retryHint": "Count how many times \\(36\\) has been added by the 3rd term, then add that many 36s to the first term.",
    "backward": "Stage 9 Chapter 9 covers term-to-term rules and the nth term of a linear pattern.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-INCOMPLETE:w6-A",
        "description": "Chose \\(71\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Added \\(36\\) only once, \\(35 + 36 = 71\\), which is the 2nd term.",
        "remediation": "The 3rd term has two additions: \\(35 + 72 = 107\\)."
      },
      {
        "misconceptionId": "G8-WRONGOP:w6-B",
        "description": "Chose \\(143\\)",
        "rootCause": "Wrong Operation Substituted — Added \\(36\\) three times, \\(35 + 3 × 36 = 143\\), which is the 4th term.",
        "remediation": "The 3rd term has only two additions: \\(35 + 72 = 107\\)."
      },
      {
        "misconceptionId": "G8-CONDITION:w6-D",
        "description": "Chose \\(108\\)",
        "rootCause": "Constraint Overlooked (Restricted Choices) — Multiplied the term number by the amount added, \\(3 × 36 = 108\\), and ignored the first term.",
        "remediation": "The 3rd term is \\(35 + 2 × 36 = 107\\)."
      }
    ]
  },
  {
    "itemId": "w7",
    "order": 7,
    "cluster": "C3",
    "clusterName": "Ordering, grids and tables",
    "question": "Four pupils hold different cards: red, blue, green and yellow. A holds blue. B holds neither red nor green. Which card does B hold?",
    "options": [
      {
        "text": "red",
        "correct": false,
        "feedback": "Chose red. Gave B the red card although B holds neither red nor green. Taking away red, green and blue (A has it) leaves yellow for B.",
        "misconceptionId": "G8-OVERLAP:w7-A"
      },
      {
        "text": "blue",
        "correct": false,
        "feedback": "Chose blue. Gave B the blue card, which A already holds. Each card goes to one pupil, so blue is taken, and red and green are ruled out for B, which leaves yellow.",
        "misconceptionId": "G8-OTHER:w7-B"
      },
      {
        "text": "green",
        "correct": false,
        "feedback": "Chose green. Gave B the green card although B holds neither red nor green. Taking away red, green and blue (A has it) leaves yellow for B.",
        "misconceptionId": "G8-OVERLAP:w7-C"
      },
      {
        "text": "yellow",
        "correct": true,
        "feedback": "Correct. Blue is A's card and B holds neither red nor green, so the only card left for B is yellow."
      }
    ],
    "retryHint": "Cross out each card that A holds or that B is said not to hold, then see which card is left.",
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers elimination in a who-is-who puzzle.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-OVERLAP:w7-A",
        "description": "Chose red",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Gave B the red card although B holds neither red nor green.",
        "remediation": "Taking away red, green and blue (A has it) leaves yellow for B."
      },
      {
        "misconceptionId": "G8-OTHER:w7-B",
        "description": "Chose blue",
        "rootCause": "Not Yet Grouped (Grade 8) — Gave B the blue card, which A already holds.",
        "remediation": "Each card goes to one pupil, so blue is taken, and red and green are ruled out for B, which leaves yellow."
      },
      {
        "misconceptionId": "G8-OVERLAP:w7-C",
        "description": "Chose green",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Gave B the green card although B holds neither red nor green.",
        "remediation": "Taking away red, green and blue (A has it) leaves yellow for B."
      }
    ]
  },
  {
    "itemId": "w8",
    "order": 8,
    "cluster": "C5",
    "clusterName": "Extremal and invariant reasoning",
    "question": "The six whole numbers \\(6\\), \\(7\\), \\(8\\), \\(9\\), \\(10\\) and \\(11\\) are added. What is their total?",
    "options": [
      {
        "text": "\\(51\\)",
        "correct": true,
        "feedback": "Correct. Adding in order, the running totals are \\(13\\), \\(21\\), \\(30\\), \\(40\\) and \\(51\\), so the total is \\(51\\)."
      },
      {
        "text": "\\(40\\)",
        "correct": false,
        "feedback": "Chose \\(40\\). Added \\(6 + 7 + 8 + 9 + 10\\), which is \\(40\\), and stopped before the number \\(11\\). All six numbers count, so \\(40 + 11\\), which is \\(51\\).",
        "misconceptionId": "G8-SOLVEEND:w8-B"
      },
      {
        "text": "\\(17\\)",
        "correct": false,
        "feedback": "Chose \\(17\\). Added only the first and last numbers, \\(6 + 11\\), which is \\(17\\), and left out the four numbers between them. All six numbers are added, \\(6 + 7 + 8 + 9 + 10 + 11\\), which is \\(51\\).",
        "misconceptionId": "G8-INCOMPLETE:w8-C"
      },
      {
        "text": "\\(102\\)",
        "correct": false,
        "feedback": "Chose \\(102\\). Added the first and last numbers, \\(6 + 11\\), which is \\(17\\), and counted that pair total \\(6\\) times, \\(6 × 17 = 102\\), so every number was counted twice. The numbers add to \\(51\\).",
        "misconceptionId": "G8-ORDERMATTERS:w8-D"
      }
    ],
    "retryHint": "Add the numbers one at a time from the smallest, writing the running total after each one.",
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers summing a run of numbers by pairing.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-SOLVEEND:w8-B",
        "description": "Chose \\(40\\)",
        "rootCause": "Equation Solving Stopped Early (Last Step Skipped) — Added \\(6 + 7 + 8 + 9 + 10\\), which is \\(40\\), and stopped before the number \\(11\\).",
        "remediation": "All six numbers count, so \\(40 + 11\\), which is \\(51\\)."
      },
      {
        "misconceptionId": "G8-INCOMPLETE:w8-C",
        "description": "Chose \\(17\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Added only the first and last numbers, \\(6 + 11\\), which is \\(17\\), and left out the four numbers between them.",
        "remediation": "All six numbers are added, \\(6 + 7 + 8 + 9 + 10 + 11\\), which is \\(51\\)."
      },
      {
        "misconceptionId": "G8-ORDERMATTERS:w8-D",
        "description": "Chose \\(102\\)",
        "rootCause": "Pairs Counted in Both Orders (or Order Lost When It Matters) — Added the first and last numbers, \\(6 + 11\\), which is \\(17\\), and counted that pair total \\(6\\) times, \\(6 × 17 = 102\\), so every number was counted twice.",
        "remediation": "The numbers add to \\(51\\)."
      }
    ]
  }
];

const diagnosticItems = [
  {
    "itemId": "d1",
    "order": 1,
    "cluster": "C1",
    "clusterName": "Statement puzzles",
    "question": "A and B are each a truth-teller or a liar. Who is a truth-teller? Given: A says: B and I are both liars. Given: B says: A is a liar.",
    "options": [
      {
        "text": "Only A",
        "correct": false,
        "feedback": "Chose Only A. Dropped the words \"and I\" from A's statement and read it as \"B is a liar\". But A's statement also calls A a liar, and a truth-teller cannot say that, so A lies and B tells the truth.",
        "misconceptionId": "G8-COUNTEREX:d1-A"
      },
      {
        "text": "Only B",
        "correct": true,
        "feedback": "Correct. If A told the truth, A's statement would call A a liar, which is impossible. So A is a liar and A's statement is false. B says A is a liar, which is true, so B is a truth-teller."
      },
      {
        "text": "Both A and B",
        "correct": false,
        "feedback": "Chose Both A and B. Took the opposite of \"B and I are both liars\" to be \"B and I are both truth-tellers\". The opposite only says they are not both liars. A lies, and B's statement that A is a liar is true, so only B is a truth-teller.",
        "misconceptionId": "G8-OVERLAP:d1-C"
      },
      {
        "text": "Neither A nor B",
        "correct": false,
        "feedback": "Chose Neither A nor B. Read A's statement as true, so that both are liars. A liar's statement is false, so A is a liar and not both are liars, and B, who says A is a liar, tells the truth.",
        "misconceptionId": "G8-OVERLAP:d1-D"
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers knights and knaves.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-COUNTEREX:d1-A",
        "description": "Chose Only A",
        "rootCause": "Claim Accepted Without Checking It — Dropped the words \"and I\" from A's statement and read it as \"B is a liar\".",
        "remediation": "But A's statement also calls A a liar, and a truth-teller cannot say that, so A lies and B tells the truth."
      },
      {
        "misconceptionId": "G8-OVERLAP:d1-C",
        "description": "Chose Both A and B",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Took the opposite of \"B and I are both liars\" to be \"B and I are both truth-tellers\".",
        "remediation": "The opposite only says they are not both liars. A lies, and B's statement that A is a liar is true, so only B is a truth-teller."
      },
      {
        "misconceptionId": "G8-OVERLAP:d1-D",
        "description": "Chose Neither A nor B",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Read A's statement as true, so that both are liars.",
        "remediation": "A liar's statement is false, so A is a liar and not both are liars, and B, who says A is a liar, tells the truth."
      }
    ]
  },
  {
    "itemId": "d2",
    "order": 2,
    "cluster": "C2",
    "clusterName": "Conditionals and counterexamples",
    "question": "Which statement is the converse of the statement given? Given: If a shape is a square, then it has four sides.",
    "options": [
      {
        "text": "If a shape does not have four sides, then it is not a square",
        "correct": false,
        "feedback": "Chose If a shape does not have four sides, then it is not a square. Swapped the two parts and also made each part negative, which builds the contrapositive; the converse only swaps the parts and adds no negatives.",
        "misconceptionId": "G8-SIGN:d2-A"
      },
      {
        "text": "If a shape has four sides, then it is not a square",
        "correct": false,
        "feedback": "Chose If a shape has four sides, then it is not a square. Swapped the two parts and then made the new then part negative; the converse swaps the parts and keeps both of them as they were.",
        "misconceptionId": "G8-OVERLAP:d2-B"
      },
      {
        "text": "If a shape is a square, then it does not have four sides",
        "correct": false,
        "feedback": "Chose If a shape is a square, then it does not have four sides. Kept both parts in their places and made only the then part negative; the converse swaps the two parts and adds no negatives.",
        "misconceptionId": "G8-OVERLAP:d2-C"
      },
      {
        "text": "If a shape has four sides, then it is a square",
        "correct": true,
        "feedback": "Correct. Swapping the two parts of \"if a shape is a square, then it has four sides\" gives its converse: if a shape has four sides, then it is a square."
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers the converse of an if-then statement.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-SIGN:d2-A",
        "description": "Chose If a shape does not have four sides, then it is not a square",
        "rootCause": "Sign Error (Negative Numbers) — Swapped the two parts and also made each part negative, which builds the contrapositive; the converse only swaps the parts and adds no negatives.",
        "remediation": "Keep each term with its sign, put negatives in brackets when substituting, and check the signs at the end."
      },
      {
        "misconceptionId": "G8-OVERLAP:d2-B",
        "description": "Chose If a shape has four sides, then it is not a square",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Swapped the two parts and then made the new then part negative; the converse swaps the parts and keeps both of them as they were.",
        "remediation": "Adding two set totals counts the overlap twice: take it off once for \"at least one\", twice for \"exactly one\". Neither = total − at least one."
      },
      {
        "misconceptionId": "G8-OVERLAP:d2-C",
        "description": "Chose If a shape is a square, then it does not have four sides",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Kept both parts in their places and made only the then part negative; the converse swaps the two parts and adds no negatives.",
        "remediation": "Adding two set totals counts the overlap twice: take it off once for \"at least one\", twice for \"exactly one\". Neither = total − at least one."
      }
    ]
  },
  {
    "itemId": "d3",
    "order": 3,
    "cluster": "C3",
    "clusterName": "Ordering, grids and tables",
    "question": "Four children stand in a line, and no two have the same height. Who is the shortest? Given: A is taller than C. Given: D is taller than A. Given: B is shorter than C.",
    "options": [
      {
        "text": "A",
        "correct": false,
        "feedback": "Chose A. Took A, the lower person in \"D is taller than A\", as the shortest after one fact. C and B are both lower than A, so A is not the shortest.",
        "misconceptionId": "G8-PATHS:d3-A"
      },
      {
        "text": "C",
        "correct": false,
        "feedback": "Chose C. Took C, the lower person in \"A is taller than C\", as the shortest after one fact. B is shorter than C, so C is not the shortest.",
        "misconceptionId": "G8-PATHS:d3-B"
      },
      {
        "text": "B",
        "correct": true,
        "feedback": "Correct. D is taller than A, A is taller than C, and C is taller than B, so B is the shortest."
      },
      {
        "text": "D",
        "correct": false,
        "feedback": "Chose D. Read each \"taller\" as \"shorter\", which puts D at the bottom of the line. D is taller than A, so D is the tallest.",
        "misconceptionId": "G8-OTHER:d3-D"
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers putting people in order from comparisons.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-PATHS:d3-A",
        "description": "Chose A",
        "rootCause": "Routes or Paths Miscounted (Grid and Network) — Took A, the lower person in \"D is taller than A\", as the shortest after one fact.",
        "remediation": "C and B are both lower than A, so A is not the shortest."
      },
      {
        "misconceptionId": "G8-PATHS:d3-B",
        "description": "Chose C",
        "rootCause": "Routes or Paths Miscounted (Grid and Network) — Took C, the lower person in \"A is taller than C\", as the shortest after one fact.",
        "remediation": "B is shorter than C, so C is not the shortest."
      },
      {
        "misconceptionId": "G8-OTHER:d3-D",
        "description": "Chose D",
        "rootCause": "Not Yet Grouped (Grade 8) — Read each \"taller\" as \"shorter\", which puts D at the bottom of the line.",
        "remediation": "D is taller than A, so D is the tallest."
      }
    ]
  },
  {
    "itemId": "d4",
    "order": 4,
    "cluster": "C4",
    "clusterName": "Patterns and sequences",
    "question": "The numbers of seats in the first four rows of a hall go on in the same way. How many seats are in row \\(20\\)? Terms: \\(5\\), \\(9\\), \\(13\\), \\(17\\)",
    "options": [
      {
        "text": "\\(81\\)",
        "correct": true,
        "feedback": "Correct. From row \\(1\\) to row \\(20\\) there are \\(19\\) steps of \\(4\\), so \\(19 × 4 = 76\\) and \\(5 + 76\\), which is \\(81\\)."
      },
      {
        "text": "\\(76\\)",
        "correct": false,
        "feedback": "Chose \\(76\\). Found \\(19\\) steps of \\(4\\), \\(19 × 4 = 76\\), and gave that as the answer without the \\(5\\) seats of row \\(1\\). Adding them, \\(5 + 76\\), which is \\(81\\).",
        "misconceptionId": "G8-INCOMPLETE:d4-B"
      },
      {
        "text": "\\(80\\)",
        "correct": false,
        "feedback": "Chose \\(80\\). Multiplied the row number by the step, \\(20 × 4 = 80\\), and left out the seats in row \\(1\\). Row \\(1\\) has \\(5\\) seats, so \\(5 + 19 × 4\\), which is \\(81\\).",
        "misconceptionId": "G8-INCOMPLETE:d4-C"
      },
      {
        "text": "\\(85\\)",
        "correct": false,
        "feedback": "Chose \\(85\\). Added \\(20\\) steps of \\(4\\) to the first row (\\(20 × 4 = 80\\), then \\(5 + 80\\), which is \\(85\\)), which is one step too many. Row \\(20\\) is \\(19\\) steps after row \\(1\\), so \\(5 + 19 × 4\\), which is \\(81\\).",
        "misconceptionId": "G8-STEPCOUNT:d4-D"
      }
    ],
    "backward": "Stage 9 Chapter 9 covers the nth term of a linear sequence and using it to find a term.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-INCOMPLETE:d4-B",
        "description": "Chose \\(76\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Found \\(19\\) steps of \\(4\\), \\(19 × 4 = 76\\), and gave that as the answer without the \\(5\\) seats of row \\(1\\).",
        "remediation": "Adding them, \\(5 + 76\\), which is \\(81\\)."
      },
      {
        "misconceptionId": "G8-INCOMPLETE:d4-C",
        "description": "Chose \\(80\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Multiplied the row number by the step, \\(20 × 4 = 80\\), and left out the seats in row \\(1\\).",
        "remediation": "Row \\(1\\) has \\(5\\) seats, so \\(5 + 19 × 4\\), which is \\(81\\)."
      },
      {
        "misconceptionId": "G8-STEPCOUNT:d4-D",
        "description": "Chose \\(85\\)",
        "rootCause": "Counting Pattern Step Misapplied — Added \\(20\\) steps of \\(4\\) to the first row (\\(20 × 4 = 80\\), then \\(5 + 80\\), which is \\(85\\)), which is one step too many.",
        "remediation": "Row \\(20\\) is \\(19\\) steps after row \\(1\\), so \\(5 + 19 × 4\\), which is \\(81\\)."
      }
    ]
  },
  {
    "itemId": "d5",
    "order": 5,
    "cluster": "C5",
    "clusterName": "Extremal and invariant reasoning",
    "question": "I think of a number, subtract \\(4\\), double the result and then add \\(6\\). My answer is \\(78\\). What number did I think of?",
    "options": [
      {
        "text": "\\(35\\)",
        "correct": false,
        "feedback": "Chose \\(35\\). Added \\(4\\) to \\(78\\) first, then halved and took away \\(6\\), which undoes the steps in the order they were done. The last step is undone first, so \\(78 − 6\\), which is \\(72\\), \\(72 ÷ 2 = 36\\) and \\(36 + 4\\), which is \\(40\\).",
        "misconceptionId": "G8-WORKBACK:d5-A"
      },
      {
        "text": "\\(36\\)",
        "correct": false,
        "feedback": "Chose \\(36\\). Undid the adding and the doubling, \\(78 − 6\\), which is \\(72\\), and \\(72 ÷ 2 = 36\\), but never added back the \\(4\\) that was subtracted. The first step is undone last, so \\(36 + 4\\), which is \\(40\\).",
        "misconceptionId": "G8-WORKBACK:d5-B"
      },
      {
        "text": "\\(32\\)",
        "correct": false,
        "feedback": "Chose \\(32\\). Took away \\(4\\) a second time at the end, \\(36 − 4\\), which is \\(32\\), instead of undoing the subtraction. Undoing subtracting \\(4\\) means adding \\(4\\), so \\(36 + 4\\), which is \\(40\\).",
        "misconceptionId": "G8-WORKBACK:d5-C"
      },
      {
        "text": "\\(40\\)",
        "correct": true,
        "feedback": "Correct. Start from \\(78\\) and undo the last step first: \\(78 − 6\\), which is \\(72\\), then \\(72 ÷ 2 = 36\\), then \\(36 + 4\\), which is \\(40\\)."
      }
    ],
    "backward": "Stage 9 Chapter 4, solving a linear equation by undoing operations; working back through a list of steps is extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers working backwards.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-WORKBACK:d5-A",
        "description": "Chose \\(35\\)",
        "rootCause": "Inverse Operation Not Used When Working Back — Added \\(4\\) to \\(78\\) first, then halved and took away \\(6\\), which undoes the steps in the order they were done.",
        "remediation": "The last step is undone first, so \\(78 − 6\\), which is \\(72\\), \\(72 ÷ 2 = 36\\) and \\(36 + 4\\), which is \\(40\\)."
      },
      {
        "misconceptionId": "G8-WORKBACK:d5-B",
        "description": "Chose \\(36\\)",
        "rootCause": "Inverse Operation Not Used When Working Back — Undid the adding and the doubling, \\(78 − 6\\), which is \\(72\\), and \\(72 ÷ 2 = 36\\), but never added back the \\(4\\) that was subtracted.",
        "remediation": "The first step is undone last, so \\(36 + 4\\), which is \\(40\\)."
      },
      {
        "misconceptionId": "G8-WORKBACK:d5-C",
        "description": "Chose \\(32\\)",
        "rootCause": "Inverse Operation Not Used When Working Back — Took away \\(4\\) a second time at the end, \\(36 − 4\\), which is \\(32\\), instead of undoing the subtraction.",
        "remediation": "Undoing subtracting \\(4\\) means adding \\(4\\), so \\(36 + 4\\), which is \\(40\\)."
      }
    ]
  },
  {
    "itemId": "d6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Synthesis of deduction and patterns",
    "question": "A, B and C each hold a different card from \\(8\\), \\(18\\) and \\(23\\). What is the total of the cards held by B and C? Given: A does not hold the largest card. Given: B holds more than C. Given: C does not hold the smallest card.",
    "options": [
      {
        "text": "\\(26\\)",
        "correct": false,
        "feedback": "Chose \\(26\\). Added the cards of A and C, \\(8 + 18 = 26\\), which is the wrong pair. The question asks for B and C, who hold \\(23\\) and \\(18\\), so \\(23 + 18 = 41\\).",
        "misconceptionId": "G8-PAIRS:d6-A"
      },
      {
        "text": "\\(41\\)",
        "correct": true,
        "feedback": "Correct. A is not \\(23\\) and C is not \\(8\\), and B holds more than C, so A holds \\(8\\), B holds \\(23\\) and C holds \\(18\\). The total for B and C is \\(23 + 18 = 41\\)."
      },
      {
        "text": "\\(49\\)",
        "correct": false,
        "feedback": "Chose \\(49\\). Added all three cards, \\(8 + 18 + 23 = 49\\), instead of only the two people asked about. B and C hold \\(23\\) and \\(18\\), so \\(23 + 18 = 41\\).",
        "misconceptionId": "G8-INCOMPLETE:d6-C"
      },
      {
        "text": "\\(31\\)",
        "correct": false,
        "feedback": "Chose \\(31\\). Ignored the clue that C does not hold the smallest card and gave C the \\(8\\), so \\(23 + 8 = 31\\). That clue puts the \\(18\\) with C, and \\(23 + 18 = 41\\).",
        "misconceptionId": "G8-CONDITION:d6-D"
      }
    ],
    "backward": "Earlier in this chapter a grid clue set and a total of two values were each met; extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers grid deduction.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-PAIRS:d6-A",
        "description": "Chose \\(26\\)",
        "rootCause": "Adding in a Good Order Not Used (Method Choice) — Added the cards of A and C, \\(8 + 18 = 26\\), which is the wrong pair.",
        "remediation": "The question asks for B and C, who hold \\(23\\) and \\(18\\), so \\(23 + 18 = 41\\)."
      },
      {
        "misconceptionId": "G8-INCOMPLETE:d6-C",
        "description": "Chose \\(49\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Added all three cards, \\(8 + 18 + 23 = 49\\), instead of only the two people asked about.",
        "remediation": "B and C hold \\(23\\) and \\(18\\), so \\(23 + 18 = 41\\)."
      },
      {
        "misconceptionId": "G8-CONDITION:d6-D",
        "description": "Chose \\(31\\)",
        "rootCause": "Constraint Overlooked (Restricted Choices) — Ignored the clue that C does not hold the smallest card and gave C the \\(8\\), so \\(23 + 8 = 31\\).",
        "remediation": "That clue puts the \\(18\\) with C, and \\(23 + 18 = 41\\)."
      }
    ]
  },
  {
    "itemId": "d7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Statement puzzles",
    "question": "Four pupils A, B, C and D each have a different bag: red, blue, green or yellow. The three clues fix every bag. Who has the red bag? Given: D has the blue bag. Given: A and B do not have the green bag. Given: B and C do not have the yellow bag.",
    "options": [
      {
        "text": "B",
        "correct": true,
        "feedback": "Correct. D has the blue bag, so B does not. The clues also rule out green and yellow for B, so B has the red bag."
      },
      {
        "text": "A",
        "correct": false,
        "feedback": "Chose A. Gave the red bag to A, the first pupil that no clue rules out of red, without checking the others. B is ruled out of blue, green and yellow, so B has the red bag.",
        "misconceptionId": "G8-CLUEREV:d7-B"
      },
      {
        "text": "C",
        "correct": false,
        "feedback": "Chose C. Read \"B and C do not have the yellow bag\" as if it said that C has the red bag. A \"do not have\" clue only rules a colour out. B is ruled out of blue, green and yellow, so B has the red bag.",
        "misconceptionId": "G8-CLUEREV:d7-C"
      },
      {
        "text": "D",
        "correct": false,
        "feedback": "Chose D. Picked D because the first clue names D, but that clue gives D the blue bag, not red. B is ruled out of blue, green and yellow, so B has the red bag.",
        "misconceptionId": "G8-CLUEREV:d7-D"
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers elimination in a who-is-who puzzle.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-CLUEREV:d7-B",
        "description": "Chose A",
        "rootCause": "Clue Reversed or Left Out (Deduction) — Gave the red bag to A, the first pupil that no clue rules out of red, without checking the others.",
        "remediation": "B is ruled out of blue, green and yellow, so B has the red bag."
      },
      {
        "misconceptionId": "G8-CLUEREV:d7-C",
        "description": "Chose C",
        "rootCause": "Clue Reversed or Left Out (Deduction) — Read \"B and C do not have the yellow bag\" as if it said that C has the red bag.",
        "remediation": "A \"do not have\" clue only rules a colour out. B is ruled out of blue, green and yellow, so B has the red bag."
      },
      {
        "misconceptionId": "G8-CLUEREV:d7-D",
        "description": "Chose D",
        "rootCause": "Clue Reversed or Left Out (Deduction) — Picked D because the first clue names D, but that clue gives D the blue bag, not red.",
        "remediation": "B is ruled out of blue, green and yellow, so B has the red bag."
      }
    ]
  },
  {
    "itemId": "d8",
    "order": 8,
    "cluster": "C2",
    "clusterName": "Conditionals and counterexamples",
    "question": "A teacher says that all \\(4\\) pens in a box write. Which statement is true in exactly the cases where the teacher is wrong?",
    "options": [
      {
        "text": "No pen in the box writes",
        "correct": false,
        "feedback": "Chose No pen in the box writes. Turned all into none, the opposite extreme; the teacher is wrong as soon as one pen does not write, even when the other \\(3\\) pens write, so this is not true in exactly those cases.",
        "misconceptionId": "G8-CASEWORK:d8-A"
      },
      {
        "text": "Some pens in the box write",
        "correct": false,
        "feedback": "Chose Some pens in the box write. Took some as the opposite of all; but when all \\(4\\) pens write, some pens write too, so this statement is true in a case where the teacher is right.",
        "misconceptionId": "G8-CASEWORK:d8-B"
      },
      {
        "text": "At least one pen in the box does not write",
        "correct": true,
        "feedback": "Correct. The teacher is wrong exactly when the claim fails for at least one pen, so the opposite is that at least one of the \\(4\\) pens does not write."
      },
      {
        "text": "Exactly one pen in the box does not write",
        "correct": false,
        "feedback": "Chose Exactly one pen in the box does not write. Counted the case of one failing pen as the only case; \\(2\\) or \\(3\\) pens could fail and the teacher is wrong then too, so this is not true in exactly those cases.",
        "misconceptionId": "G8-CASEWORK:d8-D"
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers negating a statement about all.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-CASEWORK:d8-A",
        "description": "Chose No pen in the box writes",
        "rootCause": "Case Analysis Error (Cases Missed, Multiplied or Overlapping) — Turned all into none, the opposite extreme; the teacher is wrong as soon as one pen does not write, even when the other \\(3\\) pens write, so this is not true in exactly those cases.",
        "remediation": "Split into cases that cannot happen together, count each case, then add them. Check every case is listed and none overlap."
      },
      {
        "misconceptionId": "G8-CASEWORK:d8-B",
        "description": "Chose Some pens in the box write",
        "rootCause": "Case Analysis Error (Cases Missed, Multiplied or Overlapping) — Took some as the opposite of all; but when all \\(4\\) pens write, some pens write too, so this statement is true in a case where the teacher is right.",
        "remediation": "Split into cases that cannot happen together, count each case, then add them. Check every case is listed and none overlap."
      },
      {
        "misconceptionId": "G8-CASEWORK:d8-D",
        "description": "Chose Exactly one pen in the box does not write",
        "rootCause": "Case Analysis Error (Cases Missed, Multiplied or Overlapping) — Counted the case of one failing pen as the only case; \\(2\\) or \\(3\\) pens could fail and the teacher is wrong then too, so this is not true in exactly those cases.",
        "remediation": "Split into cases that cannot happen together, count each case, then add them. Check every case is listed and none overlap."
      }
    ]
  },
  {
    "itemId": "d9",
    "order": 9,
    "cluster": "C3",
    "clusterName": "Ordering, grids and tables",
    "question": "Three friends each own one pet and wear one hat, and no two share a pet or a colour. Which statement is true? Given: A does not own the dog. Given: C owns the fish. Given: The cat owner wears the red hat. Given: The dog owner wears the blue hat.",
    "options": [
      {
        "text": "B wears the red hat",
        "correct": false,
        "feedback": "Chose B wears the red hat. Read \"A does not own the dog\" as \"A owns the dog\", which gives the cat to B and so the red hat to B. A does not own the dog, so the cat is A's, and A wears red.",
        "misconceptionId": "G8-CLUEREV:d9-A"
      },
      {
        "text": "A wears the blue hat",
        "correct": false,
        "feedback": "Chose A wears the blue hat. Swapped the colours of the cat and dog clues, so the cat owner got blue. The cat owner wears red, and A owns the cat, so A wears red.",
        "misconceptionId": "G8-CLUEREV:d9-B"
      },
      {
        "text": "A wears the red hat",
        "correct": true,
        "feedback": "Correct. C owns the fish and A does not own the dog, so A owns the cat and B owns the dog. The cat owner wears red, so A wears the red hat."
      },
      {
        "text": "B wears the green hat",
        "correct": false,
        "feedback": "Chose B wears the green hat. Left the dog-owner clue unused, so B and C looked free to take blue or green and B was given green. The dog owner wears blue, and B owns the dog, so B wears blue.",
        "misconceptionId": "G8-CLUEREV:d9-D"
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers a grid of two attributes.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-CLUEREV:d9-A",
        "description": "Chose B wears the red hat",
        "rootCause": "Clue Reversed or Left Out (Deduction) — Read \"A does not own the dog\" as \"A owns the dog\", which gives the cat to B and so the red hat to B.",
        "remediation": "A does not own the dog, so the cat is A's, and A wears red."
      },
      {
        "misconceptionId": "G8-CLUEREV:d9-B",
        "description": "Chose A wears the blue hat",
        "rootCause": "Clue Reversed or Left Out (Deduction) — Swapped the colours of the cat and dog clues, so the cat owner got blue.",
        "remediation": "The cat owner wears red, and A owns the cat, so A wears red."
      },
      {
        "misconceptionId": "G8-CLUEREV:d9-D",
        "description": "Chose B wears the green hat",
        "rootCause": "Clue Reversed or Left Out (Deduction) — Left the dog-owner clue unused, so B and C looked free to take blue or green and B was given green.",
        "remediation": "The dog owner wears blue, and B owns the dog, so B wears blue."
      }
    ]
  },
  {
    "itemId": "d10",
    "order": 10,
    "cluster": "C4",
    "clusterName": "Patterns and sequences",
    "question": "The codes on a row of lamps repeat the same block of \\(4\\) codes over and over. What is the code on lamp \\(40\\)? Terms: \\(4\\), \\(7\\), \\(2\\), \\(9\\), \\(4\\), \\(7\\)",
    "options": [
      {
        "text": "\\(10\\)",
        "correct": false,
        "feedback": "Chose \\(10\\). Divided \\(40 ÷ 4 = 10\\) and gave the quotient as the code. The quotient counts the blocks and is not a code, and the remainder \\(0\\) puts lamp \\(40\\) at the end of a block, which is \\(9\\).",
        "misconceptionId": "G8-REMAINDER:d10-A"
      },
      {
        "text": "\\(7\\)",
        "correct": false,
        "feedback": "Chose \\(7\\). Used the quotient \\(10\\) as the lamp number and read lamp \\(10\\), which is the 2nd code of a block. The quotient counts whole blocks, and the remainder \\(0\\) puts lamp \\(40\\) at the end of a block, which is \\(9\\).",
        "misconceptionId": "G8-REMAINDER:d10-B"
      },
      {
        "text": "\\(4\\)",
        "correct": false,
        "feedback": "Chose \\(4\\). Divided \\(40 ÷ 4 = 10\\) with remainder \\(0\\) and took remainder \\(0\\) to mean the first code of the block. Nothing left over means lamp \\(40\\) ends a block, so it is the 4th code, \\(9\\).",
        "misconceptionId": "G8-REMAINDER:d10-C"
      },
      {
        "text": "\\(9\\)",
        "correct": true,
        "feedback": "Correct. The block has \\(4\\) codes, and \\(40 ÷ 4 = 10\\) with nothing left over, so lamp \\(40\\) is the last code of a block, which is \\(9\\)."
      }
    ],
    "backward": "Grade \\(8\\) Chapter N1 covered remainders on division, used here to place a term in a repeating block; extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers repeating patterns.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-REMAINDER:d10-A",
        "description": "Chose \\(10\\)",
        "rootCause": "Remainder Dropped or Misplaced (Division) — Divided \\(40 ÷ 4 = 10\\) and gave the quotient as the code.",
        "remediation": "The quotient counts the blocks and is not a code, and the remainder \\(0\\) puts lamp \\(40\\) at the end of a block, which is \\(9\\)."
      },
      {
        "misconceptionId": "G8-REMAINDER:d10-B",
        "description": "Chose \\(7\\)",
        "rootCause": "Remainder Dropped or Misplaced (Division) — Used the quotient \\(10\\) as the lamp number and read lamp \\(10\\), which is the 2nd code of a block.",
        "remediation": "The quotient counts whole blocks, and the remainder \\(0\\) puts lamp \\(40\\) at the end of a block, which is \\(9\\)."
      },
      {
        "misconceptionId": "G8-REMAINDER:d10-C",
        "description": "Chose \\(4\\)",
        "rootCause": "Remainder Dropped or Misplaced (Division) — Divided \\(40 ÷ 4 = 10\\) with remainder \\(0\\) and took remainder \\(0\\) to mean the first code of the block.",
        "remediation": "Nothing left over means lamp \\(40\\) ends a block, so it is the 4th code, \\(9\\)."
      }
    ]
  },
  {
    "itemId": "d11",
    "order": 11,
    "cluster": "C5",
    "clusterName": "Extremal and invariant reasoning",
    "question": "What is the smallest whole number that leaves remainder \\(3\\) when divided by \\(5\\) and remainder \\(4\\) when divided by \\(8\\)?",
    "options": [
      {
        "text": "\\(19\\)",
        "correct": false,
        "feedback": "Chose \\(19\\). Matched the remainders to the wrong divisors, remainder \\(4\\) on division by \\(5\\) and remainder \\(3\\) on division by \\(8\\), which \\(19\\) meets. The question asks for remainder \\(3\\) on division by \\(5\\) and remainder \\(4\\) on division by \\(8\\), which \\(28\\) meets.",
        "misconceptionId": "G8-REMAINDER:d11-A"
      },
      {
        "text": "\\(28\\)",
        "correct": true,
        "feedback": "Correct. The numbers leaving remainder \\(3\\) on division by \\(5\\) are \\(3\\), \\(8\\), \\(13\\), \\(18\\), \\(23\\), \\(28\\). Only \\(28\\) also leaves remainder \\(4\\) on division by \\(8\\), because \\(8 × 3 = 24\\) and \\(28\\) is \\(4\\) more than \\(24\\)."
      },
      {
        "text": "\\(12\\)",
        "correct": false,
        "feedback": "Chose \\(12\\). Read the remainder as the amount short of a full group, since \\(12\\) is \\(3\\) less than \\(15\\) and \\(4\\) less than \\(16\\). \\(12 ÷ 5\\) leaves remainder \\(2\\), not \\(3\\), so the number is \\(28\\).",
        "misconceptionId": "G8-REMAINDER:d11-C"
      },
      {
        "text": "\\(7\\)",
        "correct": false,
        "feedback": "Chose \\(7\\). Added the two remainders, \\(3 + 4\\), which is \\(7\\), instead of finding a number that leaves both. \\(7 ÷ 5\\) leaves remainder \\(2\\), so the smallest number that works is \\(28\\).",
        "misconceptionId": "G8-OVERLAP:d11-D"
      }
    ],
    "backward": "Grade \\(8\\) Chapter N1, multiples and remainders; the greatest or least number meeting remainder conditions is extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers extremal divisibility.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-REMAINDER:d11-A",
        "description": "Chose \\(19\\)",
        "rootCause": "Remainder Dropped or Misplaced (Division) — Matched the remainders to the wrong divisors, remainder \\(4\\) on division by \\(5\\) and remainder \\(3\\) on division by \\(8\\), which \\(19\\) meets.",
        "remediation": "The question asks for remainder \\(3\\) on division by \\(5\\) and remainder \\(4\\) on division by \\(8\\), which \\(28\\) meets."
      },
      {
        "misconceptionId": "G8-REMAINDER:d11-C",
        "description": "Chose \\(12\\)",
        "rootCause": "Remainder Dropped or Misplaced (Division) — Read the remainder as the amount short of a full group, since \\(12\\) is \\(3\\) less than \\(15\\) and \\(4\\) less than \\(16\\).",
        "remediation": "\\(12 ÷ 5\\) leaves remainder \\(2\\), not \\(3\\), so the number is \\(28\\)."
      },
      {
        "misconceptionId": "G8-OVERLAP:d11-D",
        "description": "Chose \\(7\\)",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Added the two remainders, \\(3 + 4\\), which is \\(7\\), instead of finding a number that leaves both.",
        "remediation": "\\(7 ÷ 5\\) leaves remainder \\(2\\), so the smallest number that works is \\(28\\)."
      }
    ]
  },
  {
    "itemId": "d12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Synthesis of deduction and patterns",
    "question": "Each term of a pattern is twice the one before, plus \\(1\\). The 5th term is \\(287\\). What is the 2nd term?",
    "options": [
      {
        "text": "\\(35\\)",
        "correct": true,
        "feedback": "Correct. Undo the rule three times, subtracting \\(1\\) and then halving each time: \\(287\\), then \\(143\\), then \\(71\\), then \\(35\\). The 2nd term is \\(35\\)."
      },
      {
        "text": "\\(17\\)",
        "correct": false,
        "feedback": "Chose \\(17\\). Undid the rule four times, reaching \\(17\\), which is the 1st term. The question asks for the 2nd term, so stop one step earlier at \\(35\\).",
        "misconceptionId": "G8-WORKBACK:d12-B"
      },
      {
        "text": "\\(143\\)",
        "correct": false,
        "feedback": "Chose \\(143\\). Undid the rule only once, \\((287 − 1) ÷ 2 = 143\\), which is the 4th term. Two more undoing steps are needed to reach the 2nd term: \\(143\\), then \\(71\\), then \\(35\\).",
        "misconceptionId": "G8-WORKBACK:d12-C"
      },
      {
        "text": "\\(71\\)",
        "correct": false,
        "feedback": "Chose \\(71\\). Undid the rule twice, \\((143 − 1) ÷ 2 = 71\\), which is the 3rd term. One more undoing step gives \\((71 − 1) ÷ 2 = 35\\).",
        "misconceptionId": "G8-WORKBACK:d12-D"
      }
    ],
    "backward": "Stage 9 Chapter 4 covers solving a linear equation by undoing operations; working back through a stated recurrence is extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers working backwards through a recurrence.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-WORKBACK:d12-B",
        "description": "Chose \\(17\\)",
        "rootCause": "Inverse Operation Not Used When Working Back — Undid the rule four times, reaching \\(17\\), which is the 1st term.",
        "remediation": "The question asks for the 2nd term, so stop one step earlier at \\(35\\)."
      },
      {
        "misconceptionId": "G8-WORKBACK:d12-C",
        "description": "Chose \\(143\\)",
        "rootCause": "Inverse Operation Not Used When Working Back — Undid the rule only once, \\((287 − 1) ÷ 2 = 143\\), which is the 4th term.",
        "remediation": "Two more undoing steps are needed to reach the 2nd term: \\(143\\), then \\(71\\), then \\(35\\)."
      },
      {
        "misconceptionId": "G8-WORKBACK:d12-D",
        "description": "Chose \\(71\\)",
        "rootCause": "Inverse Operation Not Used When Working Back — Undid the rule twice, \\((143 − 1) ÷ 2 = 71\\), which is the 3rd term.",
        "remediation": "One more undoing step gives \\((71 − 1) ÷ 2 = 35\\)."
      }
    ]
  },
  {
    "itemId": "d13",
    "order": 13,
    "cluster": "C1",
    "clusterName": "Statement puzzles",
    "question": "One of four pupils A, B, C and D broke a window. Exactly one of the three statements is true. Who broke the window? Given: A says: It was B. Given: B says: It was not B. Given: C says: It was not C.",
    "options": [
      {
        "text": "A",
        "correct": false,
        "feedback": "Chose A. Picked the pupil who makes the most statements true. If A broke it, B's and C's statements are both true, so two statements are true and not exactly one.",
        "misconceptionId": "G8-COUNTEREX:d13-A"
      },
      {
        "text": "B",
        "correct": false,
        "feedback": "Chose B. Took A's statement as the true one and stopped without checking the others. If B broke it, A's and C's statements are both true, so two statements are true.",
        "misconceptionId": "G8-INCOMPLETE:d13-B"
      },
      {
        "text": "D",
        "correct": false,
        "feedback": "Chose D. Picked D because nobody names D, as if a pupil nobody names must be the one. If D broke it, B's and C's statements are both true, so two statements are true.",
        "misconceptionId": "G8-OVERLAP:d13-C"
      },
      {
        "text": "C",
        "correct": true,
        "feedback": "Correct. A's statement and B's statement contradict each other, so exactly one of them is true. That makes C's statement false, so C broke it. With C, only B's statement is true."
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers puzzles with exactly one true statement.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-COUNTEREX:d13-A",
        "description": "Chose A",
        "rootCause": "Claim Accepted Without Checking It — Picked the pupil who makes the most statements true.",
        "remediation": "If A broke it, B's and C's statements are both true, so two statements are true and not exactly one."
      },
      {
        "misconceptionId": "G8-INCOMPLETE:d13-B",
        "description": "Chose B",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Took A's statement as the true one and stopped without checking the others.",
        "remediation": "If B broke it, A's and C's statements are both true, so two statements are true."
      },
      {
        "misconceptionId": "G8-OVERLAP:d13-C",
        "description": "Chose D",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Picked D because nobody names D, as if a pupil nobody names must be the one.",
        "remediation": "If D broke it, B's and C's statements are both true, so two statements are true."
      }
    ]
  },
  {
    "itemId": "d14",
    "order": 14,
    "cluster": "C2",
    "clusterName": "Conditionals and counterexamples",
    "question": "Being in the choir is sufficient for being in Class \\(8\\) if it is enough, and necessary if every Class \\(8\\) pupil must have it. Which describes it? Given: Every pupil in the choir is in Class \\(8\\). Given: Some pupils in Class \\(8\\) are not in the choir.",
    "options": [
      {
        "text": "Both necessary and sufficient",
        "correct": false,
        "feedback": "Chose Both necessary and sufficient. Believed that a condition which is enough must also be needed; the second fact gives Class \\(8\\) pupils who are outside the choir, so the choir is not needed.",
        "misconceptionId": "G8-OVERLAP:d14-A"
      },
      {
        "text": "Sufficient but not necessary",
        "correct": true,
        "feedback": "Correct. The first fact says every choir pupil is in Class \\(8\\), so the choir is enough: sufficient. The second fact gives Class \\(8\\) pupils outside the choir, so the choir is not needed: not necessary."
      },
      {
        "text": "Neither necessary nor sufficient",
        "correct": false,
        "feedback": "Chose Neither necessary nor sufficient. Let the Class \\(8\\) pupils outside the choir cancel the first fact too; they only show the choir is not needed, and every choir pupil is still in Class \\(8\\), so the choir is enough.",
        "misconceptionId": "G8-OVERLAP:d14-C"
      },
      {
        "text": "Necessary but not sufficient",
        "correct": false,
        "feedback": "Chose Necessary but not sufficient. Turned the one-way fact around, as if being in Class \\(8\\) were enough for the choir; the first fact only says that every choir pupil is in Class \\(8\\), so the choir is enough for Class \\(8\\), not needed for it.",
        "misconceptionId": "G8-INCOMPLETE:d14-D"
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers necessary and sufficient conditions.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-OVERLAP:d14-A",
        "description": "Chose Both necessary and sufficient",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Believed that a condition which is enough must also be needed; the second fact gives Class \\(8\\) pupils who are outside the choir, so the choir is not needed.",
        "remediation": "Adding two set totals counts the overlap twice: take it off once for \"at least one\", twice for \"exactly one\". Neither = total − at least one."
      },
      {
        "misconceptionId": "G8-OVERLAP:d14-C",
        "description": "Chose Neither necessary nor sufficient",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Let the Class \\(8\\) pupils outside the choir cancel the first fact too; they only show the choir is not needed, and every choir pupil is still in Class \\(8\\), so the choir is enough.",
        "remediation": "Adding two set totals counts the overlap twice: take it off once for \"at least one\", twice for \"exactly one\". Neither = total − at least one."
      },
      {
        "misconceptionId": "G8-INCOMPLETE:d14-D",
        "description": "Chose Necessary but not sufficient",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Turned the one-way fact around, as if being in Class \\(8\\) were enough for the choir; the first fact only says that every choir pupil is in Class \\(8\\), so the choir is enough for Class \\(8\\), not needed for it.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "d15",
    "order": 15,
    "cluster": "C3",
    "clusterName": "Ordering, grids and tables",
    "question": "At a party, \\(16\\) guests each shook hands with exactly \\(4\\) of the other guests. Every handshake was between two guests. How many handshakes were there?",
    "options": [
      {
        "text": "\\(32\\)",
        "correct": true,
        "feedback": "Correct. The guests made \\(16 × 4 = 64\\) handshake-ends, and each handshake has two ends, so \\(64 ÷ 2 = 32\\) handshakes."
      },
      {
        "text": "\\(64\\)",
        "correct": false,
        "feedback": "Chose \\(64\\). Added up what each guest did, \\(16 × 4\\), which is \\(64\\), and gave that as the count. Each handshake was counted for both guests, so the count is \\(64 ÷ 2 = 32\\).",
        "misconceptionId": "G8-OVERLAP:d15-B"
      },
      {
        "text": "\\(120\\)",
        "correct": false,
        "feedback": "Chose \\(120\\). Assumed every guest shook hands with every other guest, \\(16 × 15 ÷ 2 = 120\\). Each guest shook only \\(4\\) hands, so the count is \\(16 × 4 ÷ 2 = 32\\).",
        "misconceptionId": "G8-INCOMPLETE:d15-C"
      },
      {
        "text": "\\(20\\)",
        "correct": false,
        "feedback": "Chose \\(20\\). Added the number of guests and the handshakes each made, \\(16 + 4\\), which is \\(20\\). Each of the \\(16\\) guests made \\(4\\) handshakes, so \\(16 × 4 = 64\\) handshake-ends, and halving gives \\(32\\).",
        "misconceptionId": "G8-OTHER:d15-D"
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers counting handshakes.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-OVERLAP:d15-B",
        "description": "Chose \\(64\\)",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Added up what each guest did, \\(16 × 4\\), which is \\(64\\), and gave that as the count.",
        "remediation": "Each handshake was counted for both guests, so the count is \\(64 ÷ 2 = 32\\)."
      },
      {
        "misconceptionId": "G8-INCOMPLETE:d15-C",
        "description": "Chose \\(120\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Assumed every guest shook hands with every other guest, \\(16 × 15 ÷ 2 = 120\\).",
        "remediation": "Each guest shook only \\(4\\) hands, so the count is \\(16 × 4 ÷ 2 = 32\\)."
      },
      {
        "misconceptionId": "G8-OTHER:d15-D",
        "description": "Chose \\(20\\)",
        "rootCause": "Not Yet Grouped (Grade 8) — Added the number of guests and the handshakes each made, \\(16 + 4\\), which is \\(20\\).",
        "remediation": "Each of the \\(16\\) guests made \\(4\\) handshakes, so \\(16 × 4 = 64\\) handshake-ends, and halving gives \\(32\\)."
      }
    ]
  },
  {
    "itemId": "d16",
    "order": 16,
    "cluster": "C4",
    "clusterName": "Patterns and sequences",
    "question": "A game gives out tokens each round, and the amounts go on in the same way. How many tokens are given out in round \\(6\\)? Terms: \\(3\\), \\(9\\), \\(27\\), \\(81\\)",
    "options": [
      {
        "text": "\\(243\\)",
        "correct": false,
        "feedback": "Chose \\(243\\). Multiplied up to round \\(5\\) only, \\(81 × 3 = 243\\), so the list stopped one round early. One more times \\(3\\) gives \\(243 × 3 = 729\\).",
        "misconceptionId": "G8-INCOMPLETE:d16-A"
      },
      {
        "text": "\\(33\\)",
        "correct": false,
        "feedback": "Chose \\(33\\). Added the first gap of \\(6\\) each time, \\(3 + 5 × 6\\), which is \\(33\\), but the amounts are multiplied by \\(3\\) each round and are not added to. After \\(81\\) comes \\(81 × 3 = 243\\), and then \\(243 × 3 = 729\\).",
        "misconceptionId": "G8-PROBTOTAL:d16-B"
      },
      {
        "text": "\\(729\\)",
        "correct": true,
        "feedback": "Correct. Each round is \\(3\\) times the one before: \\(81 × 3 = 243\\), and \\(243 × 3 = 729\\)."
      },
      {
        "text": "\\(2\\,187\\)",
        "correct": false,
        "feedback": "Chose \\(2\\,187\\). Multiplied once too often, \\(729 × 3 = 2\\,187\\), which is round \\(7\\). Round \\(6\\) is \\(243 × 3 = 729\\).",
        "misconceptionId": "G8-ROUND:d16-D"
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers geometric patterns.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-INCOMPLETE:d16-A",
        "description": "Chose \\(243\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Multiplied up to round \\(5\\) only, \\(81 × 3 = 243\\), so the list stopped one round early.",
        "remediation": "One more times \\(3\\) gives \\(243 × 3 = 729\\)."
      },
      {
        "misconceptionId": "G8-PROBTOTAL:d16-B",
        "description": "Chose \\(33\\)",
        "rootCause": "Probability Not Put Over All the Outcomes — Added the first gap of \\(6\\) each time, \\(3 + 5 × 6\\), which is \\(33\\), but the amounts are multiplied by \\(3\\) each round and are not added to.",
        "remediation": "After \\(81\\) comes \\(81 × 3 = 243\\), and then \\(243 × 3 = 729\\)."
      },
      {
        "misconceptionId": "G8-ROUND:d16-D",
        "description": "Chose \\(2\\,187\\)",
        "rootCause": "Rounding or Significant Figures Error — Multiplied once too often, \\(729 × 3 = 2\\,187\\), which is round \\(7\\).",
        "remediation": "Round \\(6\\) is \\(243 × 3 = 729\\)."
      }
    ]
  },
  {
    "itemId": "d17",
    "order": 17,
    "cluster": "C5",
    "clusterName": "Extremal and invariant reasoning",
    "question": "Five different positive whole numbers add up to \\(32\\). What is the greatest value that the largest of them can have?",
    "options": [
      {
        "text": "\\(28\\)",
        "correct": false,
        "feedback": "Chose \\(28\\). Let each of the other four numbers be \\(1\\), so \\(32 − 4\\), which is \\(28\\), but the numbers must be different. The smallest four different positive whole numbers are \\(1\\), \\(2\\), \\(3\\) and \\(4\\), so \\(32 − 10\\), which is \\(22\\).",
        "misconceptionId": "G8-REPEATRULE:d17-A"
      },
      {
        "text": "\\(26\\)",
        "correct": false,
        "feedback": "Chose \\(26\\). Let the other four numbers be \\(0\\), \\(1\\), \\(2\\) and \\(3\\), so \\(32 − 6\\), which is \\(26\\), but \\(0\\) is not a positive whole number. The smallest four are \\(1\\), \\(2\\), \\(3\\) and \\(4\\), so \\(32 − 10\\), which is \\(22\\).",
        "misconceptionId": "G8-NEGATIVE:d17-B"
      },
      {
        "text": "\\(17\\)",
        "correct": false,
        "feedback": "Chose \\(17\\). Took away \\(1 + 2 + 3 + 4 + 5\\), which is \\(15\\), so \\(32 − 15\\), which is \\(17\\). Only four numbers are left for the others, and their smallest total is \\(10\\), so \\(32 − 10\\), which is \\(22\\).",
        "misconceptionId": "G8-INCOMPLETE:d17-C"
      },
      {
        "text": "\\(22\\)",
        "correct": true,
        "feedback": "Correct. The largest is greatest when the other four are as small as possible. They must be different positive whole numbers, so the smallest are \\(1\\), \\(2\\), \\(3\\) and \\(4\\), which add to \\(10\\). Then \\(32 − 10\\), which is \\(22\\)."
      }
    ],
    "backward": "Stage 9 Chapter 4, reading a bound on a value; the greatest or least value with different whole numbers is extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers extremal reasoning.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-REPEATRULE:d17-A",
        "description": "Chose \\(28\\)",
        "rootCause": "Repetition Rule Misapplied (Choices Used Twice) — Let each of the other four numbers be \\(1\\), so \\(32 − 4\\), which is \\(28\\), but the numbers must be different.",
        "remediation": "The smallest four different positive whole numbers are \\(1\\), \\(2\\), \\(3\\) and \\(4\\), so \\(32 − 10\\), which is \\(22\\)."
      },
      {
        "misconceptionId": "G8-NEGATIVE:d17-B",
        "description": "Chose \\(26\\)",
        "rootCause": "Negative Number Error (Temperature) — Let the other four numbers be \\(0\\), \\(1\\), \\(2\\) and \\(3\\), so \\(32 − 6\\), which is \\(26\\), but \\(0\\) is not a positive whole number.",
        "remediation": "The smallest four are \\(1\\), \\(2\\), \\(3\\) and \\(4\\), so \\(32 − 10\\), which is \\(22\\)."
      },
      {
        "misconceptionId": "G8-INCOMPLETE:d17-C",
        "description": "Chose \\(17\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Took away \\(1 + 2 + 3 + 4 + 5\\), which is \\(15\\), so \\(32 − 15\\), which is \\(17\\).",
        "remediation": "Only four numbers are left for the others, and their smallest total is \\(10\\), so \\(32 − 10\\), which is \\(22\\)."
      }
    ]
  },
  {
    "itemId": "d18",
    "order": 18,
    "cluster": "C6",
    "clusterName": "Synthesis of deduction and patterns",
    "question": "A pattern adds \\(6\\) each time and its first term is \\(6\\) or \\(11\\). B always tells the truth. What is the 4th term? Given: A says: The first term is \\(6\\). Given: B says: A is a liar.",
    "options": [
      {
        "text": "\\(24\\)",
        "correct": false,
        "feedback": "Chose \\(24\\). Believed A and used the first term \\(6\\), so \\(6 + 3 × 6 = 24\\). B tells the truth, so A is a liar and the first term is \\(11\\), giving \\(11 + 3 × 6 = 29\\).",
        "misconceptionId": "G8-NTHRULE:d18-A"
      },
      {
        "text": "\\(35\\)",
        "correct": false,
        "feedback": "Chose \\(35\\). Added \\(6\\) four times from \\(11\\), \\(11 + 4 × 6 = 35\\), which is the 5th term. The 4th term needs only three additions: \\(11 + 18 = 29\\).",
        "misconceptionId": "G8-WRONGOP:d18-B"
      },
      {
        "text": "\\(29\\)",
        "correct": true,
        "feedback": "Correct. B tells the truth, so A is a liar and the first term is not \\(6\\). It is \\(11\\), and the 4th term is \\(11 + 3 × 6 = 29\\)."
      },
      {
        "text": "\\(23\\)",
        "correct": false,
        "feedback": "Chose \\(23\\). Stopped one term early, \\(11 + 2 × 6 = 23\\), which is the 3rd term. The 4th term adds \\(6\\) once more: \\(23 + 6 = 29\\).",
        "misconceptionId": "G8-WRONGOP:d18-D"
      }
    ],
    "backward": "Earlier in this chapter statement puzzles and arithmetic patterns were each met; Stage 9 Chapter 9 covers term-to-term rules and the nth term of a linear pattern; extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers deduction.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-NTHRULE:d18-A",
        "description": "Chose \\(24\\)",
        "rootCause": "Nth Rule Built Wrongly (Starting Value Missed) — Believed A and used the first term \\(6\\), so \\(6 + 3 × 6 = 24\\).",
        "remediation": "B tells the truth, so A is a liar and the first term is \\(11\\), giving \\(11 + 3 × 6 = 29\\)."
      },
      {
        "misconceptionId": "G8-WRONGOP:d18-B",
        "description": "Chose \\(35\\)",
        "rootCause": "Wrong Operation Substituted — Added \\(6\\) four times from \\(11\\), \\(11 + 4 × 6 = 35\\), which is the 5th term.",
        "remediation": "The 4th term needs only three additions: \\(11 + 18 = 29\\)."
      },
      {
        "misconceptionId": "G8-WRONGOP:d18-D",
        "description": "Chose \\(23\\)",
        "rootCause": "Wrong Operation Substituted — Stopped one term early, \\(11 + 2 × 6 = 23\\), which is the 3rd term.",
        "remediation": "The 4th term adds \\(6\\) once more: \\(23 + 6 = 29\\)."
      }
    ]
  },
  {
    "itemId": "d19",
    "order": 19,
    "cluster": "C1",
    "clusterName": "Statement puzzles",
    "question": "A bag holds red and blue counters. Exactly one of the four statements is false. Which statement is false? Given: Statement P: There are \\(8\\) red counters. Given: Statement Q: There are \\(15\\) counters in all. Given: Statement R: There are \\(5\\) blue counters. Given: Statement S: There are \\(3\\) more red counters than blue counters.",
    "options": [
      {
        "text": "Statement P",
        "correct": false,
        "feedback": "Chose Statement P. Picked the statement that sounds most suspicious without testing it. With \\(8\\) red and \\(5\\) blue, statement S holds (\\(8\\) is \\(3\\) more than \\(5\\)), so P agrees with the other statements.",
        "misconceptionId": "G8-INCOMPLETE:d19-A"
      },
      {
        "text": "Statement Q",
        "correct": true,
        "feedback": "Correct. P, R and S fit \\(8\\) red and \\(5\\) blue, because \\(8\\) is \\(3\\) more than \\(5\\). But \\(8\\) red and \\(5\\) blue are \\(13\\) counters, not \\(15\\), so Q is the false statement."
      },
      {
        "text": "Statement R",
        "correct": false,
        "feedback": "Chose Statement R. Assumed P and Q were true, which gives \\(7\\) blue, so R looked false. Stopped there without checking S, which also fails when there are \\(7\\) blue. P, R and S agree, so Q is the false one.",
        "misconceptionId": "G8-INCOMPLETE:d19-C"
      },
      {
        "text": "Statement S",
        "correct": false,
        "feedback": "Chose Statement S. Read \"\\(3\\) more red counters than blue\" as \"\\(3\\) red counters\", which clashes with the \\(8\\) red. The statement means the red count is \\(3\\) above the blue count, and \\(8\\) is \\(3\\) above \\(5\\), so S is true and Q is false.",
        "misconceptionId": "G8-CLUEREV:d19-D"
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers puzzles with exactly one false statement.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-INCOMPLETE:d19-A",
        "description": "Chose Statement P",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Picked the statement that sounds most suspicious without testing it.",
        "remediation": "With \\(8\\) red and \\(5\\) blue, statement S holds (\\(8\\) is \\(3\\) more than \\(5\\)), so P agrees with the other statements."
      },
      {
        "misconceptionId": "G8-INCOMPLETE:d19-C",
        "description": "Chose Statement R",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Assumed P and Q were true, which gives \\(7\\) blue, so R looked false.",
        "remediation": "Stopped there without checking S, which also fails when there are \\(7\\) blue. P, R and S agree, so Q is the false one."
      },
      {
        "misconceptionId": "G8-CLUEREV:d19-D",
        "description": "Chose Statement S",
        "rootCause": "Clue Reversed or Left Out (Deduction) — Read \"\\(3\\) more red counters than blue\" as \"\\(3\\) red counters\", which clashes with the \\(8\\) red.",
        "remediation": "The statement means the red count is \\(3\\) above the blue count, and \\(8\\) is \\(3\\) above \\(5\\), so S is true and Q is false."
      }
    ]
  },
  {
    "itemId": "d20",
    "order": 20,
    "cluster": "C2",
    "clusterName": "Conditionals and counterexamples",
    "question": "Which number shows that the claim is false? Given: If a number is a multiple of \\(5\\), then it is even.",
    "options": [
      {
        "text": "\\(25\\)",
        "correct": true,
        "feedback": "Correct. \\(25 = 5 × 5\\) is a multiple of \\(5\\), and \\(25\\) is odd, so the if part holds and the then part fails."
      },
      {
        "text": "\\(9\\)",
        "correct": false,
        "feedback": "Chose \\(9\\). Picked an odd number, which breaks the then part, but \\(9\\) is not a multiple of \\(5\\), so the if part fails and the claim says nothing about \\(9\\).",
        "misconceptionId": "G8-MUSTMAY:d20-B"
      },
      {
        "text": "\\(20\\)",
        "correct": false,
        "feedback": "Chose \\(20\\). Picked a multiple of \\(5\\) for which the claim holds, since \\(20\\) is also even; one number that agrees with a claim cannot show that it is false.",
        "misconceptionId": "G8-COUNTEREX:d20-C"
      },
      {
        "text": "\\(12\\)",
        "correct": false,
        "feedback": "Chose \\(12\\). Picked a number that is not a multiple of \\(5\\), so the if part fails; such a number cannot show that the claim is false.",
        "misconceptionId": "G8-COUNTEREX:d20-D"
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers a counterexample to a claim about numbers.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-MUSTMAY:d20-B",
        "description": "Chose \\(9\\)",
        "rootCause": "Possible Case Taken as Certain, Without Checking (Must Be True) — Picked an odd number, which breaks the then part, but \\(9\\) is not a multiple of \\(5\\), so the if part fails and the claim says nothing about \\(9\\).",
        "remediation": "A statement must be true only if every case that fits the facts makes it true. If one allowed case breaks it, it only may be true."
      },
      {
        "misconceptionId": "G8-COUNTEREX:d20-C",
        "description": "Chose \\(20\\)",
        "rootCause": "Claim Accepted Without Checking It — Picked a multiple of \\(5\\) for which the claim holds, since \\(20\\) is also even; one number that agrees with a claim cannot show that it is false.",
        "remediation": "To show a claim is wrong, find one number that fits the start of the claim but breaks the end of it."
      },
      {
        "misconceptionId": "G8-COUNTEREX:d20-D",
        "description": "Chose \\(12\\)",
        "rootCause": "Claim Accepted Without Checking It — Picked a number that is not a multiple of \\(5\\), so the if part fails; such a number cannot show that the claim is false.",
        "remediation": "To show a claim is wrong, find one number that fits the start of the claim but breaks the end of it."
      }
    ]
  },
  {
    "itemId": "d21",
    "order": 21,
    "cluster": "C3",
    "clusterName": "Ordering, grids and tables",
    "question": "Four pupils A, B, C and D each give one talk, at \\(9\\), \\(10\\), \\(11\\) or \\(12\\) o'clock, one talk at each time. Who talks at \\(10\\)? Given: A does not talk at \\(9\\) or \\(10\\). Given: A talks before C. Given: D does not talk at \\(9\\).",
    "options": [
      {
        "text": "A",
        "correct": false,
        "feedback": "Chose A. Left out the clue about A, so A looked free to take \\(10\\). A does not talk at \\(9\\) or \\(10\\), so A talks at \\(11\\) and C at \\(12\\), and D takes \\(10\\).",
        "misconceptionId": "G8-CLUEREV:d21-A"
      },
      {
        "text": "B",
        "correct": false,
        "feedback": "Chose B. Read \"D does not talk at \\(9\\)\" as \"D talks at \\(9\\)\", which leaves \\(10\\) for B. D does not talk at \\(9\\), and A and C use \\(11\\) and \\(12\\), so D talks at \\(10\\).",
        "misconceptionId": "G8-CLUEREV:d21-B"
      },
      {
        "text": "D",
        "correct": true,
        "feedback": "Correct. A talks at \\(11\\) because A is not at \\(9\\) or \\(10\\) and is before C, and C talks at \\(12\\). D does not talk at \\(9\\), so D talks at \\(10\\) and B at \\(9\\)."
      },
      {
        "text": "C",
        "correct": false,
        "feedback": "Chose C. Read \"A talks before C\" the wrong way round, so C was placed at \\(10\\). A does not talk at \\(9\\) or \\(10\\), so A talks at \\(11\\) and C at \\(12\\).",
        "misconceptionId": "G8-CLUEREV:d21-D"
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers scheduling by elimination.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-CLUEREV:d21-A",
        "description": "Chose A",
        "rootCause": "Clue Reversed or Left Out (Deduction) — Left out the clue about A, so A looked free to take \\(10\\).",
        "remediation": "A does not talk at \\(9\\) or \\(10\\), so A talks at \\(11\\) and C at \\(12\\), and D takes \\(10\\)."
      },
      {
        "misconceptionId": "G8-CLUEREV:d21-B",
        "description": "Chose B",
        "rootCause": "Clue Reversed or Left Out (Deduction) — Read \"D does not talk at \\(9\\)\" as \"D talks at \\(9\\)\", which leaves \\(10\\) for B.",
        "remediation": "D does not talk at \\(9\\), and A and C use \\(11\\) and \\(12\\), so D talks at \\(10\\)."
      },
      {
        "misconceptionId": "G8-CLUEREV:d21-D",
        "description": "Chose C",
        "rootCause": "Clue Reversed or Left Out (Deduction) — Read \"A talks before C\" the wrong way round, so C was placed at \\(10\\).",
        "remediation": "A does not talk at \\(9\\) or \\(10\\), so A talks at \\(11\\) and C at \\(12\\)."
      }
    ]
  },
  {
    "itemId": "d22",
    "order": 22,
    "cluster": "C4",
    "clusterName": "Patterns and sequences",
    "question": "A monitor hands out \\(1\\) sheet on day \\(1\\), \\(2\\) sheets on day \\(2\\), and so on to \\(30\\) sheets on day \\(30\\). What is the total number of sheets?",
    "options": [
      {
        "text": "\\(930\\)",
        "correct": false,
        "feedback": "Chose \\(930\\). Multiplied \\(30 × 31 = 930\\), which is twice the total because it adds the list forwards and then backwards. Half of it is \\(15 × 31 = 465\\).",
        "misconceptionId": "G8-CLUEREV:d22-A"
      },
      {
        "text": "\\(450\\)",
        "correct": false,
        "feedback": "Chose \\(450\\). Halved \\(30 × 30 = 900\\) to get \\(450\\), using \\(30\\) in place of the pair total. Each pair is \\(1 + 30\\), which is \\(31\\), so \\(15 × 31 = 465\\).",
        "misconceptionId": "G8-PAIRS:d22-B"
      },
      {
        "text": "\\(435\\)",
        "correct": false,
        "feedback": "Chose \\(435\\). Added the numbers from \\(1\\) to \\(29\\) only, \\(29 × 30 ÷ 2 = 435\\), which leaves out day \\(30\\). Day \\(30\\) adds \\(30\\) more, so \\(435 + 30\\), which is \\(465\\).",
        "misconceptionId": "G8-INCOMPLETE:d22-C"
      },
      {
        "text": "\\(465\\)",
        "correct": true,
        "feedback": "Correct. The first and last numbers make \\(1 + 30\\), which is \\(31\\), and the \\(30\\) numbers form \\(15\\) such pairs, so \\(15 × 31 = 465\\)."
      }
    ],
    "backward": "Stage 9 Chapter 9 covers using the nth term to find the last number of a run; extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers summing a run of numbers by pairing.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-CLUEREV:d22-A",
        "description": "Chose \\(930\\)",
        "rootCause": "Clue Reversed or Left Out (Deduction) — Multiplied \\(30 × 31 = 930\\), which is twice the total because it adds the list forwards and then backwards.",
        "remediation": "Half of it is \\(15 × 31 = 465\\)."
      },
      {
        "misconceptionId": "G8-PAIRS:d22-B",
        "description": "Chose \\(450\\)",
        "rootCause": "Adding in a Good Order Not Used (Method Choice) — Halved \\(30 × 30 = 900\\) to get \\(450\\), using \\(30\\) in place of the pair total.",
        "remediation": "Each pair is \\(1 + 30\\), which is \\(31\\), so \\(15 × 31 = 465\\)."
      },
      {
        "misconceptionId": "G8-INCOMPLETE:d22-C",
        "description": "Chose \\(435\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Added the numbers from \\(1\\) to \\(29\\) only, \\(29 × 30 ÷ 2 = 435\\), which leaves out day \\(30\\).",
        "remediation": "Day \\(30\\) adds \\(30\\) more, so \\(435 + 30\\), which is \\(465\\)."
      }
    ]
  },
  {
    "itemId": "d23",
    "order": 23,
    "cluster": "C5",
    "clusterName": "Extremal and invariant reasoning",
    "question": "A drawer holds \\(6\\) white, \\(5\\) black and \\(3\\) grey socks. How many socks must be taken in the dark to be sure of two of the same colour?",
    "options": [
      {
        "text": "\\(4\\)",
        "correct": true,
        "feedback": "Correct. The worst case takes one sock of each colour, which is \\(3\\) socks with no pair. The next sock must match one of them, so \\(3 + 1\\), which is \\(4\\)."
      },
      {
        "text": "\\(2\\)",
        "correct": false,
        "feedback": "Chose \\(2\\). Counted the \\(2\\) socks that make the pair, but the first two taken can be different colours. The worst case is one of each colour, \\(3\\) socks, and one more makes \\(4\\).",
        "misconceptionId": "G8-COUNT:d23-B"
      },
      {
        "text": "\\(3\\)",
        "correct": false,
        "feedback": "Chose \\(3\\). Counted one sock of each colour, \\(3\\) socks, and stopped, but those \\(3\\) can still all be different. One more sock must match, so \\(4\\).",
        "misconceptionId": "G8-COUNT:d23-C"
      },
      {
        "text": "\\(7\\)",
        "correct": false,
        "feedback": "Chose \\(7\\). Took the largest colour, \\(6\\), and added \\(1\\), but only \\(3\\) colours exist, so \\(3\\) socks can all be different. One more makes \\(4\\).",
        "misconceptionId": "G8-INCOMPLETE:d23-D"
      }
    ],
    "backward": "Grade \\(8\\) Chapter E1, listing a small case systematically; the fewest picks that guarantee a result is extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers worst-case reasoning.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-COUNT:d23-B",
        "description": "Chose \\(2\\)",
        "rootCause": "Counting Off-By-One — Counted the \\(2\\) socks that make the pair, but the first two taken can be different colours.",
        "remediation": "The worst case is one of each colour, \\(3\\) socks, and one more makes \\(4\\)."
      },
      {
        "misconceptionId": "G8-COUNT:d23-C",
        "description": "Chose \\(3\\)",
        "rootCause": "Counting Off-By-One — Counted one sock of each colour, \\(3\\) socks, and stopped, but those \\(3\\) can still all be different.",
        "remediation": "One more sock must match, so \\(4\\)."
      },
      {
        "misconceptionId": "G8-INCOMPLETE:d23-D",
        "description": "Chose \\(7\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Took the largest colour, \\(6\\), and added \\(1\\), but only \\(3\\) colours exist, so \\(3\\) socks can all be different.",
        "remediation": "One more makes \\(4\\)."
      }
    ]
  },
  {
    "itemId": "d24",
    "order": 24,
    "cluster": "C6",
    "clusterName": "Synthesis of deduction and patterns",
    "question": "Scores are whole numbers up to \\(20\\). B always tells the truth. What is the greatest score A could have? Given: A says: I scored at least \\(18\\). Given: B says: A is a liar.",
    "options": [
      {
        "text": "\\(18\\)",
        "correct": false,
        "feedback": "Chose \\(18\\). Gave the boundary of the false statement, \\(18\\). A liar did not score at least \\(18\\), so the scores \\(18\\) and above are out and the greatest score is \\(17\\).",
        "misconceptionId": "G8-COUNTEREX:d24-A"
      },
      {
        "text": "\\(17\\)",
        "correct": true,
        "feedback": "Correct. B tells the truth, so A is a liar and A did not score at least \\(18\\). A scored at most \\(17\\), so the greatest score is \\(17\\)."
      },
      {
        "text": "\\(16\\)",
        "correct": false,
        "feedback": "Chose \\(16\\). Read the opposite of at least \\(18\\) as less than \\(17\\), which stops at \\(16\\). Not at least \\(18\\) means \\(17\\) or fewer, so the greatest score is \\(17\\).",
        "misconceptionId": "G8-ATLEAST:d24-C"
      },
      {
        "text": "\\(0\\)",
        "correct": false,
        "feedback": "Chose \\(0\\). Gave the least score that fits, \\(0\\), instead of the greatest. B tells the truth that A is a liar, so A scored less than \\(18\\), and the greatest score is \\(17\\).",
        "misconceptionId": "G8-COMPARE:d24-D"
      }
    ],
    "backward": "Earlier in this chapter statement puzzles and a greatest-value bound were each met; extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers deduction and bounds.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-COUNTEREX:d24-A",
        "description": "Chose \\(18\\)",
        "rootCause": "Claim Accepted Without Checking It — Gave the boundary of the false statement, \\(18\\).",
        "remediation": "A liar did not score at least \\(18\\), so the scores \\(18\\) and above are out and the greatest score is \\(17\\)."
      },
      {
        "misconceptionId": "G8-ATLEAST:d24-C",
        "description": "Chose \\(16\\)",
        "rootCause": "Boundary Direction Flipped (At Least, At Most, Exactly) — Read the opposite of at least \\(18\\) as less than \\(17\\), which stops at \\(16\\).",
        "remediation": "Not at least \\(18\\) means \\(17\\) or fewer, so the greatest score is \\(17\\)."
      },
      {
        "misconceptionId": "G8-COMPARE:d24-D",
        "description": "Chose \\(0\\)",
        "rootCause": "Values Not Actually Compared — Gave the least score that fits, \\(0\\), instead of the greatest.",
        "remediation": "B tells the truth that A is a liar, so A scored less than \\(18\\), and the greatest score is \\(17\\)."
      }
    ]
  }
];

const recheckItems = [
  {
    "itemId": "r1",
    "order": 1,
    "cluster": "C1",
    "clusterName": "Statement puzzles",
    "question": "Four pupils each say where a key is: in the desk, the bag, the shelf or the drawer. Exactly one pupil is lying. Which pupil is lying? Given: A says: The key is not in the desk. Given: B says: The key is in neither the shelf nor the drawer. Given: C says: The key is in the bag. Given: D says: The key is in the shelf.",
    "options": [
      {
        "text": "A",
        "correct": false,
        "feedback": "Chose A. Marked A as lying because A never names the place where the key is. A true statement may only rule a place out, and the key is in the bag, which is not the desk.",
        "misconceptionId": "G8-INCOMPLETE:r1-A"
      },
      {
        "text": "B",
        "correct": false,
        "feedback": "Chose B. Found that B and D clash and picked B, the first of the pair, without deciding which of them is false. If D lies, the key is in the bag and B tells the truth.",
        "misconceptionId": "G8-INCOMPLETE:r1-B"
      },
      {
        "text": "C",
        "correct": false,
        "feedback": "Chose C. Called C the liar because C names one exact place, the boldest claim. But A and B also point to the bag, so C's claim fits the others and D is the pupil who lies.",
        "misconceptionId": "G8-COUNTEREX:r1-C"
      },
      {
        "text": "D",
        "correct": true,
        "feedback": "Correct. A, B and C all fit the bag: it is not in the desk, and it is in neither the shelf nor the drawer. So the key is in the bag, and D, who says the shelf, is lying."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the one false statement among four.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-INCOMPLETE:r1-A",
        "description": "Chose A",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Marked A as lying because A never names the place where the key is.",
        "remediation": "A true statement may only rule a place out, and the key is in the bag, which is not the desk."
      },
      {
        "misconceptionId": "G8-INCOMPLETE:r1-B",
        "description": "Chose B",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Found that B and D clash and picked B, the first of the pair, without deciding which of them is false.",
        "remediation": "If D lies, the key is in the bag and B tells the truth."
      },
      {
        "misconceptionId": "G8-COUNTEREX:r1-C",
        "description": "Chose C",
        "rootCause": "Claim Accepted Without Checking It — Called C the liar because C names one exact place, the boldest claim.",
        "remediation": "But A and B also point to the bag, so C's claim fits the others and D is the pupil who lies."
      }
    ]
  },
  {
    "itemId": "r2",
    "order": 2,
    "cluster": "C2",
    "clusterName": "Conditionals and counterexamples",
    "question": "The number \\(21\\) shows that exactly one of these claims is false. Which claim is it?",
    "options": [
      {
        "text": "If a number is not a multiple of \\(3\\), then it is not a multiple of \\(6\\)",
        "correct": false,
        "feedback": "Chose If a number is not a multiple of \\(3\\), then it is not a multiple of \\(6\\). Made both parts negative but left them in their places, which gives the inverse; \\(21\\) is a multiple of \\(3\\), so the if part of this claim fails and \\(21\\) does not disprove it.",
        "misconceptionId": "G8-OVERLAP:r2-A"
      },
      {
        "text": "If a number is a multiple of \\(3\\), then it is a multiple of \\(6\\)",
        "correct": true,
        "feedback": "Correct. \\(21\\) is a multiple of \\(3\\), since \\(3 × 7 = 21\\), so the if part holds; \\(21\\) is not a multiple of \\(6\\), since \\(6 × 3 = 18\\) and \\(6 × 4 = 24\\), so the then part fails."
      },
      {
        "text": "If a number is a multiple of \\(6\\), then it is a multiple of \\(3\\)",
        "correct": false,
        "feedback": "Chose If a number is a multiple of \\(6\\), then it is a multiple of \\(3\\). Read the claim backwards and took its converse for the same claim; \\(21\\) is not a multiple of \\(6\\), so the if part of this claim fails and \\(21\\) says nothing about it.",
        "misconceptionId": "G8-MUSTMAY:r2-C"
      },
      {
        "text": "If a number is a multiple of \\(21\\), then it is a multiple of \\(7\\)",
        "correct": false,
        "feedback": "Chose If a number is a multiple of \\(21\\), then it is a multiple of \\(7\\). Tested a number that fits the claim, since \\(21\\) is a multiple of \\(21\\) and of \\(7\\); a number that agrees with a claim cannot disprove it.",
        "misconceptionId": "G8-COUNTEREX:r2-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding a counterexample to a claim about numbers.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-OVERLAP:r2-A",
        "description": "Chose If a number is not a multiple of \\(3\\), then it is not a multiple of \\(6\\)",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Made both parts negative but left them in their places, which gives the inverse; \\(21\\) is a multiple of \\(3\\), so the if part of this claim fails and \\(21\\) does not disprove it.",
        "remediation": "Adding two set totals counts the overlap twice: take it off once for \"at least one\", twice for \"exactly one\". Neither = total − at least one."
      },
      {
        "misconceptionId": "G8-MUSTMAY:r2-C",
        "description": "Chose If a number is a multiple of \\(6\\), then it is a multiple of \\(3\\)",
        "rootCause": "Possible Case Taken as Certain, Without Checking (Must Be True) — Read the claim backwards and took its converse for the same claim; \\(21\\) is not a multiple of \\(6\\), so the if part of this claim fails and \\(21\\) says nothing about it.",
        "remediation": "A statement must be true only if every case that fits the facts makes it true. If one allowed case breaks it, it only may be true."
      },
      {
        "misconceptionId": "G8-COUNTEREX:r2-D",
        "description": "Chose If a number is a multiple of \\(21\\), then it is a multiple of \\(7\\)",
        "rootCause": "Claim Accepted Without Checking It — Tested a number that fits the claim, since \\(21\\) is a multiple of \\(21\\) and of \\(7\\); a number that agrees with a claim cannot disprove it.",
        "remediation": "To show a claim is wrong, find one number that fits the start of the claim but breaks the end of it."
      }
    ]
  },
  {
    "itemId": "r3",
    "order": 3,
    "cluster": "C3",
    "clusterName": "Ordering, grids and tables",
    "question": "Four vans A, B, C and D park in bays \\(1\\), \\(2\\), \\(3\\) and \\(4\\) along a wall, one van in each bay. Which bay does van D use? Given: B parks in an odd bay. Given: B does not park in bay \\(3\\). Given: D does not park in bay \\(4\\). Given: C does not park next to D.",
    "options": [
      {
        "text": "Bay \\(2\\)",
        "correct": true,
        "feedback": "Correct. B has bay \\(1\\), because it is odd and not \\(3\\). C and D are not next to each other, so they use bays \\(2\\) and \\(4\\), and D is not in \\(4\\), so D has bay \\(2\\)."
      },
      {
        "text": "Bay \\(1\\)",
        "correct": false,
        "feedback": "Chose Bay \\(1\\). Left out the clue that B parks in an odd bay, so D looked free to take bay \\(1\\). B parks in an odd bay other than \\(3\\), so B has bay \\(1\\) and D has bay \\(2\\).",
        "misconceptionId": "G8-CLUEREV:r3-B"
      },
      {
        "text": "Bay \\(3\\)",
        "correct": false,
        "feedback": "Chose Bay \\(3\\). Read \"C does not park next to D\" as \"C parks somewhere before D\", which put D in bay \\(3\\). C and D cannot be neighbours, so they use bays \\(2\\) and \\(4\\), and D has bay \\(2\\).",
        "misconceptionId": "G8-CLUEREV:r3-C"
      },
      {
        "text": "Bay \\(4\\)",
        "correct": false,
        "feedback": "Chose Bay \\(4\\). Read \"D does not park in bay \\(4\\)\" as \"D parks in bay \\(4\\)\". The clue rules bay \\(4\\) out for D, so with C in bay \\(4\\), D has bay \\(2\\).",
        "misconceptionId": "G8-CLUEREV:r3-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for scheduling by elimination.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-CLUEREV:r3-B",
        "description": "Chose Bay \\(1\\)",
        "rootCause": "Clue Reversed or Left Out (Deduction) — Left out the clue that B parks in an odd bay, so D looked free to take bay \\(1\\).",
        "remediation": "B parks in an odd bay other than \\(3\\), so B has bay \\(1\\) and D has bay \\(2\\)."
      },
      {
        "misconceptionId": "G8-CLUEREV:r3-C",
        "description": "Chose Bay \\(3\\)",
        "rootCause": "Clue Reversed or Left Out (Deduction) — Read \"C does not park next to D\" as \"C parks somewhere before D\", which put D in bay \\(3\\).",
        "remediation": "C and D cannot be neighbours, so they use bays \\(2\\) and \\(4\\), and D has bay \\(2\\)."
      },
      {
        "misconceptionId": "G8-CLUEREV:r3-D",
        "description": "Chose Bay \\(4\\)",
        "rootCause": "Clue Reversed or Left Out (Deduction) — Read \"D does not park in bay \\(4\\)\" as \"D parks in bay \\(4\\)\".",
        "remediation": "The clue rules bay \\(4\\) out for D, so with C in bay \\(4\\), D has bay \\(2\\)."
      }
    ]
  },
  {
    "itemId": "r4",
    "order": 4,
    "cluster": "C4",
    "clusterName": "Patterns and sequences",
    "question": "A path has \\(21\\) stones numbered from \\(5\\) to \\(25\\). Each stone gets as many painted dots as its number. How many dots are painted altogether?",
    "options": [
      {
        "text": "\\(325\\)",
        "correct": false,
        "feedback": "Chose \\(325\\). Added every number from \\(1\\) to \\(25\\), \\(25 × 26 ÷ 2 = 325\\), though the run starts at \\(5\\). Taking away \\(1 + 2 + 3 + 4\\), which is \\(10\\), leaves \\(325 − 10\\), which is \\(315\\).",
        "misconceptionId": "G8-GRADIENT:r4-A"
      },
      {
        "text": "\\(300\\)",
        "correct": false,
        "feedback": "Chose \\(300\\). Counted \\(20\\) numbers \\((25 − 5)\\) instead of \\(21\\), so \\(20 × 30 ÷ 2 = 300\\). Both ends are included, which makes \\(21\\) numbers, and \\(21 × 30 ÷ 2 = 315\\).",
        "misconceptionId": "G8-COUNT:r4-B"
      },
      {
        "text": "\\(315\\)",
        "correct": true,
        "feedback": "Correct. The first and last numbers make \\(5 + 25\\), which is \\(30\\), and \\(21\\) numbers give \\(21 × 30 ÷ 2 = 315\\)."
      },
      {
        "text": "\\(630\\)",
        "correct": false,
        "feedback": "Chose \\(630\\). Multiplied the \\(21\\) numbers by the pair total, \\(21 × 30 = 630\\), and did not halve. Each pair total covers two numbers, so \\(21 × 30 ÷ 2 = 315\\).",
        "misconceptionId": "G8-PAIRS:r4-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for adding a run of numbers by pairing the first and last.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-GRADIENT:r4-A",
        "description": "Chose \\(325\\)",
        "rootCause": "Gradient of a Graph Misread — Added every number from \\(1\\) to \\(25\\), \\(25 × 26 ÷ 2 = 325\\), though the run starts at \\(5\\).",
        "remediation": "Taking away \\(1 + 2 + 3 + 4\\), which is \\(10\\), leaves \\(325 − 10\\), which is \\(315\\)."
      },
      {
        "misconceptionId": "G8-COUNT:r4-B",
        "description": "Chose \\(300\\)",
        "rootCause": "Counting Off-By-One — Counted \\(20\\) numbers \\((25 − 5)\\) instead of \\(21\\), so \\(20 × 30 ÷ 2 = 300\\).",
        "remediation": "Both ends are included, which makes \\(21\\) numbers, and \\(21 × 30 ÷ 2 = 315\\)."
      },
      {
        "misconceptionId": "G8-PAIRS:r4-D",
        "description": "Chose \\(630\\)",
        "rootCause": "Adding in a Good Order Not Used (Method Choice) — Multiplied the \\(21\\) numbers by the pair total, \\(21 × 30 = 630\\), and did not halve.",
        "remediation": "Each pair total covers two numbers, so \\(21 × 30 ÷ 2 = 315\\)."
      }
    ]
  },
  {
    "itemId": "r5",
    "order": 5,
    "cluster": "C5",
    "clusterName": "Extremal and invariant reasoning",
    "question": "A bag holds \\(9\\) red, \\(8\\) blue, \\(7\\) green, \\(6\\) yellow and \\(5\\) white counters. How many must be taken, unseen, to be sure of four of one colour?",
    "options": [
      {
        "text": "\\(15\\)",
        "correct": false,
        "feedback": "Chose \\(15\\). Took \\(3\\) of each of the \\(5\\) colours, \\(3 × 5 = 15\\), and stopped, but those \\(15\\) still have no four of a colour. One more counter must make four, so \\(16\\).",
        "misconceptionId": "G8-SOLVEEND:r5-A"
      },
      {
        "text": "\\(16\\)",
        "correct": true,
        "feedback": "Correct. The worst case takes \\(3\\) of each of the \\(5\\) colours, \\(3 × 5 = 15\\), with no four of a colour. The next counter must make four of one colour, so \\(15 + 1\\), which is \\(16\\)."
      },
      {
        "text": "\\(20\\)",
        "correct": false,
        "feedback": "Chose \\(20\\). Took \\(4\\) of each of the \\(5\\) colours, \\(4 × 5 = 20\\), but four of one colour is already the goal. The worst case has only \\(3\\) of each colour, so \\(15\\) counters, and one more makes \\(16\\).",
        "misconceptionId": "G8-REPEATRULE:r5-C"
      },
      {
        "text": "\\(13\\)",
        "correct": false,
        "feedback": "Chose \\(13\\). Counted only \\(4\\) colours, \\(3 × 4 = 12\\), and added \\(1\\) to get \\(13\\), but the bag has \\(5\\) colours. The worst case takes \\(3\\) of each of the \\(5\\), which is \\(15\\), and one more makes \\(16\\).",
        "misconceptionId": "G8-COUNT:r5-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the fewest picks that guarantee a result.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-SOLVEEND:r5-A",
        "description": "Chose \\(15\\)",
        "rootCause": "Equation Solving Stopped Early (Last Step Skipped) — Took \\(3\\) of each of the \\(5\\) colours, \\(3 × 5 = 15\\), and stopped, but those \\(15\\) still have no four of a colour.",
        "remediation": "One more counter must make four, so \\(16\\)."
      },
      {
        "misconceptionId": "G8-REPEATRULE:r5-C",
        "description": "Chose \\(20\\)",
        "rootCause": "Repetition Rule Misapplied (Choices Used Twice) — Took \\(4\\) of each of the \\(5\\) colours, \\(4 × 5 = 20\\), but four of one colour is already the goal.",
        "remediation": "The worst case has only \\(3\\) of each colour, so \\(15\\) counters, and one more makes \\(16\\)."
      },
      {
        "misconceptionId": "G8-COUNT:r5-D",
        "description": "Chose \\(13\\)",
        "rootCause": "Counting Off-By-One — Counted only \\(4\\) colours, \\(3 × 4 = 12\\), and added \\(1\\) to get \\(13\\), but the bag has \\(5\\) colours.",
        "remediation": "The worst case takes \\(3\\) of each of the \\(5\\), which is \\(15\\), and one more makes \\(16\\)."
      }
    ]
  },
  {
    "itemId": "r6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Synthesis of deduction and patterns",
    "question": "B always lies. What is the least number of stickers A could have? Given: A says: I have fewer than \\(101\\) stickers. Given: B says: A tells the truth.",
    "options": [
      {
        "text": "\\(100\\)",
        "correct": false,
        "feedback": "Chose \\(100\\). Believed A and gave the greatest number A could have, \\(100\\). B always lies, so A is a liar and has at least \\(101\\), which makes the least \\(101\\).",
        "misconceptionId": "G8-COMPARE:r6-A"
      },
      {
        "text": "\\(102\\)",
        "correct": false,
        "feedback": "Chose \\(102\\). Read the opposite of fewer than \\(101\\) as more than \\(101\\), which starts at \\(102\\). Not fewer than \\(101\\) means \\(101\\) or more, so the least is \\(101\\).",
        "misconceptionId": "G8-WRONGOP:r6-B"
      },
      {
        "text": "\\(0\\)",
        "correct": false,
        "feedback": "Chose \\(0\\). Took the words of B as true, so A tells the truth and has fewer than \\(101\\) stickers, and the least is \\(0\\). B always lies, so A is a liar and the least is \\(101\\).",
        "misconceptionId": "G8-COMPARE:r6-C"
      },
      {
        "text": "\\(101\\)",
        "correct": true,
        "feedback": "Correct. B always lies, so A does not tell the truth. A is a liar, so A does not have fewer than \\(101\\) stickers and has at least \\(101\\). The least is \\(101\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for statements that fix a liar and then a bound on a count.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-COMPARE:r6-A",
        "description": "Chose \\(100\\)",
        "rootCause": "Values Not Actually Compared — Believed A and gave the greatest number A could have, \\(100\\).",
        "remediation": "B always lies, so A is a liar and has at least \\(101\\), which makes the least \\(101\\)."
      },
      {
        "misconceptionId": "G8-WRONGOP:r6-B",
        "description": "Chose \\(102\\)",
        "rootCause": "Wrong Operation Substituted — Read the opposite of fewer than \\(101\\) as more than \\(101\\), which starts at \\(102\\).",
        "remediation": "Not fewer than \\(101\\) means \\(101\\) or more, so the least is \\(101\\)."
      },
      {
        "misconceptionId": "G8-COMPARE:r6-C",
        "description": "Chose \\(0\\)",
        "rootCause": "Values Not Actually Compared — Took the words of B as true, so A tells the truth and has fewer than \\(101\\) stickers, and the least is \\(0\\).",
        "remediation": "B always lies, so A is a liar and the least is \\(101\\)."
      }
    ]
  },
  {
    "itemId": "r7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Statement puzzles",
    "question": "One of four pupils A, B, C and D took the last biscuit. Exactly one of the three notes is true. Who took the biscuit? Given: Note \\(1\\): It was not B. Given: Note \\(2\\): It was B or C. Given: Note \\(3\\): It was neither A nor C.",
    "options": [
      {
        "text": "B",
        "correct": false,
        "feedback": "Chose B. Read \"It was not B\" as a hint that B did it, using a statement for its opposite. If B took it, Notes \\(2\\) and \\(3\\) are both true, so two notes are true.",
        "misconceptionId": "G8-CLUEREV:r7-A"
      },
      {
        "text": "D",
        "correct": false,
        "feedback": "Chose D. Took Notes \\(1\\) and \\(3\\) as both true, which leaves D. If D took it, Notes \\(1\\) and \\(3\\) are both true, so two notes are true and not exactly one.",
        "misconceptionId": "G8-OVERLAP:r7-B"
      },
      {
        "text": "A",
        "correct": true,
        "feedback": "Correct. Tried each pupil against the three notes. If A took it, only Note \\(1\\) is true, because Note \\(2\\) and Note \\(3\\) are false for A. So exactly one note is true, and A took it."
      },
      {
        "text": "C",
        "correct": false,
        "feedback": "Chose C. Checked Notes \\(2\\) and \\(3\\) only, where C makes exactly one true, and left out Note \\(1\\). If C took it, Notes \\(1\\) and \\(2\\) are both true, so two notes are true.",
        "misconceptionId": "G8-COMPLEMENT:r7-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for puzzles with exactly one true statement.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-CLUEREV:r7-A",
        "description": "Chose B",
        "rootCause": "Clue Reversed or Left Out (Deduction) — Read \"It was not B\" as a hint that B did it, using a statement for its opposite.",
        "remediation": "If B took it, Notes \\(2\\) and \\(3\\) are both true, so two notes are true."
      },
      {
        "misconceptionId": "G8-OVERLAP:r7-B",
        "description": "Chose D",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Took Notes \\(1\\) and \\(3\\) as both true, which leaves D.",
        "remediation": "If D took it, Notes \\(1\\) and \\(3\\) are both true, so two notes are true and not exactly one."
      },
      {
        "misconceptionId": "G8-COMPLEMENT:r7-D",
        "description": "Chose C",
        "rootCause": "Complement Count Given Instead of the Answer (All Minus None) — Checked Notes \\(2\\) and \\(3\\) only, where C makes exactly one true, and left out Note \\(1\\).",
        "remediation": "If C took it, Notes \\(1\\) and \\(2\\) are both true, so two notes are true."
      }
    ]
  },
  {
    "itemId": "r8",
    "order": 8,
    "cluster": "C2",
    "clusterName": "Conditionals and counterexamples",
    "question": "Which statement about passing the test and getting a badge is correct? Given: Every pupil with a badge passed the test. Given: Some pupils who passed the test have no badge.",
    "options": [
      {
        "text": "Passing is needed for a badge but is not enough, because every pupil with a badge passed and some who passed have no badge",
        "correct": true,
        "feedback": "Correct. The first fact says every pupil with a badge passed, so passing is needed. The second fact gives pupils who passed without a badge, so passing is not enough."
      },
      {
        "text": "Passing is enough for a badge, because one pupil who passed has a badge",
        "correct": false,
        "feedback": "Chose Passing is enough for a badge, because one pupil who passed has a badge. Took one pupil who passed and has a badge as proof that passing is enough; the second fact gives pupils who passed and have no badge, so passing does not guarantee a badge.",
        "misconceptionId": "G8-OTHER:r8-B"
      },
      {
        "text": "Passing is enough for a badge, because every pupil with a badge passed",
        "correct": false,
        "feedback": "Chose Passing is enough for a badge, because every pupil with a badge passed. Read the first fact backwards, as if it said that every pupil who passed has a badge; it only says that every pupil with a badge passed.",
        "misconceptionId": "G8-CLUEREV:r8-C"
      },
      {
        "text": "Passing is not needed for a badge, because some pupils who passed have no badge",
        "correct": false,
        "feedback": "Chose Passing is not needed for a badge, because some pupils who passed have no badge. Used the pupils who passed without a badge to deny that passing is needed; they only show that passing is not enough, and the first fact still makes passing needed for a badge.",
        "misconceptionId": "G8-INCOMPLETE:r8-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for necessary and sufficient conditions.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-OTHER:r8-B",
        "description": "Chose Passing is enough for a badge, because one pupil who passed has a badge",
        "rootCause": "Not Yet Grouped (Grade 8) — Took one pupil who passed and has a badge as proof that passing is enough; the second fact gives pupils who passed and have no badge, so passing does not guarantee a badge.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G8-CLUEREV:r8-C",
        "description": "Chose Passing is enough for a badge, because every pupil with a badge passed",
        "rootCause": "Clue Reversed or Left Out (Deduction) — Read the first fact backwards, as if it said that every pupil who passed has a badge; it only says that every pupil with a badge passed.",
        "remediation": "Use every clue, and read each comparison the right way round: \"A before B\" puts A first. Check the final answer against each clue."
      },
      {
        "misconceptionId": "G8-INCOMPLETE:r8-D",
        "description": "Chose Passing is not needed for a badge, because some pupils who passed have no badge",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Used the pupils who passed without a badge to deny that passing is needed; they only show that passing is not enough, and the first fact still makes passing needed for a badge.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "r9",
    "order": 9,
    "cluster": "C3",
    "clusterName": "Ordering, grids and tables",
    "question": "Seven friends shook hands, and every handshake was between two of them. The lists show how many hands each friend shook. How many handshakes were there? Given: A, B, C, D and E shook \\(6\\) hands each. Given: F and G shook \\(5\\) hands each.",
    "options": [
      {
        "text": "\\(40\\)",
        "correct": false,
        "feedback": "Chose \\(40\\). Added up the hands shaken, \\(6 + 6 + 6 + 6 + 6 + 5 + 5\\), which is \\(40\\), and gave that as the count. Every handshake was counted twice, so the count is \\(40 ÷ 2 = 20\\).",
        "misconceptionId": "G8-ORDERMATTERS:r9-A"
      },
      {
        "text": "\\(19\\)",
        "correct": false,
        "feedback": "Chose \\(19\\). Halved each friend's number and dropped the half, so \\(6\\) became \\(3\\) and \\(5\\) became \\(2\\), giving \\(19\\). The total is \\(40\\) hands, and \\(40 ÷ 2 = 20\\) handshakes.",
        "misconceptionId": "G8-PROBTOTAL:r9-B"
      },
      {
        "text": "\\(20\\)",
        "correct": true,
        "feedback": "Correct. The hands shaken add up to \\(6 + 6 + 6 + 6 + 6 + 5 + 5\\), which is \\(40\\). Each handshake uses two hands, so \\(40 ÷ 2 = 20\\) handshakes."
      },
      {
        "text": "\\(6\\)",
        "correct": false,
        "feedback": "Chose \\(6\\). Gave the number of hands one friend shook as the number of handshakes. All seven friends count, so \\(40\\) hands are shaken and \\(40 ÷ 2 = 20\\) handshakes.",
        "misconceptionId": "G8-OTHER:r9-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for counting handshakes from what each person did.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-ORDERMATTERS:r9-A",
        "description": "Chose \\(40\\)",
        "rootCause": "Pairs Counted in Both Orders (or Order Lost When It Matters) — Added up the hands shaken, \\(6 + 6 + 6 + 6 + 6 + 5 + 5\\), which is \\(40\\), and gave that as the count.",
        "remediation": "Every handshake was counted twice, so the count is \\(40 ÷ 2 = 20\\)."
      },
      {
        "misconceptionId": "G8-PROBTOTAL:r9-B",
        "description": "Chose \\(19\\)",
        "rootCause": "Probability Not Put Over All the Outcomes — Halved each friend's number and dropped the half, so \\(6\\) became \\(3\\) and \\(5\\) became \\(2\\), giving \\(19\\).",
        "remediation": "The total is \\(40\\) hands, and \\(40 ÷ 2 = 20\\) handshakes."
      },
      {
        "misconceptionId": "G8-OTHER:r9-D",
        "description": "Chose \\(6\\)",
        "rootCause": "Not Yet Grouped (Grade 8) — Gave the number of hands one friend shook as the number of handshakes.",
        "remediation": "All seven friends count, so \\(40\\) hands are shaken and \\(40 ÷ 2 = 20\\) handshakes."
      }
    ]
  },
  {
    "itemId": "r10",
    "order": 10,
    "cluster": "C4",
    "clusterName": "Patterns and sequences",
    "question": "A pattern multiplies by the same whole number each time. Its 2nd term is \\(15\\) and its 3rd term is \\(75\\). What is its 6th term?",
    "options": [
      {
        "text": "\\(1\\,875\\)",
        "correct": false,
        "feedback": "Chose \\(1\\,875\\). Stopped after the 5th term, \\(375 × 5 = 1\\,875\\), so the list was one term short. The 6th term is \\(1\\,875 × 5 = 9\\,375\\).",
        "misconceptionId": "G8-POSITION:r10-A"
      },
      {
        "text": "\\(9\\,375\\)",
        "correct": true,
        "feedback": "Correct. The multiplier is \\(75 ÷ 15 = 5\\). Then \\(75 × 5 = 375\\), \\(375 × 5 = 1\\,875\\) and \\(1\\,875 × 5 = 9\\,375\\)."
      },
      {
        "text": "\\(1\\,125\\)",
        "correct": false,
        "feedback": "Chose \\(1\\,125\\). Multiplied the 3rd term by \\(5 × 3 = 15\\), \\(75 × 15 = 1\\,125\\), as if three steps of times \\(5\\) were one step of times \\(15\\). Three steps give \\(75 × 5 × 5 × 5 = 9\\,375\\).",
        "misconceptionId": "G8-WRONGOP:r10-C"
      },
      {
        "text": "\\(90\\)",
        "correct": false,
        "feedback": "Chose \\(90\\). Added the multiplier \\(3\\) times, \\(75 + 3 × 5\\), which is \\(90\\), instead of multiplying. Each step multiplies by \\(5\\), so \\(75 × 5 × 5 × 5 = 9\\,375\\).",
        "misconceptionId": "G8-OPSWAP:r10-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding a term of a geometric pattern by multiplying.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-POSITION:r10-A",
        "description": "Chose \\(1\\,875\\)",
        "rootCause": "Position and Value Mixed Up (Nth Rule) — Stopped after the 5th term, \\(375 × 5 = 1\\,875\\), so the list was one term short.",
        "remediation": "The 6th term is \\(1\\,875 × 5 = 9\\,375\\)."
      },
      {
        "misconceptionId": "G8-WRONGOP:r10-C",
        "description": "Chose \\(1\\,125\\)",
        "rootCause": "Wrong Operation Substituted — Multiplied the 3rd term by \\(5 × 3 = 15\\), \\(75 × 15 = 1\\,125\\), as if three steps of times \\(5\\) were one step of times \\(15\\).",
        "remediation": "Three steps give \\(75 × 5 × 5 × 5 = 9\\,375\\)."
      },
      {
        "misconceptionId": "G8-OPSWAP:r10-D",
        "description": "Chose \\(90\\)",
        "rootCause": "Wrong Operation Substituted — Added the multiplier \\(3\\) times, \\(75 + 3 × 5\\), which is \\(90\\), instead of multiplying.",
        "remediation": "Each step multiplies by \\(5\\), so \\(75 × 5 × 5 × 5 = 9\\,375\\)."
      }
    ]
  },
  {
    "itemId": "r11",
    "order": 11,
    "cluster": "C5",
    "clusterName": "Extremal and invariant reasoning",
    "question": "Six different positive whole numbers have a largest of \\(31\\). What is the least that the six numbers can add up to?",
    "options": [
      {
        "text": "\\(41\\)",
        "correct": false,
        "feedback": "Chose \\(41\\). Let the other five be \\(0\\), \\(1\\), \\(2\\), \\(3\\) and \\(4\\), which total \\(10\\), so \\(31 + 10\\), which is \\(41\\), but \\(0\\) is not a positive whole number. The smallest five are \\(1\\) to \\(5\\), giving \\(31 + 15\\), which is \\(46\\).",
        "misconceptionId": "G8-NEGATIVE:r11-A"
      },
      {
        "text": "\\(15\\)",
        "correct": false,
        "feedback": "Chose \\(15\\). Added only the five smallest numbers, \\(1 + 2 + 3 + 4 + 5\\), which is \\(15\\), and left out the largest. The total of all six is \\(31 + 15\\), which is \\(46\\).",
        "misconceptionId": "G8-INCOMPLETE:r11-B"
      },
      {
        "text": "\\(171\\)",
        "correct": false,
        "feedback": "Chose \\(171\\). Added the six consecutive numbers from \\(26\\) to \\(31\\), which is \\(171\\), but that is the greatest total, not the least. For the least total the other five are \\(1\\) to \\(5\\), so the total is \\(46\\).",
        "misconceptionId": "G8-BOUNDS:r11-C"
      },
      {
        "text": "\\(46\\)",
        "correct": true,
        "feedback": "Correct. The other five must be different positive whole numbers, and their smallest total is \\(1 + 2 + 3 + 4 + 5\\), which is \\(15\\). Adding the largest, \\(31 + 15\\), which is \\(46\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding a greatest or least value from the smallest allowed other numbers.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-NEGATIVE:r11-A",
        "description": "Chose \\(41\\)",
        "rootCause": "Negative Number Error (Temperature) — Let the other five be \\(0\\), \\(1\\), \\(2\\), \\(3\\) and \\(4\\), which total \\(10\\), so \\(31 + 10\\), which is \\(41\\), but \\(0\\) is not a positive whole number.",
        "remediation": "The smallest five are \\(1\\) to \\(5\\), giving \\(31 + 15\\), which is \\(46\\)."
      },
      {
        "misconceptionId": "G8-INCOMPLETE:r11-B",
        "description": "Chose \\(15\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Added only the five smallest numbers, \\(1 + 2 + 3 + 4 + 5\\), which is \\(15\\), and left out the largest.",
        "remediation": "The total of all six is \\(31 + 15\\), which is \\(46\\)."
      },
      {
        "misconceptionId": "G8-BOUNDS:r11-C",
        "description": "Chose \\(171\\)",
        "rootCause": "Overlap Bound Misjudged (Least and Greatest) — Added the six consecutive numbers from \\(26\\) to \\(31\\), which is \\(171\\), but that is the greatest total, not the least.",
        "remediation": "For the least total the other five are \\(1\\) to \\(5\\), so the total is \\(46\\)."
      }
    ]
  },
  {
    "itemId": "r12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Synthesis of deduction and patterns",
    "question": "A pattern starts at \\(5\\) or \\(9\\) and adds \\(16\\) or \\(18\\) each time. A always lies and B always tells the truth. Find the 7th term. Given: A says: It starts at \\(9\\). Given: B says: It does not add \\(16\\).",
    "options": [
      {
        "text": "\\(113\\)",
        "correct": true,
        "feedback": "Correct. A always lies, so the pattern does not start at \\(9\\) and it starts at \\(5\\). B tells the truth, so it does not add \\(16\\) and it adds \\(18\\). The 7th term is \\(5 + 6 × 18 = 113\\)."
      },
      {
        "text": "\\(117\\)",
        "correct": false,
        "feedback": "Chose \\(117\\). Believed A and started at \\(9\\), \\(9 + 6 × 18 = 117\\). A always lies, so the pattern starts at \\(5\\), and the 7th term is \\(5 + 6 × 18 = 113\\).",
        "misconceptionId": "G8-OTHER:r12-B"
      },
      {
        "text": "\\(126\\)",
        "correct": false,
        "feedback": "Chose \\(126\\). Multiplied the term number by the amount added, \\(7 × 18 = 126\\), and left out the first term. The 7th term is \\(5 + 6 × 18 = 113\\).",
        "misconceptionId": "G8-INCOMPLETE:r12-C"
      },
      {
        "text": "\\(101\\)",
        "correct": false,
        "feedback": "Chose \\(101\\). Added \\(16\\), the amount B said it does not add, \\(5 + 6 × 16 = 101\\). B tells the truth, so the pattern adds \\(18\\) and the 7th term is \\(5 + 6 × 18 = 113\\).",
        "misconceptionId": "G8-WRONGOP:r12-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for a liar puzzle that fixes a pattern.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-OTHER:r12-B",
        "description": "Chose \\(117\\)",
        "rootCause": "Not Yet Grouped (Grade 8) — Believed A and started at \\(9\\), \\(9 + 6 × 18 = 117\\).",
        "remediation": "A always lies, so the pattern starts at \\(5\\), and the 7th term is \\(5 + 6 × 18 = 113\\)."
      },
      {
        "misconceptionId": "G8-INCOMPLETE:r12-C",
        "description": "Chose \\(126\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Multiplied the term number by the amount added, \\(7 × 18 = 126\\), and left out the first term.",
        "remediation": "The 7th term is \\(5 + 6 × 18 = 113\\)."
      },
      {
        "misconceptionId": "G8-WRONGOP:r12-D",
        "description": "Chose \\(101\\)",
        "rootCause": "Wrong Operation Substituted — Added \\(16\\), the amount B said it does not add, \\(5 + 6 × 16 = 101\\).",
        "remediation": "B tells the truth, so the pattern adds \\(18\\) and the 7th term is \\(5 + 6 × 18 = 113\\)."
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
  title: "Logic, Deduction and Patterns — Core Fluency",
  subtitle: "Grade 8 · Level 1 · Core Fluency",
  description: "Statement puzzles, conditionals and counterexamples, ordering, grids and tables, patterns and sequences, and extremal and invariant reasoning — warm-up, diagnostic, and spaced recheck for core fluency.",
  clusterNames: CLUSTER_NAMES,
  gateReviewHTML: "<p><strong>Warm-up done.</strong> Next comes the diagnostic. It is not a test and it is not timed, so there is no prize for speed. It checks how secure you already are with: statement puzzles, if-then statements and counterexamples, orderings, grids and tables, number patterns and sequences, extremal and invariant arguments, and problems that join two of these. Write your working on paper before you choose. A truth-teller always tells the truth and a liar always lies. \"Must be true\" means true in every case the facts allow, \"may be true\" means true in some cases and false in others, and \"cannot be true\" means false in every case. \"Exactly one\" means one and no more. For \"if P then Q\", the converse is \"if Q then P\" and the contrapositive is \"if not Q then not P\". A statement is \"always true\" for a group only if it holds for every member of the group and the group has members that meet its \"if\" part. A pattern rule is named in the question or fixed by at least four terms. You do not need a calculator, and you may not use one.</p><p>You will meet all six topics, mixed together. Take your time.</p>",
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
